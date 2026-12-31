# Agent Guide

Read this before editing. The owner asked not to delete existing project files or assets unless explicitly requested.

## Project Identity

This repository powers **Edvanta / Biblioteca Profesional KH**, a commercial education platform for Karla Hernandez.

Public brand areas:

- **Biblioteca Profesional KH**: free course discovery, professional templates, dashboards, career and pharmacy/health resources.
- **Feliz Sin Tiroides**: thyroid-health education, ebooks, free resources and services.
- **Feliz Sin Tiroides App** (`/fst-app`): HealthTech companion app with NutriFST IA (local knowledge engine), levothyroxine tracking, meal scanner, menus, symptoms diary, shopping list, radioiodine prep mode and consultation PDF report.
- **AtenFarmaClinic**: clinical pharmacy education and resources.

Production target: `https://edvanta.co`.

## Current Architecture

The current architecture is a Docker Compose stack in Coolify:

```text
Cloudflare
  -> Coolify / Traefik
    -> web container (nginx, port 80)
      -> React static build
      -> /api/* proxy to api:3000
    -> api container (Node 20 + Express)
      -> PostgreSQL
      -> Mercado Pago
      -> Resend
```

Important: older docs mentioned `Dockerfile.web`, `api/Dockerfile`, Netlify functions and a separate public `api.edvanta.co`. The current repo uses:

- `Dockerfile` for frontend/nginx.
- `Dockerfile.api` for backend.
- `docker-compose.yaml` for Coolify.
- `nginx.conf` to proxy `/api/*` to internal `api:3000`.

## Tech Stack

- React 18
- Vite 8
- React Router 7
- Tailwind CSS 3
- Node 20
- Express 4
- PostgreSQL (`pg`)
- Mercado Pago SDK
- Resend API via `fetch`
- Nginx
- Docker Compose
- Coolify

## Commands

Frontend:

```bash
npm install
npm.cmd run build
```

Backend syntax check:

```bash
cd api
npm install
node --check server.js
```

SEO de cursos (500 blogs + 30.000 keywords):

```bash
npm.cmd run seo:cursos
```

SEO de vademécum, cursos y comunidades (1.000 artículos):

```bash
npm.cmd run seo:vademecum1000
```

SEO para estudiantes y materias de Química Farmacéutica (1.000 artículos):

```bash
npm.cmd run seo:estudiantes1000
```

Fecha de las páginas fijas en el mapa del sitio (ejecutar tras cambiar el
texto de las páginas fijas, las herramientas o las guías, antes de publicar;
el build de producción no tiene historia de git y lee el sello):

```bash
node scripts/sellar-fechas.mjs
```

Windows note: use `npm.cmd` if PowerShell blocks `npm.ps1`.

## Key Files

| File | Purpose |
|---|---|
| `src/App.jsx` | Public frontend routes |
| `src/config/api.js` | Builds API URLs; empty `VITE_API_URL` means relative `/api` |
| `src/lib/analitica.js` + `api/lib/aula/analitica.js` | First-party analytics: site tracker, collector `POST /api/aula/analitica/eventos`, reports and people segments. Panel `/aula/admin/analitica` (`/admin/tracking` redirects there; old panel at `/admin/tracking/anterior`). Privacy rules (consent, health pages area-only, 180-day retention) in `docs/ANALITICA.md` |
- `api/lib/aula/estrategia/` + `src/aula/pages/admin/estrategia/`: commercial strategy panel at `/aula/admin/estrategia` (next actions, forecast, customer groups, campaigns and attribution, A/B tests, simulator). It proposes; it never sends, prices or publishes. Methods and limits in `docs/ESTRATEGIA-COMERCIAL.md`.
| `src/config/links.js` | WhatsApp, Hotmart, email and social links |
| `src/context/CartContext.jsx` | Global cart and localStorage persistence |
| `src/data/products.js` | Visible Biblioteca KH products |
| `src/data/fst.js` | Feliz Sin Tiroides ebooks/content |
| `src/data/fstApp/*` | NutriFST knowledge base: `alimentos.js`, `nutrientes.js`, `recetas.js`, `evidence.js` |
| `src/lib/fstApp/nutrifst.js` | NutriFST engine: question analysis, interactions, menus, safety levels |
| `src/lib/fstApp/pdf.js` | Consultation PDF report generator (jspdf) |
| `src/context/FstAppContext.jsx` | FST App state, localStorage demo + API sync |
| `src/components/fstApp/*` | FST App shell, sections and tools |
| `src/pages/FstAppPortal.jsx` | FST App portal (routes under `/fst-app/*`) |
| `src/data/edvanta/contigo.js` | Edvanta Contigo content: six routes, needs, tools, plans, FAQ, professional network state |
| `src/data/edvanta/comunidadWebinars.js` | Community clusters, 26 practical guides and 12 webinars with honest "date to be confirmed" state |
| `src/pages/ComunidadPage.jsx` | `/comunidad` hub: WhatsApp community, topics, webinars and funnel CTAs |
| `src/pages/ComunidadTemas.jsx`, `ComunidadCluster.jsx`, `ComunidadTema.jsx` | `/comunidad/temas` index, area hubs and topic pages |
| `src/pages/WebinarsIndex.jsx`, `WebinarDetalle.jsx` | `/webinars` cycle and session pages with registration CTAs |
| `src/data/articulosComunidadWebinars.js` + `public/articulos/articulos_edvanta/comunidad-farmaceutica/*` | 10 campaign articles (community, webinars, careers, institutions) |
| `src/data/blogCursos500.js` | 500 course-recommendation articles (8 editorial angles per Aula course, 500 total) |
| `public/articulos/articulos_edvanta/cursos-recomendados/*` | 500 markdown articles (minimum 3,000 characters) linked to each course |
| `scripts/generar-blogs-cursos.mjs` | Builds the 500 articles from the real Aula syllabus and writes `blogCursos500.js` |
| `scripts/generar-30000-keywords-cursos.mjs` | Builds 30,000 course keywords, class queries and GEO questions mapped to real URLs |
| `seo/keywords-30000-cursos.csv` | 30,000 keywords for the 63 Aula courses and 500 blogs |
| `seo/plan-30000-keywords-cursos.md` | Campaign plan, funnel, editorial rules and measurement |
| `src/data/vademecumArticulos1000.js` | 1,000 articles: 500 vademécum, 378 course + vademécum, 115 patient communities, 7 hubs |
| `public/articulos/articulos_edvanta/vademecum/*` | 500 vademécum study articles based on the reviewed monographs |
| `public/articulos/articulos_edvanta/cursos-comunidades/*` | 500 course/community articles and hubs |
| `scripts/generar-1000-articulos-vademecum.mjs` | Builds the 1,000 articles from reviewed monographs, Aula courses and communities |
| `scripts/lib/vademecum-1000-datos.mjs` + `vademecum-1000-angulos.mjs` | Course/monograph/community data, angles and content builders |
| `src/__tests__/vademecum-1000-articulos.test.jsx` | 1,000 articles, coverage, links, no dose units, similarity |
| `src/data/estudiantesArticulos1000.js` + `materiasQF.js` | 1,000 student articles: 500 course-exam guides and 500 subject guides (50 subjects) |
| `public/articulos/articulos_edvanta/estudiantes-cursos/*` | 500 course guides for exams, glossary, 7-day plan, portfolio and evidence |
| `public/articulos/articulos_edvanta/materias-qf/*` | 500 subject guides with FAQs, resources, exams and career paths |
| `scripts/generar-1000-articulos-estudiantes.mjs` + `scripts/lib/estudiantes-1000-*.mjs` | Student/subject generator and content builders |
| `src/__tests__/estudiantes-1000-articulos.test.jsx` | 1,000 articles, 50 subjects, course/subject coverage, links, no dose units, similarity |
| `scripts/generar-30000-keywords-comunidad-webinars.mjs` | Builds the 30,000-keyword CSV, deduped against `seo/*.csv` and mapped to real URLs |
| `seo/keywords-30000-comunidad-webinars.csv` | 30,000 keywords with audience, intent, funnel stage, CTA and destination URL |
| `seo/plan-30000-comunidad-webinars.md` | Campaign plan, funnel map and operating rules |
| `src/pages/contigo/*` | Contigo public pages, Mi cuidado, interest, plans, network and placeholders |
| `src/components/contigo/ContigoPieces.jsx` | Contigo cards, status chips and illustrative Mi cuidado visual |
| `src/styles/contigo.css` | Contigo visual tokens and route-card image crops |
| `src/pages/ColeccionLanding.jsx` + `src/data/coleccion.js` | `/coleccion`: TikTok Ads landing for the thyroid collection (Hotmart, noindex) |
| `src/lib/tiktokPixel.js` + `src/config/anuncios.js` | TikTok pixel: only on `/coleccion`, only with consent. Setup in `docs/anuncios/tiktok-coleccion.md` |
| `src/data/atenfarma.js` | AtenFarmaClinic content |
| `api/server.js` | Express app and health endpoints |
| `api/lib/catalog.js` | Server-side product prices; source of truth for checkout |
| `api/lib/free-guides.js` | Free guide URLs |
| `api/lib/correo.js` | Email helper (Brevo; Resend fallback) |
| `api/routes/create-preference.js` | Mercado Pago preference creation (refuses products without a download) |
| `api/lib/descargas.js` | Paid download map; keep `src/data/entregaInmediata.js` in sync |
| `api/routes/mp-webhook.js` | Payment confirmation, order log, download email |
| `api/routes/lead-capture.js` | Lead capture endpoint |
| `api/routes/list-orders.js` | Admin order listing with `ADMIN_TOKEN` |
| `api/routes/fst-app.js` | FST App state sync (real mode, gated by `VIDA360_REAL_DATA_ENABLED`) |
| `api/routes/retos.js` | Retos FST public/auth API (list, weekly, detail, join, mine, checkin) |
| `api/routes/admin-retos.js` | Retos FST admin API (CRUD retos/días, YouTube validation, duplicate) |
| `api/migrations/001_orders.sql` | PostgreSQL schema |
| `api/migrations/019_retos_fst.sql` | Retos FST tables (`fst_challenges`, `fst_challenge_days`, `fst_user_challenges`, `fst_challenge_checkins`) |
| `api/migrations/020_retos_fst_seed.sql` | Retos FST seed: 12 retos × 7 días (48 YouTube videos, URLs only) |
| `api/migrations/021_retos_fst_metadata.sql` | Verified video metadata (titles, channels, durations from YouTube public pages) |
| `api/migrations/164-173_*experiencias*.sql` | Generated class experiences for the Edvanta catalog (1,184 classes) |
| `api/migrations/174_videos_catalogo.sql` | Curated YouTube videos for classes without video (32 verified) |
| `api/migrations/176_renombrar_clases_homonimas.sql` | Unique class titles for public SEO pages |
| `api/migrations/177_experiencias_alimentos_quiz.sql` | Quiz, activity and forum in the food-handling course experiences |
| `api/migrations/178_videos_cursos_sin_video.sql` | Unit-level videos for the eight courses that had none |
| `api/migrations/179_ajustes_experiencias.sql` | Grammar and clinical/aseptic/food case-option fixes for generated experiences |
| `scripts/auditar-catalogo-aula.mjs` | Reproducible catalog audit (text, experiences, videos, assessments) |
| `scripts/generar-experiencias-catalogo.mjs` | Builds class experiences from summaries, quizzes, activities and verified links |
| `scripts/curar-videos-aula.mjs` | YouTube search + oEmbed verification for missing class videos |
| `scripts/lib/experiencias-automaticas.mjs` | Pedagogical builder used by the experience generator |
| `src/lib/retos.js` | Retos FST helpers: filters, progress, streak, YouTube, WhatsApp |
| `src/components/retos/*` | Retos FST components (Card, Filters, GoalSelector, Progress, Video, Checkin, Completion, NutriFitCTA) |
| `src/components/admin/RetosAdmin.jsx` | Retos FST admin UI (tab in `/admin/academia`) |
| `src/pages/RetosIndex.jsx` | `/academia/retos` catalog |
| `src/pages/RetoDetalle.jsx` | `/academia/retos/:slug` detail |
| `src/pages/RetoDia.jsx` | `/academia/retos/:slug/dia/:dayNumber` day page |
| `Dockerfile` | Frontend/nginx image |
| `Dockerfile.api` | Backend image |
| `docker-compose.yaml` | Coolify stack |
| `nginx.conf` | SPA fallback and API proxy |

## Routing

Frontend:

- `/`
- `/feliz-sin-tiroides`
- `/fst-app/*` (app HealthTech: dashboard, NutriFST, levotiroxina, alimentos, escáner, menús, cocina, lista, suplementos, síntomas, yodo, consulta, progreso, perfil)
- `/contigo` (Edvanta Contigo home)
- `/contigo/rutas`, `/contigo/tiroides`, `/contigo/tiroides/guias`
- `/contigo/:ruta/interes` (interest list for the five future routes)
- `/contigo/planes`, `/contigo/profesionales`, `/contigo/profesionales/:slug`
- `/contigo/servicios/:slug/reservar` (placeholder; no active bookings)
- `/contigo/red-profesional`, `/contigo/red-profesional/postulacion`
- `/mi-cuidado`, `/mi-cuidado/plan`, `/mi-cuidado/suscripcion`
- `/mi-cuidado/medicamentos`, `/laboratorios`, `/consultas/preparar`, `/comunidad` redirect to the real FST tools
- `/profesional/agenda`, `/profesional/pacientes`, `/operacion/contigo` (placeholders)
- `/pacientes` and `/pacientes/tiroides` return 301 to `/contigo` and `/contigo/tiroides` in nginx
- `/academia/retos` (Retos FST catalog)
- `/academia/retos/:slug` (challenge detail)
- `/academia/retos/:slug/dia/:dayNumber` (day page with video + check-in)
- `/comunidad` (community hub for pharmaceutical chemists)
- `/comunidad/temas`, `/comunidad/temas/:cluster`, `/comunidad/temas/:cluster/:tema` (26 practical guides)
- `/webinars`, `/webinars/:slug` (12 sessions; dates to be confirmed, no invented prices)
- `/atenfarmaclinic`
- `/privacidad`
- `/terminos`
- `/descargo-medico`
- `/afiliados`

Backend:

- `GET /health`
- `GET /api/health`
- `GET /api/health/db`
- `POST /api/create-preference`
- `POST /api/mp-webhook`
- `POST /api/lead-capture`
- `GET /api/list-orders`
- `GET /api/academia/retos`, `/weekly`, `/mine`, `/:slug`
- `POST /api/academia/retos/:slug/join`, `/:slug/checkin`
- `GET/POST/PUT/DELETE /api/admin/academia/retos...` (admin, `ADMIN_TOKEN`)

### Posición al navegar

`src/components/PosicionAlNavegar.jsx` es el único que decide la altura al cambiar de página: arriba, en la sección del ancla, o donde estaba la persona al volver «Atrás». No agregues `window.scrollTo(0, 0)` al montar una página. El logo de Edvanta enlaza siempre a `/`. Comprobación: `node scripts/probar-navegacion.mjs` (ver `docs/PROMPT-NAVEGACION.md`).

## Retos FST

- Weekly 7-day movement challenges inside Academia (brand: Feliz Sin Tiroides).
- 12 evergreen collections seeded (Pilates Princess, Booty Bloom, Core Girl, Abs & Booty, Walk & Glow, Strong Girl, Legs & Booty, Low Impact Girl, 10-Minute Girl, Full Body Girl, Dumbbell Girl, Soft Girl Reset).
- Videos are external YouTube resources (URL + `youtube_video_id` only). Never download or re-upload. Player uses `youtube-nocookie.com` embed; cards use `i.ytimg.com` thumbnails (no iframes in lists).
- Progress is per-user in PostgreSQL (`fst_user_challenges` + `fst_challenge_checkins`), keyed to `academia_users.id` (JWT auth, same as Academia). No Supabase tables for retos.
- Weekly challenge = non-evergreen with `start_date`/`end_date`; fallback is `featured` evergreen. Evergreen challenges can start any day.
- `selected_goal` persists in localStorage (`fst_retos_selected_goal`) and is saved server-side on join.
- NutriFit connection: CTA links to `/fst-app/nutrifst?goal=...`; NutriFstChat only shows a context note. NutriFit remains the only nutrition strategy source.
- Admin: `/admin/academia` → tab "Retos FST" (create/edit challenges and days, YouTube URL validation, duplicate, publish/unpublish).
- Analytics events: `challenge_viewed`, `challenge_joined`, `challenge_started`, `challenge_day_viewed`, `challenge_day_completed`, `nutrition_challenge_completed`, `challenge_completed`, `nutrifit_opened_from_challenge`, `challenge_shared`, `challenge_filter_used`.
- Tone rules: no guilt messages, no fat-loss/medical claims, no "cure your thyroid" language. Educational disclaimer links to `/descargo-medico`.

## FST App (NutriFST IA)

- Local knowledge engine (no external LLM): `src/lib/fstApp/nutrifst.js` + `src/data/fstApp/*`.
- Evidence is real and verifiable only (`evidence.js`); never invent references.
- Clinical safety levels: green (educational), yellow (professional review), red (blocked: dose changes, diagnosis, emergencies, lab treatment).
- Demo mode works offline via localStorage. Real mode requires `VITE_FST_APP_REAL_DATA_ENABLED=true` (frontend) and `VIDA360_REAL_DATA_ENABLED=true` (backend).

## Edvanta Contigo

- Patient-facing brand that replaces the old `/pacientes` section. The public home is `/contigo`.
- Only the thyroid route (`/contigo/tiroides`) is open. Diabetes, renal, cardiovascular, respiratory and oncology are interest lists.
- Real private tools stay in Feliz Sin Tiroides (`/fst-app`). Mi cuidado links to them and does not duplicate clinical histories.
- Plans, the individual consultation and the professional network are proposals in preparation. Demo prices are labeled; this version does not charge or book.
- No professional profiles are invented. `CONTIGO_PROFESIONALES` stays empty until verified professionals exist.
- Public pages are prerendered in `scripts/prerenderizar-paginas.mjs`; plans, interest, profiles, Mi cuidado and professional/operation placeholders are `noindex`.
- Route-card photos are cropped with CSS so the text baked into the source images is not shown; titles remain real HTML text.

## Los cursos primero en el inicio (30-dic-2026)

- Orden pedido por Karla: Calidad, Farmacología y Asuntos regulatorios. Vive en `src/data/edvanta/filasDeCursos.js` (filas del inicio, `/escuelas` y Mi aula) y en el orden de `ESCUELAS` (menú, pie, `/cursos`).
- El inicio abre con una sola portada (`Hero.jsx`, texto en `PORTADA` de `heroInicio.js`) y un solo botón, «Estudiar gratis» → `/cuenta?modo=registro&next=%2Faula`. Sin carrusel y sin más botones: lo pidió Karla. No reorganizar el inicio sin que ella lo pida.
- La portada y las primeras cinco tarjetas de cada fila van escritas en el HTML (`scripts/lib/enlaces-del-inicio.mjs`), iguales a las de React; `inicio-nuevo.test.jsx` las compara. Los cursos van también como datos en `#cursos-del-inicio`.
- Mi aula, para quien aún no tiene cursos, muestra el catálogo entero por áreas apenas entra.
- Un curso sin portada sale con una de texto, al final de su fila.
- La migración 329 puso portada a 23 cursos que no tenían: Calidad, Regulatorios, Marketing y los nueve para visitadores médicos. Pedido de Karla: todas mujeres; las cinco de Marketing rubias; las de visitadores, castañas claras o de cabello negro, unas con bata de laboratorio. Las fotos se generaron en Higgsfield **sin texto**; el icono y el título se montan aparte (Figtree 750, azul `#0f2453`, icono `#127c80`, texto desde x = 780 en un lienzo de 1440×810). El texto no puede empezar antes de x ≈ 770 ni tocar a la persona: `heroes-de-portadas.py` no lo borraría. Siguen sin portada los nueve cursos para pacientes («Mi Tratamiento»).
- Portadas de la escuela de Calidad (las 15, rehechas el mismo día por pedido de Karla): mujeres europeas, elegantes y con aire de especialista; blazer claro o bata blanca, sonrisa serena, fondo pastel casi blanco y parejo, sin sombras de ventana. Mismos nombres de archivo que antes, así que no hubo migración. Ese es el estilo para las próximas de Calidad.
- Marca de la empresa en su campus: `src/data/marcasDeEmpresa.js` (logo en menú, barra y saludo; portada de «Capacitación empresarial» para sus cursos privados sin portada). Hoy solo Pharmarket. El logo es el oficial, sin adornos de temporada, y la imagen no nombra productos: el repositorio y `/img` son públicos.

## Portadas de curso en el héroe (27-dic-2026)

- La ficha `/curso-de-…` y su `/inscripcion` usan como héroe la portada editorial del curso (`public/img/cursos/portadas-2026/<clave>.webp`, la misma de la tarjeta del catálogo) sin el título pintado: persona a la izquierda, título y botones en HTML a la derecha (`.u-po` en `src/styles/edvanta-curso.css`).
- Los fondos sin título salen de `python3 -I scripts/heroes-de-portadas.py [clave …] [--revisar]` → `public/img/cursos/heroe/<clave>{,-1280,-movil}.webp` y `src/data/edvanta/heroesDePortada.js` (colores, GENERADO). Una portada nueva: subirla a `portadas-2026/` (1440×810, persona a la izquierda), correr el script con su clave y revisar la hoja de `salida/heroes/`.
- `fotoDeCurso` (`src/data/edvanta/presentacionDeCurso.js`) elige: portada editorial que declara el curso (`ficha.portada`) → foto hecha para el curso (`DESTACADOS`) → foto de la escuela. Un curso con portada subida como archivo (`/api/cursos-edvanta/<id>/portada`) no usa estos héroes.
- Los botones del héroe son los de siempre según quién mira (crear cuenta gratis, estudiar gratis o continuar, y estudiar con certificado); en la inscripción, los dos caminos reales (certificado y primera unidad gratis).

## Blogs de cursos y keywords

- 500 artículos en `public/articulos/articulos_edvanta/cursos-recomendados/`, registrados en `src/data/blogCursos500.js` y publicados en `/articulos/<slug>`.
- 8 ángulos por curso del Aula (59 cursos con 8; 4 con 7 para totalizar 500): guía de estudio, para qué sirve, temario, plan de 30 días, errores, aplicación, preguntas frecuentes y curso o autoaprendizaje.
- Todo el contenido se deriva del inventario real (`docs/auditoria-aula/inventario.json`): unidades, clases, nivel, público y conteos. No se inventan precios, fechas, cupos ni Referencias.
- Cada artículo enlaza su ficha `/curso-de-…` y artículos hermanos. La primera unidad gratis y el certificado se mencionan solo como los declara la ficha.
- `seo/keywords-30000-cursos.csv` contiene 30.000 keywords únicas mapeadas a 500 blogs y 63 fichas; `seo/plan-30000-keywords-cursos.md` explica el embudo y el uso.
- Control reproducible: `src/__tests__/seo-500-blogs-cursos.test.jsx` (500 artículos, mínimo 3.000 caracteres, enlaces reales, similitud, CSV y URLs).
- Los artículos son borradores editoriales generados: revisar antes de una campaña pagada. La similitud media es baja, pero la decisión final de indexar es editorial.

## Vademécum, cursos y comunidades (1.000 artículos)

- 1.000 artículos en `public/articulos/articulos_edvanta/vademecum/` y `cursos-comunidades/`, registrados en `src/data/vademecumArticulos1000.js`.
- Distribución: 500 de vademécum (3 ángulos por cada una de las 152 monografías revisadas + 44 artículos para comunidades), 378 de cursos integrados con vademécum y comunidad, 115 de comunidades de pacientes (5 por cada una de las 23) y 7 hubs.
- Los artículos de vademécum usan las secciones reales de las monografías revisadas. Las cifras de dosis se omiten a propósito y el texto enlaza a `/vademecum/<slug>`; no son una prescripción.
- Los artículos de cursos y comunidades usan las clases reales del Aula, las monografías, los artículos revisados y las reglas de cada comunidad. No se inventan miembros, testimonios, precios ni recomendaciones clínicas.
- Control reproducible: `src/__tests__/vademecum-1000-articulos.test.jsx` (1.000, cobertura, enlaces, mínimo 3.000 caracteres, sin unidades de dosis y similitud).
- Son borradores editoriales generados: revisar antes de una campaña pagada. La fuente clínica es la monografía revisada, no el artículo.

## Estudiantes y materias de Química Farmacéutica (1.000 artículos)

- 1.000 artículos en `public/articulos/articulos_edvanta/estudiantes-cursos/` y `materias-qf/`, registrados en `src/data/estudiantesArticulos1000.js`.
- Distribución: 500 artículos de cursos (63 cursos del Aula × 8 ángulos; 59 con 8 y 4 con 7 para totalizar 500) y 500 de materias (50 materias × 10 ángulos: qué es, temario, cómo estudiar, FAQ, glosario, errores, examen, recursos, salidas y plan de 30 días).
- `src/data/materiasQF.js` alimenta la sección de materias de `/recursos-para-estudiantes-de-quimica-farmaceutica` y el HTML prerenderizado. El programa oficial de cada universidad sigue siendo la referencia; estos artículos son apoyo de estudio.
- `api/data/articulos-de-cursos.json` incluye los 500 artículos de cursos para que cada ficha `/curso-de-…` los enlace de vuelta. Regenerar con `node scripts/generar-articulos-de-cursos.mjs`.
- Control reproducible: `src/__tests__/estudiantes-1000-articulos.test.jsx` (1.000, 50 materias, cobertura, enlaces, mínimo 3.000 caracteres, sin unidades de dosis y similitud).
- Son borradores editoriales generados: revisar antes de una campaña pagada.

## Fábrica de ebooks (pacientes, profesionales y estudiantes)

- `npm run ebooks` (`scripts/ebooks/fabricar-ebooks.mjs`) diseña y exporta en PDF los ebooks de cuatro públicos: guía para pacientes (guías de condición de Edvanta Contigo), guía profesional y guía de estudio universitaria (un volumen por unidad de cada curso del Aula) y cuaderno de repaso para técnicos y tecnólogos (uno por curso). Qué sale y en qué colección: `contenido/ebooks/plan.mjs`. Guía completa: `docs/EBOOKS.md`.
- Solo usa contenido ya escrito y citado; no se escribe texto clínico para el libro. Las guías para pacientes no llevan dosis (el control lo impide).
- Imágenes de revista curadas como las de las clases: las de pacientes con `python3 -I scripts/imagenes-revista.py usar ebooks …`, crédito en `contenido/ebooks/imagenes.json` y pie en `contenido/ebooks/imagenes-pacientes.mjs`.
- Diseño de libro para imprimir (17 × 24 cm, Source Serif 4 + Manrope en instancias estáticas, aperturas a página completa, encabezados par/impar). Dos salidas: PDF digital con cubierta (`salida/ebooks/pdf/`) e imprenta (`salida/ebooks/imprenta/`: interior con márgenes espejo, capítulos en impar y total múltiplo de 4, más la cubierta con lomo, sangrado y marcas de corte). El grosor del papel para el lomo está en `IMPRENTA` (`plan.mjs`).
- Guía de la tiroides (Feliz Sin Tiroides, colección `feliz-sin-tiroides`): un libro para pacientes con las páginas de `src/data/enfermedades.js` (`scripts/ebooks/lib/tiroides.mjs`, `TIROIDES` en `plan.mjs`); quita las cifras de dosis entre paréntesis y el control frena cualquier otra.
- Biblioteca Feliz Sin Tiroides: volúmenes 2 a 6 de la colección `feliz-sin-tiroides`, con 67 artículos revisados leídos de su Markdown (`scripts/ebooks/lib/articulos.mjs`, `BIBLIOTECA_FST` en `plan.mjs`); sin publicidad de guías de pago ni dosis; las tablas de composición de recetas no cuentan como dosis.
- Biblioteca Edvanta Contigo: 4 volúmenes para pacientes con 61 artículos revisados (enfermedades, alimentación, peso, plantas, medicamentos seguros; `BIBLIOTECA_CONTIGO` en `plan.mjs`); sin dosis, sin «Medicamentos».
- Biblioteca AtenFarmaClinic: 4 volúmenes para químicos farmacéuticos con 45 artículos de Atención Farmacéutica revisados (`BIBLIOTECA_ATENFARMA` en `plan.mjs`); sin los artículos que venden cursos.
- Casos clínicos de farmacoterapia: 7 volúmenes por área desde `src/data/casosClinicos/` (`scripts/ebooks/lib/casos.mjs`, `CASOS` en `plan.mjs`), con solucionario al final; pies de imagen pendientes en `PIES_REVISADOS_CASOS`.
- Exámenes de práctica: 2 cuadernos (intermedio y avanzado) desde `src/data/examenes/`, solo con los exámenes revisados por Karla (`EXAMENES` en `plan.mjs`).
- Vademécum Edvanta: 14 volúmenes por grupo terapéutico desde `src/data/vademecum/` (`VADEMECUM` en `plan.mjs`, `scripts/ebooks/lib/vademecum.mjs`); solo páginas con revisión anotada y el texto sin cambios. Pies de imagen en `contenido/ebooks/imagenes-vademecum.mjs` (pendientes de revisión en `PIES_REVISADOS_VADEMECUM`).
- Los PDF van a `salida/ebooks/` y no se versionan (repositorio público). Se versionan las portadas (`public/img/ebooks/`) y el catálogo generado (`src/data/ebooks/catalogo.js`).
- Aprobación y precio: Karla aprobó todos los ebooks para la venta el 26-dic-2026 (`APROBACION_EBOOKS` en `plan.mjs`; no toca la revisión de clases ni artículos del sitio) a 100.000 COP cada uno (`PRECIO_EBOOK`; excepciones en `PRECIOS`). Sin aprobación, portada y página legal dicen «Edición preliminar» según la revisión real. Plantilla juvenil por área por defecto (`EBOOK_PLANTILLA=clasica` para la clásica).
- Venta y entrega (detalle en `docs/EBOOKS.md`): tienda `/ebooks` y página por ebook `/ebooks/<slug>` (`src/pages/ebooks/`, prerenderizadas en `scripts/prerenderizar-paginas.mjs`). El servidor cobra con `api/lib/ebooks-a-la-venta.js` (GENERADO por la fábrica; no editar a mano) y solo si el PDF está en el almacenamiento privado (`api/lib/ebooks.js`, `api/routes/ebooks.js`); el webhook de Mercado Pago envía enlaces firmados (`EBOOKS_SECRET` o `JWT_SECRET`). Los PDF se suben con `npm run ebooks:subir` y el token de subida (`EBOOKS_UPLOAD_TOKEN` + `EBOOKS_UPLOAD_HASTA`, cabecera `x-ebooks-token`, solo abre las rutas de ebooks y vence; no usar `ADMIN_TOKEN`); las páginas de muestra con `npm run ebooks:muestras`.
- PDF propios (diseñados fuera de la fábrica, p. ej. flashcards y fichas para pacientes): ficha en `EBOOKS_PROPIOS` de `plan.mjs`, PDF en `salida/ebooks/pdf/<coleccion>/<slug>.pdf` y `npm run ebooks:catalogo` (rehace el catálogo sin imprimir).

## Red social del Aula (muro, salas, estadísticas)

- Migración `api/migrations/261_aula_red_social.sql`: publicaciones con fotos (hasta 6) o un PDF (`aula_muro_adjuntos`, propósito de archivo `muro`), fondo de color para texto corto, compartir, editar, cinco reacciones, respuestas en hilo, respuesta que resolvió, seguir (`aula_seguimientos`), vistas (`aula_muro_vistas`), "No me interesa" y actividad diaria. Idempotente y sin datos de ejemplo.
- `api/lib/aula/feed.js`: el orden «Para ti» (frescura, calidad con previo bayesiano, velocidad, tiempo de lectura, afinidad, interés por área, ayuda a preguntas sin respuesta, arranque para quien empieza, hora dorada, anzuelos, autoridad en el área, penalización de lo visto y diversificación). Sigue lo que las redes profesionales cuentan en público de su orden: un comentario largo pesa más que uno de una palabra y que una reacción, el comentario del autor no cuenta como de otro, lo que la gente se detiene a leer 5 segundos sube aunque no reaccione, en los primeros 90 minutos una publicación sube para la red cercana de quien publica y se abre a todos con tres interacciones, y «comenta SÍ» o «dale me gusta» bajan. Funciones puras probadas en `api/tests/red-social.test.js`.
- Migración `api/migrations/275_aula_muro_lectura.sql`: `aula_muro_vistas.lectura_ms`, el tiempo en pantalla por persona y publicación (tope 10 minutos). El navegador lo mide en `useVistas` (`src/aula/comunidad/red.jsx`) y lo manda en `POST /api/aula/muro/vistas` como `lecturas: [{ id, ms }]` (tope de 2 minutos por lote); solo se suma a lo que ya contó como vista.
- `api/lib/aula/red.js`: seguir, sugerencias (solo perfiles visibles), idea de la semana, racha, estadísticas de quien publica (`/api/aula/muro/estadisticas`, por publicación `/muro/:id/estadisticas`, audiencia solo en grupos de 3 o más) y retención para administración (`/api/aula/admin/comunidad/metricas`).
- Migración `api/migrations/262_aula_red_analitica.sql`: impresiones por día (`aula_muro_impresiones_dia`, con relleno desde `aula_muro_vistas`) y visitas al perfil (`aula_perfil_vistas`: una por persona y día, con origen y publicación que llevó al perfil). Idempotente.
- Analítica (como la de una red profesional, con la identidad de Edvanta): `/aula/muro/estadisticas` con pestañas Contenido, Seguidores y Visitas al perfil (`?ver=`), periodos de 7, 14, 28, 90 o 365 días (`?dias=`) y una página por publicación (`?p=ID`). API: `/api/aula/muro/estadisticas`, `/api/aula/muro/:id/estadisticas`, `/api/aula/red/estadisticas/{resumen,seguidores,visitas}`. Entradas: menú lateral «Estadísticas» (no va en la barra de abajo del celular), tarjeta del muro, sección «Estadísticas · Solo tú lo ves» del perfil propio y «N impresiones · Ver estadísticas» bajo cada publicación propia.
- Privacidad de la analítica: nunca se muestra quién visitó un perfil; la audiencia (carrera, y ciudad solo de perfiles visibles) aparece desde 6 personas y en grupos de 3 o más. No cuentan las visitas propias ni las de administración. Los enlaces a un perfil llevan `?origen=` o `?desde=<publicación>` para saber de dónde llegó la visita.
- Frontend: `src/aula/pages/Muro.jsx`, `src/aula/comunidad/{Compositor,Publicacion,red}.jsx`, `src/aula/pages/Estadisticas.jsx`, perfil de colega en `Perfil.jsx`, estilos en `src/aula/aula-red.css`.
- Perfil profesional (migración `api/migrations/274_aula_perfil_profesional.sql`): foto de perfil y portada (archivos con propósito `perfil`, solo imágenes, 10 MB; se recortan en el navegador a 400×400 y 1584×396 en `src/aula/perfil/Recortar.jsx`), «Disponible para oportunidades», titular de 220 y «Acerca de» de 2600 caracteres, experiencia (`aula_perfil_experiencia`, hasta 20), educación (`aula_perfil_educacion`, hasta 10), aptitudes con validaciones de colegas (`aula_perfil_aptitudes`, `aula_perfil_validaciones`, hasta 30) e idiomas (JSON en `aula_perfiles.idiomas`, hasta 8). Rutas en `/api/aula/perfil`: `PUT /` (también `fotoId`, `portadaId`, `disponible`, `idiomas`), `POST|PUT|DELETE /experiencia[/:id]`, `POST|PUT|DELETE /educacion[/:id]`, `PUT /aptitudes`, `PUT /:id/aptitudes/:aptitud/validacion`. `/api/aula/auth/me` trae `fotoId` para la barra superior.
- Privacidad del perfil: la foto, la portada, el nombre completo y la trayectoria de otra persona solo se ven si su perfil es visible (`aula_perfiles.visible`); quien sube la foto siempre la ve. Las validaciones de aptitudes muestran cuántas, nunca quién. Los códigos de certificado no se muestran a colegas. Las opciones (tipos de empleo, niveles de idioma, máximos) viven en `api/lib/aula/perfil.js` y se repiten en `src/aula/perfil/datos.js`; una prueba del cliente exige que coincidan.
- Frontend del perfil: `src/aula/pages/Perfil.jsx` (propio y de colega, con portada, foto sobre la portada, secciones con lápiz y «+», actividad, análisis privado, nivel del perfil y «Más perfiles para ti»), `src/aula/perfil/{datos.js,Recortar.jsx,Fotos.jsx,Editores.jsx,Secciones.jsx}`, estilos en `src/aula/aula-perfil.css` (todo bajo `.pf-pag` o `pf-*`: `.pf` ya existe en las fichas del sitio). Pruebas: `api/tests/perfil-profesional.test.js` y `src/__tests__/aula-perfil-profesional.test.js`.
- Las fotos se recodifican en el navegador (sin EXIF ni GPS). La moderación de fotos depende de los reportes: no hay revisión automática de imágenes.

## Salas de estudio y concurso de artículos

- Salas: `src/aula/pages/Sala.jsx` y `Salas.jsx`; contenido por escuela en `src/aula/salas/contenido/*.js`, herramientas en `src/aula/salas/`. El contenido se edita ahí; las reglas las vigila `src/__tests__/salas-contenido.test.js`.
- Concurso: `api/lib/aula/concurso.js`, `src/aula/pages/Concurso.jsx` y `src/aula/pages/admin/Concurso.jsx`. Queda en preparación hasta que Karla lo abra en la administración; no anunciar premio, fechas ni jurado antes. Migración `300_aula_cuartos_de_estudio_y_concurso.sql`.
- Convocatoria pública: `/concurso-de-articulos-cientificos` (`src/pages/edvanta/ConcursoArticulos.jsx`). Plan, rúbrica y mínimos viven en `src/data/edvanta/concurso.js`, que también importa la API: si se mueve, actualizar `Dockerfile.api`. `GET /api/concurso` da premio y fecha solo cuando abre.
- Ilustraciones: `src/aula/salas/ilustraciones.js` es la lista y `scripts/generar-ilustraciones.mjs` crea `public/img/ilustraciones.svg` (Streamline, CC BY 4.0: conservar el crédito de la caja de herramientas).

## Correos de salas y grupos · Edvanta en territorio

- Agente responsable: `.claude/agents/agente-comunidad-impacto.md`. Plan, reglas y textos: `docs/email-marketing/salas-y-grupos/PLAN-Y-TEXTOS.md`; vista previa con `node scripts/generar-correos-salas.mjs`.
- `api/lib/aula/correos-salas.js`: seis correos para quien se une a una sala o a un equipo de proyecto (bienvenida, bienvenida a quien abre la sala, primer aporte, recordatorio de la sesión confirmada, resumen en cifras si deja de escribir, bienvenida al equipo según el rol, proyecto publicado) y la convocatoria de una iniciativa. Dos envíos automáticos del panel, **apagados** hasta encenderlos: `ciclo-salas` (`CORREOS_SALAS`) y `convocatorias-iniciativas` (`CORREO_CONVOCATORIAS`).
- Reglas: ventana de 7 días (encender no escribe a quien se unió hace meses), un correo del ciclo por persona cada 24 horas, de 8 a 20 en Bogotá, nunca a administradores ni a `correos_bajas` (el recordatorio de sesión sí llega a quien se dio de baja de lo comercial, no a rebotes ni quejas). El resumen de la sala lleva solo cifras, nunca mensajes de otras personas.
- Edvanta en territorio (`api/lib/aula/iniciativas.js`, migraciones `345_aula_iniciativas.sql` y `346_aula_iniciativas_reduccion_de_danos.sql`): seis líneas (salidas de campo, revisión de medicamentos, instituciones de difícil acceso, educación en salud, reducción de riesgos y daños, encuentros). Los correos llevan «Quiero participar» → `/api/correos/iniciativas` (firmado; GET muestra, solo el POST registra, con evidencia en `aula_iniciativas_interes`). Las convocatorias llegan solo a quien pidió esa línea.
- Iniciativas: `/aula/admin/comunidad` › En territorio. Nacen en preparación; para convocar, el servidor y un CHECK exigen fecha futura, cupos, químico farmacéutico responsable y municipio (o virtual). «Realizada» guarda solo cifras (participantes, beneficiados). Sin datos de pacientes en ninguna parte.
- Los enlaces de baja y de interés de estos correos usan `API_URL` (en `edvanta.co`, `/api` responde 404 en Amplify).
- Portafolio de proyectos EET-01 a EET-06 (`api/lib/aula/territorio/`): una línea = un proyecto con acta, plan de gestión, jornada piloto, estrategia de marketing y referencias en norma Vancouver (ICMJE y Citing Medicine), con normas colombianas vigentes y artículos de PubMed en `fuentes.js`. Nada se cita de memoria. En el aula: Comunidad › En territorio › Proyectos (fase y cifras calculadas desde las jornadas; «Crear la jornada piloto» la guarda en preparación, sin correos). Documentos: `node scripts/generar-proyectos-territorio.mjs` → `docs/proyectos/edvanta-en-territorio/`. Pruebas: `api/tests/proyectos-territorio.test.js` (citas en orden y completas, documentos al día).
- Pruebas: `api/tests/correos-salas.test.js`. La sala abre un canal con `?ver=conversacion&canal=dudas|casos|general`.

## Programa de afiliados

- Página pública `/programa-de-afiliados` (`/afiliados` es el aviso legal, no el programa), panel `/aula/afiliados` y administración `/aula/admin/afiliados`. Textos y condiciones en `src/data/edvanta/programaAfiliados.js`; las cifras que se aplican (20 %, 30 días de atribución, 15 de validación) en `api/lib/afiliados.js`. Una prueba exige que coincidan. Si cambian las condiciones, sube `VERSION_CONDICIONES` en los dos.
- Enlace: `https://edvanta.co/<ruta>?ref=<codigo>`. `src/lib/afiliado.js` avisa el clic (`POST /api/afiliados/clic`) y guarda un identificador al azar en el navegador; todo pago o inscripción debe enviar `...datosDeAfiliado()`. Quien gana lo decide el servidor (último clic).
- La comisión se calcula sobre lo cobrado, solo con el pago confirmado por el webhook (Mercado Pago o PayPal). Las devoluciones la anulan o la descuentan. Las funciones van dentro de `sinTumbar`: un fallo de afiliados nunca bloquea una venta. Un medio de pago nuevo debe llamar a `anotarIntento`, `confirmarComision` y `revertirComision`.
- El panel: `src/aula/pages/Afiliados.jsx` (marco, resumen, enlaces, referidos, ganancias) y `src/aula/afiliados/` (`Campanas.jsx` catálogo por escuela, `Recursos.jsx` y `pieza.js` textos e imagen con QR, `datos.js` funciones puras). El catálogo sale de la API: un curso publicado y con precio aparece solo. Recursos vive en `/aula/afiliados/material`, porque `/aula/:curso/recursos` es de los cursos.
- Los pagos a afiliados se hacen por fuera y se registran en la administración; el registro crea el gasto en Finanzas. No cuentan cursos externos ni servicios.
- Guías (Hotmart): `marcarEnlacesDeHotmart` agrega el identificador a todo enlace de hotmart.com al hacer clic y vuelve en el webhook (`anotarVentaExterna`). Sin `HOTMART_HOTTOK` en producción el webhook responde 503 y las guías no generan comisión: el panel lo dice.
- Privacidad: no se guarda IP ni correo de quien hace clic, y el afiliado solo ve totales. Migración `291_aula_afiliados.sql`; pruebas en `api/tests/afiliados*.test.js` y `src/__tests__/afiliado.test.js`.

## Saludos y WhatsApp en el aula

- Los subtítulos de las páginas del aula saludan por el nombre y hablan en primera persona (Karla). No se describen a sí mismas («todo en un solo lugar»).
- La tutora virtual de cada curso (`src/aula/avatar/`, `docs/aula/AVATARES.md`) va sobre el botón de WhatsApp y no lo reemplaza. Siempre dice «Tutora virtual»: nunca docente ni persona real.
- Un solo acceso a WhatsApp por pantalla y sin bloques verdes: Karla pidió bajarle (26-dic). `src/aula/components/AyudaWhatsApp.jsx`: `AyudaFlotante` (botón redondo de cada curso, y del aula en el celular) y `AyudaDeKarla` (línea con avatar ilustrado; solo en «Tus entregas» y en la clase de quien ya pagó). Donde está la línea, el flotante se esconde. Su foto no va aquí.
- El mensaje ya lleva el nombre, el curso y la página; nunca datos sensibles.
- La respuesta en 48 horas hábiles es del certificado: solo se promete a quien ya pagó (`RecordatorioCertificado`).
- Argumento de venta del certificado: el acompañamiento pedagógico (`ACOMPANAMIENTO` en `src/data/beneficiosCertificado.js`): un docente revisa las actividades y responde dudas por WhatsApp. En el aula el botón dice «Activar mi certificado» y envía `curso_cta_click` con `origen` `aula_*`. No se agregan más bloques: se usan los que ya hay.
- Cada clic envía `whatsapp_click` con `origen` (`aula-*`, `ficha-*`) y `ruta`.

## Actividades en grupo (aula)

- Orden de la consigna (`src/aula/entregas/consigna.js`): «Actividad 1. Nombre», introducción sin título, «Caso de estudio», «Instrucciones», «Qué entregas». Se ordena al mostrar; el texto guardado no cambia. El nivel de Bloom no se muestra.
- Preparar el borrador (PDF incluido), compartirlo y comentar está abierto a quien tenga acceso a la unidad. **La revisión y la nota del docente siguen siendo del certificado** (402 en `/submissions`).
- Compartir guarda una copia y no cambia la nota. Los trabajos ajenos se ven solo después de compartir o enviar el propio.
- La página es una sola columna (`src/aula/entregas/actividad.css`): leer, «Tu trabajo» con un único botón y «Tu grupo». La rúbrica, las fuentes y el certificado van plegados. No volver a sumar pasos, tarjetas ni pestañas de formato.
- Los botones de entrega llevan dibujos del objeto real (`src/aula/entregas/dibujos.jsx`): hoja PDF, cuaderno y enlace. Un PDF subido muestra su primera página (`MiniaturaPdf`).
- Backend: `api/lib/aula/actividad-grupo.js`, migración `276_aula_actividades_en_grupo.sql`, pruebas `api/tests/aula-actividad-grupo.test.js`. Frontend: `src/aula/entregas/GrupoDeActividad.jsx` y la vista docente `/aula/docente/curso/:courseId/actividad/:activityId`. Los reportes llegan a `/aula/admin/moderacion`.

## Tipografía y texto de las páginas públicas (24-dic-2026)

- Texto negro (`#111`, `#1a1a1a`; metadatos `#3a3a3a`). Títulos en `#152d60`.
- Siempre h1 > h2 > h3: en escritorio h1 45–52 px, h2 hasta 38–41 px, h3 hasta 27 px. Un h2 no puede superar al h1 de la página.
- Cuerpo desde 16 px; notas y formularios 14–15 px.
- Sin frases que solo describen la sección o explican lo que Edvanta no hace. Los avisos legales, de salud y de afiliados se conservan.
- Si cambian los estilos de la primera pantalla: `npm run build`, `npm run css:critico` y otra vez `npm run build`.

## Payment Flow

1. User adds products to cart.
2. `/carrito/pago` (`src/pages/Carrito.jsx`, `src/lib/compra.js`) posts to `apiUrl('/api/create-preference')`.
3. Backend validates each `id` against `api/lib/catalog.js`.
4. Browser-submitted prices are ignored.
5. Backend creates Mercado Pago preference.
6. Mercado Pago redirects buyer back to `SITE_URL`.
7. Mercado Pago calls `/api/mp-webhook`.
8. Webhook confirms payment with Mercado Pago API.
9. Approved payment is upserted into PostgreSQL `orders`.
10. If real download links exist, Resend emails them to the buyer.

## Product Id Rule

Product IDs are cross-system keys. Do not change a product `id` unless you also update:

- `src/data/products.js` or `src/data/fst.js`
- `api/lib/catalog.js`
- `api/lib/descargas.js` download map
- Any external delivery/link process

## Environment Variables

Frontend build-time:

- `VITE_API_URL`: optional. Prefer empty in Coolify so frontend uses `/api` relative.
- `VITE_TIKTOK_PIXEL_ID`: optional. TikTok pixel ID for `/coleccion`; empty = no TikTok code loads.
- `VITE_FST_APP_REAL_DATA_ENABLED`: `true` enables real-data mode for the FST App (default `false`).

Backend runtime:

- `NODE_ENV`
- `PORT`
- `CORS_ORIGINS`
- `SITE_URL`
- `API_URL`
- `DATABASE_URL`
- `MP_ACCESS_TOKEN` (`TEST-…` test, `APP_USR-…` production; `/api/health` shows `mercado_pago_modo`)
- `MP_WEBHOOK_SECRET` (Mercado Pago app > Webhooks > Configurar notificaciones; validates `x-signature`)
- `MP_IVA_CERO` (optional, `si` = send IVA 0 in preferences; tax decision for the owner)
- `PAYPAL_ENV` (`sandbox` | `live`), `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET` (server only), `PAYPAL_WEBHOOK_ID`, `PAYPAL_MERCHANT_ID` (recommended), `PAYPAL_CONVERSION` (`apagada` = no TRM conversion), `PAYPAL_CONCILIACION` (`apagada` = no 15-min reconciliation). PayPal (USD) charges courses, ebooks and guides with files: `api/lib/paypal-tienda.js`, `/api/aula/paypal/*`, `/api/paypal-webhook` (register `https://api.edvanta.co/api/paypal-webhook`). USD prices: `paypal_precios_usd`, or COP / official TRM (fails closed), courses included. Course prices (COP): tiers in `aula_courses.certificate_price`, rules in `api/lib/precio-certificado.js`, see `docs/PRECIOS.md`. The button is hidden while the client id or secret is missing. See `docs/PAYPAL.md`.
- `ANALITICA_DIAS_EVENTOS` (default 180, min 30): days analytics events are kept; `ANALITICA_DEPURACION=apagada` turns off the daily cleanup. See `docs/ANALITICA.md`.
- `BREVO_API_KEY` (or `RESEND_API_KEY` as fallback), `BREVO_WEBHOOK_TOKEN`
- `FROM_EMAIL`
- `NOTIFY_EMAIL`
- `ADMIN_TOKEN`
- `CAMPANA_GESTION_CALIDAD` (empty = off, `simular` = only logs counts per segment, `enviar` = sends in batches), with `CAMPANA_GESTION_CALIDAD_POR_HORA` (50), `CAMPANA_GESTION_CALIDAD_POR_DIA` (80, Bogotá day) and `CAMPANA_GESTION_CALIDAD_TOPE` (500). Marketing email for the quality management course, only to people who opted in (`acepta_novedades`): `api/lib/aula/campana-gestion-calidad.js`, `docs/email-marketing/campana-gestion-calidad/PLAN-Y-TEXTOS.md`.
- `CORREO_CLASE_SEMANAL` and `CAMPANA_INSTITUCIONES` (empty = off, `simular` = only counts, `enviar` = sends): weekly class email (`api/lib/aula/correo-clases.js`) and one email to institutions that asked for information and opted in (`api/lib/aula/campana-instituciones.js`).
- `CORREOS_SALAS` and `CORREO_CONVOCATORIAS` (empty = the admin panel switch decides, born off; `simular` = only counts; `enviar` = sends; `apagado` = off): study-room and project-group emails and the Edvanta en territorio calls (`api/lib/aula/correos-salas.js`). Their unsubscribe and interest links use `API_URL`.
- `BAJAS_SECRET` (optional): signs the one-click unsubscribe links (`/api/correos/baja`, table `correos_bajas`). Falls back to `JWT_SECRET`, which is only read.
- `RESEND_WEBHOOK_SECRET` (optional): Resend webhook signing secret (`whsec_…`). Enables `POST /api/correos/eventos` (delivered, opened, clicked, bounced, complained), which feeds the contacts CRM and suppresses hard bounces and complaints. Without it the endpoint answers 503. Karla pastes it with `set`.
- `CRM_SINCRONIZACION` (optional): `apagado` stops the hourly CRM sync. Contacts CRM: `api/lib/aula/crm-contactos.js`, migration `203_aula_crm_contactos.sql`, admin page `/aula/admin/contactos`, controlled document `docs/crm/CRM-CONTACTOS-Y-CORREOS.md` (EDV-CRM-001). The CRM stores no health data: patient/caregiver is an audience, never a condition.

Never commit real values.

## Deployment Notes

Recommended Coolify setup:

- One Docker Compose application from repo root.
- Compose file: `docker-compose.yaml`.
- Public service: `web`, port `80`.
- Domains on `web`: `edvanta.co`, `www.edvanta.co`.
- `api` is internal only, exposed to `web` on Docker network as `api:3000`.
- Cloudflare A records should point to the Coolify server IP.

Health checks after deploy:

```bash
curl https://edvanta.co/health
curl https://edvanta.co/api/health
curl https://edvanta.co/api/health/db
```

If these return 503, inspect Coolify service status, Traefik labels/domains, web/api logs, database connectivity and Cloudflare origin IP.

### Production access: restricted SSH (env vars, deploy, logs)

The owner has a restricted SSH access to production (no shell). On her machine it is the alias `edvanta` in `~/.ssh/config`; host, user and key path are in her local `~/.claude/CLAUDE.md`. They are not in this repo on purpose.

| Command | What it does |
|---|---|
| `ssh edvanta help` | help |
| `ssh edvanta vars` | variable names (values cannot be read) |
| `echo -n 'VALUE' \| ssh edvanta set NAME` | create or update a variable; the value goes by **stdin**, never as an argument |
| `ssh edvanta unset NAME` | delete a variable |
| `ssh edvanta deploy` | redeploy; required after changing variables |
| `ssh edvanta status` | latest deployments and container health |
| `ssh edvanta logs api\|web [n]` | last log lines (max 2000) |

Rules:
- Run `vars` before changing anything and tell the owner if an existing variable will be overwritten.
- Never print secret values.
- After `set`/`unset`, run `deploy`, then poll `status` every ~30 s until `finished` and `healthy`. On `failed`, read `logs api` and `logs web` and explain the error.
- Finish by checking https://edvanta.co and `logs api 50`.
- Never touch `DATABASE_URL`, `JWT_SECRET`, `MP_ACCESS_TOKEN` or `SERVICE_*` without the owner's explicit confirmation.
- Real keys (Mercado Pago, Hotmart, Resend…) are pasted by the owner. Agents do not copy them from dashboards.
- This access does not change code. Code goes to GitHub, and every push to `main` also deploys.

## Edvanta Studio

- CMS editorial en `/studio` (`src/studio/`, `api/lib/aula/studio/`, `api/routes/aula/studio/`; motor de bloques compartido por API, navegador y build en `api/lib/estudio/`). Migraciones 317 a 319.
- Empezar por `docs/studio/ARQUITECTURA.md`. Terminado y pendiente: `docs/studio/ESTADO.md`. Volver atrás: `docs/studio/RECUPERACION.md`.
- Una clase publicada en Studio pasa a las tablas del aula; lo demás se lee en `/api/contenido` y se mezcla con el catálogo del código, que sigue siendo la base.
- Los agentes de IA solo proponen. Nunca darles una ruta que apruebe o publique.
- Un bloque nuevo se define en `api/lib/estudio/bloques.js` y `html.js`; `api/tests/aula-studio-html-seguro.test.js` lo prueba solo.
- Entorno local con cuentas de prueba: `node scripts/studio-local.mjs`.

## Known Production Gaps

- `api/lib/descargas.js` still has `PEGA_AQUI_EL_LINK` placeholders unless the owner has replaced them.
- `api/lib/free-guides.js` may have empty URLs.
- `src/config/links.js` may contain placeholder Hotmart/form/social links.
- Mercado Pago webhook signature validation is implemented (`api/lib/mp-preferencia.js`, SDK `WebhookSignatureValidator`), but it only works once `MP_WEBHOOK_SECRET` is set in production.
- Frontend `npm audit` reports Vite/esbuild dev-server advisory; plan a Vite upgrade and test.
- Edvanta Contigo Plus, the individual consultation, bookings and the professional network are not active. They are UI proposals with demo prices and interest forms.
- Contigo does not have its own consent/audit/RLS schema yet; private tools reuse the existing FST/Supabase flow.
- Discord roles and n8n flows described in the product plan are not connected.

## Editing Rules

- Preserve existing files/assets.
- Prefer data edits over component rewrites.
- Keep UI professional, clean and academy-like.
- Avoid emoji-heavy UI.
- Run `npm.cmd run build` after frontend changes.
- Run `node --check` for backend files changed.
- Report remaining production risks clearly.

## Calidad del contenido de salud

- Norma: `docs/CALIDAD-CONTENIDO-SALUD.md`. Cada afirmación clínica lleva su `[n]`, y cada `[n]` tiene en `seo/calidad/evidencia/<slug>.json` la frase literal de la fuente que lo respalda.
- Agentes: `investigador-clinico`, `redactor-clinico`, `verificador-de-evidencia` y `depurador-de-contenido` (en `.claude/agents/`). Proponen; no aprueban, no publican, no fusionan ni borran.
- `node scripts/auditar-contenido-salud.mjs` puntúa todas las páginas de salud y señala las que compiten entre sí. `node scripts/verificar-evidencia.mjs` busca cada cita en su fuente en vivo. `node scripts/revision-de-curadas.mjs` arma el documento que Karla lee para aprobar.
- Un texto curado de `/enfermedades` se publica solo cuando está en `CURADAS` (`src/data/enfermedadesCuradas/index.js`) y tiene su línea en `REVISION_CURADAS` (`src/data/revisionClinica.js`), que se agrega únicamente con su aprobación escrita.
- Qué sigue: `seo/calidad/plan-de-depuracion.md`.

## Normas de las páginas para pacientes

- Las reglas están en código: `src/lib/salud/normasPacientes.js` (qué no se dice, con qué norma, el aviso y las líneas de ayuda) y `src/lib/salud/paginasDeSalud.js` (qué rutas son de salud). Explicado en `docs/pacientes/NORMAS-DE-CONTENIDO.md`.
- Toda ruta nueva de `src/App.jsx` se clasifica en `paginasDeSalud.js`; si no, falla `src/__tests__/normas-pacientes.test.jsx`.
- El aviso de salud lo pone el pie (`src/components/salud/AvisoDeSalud.jsx`) y el HTML estático (`htmlDeAviso`). No se escribe a mano en cada página.
- Después de `npm run build`, `npm run auditar:pacientes` revisa el sitio construido y sale con error si algo incumple.
- No se relaja una regla para que pase un texto: se corrige el texto. Lo que depende de Karla va en `PENDIENTES_DE_KARLA`.
- Las señales de alarma de una comunidad se publican solo con su línea en `CURADAS_COMUNIDADES` y en `REVISION_COMUNIDADES`, después de su aprobación escrita.
