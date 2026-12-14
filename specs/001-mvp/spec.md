# Spec 001 · MVP: test + perfil + plan personal + "Decide por mí ahora"

Estado: **borrador para aprobar** · Fecha: 13-dic-2026

## Objetivo

En 4 semanas, comprobar con unas 100 personas de Majadahonda y alrededores si un plan hecho a medida para "lo que más te cuesta decidir" les ahorra tiempo y les hace volver.

## Alcance

### Entra

1. **Portada** con la propuesta de valor, el aviso de IA y un botón "Empezar el test (2 min)".
2. **Test** de 8 preguntas cerradas y 1 bloque de detalles del área elegida (máx. 3 campos), con una barra de progreso, la opción de volver atrás y sin preguntas obligatorias de texto libre.
3. **Perfil de decisión**, calculado en el navegador (sin IA): uno de 5 perfiles, con una explicación en lenguaje claro y un consejo.
4. **Plan personal** (IA): título, resumen, de 5 a 7 decisiones ya tomadas para la semana, 3 reglas por defecto y, en Comidas, la lista de la compra.
5. **"Decide por mí ahora"** (IA): una sola decisión inmediata, con sus pasos y una alternativa ("otra"), para el área principal.
6. **Valoración**: 👍 / 👎 en cada respuesta y la pregunta opcional "¿Pagarías 2 € al mes por esto?" (Sí / No / Quizá).
7. **Mis preferencias**: se guardan en el navegador; se puede rehacer el test o pulsar "Borrar mis preferencias".
8. **Privacidad**, **Cómo funciona** y un **aviso de seguridad** con los teléfonos 024 y 112.
9. **Modo oscuro** (automático y con botón) y diseño móvil primero.

### No entra (todavía)

- Cuentas, inicio de sesión y sincronizar entre dispositivos.
- Avisos por email o notificaciones.
- Compras, reservas, enlaces a tiendas, precios y cualquier tipo de pago (spec futura 002, con un socio).
- Sitios concretos de ocio (requeriría datos locales verificados).

## Áreas

| Código | Nombre en pantalla | Detalles que se piden |
| --- | --- | --- |
| `comidas` | Qué comer | Comensales (1-6), "Nunca me pongas…" (≤120 caracteres), estilo (casera, rápida, vegetariana, aprovechar sobras) |
| `ocio` | Qué hacer en mi tiempo libre | Con quién, ambiente (tranquilo, activo, cultural, social), entorno (ciudad, naturaleza, casa) |
| `regalos` | Qué regalar | Relación (pareja, familia, amistad, trabajo), edad aproximada (rango), gustos (≤120 caracteres, **sin nombres**) |
| `semana` | Cómo organizar mi semana | Tareas que se repiten (≤120 caracteres), mejor momento del día |

## Perfiles (cálculo local)

| Perfil | Regla (la primera que se cumple) | Consejo base |
| --- | --- | --- |
| A contrarreloj | Bloqueo "falta de tiempo" u "olvido hasta el último momento" | Decidir una vez a la semana, en 10 minutos fijos |
| Diplomático | Bloqueo "ponernos de acuerdo" | 2 opciones cerradas y votar; quien no vota, acepta |
| Buscador de lo perfecto | Estilo "lo mejor posible" o bloqueo "miedo a equivocarme" o "demasiadas opciones" | Regla de las 3 opciones: elige entre 3 y nunca más |
| Sin ideas | Bloqueo "me quedo sin ideas" | Rotación de ideas probadas y una novedad a la semana |
| Práctico | Resto de casos | Decisiones por defecto y cambiar solo si apetece |

## Requisitos funcionales

| ID | Requisito |
| --- | --- |
| R1 | El test se completa en ≤ 2 minutos y nada es obligatorio salvo el área. |
| R2 | El perfil se calcula en el navegador, sin red. |
| R3 | El servidor acepta solo valores de listas cerradas y textos cortos (≤120 caracteres en los detalles, ≤200 en la frase). Cualquier otra cosa: error 400. |
| R4 | El servidor construye la consulta a la IA; el texto del usuario va como **dato entre comillas**, nunca como instrucción. |
| R5 | Antes de llamar a la IA: verificación anti-bots (Turnstile), límite de **8 respuestas por persona y día** y comprobación de crisis. |
| R6 | Si hay señales de crisis (en el navegador o en el servidor): no hay plan y se muestra la pantalla de ayuda (024, 112, médico de cabecera). |
| R7 | La respuesta de la IA se valida (JSON con campos y longitudes máximas); si no es válida, se reintenta una vez y, si vuelve a fallar, se muestra un error amable. |
| R8 | Toda respuesta de IA lleva el aviso visible, `data-ai-generated="true"` y la cabecera `X-AI-Generated: true`. |
| R9 | El texto de la IA se pinta con `textContent`, nunca con `innerHTML`. |
| R10 | En Ocio, el plan no menciona nombres de locales, direcciones ni horarios. En Comidas, no hay consejos de dieta ni de salud. |
| R11 | Si se acaba el cupo diario de IA, se muestra: "Hoy se ha agotado la IA gratuita. Vuelve mañana" y la respuesta guardada más reciente, si existe. |
| R12 | Los votos y las métricas son contadores anónimos (+1), sin IP ni identificador. |

## Requisitos no funcionales

- Coste: 0 €. Cloudflare Pages + Functions + Workers AI + KV + Turnstile, todo en planes gratuitos y sin tarjeta.
- Rendimiento: la portada carga en < 1 s en 4G (sin frameworks; HTML, CSS y JS propios ≤ 60 KB).
- Accesibilidad: WCAG 2.2 AA (contraste ≥ 4,5:1, foco visible, navegable con teclado, etiquetas en formularios y `aria-live` en los resultados).
- Privacidad: ver docs/02.

## Criterios de éxito del piloto

Ver docs/01, apartado 5.
