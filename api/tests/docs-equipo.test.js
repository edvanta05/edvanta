/**
 * Edvanta Docs: equipo de redacción, invitaciones a docs.edvanta.co,
 * importación masiva de cursos, plantillas y asignación en lote.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';

const tokenDe = (mail) => {
  const m = /https:\/\/docs\.edvanta\.co\/acceso#token=([A-Za-z0-9_%-]+)/.exec(mail.html);
  return m ? decodeURIComponent(m[1]) : null;
};

describe('Edvanta Docs · equipo, importación y plantillas', () => {
  let t;
  let a;
  let admin;

  beforeAll(async () => {
    t = await startTestApp();
    admin = await seedUser(t.db, { email: 'karla@edvanta.co', role: 'admin', firstName: 'Karla' });
    a = t.client();
    await a.login(admin.email, admin.password);
  }, 60000);

  afterAll(async () => { await t?.close(); });

  it('crea una cuenta redactor e invita con el enlace de Edvanta Docs', async () => {
    t.mails.length = 0;
    const r = await a.post('/docs/equipo', { firstName: 'Laura', lastName: 'Pérez', email: 'Laura@Edvanta.co ' });
    expect(r.status).toBe(201);
    expect(r.data).toMatchObject({ nombre: 'Laura Pérez', email: 'laura@edvanta.co', status: 'invited', cursos: 0, revisa: 0, invitacionEnviada: true });
    const role = (await t.db.query('SELECT role FROM aula_users WHERE id = $1', [r.data.id])).rows[0].role;
    expect(role).toBe('redactor');
    expect(t.mails).toHaveLength(1);
    expect(t.mails[0].to).toBe('laura@edvanta.co');
    expect(t.mails[0].subject).toContain('Edvanta Docs');
    expect(t.mails[0].html).toContain('https://docs.edvanta.co/acceso#token=');
    expect(t.mails[0].html).not.toContain('/aula/acceso');

    // Con el enlace crea su contraseña y entra a Docs.
    const token = tokenDe(t.mails[0]);
    const laura = t.client();
    const canje = await laura.post('/auth/link/redeem', { token, password: 'clave-de-laura-123' });
    expect(canje.status).toBe(200);
    expect((await laura.get('/docs/yo')).status).toBe(200);
    expect((await laura.get('/admin/summary')).status).toBe(403);

    // Repetido: no se crea dos veces.
    const otra = await a.post('/docs/equipo', { firstName: 'Laura', email: 'laura@edvanta.co' });
    expect(otra.status).toBe(400);
    expect(otra.data.error.code).toBe('correo_existente');

    // Restablecer contraseña de un redactor: también por Docs.
    t.mails.length = 0;
    const rec = await t.client().post('/auth/recover', { email: 'laura@edvanta.co' });
    expect(rec.status).toBe(200);
    expect(t.mails).toHaveLength(1);
    expect(t.mails[0].subject).toContain('Edvanta Docs');
    expect(t.mails[0].html).toContain('https://docs.edvanta.co/acceso#token=');
  });

  it('una participante del Aula sigue recibiendo el enlace del Aula', async () => {
    await seedUser(t.db, { email: 'participante@prueba.co' });
    t.mails.length = 0;
    await t.client().post('/auth/recover', { email: 'participante@prueba.co' });
    expect(t.mails[0].html).toContain('https://aula.test/aula/acceso#token=');
    // Y su correo no se puede usar para una cuenta del equipo.
    const r = await a.post('/docs/equipo', { firstName: 'P', email: 'participante@prueba.co' });
    expect(r.status).toBe(400);
    expect(r.data.error.message).toContain('participante');
  });

  it('lista, reinvita, suspende y reactiva a una persona del equipo', async () => {
    const lista = await a.get('/docs/equipo');
    expect(lista.status).toBe(200);
    const laura = lista.data.find((p) => p.email === 'laura@edvanta.co');
    expect(laura).toMatchObject({ status: 'active', firstName: 'Laura', lastName: 'Pérez' });
    expect(lista.data.find((p) => p.email === 'participante@prueba.co')).toBeUndefined();
    expect((await a.post(`/docs/equipo/${laura.id}/invitar`, {})).status).toBe(409);

    const nueva = (await a.post('/docs/equipo', { firstName: 'Mario', email: 'mario@edvanta.co' })).data;
    t.mails.length = 0;
    const re = await a.post(`/docs/equipo/${nueva.id}/invitar`, {});
    expect(re.data).toEqual({ sent: true });
    expect(t.mails[0].html).toContain('https://docs.edvanta.co/acceso#token=');

    const suspendida = await a.patch(`/docs/equipo/${laura.id}`, { status: 'suspended', lastName: 'Pérez Gil' });
    expect(suspendida.data).toMatchObject({ status: 'suspended', lastName: 'Pérez Gil', nombre: 'Laura Pérez Gil' });
    expect((await a.get('/docs/equipo?estado=suspended')).data.map((p) => p.id)).toEqual([laura.id]);
    const activa = await a.patch(`/docs/equipo/${laura.id}`, { status: 'active' });
    expect(activa.data.status).toBe('active');
    const adminId = admin.id;
    expect((await a.patch(`/docs/equipo/${adminId}`, { status: 'suspended' })).status).toBe(404);
  });

  it('importa cuentas del equipo: simula, omite y crea con invitación', async () => {
    const filas = [
      { fila: 2, firstName: 'Sofía', lastName: 'Mora', email: 'sofia@edvanta.co' },
      { fila: 3, firstName: 'Sofía', lastName: 'Mora', email: 'SOFIA@edvanta.co' },
      { fila: 4, firstName: '', lastName: 'Sin nombre', email: 'sin@edvanta.co' },
      { fila: 5, firstName: 'Laura', lastName: 'Pérez', email: 'laura@edvanta.co' },
      { fila: 6, firstName: 'Pedro', lastName: 'Ríos', email: 'pedro@edvanta.co' },
    ];
    const sim = await a.post('/docs/equipo/importar', { filas, simular: true });
    expect(sim.status).toBe(200);
    expect(sim.data.filas.map((f) => f.estado)).toEqual(['nuevo', 'omitida', 'omitida', 'existente', 'nuevo']);
    expect(sim.data.creadas).toBe(0);
    expect((await t.db.query("SELECT count(*)::int AS n FROM aula_users WHERE email = 'pedro@edvanta.co'")).rows[0].n).toBe(0);
    t.mails.length = 0;
    const real = await a.post('/docs/equipo/importar', { filas, simular: false });
    expect(real.data).toMatchObject({ creadas: 2, invitaciones: 2 });
    expect(t.mails.every((m) => m.html.includes('https://docs.edvanta.co/acceso#token='))).toBe(true);
    const roles = (await t.db.query("SELECT role FROM aula_users WHERE email IN ('sofia@edvanta.co', 'pedro@edvanta.co')")).rows;
    expect(roles.map((r) => r.role)).toEqual(['redactor', 'redactor']);
  });

  it('plantillas: tres integradas, propias validadas y usadas al crear clases', async () => {
    const lista = await a.get('/docs/plantillas');
    expect(lista.data.filter((p) => p.integrada).map((p) => p.id)).toEqual(['clase-edvanta', 'clase-practica', 'clase-caso']);
    const mala = await a.post('/docs/plantillas', { nombre: 'Mala', bloques: [{ type: 'video', data: {} }] });
    expect(mala.status).toBe(400);
    const propia = await a.post('/docs/plantillas', {
      nombre: 'Clase corta',
      bloques: [
        { type: 'encabezado', data: { text: 'Sobre {{clase}}', level: 2 } },
        { type: 'texto', data: { html: '<p>Parte de {{curso}}. <script>x()</script></p>' } },
      ],
    });
    expect(propia.status).toBe(201);
    expect(propia.data.bloques[1].data.html).toBe('<p>Parte de {{curso}}. </p>');
    const editada = await a.patch(`/docs/plantillas/${propia.data.id}`, { descripcion: 'Dos bloques' });
    expect(editada.data.descripcion).toBe('Dos bloques');
    expect((await a.patch('/docs/plantillas/clase-edvanta', { nombre: 'x' })).status).toBe(400);

    const curso = (await a.post('/docs/cursos', { title: 'Curso <con> plantilla', unidades: [{ title: 'U1', clases: [] }] })).data;
    const clase = await a.post(`/docs/unidades/${curso.unidades[0].id}/clases`, { title: 'Dosis & cálculo', plantillaId: propia.data.id });
    const bloques = (await a.get(`/docs/clases/${clase.data.id}`)).data.bloques;
    expect(bloques[0].data.text).toBe('Sobre Dosis & cálculo');
    expect(bloques[1].data.html).toBe('<p>Parte de Curso &lt;con&gt; plantilla. </p>');
    expect(clase.data.estado).toBe('pendiente');
    expect((await a.del(`/docs/plantillas/${propia.data.id}`)).data).toEqual({ ok: true });
    expect((await a.get('/docs/plantillas')).data.find((p) => p.id === propia.data.id)).toBeUndefined();

    const redactora = await seedUser(t.db, { email: 'red@edvanta.co', role: 'redactor' });
    const r = t.client();
    await r.login(redactora.email, redactora.password);
    expect((await r.get('/docs/plantillas')).status).toBe(200);
    expect((await r.post('/docs/plantillas', { nombre: 'x', bloques: [{ type: 'texto', data: { html: '<p>x</p>' } }] })).status).toBe(403);
  });

  it('importación masiva: revisa errores, crea por partes y no duplica', async () => {
    const sofia = (await t.db.query("SELECT id FROM aula_users WHERE email = 'sofia@edvanta.co'")).rows[0];
    const filas = [
      { fila: 2, curso: 'Diabetes tipo 2', escuela: 'Endocrinología', nivel: 'Básico', unidad: 'Fundamentos', clase: 'Qué es la diabetes', minutos: '20', redactor: 'sofia@edvanta.co', revisor: 'karla@edvanta.co', fecha_limite: '2027-02-28', prioridad: 'alta' },
      { fila: 3, curso: 'diabetes TIPO 2', unidad: 'fundamentos', clase: 'Diagnóstico' },
      { fila: 4, curso: 'Diabetes tipo 2', unidad: 'Tratamiento', clase: 'Metformina', subtitulo: 'Primera línea' },
      { fila: 5, curso: 'Hipotiroidismo', escuela: 'Endocrinología', nivel: 'experto', unidad: 'U1', clase: 'Levotiroxina' },
      { fila: 6, curso: 'Hipertensión', escuela: 'Cardiología', unidad: 'U1', clase: 'Presión arterial', redactor: 'nadie@edvanta.co' },
      { fila: 7, curso: 'Hipertensión', escuela: 'Nefrología', unidad: 'U1', clase: 'Riñón' },
      { fila: 8, curso: 'Asma', unidad: '', clase: 'Inhaladores' },
      { fila: 9, curso: 'Asma', unidad: 'U1', clase: 'Espirometría', fecha_limite: '31/02/2027' },
      { fila: 10, curso: 'Asma 2', unidad: 'U1', clase: 'A' },
      { fila: 11, curso: 'Asma 2', unidad: 'U1', clase: 'a' },
    ];
    const rev = await a.post('/docs/importar/revisar', { filas });
    expect(rev.status).toBe(200);
    const porCurso = Object.fromEntries(rev.data.cursos.map((c) => [c.curso, c]));
    expect(porCurso['Diabetes tipo 2']).toMatchObject({ estado: 'nuevo', unidades: 2, clases: 3, errores: [] });
    expect(porCurso.Hipotiroidismo.errores).toEqual([expect.objectContaining({ fila: 5, campo: 'nivel' })]);
    const campos = porCurso['Hipertensión'].errores.map((e) => [e.fila, e.campo]);
    expect(campos).toEqual(expect.arrayContaining([[6, 'redactor'], [7, 'escuela']]));
    expect(porCurso.Asma.errores.map((e) => e.campo).sort()).toEqual(['fecha_limite', 'unidad']);
    expect(porCurso['Asma 2'].errores[0]).toMatchObject({ fila: 11, campo: 'clase' });
    expect(rev.data.totales).toMatchObject({ cursos: 5, nuevos: 1, conErrores: 4 });

    const imp = await a.post('/docs/importar', { filas, nombreLote: 'Endocrino enero', plantillaId: 'clase-edvanta' });
    expect(imp.status).toBe(200);
    expect(imp.data.lote).toMatchObject({ nombre: 'Endocrino enero' });
    expect(imp.data.creados).toEqual([expect.objectContaining({ curso: 'Diabetes tipo 2', unidades: 2, clases: 3 })]);
    expect(imp.data.errores.length).toBeGreaterThanOrEqual(5);
    const courseId = imp.data.creados[0].courseId;

    const curso = (await a.get(`/docs/cursos/${courseId}`)).data;
    expect(curso.curso).toMatchObject({ title: 'Diabetes tipo 2', category: 'Endocrinología', level: 'basico' });
    expect(curso.produccion).toMatchObject({ prioridad: 1, fechaLimite: '2027-02-28', lote: { id: imp.data.lote.id, nombre: 'Endocrino enero' }, estado: 'en_redaccion' });
    expect(curso.asignaciones.redactores.map((p) => p.id)).toEqual([sofia.id]);
    expect(curso.asignaciones.revisores.map((p) => p.id)).toEqual([admin.id]);
    expect(curso.unidades.map((u) => [u.title, u.clases.map((c) => c.title)])).toEqual([
      ['Fundamentos', ['Qué es la diabetes', 'Diagnóstico']],
      ['Tratamiento', ['Metformina']],
    ]);
    expect(curso.unidades[0].clases[0]).toMatchObject({ durationMinutes: 20, estado: 'pendiente', palabras: 0 });
    expect(curso.unidades[0].clases[0].bloques).toBeGreaterThan(5);

    // La segunda parte del mismo archivo (o un reintento) no duplica.
    const otra = await a.post('/docs/importar', { filas: filas.slice(0, 3), loteId: imp.data.lote.id });
    expect(otra.data.creados).toEqual([]);
    expect(otra.data.existentes).toEqual([{ curso: 'Diabetes tipo 2', courseId }]);

    const lotes = await a.get('/docs/lotes');
    expect(lotes.data[0]).toMatchObject({ id: imp.data.lote.id, nombre: 'Endocrino enero', cursos: 1, clases: 3, creadoPor: { id: admin.id } });
    const porLote = await a.get(`/docs/cursos?lote=${imp.data.lote.id}`);
    expect(porLote.data.items.map((c) => c.id)).toEqual([courseId]);

    // Una clase de plantilla deja de estar pendiente cuando se escribe.
    const sofiaClient = t.client();
    await t.db.query("UPDATE aula_users SET status = 'active', password_hash = (SELECT password_hash FROM aula_users WHERE email = 'karla@edvanta.co') WHERE id = $1", [sofia.id]);
    await sofiaClient.login('sofia@edvanta.co', admin.password);
    const leccion = curso.unidades[0].clases[0].id;
    const leida = (await sofiaClient.get(`/docs/clases/${leccion}`)).data;
    expect(leida.clase.estado).toBe('pendiente');
    const escrita = await sofiaClient.put(`/docs/clases/${leccion}/contenido`, {
      revision: leida.clase.revision,
      documento: null,
      bloques: [...leida.bloques.slice(0, 2), { type: 'texto', data: { html: '<p>La diabetes tipo 2 es una enfermedad crónica.</p>' } }],
    });
    expect(escrita.data).toMatchObject({ sincronizado: true, estado: 'borrador' });
    expect((await sofiaClient.post('/docs/importar', { filas })).status).toBe(403);
  });

  it('asigna cursos en lote de forma equitativa', async () => {
    const ids = [];
    for (let i = 1; i <= 5; i += 1) ids.push((await a.post('/docs/cursos', { title: `Curso en lote ${i}` })).data.curso.id);
    const pedro = (await t.db.query("SELECT id FROM aula_users WHERE email = 'pedro@edvanta.co'")).rows[0].id;
    const mario = (await t.db.query("SELECT id FROM aula_users WHERE email = 'mario@edvanta.co'")).rows[0].id;
    const r = await a.post('/docs/asignaciones/lote', {
      cursoIds: ids, redactorIds: [pedro, mario], reparto: 'equitativo', fechaLimite: '2027-03-01', prioridad: 'baja',
    });
    expect(r.status).toBe(200);
    expect(r.data.asignados).toBe(5);
    const cuenta = Object.fromEntries(r.data.porRedactor.map((p) => [p.id, p.cursos]));
    expect(cuenta[pedro] + cuenta[mario]).toBe(5);
    expect(Math.abs(cuenta[pedro] - cuenta[mario])).toBeLessThanOrEqual(1);
    const lista = (await a.get(`/docs/cursos?redactor=${pedro}`)).data.items;
    expect(lista).toHaveLength(cuenta[pedro]);
    expect(lista[0]).toMatchObject({ prioridad: 3, fechaLimite: '2027-03-01', estado: 'en_redaccion' });
    const todos = await a.post('/docs/asignaciones/lote', { cursoIds: ids.slice(0, 2), redactorIds: [pedro, mario], reparto: 'todos' });
    expect(todos.data.porRedactor.every((p) => p.cursos === 2)).toBe(true);
    const vencidos = await a.get('/docs/cursos?vencidos=1&orden=fecha_limite');
    expect(vencidos.status).toBe(200);
  });
});
