# Diagnóstico de Search Console y Analytics — 19 de diciembre de 2026

Propiedad leída: `https://edvanta.co/` (prefijo de URL). La cuenta de la universidad no tiene acceso a la propiedad de dominio `sc-domain:edvanta.co`. Indexación con datos al 13-dic; rendimiento al 18-dic.

## Lo que muestran los datos

| Métrica | Valor |
|---|---|
| Clics, últimos 3 meses | 234 |
| Impresiones, últimos 3 meses | 26.942 |
| Clics, últimos 28 días | 60 (37 son la búsqueda «edvanta») |
| Impresiones, últimos 28 días | 6.076 |
| Posición media, 28 días | 55,9 |
| Impresiones diarias, 13 al 21 de noviembre | 1.000 a 2.700 |
| Impresiones diarias desde el 22 de noviembre | 42 a 330 |
| Impresiones diarias desde la migración (16 y 17 de diciembre) | 42 |
| Páginas indexadas | 1.667 |
| Páginas sin indexar | 1.545; de ellas, 1.078 «Descubierta, sin indexar» |
| Analytics, últimos 7 días | 100 usuarios activos; 47 sesiones de búsqueda orgánica; 16 sesiones desde asistentes de IA; **0 eventos clave** |

Hay dos caídas superpuestas:

1. **22 de noviembre:** la actualización principal de Google (plan en `seo/plan-recuperacion-core-update.md`).
2. **14 de diciembre en adelante:** la migración a AWS Amplify rompió las fichas de curso y los perfiles. Las corrige este diagnóstico (problemas 1 y 2).

## Problemas y prompts

Cada prompt se puede ejecutar tal cual en una sesión nueva de Claude Code dentro del repositorio.

### 1. Las fichas de curso y los perfiles salen como copia del inicio — **corregido en este commit**

- **Evidencia:** las 863 URL de `sitemap-cursos.xml` (incluidas 624 clases abiertas) y las 72 de `sitemap-profesional.xml` respondían con el título y el canonical de la portada (`https://edvanta.co/`). Medido en producción el 19-dic, con muestras de 61 cursos y los 72 perfiles. Salud, páginas, Brasil, herramientas, comunidades y artículos estaban bien.
- **Causa:** con Coolify, nginx pedía a la API el HTML de `/curso-…`, `/carreras/…`, `/rutas/…` y `/competencias/…`. Amplify no tiene ese proxy y servía `index.html`.
- **Corrección:** `scripts/prerenderizar-desde-api.mjs` corre en el build de Amplify. Pide a `api.edvanta.co` cada página del sitemap, la guarda como HTML estático y le pone los archivos compilados de ese build. Prueba: `src/__tests__/amplify-paginas-de-api.test.js`.
- **Límite:** el contenido de las fichas (precio, unidades, opiniones) se actualiza en cada despliegue, no al instante. Un curso nuevo queda sin ficha estática hasta el siguiente push a `main`.

### 2. Toda URL inexistente responde 200 como copia indexable del inicio — **corregido en este commit**

- **Evidencia:** `https://edvanta.co/articulos/no-existe-xyz` respondía 200, con `index, follow` y canonical a `/`.
- **Corrección:** `spa_fallback` de Amplify pasa a `__aplicacion__.html`, una copia de `index.html` con `noindex, follow` y sin canonical (`scripts/plantilla-de-respaldo.mjs`). `index.html` no cambia, porque la API lo usa como plantilla.
- **Pendiente:** una respuesta 404 real. Requiere que Amplify Gen 3 permita un estado 404 para las direcciones sin archivo y la lista de secciones de la aplicación. Prompt:

> Lee `amplify.jsonc` y la documentación de Amplify Gen 3 sobre `spa_fallback` y `routes`. Propón cómo responder 404 con `dist/404.html` a las direcciones que no son de la aplicación, sin romper `/aula`, `/fst-app`, `/cuenta`, `/mi-espacio`, `/vida-360`, `/app`, `/admin`, `/diagnostico`, `/academia/*`, `/certificados/*` ni las rutas de React de `src/App.jsx`. No cambies nada hasta mostrarle a Karla la lista de rutas y el riesgo.

### 3. Las URL antiguas de cursos ya no redirigen (301)

- **Evidencia:** en Search Console aparecen 15 «Duplicada, Google eligió otra canónica» y 57 «Página con redirección». Ejemplos: `/cursos/nutricion-avanzada-9767`, `/cursos-gratis/sh-22225`, `/carreras/aseguramiento-calidad`. Hoy responden 200 con la aplicación. Con Coolify, la API respondía 301 a la URL vigente (comprobado el 19-dic en `api.edvanta.co/api/paginas/...`).
- **Por qué no va en `routes`:** Amplify admite 100 rutas y ya hay 79.
- **Prompt:**

> En el build de Amplify, genera páginas de redirección para las direcciones antiguas de cursos y perfiles. Lee el historial de slugs que usa la API para sus 301 (tabla `public_slugs` y `api/routes/paginas-publicas.js`). Expón por la API una lista de solo lectura de `ruta antigua → ruta vigente`, o léela en el build. Escribe en `dist/<ruta antigua>.html` un HTML mínimo con `<link rel="canonical">` a la vigente, `<meta http-equiv="refresh" content="0; url=…">` y un enlace visible. Incluye `/curso/<n>`, `/cursos/<id>` y `/cursos-gratis/<id>`. Agrega la prueba y verifica 10 URL de Search Console con curl.

### 4. 1.078 páginas «Descubierta, actualmente sin indexar»

- **Causa probable:** la señal de calidad del sitio tras el 22-nov, sumada a cientos de URL de plantilla. El problema 1 sumó 935 URL que parecían copia del inicio.
- **Prompt (después de desplegar 1 y 2, y de 7 días de datos):**

> Exporta de Search Console el detalle de «Descubierta, actualmente sin indexar» y «Rastreada, sin indexar» de la propiedad `https://edvanta.co/`. Crúzalo con los sitemaps y con `seo/geo-seo/gsc-2026-12-12/paginas-con-impresiones.tsv`. Clasifica las URL por plantilla (curso, clase, artículo, salud, vademécum, perfil) y propón a Karla, con datos, cuáles reforzar, cuáles fusionar y cuáles sacar del sitemap. No pongas noindex ni borres nada sin su sí.

### 5. Artículos que perdieron posición tras el 22 de noviembre

- **Evidencia:** en 28 días, `trimetoprim-sulfametoxazol-para-que-sirve` tuvo 414 impresiones en posición 73,5; `omeprazol-para-que-sirve`, 215 en 79,8; `losartan-para-que-sirve`, 174 en 69,8; `metformina-para-que-sirve`, 113 en 71,7; `como-consultar-registro-sanitario-invima`, 178 en 27,1.
- **Prompt:**

> Usa `/edvanta-articulos mejorar <slug>` con trimetoprim-sulfametoxazol, omeprazol, losartán y metformina (los «para qué sirve» con más impresiones y posición mayor de 60). Verifica cada dato en la ficha técnica de CIMA el mismo día y compara con los 5 primeros de la SERP en Colombia. Presenta a Karla la tabla de afirmaciones y fuentes antes del commit.

### 6. Analytics no mide conversiones

- **Evidencia:** 0 eventos clave en los últimos 7 días. Sin ellos no se sabe qué páginas orgánicas traen inscripciones ni compras.
- **Quién:** Karla, en Analytics → Administrar → Eventos. Marcar como evento clave los eventos que ya envía el sitio. Prompt:

> Busca en `src/` cada llamada a `gtag('event', …)` o al helper de analítica, y lista los eventos que envía el sitio: inscripción, inicio de pago, compra, registro, descarga de guía. Escribe para Karla los pasos en Analytics para marcarlos como eventos clave y dime cuáles faltan.

### 7. Acceso a Search Console

- La cuenta de la universidad entra a la propiedad `https://edvanta.co/`, pero no a la propiedad de dominio `sc-domain:edvanta.co`, que reúne `www`, `http` y subdominios.
- **Quién:** Karla. Desde la cuenta propietaria de la propiedad de dominio, en Configuración → Usuarios y permisos, dar acceso completo a la cuenta con la que trabaja.

### 8. El sitemap índice no tiene `lastmod` en cinco sitemaps

- `sitemap-paginas`, `sitemap-brasil`, `sitemap-herramientas`, `sitemap-cursos` y `sitemap-profesional` aparecen sin fecha en `sitemap-index.xml`. Es menor, pero le dice a Google cuándo volver.
- **Prompt:**

> En `scripts/generar-sitemaps.mjs`, pon en cada `<sitemap>` del índice el `lastmod` más reciente de sus URL. Para cursos y profesional, que vienen de la API, usa su `lastmod` si lo traen; si no, deja el elemento sin fecha. No uses la fecha del build.

## Qué no se hizo

- No se pidió indexación ni se reenvió ningún sitemap a Google.
- No se hizo push: los commits están en la copia local, encima de los 14 commits de la migración a AWS.
