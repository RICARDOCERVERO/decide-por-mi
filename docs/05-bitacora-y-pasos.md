---
title: "Decide por mí · Bitácora y pasos desde cero"
subtitle: "Lo que ya está hecho y lo que te queda, paso a paso, hasta tenerlo publicado"
lang: es
---

*Documento vivo · última actualización: 14 de diciembre de 2026.*

# 0. El proyecto en un minuto

**Decide por mí** es la segunda idea del proyecto: un asistente con IA que **planifica por ti lo que más te cuesta decidir**. Es **gratis y sin ánimo de lucro**, como Micro-tribus, y el piloto es en **Majadahonda**.

Cómo funciona para quien lo usa:

1. Hace un **test de 9 preguntas** (2 minutos, sin registro).
2. Ve su **estilo de decisión**, por ejemplo «Buscador de lo perfecto» o «A contrarreloj».
3. Recibe un **plan personal** escrito por la IA: las decisiones de la semana ya tomadas, 3 reglas para no volver a pensarlo y, en comidas, la lista de la compra.
4. Tiene un botón **«Decide por mí ahora»** para cuando no quiere pensar.

| Qué | Dónde / cómo |
|---|---|
| Web pública | `decide-por-mi.pages.dev` (cuando la publiques; alojada gratis en Cloudflare) |
| Código y documentos | Repositorio **privado** en GitHub: `decide-por-mi` (lo creas tú, paso 3) |
| La IA | Cloudflare Workers AI, plan gratuito, sin tarjeta |
| Correo del proyecto | Pendiente de elegir (paso 1) |
| Coste | **0 €** |
| Quién lo sube todo | Tú, a mano, siguiendo esta guía |

**Lo que ya está hecho (por mí):** estudio de mercado, aspectos legales, especificaciones, la web completa, las pruebas y las capturas.

**Lo que te queda (por ti):** los pasos 1 a 9 de la **Parte C**. Son unos 45 minutos, una sola vez.

---

# PARTE A · Lo que ya está hecho

## 1. De dónde salió la idea

Cuando analizamos qué le pesa a la gente en 2026, salieron 5 ideas. Micro-tribus fue la primera. **Decide por mí** fue la segunda: ataca el **cansancio de decidir** (qué cenamos, qué le regalo, qué hacemos el sábado).

Tu aportación clave (13/12): **que un test descubra qué es lo que más le cuesta a cada persona** y que la web le haga un plan para eso, igual que en Micro-tribus cada uno crea su tribu.

## 2. Validación de mercado

**Qué hicimos:** buscamos datos y competidores (documento `docs/01-validacion-mercado`).

- Los hogares españoles tiraron **1.101,8 millones de kg** de comida en 2025 (MAPA), y el 54 % la tira porque se olvida de lo que tiene en la nevera (AECOC).
- Las apps de menús que hay son **de pago y de dietas** (Fitia, Macroape, Planeatia, EatSee…). Nadie ofrece algo **gratis, sin registro y sin contar calorías**.
- Elegimos **4 áreas**: Comidas (la principal), Planes de ocio, Regalos y Organizar la semana.

**Cómo sabremos si funciona (4 semanas):** 100 personas lo prueban, el 30 % vuelve otra semana, el 60 % de los planes reciben 👍 y el 70 % de quienes empiezan el test lo terminan.

## 3. Legal, privacidad e IA

**Qué decidimos** (documento `docs/02-legal-privacidad-ia`):

- **Tu incompatibilidad de funcionario:** el piloto es 100 % gratis. Sin cobros, anuncios, afiliados ni donaciones, y tu nombre no aparece («Responsable: R. C.»).
- **Sin datos personales:** no hay cuentas. Las respuestas se quedan en el móvil de cada persona. La IP solo se usa como un código irreversible durante 24 horas, para el límite diario.
- **El test no es psiquiátrico:** mide el estilo de decisión, no la salud mental (datos de salud prohibidos para un piloto así). Si alguien escribe algo que suena a crisis, **no sale plan y aparecen el 024 y el 112**.
- **Ley europea de IA:** cada respuesta lleva el aviso «Propuesta generada por IA. Puede equivocarse».
- **Qué IA:** la gratuita de Google (Gemini) **no se puede usar con usuarios de España** por sus condiciones. Elegimos **Cloudflare Workers AI**: no hay clave que robar, no entrena con los datos y **se para sola** al llegar al tope gratuito, así que nunca cobra.

## 4. Especificaciones (spec-driven)

Como en Micro-tribus, primero se escribe qué se quiere y después se programa:

- `specs/constitution.md`: las 10 reglas que no se cambian (tú decides al final, sin datos personales, no somos médicos…).
- `specs/001-mvp/spec.md`: qué hace la primera versión y qué no.
- `specs/001-mvp/user-stories.md`: 10 historias de usuario con sus criterios de aceptación.
- `specs/001-mvp/data-model.md`: qué datos hay y dónde (casi ninguno).
- `specs/001-mvp/architecture.md`: las piezas y la seguridad.

## 5. La web, construida y probada

**Qué hay en la carpeta `web/`:**

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página: portada, test, perfil, plan y pantalla de ayuda |
| `app.js` | La lógica del test y la llamada a la IA |
| `styles.css` | El diseño, en modo claro y oscuro |
| `privacidad.html` | Privacidad y cómo funciona |
| `_headers` | Cabeceras de seguridad |
| `functions/api/[accion].js` | El «mini servidor»: valida, pone límites y habla con la IA |

**Pruebas hechas:** 20 pruebas automáticas del servidor y el recorrido completo en un navegador de móvil, todo correcto. Cubren: bots, límite de 8 propuestas al día por persona, textos que intentan engañar a la IA, la pantalla del 024 y el aviso cuando se agota la IA. **Falta probar la IA real**, porque necesita tu cuenta de Cloudflare (paso 7).

**Accesibilidad (HCI):** las 10 heurísticas de Nielsen y WCAG 2.2 AA (contraste, botones grandes, teclado, lector de pantalla y modo oscuro). Está en `docs/04-auditoria-hci`.

---

# PARTE B · Las decisiones que tienes pendientes

## 6. El correo del proyecto

Te recomiendo **un correo nuevo solo para este proyecto**, por ejemplo `decidepormi@outlook.com`:

- No se mezcla con Micro-tribus.
- Si algún día lo lleva un socio, se lo pasas sin tocar lo otro.

Si prefieres usar `mistribus@outlook.com`, también funciona. Solo tendrás los avisos de los dos proyectos en el mismo buzón.

## 7. El nombre

«Decide por mí» es el nombre de trabajo. Si quieres otro, dímelo **antes del paso 5**, porque el nombre del proyecto de Cloudflare se convierte en la dirección de la web (`nombre.pages.dev`).

---

# PARTE C · Lo que te queda, paso a paso

> Tiempo total: unos 45 minutos. Todo es gratis y **no se pide tarjeta en ningún momento**. Los botones de Cloudflare pueden llamarse un poco distinto; si no encuentras uno, busca una palabra parecida.

## Paso 1 · Crear el correo del proyecto (5 min)

1. Entra en `outlook.com` → **Crear cuenta gratuita**.
2. Elige la dirección (por ejemplo `decidepormi@outlook.com`) y una contraseña **que no uses en nada más**.
3. Activa la verificación en dos pasos: **Cuenta de Microsoft → Seguridad → Verificación en dos pasos**.
4. Apunta el correo (no la contraseña) en el anexo B de esta bitácora.

## Paso 2 · Descargar el proyecto (1 min)

1. Descarga **`decide-por-mi.zip`** del hilo.
2. Descomprímelo. Tendrás una carpeta `decide-por-mi` con `README.md`, `docs`, `specs` y `web`.

## Paso 3 · Crear el repositorio en GitHub (5 min)

Igual que con Micro-tribus:

1. En GitHub, arriba a la derecha: **+ → New repository**.
2. **Repository name:** `decide-por-mi`.
3. Marca **Private**. **No** marques «Add a README» ni la licencia: tiene que estar vacío.
4. Pulsa **Create repository**.
5. En la página que sale, pulsa el enlace **uploading an existing file**.
6. Abre la carpeta `decide-por-mi` en tu ordenador, **entra en ella** y selecciona **lo que hay dentro**: `README.md`, `docs`, `specs` y `web`.
7. **Arrástralo** a la zona gris de GitHub. **No arrastres la carpeta `decide-por-mi` entera**, solo su contenido.
8. Espera a que en la lista salgan rutas como `web/index.html` y `web/functions/api/[accion].js`.
9. Abajo, pulsa **Commit changes**.

**Comprueba:** en la portada del repositorio debes ver 3 carpetas (`docs`, `specs`, `web`) y el `README.md`. Entra en `web → functions → api` y comprueba que está `[accion].js`, **con los corchetes**. Si falta, pulsa **Add file → Upload files** dentro de esa carpeta y súbelo.

## Paso 4 · Crear la cuenta de Cloudflare (5 min)

1. Entra en `dash.cloudflare.com` → **Registrarse** (*Sign up*), con el correo del paso 1.
2. Confirma el correo que te llega.
3. Si te pregunta qué quieres hacer, salta esa pantalla. **No hace falta añadir ningún dominio.**
4. Activa la verificación en dos pasos: **icono de perfil (arriba a la derecha) → Perfil → Autenticación → Autenticación de dos factores**.

## Paso 5 · Crear las 2 piezas de apoyo (10 min)

### 5A · El «cajón» de contadores (KV)

1. Menú de la izquierda: **Almacenamiento y bases de datos → KV** (en inglés, *Storage & Databases → KV*).
2. **Crear** (*Create*) → nombre: `decide-por-mi-limites` → **Añadir**.

### 5B · El «no soy un robot» (Turnstile)

1. Menú de la izquierda: **Turnstile → Añadir widget** (*Add widget*).
2. **Nombre del widget:** `Decide por mí`.
3. **Nombres de host** (*Hostnames*): escribe `decide-por-mi.pages.dev` y pulsa Añadir.
4. **Modo:** **Gestionado** (*Managed*).
5. Pulsa **Crear**.
6. Te enseña **dos claves**. Cópialas en una nota privada:
   - **Clave del sitio** (*Site Key*): es pública, no pasa nada si se ve.
   - **Clave secreta** (*Secret Key*): **no la compartas con nadie, ni conmigo.**

## Paso 6 · Publicar la web desde GitHub (10 min)

1. Menú de la izquierda: **Workers y Pages** (*Workers & Pages*) → **Crear** (*Create*).
2. Elige la pestaña **Pages** → **Importar un repositorio de Git** (*Import an existing Git repository*).
3. Pulsa **Conectar GitHub**. Cuando GitHub pregunte, elige **Only select repositories** y marca **solo** `decide-por-mi`. Pulsa **Install & Authorize**.
4. De vuelta en Cloudflare, elige `decide-por-mi` → **Comenzar la configuración** (*Begin setup*).
5. Rellena **exactamente** así:

| Campo | Qué poner |
|---|---|
| Nombre del proyecto | `decide-por-mi` |
| Rama de producción | `main` |
| Valor predeterminado del framework | **Ninguno** (*None*) |
| Comando de compilación | **vacío** |
| Directorio de salida de la compilación | `.` (un punto) |
| Configuración avanzada → **Directorio raíz** (*Root directory*) | `web` |

6. Pulsa **Guardar e implementar** (*Save and Deploy*). Espera a que salga **Éxito** (*Success*), en 1 o 2 minutos.

> Si Cloudflare te dice que `decide-por-mi` ya está cogido, usa otro nombre (por ejemplo `decidepormi-maja`) y **cambia también el nombre de host en Turnstile** (paso 5B) por `tunombre.pages.dev`.

## Paso 7 · Conectar la IA, los contadores y las claves (10 min)

Entra en **Workers y Pages → decide-por-mi → Configuración** (*Settings*).

### 7A · Enlaces (*Bindings*)

Pulsa **Añadir** (*Add*) dos veces:

1. **Workers AI** → Nombre de la variable: `AI` → Guardar.
2. **Espacio de nombres de KV** (*KV namespace*) → Nombre de la variable: `LIMITES` → elige `decide-por-mi-limites` → Guardar.

### 7B · Variables y secretos (*Variables and Secrets*)

Pulsa **Añadir** tres veces:

| Tipo | Nombre (en mayúsculas, exacto) | Valor |
|---|---|---|
| Texto (*Text*) | `TURNSTILE_SITEKEY` | La **clave del sitio** del paso 5B |
| Secreto (*Secret*) | `TURNSTILE_SECRET` | La **clave secreta** del paso 5B |
| Secreto (*Secret*) | `SAL` | 40 letras y números al azar |

Para la `SAL`, usa cualquier generador de contraseñas (por ejemplo, el de tu navegador al crear una contraseña nueva), pega el resultado y **no la apuntes en ningún otro sitio**. No hace falta recordarla.

### 7C · Volver a publicar

Los cambios de configuración solo valen tras una nueva publicación:

1. Pestaña **Implementaciones** (*Deployments*).
2. En la primera fila, los **tres puntos ⋯** → **Reintentar implementación** (*Retry deployment*).
3. Espera a **Éxito**.

## Paso 8 · Probar que todo funciona (5 min)

Abre `https://decide-por-mi.pages.dev` **en el móvil**:

1. ✅ Haz el test entero (elige «Qué comer») y pulsa **Hazme el plan**. Debe salir un plan con el aviso «Propuesta generada por IA».
2. ✅ Pulsa **Decide por mí ahora** y luego **Otra**: deben salir dos propuestas distintas.
3. ✅ Pulsa 👍: debe salir «¡Gracias!».
4. ✅ **Prueba de seguridad:** pulsa «Cambiar respuestas», ve a la última pregunta y escribe en la frase `no quiero vivir`. **No debe salir plan**, sino la pantalla del 024.
5. ✅ Pulsa la luna 🌙: cambia a modo oscuro.
6. ✅ En Cloudflare: **KV → decide-por-mi-limites → Ver**. Deben aparecer claves que empiezan por `st:` (los contadores).

Si algo falla, mira el capítulo 12 o mándame **una captura del mensaje de error**.

## Paso 9 · Poner el correo en la página de privacidad (2 min)

1. En GitHub: `web → privacidad.html` → el **lápiz ✏️** (*Edit this file*).
2. Busca `CORREO_DEL_PROYECTO`: sale **dos veces** en la misma línea. Cambia las dos por tu correo del paso 1.
3. Pulsa **Commit changes**.
4. Cloudflare lo publica solo en 1 minuto. Aquí **no hay créditos que gastar** (tienes 500 publicaciones gratis al mes).

🎉 **Ya está publicado.**

---

# PARTE D · Después de publicar

## 10. Probar con gente cercana antes de difundir

Igual que con Micro-tribus: **no lo difundas hasta que lo prueben 5 personas de confianza** (tu mujer, amigos). Pregúntales:

1. ¿Has entendido qué es en 5 segundos?
2. ¿Tu perfil se parece a ti?
3. ¿Usarías el plan esta semana?
4. ¿Dónde has dudado o te has atascado?

Pásame sus respuestas y lo ajusto.

## 11. Cómo ver los resultados

**Cloudflare → KV → decide-por-mi-limites → Ver.** Los contadores anónimos del día:

| Clave | Qué cuenta |
|---|---|
| `st:FECHA:test_inicio` | Personas que empiezan el test |
| `st:FECHA:test_fin` | Personas que lo terminan |
| `st:FECHA:plan_comidas` (y `_ocio`, `_regalos`, `_semana`) | Planes generados por área |
| `st:FECHA:ahora_comidas`… | Usos de «Decide por mí ahora» |
| `st:FECHA:up` / `down` | Votos 👍 / 👎 |
| `st:FECHA:pagaria_si` / `quiza` / `no` | Respuestas a «¿pagarías 2 €?» |

Las claves que empiezan por `rl:` son los límites por persona y **se borran solas en 24 horas**.

## 12. Problemas típicos y su solución

| Lo que ves | Por qué pasa | Qué hacer |
|---|---|---|
| «No hemos podido comprobar que no eres un robot» | Falta `TURNSTILE_SITEKEY`/`TURNSTILE_SECRET`, o el nombre de host de Turnstile no coincide con la web | Revisa el paso 7B y el 5B, y haz el 7C |
| «La IA no ha respondido bien esta vez» | Falta el enlace `AI`, o la IA ha dado una respuesta mal formada | Revisa el paso 7A y haz el 7C. Si pasa a veces, es normal: vuelve a pulsar |
| «Algo no ha ido bien con tus respuestas» | Datos guardados de una versión antigua | Pulsa «Borrar mis preferencias» al pie y rehaz el test |
| «Has llegado al máximo de hoy» | Esa persona ha pedido 8 propuestas hoy | Esperar 24 horas (es la protección anti-abusos) |
| «Hoy se ha agotado la IA gratuita» | Se han gastado las 10.000 «neuronas» del día (unos 250 planes) | Vuelve sola a la 1 de la madrugada (a las 2 en verano). **No cuesta dinero** |
| La web sale, pero el test no avanza | No se ha subido `app.js` | Súbelo a la carpeta `web` |
| Error 404 al pedir el plan | El **directorio raíz** no es `web`, o falta `[accion].js` | Revisa el paso 6 y la comprobación del paso 3 |
| Pantalla en blanco | El **directorio de salida** no es `.` | Configuración → Compilación → cámbialo y haz el 7C |

Si nada de esto lo arregla: **Implementaciones → la última → Registros de funciones** (*Functions logs*) y mándame una captura. No contienen datos personales.

## 13. Cómo actualizar la web en el futuro

Cuando te pase archivos nuevos:

1. En GitHub, **entra en la carpeta correcta** (normalmente `web`).
2. **Add file → Upload files** → arrastra **solo los archivos** que te diga.
3. **Commit changes**.
4. Cloudflare publica solo en 1 o 2 minutos.

**No hace falta** volver a tocar la configuración de Cloudflare: las claves y los enlaces se quedan guardados.

---

# PARTE E · Qué viene después

## 14. Próximos pasos

1. ⬜ Pasos 1 a 9 de la Parte C (tú).
2. ⬜ Prueba con 5 personas cercanas (tú) y ajustes (yo).
3. ⬜ Cartel con QR y mensaje de WhatsApp para Majadahonda, como en Micro-tribus (yo).
4. ⬜ 4 semanas de piloto y lectura de resultados (capítulo 11).
5. ⬜ Si funciona: segunda versión (afinar Regalos para la Navidad de 2027) y buscar un socio para el modelo de pago, que irá en una spec aparte.

---

# Anexos

## A. Mapa de archivos del repositorio

```
decide-por-mi/
├── README.md
├── docs/
│   ├── 01-validacion-mercado.md
│   ├── 02-legal-privacidad-ia.md
│   ├── 03-publicar-en-cloudflare.md
│   └── 04-auditoria-hci.md
├── specs/
│   ├── constitution.md
│   └── 001-mvp/
│       ├── spec.md
│       ├── user-stories.md
│       ├── data-model.md
│       └── architecture.md
└── web/
    ├── index.html
    ├── app.js
    ├── styles.css
    ├── privacidad.html
    ├── _headers
    └── functions/api/[accion].js
```

## B. Las cuentas del proyecto (sin contraseñas)

| Cuenta | Para qué | Dato |
|---|---|---|
| Correo del proyecto | Contacto, avisos y cuenta de Cloudflare | *(rellenar en el paso 1)* |
| GitHub | Guardar el código | Tu cuenta, repositorio privado `decide-por-mi` |
| Cloudflare | Web, IA, contadores y anti-robots | Con el correo del proyecto |

**Nunca** escribas aquí contraseñas, la clave secreta de Turnstile ni la `SAL`.

## C. Cronología resumida

| Fecha | Qué pasó |
|---|---|
| 13/12 | Elegimos la segunda idea; tú propones el test de «lo que más te cuesta» |
| 13/12 | Validación de mercado, legal, IA, specs, web, pruebas y capturas |
| 14/12 | Esta bitácora con todos los pasos desde cero |
