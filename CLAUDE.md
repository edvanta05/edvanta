# Claude Project Context

Read `AGENTS.md` first. This file gives the short version for Claude.

## Project

Edvanta / Biblioteca Profesional KH is a React + Express + PostgreSQL platform for:

- Biblioteca Profesional KH
- Feliz Sin Tiroides
- AtenFarmaClinic

Production target: `https://edvanta.co`.

## Architecture

- Frontend: React 18, Vite, Tailwind, served by nginx.
- Backend: Node 20 + Express in `api/`.
- Database: PostgreSQL with `orders` table.
- Payments: Mercado Pago through `api/routes/create-preference.js`.
- PayPal (USD, all chargeable products): `api/lib/paypal-tienda.js`, `api/routes/aula/paypal.js`, webhook `https://api.edvanta.co/api/paypal-webhook`. See `docs/PAYPAL.md`.
- Webhook: `api/routes/mp-webhook.js`.
- Emails: Brevo via `api/lib/correo.js` (Resend only as fallback). Events webhook: `/api/correos/brevo`.
- Deploy: Coolify Docker Compose using `docker-compose.yaml`.
- Frontend image: `Dockerfile`.
- Backend image: `Dockerfile.api`.
- Nginx proxy: `/api/*` -> internal `api:3000`.

## Commands

```bash
npm install
npm.cmd run build
cd api
npm install
node --check server.js
```

## Important Files

- `src/App.jsx`: routes.
- `src/config/api.js`: API URL helper.
- `src/context/CartContext.jsx`: cart.
- `src/data/*`: public content/catalog data.
- `api/lib/catalog.js`: server-side prices. Keep in sync with frontend products.
- `api/lib/free-guides.js`: free guide URLs.
- `api/lib/precio-certificado.js`: course prices (tiers in `aula_courses.certificate_price`, 7-day welcome offer, country discounts, prior-promise rule). See `docs/PRECIOS.md`.
- `api/lib/finanzas.js` + `api/lib/mp-comision.js`: P&L with Mercado Pago/PayPal fees read from each payment. Agent: `.claude/agents/agente-finanzas-ventas.md`.
- `docs/aula/PROFESIONALES-E-INSTITUCIONES.md`: the two aulas (professional who pays vs institution team with certificate included), where to sell and where not. Agent that turns a request into a programming prompt with these rules: `.claude/agents/agente-prompts-edvanta.md`.
- `api/routes/create-preference.js`: Mercado Pago preference (products without a download are refused with 409).
- `api/lib/descargas.js`: paid download map; when a link is set, add its id to `src/data/entregaInmediata.js`.
- `api/lib/ebooks.js` + `api/routes/ebooks.js`: ebook delivery (private storage, signed download links); `api/lib/ebooks-a-la-venta.js` is GENERATED from `contenido/ebooks/plan.mjs` (ebook prices). Store: `/ebooks`, `/ebooks/:slug`. See `docs/EBOOKS.md`.
- `src/pages/Carrito.jsx`: `/carrito`, `/carrito/pago`, `/carrito/resultado` (payment logic in `src/lib/compra.js`).
- `api/routes/mp-webhook.js`: payment confirmation, DB log, download email.
- `api/routes/list-orders.js`: admin order listing.
- `src/studio/` + `api/lib/aula/studio/` + `api/lib/estudio/`: Edvanta Studio, the CMS at `/studio` (editor, versions, approval, references, AI proposals). Start at `docs/studio/ARQUITECTURA.md`; status in `docs/studio/ESTADO.md`. AI agents only propose; never let them approve or publish.
- `src/lib/analitica.js` + `api/lib/aula/analitica.js` + `api/routes/aula/analitica.js`: first-party analytics (traffic, behavior, funnel, live visits, people segments). Panel `/aula/admin/analitica`; `/admin/tracking` redirects there. Consent and health-page rules in `docs/ANALITICA.md`.
- `api/lib/aula/estrategia/` + `src/aula/pages/admin/estrategia/`: commercial strategy panel at `/aula/admin/estrategia` (next actions, forecast, customer groups, campaigns and attribution, A/B tests, simulator). It proposes; it never sends, prices or publishes. Methods and limits in `docs/ESTRATEGIA-COMERCIAL.md`.
- `src/lib/salud/normasPacientes.js` + `src/lib/salud/paginasDeSalud.js`: patient-page rules in code (forbidden claims with their Colombian norm, health notice, which routes are health). Every new route must be classified there. Tests: `src/__tests__/normas-pacientes.test.jsx`; built site: `npm run auditar:pacientes`. See `docs/pacientes/NORMAS-DE-CONTENIDO.md`.
- `docs/CALIDAD-CONTENIDO-SALUD.md`: quality standard for health content (sources, claim-by-claim evidence dossier, approval). Agents: `.claude/agents/investigador-clinico.md`, `redactor-clinico.md`, `verificador-de-evidencia.md`, `depurador-de-contenido.md`. Scripts: `scripts/auditar-contenido-salud.mjs` (scores every page), `scripts/verificar-evidencia.mjs` (finds each quote in its live source), `scripts/revision-de-curadas.mjs` (document Karla reads to approve). Curated text stays unpublished until it has a line in `REVISION_CURADAS`.
- `api/migrations/001_orders.sql`: orders schema.
- `docker-compose.yaml`: Coolify stack.
- `nginx.conf`: SPA fallback and API proxy.

## Rules

- Do not delete files/assets unless explicitly asked.
- Do not commit secrets.
- Keep product ids stable.
- If changing visible prices, update `api/lib/catalog.js` (products) or `certificate_price` via an additive migration plus the texts listed in `docs/PRECIOS.md` (courses).
- Prefer editing `src/data/*` for content.
- Keep UI professional and not emoji-heavy.
- Run build after changes.

## Known Production Risks

- `edvanta.co` returning 503 is likely Coolify/Cloudflare/origin routing, not frontend build.
- Paid download links in `api/lib/descargas.js` may still be placeholders; those products cannot be charged online.
- An ebook cannot be charged until its PDF is uploaded to production storage (`npm run ebooks:subir` with header `x-ebooks-token`: a 6-hour code an Aula admin generates at `/aula/admin` ("Subir ebooks a la tienda"), or the expiring `EBOOKS_UPLOAD_TOKEN`; never ask for `ADMIN_TOKEN` for this). API env vars live in AWS Secrets Manager `edvanta/api/produccion` (see `deploy/aws-ec2/`).
- Production frontend is AWS Amplify (static, `amplify.jsonc`, `.github/workflows/deploy-amplify.yml`): `edvanta.co/api/*` returns 404 there. The API answers at `https://api.edvanta.co`; links the API puts in emails must use `API_URL`, not `SITE_URL`.
- Free guide URLs in `api/lib/free-guides.js` may still be empty.
- Mercado Pago webhook signature validation is not implemented.
- Frontend audit reports Vite/esbuild dev-server advisory; plan an upgrade.

