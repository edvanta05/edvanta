/**
 * El cuadro «Actividad diaria» del panel /admin/tracking/anterior.
 * Antes daba 0 siempre: unía días con hora exacta contra días a medianoche.
 * Los días son de Colombia, como en el resto de los paneles.
 */
import { PGlite } from '@electric-sql/pglite';
import express from 'express';
import { afterAll, beforeAll, expect, it, vi } from 'vitest';

let pg;
vi.mock('../db.js', () => ({ pool: { query: (q, a) => pg.query(q, a) } }));

let server;
let analitica;

beforeAll(async () => {
  vi.stubEnv('ADMIN_TOKEN', 'token-de-prueba');
  pg = new PGlite();
  await pg.exec(`
    CREATE TABLE leads (id serial, email text, created_at timestamptz);
    CREATE TABLE lead_events (id serial, email text, event_type text, metadata jsonb DEFAULT '{}', created_at timestamptz);
    CREATE TABLE orders (payment_id bigint, status text, email text, transaction_amount numeric, date_approved timestamptz, logged_at timestamptz DEFAULT now());
    INSERT INTO leads (email, created_at) VALUES
      ('a@prueba.co', now()),
      -- Las 11 p. m. de hace tres días en Colombia: en UTC ya es el día siguiente.
      ('b@prueba.co', (((now() AT TIME ZONE 'America/Bogota')::date - 3) + time '23:00') AT TIME ZONE 'America/Bogota');
    INSERT INTO lead_events (email, event_type, created_at) VALUES ('a@prueba.co', 'lead_created', now());
    INSERT INTO orders (payment_id, status, email, transaction_amount, date_approved) VALUES
      (1, 'approved', 'a@prueba.co', 60000, now()), (2, 'rejected', 'a@prueba.co', 60000, now());`);
  const app = express();
  app.use('/t', (await import('../routes/admin-tracking.js')).default);
  server = await new Promise((ok) => { const s = app.listen(0, '127.0.0.1', () => ok(s)); });
  const r = await fetch(`http://127.0.0.1:${server.address().port}/t/analytics`, { headers: { 'x-admin-token': 'token-de-prueba' } });
  expect(r.status).toBe(200);
  analitica = (await r.json()).data;
});
afterAll(async () => { server?.close(); await pg?.close(); vi.unstubAllEnvs(); });

it('cuenta leads, eventos y ventas en su día de Colombia', () => {
  expect(analitica.daily).toHaveLength(30);
  expect(analitica.daily.at(-1)).toMatchObject({ leads: 1, events: 1, orders: 1, revenue: 60000 });
  expect(analitica.daily.at(-4)).toMatchObject({ leads: 1, events: 0, orders: 0 });
  expect(analitica.daily.reduce((t, d) => t + d.leads, 0)).toBe(2);
});
