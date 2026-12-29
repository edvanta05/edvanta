/**
 * Entorno de pruebas de Edvanta Studio, sin tocar producción: todo el
 * catálogo (todas las migraciones) en una base en memoria y la API del
 * aula en un puerto. Se borra al cerrarlo.
 *
 *   node scripts/studio-local.mjs [puerto]        (3000)
 *   VITE_API_TARGET=http://127.0.0.1:3000 npm run dev
 *
 * Cuentas (contraseña clave-segura-123), todas inventadas:
 *   admin@local.test, editor@local.test, revisor@local.test, estudiante@local.test
 *
 * STUDIO_IA_SIMULADA=si pone un proveedor de IA de prueba, sin red.
 */
import { createRequire } from 'node:module';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { catalogoLocal } from './lib/catalogo-local.mjs';
import { seedUser } from '../api/tests/helpers.js';
import { fromPglite } from '../api/lib/aula/db.js';
import { createDiskStorage } from '../api/lib/aula/storage.js';
import { createAulaRouter } from '../api/routes/aula/index.js';
import { crearRutaDeContenido } from '../api/routes/contenido-publico.js';

// express es dependencia de la API, no del sitio.
const express = createRequire(new URL('../api/package.json', import.meta.url))('express');

export async function studioLocal({ puerto = 3000, studio = {} } = {}) {
  const pg = await catalogoLocal();
  const db = fromPglite(pg);
  const storage = createDiskStorage(await mkdtemp(path.join(tmpdir(), 'studio-local-')));
  await storage.init();
  const admin = await seedUser(db, { email: 'admin@local.test', role: 'admin', firstName: 'Admin', lastName: 'Local' });
  const editor = await seedUser(db, { email: 'editor@local.test', firstName: 'Editor', lastName: 'Local' });
  const revisor = await seedUser(db, { email: 'revisor@local.test', firstName: 'Revisor', lastName: 'Local' });
  const estudiante = await seedUser(db, { email: 'estudiante@local.test', firstName: 'Estudiante', lastName: 'Local' });
  await db.query("INSERT INTO aula_studio_permisos (user_id, roles, otorgado_por) VALUES ($1, '{editor}', $3), ($2, '{revisor_cientifico}', $3)", [editor.id, revisor.id, admin.id]);
  const app = express();
  const origen = `http://127.0.0.1:${puerto}`;
  app.use('/api/aula', createAulaRouter({ db, storage, siteUrl: origen, apiUrl: origen, secureCookies: false, adminEmailHashes: [], notifyEmail: null, crearPreferencia: null, paypal: null, mailer: { send: async () => true }, now: () => new Date(), studio }));
  app.use('/api/contenido', crearRutaDeContenido({ db, storage }));
  app.get('/api/health', (req, res) => res.json({ ok: true, entorno: 'studio-local' }));
  app.use('/api', (req, res) => res.status(404).json({ error: 'No está en el entorno local de Studio.' }));
  const servidor = await new Promise((r) => { const s = app.listen(puerto, '127.0.0.1', () => r(s)); });
  return { db, pg, servidor, personas: { admin, editor, revisor, estudiante }, cerrar: async () => { await new Promise((r) => { servidor.close(r); servidor.closeAllConnections?.(); }); await pg.close(); } };
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const puerto = Number(process.argv[2]) || 3000;
  const studio = process.env.STUDIO_IA_SIMULADA === 'si' ? { ia: (await import('../api/lib/aula/studio/ia/simulado.js')).proveedorSimulado() } : {};
  const t = Date.now();
  await studioLocal({ puerto, studio });
  console.log(`Studio local en http://127.0.0.1:${puerto} (${((Date.now() - t) / 1000).toFixed(0)} s)`);
}
