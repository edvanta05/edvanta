/**
 * Estrategia comercial (/admin/estrategia).
 *
 * Lo que no puede fallar:
 *  - nadie que no sea administrador lo ve;
 *  - con pocos datos lo dice, y no inventa un pronóstico ni una lista;
 *  - una venta se reconoce una sola vez, y lo que no tiene rastro se dice aparte;
 *  - la inversión de una campaña es un solo gasto, el de Finanzas;
 *  - una prueba A/B no declara ganadora antes de tiempo;
 *  - las listas de personas no dicen qué compró cada una.
 */
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { azar, suma } from '../lib/aula/estrategia/nucleo.js';
import { armarEnlace, destinoDe } from '../lib/aula/estrategia/campanas.js';
import { leer } from '../lib/aula/estrategia/experimentos.js';
import { seedUser, startTestApp } from './helpers.js';

const AHORA = new Date('2026-12-16T20:00:00Z'); // miércoles, 3 p. m. en Bogotá
const hace = (dias, horas = 0) => new Date(AHORA.getTime() - dias * 86400000 - horas * 3600000);

let t; let a; let cursos;
const E = '/admin/estrategia';
const correoDe = (id) => `p${id}@prueba.co`;
async function gente(n, alta) {
  const ids = [];
  for (let i = 0; i < n; i += 1) {
    const { rows } = await t.db.query("INSERT INTO aula_users (email, first_name, last_name, role, status, created_at) VALUES ($1, 'Persona', 'Prueba', 'participant', 'active', $2) RETURNING id", [`tmp${randomUUID()}@prueba.co`, alta instanceof Function ? alta(i) : alta]);
    await t.db.query('UPDATE aula_users SET email = $2 WHERE id = $1', [rows[0].id, correoDe(rows[0].id)]);
    ids.push(rows[0].id);
  }
  return ids;
}
const pago = (quien, curso, el, { valor = 80000, estado = 'aprobado', creado = el, source = 'mercadopago', moneda = 'COP' } = {}) => t.db.query(
  'INSERT INTO aula_certificate_payments (user_id, course_id, status, source, amount, currency_id, created_at, approved_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
  [quien, curso, estado, source, valor, moneda, creado, estado === 'aprobado' ? el : null],
);
const inscribir = (quien, curso, el, { avance = 0, fin = null } = {}) => t.db.query('INSERT INTO aula_enrollments (user_id, course_id, assigned_at, progress_pct, completed_at, last_access_at) VALUES ($1,$2,$3,$4,$5,$3)', [quien, curso, el, avance, fin]);
async function visita(el, { canal = 'social', fuente = 'instagram', medio = 'social', campana = null, contenido = null, correo = null, visitante = null, eventos = [] } = {}) {
  let v = visitante;
  if (correo && !v) {
    v = (await t.db.query('SELECT id FROM analitica_visitantes WHERE correo = $1', [correo])).rows[0]?.id || randomUUID();
    await t.db.query("INSERT INTO analitica_visitantes (id, correo, correo_origen) VALUES ($1, $2, 'cuenta') ON CONFLICT DO NOTHING", [v, correo]);
  }
  const id = randomUUID();
  await t.db.query('INSERT INTO analitica_sesiones (id, visitante_id, inicio_el, fin_el, paginas, canal, fuente, medio, campana, contenido) VALUES ($1,$2,$3,$3,1,$4,$5,$6,$7,$8)', [id, v, el, canal, fuente, medio, campana, contenido]);
  for (const tipo of eventos) await t.db.query('INSERT INTO analitica_eventos (creado_el, sesion_id, visitante_id, tipo) VALUES ($1,$2,$3,$4)', [new Date(el.getTime() + 60000), id, v, tipo]);
  return id;
}

beforeAll(async () => {
  t = await startTestApp({ now: () => AHORA });
  await seedUser(t.db, { email: 'admin@correo.co', role: 'admin' });
  await seedUser(t.db, { email: 'docente@correo.co', role: 'instructor' }).catch(() => null);
  await seedUser(t.db, { email: 'persona@correo.co' });
  await t.db.query("UPDATE aula_users SET is_demo = true WHERE role = 'participant'");
  a = t.client();
  await a.login('admin@correo.co', 'clave-segura-123');
});
afterAll(() => t.close());

beforeEach(async () => {
  await t.db.query(`DELETE FROM finanzas_movimientos`);
  for (const x of ['marketing_experimentos', 'marketing_enlaces', 'marketing_campanas', 'marketing_acciones', 'analitica_eventos', 'analitica_sesiones', 'analitica_visitantes', 'analitica_paginas_dia', 'aula_certificate_payments', 'aula_enrollments', 'finanzas_metas', 'ventas_guias', 'crm_contactos']) await t.db.query(`DELETE FROM ${x}`);
  await t.db.query("DELETE FROM aula_users WHERE email LIKE 'p%@prueba.co'");
  // Los cursos con precio dejan historia: se retiran, no se borran.
  await t.db.query('UPDATE aula_courses SET deleted_at = NOW()');
  cursos = [];
  for (const n of ['Farmacovigilancia', 'Auditoría', 'Diabetes']) cursos.push((await t.db.query("INSERT INTO aula_courses (title, kind, status, certificate_price) VALUES ($1, 'edvanta', 'publicado', 80000) RETURNING id", [n])).rows[0].id);
});

describe('acceso', () => {
  it('solo administración, en todas las rutas', async () => {
    const rutas = ['acciones', 'pronostico', 'clientes', 'clientes/leales', 'propension', 'cursos', 'campanas', 'momento', 'correos', 'experimentos', 'excel'];
    const p = t.client();
    await p.login('persona@correo.co', 'clave-segura-123');
    for (const r of rutas) {
      expect((await t.client().get(`${E}/${r}`)).status, r).toBe(401);
      expect((await p.get(`${E}/${r}`)).status, r).toBe(403);
    }
    expect((await p.post(`${E}/campanas`, {})).status).toBe(403);
  });
});

describe('sin datos', () => {
  it('todo responde, y no inventa nada', async () => {
    const [ac, pr, cl, pp, cu, ca, mo, co] = await Promise.all(['acciones', 'pronostico', 'clientes', 'propension', 'cursos', 'campanas', 'momento', 'correos'].map((r) => a.get(`${E}/${r}`)));
    for (const r of [ac, pr, cl, pp, cu, ca, mo, co]) expect(r.status).toBe(200);
    expect(ac.data.pendientes.map((x) => x.clave)).toEqual(['meta-2026-12']);
    expect(pr.data).toMatchObject({ listo: false, llevamos: 0, metaIngresos: null, necesita: { tieneVentas: 0 } });
    expect(pp.data).toMatchObject({ listo: false, motivo: 'pocos-datos' });
    expect(cl.data.totales).toMatchObject({ clientes: 0, valorPorCliente: null, top20: null });
    expect(cu.data.items).toEqual([]);
    expect(ca.data.totales.ventas).toBe(0);
    expect((await a.raw('GET', `${E}/excel`)).status).toBe(200);
  });
});

describe('pronóstico', () => {
  it('cierra el mes con lo vendido más lo que falta, y dice qué tan probable es la meta', async () => {
    const ids = await gente(100, hace(120));
    for (let i = 0; i < 100; i += 1) await pago(ids[i], cursos[0], hace(i));
    await a.put('/admin/finanzas/metas/2026-12', { ingresos: 2000000, gastos: null });
    const { data: p } = await a.get(`${E}/pronostico`);
    // Una venta de 80.000 cada día: 16 días van, el mes cierra en 31.
    expect(p.llevamos).toBe(16 * 80000);
    expect(p.faltanDias).toBe(16);
    expect(p.cierre.medio).toBeCloseTo(31 * 80000, -1);
    expect(p.probabilidad).toBe(1);
    expect(p.ventasParaMeta).toBe(9);
    expect(p.meses.map((m) => m.mes)).toEqual(['2026-12', '2027-01', '2027-02']);
    expect(p.meses[1].medio).toBeCloseTo(31 * 80000, -1);
    expect(p.prueba).toMatchObject({ bloques: 1, dentro: 1 });
    expect(p.proyeccion.at(-1).dia).toBe('2026-12-31');
    expect(p.proyeccion.at(-1).medio).toBeCloseTo(p.cierre.medio, 0);

    await a.put('/admin/finanzas/metas/2026-12', { ingresos: 90000000, gastos: null });
    expect((await a.get(`${E}/pronostico`)).data.probabilidad).toBe(0);
    expect((await a.get(`${E}/acciones`)).data.pendientes.find((x) => x.clave === 'ritmo-2026-12')).toMatchObject({ tipo: 'alerta' });
  });
  it('no cuenta los certificados de cortesía ni suma dólares sin tasa', async () => {
    const [x, y] = await gente(2, hace(10));
    await pago(x, cursos[0], hace(1), { valor: 0, source: 'admin' });
    await pago(y, cursos[0], hace(1), { valor: 20, source: 'paypal', moneda: 'USD' });
    const { data } = await a.get(`${E}/pronostico`);
    expect(data).toMatchObject({ llevamos: 0, otrasMonedas: 1 });
  });
  it('avisa cuando las visitas se caen', async () => {
    for (let d = 2; d < 32; d += 1) for (let k = 0; k < 9 + (d % 3); k += 1) await visita(hace(d, k % 8));
    const { data } = await a.get(`${E}/pronostico`);
    expect(data.series.find((s) => s.clave === 'visitas').avisos).toEqual([{ dia: '2026-12-15', valor: 0, esperado: 10, sube: false }]);
    expect((await a.get(`${E}/acciones`)).data.pendientes.map((x) => x.clave)).toContain('aviso-visitas-2026-12-15');
  });
});

describe('clientes', () => {
  it('cada quien en un grupo, y la lista no dice qué compró', async () => {
    const [campeon, nuevo, segunda, reactivar, dormido] = await gente(5, hace(800));
    for (const [i, d] of [300, 100, 5].entries()) await pago(campeon, cursos[i], hace(d));
    await pago(nuevo, cursos[0], hace(3)); await pago(segunda, cursos[0], hace(50));
    await pago(reactivar, cursos[0], hace(200)); await pago(dormido, cursos[0], hace(500));
    await t.db.query("INSERT INTO crm_contactos (correo, nombre, apto) VALUES ($1, 'Caro', true), ($2, 'Leo', false)", [correoDe(campeon), correoDe(nuevo)]).catch(async () => {
      await t.db.query("INSERT INTO crm_contactos (correo, nombre) VALUES ($1, 'Caro'), ($2, 'Leo')", [correoDe(campeon), correoDe(nuevo)]);
    });
    const { data } = await a.get(`${E}/clientes`);
    expect(Object.fromEntries(data.grupos.map((g) => [g.clave, g.personas]))).toEqual({ campeones: 1, leales: 0, nuevos: 1, prometedores: 1, reactivar: 1, dormidos: 1 });
    expect(suma(data.grupos.map((g) => g.parte))).toBeCloseTo(1, 9);
    expect(data.totales).toMatchObject({ clientes: 5, compras: 7, valor: 560000, vuelven: 0.2, diasASegunda: 200 });

    const g = await a.get(`${E}/clientes/campeones`);
    expect(g.data).toMatchObject({ total: 1, enCrm: 1 });
    expect(JSON.stringify(g.data)).not.toMatch(/Farmacovigilancia|producto|Diabetes/);
    expect((await a.get(`${E}/clientes/inventado`)).status).toBe(400);

    expect((await a.post(`${E}/clientes/campeones/etiquetar`, { etiqueta: '¡no!' })).status).toBe(400);
    expect((await a.post(`${E}/clientes/campeones/etiquetar`, { etiqueta: 'Campeones 2026' })).data).toMatchObject({ etiquetados: 1, etiqueta: 'campeones 2026' });
    expect((await t.db.query('SELECT etiquetas FROM crm_contactos WHERE correo = $1', [correoDe(campeon)])).rows[0].etiquetas).toEqual(['campeones 2026']);
    expect((await t.db.query("SELECT count(*)::int AS n FROM aula_audit_log WHERE action = 'estrategia.etiquetar'")).rows[0].n).toBe(1);
  });
  it('una cohorte solo muestra los plazos que ya cumplió', async () => {
    const [x, y] = await gente(2, hace(60));
    await pago(x, cursos[0], hace(50)); await pago(x, cursos[1], hace(30)); await pago(y, cursos[0], hace(48));
    const [c] = (await a.get(`${E}/clientes`)).data.cohortes;
    expect(c).toMatchObject({ mes: '2026-10', personas: 2 });
    expect(c.plazos[0]).toEqual({ valor: 80000, vuelven: 0 });
    expect(c.plazos[30]).toEqual({ valor: 120000, vuelven: 0.5 });
    expect(c.plazos[90]).toBeNull();
  });
  it('la curva de compra no castiga a quien acaba de llegar', async () => {
    const viejos = await gente(10, hace(100)); await gente(10, hace(2));
    for (const q of viejos.slice(0, 5)) await pago(q, cursos[0], hace(90));
    const { conversion: { todas } } = (await a.get(`${E}/clientes`)).data;
    expect(todas).toMatchObject({ personas: 20, compraron: 5 });
    // 5 de los 10 que han tenido 30 días, no 5 de 20.
    expect(todas.plazos.find((p) => p.plazo === 30).fraccion).toBeCloseTo(0.5, 9);
    expect(todas.plazos.find((p) => p.plazo === 180).fraccion).toBeNull();
  });
  it('dice qué se compra junto solo cuando se repite', async () => {
    const ids = await gente(8, hace(60));
    for (const q of ids.slice(0, 4)) { await pago(q, cursos[0], hace(20)); await pago(q, cursos[1], hace(10)); }
    for (const q of ids.slice(4)) await pago(q, cursos[2], hace(20));
    const { compras } = (await a.get(`${E}/clientes`)).data.juntas;
    expect(compras).toHaveLength(2);
    expect(compras[0]).toMatchObject({ juntos: 4, compraronA: 4, confianza: 1, elevacion: 2 });
  });
});

describe('cursos', () => {
  it('sigue a los mismos inscritos y señala el paso que falla', async () => {
    const ids = await gente(80, hace(60));
    // Farmacovigilancia vende; Auditoría se termina igual y casi nadie paga.
    for (const [i, q] of ids.entries()) {
      const c = i < 40 ? cursos[0] : cursos[1];
      const termina = i % 2 === 0;
      await inscribir(q, c, hace(40), { avance: termina ? 100 : 30, fin: termina ? hace(20) : null });
      if (termina && i < 40) await pago(q, c, hace(19));
    }
    const { data } = await a.get(`${E}/cursos?dias=90`);
    expect(data.conVisitas).toBe(false);
    expect(data.totales).toMatchObject({ inscritos: 80, empezaron: 80, terminaron: 40, pagaron: 20, conversion: 0.25 });
    const [uno, dos] = data.items;
    expect(uno).toMatchObject({ titulo: 'Farmacovigilancia', inscritos: 40, pagaron: 20, ingresos: 1600000, destaca: true, fuga: null, potencial: null, visitas: null });
    expect(dos).toMatchObject({ titulo: 'Auditoría', pagaron: 0, destaca: false, fuga: { clave: 'pago', tasa: 0, promedio: 0.5 }, potencial: { ventas: 10, valor: 800000 } });
    const claves = (await a.get(`${E}/acciones`)).data.pendientes;
    expect(claves.find((x) => x.clave === `curso-${cursos[1]}-pago`).valor).toBe(800000);
    expect(claves.find((x) => x.clave === 'terminaron-sin-certificado')).toMatchObject({ evidencia: 'Suman $1.600.000 si todas pagaran.', valor: null });
  });
  it('con pocos inscritos no juzga', async () => {
    for (const q of await gente(5, hace(60))) await inscribir(q, cursos[0], hace(30));
    expect((await a.get(`${E}/cursos`)).data.items[0]).toMatchObject({ suficiente: false, fuga: null, potencial: null, destaca: false });
  });
});

describe('campañas', () => {
  const nueva = { nombre: 'Farmacovigilancia Enero', canal: 'social', objetivo: 'ventas', inicio: '2026-12-01', fin: '2026-12-31', presupuesto: 500000, estado: 'activa' };
  it('crea la clave, no la repite y no la cambia', async () => {
    const r = await a.post(`${E}/campanas`, nueva);
    expect(r.status).toBe(201);
    expect(r.data).toMatchObject({ clave: 'farmacovigilancia-enero', inicio: '2026-12-01', presupuesto: 500000 });
    expect((await a.post(`${E}/campanas`, nueva)).status).toBe(409);
    const e = await a.put(`${E}/campanas/${r.data.id}`, { ...nueva, nombre: 'Otro nombre', clave: 'otra' });
    expect(e.data).toMatchObject({ nombre: 'Otro nombre', clave: 'farmacovigilancia-enero' });
    for (const [mal, campo] of [[{ canal: 'x' }, 'canal'], [{ fin: '2026-11-01' }, 'fin'], [{ nombre: '' }, 'nombre'], [{ segmentoId: 999 }, 'segmentoId']]) {
      const m = await a.post(`${E}/campanas`, { ...nueva, nombre: 'Prueba mala', ...mal });
      expect([m.status, m.data.error.field]).toEqual([400, campo]);
    }
  });
  it('los enlaces solo van a páginas públicas de edvanta.co', () => {
    expect(destinoDe('https://edvanta.co/cursos?cupon=A&utm_source=x#h')).toBe('/cursos?cupon=A');
    expect(destinoDe('/ebooks')).toBe('/ebooks');
    for (const d of ['', 'https://otro.co/x', 'http://edvanta.co/x', 'javascript:alert(1)', '//otro.co', '/admin/x', '/aula/admin', 'https://a@edvanta.co/']) expect(() => destinoDe(d), d).toThrow();
    expect(armarEnlace({ destino: '/cursos?cupon=A', fuente: 'instagram', medio: 'social', clave: 'c-1', contenido: 'a' })).toBe('https://edvanta.co/cursos?cupon=A&utm_source=instagram&utm_medium=social&utm_campaign=c-1&utm_content=a');
  });
  it('la inversión es un gasto de Finanzas, una sola vez, y anularlo lo quita de los dos lados', async () => {
    const { data: c } = await a.post(`${E}/campanas`, nueva);
    const g = await a.post(`${E}/campanas/${c.id}/inversion`, { fecha: '2026-12-10', valor: 120000, tercero: 'Meta' });
    expect(g.status).toBe(201);
    expect((await a.get('/admin/finanzas/movimientos?anio=2026&tipo=gasto')).data.items).toMatchObject([{ categoria: 'publicidad', valor: 120000, concepto: 'Campaña: Farmacovigilancia Enero' }]);
    await a.post('/admin/finanzas/movimientos', { tipo: 'gasto', fecha: '2026-12-09', categoria: 'publicidad', concepto: 'Volantes', valor: 30000 });
    let d = (await a.get(`${E}/campanas`)).data;
    expect(d.items[0].inversion).toBe(120000);
    expect(d.totales).toMatchObject({ inversion: 150000, inversionSinCampana: 30000 });
    await a.post(`/admin/finanzas/movimientos/${g.data.id}/anular`, { motivo: 'Me equivoqué' });
    d = (await a.get(`${E}/campanas`)).data;
    expect(d.items[0].inversion).toBe(0);
    expect((await a.post(`${E}/campanas/${c.id}/inversion`, { fecha: '2026-12-20', valor: 1000 })).status).toBe(400);
  });
  it('reconoce cada venta una sola vez, según el modelo, y separa las que no tienen rastro', async () => {
    const { data: c } = await a.post(`${E}/campanas`, nueva);
    await a.post(`${E}/campanas/${c.id}/enlaces`, { destino: 'https://edvanta.co/cursos', fuente: 'Instagram', medio: 'social' });
    expect((await a.post(`${E}/campanas/${c.id}/enlaces`, { destino: '/cursos', fuente: 'instagram', medio: 'social' })).status).toBe(409);
    const [x, y, z] = await gente(3, hace(200));
    // x: campaña → buscador → directo → compra. El directo no se lleva el mérito.
    await visita(hace(10), { campana: 'Farmacovigilancia-Enero', correo: correoDe(x), eventos: ['whatsapp_click', 'whatsapp_click'] });
    await visita(hace(5), { canal: 'organico', fuente: 'google.com', medio: null, correo: correoDe(x) });
    await visita(hace(3), { canal: 'directo', fuente: null, medio: null, correo: correoDe(x) });
    await pago(x, cursos[0], hace(2));
    // y: la visita fue DESPUÉS de comprar. z: compró sin ninguna visita unida.
    await pago(y, cursos[0], hace(4)); await visita(hace(1), { campana: c.clave, correo: correoDe(y) });
    await pago(z, cursos[0], hace(2));
    // Una visita vieja, fuera de la ventana de 30 días.
    await visita(hace(70), { canal: 'pagado', fuente: 'facebook', correo: correoDe(z) });

    const { data: d } = await a.get(`${E}/campanas?dias=90&ventana=30`);
    expect(d.totales).toMatchObject({ ventas: 3, valor: 240000, conRastro: 1, valorConRastro: 80000, toquesPorVenta: 2 });
    const [k] = d.items;
    expect(k).toMatchObject({ visitas: 2, acciones: 1 });
    expect(k.enlaces[0]).toMatchObject({ visitas: 2, fuente: 'instagram', url: expect.stringContaining('utm_campaign=farmacovigilancia-enero') });
    expect(k.ventas.ultimo.ventas).toBe(0);
    expect(k.ventas.primero).toEqual({ ventas: 1, valor: 80000, clientes: 1 });
    expect(k.ventas.lineal.valor).toBe(40000);
    for (const m of Object.keys(d.modelos)) expect(suma(d.canales.map((q) => q.ventas[m].ventas)), m).toBeCloseTo(1, 9);
    expect(d.canales.find((q) => q.canal === 'directo').ventas.ultimo.ventas).toBe(0);
    // Con 90 días de ventana, la visita vieja sí cuenta.
    expect((await a.get(`${E}/campanas?ventana=90`)).data.totales.conRastro).toBe(2);
  });
});

describe('pruebas A/B', () => {
  it('no declara ganadora antes de la muestra, y sí cuando la hay', async () => {
    const { data: c } = await a.post(`${E}/campanas`, { nombre: 'Prueba de enlaces', canal: 'email', objetivo: 'ventas', inicio: '2026-12-01' });
    const cuerpo = { campanaId: c.id, nombre: 'Botón', meta: 'accion', mejoraMinima: 1, versiones: [{ clave: 'azul', nombre: 'Azul' }, { clave: 'verde', nombre: 'Verde' }] };
    for (const mal of [{ versiones: cuerpo.versiones.slice(1) }, { versiones: [cuerpo.versiones[0], cuerpo.versiones[0]] }, { meta: 'x; drop' }]) expect((await a.post(`${E}/experimentos`, { ...cuerpo, ...mal })).status).toBe(400);
    const { data: e } = await a.post(`${E}/experimentos`, cuerpo);
    expect((await a.post(`${E}/experimentos`, { ...cuerpo, nombre: 'Otra igual' })).status).toBe(409);
    await t.db.query('UPDATE marketing_experimentos SET inicio_el = $2 WHERE id = $1', [e.id, hace(10)]);
    const meter = async (n, version, x) => { for (let i = 0; i < n; i += 1) await visita(hace(5), { campana: c.clave, contenido: version, eventos: i < x ? ['checkout_started', 'pagina'] : ['pagina'] }); };
    await meter(40, 'azul', 8); await meter(40, 'verde', 24);
    let r = (await a.get(`${E}/experimentos`)).data.items[0];
    expect(r.versionesMedidas.map((v) => [v.n, v.x])).toEqual([[40, 8], [40, 24]]);
    // La diferencia ya se ve enorme (p < 0,01), pero la muestra pactada no está completa.
    expect(r.versionesMedidas[1].contraControl.p).toBeLessThan(0.01);
    expect(r.necesaria).toBeGreaterThan(40);
    expect(r.lectura.estado).toBe('falta');
    await meter(80, 'azul', 16); await meter(80, 'verde', 48);
    r = (await a.get(`${E}/experimentos`)).data.items[0];
    expect(r.lectura).toMatchObject({ estado: 'gana', ganadora: 'verde' });
    expect((await a.get(`${E}/acciones`)).data.pendientes.map((x) => x.clave)).toContain(`prueba-${e.id}`);
    expect((await a.post(`${E}/experimentos/${e.id}/terminar`, {})).status).toBe(400);
    expect((await a.post(`${E}/experimentos/${e.id}/terminar`, { conclusion: 'Usar el verde' })).data.estado).toBe('terminado');
    expect((await a.post(`${E}/experimentos/${e.id}/terminar`, { conclusion: 'Otra vez' })).status).toBe(404);
  });
  it('una persona cuenta una vez, en la primera versión que vio; lo de antes no cuenta', async () => {
    const { data: c } = await a.post(`${E}/campanas`, { nombre: 'Una sola vez', canal: 'email', objetivo: 'ventas', inicio: '2026-12-01' });
    const { data: e } = await a.post(`${E}/experimentos`, { campanaId: c.id, nombre: 'Compra', meta: 'compra', versiones: [{ clave: 'a' }, { clave: 'b' }] });
    await t.db.query('UPDATE marketing_experimentos SET inicio_el = $2 WHERE id = $1', [e.id, hace(10)]);
    const [x, y] = await gente(2, hace(200));
    await visita(hace(6), { campana: c.clave, contenido: 'a', correo: correoDe(x) }); await visita(hace(5), { campana: c.clave, contenido: 'b', correo: correoDe(x) });
    await pago(x, cursos[0], hace(4));
    await pago(y, cursos[0], hace(8)); await visita(hace(6), { campana: c.clave, contenido: 'b', correo: correoDe(y) });
    await visita(hace(6), { campana: c.clave, contenido: 'b' }); // sin correo: no se sabe si compró
    expect((await a.get(`${E}/experimentos`)).data.items[0].versionesMedidas.map((v) => [v.n, v.x])).toEqual([[1, 1], [1, 0]]);
  });
});

describe('probabilidad de compra', () => {
  it('aprende de lo que pasó: quien termina un curso queda arriba', async () => {
    const r = azar(3);
    const ids = await gente(240, () => hace(150 + r() * 250));
    // Se inscriben a lo largo de 7 meses; quienes terminan suelen pagar en dos semanas.
    for (const q of ids) {
      const el = 2 + r() * 140;
      const termina = r() < 0.4;
      await inscribir(q, cursos[0], hace(el + 5), { avance: termina ? 100 : 20, fin: termina ? hace(el) : null });
      if (termina && r() < 0.7 && el > 25) await pago(q, cursos[0], hace(el - 3 - r() * 20));
    }
    const { data: p } = await a.get(`${E}/propension`);
    expect(p.listo).toBe(true);
    expect(p.auc).toBeGreaterThan(0.7);
    expect(p.top.veces).toBeGreaterThan(1.5);
    const termino = (await t.db.query('SELECT u.email FROM aula_enrollments e JOIN aula_users u ON u.id = e.user_id WHERE e.completed_at IS NOT NULL')).rows.map((x) => x.email);
    expect(p.personas.slice(0, 10).filter((x) => termino.includes(x.correo)).length).toBeGreaterThanOrEqual(9);
    expect(p.personas[0].porque.length).toBeGreaterThan(0);
  });
  it('si nada predice la compra, lo dice y no muestra lista', async () => {
    // Todos compran al mismo ritmo, sin relación con nada: no hay a quién señalar.
    const r = azar(4);
    const ids = await gente(200, hace(200));
    let n = 0;
    for (const q of ids) for (let d = 1; d < 180; d += 1) if (r() < 0.01) { n += 1; await t.db.query("INSERT INTO ventas_guias (transaccion, evento, estado, producto, comprador_correo, valor, moneda, aprobada_el) VALUES ($1,'x','aprobada','Guía',$2,30000,'COP',$3)", [`T${n}`, correoDe(q), hace(d)]); }
    const { data } = await a.get(`${E}/propension`);
    expect(data.personas).toBeUndefined();
    expect(data).toMatchObject({ listo: false, motivo: 'no-acierta' });
    expect((await a.post(`${E}/propension/etiquetar`, { etiqueta: 'x' })).status).toBe(400);
  });
});

describe('recomendaciones', () => {
  it('se marcan, se esconden por un tiempo y se pueden devolver', async () => {
    const marcar = (estado) => a.post(`${E}/acciones`, { clave: 'meta-2026-12', estado, titulo: 'Poner la meta' });
    expect((await marcar('hecha')).status).toBe(200);
    let d = (await a.get(`${E}/acciones`)).data;
    expect(d.pendientes).toEqual([]);
    expect(d.guardadas).toMatchObject([{ clave: 'meta-2026-12', estado: 'hecha' }]);
    await marcar('pendiente');
    d = (await a.get(`${E}/acciones`)).data;
    expect(d.pendientes).toHaveLength(1);
    expect((await marcar('borrada')).status).toBe(400);
  });
  it('el valor estimado sale de la historia propia, no de un supuesto', async () => {
    const ids = await gente(30, hace(300));
    // 25 pagos abandonados hace meses; 10 se cerraron días después. Hoy hay 2 abiertos.
    for (const [i, q] of ids.slice(0, 25).entries()) { await pago(q, cursos[0], null, { estado: 'pendiente', creado: hace(100) }); if (i < 10) await pago(q, cursos[0], hace(95)); }
    for (const q of ids.slice(25, 27)) await pago(q, cursos[1], null, { estado: 'pendiente', creado: hace(2) });
    const x = (await a.get(`${E}/acciones`)).data.pendientes.find((y) => y.clave === 'pagos-sin-terminar');
    expect(x.titulo).toBe('Recupera 2 pagos sin terminar');
    expect(x.valor).toBe(160000 * 0.4);
    expect(x.comoSeCalcula).toContain('40\u00a0%');
  });
});

describe('correos', () => {
  it('cada compra se anota a un solo correo, el último antes de pagar', async () => {
    const [x, y] = await gente(2, hace(100));
    const correo = (q, plantilla, el, clave = '') => t.db.query('INSERT INTO embudo_correos (correo, plantilla, clave, enviado, created_at) VALUES ($1,$2,$3,true,$4)', [correoDe(q), plantilla, clave, el]);
    await correo(x, 'curso-completado', hace(6)); await correo(x, 'pago-pendiente', hace(4)); await correo(y, 'pago-pendiente', hace(20));
    await pago(x, cursos[0], hace(3)); await pago(y, cursos[0], hace(5));
    const { data } = await a.get(`${E}/correos`);
    expect(data.items.map((c) => [c.clave, c.enviados, c.ventas, c.valor])).toEqual([['pago-pendiente', 2, 1, 80000], ['curso-completado', 1, 0, 0]]);
  });
});

describe('lectura de una prueba A/B antes de completar la muestra', () => {
  const e = { versiones: [{ clave: 'a', nombre: 'A' }, { clave: 'b', nombre: 'B' }], mejoraMinima: 0.5, inicio: hace(10), fin: null };
  it('una diferencia normal todavía no decide', () => {
    const r = leer(e, [{ n: 400, x: 20 }, { n: 400, x: 34 }], AHORA);
    expect(r.versionesMedidas[1].contraControl.p).toBeLessThan(0.06);
    expect(r.lectura.estado).toBe('falta');
    expect(r.diasRestantes).toBeGreaterThan(0);
  });
  it('una diferencia enorme sí', () => {
    const r = leer(e, [{ n: 560, x: 29 }, { n: 510, x: 62 }], AHORA);
    expect(r.lectura).toMatchObject({ estado: 'gana', ganadora: 'b' });
    expect(r.diasRestantes).toBeNull();
  });
  it('pero nunca con muy poca gente', () => {
    expect(leer(e, [{ n: 60, x: 2 }, { n: 60, x: 30 }], AHORA).lectura.estado).toBe('falta');
  });
});
