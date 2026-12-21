# Diagnóstico de Search Console — 21 de diciembre de 2026

Leído en Search Console (propiedad `https://edvanta.co/`, cuenta de la universidad) y comprobado en producción con curl y PageSpeed Insights el 21-dic. Indexación con datos al 17-dic; rendimiento al 20-dic; Core Web Vitals al 19-dic.

## 1. Lo que dicen los datos

**Sin sanciones:** Acciones manuales y Problemas de seguridad dicen «No issues detected».

**Rendimiento diario (impresiones):**

| Periodo | Impresiones/día | Posición |
|---|---|---|
| 21-sep al 4-nov | 0–6 | — |
| 5 al 10-nov | 112–228 | 7,6–9,4 |
| 11 al 21-nov (Google probó el sitio durante la actualización) | 459–2.715 | 15–30 |
| 22-nov al 15-dic | 111–330 | 53–78 |
| 16 y 17-dic (migración) | 42 | 45–62 |
| 18 al 20-dic | 123–154 | 77–84 |

El sitio no perdió un tráfico ganado durante años. Empezó a aparecer el 5-nov, Google lo probó arriba del 11 al 21-nov y lo devolvió a un nivel parecido al inicial, con peor posición. La migración costó dos días de impresiones (16 y 17-dic), no una caída sostenida.

**Últimos 28 días:** 44 clics, 4.308 impresiones, CTR 1 %, posición media 69,4.
- 30 de los 44 clics son la búsqueda «edvanta». Sin la marca quedan 14 clics.
- De las 1.000 consultas, 797 están en posición 51 o peor: 2.319 impresiones y 0 clics.
- 66 consultas están en el top 10. Salvo «edvanta», casi no tienen clics.

| Plantilla (28 días) | Páginas con impresiones | Impresiones | Clics | Posición |
|---|---|---|---|---|
| Artículos | 115 | 2.650 | 4 | 71,3 |
| Salud, vademécum y medicamentos | 115 | 1.381 | 1 | 72,6 |
| Inicio | 1 | 102 | 35 | 3,8 |
| Clases abiertas | 34 | 71 | 0 | 30,2 |
| Fichas de curso | 22 | 48 | 2 | 46,5 |

**Indexación:** 1.652 indexadas y 1.563 sin indexar.

| Motivo | Páginas | Validación |
|---|---|---|
| Descubierta, actualmente sin indexar | 1.075 | iniciada |
| Rastreada, actualmente sin indexar | 145 | fallida |
| Página alternativa con canonical adecuada | 132 | sin iniciar |
| Excluida por noindex | 110 | fallida |
| Página con redirección | 57 | sin iniciar |
| Duplicada, Google eligió otra canónica | 15 | iniciada |
| Bloqueada por 403 | 14 | sin iniciar |
| Bloqueada por robots.txt | 11 | sin iniciar |
| No encontrada (404) | 3 | fallida |
| Error del servidor (5xx) | 1 | iniciada |
| Soft 404 | 0 | aprobada |

**Core Web Vitals:** en móvil y en escritorio hay 16 URL «por mejorar», agrupadas con el inicio. En móvil el LCP es de 2,9 s (límite 2,5 s), y la validación falló el 15-dic. En PageSpeed (móvil, 21-dic) el rendimiento es 76, con LCP de 4,5 s y TBT de 350 ms.

## 2. Los 49 mensajes de Search Console

- **Abiertos (17):** «Nuevos motivos impiden indexar» y «Algunas correcciones fallaron». Todos remiten a los motivos de la tabla de indexación y se resuelven con los problemas P1 a P5.
- **Datos estructurados:** todo resuelto. Fragmentos de producto en 30 páginas, imagen de Merchant listings en 8 y `dateModified` de la página de perfil en 1. Quedan advertencias no críticas de Merchant listings (`shippingDetails` y `hasMerchantReturnPolicy`).
- **Core Web Vitals:** se validó el LCP en móvil (126 URL) y en escritorio (95). Hoy son 16 en cada uno, y la validación falló (P6).
- **Informativos (sin acción):** «validando…», los hitos de 5, 15 y 50 clics, la asociación con Analytics y la bienvenida.

## 3. Problemas, causa y solución

### P1. Fichas, clases y URL antiguas salen como copia del inicio

- **Search Console:** 132 «Página alternativa con canonical», 15 «Duplicada, Google eligió otra canónica» y 57 «Página con redirección». La mayoría se rastreó el 15-dic.
- **Ejemplos en producción hoy:** `/curso-de-regulacion-sanitaria-de-gases-medicinales`, `/curso-de-psicofarmacologia/clase/…`, `/curso/41`, `/cursos/power-bi` y `/cursos/nutricion-avanzada-9767`. Todas responden 200 con el título y el canonical de `https://edvanta.co/`.
- **Causa:** Amplify sirve `index.html` en las rutas que antes armaba la API.
- **Solución:** ya está en los 24 commits locales (`prerenderizar-desde-api.mjs`, `redirecciones-antiguas.mjs` y `plantilla-de-respaldo.mjs`), y el build quedó verificado: 935 páginas y 273 redirecciones.
- **Quién:** push (con el sí de Karla) y después «Validar corrección» de los tres motivos (Karla).
- **Cómo se comprueba:** curl de los ejemplos (título propio, canonical propio o redirección) y el informe de indexación a las 2 o 3 semanas.

### P2. 302 fichas de salud delgadas y con texto de plantilla (YMYL)

- **Search Console:** dominan «Rastreada, sin indexar» (`/salud/tacrolimus`, `/salud/ginseng`, `/salud/cabergolina`, `/salud/espirulina`, `/salud/carnitina`…). `/medicamentos/aspirina` tuvo 169 impresiones en la posición 87.
- **Medición:**
  - `/salud/*` (201 en el sitemap): unas 140 palabras de cuerpo, de las que cerca de 60 son propias. Ejemplo: «Qué dice la evidencia: Evidencia sólida.».
  - `/medicamentos/*` (101): unas 174 palabras.
  - Una página vacía del sitio, solo con menú y pie, ya tiene unas 230 palabras.
- **Texto mal escrito:** sale de la plantilla. Ejemplo: «pertenece al grupo de antiagregante y aine» en lugar de «pertenece a los antiagregantes y AINE».
- **Por qué importa:** son 302 páginas de salud indexables, cortas y casi idénticas. Es el patrón que la actualización de noviembre castiga en todo el sitio.
- **Generador:** `scripts/seo-rutas-fijas.mjs` (fichas de la biblioteca de salud y de medicamentos).
- **Opciones para Karla (no se pone noindex sin su sí):**
  1. Sacarlas del sitemap y ponerles `noindex,follow` mientras se reescriben, igual que con los 2.500 artículos del 30-nov. Recomendado.
  2. Fusionar cada una con la página más completa del mismo medicamento (P3), con una redirección.
  3. Reescribir primero las que tienen impresiones, con revisión clínica.

### P3. El mismo medicamento compite consigo mismo (canibalización)

- **Datos:** 102 medicamentos tienen en el sitemap `/articulos/<x>-para-que-sirve` y `/vademecum/<x>`. En 28 días, por ejemplo:
  - metformina: 99 impresiones en posición 82 contra 16 en posición 78;
  - azitromicina: 42 en 64 contra 38 en 57;
  - atorvastatina: 41 en 65 contra 19 en 54;
  - sertralina: 48 en 68 contra 6 en 74;
  - loratadina: 11 en 47 contra 26 en 69.
- **Por qué importa:** Google reparte la señal entre las dos y ninguna sube.
- **Solución:** una página por medicamento. Se queda la que tiene más impresiones o más contenido, recibe lo útil de la otra y la otra redirige. Amplify admite 100 rutas y ya usa casi 80, así que las 102 redirecciones van con el mismo método de `redirecciones-antiguas.mjs`, con una lista fija.
- **Quién:** Karla decide el criterio y revisa clínicamente lo que se fusiona. El código lo hace Claude.

### P4. 1.075 «Descubierta, actualmente sin indexar»

- **Ejemplos:** `/articulos/abacavir-para-que-sirve`, `abemaciclib`, `abiraterona`, `adalimumab`, `agalsidasa`, `alglucosidasa-alfa`… y `/academia/retos/*`. Google las conoce pero ni las rastrea.
- **Causa:** el sitio tiene más URL de las que Google considera que vale la pena rastrear. Hay 155 «para qué sirve» en el sitemap de artículos, muchas de principios activos que casi nadie busca en Colombia.
- **Solución:** no se arregla URL por URL. Baja sola cuando P2 y P3 reducen el sitemap a lo que tiene valor. Después se cruza con las impresiones de 3 meses y se proponen salidas del sitemap (sin borrar nada).

### P5. Las portadas de los cursos propios dan 404

- **Search Console:** `/api/cursos-edvanta/5/portada` aparece como 404 el 14-dic, y `/api/cursos-edvanta/7/portada` como bloqueada por robots.txt.
- **En producción:** `api.edvanta.co/api/cursos-edvanta/{1,2,3,5,6,7}/portada` responden 404. La ruta existe (`api/routes/courses.js`, `ownCourseCoverRoute`) y responde 404 cuando `storage.exists()` falla.
- **Causa:** los archivos del aula no llegaron al almacenamiento de AWS en la migración. Coolify sigue encendido con sus volúmenes; es probable que estén ahí, pero no se pudo comprobar desde fuera.
- **Efecto:** 23 páginas del build declaran como imagen (og:image y `Course.image`) `https://edvanta.co/api/cursos-edvanta/<id>/portada`, que da 404 de dos maneras: el archivo no está, y edvanta.co/api/* responde 404 a propósito.
- **Solución:**
  1. Diego copia el almacenamiento del aula de Coolify a S3 o a EC2.
  2. En código (`api/routes/paginas-publicas.js:254` y `api/lib/clase-publica.js:165`), las rutas `/api/…` absolutas se arman con el origen de la API, no con `SITE_URL`.
- **No apagar Coolify** hasta copiar esos archivos.

### P6. LCP del inicio en móvil: 2,9 s en datos reales y 4,5 s en laboratorio

PageSpeed Insights (móvil, Moto G Power, 4G lenta):

| Hallazgo | Dato | Solución | Archivo o panel |
|---|---|---|---|
| El elemento LCP (`/img/hero/estudia-online-certifica-900.webp`) no está en el HTML estático: lo inserta el JavaScript | 900 ms de «retraso de carga» del LCP | Poner la imagen en el inicio prerenderizado o con `<link rel="preload" as="image" fetchpriority="high">`. Hoy se precarga el logo. | `index.html`, `scripts/prerenderizar-paginas.mjs` |
| Portadas de 1440×810 que se muestran a 515×290 | 826 KiB de ahorro | Variantes de 640 y 960 px con `srcset` y `sizes` (53 imágenes en `public/img/cursos/portadas-2026/`) | componentes de tarjetas de curso |
| Caché del navegador de 3 s en `/assets/*` e `/img/*` | 1.625 KiB por visita repetida | `Cache-Control: public, max-age=31536000, immutable` | Amplify o CloudFront (Diego) |
| `articulos-*.js` (204 KiB) y `supabase-*.js` (53 KiB) se cargan en el inicio | 64 KiB de JS sin usar, 3 tareas largas, TBT de 350 ms | Cargar esos módulos solo donde se usan | rutas de `src/App.jsx` |
| CSS de 44 KiB que bloquea | 330 ms | CSS crítico en línea, o dividir el CSS por ruta | build de Vite |

**Cómo se comprueba:** PageSpeed en móvil por debajo de 2,5 s de LCP y «Validar corrección» en Core Web Vitals.

### P7. Consultas en el top 10 que no reciben clics (CTR)

- «cefalosporinas generaciones»: 84 impresiones en la posición 5,8, con 0 clics (28 días).
- `/articulos/como-consultar-registro-sanitario-invima`: 2.900 impresiones en la posición 10, CTR 0,4 % (3 meses).
- `/articulos/te-verde-tiroides-beneficios-precauciones`: 868 impresiones en la posición 5,8, CTR 0,6 %.
- `/articulos/alimentos-suplementos-levotiroxina`: 658 impresiones en la posición 5,5, CTR 0,6 %.
- **Solución:** reescribir el título y la descripción para la intención de búsqueda (respuesta directa, año y dato concreto) en `src/data/articulosSEO.js` o en el frontmatter, con un máximo de 60 y 155 caracteres. Es barato y se mide en dos semanas. El artículo de té verde y el de alimentos ya tienen cambios aprobados en los commits locales.

### P8. Posición de 60 a 90 en las búsquedas de medicamentos (el problema de fondo)

- Las búsquedas «losartan», «omeprazol para qué sirve», «dipirona», «trimetoprima sulfametoxazol», «aspirina» y otras están entre las posiciones 70 y 95. Compiten con MedlinePlus, CIMA, Mayo Clinic y los laboratorios.
- **Causa:** es contenido de salud (YMYL) en un dominio que empezó a aparecer en noviembre, con muchas páginas en serie. Google necesita señales de experiencia y confianza que todavía no ve.
- **Solución (de semanas a meses):**
  - menos páginas y mejores (P2 a P4);
  - la autora y la revisora visibles, con credenciales, y en el JSON-LD;
  - fuentes oficiales en cada ficha;
  - menciones y enlaces reales: universidad, gremios y medios;
  - concentrarse en las búsquedas donde Edvanta puede ganar (INVIMA, regulatorio, tiroides, cursos) antes que en «para qué sirve» genéricos.

### P9. Menores

- **`?v=<timestamp>` en URL de artículos** (por ejemplo `/articulos/carrera-de-quimica-farmaceutica-en-colombia?v=1795132801550`): sale de la recarga de `src/components/ErrorBoundary.jsx`. El canonical está bien. Solución: quitar el parámetro con `history.replaceState` al recargar.
- **403 (14):** las URL de ejemplo ya responden 200 (`/salud/propranolol`, `/salud/colina`…). Fue un fallo pasajero del 14-dic: se pide «Validar corrección».
- **5xx (1):** `/guias/dieta-antiinflamatoria` hoy redirige (301) a `/guia/alimentacion-antiinflamatoria`: se valida.
- **404 (3):** `/enfermedades/hipertiroidismo` ya responde 200. La clase de psicofarmacología se resuelve con P1 y la portada con P5.
- **robots.txt (11):** `/fst-app/*`, `/cuenta?next=…` y `/vida-360` son intencionales: no se valida.
- **noindex (110):** son clases que no se indexan a propósito (no están en el sitemap) y páginas como `/articulos/categoria/auditoria` y `/nutrifst`. Son intencionales: no se vuelve a pedir validación, porque cada intento genera otro mensaje de «fallida».

## 4. Orden de ejecución

| # | Qué | Quién | Necesita |
|---|---|---|---|
| 1 | Push de los 24 commits y verificación (P1) | Claude | sí de Karla |
| 2 | Portadas: arreglo en código del origen de la API (P5) | Claude | — |
| 3 | Copiar los archivos del aula de Coolify a AWS (P5) | Diego | — |
| 4 | LCP del inicio: imagen principal en el HTML, variantes de portadas y módulos diferidos (P6) | Claude | — |
| 5 | Caché de un año en `/assets` e `/img` (P6) | Diego | — |
| 6 | 302 fichas delgadas fuera del sitemap y con noindex mientras se reescriben (P2) | Claude | sí de Karla |
| 7 | Una página por medicamento en 102 pares (P3) | Claude, con revisión de Karla | criterio de Karla |
| 8 | Títulos y descripciones de las 4 páginas con CTR bajo (P7) | Claude | revisión de Karla |
| 9 | Validar correcciones en Search Console: alternativa, duplicada, redirección, 403, 404, 5xx y CWV | Karla | después de 1 a 5 |
| 10 | Medición semanal: indexadas contra sin indexar, clics sin marca y posición de las 4 páginas de P7 | Claude | — |
