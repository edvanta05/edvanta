/** Biblioteca de referencias: conectores con respuestas reales grabadas, verificación, unión de repetidas y enlaces seguros. */
import { readFileSync } from 'node:fs';
import http from 'node:http';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import * as crossref from '../lib/aula/studio/referencias/crossref.js';
import { comprobarEnlace, ipPublica } from '../lib/aula/studio/referencias/enlaces.js';
import { autorDeCadena, iniciales, leerDoi, parecido, plano } from '../lib/aula/studio/referencias/normalizar.js';
import { organismoDe } from '../lib/aula/studio/referencias/organismos.js';
import { pedirJson } from '../lib/aula/studio/referencias/red.js';
import { vancouver } from '../lib/estudio/vancouver.js';

const G = JSON.parse(readFileSync(new URL('./fixtures/studio-referencias.json', import.meta.url), 'utf8'));
const json = (o, status = 200, h = {}) => new Response(typeof o === 'string' ? o : JSON.stringify(o), { status, headers: { 'content-type': 'application/json', ...h } });
const dormidas = [];
let caidas = new Set();
const pedidas = [];
/** Un internet pequeño: solo existe lo grabado. */
async function red(url, opciones = {}) {
  const u = new URL(url); pedidas.push({ url: u.href, headers: opciones.headers });
  if (caidas.has(u.hostname)) return json('', 503);
  if (u.hostname === 'eutils.ncbi.nlm.nih.gov') {
    if (u.pathname.includes('esearch')) return json({ esearchresult: { idlist: ['9500320'] } });
    const ids = u.searchParams.get('id').split(',');
    return json({ result: { uids: ids, ...Object.fromEntries(ids.map((i) => [i, G.pubmed_summary[i] || { uid: i, error: 'cannot get document summary' }])) } });
  }
  if (u.hostname === 'www.ebi.ac.uk') return json({ resultList: { result: u.searchParams.get('query').includes('20137807') ? [G.europepmc] : [] } });
  if (u.hostname === 'api.crossref.org') {
    const doi = decodeURIComponent(u.pathname.replace('/works', '').slice(1)).toLowerCase();
    if (!doi) return json({ message: { items: [G.crossref] } });
    const m = [G.crossref, G.crossref_retractado].find((x) => x.DOI === doi);
    return m ? json({ message: m }) : json('Resource not found.', 404);
  }
  if (u.hostname === 'doi.org') return u.pathname.includes('otra-agencia') ? json({ responseCode: 1 }) : json({ responseCode: 100 }, 404);
  if (u.hostname === 'clinicaltrials.gov') return u.pathname.endsWith('NCT04368728') ? json(G.ensayo) : json('NCT number not found', 404);
  if (u.hostname === 'www.invima.gov.co') return new Response('<html><head><title>Resoluci&oacute;n 1403</title></head></html>', { status: 200, headers: { 'content-type': 'text/html' } });
  return json('', 404);
}
const resolver = async (n) => (n.startsWith('interno') ? ['10.0.0.8'] : ['93.184.216.34']);

let app; let admin; let editor; let docente; let revisora;
const S = '/studio/referencias';
const ok = (r, s = 200) => { expect(r.data?.error?.message ?? null, JSON.stringify(r.data?.error)).toBeNull(); expect(r.status).toBe(s); return r.data; };

beforeAll(async () => {
  app = await startTestApp({ studio: { fetch: red, resolver, esperaMs: 1 } });
  await seedUser(app.db, { email: 'admin@t.co', role: 'admin' });
  for (const e of ['editor', 'docente', 'revisora']) await seedUser(app.db, { email: `${e}@t.co` });
  [admin, editor, docente, revisora] = await Promise.all(['admin', 'editor', 'docente', 'revisora'].map(async (e) => { const c = app.client(); c.user = await c.login(`${e}@t.co`, 'clave-segura-123'); return c; }));
  const curso = ok(await admin.post('/admin/courses', { title: 'Curso', kind: 'edvanta', category: 'Calidad' }), 201);
  ok(await admin.put('/studio/permisos', { email: 'editor@t.co', roles: ['editor'] }));
  ok(await admin.put('/studio/permisos', { email: 'docente@t.co', roles: ['docente', 'investigador'], cursos: [curso.id] }));
  ok(await admin.put('/studio/permisos', { email: 'revisora@t.co', roles: ['revisor_cientifico'] }));
}, 180000);
afterAll(() => app?.close());
beforeEach(() => { caidas = new Set(); pedidas.length = 0; dormidas.length = 0; });

describe('enlaces externos sin exponer la red interna', () => {
  it('distingue una IP pública de una interna, también disfrazada', () => {
    for (const ip of ['10.0.0.1', '127.0.0.1', '169.254.169.254', '172.16.0.1', '192.168.1.1', '100.64.0.1', '0.0.0.0', '224.0.0.1', '::1', '::', 'fe80::1', 'fd00::1', '::ffff:127.0.0.1', '::ffff:a00:1', '64:ff9b::a00:1', '2002:a00:1::', 'x']) expect(ipPublica(ip), ip).toBe(false);
    for (const ip of ['8.8.8.8', '2606:4700::1111']) expect(ipPublica(ip), ip).toBe(true);
  });
  it('no pide nada cuando la dirección es interna, rara o redirige hacia adentro', async () => {
    let n = 0;
    const f = async (u) => { n += 1; return u.includes('salta') ? new Response(null, { status: 302, headers: { location: 'http://169.254.169.254/latest/meta-data' } }) : new Response('', { status: 200 }); };
    for (const u of ['http://127.0.0.1/', 'http://2130706433/', 'http://[::1]/', 'http://interno.ejemplo.com/', 'file:///etc/passwd', 'ftp://a.co/', 'https://u:p@a.co/', 'https://a.co:8443/', 'no es url']) expect((await comprobarEnlace(u, { fetch: f, resolver })).estado, u).toBe('no_comprobable');
    expect(n).toBe(0);
    expect((await comprobarEnlace('https://salta.co/', { fetch: f, resolver })).detalle).toMatch(/red interna/);
    expect(n).toBe(1);
  });
  it('la conexión real también se niega a la red local', async () => {
    let visitas = 0;
    const s = http.createServer((_q, r) => { visitas += 1; r.end('secreto'); });
    await new Promise((l) => { s.listen(0, '127.0.0.1', l); });
    expect((await comprobarEnlace(`http://localhost:${s.address().port}/`)).estado).toBe('no_comprobable');
    expect((await comprobarEnlace('http://localhost/')).detalle).toMatch(/red interna/);
    expect(visitas).toBe(0); s.close();
  });
  it('clasifica la respuesta', async () => {
    const con = (status) => comprobarEnlace('https://a.co/', { fetch: async () => new Response('', { status }), resolver });
    expect((await con(200)).estado).toBe('bien'); expect((await con(404)).estado).toBe('roto'); expect((await con(410)).estado).toBe('roto');
    expect((await con(403)).estado).toBe('no_comprobable'); expect((await con(500)).estado).toBe('no_comprobable');
    expect((await comprobarEnlace('https://a.co/', { resolver: async () => { throw Object.assign(new Error(), { code: 'ENOTFOUND' }); } })).estado).toBe('roto');
    let n = 0; const vueltas = async () => { n += 1; return new Response(null, { status: 301, headers: { location: '/otra' } }); };
    expect((await comprobarEnlace('https://a.co/', { fetch: vueltas, resolver })).detalle).toMatch(/demasiadas/); expect(n).toBe(6);
  });
  it('reconoce el dominio oficial y no uno que lo imita', () => {
    expect(organismoDe('https://www.who.int/es/x').id).toBe('oms'); expect(organismoDe('https://iris.paho.org/x').id).toBe('ops');
    expect(organismoDe('https://who.int.falso.co/')).toBeNull(); expect(organismoDe('https://notwho.int/')).toBeNull();
  });
});

describe('conectores', () => {
  it('leen cada base con sus datos y salen en Vancouver', () => {
    const r = crossref.deTrabajo(G.crossref_retractado);
    expect(r.retractada).toBe(true); expect(r.titulo).toMatch(/^Ileal/); expect(r.avisos).toContain('Tiene una corrección publicada.');
    const v = vancouver(crossref.deTrabajo(G.crossref));
    expect(v).toMatch(/^Polack FP, Thomas SJ, .*et al\. Safety and Efficacy of the BNT162b2 mRNA Covid-19 Vaccine\. .*2020 Dec 31;383\(27\):2603-15\. doi:10\.1056\/nejmoa2034577$/);
  });
  it('reintenta lo pasajero, no lo definitivo, y nunca envía datos de nadie', async () => {
    let n = 0;
    expect(await pedirJson('X', 'https://x.co', { esperaMs: 1, fetch: async () => { n += 1; return n < 3 ? json('', 429) : json({ a: 1 }); } })).toEqual({ a: 1 }); expect(n).toBe(3);
    n = 0; await expect(pedirJson('X', 'https://x.co', { esperaMs: 1, fetch: async () => { n += 1; return json('', 400); } })).rejects.toMatchObject({ code: 'fuente_no_disponible' }); expect(n).toBe(1);
    n = 0; await expect(pedirJson('X', 'https://x.co', { esperaMs: 1, fetch: async () => { n += 1; throw new Error('red'); } })).rejects.toMatchObject({ status: 503 }); expect(n).toBe(3);
    await expect(pedirJson('X', 'https://x.co', { max: 50, fetch: async () => json({ a: 'x'.repeat(100) }) })).rejects.toThrow(/demasiado grande/);
    ok(await editor.get(`${S}/buscar?fuente=pubmed&q=vacuna`));
    expect(pedidas.length).toBe(2);
    for (const p of pedidas) { expect(p.headers['User-Agent']).toBe('EdvantaStudio/1.0'); expect(p.url + JSON.stringify(p.headers)).not.toMatch(/@|t\.co|mailto/); }
  });
  it('normaliza identificadores y nombres', () => {
    expect(leerDoi('https://doi.org/10.1016/S0140-6736(97)11096-0.')).toBe('10.1016/S0140-6736(97)11096-0'); expect(leerDoi('(doi:10.1/x)')).toBeNull(); expect(leerDoi('ver 10.1002/abc123).')).toBe('10.1002/abc123');
    expect(iniciales('Fernando Pedro')).toBe('FP'); expect(iniciales('Jean-Paul')).toBe('JP'); expect(autorDeCadena('De Pretis F')).toEqual({ apellido: 'De Pretis', iniciales: 'F' });
    expect(autorDeCadena('WHO Study Group').grupo).toBe('WHO Study Group');
    expect(plano('&lt;b&gt;Dosis&lt;/b&gt; p <0,05 y a < b')).toBe('Dosis p <0,05 y a < b');
    expect(parecido('Polack F. Safety and efficacy of the BNT162b2 mRNA Covid-19 vaccine. NEJM 2020', G.crossref.title[0])).toBe(1); expect(parecido('Otra cosa distinta', G.crossref.title[0])).toBe(0);
  });
});

describe('la biblioteca', () => {
  let vacuna;
  it('importa solo desde la base, con enlace, fecha y constancia; no duplica', async () => {
    expect((await revisora.get(`${S}/buscar?fuente=google&q=abc`)).status).toBe(400);
    const { resultados } = ok(await editor.get(`${S}/buscar?fuente=crossref&q=covid`));
    expect(resultados[0]).toMatchObject({ id: '10.1056/nejmoa2034577', enBiblioteca: null });
    vacuna = ok(await editor.post(`${S}/importar`, { fuente: 'crossref', id: resultados[0].id, titulo: 'INVENTADO' }), 201);
    expect(vacuna).toMatchObject({ estado: 'verificada', fuente: 'crossref', url: 'https://doi.org/10.1056/nejmoa2034577', titulo: G.crossref.title[0] });
    expect(vacuna.fechaConsulta).toMatch(/^\d{4}-\d\d-\d\d$/); expect(vacuna.verificacion).toMatchObject({ metodo: 'fuente', resultado: 'coincide' });
    expect(ok(await editor.post(`${S}/importar`, { fuente: 'crossref', id: 'https://doi.org/10.1056/NEJMoa2034577' })).id).toBe(vacuna.id);
    expect(ok(await editor.get(`${S}/buscar?fuente=crossref&q=covid`)).resultados[0].enBiblioteca).toBe(vacuna.id);
    expect((await editor.post(`${S}/importar`, { fuente: 'pubmed', id: '123' })).status).toBe(404);
    expect(ok(await editor.post(`${S}/importar`, { fuente: 'clinicaltrials', id: 'NCT04368728' }), 201)).toMatchObject({ tipo: 'ensayo', estado: 'verificada' });
  });
  it('una retractada entra marcada y con aviso', async () => {
    const r = ok(await editor.post(`${S}/importar`, { fuente: 'pubmed', id: '9500320' }), 201);
    expect(r).toMatchObject({ estado: 'retractada', pmid: '9500320', revista: 'Lancet' });
    expect((await revisora.post(`${S}/${r.id}/declarar`, { nota: 'La revisé y me parece bien.' })).status).toBe(409);
  });
  it('lo escrito a mano queda pendiente hasta que alguien con permiso responda por ello', async () => {
    const r = ok(await editor.post(S, { tipo: 'norma', titulo: 'Resolución 1403 de 2007', anio: 2007, url: 'https://www.invima.gov.co/r1403', estado: 'verificada' }), 201);
    expect(r).toMatchObject({ estado: 'pendiente', jurisdiccion: 'Colombia' }); expect(r.organismoOficial).toMatch(/Invima/);
    expect(ok(await editor.post(`${S}/${r.id}/enlace`)).enlace).toMatchObject({ estado: 'bien', titulo: 'Resolución 1403' });
    expect(ok(await editor.get(`${S}/${r.id}`)).estado).toBe('pendiente');
    expect((await editor.post(`${S}/${r.id}/declarar`, { nota: 'Abierta y comprobada.' })).status).toBe(403);
    expect((await revisora.post(`${S}/${r.id}/declarar`, { nota: 'ok' })).status).toBe(400);
    expect(ok(await revisora.post(`${S}/${r.id}/declarar`, { nota: 'Abierta: es la resolución vigente.' }))).toMatchObject({ estado: 'verificada', verificacion: { metodo: 'persona' } });
    expect(ok(await editor.put(`${S}/${r.id}`, { notas: 'Ver anexo' })).estado).toBe('verificada');
    expect(ok(await editor.put(`${S}/${r.id}`, { anio: 2008 })).estado).toBe('pendiente');
    const interna = ok(await editor.post(S, { tipo: 'web', titulo: 'Interna', url: 'http://interno.ejemplo.com/' }), 201);
    expect(ok(await editor.post(`${S}/${interna.id}/enlace`)).enlace.detalle).toMatch(/red interna/);
    expect((await editor.post(S, { titulo: 'x', url: 'javascript:alert(1)' })).status).toBe(400);
    expect((await editor.post(S, { titulo: 'x', doi: '10.1056/nejmoa2034577' })).data.error).toMatchObject({ code: 'ya_existe', id: vacuna.id });
  });
  it('contrasta: coincide, no coincide, no existe, retractada u otra agencia', async () => {
    const con = async (campos) => { const r = ok(await editor.post(S, campos), 201); return { r, v: ok(await editor.post(`${S}/${r.id}/verificar`)) }; };
    const a = await con({ titulo: 'Un DOI inventado', doi: '10.9999/no-existe' });
    expect(a.v).toMatchObject({ resultado: 'no_encontrada' }); expect(a.v.referencia.estado).toBe('no_encontrada');
    expect((await revisora.post(`${S}/${a.r.id}/declarar`, { nota: 'La doy por buena igual.' })).status).toBe(409);
    const b = await con({ titulo: 'DOI de DataCite', doi: '10.5281/otra-agencia' });
    expect(b.v.resultado).toBe('sin_datos'); expect(b.v.referencia.estado).toBe('pendiente');
    const c = await con({ titulo: 'Levotiroxina y absorción', anio: 2015, pmid: '20137807' });
    expect(c.v.resultado).toBe('no_coincide'); expect(c.v.referencia).toMatchObject({ estado: 'pendiente', titulo: 'Levotiroxina y absorción' });
    const d = ok(await editor.post(S, { titulo: 'Sin identificador', url: 'https://a.co' }), 201);
    expect((await editor.post(`${S}/${d.id}/verificar`)).data.error.code).toBe('sin_identificador');
    // Una caída de la base no dice que la referencia no exista.
    caidas = new Set(['api.crossref.org']);
    expect((await editor.post(`${S}/${vacuna.id}/verificar`)).data.error.code).toBe('fuente_no_disponible');
    expect(ok(await editor.get(`${S}/${vacuna.id}`)).estado).toBe('verificada');
  });
  it('corregida a mano vuelve a pendiente; al contrastar recupera los datos de la base', async () => {
    expect(ok(await editor.put(`${S}/${vacuna.id}`, { volumen: '999' }))).toMatchObject({ estado: 'pendiente', fuente: 'manual' });
    const v = ok(await editor.post(`${S}/${vacuna.id}/verificar`));
    expect(v.resultado).toBe('coincide'); expect(v.referencia).toMatchObject({ estado: 'verificada', volumen: '383' });
    ok(await editor.put(`${S}/${vacuna.id}`, { titulo: 'Un título que no corresponde para nada' }));
    expect(ok(await editor.post(`${S}/${vacuna.id}/verificar`)).resultado).toBe('no_coincide');
    expect(ok(await editor.post(`${S}/${vacuna.id}/verificar`, { aceptar: true })).referencia).toMatchObject({ estado: 'verificada', titulo: G.crossref.title[0] });
  });
  it('filtra, cuenta y pide varias a la vez', async () => {
    const l = ok(await revisora.get(`${S}?estado=verificada&q=${encodeURIComponent('bnt162b2 polack')}`));
    expect(l.items.map((x) => x.id)).toEqual([vacuna.id]); expect(l.cuentas.retractada).toBe(1);
    expect(ok(await revisora.get(`${S}/varias?ids=${vacuna.id},999999,abc`)).referencias.map((x) => x.id)).toEqual([vacuna.id]);
    expect(ok(await revisora.get(`${S}?q=${encodeURIComponent("%'; DROP")}`)).total).toBe(0);
  });
  it('une repetidas sin romper citas, ni en borradores ni al restaurar', async () => {
    const x = ok(await editor.post(S, { tipo: 'guia', titulo: 'Guía de farmacovigilancia para hospitales', url: 'https://www.who.int/g' }), 201);
    const y = ok(await editor.post(S, { tipo: 'guia', titulo: 'Guia de Farmacovigilancia para hospitales.', url: 'https://www.who.int/g2', anio: 2020 }), 201);
    expect(ok(await editor.get(`${S}/repetidas`)).grupos.some((g) => g.map((r) => r.id).sort().join() === [x.id, y.id].sort().join())).toBe(true);
    const art = ok(await editor.post('/studio/contenidos', { tipo: 'articulo', titulo: 'Con repetidas', datos: { bloques: [{ id: 'a', tipo: 'texto', datos: { html: `<p>Uno[@${x.id}][@${y.id}] y dos[@${y.id}]</p>` } }], bibliografia: [y.id, vacuna.id] } }), 201);
    expect((await editor.post(`${S}/${y.id}/archivar`)).data.error.code).toBe('en_uso');
    expect((await editor.post(`${S}/${x.id}/fusionar`, { otras: [y.id] })).status).toBe(403);
    expect((await docente.post(`${S}/${x.id}/fusionar`, { otras: [y.id] })).status).toBe(403);
    expect((await revisora.post(`${S}/${x.id}/fusionar`, { otras: [vacuna.id] })).data.error.code).toBe('deja_la_verificada');
    const f = ok(await revisora.post(`${S}/${x.id}/fusionar`, { otras: [y.id] }));
    expect(f).toMatchObject({ id: x.id, anio: 2020, contenidosActualizados: 1 });
    const c = ok(await editor.get(`/studio/contenidos/${art.id}`));
    expect(c.datos.bloques[0].datos.html).toBe(`<p>Uno[@${x.id}] y dos[@${x.id}]</p>`); expect(c.datos.bibliografia).toEqual([x.id, vacuna.id]);
    expect(c.problemas).toEqual([]); expect(c.revision).toBe(2);
    expect(ok(await editor.get(`${S}/${x.id}`)).uso.contenidos.map((z) => z.id)).toEqual([art.id]);
    // La versión 1 cita la unida: al restaurarla se ve la que quedó.
    ok(await editor.post(`/studio/contenidos/${art.id}/restaurar`, { numero: 1 }));
    expect(ok(await editor.get(`/studio/contenidos/${art.id}`)).problemas.filter((p) => p.ruta === 'referencias')).toEqual([]);
    expect(ok(await editor.get(`${S}/varias?ids=${y.id}`)).referencias[0]).toMatchObject({ id: y.id, vigenteId: x.id, anio: 2020 });
    expect((await editor.post(`${S}/${y.id}/archivar`, { archivar: false })).status).toBe(409);
  });
  it('con cursos asignados no cambia una referencia que usan otros, ni ve sus títulos', async () => {
    expect((await docente.put(`${S}/${vacuna.id}`, { volumen: '1' })).status).toBe(403);
    expect(ok(await docente.get(`${S}/${vacuna.id}`)).uso).toMatchObject({ contenidos: [], otros: 1 });
  });
  it('se archiva solo sin uso y se puede recuperar', async () => {
    const r = ok(await editor.post(S, { tipo: 'web', titulo: 'Suelta', url: 'https://b.co' }), 201);
    ok(await editor.post(`${S}/${r.id}/archivar`)); expect(ok(await editor.get(`${S}?archivadas=1`)).items.map((x) => x.id)).toEqual([r.id]);
    ok(await editor.post(`${S}/${r.id}/archivar`, { archivar: false })); expect(ok(await editor.get(`${S}?q=Suelta`)).total).toBe(1);
  });
  it('cada cambio queda en la auditoría', async () => {
    const { rows } = await app.db.query("SELECT count(*)::int AS n FROM aula_audit_log WHERE action = 'studio.referencia'"); expect(rows[0].n).toBeGreaterThan(15);
  });
});
