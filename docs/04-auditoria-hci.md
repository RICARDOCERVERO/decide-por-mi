# 04 · Auditoría HCI (usabilidad y accesibilidad)

Revisada el 13-dic-2026 con un móvil de 390 px, en modo claro y oscuro, y con una prueba automática de todo el recorrido (portada, test, perfil, plan, tema oscuro).

## Las 10 heurísticas de Nielsen

| # | Heurística | Cómo se cumple |
| --- | --- | --- |
| 1 | Visibilidad del estado | "Pregunta X de 9" y una barra de progreso; "Pensando tu plan…" con un indicador; "Te quedan N propuestas hoy". |
| 2 | Lenguaje del mundo real | "Qué comer", "Nunca me pongas…", "Ya está decidido". Nada de jerga técnica. |
| 3 | Control y libertad | Botón "Atrás" sin perder respuestas, "Cambiar respuestas", "Otra", "Hazme otro plan" y "Borrar mis preferencias". |
| 4 | Consistencia | Un solo botón principal por pantalla (relleno) y los secundarios con borde; el mismo color de acento para todas las acciones. |
| 5 | Prevención de errores | Solo opciones cerradas, el límite de 2 casillas se avisa al momento, los textos tienen longitud máxima y borrar pide confirmación. |
| 6 | Reconocer mejor que recordar | La web recuerda el perfil y el último plan; en la portada aparece "Ver mi plan". |
| 7 | Flexibilidad | "Decide por mí ahora" es el atajo para quien no quiere el plan completo. |
| 8 | Diseño minimalista | Una pregunta por pantalla y el plan dividido en 3 bloques (decisiones, reglas, lista). |
| 9 | Ayudar con los errores | Mensajes claros que dicen qué hacer: "Has llegado al máximo de hoy. Vuelve mañana", "Recarga la página…". |
| 10 | Ayuda y documentación | Página "Privacidad y cómo funciona" y ayudas bajo cada campo. |

## WCAG 2.2 AA

| Criterio | Estado |
| --- | --- |
| Contraste del texto ≥ 4,5:1 (claro y oscuro) | ✓ (acento 5,4:1 en claro y 8:1 en oscuro) |
| Tamaño de los objetivos ≥ 24 px (2.5.8); usamos ≥ 44 px | ✓ |
| Foco visible (2.4.7) y no tapado (2.4.11) | ✓ (contorno azul de 3 px) |
| Todo funciona con el teclado | ✓ (formularios nativos) |
| Etiquetas en todos los campos y `legend` en cada pregunta | ✓ |
| Resultados anunciados a lectores de pantalla (`aria-live`, `role="status"`, `role="alert"`) | ✓ |
| Enlace "Saltar al contenido" | ✓ |
| Respeta "reducir movimiento" | ✓ |
| Zoom al 200 % sin cortes (diseño de una sola columna) | ✓ |
| Idioma de la página (`lang="es"`) | ✓ |

## Pendiente de probar con personas reales

- 5 pruebas con familia y amigos (como en Micro-tribus): ¿entienden el perfil? ¿Les sirve el plan? ¿Dónde dudan?
- Probarlo con VoiceOver (iPhone) y TalkBack (Android).
- Medir el tiempo real del test (objetivo: menos de 2 minutos).
