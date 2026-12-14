# Modelo de datos · Spec 001

Regla de oro: **en el servidor no hay ningún dato que identifique a una persona.**

## 1. En el navegador (localStorage, clave `dpm.v1`)

```json
{
  "version": 1,
  "creado": "2026-12-13",
  "respuestas": {
    "area": "comidas",
    "tiempo": "1-3h",
    "estilo": "maximizar",
    "bloqueos": ["opciones", "ideas"],
    "con": "pareja",
    "energia": "tarde",
    "presupuesto": "normal",
    "disponible": "algo",
    "detalles": { "comensales": 2, "nunca": "cilantro, marisco", "estilo_cocina": "casera" },
    "frase": "Siempre acabamos pidiendo pizza"
  },
  "perfil": "perfecto",
  "ultimoPlan": { "...": "la última respuesta de la IA, para verla sin conexión" },
  "votos": { "plan-2026-12-13": "up" },
  "tema": "auto"
}
```

"Borrar mis preferencias" elimina la clave completa.

## 2. Petición al servidor `POST /api/decidir`

| Campo | Tipo | Valores permitidos |
| --- | --- | --- |
| `tipo` | texto | `plan`, `ahora` |
| `area` | texto | `comidas`, `ocio`, `regalos`, `semana` |
| `perfil` | texto | `contrarreloj`, `diplomatico`, `perfecto`, `sinideas`, `practico` |
| `con` | texto | `solo`, `pareja`, `familia`, `piso` |
| `presupuesto` | texto | `ajustado`, `normal`, `capricho` |
| `disponible` | texto | `poco`, `algo`, `bastante` |
| `energia` | texto | `manana`, `tarde`, `noche`, `finde` |
| `detalles` | objeto | Claves según el área (spec, tabla "Áreas"); textos ≤ 120 caracteres; números 1-6 |
| `frase` | texto | ≤ 200 caracteres, opcional |
| `evitar` | texto | ≤ 200 caracteres, opcional: resumen de la propuesta anterior, para que "Otra" sea distinta |
| `token` | texto | Token de Turnstile |

Todo lo que no esté en esta tabla se rechaza (400).

## 3. Respuesta de la IA (validada en el servidor)

Plan (`tipo = plan`):

```json
{
  "titulo": "≤ 80",
  "resumen": "≤ 300",
  "decisiones": [ { "cuando": "≤ 30", "decision": "≤ 160", "porque": "≤ 160" } ],
  "reglas": [ "≤ 140", "≤ 140", "≤ 140" ],
  "lista": [ { "grupo": "≤ 30", "cosas": [ "≤ 60" ] } ]
}
```

`decisiones`: entre 5 y 7. `lista`: solo en Comidas (puede estar vacía en las demás áreas).

Ahora (`tipo = ahora`):

```json
{ "decision": "≤ 160", "pasos": [ "≤ 140" ], "alternativa": "≤ 160" }
```

`pasos`: entre 3 y 5.

## 4. En Cloudflare KV (espacio `LIMITES`)

| Clave | Valor | Caduca | Para qué |
| --- | --- | --- | --- |
| `rl:<hash>` | número de usos de hoy | 24 h | Límite de 8 por persona y día. `<hash>` = SHA-256(IP + fecha + SAL). Sin la SAL secreta no se puede volver a la IP. |
| `st:<fecha>:<métrica>` | número | 90 días | Contadores anónimos: `plan_comidas`, `ahora_ocio`, `up`, `down`, `pagaria_si`, `test_fin`… |

No se guardan nunca: IP en claro, textos escritos por el usuario, respuestas de la IA ni horas exactas por persona.

## 5. Límites del plan gratuito (a 13-dic-2026)

| Servicio | Gratis | Nuestro consumo |
| --- | --- | --- |
| Workers AI | 10.000 neuronas al día | Plan ≈ 40 neuronas; "Ahora" ≈ 15 → unos 250 planes o 600 "Ahora" al día |
| KV | 100.000 lecturas y 1.000 escrituras al día | 2 escrituras por respuesta → tope práctico de unas 450 respuestas al día |
| Pages Functions | 100.000 peticiones al día | Sobra |
| Turnstile | Gratis e ilimitado | — |

Si una escritura de KV falla por cupo, la respuesta se da igualmente (el límite por persona se relaja ese día) y se registra el error.
