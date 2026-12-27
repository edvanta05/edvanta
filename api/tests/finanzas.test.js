/**
 * Finanzas y embudo de ventas.
 *
 * Lo que no puede fallar:
 *  - el pago de un certificado, que Mercado Pago deja también en `orders`,
 *    cuenta una sola vez;
 *  - otra moneda no se suma a los pesos;
 *  - lo anulado y lo reembolsado no cuentan;
 *  - el mes es el de Colombia, no el del servidor;
 *  - ganar una oportunidad crea una venta, y solo una;
 *  - el Excel es un .xlsx válido y sus fórmulas coinciden con sus valores;
 *  - nada de esto lo ve quien no es administrador.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { leerVentas } from '../lib/finanzas.js';
import { letra, libro } from '../lib/xlsx.js';
import { seedUser, startTestApp } from './helpers.js';

const MIGRACIONES = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'migrations');
const AHORA = new Date('2026-12-10T20:00:00Z');

/** Lee un ZIP por su directorio central, como lo hace Excel. */
function abrir(buf) {
  const fin = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  let p = buf.readUInt32LE(fin + 16);
  const archivos = {};
  for (let i = 0; i < buf.readUInt16LE(fin + 10); i += 1) {
    expect(buf.readUInt32LE(p)).toBe(0x02014b50);
    const [comp, real, nl] = [buf.readUInt32LE(p + 20), buf.readUInt32LE(p + 24), buf.readUInt16LE(p + 28)];
    const nombre = buf.toString('utf8', p + 46, p + 46 + nl);
    const local = buf.readUInt32LE(p + 42);
    expect(buf.readUInt32LE(local)).toBe(0x04034b50);
    const desde = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const datos = inflateRawSync(buf.subarray(desde, desde + comp));
    expect(datos.length).toBe(real);
    archivos[nombre] = datos.toString('utf8');
    p += 46 + nl;
  }
  return archivos;
}

describe('xlsx', () => {
  it('nombra las columnas como Excel', () => {
    expect([0, 25, 26, 51, 52, 701, 702].map(letra)).toEqual(['A', 'Z', 'AA', 'AZ', 'BA', 'ZZ', 'AAA']);
  });
  it('escribe textos como texto, aunque parezcan fórmula o XML', () => {
    const a = abrir(libro([{ nombre: 'Una/hoja', columnas: [{ titulo: 'Qué' }, { titulo: 'Día', formato: 'fecha' }], filas: [['=1+1 <b>&', new Date('2026-01-01T00:00:00Z')]] }]));
    const hoja = a['xl/worksheets/sheet1.xml'];
    expect(hoja).toContain('=1+1 &lt;b&gt;&amp;');
    expect(hoja).not.toContain('<f>');
    expect(hoja).toContain('<v>46023</v>');
    expect(a['xl/workbook.xml']).toContain('name="Una hoja"');
  });
});

describe('finanzas', () => {
  let t; let a; let persona; let curso;

  const pago = (valor, el, { moneda = 'COP', estado = 'aprobado', ref = null, source = 'mercadopago', quien = persona.id } = {}) => t.db.query(
    `INSERT INTO aula_certificate_payments (user_id, course_id, status, source, amount, currency_id, approved_at, external_reference)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [quien, curso, estado, source, valor, moneda, el, ref],
  );
  const orden = (items, valor, el, { estado = 'approved', ref = null } = {}) => t.db.query(
    'INSERT INTO orders (status, email, items, transaction_amount, date_approved, external_reference) VALUES ($1, $2, $3::jsonb, $4, $5, $6)',
    [estado, 'cliente@correo.co', JSON.stringify(items), valor, el, ref],
  );
  const guia = (id, valor, el, { estado = 'aprobada', moneda = 'COP' } = {}) => t.db.query(
    `INSERT INTO ventas_guias (transaccion, evento, estado, producto, comprador_correo, valor, moneda, aprobada_el)
     VALUES ($1, 'PURCHASE_APPROVED', $2, 'Guía de farmacología', 'persona@correo.co', $3, $4, $5)`,
    [id, estado, valor, moneda, el],
  );

  beforeAll(async () => {
    t = await startTestApp({ now: () => AHORA });
    // 294 otra vez: agrega a orders las columnas de comisión (la tienda llega después del aula).
    for (const f of ['001_orders.sql', '002_checkout_attempts.sql', '294_aula_precios_por_nivel_y_comisiones.sql']) await t.pglite.exec(cleanMigrationSql(await readFile(path.join(MIGRACIONES, f), 'utf8')));
    await seedUser(t.db, { email: 'admin@correo.co', role: 'admin' });
    persona = await seedUser(t.db, { email: 'persona@correo.co', firstName: 'Ana', lastName: 'Ruiz' });
    curso = (await t.db.query("INSERT INTO aula_courses (title, kind) VALUES ('Farmacología clínica', 'edvanta') RETURNING id")).rows[0].id;
    a = t.client();
    await a.login('admin@correo.co', 'clave-segura-123');

    await pago(80000, '2026-12-05T15:00:00Z', { ref: 'cert-1' });
    await pago(19, '2026-12-06T15:00:00Z', { moneda: 'USD', source: 'paypal', quien: (await seedUser(t.db, { email: 'mx@correo.co' })).id });
    await pago(80000, null, { estado: 'pendiente', ref: 'cert-2', quien: (await seedUser(t.db)).id });
    await orden([{ id: 'certificado-9', title: 'Certificado', unit_price: '80000', quantity: '1' }], 80000, '2026-12-05T15:00:00Z');
    await orden([], 80000, '2026-12-05T15:00:00Z', { ref: 'cert-1' });
    await orden([{ id: 'kit', title: 'Kit de auditoría', unit_price: '50000', quantity: '2' }], 100000, '2026-11-20T15:00:00Z');
    await orden([{ id: 'certificado-9', unit_price: 80000 }, { id: 'kit', title: 'Kit', unit_price: 30000, quantity: 1 }], 110000, '2026-12-07T15:00:00Z', { ref: 'mixta' });
    await orden([{ id: 'kit' }], 5000, null, { estado: 'pending_checkout' });
    await guia('H1', 34900, '2026-12-01T03:00:00Z'); // 30-nov, 10 p. m. en Bogotá
    await guia('H2', 34900, '2026-12-02T15:00:00Z', { estado: 'reembolsada' });
    // Las cuentas nacen con la hora real del servidor; aquí el reloj es el de AHORA.
    await t.db.query("UPDATE aula_users SET created_at = '2026-12-01T15:00:00Z'");
  });
  afterAll(() => t.close());

  it('solo la administración ve las cifras', async () => {
    expect((await t.client().get('/admin/finanzas')).status).toBe(401);
    const p = t.client();
    await p.login('persona@correo.co', 'clave-segura-123');
    for (const ruta of ['/admin/finanzas', '/admin/finanzas/excel?anio=2026', '/admin/oportunidades']) expect((await p.get(ruta)).status).toBe(403);
  });

  it('registra, valida y anula movimientos', async () => {
    const base = { tipo: 'gasto', fecha: '2026-12-03', categoria: 'comisiones', concepto: 'Comisión de Mercado Pago', valor: 4200 };
    const r = await a.post('/admin/finanzas/movimientos', base);
    expect(r.status).toBe(201);
    expect(r.data).toMatchObject({ fecha: '2026-12-03', categoriaNombre: 'Comisiones de pago', valor: 4200, moneda: 'COP', anulado: null });
    await a.post('/admin/finanzas/movimientos', { ...base, tipo: 'ingreso', categoria: 'patrocinios', concepto: 'Alianza', valor: 500000 });
    await a.post('/admin/finanzas/movimientos', { ...base, concepto: 'Servidor', categoria: 'plataformas', valor: 20, moneda: 'USD' });
    for (const [cambio, campo] of [[{ valor: 0 }, 'valor'], [{ categoria: 'patrocinios' }, 'categoria'], [{ fecha: '2026-12-11' }, 'fecha'], [{ fecha: '2026-02-30' }, 'fecha'], [{ moneda: 'XYZ' }, 'moneda']]) {
      const mal = await a.post('/admin/finanzas/movimientos', { ...base, ...cambio });
      expect([mal.status, mal.data.error.field]).toEqual([400, campo]);
    }
    const otro = await a.post('/admin/finanzas/movimientos', { ...base, concepto: 'Error', valor: 999 });
    expect((await a.post(`/admin/finanzas/movimientos/${otro.data.id}/anular`, {})).status).toBe(400);
    expect((await a.post(`/admin/finanzas/movimientos/${otro.data.id}/anular`, { motivo: 'Lo escribí dos veces' })).data.motivoAnulacion).toBe('Lo escribí dos veces');
    expect((await a.post(`/admin/finanzas/movimientos/${otro.data.id}/anular`, { motivo: 'Otra vez' })).status).toBe(404);
    expect((await a.get('/admin/finanzas/movimientos?anio=2026&tipo=gasto')).data.items).toHaveLength(3);
  });

  it('suma cada venta una vez, en su mes de Colombia y sin mezclar monedas', async () => {
    expect((await a.put('/admin/finanzas/metas/2026-12', { ingresos: 1000000, gastos: null })).status).toBe(200);
    expect((await a.put('/admin/finanzas/metas/2026-13', { ingresos: 1 })).status).toBe(400);
    const { data } = await a.get('/admin/finanzas?anio=2026');
    const [nov, dic] = [data.meses[10], data.meses[11]];
    expect(nov.ingresos).toEqual({ certificados: 0, guias: 34900, servicios: 0, tienda: 100000, otros: 0 });
    // La orden «mixta» aporta solo el kit: su certificado se cuenta en certificados.
    expect(dic.ingresos).toEqual({ certificados: 80000, guias: 0, servicios: 0, tienda: 30000, otros: 500000 });
    expect(dic).toMatchObject({ totalIngresos: 610000, totalGastos: 4200, resultado: 605800, acumulado: 740700, metaIngresos: 1000000, topeGastos: null, futuro: false });
    expect(data.otrasMonedas).toEqual({ ingresos: { USD: 19 }, gastos: { USD: 20 } });
    expect(data.totales).toMatchObject({ ingresos: 744900, gastos: 4200, ventas: 5 });
    expect((await a.get('/admin/finanzas?anio=2027')).data.totales.ingresosAnioAnterior).toBe(744900);
    expect((await a.get('/admin/finanzas?anio=abc')).status).toBe(400);
  });

  it('compara el mes con el mismo tramo del anterior', async () => {
    const { data } = await a.get('/admin/finanzas/mes');
    // Al 10 de noviembre no había ventas: el kit fue el 20.
    expect(data).toMatchObject({ mes: '2026-12', dia: 10, actual: { ingresos: 610000, gastos: 4200 }, anterior: { ingresos: 0, ventas: 0 }, metaIngresos: 1000000 });
  });

  it('da la estadística del periodo', async () => {
    const { data } = await a.get('/admin/finanzas/estadisticas?dias=90');
    expect(data).toMatchObject({ ventas: 5, ticketPromedio: 61225, ticketMediano: 57450, compradores: 3, recompran: 2 });
    expect(data.porDiaSemana.reduce((s, x) => s + x, 0)).toBe(5);
    expect(data.porHora[22]).toBe(1); // la guía de las 10 p. m.
    expect(data.productos[0]).toMatchObject({ linea: 'tienda', producto: 'Kit de auditoría', cop: 100000 });
    expect(data.embudo).toMatchObject({ pagaron: 2, inscritas: 0 });
    expect(data.calificaciones).toMatchObject({ total: 0, promedio: null });
  });

  it('entrega un Excel válido, con fórmulas que dan lo mismo que el panel', async () => {
    const res = await a.raw('GET', '/admin/finanzas/excel?anio=2026');
    expect(res.headers.get('content-type')).toContain('spreadsheetml');
    const x = abrir(Buffer.from(await res.arrayBuffer()));
    expect(Object.keys(x).filter((k) => k.includes('worksheets/'))).toHaveLength(4);
    const hoja = x['xl/worksheets/sheet1.xml'];
    const celdas = Object.fromEntries([...hoja.matchAll(/<c r="([A-Z]+\d+)"[^>]*>(?:<f>([^<]*)<\/f>)?<v>([^<]*)<\/v>/g)].map(([, r, f, v]) => [r, { f, v: Number(v) }]));
    const col = (r) => /^[A-Z]+/.exec(r)[0]; const fil = (r) => Number(/\d+$/.exec(r)[0]);
    const n = (c) => [...c].reduce((s, l) => s * 26 + l.charCodeAt(0) - 64, 0);
    let revisadas = 0;
    for (const { f, v } of Object.values(celdas)) {
      const sum = /^SUM\(([A-Z]+\d+):([A-Z]+\d+)\)$/.exec(f || '');
      const resta = /^([A-Z]+\d+)-([A-Z]+\d+)$/.exec(f || '');
      if (sum) {
        const [d, h] = [sum[1], sum[2]];
        const total = Object.entries(celdas).filter(([r]) => n(col(r)) >= n(col(d)) && n(col(r)) <= n(col(h)) && fil(r) >= fil(d) && fil(r) <= fil(h)).reduce((s, [, c]) => s + c.v, 0);
        expect(total).toBeCloseTo(v, 2);
        revisadas += 1;
      } else if (resta) { expect(celdas[resta[1]].v - celdas[resta[2]].v).toBeCloseTo(v, 2); revisadas += 1; }
    }
    expect(revisadas).toBeGreaterThan(50);
    expect(x['xl/worksheets/sheet3.xml']).toContain('Anulado: Lo escribí dos veces');
    expect(x['xl/worksheets/sheet4.xml']).toContain('Ingresos en USD que no están sumados: 19');
  });

  describe('embudo de ventas', () => {
    const nueva = { nombre: 'Clínica del Norte', correo: 'Compras@Norte.co', servicio: 'Paquete institucional', siguienteAccion: 'Llamar', siguienteFecha: '2026-12-09' };

    it('avanza por etapas y al ganar crea una sola venta', async () => {
      const o = (await a.post('/admin/oportunidades', nueva)).data;
      expect(o).toMatchObject({ correo: 'compras@norte.co', etapa: 'nueva', valor: null, siguienteFecha: '2026-12-09' });
      expect((await a.get('/admin/oportunidades')).data.cifras).toMatchObject({ abiertas: 1, vencidas: 1, cierre: null });
      expect((await a.patch(`/admin/oportunidades/${o.id}`, { etapa: 'propuesta', valor: 900000, siguienteFecha: '2026-12-10' })).data).toMatchObject({ etapa: 'propuesta', siguienteAccion: 'Llamar' });
      expect((await a.patch(`/admin/oportunidades/${o.id}`, { etapa: 'ganada', valor: null })).data.error.field).toBe('valor');
      const [g1, g2] = await Promise.all([1, 2].map(() => a.patch(`/admin/oportunidades/${o.id}`, { etapa: 'ganada', valor: 1200000 })));
      expect([g1.status, g2.status].sort()).toEqual([200, 409]);
      const { rows } = await t.db.query("SELECT valor, correo FROM ventas_servicios WHERE servicio = 'Paquete institucional'");
      expect(rows).toEqual([{ valor: 1200000, correo: 'compras@norte.co' }]);
      expect((await a.get('/admin/finanzas?anio=2026')).data.meses[11].ingresos.servicios).toBe(1200000);
    });

    it('perder pide el motivo, y se puede reabrir', async () => {
      const o = (await a.post('/admin/oportunidades', nueva)).data;
      expect((await a.patch(`/admin/oportunidades/${o.id}`, { etapa: 'perdida' })).data.error.field).toBe('motivoPerdida');
      expect((await a.patch(`/admin/oportunidades/${o.id}`, { etapa: 'perdida', motivoPerdida: 'Sin presupuesto este año' })).data).toMatchObject({ etapa: 'perdida', siguienteFecha: null });
      expect((await a.get('/admin/oportunidades')).data.cifras).toMatchObject({ ganadas: 1, perdidas: 1, cierre: 50, valorGanado: 1200000 });
      expect((await a.patch(`/admin/oportunidades/${o.id}`, { etapa: 'contactada' })).data).toMatchObject({ cerradaEl: null, motivoPerdida: null });
      expect((await a.patch('/admin/oportunidades/99999', { etapa: 'nueva' })).status).toBe(404);
    });

    it('una solicitud de la web entra una sola vez', async () => {
      const { rows: [s] } = await t.db.query(
        "INSERT INTO solicitudes (tipo, nombre, correo, whatsapp, institucion, acepta_tratamiento) VALUES ('propuesta', 'Luz Mora', 'luz@ips.co', '3001112233', 'IPS Sur', TRUE) RETURNING id",
      );
      const r = await a.post(`/admin/oportunidades/desde-solicitud/${s.id}`, { servicio: 'Capacitación a la medida' });
      expect(r.data).toMatchObject({ nombre: 'Luz Mora', telefono: '3001112233', institucion: 'IPS Sur', solicitudId: Number(s.id) });
      expect((await a.post(`/admin/oportunidades/desde-solicitud/${s.id}`, { servicio: 'Capacitación' })).status).toBe(409);
      expect((await t.db.query('SELECT estado FROM solicitudes WHERE id = $1', [s.id])).rows[0].estado).toBe('en_conversacion');
    });
  });
});

describe('comisiones de los medios de pago', () => {
  let t; let a; let curso;

  beforeAll(async () => {
    t = await startTestApp({ now: () => AHORA });
    for (const f of ['001_orders.sql', '002_checkout_attempts.sql', '294_aula_precios_por_nivel_y_comisiones.sql']) await t.pglite.exec(cleanMigrationSql(await readFile(path.join(MIGRACIONES, f), 'utf8')));
    await seedUser(t.db, { email: 'admin@correo.co', role: 'admin' });
    const persona = await seedUser(t.db, { email: 'persona@correo.co' });
    curso = (await t.db.query("INSERT INTO aula_courses (title, kind) VALUES ('Gestión de calidad', 'edvanta') RETURNING id")).rows[0].id;
    a = t.client();
    await a.login('admin@correo.co', 'clave-segura-123');
    // Un certificado de 120.000 y un kit de 30.000 en el mismo pago: Mercado Pago se quedó 6.000.
    await t.db.query(
      `INSERT INTO aula_certificate_payments (user_id, course_id, status, source, amount, approved_at, external_reference)
       VALUES ($1, $2, 'aprobado', 'mercadopago', 120000, '2026-12-05T15:00:00Z', 'mixta')`,
      [persona.id, curso],
    );
    await t.db.query(
      `INSERT INTO orders (status, email, items, transaction_amount, date_approved, external_reference, comision_medio, neto_recibido)
       VALUES ('approved', 'persona@correo.co', $1::jsonb, 150000, '2026-12-05T15:00:00Z', 'mixta', 6000, 143000)`,
      [JSON.stringify([{ id: `certificado-${curso}`, unit_price: 120000 }, { id: 'kit', title: 'Kit', unit_price: 30000, quantity: 1 }])],
    );
    // Un pago sin el dato de la comisión: no se inventa.
    await t.db.query(
      `INSERT INTO orders (status, email, items, transaction_amount, date_approved)
       VALUES ('approved', 'otra@correo.co', $1::jsonb, 50000, '2026-12-06T15:00:00Z')`,
      [JSON.stringify([{ id: 'guia', title: 'Guía', unit_price: 50000, quantity: 1 }])],
    );
  });
  afterAll(() => t.close());

  it('reparte la comisión del pago entre lo que se compró y la suma como gasto', async () => {
    const { data } = await a.get('/admin/finanzas?anio=2026');
    const dic = data.meses[11];
    expect(dic.ingresos).toMatchObject({ certificados: 120000, tienda: 80000 });
    // 6.000 × 120/150 = 4.800 del curso y 1.200 del kit; la guía no informó comisión.
    expect(dic.gastos.comisiones).toBe(6000);
    expect(dic).toMatchObject({ comisionesAutomaticas: 6000, totalIngresos: 200000, totalGastos: 6000, resultado: 194000 });
    expect(data.totales.comisionesAutomaticas).toBe(6000);
  });

  it('da la comisión y el neto de cada venta (hoja «Ventas» del Excel)', async () => {
    const ventas = await leerVentas(t.db, { desde: new Date('2026-12-01T05:00:00Z'), hasta: new Date('2027-01-01T05:00:00Z') });
    const cert = ventas.find((v) => v.linea === 'certificados');
    const kit = ventas.find((v) => v.linea === 'tienda' && v.producto === 'Kit');
    const guia = ventas.find((v) => v.producto === 'Guía');
    expect([cert.comision, cert.neto]).toEqual([4800, 115200]);
    expect([kit.comision, kit.neto]).toEqual([1200, 28800]);
    expect([guia.comision, guia.neto]).toEqual([null, null]);
    expect((await a.get('/admin/finanzas/excel?anio=2026')).status).toBe(200);
  });
});
