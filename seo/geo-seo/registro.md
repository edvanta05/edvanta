# Registro GEO/SEO de edvanta.co

Lo usa el workflow `/edvanta-geo-seo`. Cada cambio se anota con su fecha, el hallazgo, el commit, las URL y cómo se verificó. Cada mes se anota la medición.

## Línea base — 2026-11-29

- **Chequeo:** `seo/geo-seo/chequeo-2026-11-29.md`, con 1 ✗ y 20 ⚠. Hay 11 sitemaps con 5.874 direcciones, y llms.txt pesa 97 KB.
- **Search Console (informe del 26-nov):** 1.470 indexadas, 1.594 en «Descubierta: actualmente sin indexar», 124 en «Rastreada» y 83 con noindex.
- **Tráfico:** desde el 22-nov hay unas 150-220 impresiones al día y 0-1 clic. Antes, del 13 al 21-nov, hubo un pico de 1.600-2.700 impresiones y 10-25 clics al día. La caída coincide con la actualización principal de Google de noviembre de 2026 y con la publicación en serie de las tandas.
- **Bots:** los de búsqueda entran, salvo **PerplexityBot, que recibe 403**. Los de entrenamiento (GPTBot, ClaudeBot, CCBot) están bloqueados. El Content-Signal dice `search=yes,ai-train=no,use=reference`.
- **Panel de IA** (`preguntas-ia.md`): todavía no se ha medido.

## Hallazgos para el primer plan (falta la aprobación de Karla)

| # | Hallazgo | Dónde | Quién |
|---|---|---|---|
| 1 | PerplexityBot recibe 403: Perplexity no puede leer ni citar el sitio | Cloudflare → AI Crawl Control | Karla |
| 2 | Inicio con título de 78 caracteres y descripción de 183 | prerender del inicio / `index.html` | código |
| 3 | Vademécum: JSON-LD sin `author` ni `dateModified`, primer párrafo de 17 palabras y sin enlaces a fuentes oficiales | plantilla del vademécum (`scripts/prerenderizar-paginas.mjs`) | código y revisión de Karla |
| 4 | Clases abiertas: JSON-LD sin `author` ni `dateModified` y sin fecha visible | `api/lib/clase-publica.js` | código |
| 5 | Todos los sitemaps ponen como lastmod el día del build, así que Google deja de confiar en esa fecha | `scripts/generar-sitemaps.mjs` (usar `updated` o la fecha de git) | código |
| 6 | llms.txt de 97 KB: debería ser un índice breve, con lo largo en `llms-full.txt` | `scripts/llms-*.mjs` | código |
| 7 | `/carreras` (143 palabras) y `/br` (146) casi sin texto en el HTML | `scripts/lib/contenido-grafo-profesional.mjs`, `contenido-brasil.mjs` | código y contenido |
| 8 | Calidad de las tandas generadas (unos 3.500 artículos) frente a la caída desde el 22-nov | medir con `/seo content` en muestras antes de decidir | diagnóstico |
| 9 | Pendientes anteriores: perfiles de marca y `sameAs`, verificación en Bing Webmaster Tools, chunk de artículos de 1,66 MB que carga el inicio, VideoObject (falta la clave de la API de YouTube) | varios | Karla y código |

## Cambios

| Fecha | Hallazgo | Commit | URL | Verificación |
|---|---|---|---|---|
| 2026-12-02 | Ficha de curso: decía «Gratis: todo el contenido» y «comprar cuando quieras», aunque la primera unidad es gratis y el curso completo se paga; el precio no explicaba 60.000/65.000/199.000 ni el plazo de 7 días | Sin commit (árbol de trabajo) | `/curso-de-buenas-practicas-de-manufactura-bpm`, `/curso-de-aseguramiento-de-la-calidad-farmaceutica`, `/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica` y todas las fichas propias | `node --check`; 44 archivos y 573 pruebas API; 53 archivos y 842 pruebas frontend; build final correcto |
| 2026-12-02 | JSON-LD de curso: `isAccessibleForFree: true` prometía el curso entero; sin autor ni fechas; descripción truncada con puntos suspensivos | Sin commit (árbol de trabajo) | fichas de curso | `datos-de-curso.test.js`, `direcciones-publicas.test.js` |
| 2026-12-02 | Escuela de Calidad: 111 palabras y ningún curso propio en el HTML inicial | Sin commit (árbol de trabajo) | `/escuelas/calidad-y-produccion-farmaceutica` | HTML local: 240 palabras y 12 cursos propios enlazados; `escuela-calidad-html.test.js` |
| 2026-12-02 | `sitemap-paginas.xml`: 186/186 URL con la fecha del build como `lastmod` | Sin commit (árbol de trabajo) | `/sitemap-paginas.xml` | Se omite `lastmod` cuando el HTML no declara fecha real; el índice deja de anunciar fechas falsas |
| 2026-12-02 | Títulos y descripciones de BPM, aseguramiento y riesgos sin la sigla o la modalidad | Sin commit (árbol de trabajo) | tres fichas prioritarias | `meta-seo.test.js`; longitudes 56/53/55 y 144/150/149 |
| 2026-12-11 | Google renderizaba fichas y clases como «No encontramos este curso» / «No pudimos cargar la clase»: robots.txt bloqueaba `/api/ficha` y `/api/clase-publica` | `2ffb297` (+ merge `b5438a9`) | todas las fichas y clases de `sitemap-cursos.xml` | Desplegado (API reiniciada 17:49 UTC). Prueba en tiempo real de GSC: la ficha muestra «Curso de Manipulación de Alimentos» y la clase «Agonistas beta-2…». `robots.txt` y `X-Robots-Tag: noindex` comprobados en producción |
| 2026-12-11 | Valoraciones y precio del certificado bloqueados para Google en la clase | `7c722c1` | clases abiertas | Desplegado; `robots.txt` en producción con las dos reglas y `X-Robots-Tag: noindex`. Falta que Google relea robots.txt (hasta 24 h) |
| 2026-12-11 | Tres sitemaps vacíos («falta la etiqueta url/XML» en GSC) | `2ffb297` | `sitemap-articulos-{cursos,vademecum,estudiantes}.xml` | Ya no se generan (404). Quitados en Search Console por Claude con el OK de Karla; quedan 8 sitemaps |
| 2026-12-11 | Duplicada: `/curso-de-manipulacion-de-alimentos-en-edutin` con título casi igual al del curso propio | `a54490d` | esa ficha | Desplegado: «Curso de manipulación de alimentos en Edutin Academy». Indexación de la ficha propia solicitada en GSC (11-dic, 12:5x) |
| 2026-12-11 | LCP 2,9 s (43 URL de artículos): Google Fonts bloqueante y capturas del cuerpo pedidas al inicio | `bec657f` | plantilla de artículos (y todo el sitio por `index.html`) | Desplegado; hoja de fuentes `non-blocking` y fuentes aplicadas; imágenes del cuerpo con `loading=lazy`. El dato real lo da GSC/CrUX en ~28 días; validación de CWV ya estaba «Iniciada» |
| 2026-12-11 | Prueba de Assist que fallaba según la fecha del día | `6489bf1` | — | 703/703 pruebas API, 880/880 frontend |
| 2026-12-12 | Pesos: 59 imágenes de `public/img` sobre 100 KB (14,1 MB en total; portada de guía de 1,8 MB, karla.png de 696 KB) | `779b0a3` | portadas, foto de autora, logo PNG, og, WebP de secciones | Recomprimidas en su sitio con el mismo nombre: 5,5 MB. Auditoría estática: 0 imágenes de más de 150 KB |
| 2026-12-12 | Enlaces: 2 destinos rotos (`/contigo/ruta-oncologica/interes` en 61 artículos, `/guias/guia-ayunos`) y 21 enlaces que pasaban por una 301 | `0d4e000` | 119 archivos, 360 enlaces | Auditoría estática sobre 4.793 HTML: 0 rotos, 0 con redirección, 0 mal escritos. 6 redirecciones 301 nuevas en nginx |
| 2026-12-12 | Botones: enlaces de la franja superior con 20 px de alto (bajo el mínimo de 24 px); botones de estudio con emojis y sin `type` | `e6a25b6` | todas las páginas (cabecera) y artículos | 0 botones o enlaces sin nombre en 10 plantillas revisadas en vivo |
| 2026-12-12 | Enlazado: el HTML de `/cursos` no enlazaba ninguna ficha; 33 fichas sin ningún enlace interno | `142176f` | `/cursos` → 239 fichas → sus clases | En producción, `/cursos` enlaza las 239 fichas del sitemap |
| 2026-12-21 | Amplify: 935 fichas de curso y perfiles salían con el título y el canonical del inicio (132 «alternativa», 15 «duplicada» en Search Console) | `adb0479` | `/curso-de-…`, `/curso-…/clase/…`, `/carreras/…`, `/rutas/…`, `/competencias/…` | 20 fichas al azar del sitemap con canonical propio en producción |
| 2026-12-21 | Amplify: direcciones inexistentes respondían como copia indexable del inicio | `adb0479` | todas las rutas sin archivo | `/articulos/no-existe-xyz` con `noindex, follow` |
| 2026-12-21 | Amplify: 273 direcciones antiguas y códigos de Edutin sin redirección | `8ab8cb3` | `/curso/<n>`, `/cursos/<slug>`, `/cursos-gratis/<código>`, perfiles renombrados | Las 15 URL de «Duplicada» y «Con redirección» de Search Console redirigen a la vigente |
| 2026-12-21 | Sitemap índice sin fecha en cursos y profesional | `cb6813d` | 2 sitemaps | `sitemap-cursos` 2026-12-03 y `sitemap-profesional` 2026-11-10 en el índice |
| 2026-12-21 | 300 fichas de `/salud` y `/medicamentos` de plantilla (60–110 palabras propias), en «Rastreada, sin indexar»; salen las 61 que la poda del 12-dic dejó (aprobado por Karla) | `e1937ce` | `/salud/*`, `/medicamentos/*` | `noindex,follow` en producción y 0 URL de esas carpetas en `sitemap-salud.xml`; IndexNow: 1.999 direcciones, HTTP 200 |
| 2026-12-23 | Títulos y descripciones cortados por Google: 72 títulos de más de 60 caracteres y 15 descripciones de más de 155 | `7c395eb` | toda la aplicación y los dos prerenders | `tituloCorto` recorta en un límite de cláusula, sin puntos suspensivos; ninguno queda repetido |
| 2026-12-23 | Clases sin fecha visible aunque su JSON-LD ya la llevaba | `7c395eb` | clases abiertas sin revisión clínica vigente | «Publicada por Edvanta · Actualizada el …» en producción; chequeo de esa URL sin avisos |
| 2026-12-23 | 50 páginas de `/competencias` llegaban con unas 40 palabras | `7c395eb` | `/competencias/*` | 256 palabras en producción, con su FAQ en el JSON-LD |
| 2026-12-23 | 11 páginas de `/rutas` con unas 130 palabras y 21 portadas con entre 35 y 67 | `ebec0a4` | `/rutas/*` y 21 portadas | `/rutas/farmacovigilancia` 346, `/conecta` 134, `/recursos` 171 en producción; los 33 enlaces responden 200 |
| 2026-12-23 | 241 direcciones del mapa del sitio sin lastmod | `7975134`, `637119a` | páginas fijas, herramientas, guías, categorías, Brasil | 1.064 de 1.064 con fecha en el build; en producción, `sitemap-paginas` 142/142, `herramientas` 10/10, `salud` 298/298. La fecha se sella con `node scripts/sellar-fechas.mjs` porque el build de Amplify no tiene historia de git |
| 2026-12-23 | Las 11 rutas sembradas sin tildes («Quimicos farmaceuticos», «Reconocer senales») | `0b9290f` | base de datos, migración 260 | 49 textos corregidos; `/api/learning-paths/farmacovigilancia` con tildes. Carreras y 50 competencias revisadas: ya estaban bien |
| 2026-12-23 | Hubs y herramientas delgados: `/herramientas` con 63 palabras, `/carreras` 165, cada herramienta entre 139 y 172 | `0441e2e` | 6 hubs y 9 herramientas | En el build: `/herramientas` 197, `/escuelas` 289, creador de hoja de vida 321, analizador 300. Los 39 enlaces responden 200 |
| 2026-12-24 | Portadas de 6 cursos propios daban 404 (archivo perdido en la mudanza del 14-dic) | `1f83ad2`, `6b09992` (PR #8) | 23 fichas y clases | En producción: Validaciones y Autocuidado comparten su portada editorial; BPM, la imagen general (sin 404) |
| 2026-12-24 | Alt de 70 artículos de Feliz Sin Tiroides que describía otra foto | `9933305` (PR #8) | `/articulos/*` de la marca | En producción, té verde: «Mujer anota en su agenda…» |
| 2026-12-24 | Capturas del artículo del INVIMA sin ancho ni alto (CLS) | `624fff8` (PR #8) | la página con más impresiones | En producción: `width="640" height="320"` |
| 2026-12-24 | Páginas delgadas: curso en vivo (44 palabras), `/feliz-sin-tiroides` (38), `/contigo/tiroides` y sus guías | `af4f850` (PR #8) | 4 páginas | En producción: 219, 1.233 y 558 palabras |
| 2026-12-24 | Fotos de encabezado de los cursos de marketing y dos figuras de clases de más de 200 KB | `ffba836`, `1d9ba40` (PR #8) | 5 fichas, 2 clases | Build y pruebas |
| 2026-12-24 | 8 H1 de cursos externos repetían «curso» y 5 direcciones mal escritas | `b42e4f3`, `0f3be64` | 8 fichas, 5 direcciones con su redirección | En producción (25-dic, 05:32 UTC): las 5 nuevas con canonical propio y H1 corregido; las 5 viejas y las `/cursos/udemy-…` redirigen directo a la nueva; el sitemap de cursos lista solo las nuevas |
| 2026-12-24 | La portada que promete «curar» era cabecera de 11 artículos de salud | `7789671` | 11 artículos | En producción: `dieta-antiinflamatoria-hashimoto` comparte la foto de la marca |
| 2026-12-24 | P3: 102 medicamentos con artículo para pacientes y monografía. Se conservan las dos y se marca el público de cada una | `8dcd3fc` | 204 páginas | En producción: «Para pacientes: …» en `/vademecum/alopurinol` y `audience` en el JSON-LD de las dos plantillas |
| 2026-12-25 | `/atenfarmaclinic` con 43 palabras y 2 enlaces | `94bb347` | 1 página | En el build: 794 palabras y 70 enlaces, todos con página |

### Nota de despliegue (25-dic)

La API (EC2) no se actualiza en el mismo momento que Amplify. Con el PR #9, Amplify construyó el sitio
antes de que la API corriera la migración 273, y las fichas salieron con los datos viejos. Se arregló
relanzando «Desplegar en Amplify» a mano cuando `api.edvanta.co/api/health` mostró un `started_at` nuevo.
Cuando un cambio toca datos de la API que el build lee, hay que comprobar eso antes de dar el despliegue por terminado.

### Pendiente tras el 11-dic

- **No pedir indexación ni validar** hasta que la prueba en tiempo real salga sin bloqueos de lecturas públicas (decisión de Karla, 11-dic). Repetir la prueba de la clase de agonistas beta-2 cuando Google relea robots.txt; si sale limpia, validar «Rastreada: actualmente sin indexar» filtrando por `sitemap-cursos.xml`.
- La indexación de `/curso-de-manipulacion-de-alimentos` se pidió antes de esa decisión, con la ficha ya bien renderizada pero con robots.txt aún en caché de Google. No se repite.
- Logo de 135 KB pedido dos veces (`/img/logo-edvanta.png` y `?v=…`) en la ficha: «Otro error» en la prueba de Google; candidato a optimizar.
- Contenido delgado: competencias, rutas, portadas, hubs y herramientas, hechos el 23-dic. Quedan `/br` (173 palabras, en portugués) y las fichas de salud breves, que ya están en `noindex` desde el 21-dic.
- Vademécum: las 167 fichas no enlazan ninguna fuente oficial y su primer párrafo es la lista de temas, no una respuesta de 25 a 80 palabras. Las dos cosas son contenido clínico: las decide y revisa Karla. Las fuentes por medicamento (MedlinePlus, CIMA) no se pueden verificar desde la sesión porque esos dominios no están permitidos en la red.
