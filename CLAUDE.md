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
- Study rooms and project groups emails + Edvanta en territorio (social and field initiatives): `api/lib/aula/correos-salas.js`, `api/lib/aula/iniciativas.js`, admin `/aula/admin/comunidad` › En territorio. Both sends are off until switched on (`CORREOS_SALAS`, `CORREO_CONVOCATORIAS`). Six lines, each a project (EET-01..06, incl. harm reduction) with charter, plan, marketing and Vancouver references in `api/lib/aula/territorio/`; docs via `node scripts/generar-proyectos-territorio.mjs` → `docs/proyectos/edvanta-en-territorio/`. Agent: `.claude/agents/agente-comunidad-impacto.md`. See `docs/email-marketing/salas-y-grupos/PLAN-Y-TEXTOS.md`.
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
- `api/routes/create-preference.js`: Mercado Pago preference (products without a download are refused with 409).
- `api/lib/descargas.js`: paid download map; when a link is set, add its id to `src/data/entregaInmediata.js`.
- `api/lib/ebooks.js` + `api/routes/ebooks.js`: ebook delivery (private storage, signed download links); `api/lib/ebooks-a-la-venta.js` is GENERATED from `contenido/ebooks/plan.mjs` (ebook prices). Store: `/ebooks`, `/ebooks/:slug`. See `docs/EBOOKS.md`.
- `src/pages/Carrito.jsx`: `/carrito`, `/carrito/pago`, `/carrito/resultado` (payment logic in `src/lib/compra.js`).
- `api/routes/mp-webhook.js`: payment confirmation, DB log, download email.
- `api/routes/list-orders.js`: admin order listing.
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

