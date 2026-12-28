/**
 * Edvanta Docs (docs.edvanta.co): permisos, editor de clases, estados,
 * historial, comentarios, presencia y publicación en vivo.
 * Contrato: docs/docs-edvanta/CONTRATO.md.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pdfBytes, pngBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

const texto = (html, id) => ({ ...(id ? { id } : {}), type: 'texto', data: { html }, allowDownload: false });
const doc = (palabra) => ({ type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: palabra }] }] });

describe('Edvanta Docs · el estudio de punta a punta', () => {
  let t;
  let admin;
  let a; // cliente admin
  let ana; // redactora del curso 1
  let beto; // redactor del curso 2
  let rosa; // revisora del curso 1
  let participante;
  let cA;
  let cB;
  let cR;
  let cP;
  let curso1;
  let curso2;
  let unidad1;
  let clase1;
  let clase2;

  beforeAll(async () => {
    t = await startTestApp();
    admin = await seedUser(t.db, { email: 'karla@edvanta.co', role: 'admin', firstName: 'Karla', lastName: 'Admin' });
    ana = await seedUser(t.db, { email: 'ana@edvanta.co', role: 'redactor', firstName: 'Ana', lastName: 'Ruiz' });
    beto = await seedUser(t.db, { email: 'beto@edvanta.co', role: 'redactor', firstName: 'Beto', lastName: 'Gómez' });
    rosa = await seedUser(t.db, { email: 'rosa@edvanta.co', role: 'redactor', firstName: 'Rosa', lastName: 'Díaz' });
    participante = await seedUser(t.db, { email: 'participante@prueba.co' });
    a = t.client();
    await a.login(admin.email, admin.password);
    cA = t.client();
    await cA.login(ana.email, ana.password);
    cB = t.client();
    await cB.login(beto.email, beto.password);
    cR = t.client();
    await cR.login(rosa.email, rosa.password);
    cP = t.client();
    await cP.login(participante.email, participante.password);
  }, 60000);

  afterAll(async () => { await t?.close(); });

  it('solo entran la administración y el equipo de redacción', async () => {
    const sin = await t.client().get('/docs/yo');
    expect(sin.status).toBe(401);
    const p = await cP.get('/docs/yo');
    expect(p.status).toBe(403);
    expect(p.data.error.code).toBe('solo_estudio');
    const yo = await a.get('/docs/yo');
    expect(yo.status).toBe(200);
    expect(yo.data.permisos).toMatchObject({ admin: true, publicar: true, equipo: true, importar: true, plantillas: true });
    expect(yo.data.docsUrl).toBe('https://docs.edvanta.co');
    const yoAna = await cA.get('/docs/yo');
    expect(yoAna.data.permisos).toMatchObject({ admin: false, publicar: false, equipo: false, revisar: false });
  });

  it('la administración ve todos los cursos del Aula, aunque no tengan producción ni asignaciones', async () => {
    const empresa = (await a.post('/admin/companies', { name: 'Clínica Norte' })).data;
    const viejo = (await a.post('/admin/courses', { title: 'Farmacología básica', kind: 'edvanta' })).data;
    const privado = (await a.post('/admin/courses', { title: 'Inducción Clínica Norte', kind: 'empresa', companyId: empresa.id })).data;
    const lista = await a.get('/docs/cursos');
    expect(lista.status).toBe(200);
    const ids = lista.data.items.map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining([viejo.id, privado.id]));
    const fila = lista.data.items.find((c) => c.id === viejo.id);
    expect(fila).toMatchObject({ estado: 'por_asignar', avance: 0, publicado: false, prioridad: 2, redactores: [], lote: null });
    // Sin tildes ni mayúsculas.
    const buscado = await a.get('/docs/cursos?q=FARMACOLOGIA');
    expect(buscado.data.items.map((c) => c.id)).toEqual([viejo.id]);
    // Un redactor sin asignaciones no ve ninguno.
    const nada = await cA.get('/docs/cursos');
    expect(nada.data.items).toEqual([]);
    expect(nada.data.total).toBe(0);
  });

  it('la administración crea un curso con unidades y clases, y lo asigna', async () => {
    const creado = await a.post('/docs/cursos', {
      title: 'Atención farmacéutica',
      category: 'Farmacia',
      level: 'basico',
      unidades: [{ title: 'Unidad 1', clases: [{ title: 'Qué es la atención farmacéutica' }, { title: 'Seguimiento' }] }],
      prioridad: 'alta',
      fechaLimite: '2027-01-31',
    });
    expect(creado.status).toBe(201);
    curso1 = creado.data.curso;
    expect(creado.data.produccion).toMatchObject({ estado: 'por_asignar', prioridad: 1, fechaLimite: '2027-01-31' });
    unidad1 = creado.data.unidades[0];
    [clase1, clase2] = unidad1.clases;
    expect(clase1).toMatchObject({ title: 'Qué es la atención farmacéutica', estado: 'pendiente', revision: 0, bloques: 0 });

    curso2 = (await a.post('/docs/cursos', {
      title: 'Curso de Beto', unidades: [{ title: 'U', clases: [{ title: 'Clase de Beto' }] }],
    })).data;

    const noRedactor = await a.put(`/docs/cursos/${curso1.id}/asignaciones`, { redactores: [participante.id] });
    expect(noRedactor.status).toBe(400);
    const asignado = await a.put(`/docs/cursos/${curso1.id}/asignaciones`, { redactores: [ana.id], revisores: [rosa.id] });
    expect(asignado.status).toBe(200);
    expect(asignado.data.asignaciones.redactores.map((p) => p.id)).toEqual([ana.id]);
    expect(asignado.data.asignaciones.revisores.map((p) => p.id)).toEqual([rosa.id]);
    await a.put(`/docs/cursos/${curso2.curso.id}/asignaciones`, { redactores: [beto.id], revisores: [] });

    const lista = await cA.get('/docs/cursos');
    expect(lista.data.items.map((c) => c.id)).toEqual([curso1.id]);
    expect(lista.data.items[0]).toMatchObject({ estado: 'en_redaccion', redactores: [{ id: ana.id, nombre: 'Ana Ruiz' }] });
    expect((await cR.get('/docs/yo')).data.permisos.revisar).toBe(true);
  });

  it('un redactor no ve ni toca los cursos de otro (404, no 403)', async () => {
    const otroCurso = curso2.curso.id;
    const otraClase = curso2.unidades[0].clases[0].id;
    expect((await cA.get(`/docs/cursos/${otroCurso}`)).status).toBe(404);
    expect((await cA.get(`/docs/clases/${otraClase}`)).status).toBe(404);
    expect((await cA.put(`/docs/clases/${otraClase}/contenido`, { revision: 0, documento: null, bloques: [] })).status).toBe(404);
    expect((await cA.post(`/docs/unidades/${curso2.unidades[0].id}/clases`, { title: 'Intrusa' })).status).toBe(404);
    expect((await cA.get(`/docs/clases/${otraClase}/historial`)).status).toBe(404);
    expect((await cA.get(`/docs/clases/${otraClase}/comentarios`)).status).toBe(404);
    // Ni crear cursos, ni publicar, ni el equipo.
    expect((await cA.post('/docs/cursos', { title: 'Mío' })).status).toBe(403);
    expect((await cA.post(`/docs/cursos/${curso1.id}/publicar`, { resumen: 'Hola mundo' })).status).toBe(403);
    expect((await cA.get('/docs/equipo')).status).toBe(403);
    expect((await cA.put(`/docs/cursos/${curso1.id}/asignaciones`, { redactores: [ana.id] })).status).toBe(403);
    // Edita lo descriptivo, no las reglas ni la producción.
    const desc = await cA.patch(`/docs/cursos/${curso1.id}`, { shortDescription: 'Para regentes y farmacéuticos.' });
    expect(desc.status).toBe(200);
    expect(desc.data.curso.shortDescription).toBe('Para regentes y farmacéuticos.');
    expect((await cA.patch(`/docs/cursos/${curso1.id}`, { passingScore: 10 })).status).toBe(403);
    expect((await cA.patch(`/docs/cursos/${curso1.id}`, { prioridad: 'baja' })).status).toBe(403);
  });

  it('guarda la clase: bloques en una transacción, revisión, 409 y guardado idempotente', async () => {
    const leida = await cA.get(`/docs/clases/${clase1.id}`);
    expect(leida.status).toBe(200);
    expect(leida.data).toMatchObject({
      documento: null, documentoSincronizado: true, bloquesCambiaronFuera: false, bloques: [],
      permisos: { editar: true, enviar: true, aprobar: false, publicar: false, html: true },
    });
    expect(leida.data.clase).toMatchObject({ revision: 0, estado: 'pendiente', courseId: curso1.id, moduleTitle: 'Unidad 1' });
    expect(leida.data.navegacion.siguiente).toEqual({ id: clase2.id, title: 'Seguimiento' });

    const bloques = [
      { type: 'encabezado', data: { text: 'Introducción', level: 2, align: 'center' } },
      texto('<p style="text-align: center">La atención farmacéutica mejora la adherencia.</p>'),
      { type: 'html', data: { html: '<div id="sim">Simulador</div><script>1</script>', title: 'Simulador de dosis', height: null } },
      { type: 'embed', data: { url: 'https://view.genially.com/5f1a2b3c4d5e6f7a8b9c0d1e/interactive-content-mapa', title: 'Mapa', provider: 'otro', embedUrl: 'https://evil.com' } },
    ];
    const g1 = await cA.put(`/docs/clases/${clase1.id}/contenido`, { revision: 0, documento: doc('uno'), bloques });
    expect(g1.status).toBe(200);
    expect(g1.data).toMatchObject({ revision: 1, sincronizado: true, problemas: [], estado: 'borrador' });
    expect(g1.data.bloques).toHaveLength(4);
    expect(g1.data.bloques.every((b) => Number.isInteger(b.id))).toBe(true);
    expect(g1.data.bloques[1].data.html).toBe('<p style="text-align:center">La atención farmacéutica mejora la adherencia.</p>');
    expect(g1.data.bloques[2].data.html).toContain('<script>1</script>');
    expect(g1.data.bloques[3].data).toMatchObject({ provider: 'genially', embedUrl: 'https://view.genial.ly/5f1a2b3c4d5e6f7a8b9c0d1e' });
    expect(g1.data.palabras).toBeGreaterThan(5);

    // Mismo contenido otra vez: no sube la revisión.
    const mismos = g1.data.bloques;
    const igual = await cA.put(`/docs/clases/${clase1.id}/contenido`, { revision: 1, documento: doc('uno'), bloques: mismos });
    expect(igual.data.revision).toBe(1);

    // Reordenar, cambiar uno y quitar otro: mismo id = se actualiza; ausente = se borra.
    const g2 = await cA.put(`/docs/clases/${clase1.id}/contenido`, {
      revision: 1,
      documento: doc('dos'),
      bloques: [mismos[1], { ...mismos[0], data: { text: 'Para empezar', level: 2 } }, mismos[3]],
    });
    expect(g2.data).toMatchObject({ revision: 2, sincronizado: true });
    expect(g2.data.bloques.map((b) => b.id)).toEqual([mismos[1].id, mismos[0].id, mismos[3].id]);
    const vivos = await t.db.query('SELECT id FROM aula_lesson_blocks WHERE lesson_id = $1 AND deleted_at IS NULL ORDER BY sort_order', [clase1.id]);
    expect(vivos.rows.map((r) => r.id)).toEqual([mismos[1].id, mismos[0].id, mismos[3].id]);

    // Otra persona (la revisora) guardó mientras tanto: 409 con quién y cuándo.
    const rosaGuarda = await cR.put(`/docs/clases/${clase1.id}/contenido`, { revision: 2, documento: doc('rosa'), bloques: g2.data.bloques });
    expect(rosaGuarda.data.revision).toBe(3);
    const viejo = await cA.put(`/docs/clases/${clase1.id}/contenido`, { revision: 2, documento: doc('ana'), bloques: g2.data.bloques });
    expect(viejo.status).toBe(409);
    expect(viejo.data.error).toMatchObject({ code: 'revision_desactualizada', revision: 3, actualizadoPor: { id: rosa.id, nombre: 'Rosa Díaz' } });
    expect(viejo.data.error.actualizadoEn).toBeTruthy();
    const forzado = await cA.put(`/docs/clases/${clase1.id}/contenido`, { revision: 2, forzar: true, documento: doc('ana'), bloques: g2.data.bloques });
    expect(forzado.status).toBe(200);
    expect(forzado.data.revision).toBe(4);
  });

  it('con un bloque inválido guarda el borrador y no toca los bloques', async () => {
    const antes = (await cA.get(`/docs/clases/${clase1.id}`)).data;
    const r = await cA.put(`/docs/clases/${clase1.id}/contenido`, {
      revision: antes.clase.revision,
      documento: doc('borrador con problemas'),
      bloques: [
        ...antes.bloques,
        { type: 'imagen', data: { fileId: 999999, alt: 'Foto' } },
        { type: 'embed', data: { url: 'https://evil.com/x', title: 'Mala' } },
        { type: 'html', data: { html: '<p>x</p>' } },
      ],
    });
    expect(r.status).toBe(200);
    expect(r.data.sincronizado).toBe(false);
    expect(r.data.revision).toBe(antes.clase.revision + 1);
    const indices = r.data.problemas.map((p) => p.indice);
    expect(indices).toEqual(expect.arrayContaining([antes.bloques.length + 1, antes.bloques.length + 2]));
    expect(r.data.problemas.find((p) => p.indice === antes.bloques.length + 1).field).toBe('url');
    expect(r.data.problemas.find((p) => p.indice === antes.bloques.length + 2).field).toBe('title');
    expect(r.data.bloques.map((b) => b.id)).toEqual(antes.bloques.map((b) => b.id));
    const despues = (await cA.get(`/docs/clases/${clase1.id}`)).data;
    expect(despues.documentoSincronizado).toBe(false);
    expect(despues.documento).toEqual(doc('borrador con problemas'));
    expect(despues.bloques.map((b) => b.id)).toEqual(antes.bloques.map((b) => b.id));
    // Con problemas no se envía a revisión.
    const envio = await cA.post(`/docs/clases/${clase1.id}/estado`, { estado: 'en_revision' });
    expect(envio.status).toBe(409);
    // Se corrige y vuelve a sincronizar.
    const ok = await cA.put(`/docs/clases/${clase1.id}/contenido`, { revision: r.data.revision, documento: doc('corregido'), bloques: antes.bloques });
    expect(ok.data.sincronizado).toBe(true);
  });

  it('archivos: cada redactor usa los suyos o los de sus cursos', async () => {
    const deBeto = await uploadFile(cB, { purpose: 'contenido', filename: 'beto.png', bytes: pngBytes(300) });
    expect(deBeto.done?.status).toBe(200);
    const deAna = await uploadFile(cA, { purpose: 'contenido', filename: 'ana.png', bytes: pngBytes(300) });
    expect(deAna.done?.status).toBe(200);
    expect((await cA.get(`/files/${deAna.id}/meta`)).status).toBe(200);
    expect((await cA.get(`/files/${deBeto.id}/meta`)).status).toBe(404);

    const antes = (await cA.get(`/docs/clases/${clase2.id}`)).data;
    const ajeno = await cA.put(`/docs/clases/${clase2.id}/contenido`, {
      revision: antes.clase.revision, documento: null,
      bloques: [{ type: 'imagen', data: { fileId: deBeto.id, alt: 'Ajena' } }],
    });
    expect(ajeno.data.sincronizado).toBe(false);
    expect(ajeno.data.problemas[0]).toMatchObject({ indice: 0, field: 'fileId' });
    const propio = await cA.put(`/docs/clases/${clase2.id}/contenido`, {
      revision: ajeno.data.revision, documento: null,
      bloques: [{ type: 'imagen', data: { fileId: deAna.id, alt: 'Mapa de la farmacia', size: 'ancho', align: 'izquierda' } }, texto('<p>Seguimiento del paciente.</p>')],
    });
    expect(propio.data.sincronizado).toBe(true);
    expect(propio.data.bloques[0].data).toMatchObject({ size: 'ancho', align: 'izquierda' });
    const leida = (await cA.get(`/docs/clases/${clase2.id}`)).data;
    expect(leida.archivos[deAna.id]).toMatchObject({ name: 'ana.png', extension: 'png' });
    // La revisora del curso ve el archivo porque lo usa un bloque de su curso.
    expect((await cR.get(`/files/${deAna.id}/meta`)).status).toBe(200);
    expect((await cB.get(`/files/${deAna.id}/meta`)).status).toBe(404);
  });

  it('estados: enviar, aprobar, reabrir al editar, devolver con nota y enviar el curso', async () => {
    const enviada = await cA.post(`/docs/clases/${clase1.id}/estado`, { estado: 'en_revision' });
    expect(enviada.status).toBe(200);
    expect(enviada.data.estado).toBe('en_revision');
    // Ana no aprueba; Rosa (revisora) sí.
    expect((await cA.post(`/docs/clases/${clase1.id}/estado`, { estado: 'aprobada' })).status).toBe(403);
    const cola = await cR.get('/docs/revision');
    expect(cola.data.items.map((i) => i.lessonId)).toEqual([clase1.id]);
    expect(cola.data.items[0].autor).toEqual({ id: ana.id, nombre: 'Ana Ruiz' });
    expect((await cA.get('/docs/revision')).data.items).toEqual([]);
    const aprobada = await cR.post(`/docs/clases/${clase1.id}/estado`, { estado: 'aprobada' });
    expect(aprobada.data.estado).toBe('aprobada');

    // Ana edita la clase aprobada: vuelve a borrador.
    const leida = (await cA.get(`/docs/clases/${clase1.id}`)).data;
    expect(leida.clase.estado).toBe('aprobada');
    const editada = await cA.put(`/docs/clases/${clase1.id}/contenido`, {
      revision: leida.clase.revision, documento: doc('otra'), bloques: [...leida.bloques, texto('<p>Un párrafo más.</p>')],
    });
    expect(editada.data.estado).toBe('borrador');

    await cA.post(`/docs/clases/${clase1.id}/estado`, { estado: 'en_revision' });
    const sinNota = await cR.post(`/docs/clases/${clase1.id}/estado`, { estado: 'cambios' });
    expect(sinNota.status).toBe(400);
    expect(sinNota.data.error.field).toBe('nota');
    const devuelta = await cR.post(`/docs/clases/${clase1.id}/estado`, { estado: 'cambios', nota: 'Falta citar la fuente del dato de adherencia.' });
    expect(devuelta.data).toMatchObject({ estado: 'cambios', curso: { estado: 'cambios' } });
    const comentarios = (await cA.get(`/docs/clases/${clase1.id}/comentarios`)).data;
    expect(comentarios.find((c) => c.tipo === 'revision')).toMatchObject({ texto: 'Falta citar la fuente del dato de adherencia.', autor: { id: rosa.id } });

    // Solo la administración vuelve una clase a borrador.
    expect((await cA.post(`/docs/clases/${clase1.id}/estado`, { estado: 'borrador' })).status).toBe(403);

    // Enviar el curso: las dos clases con contenido pasan a revisión.
    const envio = await cA.post(`/docs/cursos/${curso1.id}/enviar`, { nota: 'Listo para revisar' });
    expect(envio.status).toBe(200);
    expect(envio.data.enviadas).toBe(2);
    const curso = (await cA.get(`/docs/cursos/${curso1.id}`)).data;
    expect(curso.produccion.estado).toBe('en_revision');
    expect(curso.unidades[0].clases.map((c) => c.estado)).toEqual(['en_revision', 'en_revision']);
    expect(curso.permisos).toMatchObject({ editar: true, aprobar: false, publicar: false, asignar: false });
  });

  it('historial, versión con nombre y restaurar', async () => {
    const lista = await cA.get(`/docs/clases/${clase1.id}/historial`);
    expect(lista.status).toBe(200);
    expect(lista.data.length).toBeGreaterThan(1);
    expect(lista.data.some((h) => h.motivo === 'estado')).toBe(true);
    const leida = (await cA.get(`/docs/clases/${clase1.id}`)).data;
    const nombrada = await cA.put(`/docs/clases/${clase1.id}/contenido`, {
      revision: leida.clase.revision, documento: doc('v'), bloques: leida.bloques, guardarVersion: true, etiqueta: 'Antes de la revisión',
    });
    expect(nombrada.status).toBe(200);
    const conNombre = (await cA.get(`/docs/clases/${clase1.id}/historial`)).data.find((h) => h.etiqueta === 'Antes de la revisión');
    expect(conNombre).toMatchObject({ motivo: 'manual', autor: { id: ana.id, nombre: 'Ana Ruiz' } });
    const version = await cA.get(`/docs/historial/${conNombre.id}`);
    expect(version.status).toBe(200);
    expect(version.data.bloques.map((b) => b.id)).toEqual(leida.bloques.map((b) => b.id));
    expect((await cB.get(`/docs/historial/${conNombre.id}`)).status).toBe(404);

    const restaurar = await cA.put(`/docs/clases/${clase1.id}/contenido`, {
      revision: nombrada.data.revision, documento: null, bloques: version.data.bloques, restaurado: conNombre.id,
    });
    expect(restaurar.status).toBe(200);
    const motivos = (await cA.get(`/docs/clases/${clase1.id}/historial`)).data.map((h) => h.motivo);
    expect(motivos).toEqual(expect.arrayContaining(['antes_de_restaurar', 'restauracion']));
  });

  it('presencia y comentarios', async () => {
    const latido = await cA.post(`/docs/clases/${clase2.id}/presencia`, { editando: true });
    expect(latido.status).toBe(200);
    expect(latido.data.presentes).toEqual([]);
    const otro = await a.post(`/docs/clases/${clase2.id}/presencia`, { editando: false });
    expect(otro.data.presentes).toEqual([expect.objectContaining({ id: ana.id, nombre: 'Ana Ruiz', editando: true })]);
    const curso = (await a.get(`/docs/cursos/${curso1.id}`)).data;
    expect(curso.unidades[0].clases[1].editando).toEqual([{ id: ana.id, nombre: 'Ana Ruiz' }]);
    expect((await cA.del(`/docs/clases/${clase2.id}/presencia`)).data).toEqual({ ok: true });
    expect((await a.post(`/docs/clases/${clase2.id}/presencia`, {})).data.presentes).toEqual([]);

    const k = await cR.post(`/docs/clases/${clase2.id}/comentarios`, { texto: '¿Esta cifra es de 2024?', cita: 'Seguimiento', ancla: { desde: 3, hasta: 10 } });
    expect(k.status).toBe(201);
    expect(k.data).toMatchObject({ tipo: 'comentario', resuelto: false, autor: { id: rosa.id }, cita: 'Seguimiento' });
    const resp = await cA.post(`/docs/clases/${clase2.id}/comentarios`, { texto: 'Sí, del informe anual.', padreId: k.data.id });
    expect(resp.data.padreId).toBe(k.data.id);
    expect((await cA.patch(`/docs/comentarios/${k.data.id}`, { texto: 'Cambiado' })).status).toBe(403);
    const resuelto = await cA.patch(`/docs/comentarios/${k.data.id}`, { resuelto: true });
    expect(resuelto.data).toMatchObject({ resuelto: true, resueltoPor: { id: ana.id } });
    expect((await cB.patch(`/docs/comentarios/${k.data.id}`, { resuelto: false })).status).toBe(404);
    expect((await cA.del(`/docs/comentarios/${k.data.id}`)).status).toBe(403);
    expect((await cR.del(`/docs/comentarios/${k.data.id}`)).data).toEqual({ ok: true });
    const quedan = (await cA.get(`/docs/clases/${clase2.id}/comentarios`)).data;
    expect(quedan.find((c) => c.id === k.data.id || c.id === resp.data.id)).toBeUndefined();
  });

  it('estructura: unidades y clases; lo publicado solo lo borra la administración', async () => {
    const u = await cA.post(`/docs/cursos/${curso1.id}/unidades`, { title: 'Unidad 2' });
    expect(u.status).toBe(201);
    const c = await cA.post(`/docs/unidades/${u.data.id}/clases`, { title: 'Clase nueva', plantillaId: 'clase-edvanta' });
    expect(c.status).toBe(201);
    expect(c.data).toMatchObject({ title: 'Clase nueva', estado: 'pendiente', palabras: 0 });
    expect(c.data.bloques).toBeGreaterThan(5);
    const conPlantilla = (await cA.get(`/docs/clases/${c.data.id}`)).data;
    expect(conPlantilla.bloques[0].data.html).toContain('«Clase nueva»');
    expect(conPlantilla.bloques[0].data.html).toContain('«Atención farmacéutica»');
    const renombrada = await cA.patch(`/docs/clases/${c.data.id}`, { title: 'Clase renombrada', durationMinutes: 25 });
    expect(renombrada.data).toMatchObject({ title: 'Clase renombrada', durationMinutes: 25 });
    const dup = await cA.post(`/docs/clases/${c.data.id}/duplicar`, {});
    expect(dup.status).toBe(201);
    expect((await cA.post(`/docs/clases/${dup.data.id}/mover`, { moduleId: unidad1.id, position: 0 })).data).toEqual({ ok: true });
    expect((await cA.post(`/docs/clases/${dup.data.id}/mover`, { moduleId: curso2.unidades[0].id, position: 0 })).status).toBe(404);
    const orden = (await cA.get(`/docs/cursos/${curso1.id}`)).data.unidades.map((x) => x.id);
    expect((await cA.put(`/docs/cursos/${curso1.id}/unidades/orden`, { ids: [...orden].reverse() })).data).toEqual({ ok: true });
    expect((await cA.del(`/docs/clases/${dup.data.id}`)).data).toEqual({ ok: true });
    expect((await cA.del(`/docs/unidades/${u.data.id}`)).data).toEqual({ ok: true });
  });

  it('Karla abre una clase de un curso ya publicado, la edita, publica en vivo y la versión nueva trae el cambio', async () => {
    // Un curso publicado desde el Aula clásica, con un bloque que Docs no edita (experiencia).
    const curso = (await a.post('/admin/courses', { title: 'Curso publicado de Karla', kind: 'edvanta' })).data;
    const m = (await a.post(`/admin/courses/${curso.id}/modules`, { title: 'Módulo 1' })).data;
    const l = (await a.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase en vivo' })).data;
    await a.post(`/admin/lessons/${l.id}/blocks`, { type: 'texto', data: { html: '<p>Texto original.</p>' } });
    const experiencia = { gancho: { titulo: 'Un caso real' }, pasos: [{ texto: 'Paso 1' }] };
    await t.db.query(
      "INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data) VALUES ($1, 'experiencia', 5, $2)",
      [l.id, JSON.stringify(experiencia)],
    );
    const v1 = await a.post(`/admin/courses/${curso.id}/publish`, { changeSummary: '' });
    expect(v1.status).toBe(201);

    // Aparece en Docs sin fila de producción.
    const lista = (await a.get('/docs/cursos?orden=actualizado')).data.items;
    expect(lista.find((c) => c.id === curso.id)).toMatchObject({ estado: 'publicado', publicado: true, avance: 100, cambiosSinPublicar: false });

    const leida = await a.get(`/docs/clases/${l.id}`);
    expect(leida.status).toBe(200);
    expect(leida.data.clase).toMatchObject({ revision: 0, estado: 'borrador' });
    expect(leida.data.bloques.map((b) => b.type)).toEqual(['texto', 'experiencia']);
    expect(leida.data.bloques[1].data).toEqual(experiencia);

    const [original, exp] = leida.data.bloques;
    const guardada = await a.put(`/docs/clases/${l.id}/contenido`, {
      revision: 0,
      documento: null,
      bloques: [{ ...original, data: { html: '<p>Texto <strong>corregido</strong> por Karla.</p>' } }, exp, texto('<p>Párrafo nuevo.</p>')],
    });
    expect(guardada.status).toBe(200);
    expect(guardada.data.sincronizado).toBe(true);
    expect(guardada.data.bloques[1]).toMatchObject({ id: exp.id, type: 'experiencia', data: experiencia });

    const enLista = (await a.get('/docs/cursos')).data.items.find((c) => c.id === curso.id);
    expect(enLista.cambiosSinPublicar).toBe(true);
    const detalle = (await a.get(`/docs/cursos/${curso.id}`)).data;
    expect(detalle.curso).toMatchObject({ publicado: true, cambiosSinPublicar: true, versionPublicada: { number: 1 } });
    expect(detalle.curso.urlAula).toMatch(/^https:\/\/aula\.test\/aula\//);

    const revisar = await a.get(`/docs/cursos/${curso.id}/publicar`);
    expect(revisar.data.canPublish).toBe(true);
    const sinResumen = await a.post(`/docs/cursos/${curso.id}/publicar`, {});
    expect(sinResumen.status).toBe(400);
    expect(sinResumen.data.error.field).toBe('resumen');
    const v2 = await a.post(`/docs/cursos/${curso.id}/publicar`, { resumen: 'Corrección del texto de la clase en vivo.' });
    expect(v2.status).toBe(201);
    expect(v2.data.version.number).toBe(2);
    expect(v2.data.urlAula).toMatch(/^https:\/\/aula\.test\/aula\//);

    const snap = (await t.db.query('SELECT snapshot FROM aula_course_versions WHERE id = $1', [v2.data.version.id])).rows[0].snapshot;
    const bloques = snap.modules[0].lessons[0].blocks;
    expect(bloques.map((b) => b.type)).toEqual(['texto', 'experiencia', 'texto']);
    expect(bloques[0].data.html).toBe('<p>Texto <strong>corregido</strong> por Karla.</p>');
    expect(bloques[1].data).toEqual(experiencia);
    const despues = (await a.get(`/docs/cursos/${curso.id}`)).data;
    expect(despues.curso).toMatchObject({ cambiosSinPublicar: false, versionPublicada: { number: 2 } });

    // Un redactor asignado a un curso publicado no borra lo que ya ven los participantes.
    await a.put(`/docs/cursos/${curso.id}/asignaciones`, { redactores: [ana.id] });
    const borrar = await cA.del(`/docs/clases/${l.id}`);
    expect(borrar.status).toBe(403);
    expect((await cA.del(`/docs/unidades/${m.id}`)).status).toBe(403);
  });

  it('subir una clase desde Word: crear la clase y guardar con revision 0 y documento null', async () => {
    const curso = (await a.post('/admin/courses', { title: 'Curso con Word', kind: 'edvanta' })).data;
    const m = (await a.post(`/admin/courses/${curso.id}/modules`, { title: 'Módulo Word' })).data;
    const foto = await uploadFile(a, { purpose: 'contenido', filename: 'figura-1.png', bytes: pngBytes(400) });
    const pdf = await uploadFile(a, { purpose: 'contenido', filename: 'guia.pdf', bytes: pdfBytes() });
    const clase = await a.post(`/docs/unidades/${m.id}/clases`, { title: 'Clase desde Word' });
    expect(clase.status).toBe(201);
    const guardada = await a.put(`/docs/clases/${clase.data.id}/contenido`, {
      revision: 0,
      documento: null,
      bloques: [
        { type: 'encabezado', data: { text: 'Clase desde Word', level: 2 } },
        texto('<p>Párrafo del Word.</p><table><tbody><tr><th>Dosis</th><td>500 mg</td></tr></tbody></table>'),
        { type: 'imagen', data: { fileId: foto.id, alt: 'Figura 1', caption: 'Figura del documento' } },
        { type: 'pdf', data: { fileId: pdf.id, title: 'Guía' }, allowDownload: true },
      ],
    });
    expect(guardada.status).toBe(200);
    expect(guardada.data).toMatchObject({ revision: 1, sincronizado: true, problemas: [], estado: 'borrador' });
    const enlaces = await t.db.query(
      'SELECT bf.file_id FROM aula_block_files bf JOIN aula_lesson_blocks b ON b.id = bf.block_id WHERE b.lesson_id = $1 ORDER BY bf.file_id',
      [clase.data.id],
    );
    expect(enlaces.rows.map((r) => r.file_id)).toEqual([foto.id, pdf.id].sort((x, y) => x - y));

    // Una clase hecha en el Aula clásica (sin fila en Docs) también acepta revision 0.
    const l = (await a.post(`/admin/modules/${m.id}/lessons`, { title: 'Clase clásica' })).data;
    const primera = await a.put(`/docs/clases/${l.id}/contenido`, { revision: 0, documento: null, bloques: [texto('<p>Hola.</p>')] });
    expect(primera.data).toMatchObject({ revision: 1, sincronizado: true });

    // Editar otro bloque no toca los archivos de los bloques que quedan igual.
    const leida = (await a.get(`/docs/clases/${clase.data.id}`)).data;
    const otra = await a.put(`/docs/clases/${clase.data.id}/contenido`, {
      revision: leida.clase.revision, documento: null,
      bloques: leida.bloques.map((b, i) => (i === 1 ? { ...b, data: { html: '<p>Párrafo corregido.</p>' } } : b)),
    });
    expect(otra.data.sincronizado).toBe(true);
    const despues = await t.db.query(
      'SELECT bf.file_id FROM aula_block_files bf JOIN aula_lesson_blocks b ON b.id = bf.block_id WHERE b.lesson_id = $1 ORDER BY bf.file_id',
      [clase.data.id],
    );
    expect(despues.rows).toEqual(enlaces.rows);
    expect(otra.data.bloques[3]).toMatchObject({ type: 'pdf', allowDownload: true });
  });

  it('tablero y búsqueda respetan lo que cada quien puede ver', async () => {
    const tab = await a.get('/docs/tablero');
    expect(tab.status).toBe(200);
    expect(tab.data.cursos.total).toBeGreaterThanOrEqual(4);
    expect(tab.data.clases.total).toBeGreaterThan(0);
    expect(tab.data.palabras.total).toBeGreaterThan(0);
    expect(Array.isArray(tab.data.equipo)).toBe(true);
    expect(tab.data.equipo.find((p) => p.id === ana.id).palabrasSemana).toBeGreaterThan(0);
    expect(tab.data.actividad.length).toBeGreaterThan(0);

    const deAna = (await cA.get('/docs/tablero')).data;
    expect(deAna.equipo).toBeUndefined();
    expect(deAna.continuar.length).toBeGreaterThan(0);
    expect(deAna.continuar.every((c) => [curso1.id].includes(c.courseId) || c.courseTitle === 'Curso publicado de Karla')).toBe(true);

    const hallado = await cA.get('/docs/buscar?q=adherencia');
    expect(hallado.status).toBe(200);
    expect(hallado.data[0]).toMatchObject({ lessonId: clase1.id, courseId: curso1.id });
    expect(hallado.data[0].fragmento.toLowerCase()).toContain('adherencia');
    expect((await cA.get('/docs/buscar?q=ATENCION FARMACEUTICA')).data.length).toBeGreaterThan(0);
    expect((await cB.get('/docs/buscar?q=adherencia')).data).toEqual([]);
  });
});
