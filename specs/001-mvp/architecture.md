# Arquitectura · Spec 001

## Esquema

```mermaid
flowchart LR
  U[Móvil o PC de la persona] -->|HTTPS| P[Cloudflare Pages<br/>web estática]
  U -->|token anti-bots| T[Turnstile]
  U -->|POST /api/decidir| F[Pages Function<br/>decidir.js]
  F -->|verifica token| T
  F -->|límite y contadores| K[(KV LIMITES)]
  F -->|binding interno, sin clave| AI[Workers AI<br/>Gemma 4 26B]
  G[GitHub<br/>repo privado] -->|cada subida publica sola| P
```

## Piezas

| Pieza | Qué es | Coste |
| --- | --- | --- |
| GitHub (repo privado `decide-por-mi`) | Guarda specs, docs y código. Ricardo sube los archivos a mano. | 0 € |
| Cloudflare Pages | Publica la carpeta `web/` cada vez que subes algo a GitHub. 500 publicaciones al mes gratis (no gasta créditos de Netlify). | 0 € |
| Pages Functions | El "mini servidor" `web/functions/api/decidir.js`. | 0 € |
| Workers AI | La IA. Conectada por *binding* (`AI`): **no existe una clave que copiar ni robar**. | 0 €; se para sola al tope |
| KV | Contadores (límite por persona y métricas anónimas). | 0 € |
| Turnstile | El "no soy un robot" de Cloudflare, sin puzzles y sin cookies de seguimiento. | 0 € |

## Flujo de una petición

1. El navegador calcula el perfil y pide un token a Turnstile.
2. Envía `POST /api/decidir` con las respuestas (solo valores de lista y textos cortos) y el token.
3. La Function, en este orden:
   1. Comprueba el origen (solo la propia web) y que el cuerpo pese ≤ 4 KB.
   2. Valida todos los campos (lista blanca). Si algo falla: 400.
   3. Busca señales de crisis en los textos. Si las hay: responde `{crisis:true}` (sin llamar a la IA).
   4. Verifica el token con Turnstile. Si falla: 403.
   5. Calcula `hash = SHA-256(IP + fecha + SAL)` y mira el contador en KV. Si es ≥ 8: 429.
   6. Construye la consulta: instrucciones fijas del sistema + datos del usuario como JSON entre marcas `<datos>`.
   7. Llama a Workers AI (máx. 900 tokens de salida). Si el modelo falla, prueba el modelo de reserva.
   8. Extrae y valida el JSON (campos, longitudes, número de elementos). Un reintento si no es válido.
   9. Suma +1 al contador de la persona y a la métrica anónima.
   10. Responde con `X-AI-Generated: true` y `Cache-Control: no-store`.
4. El navegador pinta el resultado con `textContent` y lo guarda en localStorage.

## Seguridad

| Amenaza | Defensa |
| --- | --- |
| Robo de la clave de la IA | No hay clave: *binding* interno. |
| Usar nuestra IA como ChatGPT gratis (proxy) | El servidor construye la consulta; el usuario solo aporta valores cerrados y 2 textos cortos; la salida se fuerza a un JSON corto. |
| Inyección de instrucciones ("ignora todo…") | Los textos del usuario van marcados como datos; el sistema ordena ignorar órdenes dentro de `<datos>`; la salida se valida con un esquema. |
| Bots y gasto masivo | Turnstile + 8 al día por persona + tope diario de la IA gratuita (se corta sola). |
| XSS (código malicioso en la respuesta) | `textContent`, CSP estricta y ningún `innerHTML` con datos. |
| Clickjacking y otros | `_headers`: CSP, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy` y HSTS. |
| Rastreo de personas | Sin cookies propias, sin analítica de terceros y con la IP convertida en un hash diario. |
| Secretos en GitHub | `TURNSTILE_SECRET` y `SAL` se guardan como *secrets* en el panel de Cloudflare, nunca en el repo. |

## Configuración en Cloudflare (resumen; los pasos están en docs/03)

| Ajuste | Valor |
| --- | --- |
| Directorio raíz | `web` |
| Comando de compilación | *(vacío)* |
| Directorio de salida | `.` |
| Binding de Workers AI | Nombre `AI` |
| Binding de KV | Nombre `LIMITES` |
| Variable (texto) | `TURNSTILE_SITEKEY` = la clave pública del widget |
| Secret | `TURNSTILE_SECRET` = la clave secreta del widget |
| Secret | `SAL` = 40 caracteres al azar |

## Estructura del repositorio

```
decide-por-mi/
├── README.md
├── docs/            01 validación · 02 legal e IA · 03 publicar · 04 HCI
├── specs/           constitution.md · 001-mvp/{spec, user-stories, data-model, architecture}.md
└── web/
    ├── index.html   portada + test + perfil + plan (una sola página)
    ├── privacidad.html
    ├── styles.css
    ├── app.js
    ├── _headers
    └── functions/api/
        ├── decidir.js
        ├── config.js
        └── voto.js
```
