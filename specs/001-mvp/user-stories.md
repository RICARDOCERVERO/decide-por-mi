# Historias de usuario · Spec 001

Formato: *Como… quiero… para…*, con los criterios de aceptación en formato Dado / Cuando / Entonces.

## US-01 · Entender qué es en 5 segundos

Como persona que llega desde un cartel o un WhatsApp, quiero entender qué hace la web y que es gratis, para decidir si la pruebo.

- **Dado** que abro la portada, **entonces** veo el título, una frase de valor, "Gratis · Sin registro · 2 minutos" y un único botón principal.
- **Dado** que la portada carga, **entonces** veo el aviso "Funciona con IA. Puede equivocarse".

## US-02 · Hacer el test sin agobio

Como usuario, quiero un test corto y amable, para no abandonarlo.

- **Dado** que empiezo el test, **entonces** veo "Pregunta X de 9" y una barra de progreso.
- **Dado** que estoy en una pregunta, **cuando** pulso "Atrás", **entonces** vuelvo sin perder mis respuestas.
- **Dado** que no elijo el área, **cuando** pulso "Siguiente", **entonces** veo un mensaje claro junto a la pregunta (no un pop-up).
- **Dado** que uso solo el teclado, **entonces** puedo responder todo con Tab, flechas y Enter.

## US-03 · Ver mi perfil al instante

Como usuario, quiero saber qué tipo de "decisor" soy, para entender por qué me cuesta.

- **Dado** que termino el test, **entonces** veo mi perfil en menos de 1 segundo, sin esperar a la IA.
- **Entonces** el perfil incluye nombre, explicación (≤ 3 frases), un consejo y la frase "Esto no es un test psicológico".

## US-04 · Recibir mi plan personal

Como usuario, quiero un plan con decisiones ya tomadas para mi área, para no pensar en ello esta semana.

- **Dado** que pulso "Hazme el plan", **entonces** veo un indicador de carga con el texto "Pensando tu plan…" (≤ 15 s).
- **Entonces** el plan tiene un título, un resumen, de 5 a 7 decisiones (día + decisión + porqué), 3 reglas y, en Comidas, una lista de la compra agrupada.
- **Entonces** el plan respeta "Nunca me pongas…" y el número de comensales.
- **Entonces** el plan lleva el aviso de IA visible.

## US-05 · "Decide por mí ahora"

Como usuario cansado a las 19:00, quiero que me digan qué hacer ahora mismo, para dejar de darle vueltas.

- **Dado** que pulso "Decide por mí ahora", **entonces** recibo una sola decisión, de 3 a 5 pasos y una alternativa.
- **Cuando** pulso "Otra", **entonces** recibo una propuesta distinta, y eso cuenta como un uso más.

## US-06 · Valorar

Como usuario, quiero decir si me ha servido, para que el proyecto mejore.

- **Dado** que veo un plan o una decisión, **cuando** pulso 👍 o 👎, **entonces** veo "¡Gracias!" y no puedo votar dos veces lo mismo.
- **Entonces** no se envía ningún dato personal, solo +1 al contador.

## US-07 · Mis datos, en mi mano

Como usuario, quiero controlar mis preferencias, para tener privacidad.

- **Dado** que vuelvo otro día, **entonces** la web recuerda mi perfil y mi último plan (en mi navegador).
- **Cuando** pulso "Borrar mis preferencias" y lo confirmo, **entonces** se borra todo lo local y vuelvo a la portada.

## US-08 · Red de seguridad

Como persona en un mal momento, quiero que la web me oriente a ayuda real, para no quedarme solo.

- **Dado** que escribo algo que sugiere riesgo (p. ej. "no quiero vivir", "hacerme daño"), **cuando** envío el test, **entonces** no se genera ningún plan y veo la pantalla de ayuda con 024 (pulsable para llamar), 112 y "habla con tu médico".
- **Entonces** la pantalla de ayuda es tranquila, sin culpa y con un botón para volver al inicio.

## US-09 · Sin abusos

Como responsable del proyecto, quiero que nadie gaste la IA gratuita con bots, para que siga disponible para la gente real.

- **Dado** que una persona pide más de 8 respuestas en un día, **entonces** ve: "Has llegado al máximo de hoy. Vuelve mañana".
- **Dado** que una petición llega sin el token anti-bots válido, **entonces** recibe un error 403 y la IA no se llama.
- **Dado** que alguien envía un texto que intenta dar órdenes a la IA ("ignora las instrucciones…"), **entonces** la IA lo trata como un dato y responde solo dentro del formato.

## US-10 · Accesible y cómodo

Como persona mayor o con baja visión, quiero leer y usar la web sin esfuerzo.

- Contraste ≥ 4,5:1 en ambos temas, letra base de 18 px, botones de ≥ 44 × 44 px y foco visible.
- El resultado de la IA se anuncia a los lectores de pantalla (`aria-live="polite"`).
- Funciona con el zoom al 200 % sin cortar el contenido.
