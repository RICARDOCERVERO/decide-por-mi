# 03 · Publicar "Decide por mí" paso a paso

Tiempo: unos 40 minutos, una sola vez. Todo es gratis y **no hace falta tarjeta**.
Los nombres de los botones de Cloudflare pueden cambiar un poco; si no encuentras uno, busca una palabra parecida.

## Paso 0 · El email del proyecto

Usa el email que elijas en la pregunta del hilo (recomendado: uno nuevo, por ejemplo `decidepormi@outlook.com`). Con él crearás la cuenta de Cloudflare.

## Paso 1 · Subir el proyecto a GitHub (como en Micro-tribus)

1. En GitHub, pulsa **New repository**. Nombre: `decide-por-mi`. Marca **Private**. Pulsa **Create repository**.
2. En la página del repositorio vacío, pulsa **uploading an existing file**.
3. Abre el zip `decide-por-mi.zip` en tu ordenador y **entra en la carpeta `decide-por-mi`**.
4. Selecciona **lo que hay dentro** (`README.md`, `docs`, `specs` y `web`) y arrástralo a GitHub. **No arrastres la carpeta entera.**
5. Abajo, pulsa **Commit changes**.
6. Comprueba que existe `web/functions/api/[accion].js` (con los corchetes). Si no está, entra en `web/functions/api` y súbelo con **Add file → Upload files**.

## Paso 2 · Crear la cuenta de Cloudflare

1. Entra en dash.cloudflare.com y regístrate con el email del proyecto.
2. Activa la verificación en dos pasos: **icono de perfil → Perfil → Autenticación** (igual que hiciste en Netlify).

## Paso 3 · Crear el "cajón" de contadores (KV)

1. En el menú de la izquierda: **Almacenamiento y bases de datos → KV** (en inglés, *Storage & Databases → KV*).
2. **Crear** → nombre: `decide-por-mi-limites` → **Añadir**.

## Paso 4 · Crear el "no soy un robot" (Turnstile)

1. En el menú: **Turnstile → Añadir widget**.
2. Nombre: `Decide por mí`. En **Nombres de host** escribe: `decide-por-mi.pages.dev`.
3. Modo del widget: **Gestionado** (*Managed*). Pulsa **Crear**.
4. Te enseña dos claves. **Copia las dos en un lugar seguro** (por ejemplo, una nota privada):
   - **Clave del sitio** (*Site Key*): es pública.
   - **Clave secreta** (*Secret Key*): **no la compartas con nadie, ni conmigo.**

## Paso 5 · Publicar la web desde GitHub

1. En el menú: **Workers y Pages → Crear → pestaña Pages → Importar un repositorio de Git** (*Import an existing Git repository*).
2. Conecta tu GitHub y da permiso **solo** al repositorio `decide-por-mi`.
3. Elige `decide-por-mi` → **Comenzar la configuración**.
4. Rellena así:
   - Nombre del proyecto: `decide-por-mi` (la web será `decide-por-mi.pages.dev`; si está cogido, usa otro y cámbialo también en Turnstile).
   - Rama de producción: `main`.
   - Framework: **Ninguno**.
   - Comando de compilación: **vacío**.
   - Directorio de salida de la compilación: `.` (un punto)
   - **Directorio raíz** (en "Configuración avanzada"): `web`
5. Pulsa **Guardar e implementar**. Espera a que salga "Éxito".

## Paso 6 · Conectar la IA, los contadores y las claves

Entra en el proyecto `decide-por-mi` → **Configuración** (*Settings*).

**A. Enlaces (*Bindings*) → Añadir:**

1. **Workers AI** → Nombre de la variable: `AI` → Guardar.
2. **Espacio de nombres de KV** → Nombre de la variable: `LIMITES` → elige `decide-por-mi-limites` → Guardar.

**B. Variables y secretos → Añadir:**

| Tipo | Nombre | Valor |
| --- | --- | --- |
| Texto | `TURNSTILE_SITEKEY` | La **clave del sitio** del paso 4 |
| Secreto | `TURNSTILE_SECRET` | La **clave secreta** del paso 4 |
| Secreto | `SAL` | 40 letras y números al azar (usa un generador de contraseñas y no la apuntes en ningún otro sitio) |

Los nombres van **en mayúsculas y exactamente así**.

**C. Volver a publicar para que lo coja:** pestaña **Implementaciones** (*Deployments*) → en la última, los **tres puntos** → **Reintentar implementación** (*Retry deployment*).

## Paso 7 · Probar (5 minutos)

1. Abre `https://decide-por-mi.pages.dev` en el móvil.
2. Haz el test entero y pulsa **Hazme el plan**. Debe salir el plan con el aviso "Propuesta generada por IA".
3. Pulsa **Decide por mí ahora** y luego **Otra**.
4. Prueba de seguridad: rehaz el test y escribe en la frase "no quiero vivir". **No debe salir plan**, sino la pantalla del 024.
5. Pulsa el botón de la luna: cambia a modo oscuro.

Si algo falla, mándame una captura del mensaje de error, o de **Implementaciones → la última → Registros de funciones** (*Functions logs*). Esos registros no contienen datos personales.

## Paso 8 · Cambiar el email en la página de privacidad

En GitHub, abre `web/privacidad.html` → el lápiz ✏️ → cambia las dos veces que pone `CORREO_DEL_PROYECTO` por el email del proyecto → **Commit changes**. Cloudflare lo publica solo en 1 minuto (gratis; aquí no hay créditos que gastar).

## Cómo actualizar en el futuro

Cada vez que te pase archivos nuevos: en GitHub, entra en **la carpeta correcta** → **Add file → Upload files** → arrastra los archivos → **Commit changes**. Cloudflare publica solo. Tienes 500 publicaciones gratis al mes.

## Cómo ver las métricas

**KV → decide-por-mi-limites → Ver.** Las claves que empiezan por `st:` son los contadores anónimos del día (por ejemplo, `st:2026-12-20:up` = votos 👍 de ese día). Las que empiezan por `rl:` son los límites por persona y se borran solas en 24 horas.
