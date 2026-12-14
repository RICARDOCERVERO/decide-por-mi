# Decide por mí

**Te planifico lo que más te cuesta decidir.** Haces un test de 2 minutos, descubres tu estilo de decisión y la IA te da un plan con las decisiones de la semana ya tomadas (comidas, planes de ocio, regalos u organizar la semana), más un botón "Decide por mí ahora".

Piloto **gratuito y sin ánimo de lucro** en Majadahonda (Madrid). Sin cuentas y sin datos personales.

## Documentos

| Archivo | Qué es |
| --- | --- |
| [docs/01-validacion-mercado.md](docs/01-validacion-mercado.md) | Problema, datos, competencia, recomendación y métricas del piloto |
| [docs/02-legal-privacidad-ia.md](docs/02-legal-privacidad-ia.md) | Incompatibilidad, RGPD, Ley de IA, qué IA usamos y los límites del test |
| [docs/03-publicar-en-cloudflare.md](docs/03-publicar-en-cloudflare.md) | Guía paso a paso para publicarlo gratis |
| [docs/04-auditoria-hci.md](docs/04-auditoria-hci.md) | Heurísticas de Nielsen y WCAG 2.2 AA |
| [docs/05-bitacora-y-pasos.md](docs/05-bitacora-y-pasos.md) | Bitácora: lo hecho y todos los pasos desde cero |
| [specs/constitution.md](specs/constitution.md) | Las reglas que no se cambian |
| [specs/001-mvp/spec.md](specs/001-mvp/spec.md) | Qué hace el MVP y qué no |
| [specs/001-mvp/user-stories.md](specs/001-mvp/user-stories.md) | Historias de usuario con criterios de aceptación |
| [specs/001-mvp/data-model.md](specs/001-mvp/data-model.md) | Qué datos hay y dónde (casi ninguno) |
| [specs/001-mvp/architecture.md](specs/001-mvp/architecture.md) | Piezas, flujo y seguridad |

## Código (`web/`)

| Archivo | Qué es |
| --- | --- |
| `index.html` | La página: portada, test, perfil, plan y ayuda |
| `app.js` | La lógica del test, el perfil y la llamada a la IA |
| `styles.css` | El diseño, en claro y oscuro |
| `privacidad.html` | Privacidad y cómo funciona |
| `_headers` | Cabeceras de seguridad |
| `functions/api/[accion].js` | El servidor: valida, limita, llama a la IA y comprueba la respuesta |

## Coste

0 €: Cloudflare Pages, Functions, Workers AI, KV y Turnstile, todo en planes gratuitos y sin tarjeta.
