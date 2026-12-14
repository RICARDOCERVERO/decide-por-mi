# 02 · Legal, privacidad y qué IA usar

> No es asesoramiento jurídico. Son las reglas de diseño que seguimos para que el piloto sea seguro. Antes de ganar un solo euro, consulta con tu unidad de personal.

## 1. Tu situación de funcionario

La Ley 53/1984 de Incompatibilidades pide **autorización previa** para cualquier actividad "profesional, laboral, mercantil o industrial" fuera de la Administración (art. 14). Las actividades **no retribuidas o de voluntariado** no se tratan como actividad profesional, según las preguntas frecuentes del Ayuntamiento de Madrid sobre compatibilidades.

Por eso el piloto sigue estas reglas, siempre:

1. **100 % gratis**: sin cobros, sin anuncios, sin enlaces de afiliado, sin donaciones.
2. **Sin empresa ni alta de autónomo.**
3. **Nada relacionado con tu puesto**: el producto no debe tocar asuntos de tu organismo (art. 11 y 12).
4. **Tu nombre no aparece** en la web: "Responsable: R. C." y un email del proyecto.
5. El modelo de pago (premium o afiliados de supermercado) queda **escrito como spec futura**, para cuando haya un socio que sea quien cobre, o para cuando tengas una resolución de compatibilidad.

## 2. Privacidad (RGPD): la mejor protección es no guardar nada

El diseño elegido es **"sin cuentas y sin base de datos de personas"**:

| Dato | ¿Dónde vive? | ¿Lo guardamos nosotros? |
| --- | --- | --- |
| Tus gustos, lo que no comes, cuántos sois | En **tu navegador** (almacenamiento local) | **No** |
| Lo que tienes en la nevera (texto que escribes) | Se envía a la IA para esa respuesta y se olvida | **No** |
| Tu dirección IP | Se convierte en un código irreversible (hash con sal que cambia cada día) solo para el límite de usos | Solo el código, **24 horas** |
| Pulgar arriba / abajo | Un contador anónimo (+1) | Solo el número total |
| Nombre, email, móvil | **No se piden** | No |

**Alergias e intolerancias son datos de salud** (categoría especial del art. 9 del RGPD). Por eso:

- No hay una casilla de "alergias". Hay una lista neutra de **"Nunca me pongas…"** (por ejemplo, "cacahuete", "cilantro"), que no dice por qué.
- Esa lista **se queda en tu navegador**; solo viaja en la petición, sin ningún identificador, y nadie la guarda.
- Aviso fijo: "Revisa siempre las etiquetas. Esto no es consejo médico ni nutricional."

Con este diseño, la página de privacidad es corta y honesta, y si alguien pide "borra mis datos", la respuesta es: "Pulsa *Borrar mis preferencias*; nosotros no tenemos nada tuyo".

**Edad:** el servicio es para mayores de 18 años (lo exige también el proveedor de IA más habitual y es lo prudente).

## 3. Ley Europea de IA (AI Act), artículo 50

Desde el **2 de agosto de 2026** quien pone en marcha un asistente de IA que habla con personas debe **avisar claramente de que es una IA**, como muy tarde en la primera interacción, y marcar el contenido generado.

Lo cumplimos así:

- Texto fijo encima de cada respuesta: **"Propuesta generada por IA. Puede equivocarse."**
- Cada respuesta lleva una etiqueta oculta legible por máquina (`data-ai-generated="true"`) y la cabecera `X-AI-Generated: true`.
- El aviso es accesible (lo leen los lectores de pantalla).

## 4. ¿Qué IA usamos? (comparativa a 13-dic-2026)

| Proveedor | ¿Gratis? | ¿Se puede usar con usuarios de España? | ¿Entrenan con tus datos? |
| --- | --- | --- | --- |
| Google Gemini (gratis) | Sí | **No.** Sus condiciones dicen que con usuarios del Espacio Económico Europeo solo se pueden usar los servicios **de pago**. | — |
| Groq (gratis) | Sí, unas 150 peticiones/día | Sí | No los guardan por defecto |
| Mistral (gratis) | El modo gratis ya **no incluye API** | — | — |
| **Cloudflare Workers AI** | **Sí, 10.000 "neuronas" al día** (unas 500 propuestas de cena) | Sí | **No**: no entrenan ni guardan lo que envías |

**Elección: Cloudflare Workers AI**, por cuatro motivos:

1. **No hay clave de API que se pueda robar**: la web y la IA están en la misma cuenta y se conectan por dentro ("binding").
2. **No puede costar dinero**: en el plan gratuito, al llegar a 10.000 neuronas las peticiones fallan hasta el día siguiente; no hay tarjeta asociada.
3. No usan tus datos para entrenar y no los guardan.
4. La web también se aloja gratis en Cloudflare, **sin gastar créditos de Netlify**.

Modelo previsto: **Gemma 4 26B** (bueno en español y barato). Plan B: GLM 4.7 Flash. Se cambia con una línea.

## Fuentes

- Ley 53/1984 (BOE): https://www.boe.es/buscar/act.php?id=BOE-A-1985-151
- Ayuntamiento de Madrid, preguntas frecuentes de compatibilidades: https://sede.madrid.es/ (Compatibilidades y conflictos de intereses)
- Condiciones de la API de Gemini (uso restringido en el EEE): https://ai.google.dev/gemini-api/terms
- Comisión Europea, artículo 50 de la Ley de IA: https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act
- Cloudflare Workers AI, precios: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Cloudflare Workers AI, uso de datos: https://developers.cloudflare.com/workers-ai/platform/data-usage/
- Límites gratuitos de Groq: https://console.groq.com/docs/rate-limits
- Mistral, límites de uso: https://docs.mistral.ai/admin/billing-usage/usage-limits

## 5. El test: útil, pero nunca clínico

Pediste que el test entienda los problemas de la persona "como el mejor psiquiatra y sociólogo del mundo". Cogemos lo mejor de esa idea (preguntas bien hechas, basadas en investigación sobre decisiones y hábitos) con tres límites que nos protegen a ti y a quien lo usa:

1. **No pregunta por salud mental, ánimo, ansiedad ni medicación.** Esos son datos de salud (art. 9 del RGPD), un piloto no profesional no debe recogerlos y una IA no puede hacer de psiquiatra.
2. **No da diagnósticos ni etiquetas clínicas.** El resultado es un "estilo de decisión" (por ejemplo, "buscador de lo perfecto") y un plan práctico.
3. **Red de seguridad.** Si alguien escribe algo que suene a crisis (por ejemplo, "no quiero vivir"), la web **no genera ningún plan** y muestra:
   - **024**: Línea de atención a la conducta suicida (gratis, 24 horas).
   - **112**: emergencias.
   - "Habla con tu médico de cabecera."
   Esta comprobación se hace en el propio móvil **y** otra vez en el servidor, y la IA tiene la misma orden.

Aviso fijo al final del test: *"Esto es una herramienta para organizarte, no un test psicológico ni consejo médico."*
