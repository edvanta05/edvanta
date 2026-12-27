import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pdfBytes, seedUser, startTestApp } from './helpers.js';

/** Un curso privado de la empresa o uno abierto de Edvanta. */
async function seedCourse(db, { title, companyId = null, status = 'publicado' }) {
  const { rows: [course] } = await db.query(
    'INSERT INTO aula_courses (kind, company_id, title, status) VALUES ($1, $2, $3, $4) RETURNING id',
    [companyId ? 'empresa' : 'edvanta', companyId, title, status],
  );
  return course;
}

async function seedEnrollment(db, { courseId, userId, pct = 0, estado = 'no_iniciado', dueAt = null, completedAt = null }) {
  const { rows: [e] } = await db.query(
    `INSERT INTO aula_enrollments (course_id, user_id, progress_status, progress_pct, due_at, completed_at, last_access_at)
     VALUES ($1, $2, $3, $4, $5, $6, now()) RETURNING id`,
    [courseId, userId, estado, pct, dueAt, completedAt],
  );
  return e;
}

describe('aula · capacitación empresarial', () => {
  let t;
  let a;
  let empresa;
  let cursoPrivado;

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin', firstName: 'Karla' });
    a = t.client();
    await a.login(admin.email, admin.password);

    const { rows: [c] } = await t.db.query(
      "INSERT INTO aula_companies (name, contact_name, contact_email) VALUES ('Pharmarket AI', 'Dirección médica', 'contacto@pharmarket.co') RETURNING id",
    );
    empresa = c.id;
    const { rows: [otraEmpresa] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Otra droguería') RETURNING id");
    const otra = otraEmpresa.id;

    const lia = await seedUser(t.db, { email: 'lia@pharmarket.co', firstName: 'Lía', role: 'participant' });
    const bruno = await seedUser(t.db, { email: 'bruno@pharmarket.co', firstName: 'Bruno', role: 'participant' });
    const ajena = await seedUser(t.db, { email: 'ana@otra.co', firstName: 'Ana', role: 'participant' });
    await t.db.query('UPDATE aula_users SET company_id = $1, job_title = $2 WHERE id = ANY($3)', [empresa, 'Visitador médico', [lia.id, bruno.id]]);
    await t.db.query('UPDATE aula_users SET company_id = $1 WHERE id = $2', [otra, ajena.id]);

    cursoPrivado = (await seedCourse(t.db, { title: 'Visita médica por producto', companyId: empresa })).id;
    const abierto = (await seedCourse(t.db, { title: 'Farmacovigilancia' })).id;
    const ajeno = (await seedCourse(t.db, { title: 'Curso de la otra', companyId: otra })).id;

    await seedEnrollment(t.db, { courseId: cursoPrivado, userId: lia.id, pct: 100, estado: 'completado', completedAt: new Date() });
    await seedEnrollment(t.db, { courseId: cursoPrivado, userId: bruno.id, pct: 40, estado: 'en_progreso', dueAt: new Date(Date.now() - 86400000) });
    await seedEnrollment(t.db, { courseId: abierto, userId: lia.id, pct: 10, estado: 'en_progreso' });
    await t.db.query("INSERT INTO aula_assignments (course_id, target_type, company_id) VALUES ($1, 'empresa', $2)", [abierto, empresa]);
    // Lo que Lía estudia por su cuenta no es asunto de la empresa.
    const personal = (await seedCourse(t.db, { title: 'Curso de liraglutida para pacientes' })).id;
    await seedEnrollment(t.db, { courseId: personal, userId: lia.id, pct: 100, estado: 'completado' });
    await seedEnrollment(t.db, { courseId: ajeno, userId: ajena.id, pct: 80, estado: 'en_progreso' });
  });
  afterAll(async () => { await t.close(); });

  it('resume cada empresa con su equipo, su avance y sus atrasos', async () => {
    const r = await a.get('/admin/empresarial');
    expect(r.status).toBe(200);
    const ph = r.data.items.find((x) => x.name === 'Pharmarket AI');
    expect(ph).toMatchObject({
      personas: 2, cursos_privados: 1, cursos_publicados: 1, inscripciones: 3, completados: 1, atrasados: 1,
    });
    expect(ph.avance).toBeCloseTo(50, 1);
    expect(ph.contact_email).toBe('contacto@pharmarket.co');
  });

  it('no muestra lo que una persona estudia por su cuenta', async () => {
    const r = await a.get(`/admin/empresarial/${empresa}`);
    expect(r.data.cursos.map((c) => c.title).sort()).toEqual(['Farmacovigilancia', 'Visita médica por producto']);
    expect(r.data.personas.find((x) => x.email === 'lia@pharmarket.co').inscripciones).toBe(2);
    const csv = await a.get(`/admin/empresarial/${empresa}/equipo.csv`);
    expect(String(csv.data)).not.toContain('para pacientes');
  });

  it('filtra por nombre', async () => {
    const r = await a.get('/admin/empresarial?q=pharm');
    expect(r.data.items).toHaveLength(1);
    expect(r.data.items[0].name).toBe('Pharmarket AI');
  });

  it('detalla los cursos y el equipo de una empresa, sin mezclar otras', async () => {
    const r = await a.get(`/admin/empresarial/${empresa}`);
    expect(r.status).toBe(200);
    expect(r.data.empresa).toMatchObject({ name: 'Pharmarket AI', status: 'activa' });
    expect(r.data.cursos.map((c) => c.title)).toEqual(['Visita médica por producto', 'Farmacovigilancia']);
    const privado = r.data.cursos[0];
    expect(privado).toMatchObject({ kind: 'empresa', inscripciones: 2, completados: 1, atrasados: 1 });
    expect(r.data.personas.map((p) => p.email)).toEqual(['bruno@pharmarket.co', 'lia@pharmarket.co']);
    const lia = r.data.personas.find((p) => p.email === 'lia@pharmarket.co');
    expect(lia).toMatchObject({ inscripciones: 2, completados: 1, job_title: 'Visitador médico' });
    expect(r.data.personas.some((p) => p.email === 'ana@otra.co')).toBe(false);
  });

  it('entrega el equipo en CSV con una fila por inscripción', async () => {
    const r = await a.get(`/admin/empresarial/${empresa}/equipo.csv`);
    expect(r.status).toBe(200);
    const texto = typeof r.data === 'string' ? r.data : String(r.data);
    expect(texto).toContain('Nombre;Apellido;Correo');
    expect(texto).toContain('lia@pharmarket.co');
    expect(texto).toContain('Privado');
    expect(texto).not.toContain('ana@otra.co');
  });

  it('responde 404 con una empresa que no existe', async () => {
    const r = await a.get('/admin/empresarial/999999');
    expect(r.status).toBe(404);
  });
});

describe('aula · materiales de campo', () => {
  let t;
  let a;
  let empresa;
  let visitador;
  let p;

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'admin2@edvanta.co', role: 'admin', firstName: 'Karla' });
    a = t.client();
    await a.login(admin.email, admin.password);
    const { rows: [c] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Pharmarket AI') RETURNING id");
    empresa = c.id;
    visitador = await seedUser(t.db, { email: 'lia@pharmarket.co', firstName: 'Lía', role: 'participant' });
    await t.db.query('UPDATE aula_users SET company_id = $1 WHERE id = $2', [empresa, visitador.id]);
    p = t.client();
    await p.login(visitador.email, visitador.password);
  });
  afterAll(async () => { await t.close(); });

  it('crea un material con su clasificación de canal', async () => {
    const r = await a.post(`/admin/empresarial/${empresa}/materiales`, {
      title: 'Una pluma, dos indicaciones',
      product: 'Liraglutida',
      kind: 'lamina',
      audience: 'medico',
      externalUrl: 'https://ejemplo.co/lamina.pdf',
      code: 'PM-CO-000001',
      canales: { mostrar: true, imprimir: true, correo: false, mensajeria: false, redes: false },
      status: 'publicado', sanitaryRecord: 'INVIMA 2026M-0000001',
    });
    expect(r.status).toBe(201);
    expect(r.data).toMatchObject({ title: 'Una pluma, dos indicaciones', status: 'publicado' });
    expect(r.data.canales).toEqual({ mostrar: true, imprimir: true, correo: false, mensajeria: false, redes: false });
  });

  it('no deja abrir mensajería ni redes sin decir quién lo autorizó', async () => {
    const r = await a.post(`/admin/empresarial/${empresa}/materiales`, {
      title: 'Pieza para WhatsApp',
      externalUrl: 'https://ejemplo.co/pieza.pdf',
      canales: { mostrar: true, mensajeria: true },
    });
    expect(r.status).toBe(409);
    expect(r.data.error.message).toMatch(/Decreto 334/);

    const ok = await a.post(`/admin/empresarial/${empresa}/materiales`, {
      title: 'Pieza para WhatsApp',
      externalUrl: 'https://ejemplo.co/pieza.pdf',
      canales: { mostrar: true, mensajeria: true },
      channelNote: 'Pieza de uso interno, sin nombre de marca; autorizada por Dirección Médica el 20-dic-2026.',
    });
    expect(ok.status).toBe(201);
    expect(ok.data.canales.mensajeria).toBe(true);
  });

  it('sin registro sanitario no publica lo que sale del equipo; lo interno sí', async () => {
    const base = { externalUrl: 'https://ejemplo.co/ficha.pdf', status: 'publicado' };
    const crear = (x) => a.post(`/admin/empresarial/${empresa}/materiales`, { ...base, ...x });
    expect((await crear({ title: 'Sin registro' })).data.error.message).toMatch(/INVIMA/);
    expect((await crear({ title: 'Por completar', sanitaryRecord: 'INVIMA [N.º]' })).status).toBe(409);
    expect((await crear({ title: 'Cartilla del equipo', audience: 'interno' })).status).toBe(201);
    const borrador = await crear({ title: 'Ficha', status: 'borrador' });
    expect(borrador.status).toBe(201);
    expect((await a.patch(`/admin/empresarial/materiales/${borrador.data.id}`, { status: 'publicado' })).status).toBe(409);
    expect((await a.patch(`/admin/empresarial/materiales/${borrador.data.id}`, { status: 'publicado', sanitaryRecord: 'INVIMA 2026M-0000002' })).status).toBe(200);
  });

  it('no acepta enlaces que no sean https', async () => {
    const r = await a.post(`/admin/empresarial/${empresa}/materiales`, { title: 'Raro', externalUrl: 'javascript:alert(1)' });
    expect(r.status).toBe(409);
  });

  it('lo vencido deja de verse', async () => {
    const r = await a.post(`/admin/empresarial/${empresa}/materiales`, {
      title: 'Versión vieja', externalUrl: 'https://ejemplo.co/v1.pdf', audience: 'interno', status: 'publicado', validUntil: '2020-01-31',
    });
    expect(r.status).toBe(201);
    expect((await p.get('/me/materiales')).data.items.map((m) => m.title)).not.toContain('Versión vieja');
  });

  it('el archivo se abre en el aula, y se descarga solo si la pieza se puede imprimir o enviar', async () => {
    const up = await a.post('/uploads', { purpose: 'material', filename: 'cartilla.pdf', size: 5000 });
    await a.raw('PUT', `/uploads/${up.data.id}/chunk`, { body: pdfBytes(5000), headers: { 'X-Chunk-Offset': '0', 'Content-Type': 'application/octet-stream' } });
    const listo = await a.post(`/uploads/${up.data.id}/complete`, {});
    const m = await a.post(`/admin/empresarial/${empresa}/materiales`, {
      title: 'Cartilla', fileId: listo.data.id, audience: 'interno', status: 'publicado', canales: { mostrar: true },
    });
    expect(m.status).toBe(201);
    const abrir = (q = '') => p.raw('GET', `/files/${listo.data.id}${q}`);
    expect((await abrir()).status).toBe(200);
    expect((await abrir('?download=1')).status).toBe(403);
    await a.patch(`/admin/empresarial/materiales/${m.data.id}`, { canales: { imprimir: true } });
    expect((await abrir('?download=1')).status).toBe(200);
    await a.patch(`/admin/empresarial/materiales/${m.data.id}`, { status: 'retirado' });
    expect((await abrir()).status).toBe(404);
  });

  it('pide archivo o enlace', async () => {
    const r = await a.post(`/admin/empresarial/${empresa}/materiales`, { title: 'Sin origen' });
    expect(r.status).toBe(409);
  });

  it('el visitador ve solo los materiales publicados de su empresa', async () => {
    await a.post(`/admin/empresarial/${empresa}/materiales`, {
      title: 'Borrador interno', externalUrl: 'https://ejemplo.co/borrador.pdf', status: 'borrador',
    });
    const { rows: [otra] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Otra') RETURNING id");
    await a.post(`/admin/empresarial/${otra.id}/materiales`, {
      title: 'De otra empresa', externalUrl: 'https://ejemplo.co/otra.pdf', status: 'publicado', sanitaryRecord: 'INVIMA 2026M-0000001',
    });

    const r = await p.get('/me/materiales');
    expect(r.status).toBe(200);
    const titulos = r.data.items.map((m) => m.title);
    expect(titulos).toContain('Una pluma, dos indicaciones');
    expect(titulos).not.toContain('Borrador interno');
    expect(titulos).not.toContain('De otra empresa');
  });

  it('el visitador pide material y Edvanta lo responde', async () => {
    const corta = await p.post('/me/materiales/solicitudes', { details: 'corto' });
    expect(corta.status).toBe(400);

    const nueva = await p.post('/me/materiales/solicitudes', {
      product: 'Liraglutida',
      audience: 'medico',
      format: 'impreso',
      quantity: 50,
      details: 'Necesito 50 láminas impresas de los dos esquemas de dosis para la gira de Medellín.',
    });
    expect(nueva.status).toBe(201);
    expect(nueva.data).toMatchObject({ status: 'nueva', quantity: 50 });

    const bandeja = await a.get('/admin/empresarial/solicitudes-material');
    expect(bandeja.data.items[0]).toMatchObject({ userEmail: 'lia@pharmarket.co', product: 'Liraglutida' });

    const atendida = await a.patch(`/admin/empresarial/solicitudes-material/${nueva.data.id}`, {
      status: 'entregada', response: 'Quedaron en la carpeta de visita el 28 de diciembre.',
    });
    expect(atendida.data).toMatchObject({ status: 'entregada' });

    const mias = await p.get('/me/materiales/solicitudes');
    expect(mias.data.items[0]).toMatchObject({ status: 'entregada', response: 'Quedaron en la carpeta de visita el 28 de diciembre.' });
  });

  it('quien no tiene empresa no ve materiales ni puede pedirlos', async () => {
    const suelto = await seedUser(t.db, { email: 'suelto@correo.co', role: 'participant' });
    const s = t.client();
    await s.login(suelto.email, suelto.password);
    expect((await s.get('/me/materiales')).data.items).toEqual([]);
    expect((await s.post('/me/materiales/solicitudes', { details: 'Quiero material de visita para mi ruta.' })).status).toBe(409);
  });
});

describe('aula · el panel de la empresa cliente', () => {
  let t;
  let a;
  let cliente;
  let otraEmpresaId;

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'admin3@edvanta.co', role: 'admin', firstName: 'Karla' });
    a = t.client();
    await a.login(admin.email, admin.password);

    const { rows: [c] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Pharmarket AI') RETURNING id");
    const { rows: [o] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Otra farmacéutica') RETURNING id");
    otraEmpresaId = o.id;

    const jefe = await seedUser(t.db, { email: 'direccion@pharmarket.co', firstName: 'Diana', role: 'participant' });
    await t.db.query("UPDATE aula_users SET role = 'empresa', company_id = $1 WHERE id = $2", [c.id, jefe.id]);
    const lia = await seedUser(t.db, { email: 'lia2@pharmarket.co', firstName: 'Lía', role: 'participant' });
    await t.db.query('UPDATE aula_users SET company_id = $1 WHERE id = $2', [c.id, lia.id]);
    const ajena = await seedUser(t.db, { email: 'ana2@otra.co', firstName: 'Ana', role: 'participant' });
    await t.db.query('UPDATE aula_users SET company_id = $1 WHERE id = $2', [otraEmpresaId, ajena.id]);

    const { rows: [curso] } = await t.db.query(
      "INSERT INTO aula_courses (kind, company_id, title, status) VALUES ('empresa', $1, 'Visita médica por producto', 'publicado') RETURNING id", [c.id],
    );
    await t.db.query(
      `INSERT INTO aula_enrollments (course_id, user_id, progress_status, progress_pct) VALUES ($1, $2, 'en_progreso', 60)`,
      [curso.id, lia.id],
    );
    await a.post(`/admin/empresarial/${c.id}/materiales`, {
      title: 'Lámina de dosis', externalUrl: 'https://ejemplo.co/dosis.pdf', status: 'publicado', sanitaryRecord: 'INVIMA 2026M-0000001',
    });
    await a.post(`/admin/empresarial/${otraEmpresaId}/materiales`, {
      title: 'Material ajeno', externalUrl: 'https://ejemplo.co/ajeno.pdf', status: 'publicado', sanitaryRecord: 'INVIMA 2026M-0000001',
    });

    cliente = t.client();
    await cliente.login(jefe.email, jefe.password);
  });
  afterAll(async () => { await t.close(); });

  it('ve su empresa, su equipo y su avance, y nada de otras', async () => {
    const r = await cliente.get('/empresa');
    expect(r.status).toBe(200);
    expect(r.data.empresa.name).toBe('Pharmarket AI');
    expect(r.data.personas.map((p) => p.email)).toEqual(['lia2@pharmarket.co']);
    expect(r.data.cursos.map((c) => c.title)).toEqual(['Visita médica por producto']);
    expect(r.data.resumen.avance).toBeCloseTo(60, 1);
  });

  it('descarga su equipo y ve su material, sin el de otra empresa', async () => {
    const csv = await cliente.get('/empresa/equipo.csv');
    expect(csv.status).toBe(200);
    expect(String(csv.data)).toContain('lia2@pharmarket.co');

    const mats = await cliente.get('/empresa/materiales');
    expect(mats.data.items.map((m) => m.title)).toEqual(['Lámina de dosis']);
  });

  it('no entra al panel de Edvanta ni a los datos de otra empresa', async () => {
    expect((await cliente.get('/admin/empresarial')).status).toBe(403);
    expect((await cliente.get(`/admin/empresarial/${otraEmpresaId}`)).status).toBe(403);
    expect((await cliente.get('/admin/companies')).status).toBe(403);
  });

  it('responde las solicitudes de su gente, pero no las de otra empresa', async () => {
    const lia = t.client();
    await lia.login('lia2@pharmarket.co', 'clave-segura-123');
    const pedido = await lia.post('/me/materiales/solicitudes', {
      details: 'Necesito 30 láminas impresas para la gira de la costa.', quantity: 30,
    });
    expect(pedido.status).toBe(201);

    const bandeja = await cliente.get('/empresa/solicitudes');
    expect(bandeja.data.items[0]).toMatchObject({ userEmail: 'lia2@pharmarket.co' });

    const respondida = await cliente.patch(`/empresa/solicitudes/${pedido.data.id}`, { status: 'en_proceso', response: 'Lo pedimos a imprenta.' });
    expect(respondida.data).toMatchObject({ status: 'en_proceso' });

    const ajena = await a.get(`/admin/empresarial/solicitudes-material?companyId=${otraEmpresaId}`);
    expect(ajena.data.items).toHaveLength(0);
    expect((await cliente.patch('/empresa/solicitudes/999999', { status: 'entregada' })).status).toBe(404);
  });

  it('un participante no entra al panel de la empresa', async () => {
    const lia = t.client();
    await lia.login('lia2@pharmarket.co', 'clave-segura-123');
    expect((await lia.get('/empresa')).status).toBe(403);
  });

  it('la base no deja una cuenta de empresa sin empresa', async () => {
    const suelta = await seedUser(t.db, { email: 'sin-empresa@correo.co', role: 'participant' });
    await expect(t.db.query("UPDATE aula_users SET role = 'empresa' WHERE id = $1", [suelta.id])).rejects.toThrow();
  });
});
