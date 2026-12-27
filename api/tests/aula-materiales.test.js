import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bogotaDayEnd, bogotaYmd } from '../lib/aula/http.js';
import { pdfBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

let t; let a; let norte; let sur; let ana; let beto; let sara;

async function persona(datos) {
  const user = await seedUser(t.db, datos);
  const client = t.client();
  await client.login(user.email, user.password);
  return { id: user.id, client };
}

beforeAll(async () => {
  t = await startTestApp();
  const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
  a = t.client();
  await a.login(admin.email, admin.password);
  norte = (await a.post('/admin/companies', { name: 'Laboratorio Norte' })).data;
  sur = (await a.post('/admin/companies', { name: 'Clínica Sur' })).data;
  ana = await persona({ email: 'ana@norte.co', firstName: 'Ana', companyId: norte.id });
  beto = await persona({ email: 'beto@norte.co', firstName: '=Beto', companyId: norte.id });
  sara = await persona({ email: 'sara@sur.co', firstName: 'Sara', companyId: sur.id });
});
afterAll(async () => { await t.close(); });

describe('aula · archivos, vigencia y avisos de los materiales', () => {
  const base = { product: 'Liraglutida', kind: 'lamina', audience: 'medico', title: 'Esquema de dosis', canales: { mostrar: true } };
  let archivo; let id; let piezas;

  it('publica una pieza con archivo y solo la ve el equipo de esa empresa', async () => {
    piezas = `/admin/empresarial/${norte.id}/materiales`;
    archivo = await uploadFile(a, { purpose: 'material', filename: 'lamina.pdf', bytes: pdfBytes(1500) });
    expect(archivo.done.status).toBe(200);
    expect((await ana.client.post('/uploads/rules', { purpose: 'material' })).status).toBe(400);
    expect((await ana.client.get('/auth/me')).data.user.materiales).toBe(false);

    const r = await a.post(piezas, { ...base, fileId: archivo.id });
    expect(r.status).toBe(201);
    id = r.data.id;
    // En borrador, ni aparece ni se abre su archivo.
    expect((await ana.client.get('/me/materiales')).data.items).toEqual([]);
    expect((await ana.client.get(`/files/${archivo.id}/meta`)).status).toBe(404);

    await a.patch(`/admin/empresarial/materiales/${id}`, { ...base, fileId: archivo.id, status: 'publicado', allowDownload: false });
    const { items: [pieza] } = (await ana.client.get('/me/materiales')).data;
    expect(pieza.canales).toEqual({ mostrar: true, imprimir: false, correo: false, mensajeria: false, redes: false });
    expect((await ana.client.get('/auth/me')).data.user.materiales).toBe(true);
    expect((await ana.client.raw('GET', `/files/${archivo.id}`)).status).toBe(200);
    expect((await ana.client.raw('GET', `/files/${archivo.id}?download=1`)).status).toBe(403);
    expect((await sara.client.get('/me/materiales')).data.items).toEqual([]);
    expect((await sara.client.get(`/files/${archivo.id}/meta`)).status).toBe(404);
  });

  it('una pieza vencida deja de listarse y de abrirse al terminar su último día en Colombia', async () => {
    const hoy = bogotaYmd(new Date());
    const fin = bogotaDayEnd(hoy).getTime();
    const vigente = { ...base, fileId: archivo.id, status: 'publicado', validUntil: hoy };
    expect((await a.patch(`/admin/empresarial/materiales/${id}`, vigente)).status).toBe(200);
    t.clock.current = new Date(fin - 1000);
    expect((await ana.client.get('/me/materiales')).data.items[0].validUntil).toBe(hoy);
    t.clock.current = new Date(fin + 1000);
    expect((await ana.client.get('/me/materiales')).data.items).toEqual([]);
    expect((await ana.client.get(`/files/${archivo.id}/meta`)).status).toBe(404);
    expect((await a.get(piezas)).data.items[0].expired).toBe(true);
    expect((await a.patch(`/admin/empresarial/materiales/${id}`, vigente)).data.error.field).toBe('validUntil');
    // Retirarla sí se puede, y un cambio parcial conserva lo demás.
    const retirada = await a.patch(`/admin/empresarial/materiales/${id}`, { status: 'retirado' });
    expect(retirada.data).toMatchObject({ status: 'retirado', title: base.title, validUntil: hoy, fileId: archivo.id });
    t.clock.current = null;
  });

  it('el CSV no ejecuta fórmulas ni incluye cursos eliminados, y la descarga queda en la bitácora', async () => {
    const curso = async (title, borrado) => (await t.db.query(
      "INSERT INTO aula_courses (kind, title, status, deleted_at) VALUES ('edvanta', $1, 'publicado', $2) RETURNING id", [title, borrado],
    )).rows[0].id;
    for (const id of [await curso('Farmacovigilancia', null), await curso('Eliminado', new Date())]) {
      await t.db.query('INSERT INTO aula_enrollments (course_id, user_id, progress_pct) VALUES ($1, $2, 20)', [id, beto.id]);
    }
    const csv = (await a.get(`/admin/empresarial/${norte.id}/equipo.csv`)).data;
    expect(csv).toContain("'=Beto;");
    expect(csv).toContain('Farmacovigilancia;Edvanta;No iniciado;20 %');
    expect(csv).not.toContain('Eliminado');
    expect((await a.get(`/admin/empresarial?q=norte`)).data.items[0].inscripciones).toBe(1);
    expect((await a.get('/admin/empresarial/abc')).status).toBe(400);
    const { rows } = await t.db.query("SELECT 1 FROM aula_audit_log WHERE action = 'reporte.exportar' AND company_id = $1", [norte.id]);
    expect(rows).toHaveLength(1);
  });

  it('recibe el pedido, lo responde y avisa a quien lo hizo', async () => {
    const pedido = { product: 'Liraglutida', audience: 'medico', format: 'impreso', quantity: 50, neededBy: null, details: '50 láminas para la gira de Medellín.' };
    expect((await ana.client.post('/me/materiales/solicitudes', { ...pedido, details: 'corto' })).data.error.field).toBe('details');
    expect((await ana.client.post('/me/materiales/solicitudes', { ...pedido, neededBy: '2020-01-01' })).data.error.field).toBe('neededBy');
    const r = await ana.client.post('/me/materiales/solicitudes', pedido);
    expect(r.status).toBe(201);
    expect(r.data).toMatchObject({ status: 'nueva', quantity: 50 });
    const suelta = await persona({ email: 'suelta@correo.co' });
    expect((await suelta.client.post('/me/materiales/solicitudes', pedido)).status).toBe(409);
    expect((await beto.client.get('/me/materiales/solicitudes')).data.items).toEqual([]);

    expect((await a.get('/admin/empresarial/solicitudes-material?status=nueva')).data.items[0]).toMatchObject({ companyName: 'Laboratorio Norte', userEmail: 'ana@norte.co' });
    expect((await ana.client.get('/admin/empresarial/solicitudes-material')).status).toBe(403);
    expect((await a.patch(`/admin/empresarial/solicitudes-material/${r.data.id}`, { status: 'rechazada' })).data.error.field).toBe('response');
    await a.patch(`/admin/empresarial/solicitudes-material/${r.data.id}`, { status: 'en_proceso', response: 'Salen el lunes.' });
    expect((await ana.client.get('/me/materiales/solicitudes')).data.items[0]).toMatchObject({ status: 'en_proceso', response: 'Salen el lunes.' });
    expect((await ana.client.get('/avisos')).data.items.map((x) => x.titulo)).toContain('Tu pedido de material de Liraglutida está en proceso');
  });
});
