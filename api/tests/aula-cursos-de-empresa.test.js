/**
 * Cursos de empresa sembrados desde el repositorio y empresas por dominio.
 *
 * El paquete de api/data/cursos-empresa se crea, publica y asigna a su
 * empresa una sola vez. Quien entra con un correo VERIFICADO del dominio de
 * la empresa queda en ella y recibe el curso; los demás reciben el aviso
 * de uso institucional (403 «curso_institucional»).
 */
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { seedUser, startTestApp } from './helpers.js';
import { DIR_PAQUETES, conteoDeMateriales, cursoVigente, materialesDeCampo, sembrarPaquetes, sincronizarArchivosDePaquetes } from '../lib/aula/paquetes-sembrados.js';
import { asignarEmpresaPorDominio, leerDominios } from '../lib/aula/dominios-empresa.js';

let t;
let a;
let curso;
let empresaId;
const identidades = new Map();

const identidad = (token, email, confirmado) => identidades.set(token, {
  id: `sb-${token}`,
  email,
  email_confirmed_at: confirmado ? '2026-12-01T00:00:00Z' : null,
  user_metadata: { full_name: 'Visitadora Prueba' },
  app_metadata: { provider: 'email' },
  identities: [],
});

beforeAll(async () => {
  const fetchReal = globalThis.fetch;
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
    if (String(url).endsWith('/auth/v1/user')) {
      const token = String(init?.headers?.Authorization || '').replace(/^Bearer /, '');
      const u = identidades.get(token);
      return new Response(JSON.stringify(u || {}), { status: u ? 200 : 401, headers: { 'Content-Type': 'application/json' } });
    }
    return fetchReal(url, init);
  });
  t = await startTestApp();
  const admin = await seedUser(t.db, { email: 'admin@prueba.co', role: 'admin' });
  a = t.client();
  await a.login(admin.email, admin.password);
}, 120_000);

afterAll(async () => {
  vi.restoreAllMocks();
  await t?.close();
});

describe('curso de empresa sembrado desde el repositorio', () => {
  it('crea, publica y asigna el curso de LIRATIDA® a Pharmarket, una sola vez', async () => {
    const hechos = await sembrarPaquetes(t.db);
    expect(hechos).toHaveLength(1);
    expect(hechos[0]).toMatchObject({ clave: 'liratida-pharmarket', unidades: 6, clases: 23, quizzes: 6, foros: 6, actividades: 5, archivos: 0, dominios: ['pharmarket.co'], version: 1 });

    const { rows: [c] } = await t.db.query(
      `SELECT c.id, c.kind, c.status, c.current_version_id, co.id AS company_id, co.name, co.email_domains
         FROM aula_courses c JOIN aula_companies co ON co.id = c.company_id WHERE c.id = $1`,
      [hechos[0].courseId],
    );
    expect(c).toMatchObject({ kind: 'empresa', status: 'publicado', name: 'Pharmarket AI S.A.S.', email_domains: ['pharmarket.co'] });
    expect(c.current_version_id).toBeTruthy();
    curso = c;
    empresaId = c.company_id;

    const { rows: asignaciones } = await t.db.query(
      "SELECT target_type, company_id FROM aula_assignments WHERE course_id = $1 AND revoked_at IS NULL", [c.id],
    );
    expect(asignaciones).toEqual([{ target_type: 'empresa', company_id: empresaId }]);

    // Segundo arranque: no duplica nada.
    expect(await sembrarPaquetes(t.db)).toEqual([]);
    const { rows: [{ n }] } = await t.db.query("SELECT count(*)::int AS n FROM aula_courses WHERE company_id = $1", [empresaId]);
    expect(n).toBe(1);
    // Y no lo lista el catálogo abierto.
    const p = await seedUser(t.db, { email: 'catalogo@otra.co' });
    const cli = t.client();
    await cli.login(p.email, p.password);
    const cat = await cli.get('/me/catalog');
    expect(cat.data.map((x) => x.courseId)).not.toContain(c.id);
  });

  it('un paquete que no se puede publicar no deja nada a medias y guarda el error', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'paquetes-'));
    try {
      await writeFile(path.join(dir, 'roto.json'), JSON.stringify({
        formato: 'edvanta-paquete-curso', version: 1, clave: 'roto', empresa: { nombre: 'Otra S.A.S.', dominios: ['gmail.com'] },
        curso: { title: 'Roto', kind: 'empresa' }, unidades: [{ title: 'U', clases: [{ title: 'C', bloques: [{ type: 'texto', data: { html: '<p>x</p>' } }] }] }],
      }));
      expect(await sembrarPaquetes(t.db, { dir })).toEqual([]);
      const { rows: [fila] } = await t.db.query("SELECT course_id, sembrado_at, error FROM aula_paquetes_sembrados WHERE clave = 'roto'");
      expect(fila.course_id).toBeNull();
      expect(fila.sembrado_at).toBeNull();
      expect(fila.error).toMatch(/correo gratuito/);
      const { rows } = await t.db.query("SELECT id FROM aula_courses WHERE title = 'Roto'");
      expect(rows).toEqual([]);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});

describe('acceso por el dominio del correo', () => {
  it('quien entra con un correo @pharmarket.co confirmado recibe el curso', async () => {
    identidad('tk-ana', 'prueba.ana@pharmarket.co', true);
    const cli = t.client();
    const res = await cli.post('/auth/supabase', { accessToken: 'tk-ana' });
    expect(res.status).toBe(200);
    const { rows: [u] } = await t.db.query("SELECT company_id FROM aula_users WHERE email = 'prueba.ana@pharmarket.co'");
    expect(u.company_id).toBe(empresaId);
    const abierto = await cli.get(`/me/courses/${curso.id}`);
    expect(abierto.status).toBe(200);
    const { rows: [v] } = await t.db.query("SELECT email_verified_at FROM aula_users WHERE email = 'prueba.ana@pharmarket.co'");
    expect(v.email_verified_at).toBeTruthy();
    // Abrir el enlace no falla aunque ya esté inscrita.
    const otra = await cli.post(`/me/catalog/${curso.id}/enroll`, {});
    expect(otra.status).toBe(201);
  });

  it('con el correo sin confirmar no entra a la empresa y recibe el aviso institucional', async () => {
    identidad('tk-falso', 'prueba.falso@pharmarket.co', false);
    const cli = t.client();
    expect((await cli.post('/auth/supabase', { accessToken: 'tk-falso' })).status).toBe(200);
    const { rows: [u] } = await t.db.query("SELECT company_id FROM aula_users WHERE email = 'prueba.falso@pharmarket.co'");
    expect(u.company_id).toBeNull();
    expect((await cli.get(`/me/courses/${curso.id}`)).status).toBe(404);
    const res = await cli.post(`/me/catalog/${curso.id}/enroll`, {});
    expect(res.status).toBe(403);
    expect(res.data.error).toMatchObject({
      code: 'curso_institucional', empresa: 'Pharmarket AI S.A.S.', dominios: ['pharmarket.co'],
      cuenta: 'prueba.falso@pharmarket.co', motivo: 'sin_verificar',
    });
  });

  it('quien es de otro dominio recibe el aviso también por la dirección del curso', async () => {
    const p = await seedUser(t.db, { email: 'medico@clinica.co' });
    const cli = t.client();
    await cli.login(p.email, p.password);
    const { rows: [{ slug }] } = await t.db.query(
      "SELECT slug FROM public_slugs WHERE entity = 'aula' AND entity_id = $1 AND is_current", [curso.id],
    );
    expect(slug).toMatch(/^curso-/);
    const res = await cli.post(`/me/catalog/slug/${slug}/enroll`, {});
    expect(res.status).toBe(403);
    expect(res.data.error).toMatchObject({ code: 'curso_institucional', cuenta: 'medico@clinica.co', motivo: 'otro_correo' });
  });

  it('nunca mueve a quien ya es de otra empresa ni a quien no es participante', async () => {
    const { rows: [otra] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Distribuidora X') RETURNING id");
    const p = await seedUser(t.db, { email: 'prueba.luis@pharmarket.co', companyId: otra.id });
    const doc = await seedUser(t.db, { email: 'prueba.docente@pharmarket.co', role: 'docente' });
    expect(await asignarEmpresaPorDominio(t.db, p.id)).toBeNull();
    expect(await asignarEmpresaPorDominio(t.db, doc.id)).toBeNull();
    const libre = await seedUser(t.db, { email: 'prueba.maria@pharmarket.co' });
    // Sin el correo verificado, no.
    expect(await asignarEmpresaPorDominio(t.db, libre.id)).toBeNull();
    await t.db.query('UPDATE aula_users SET email_verified_at = NOW() WHERE id = $1', [libre.id]);
    expect(await asignarEmpresaPorDominio(t.db, libre.id)).toMatchObject({ companyId: empresaId, inscritos: 1 });
  });

  it('con contraseña y el correo verificado también recibe el curso', async () => {
    const p = await seedUser(t.db, { email: 'prueba.carolina@pharmarket.co' });
    await t.db.query('UPDATE aula_users SET email_verified_at = NOW() WHERE id = $1', [p.id]);
    const cli = t.client();
    await cli.login(p.email, p.password);
    expect((await cli.get(`/me/courses/${curso.id}`)).status).toBe(200);

    // Una cuenta con contraseña cuyo correo nadie verificó sigue con el aviso.
    const sin = await seedUser(t.db, { email: 'prueba.sinverificar@pharmarket.co' });
    const otro = t.client();
    await otro.login(sin.email, sin.password);
    const res = await otro.post(`/me/catalog/${curso.id}/enroll`, {});
    expect(res.status).toBe(403);
    expect(res.data.error.code).toBe('curso_institucional');
  });

  it('una sesión abierta antes de abrir el dominio recibe el curso al abrir el enlace', async () => {
    await t.db.query("UPDATE aula_companies SET email_domains = '{}' WHERE id = $1", [empresaId]);
    const p = await seedUser(t.db, { email: 'prueba.jorge@pharmarket.co' });
    await t.db.query('UPDATE aula_users SET email_verified_at = NOW() WHERE id = $1', [p.id]);
    const cli = t.client();
    await cli.login(p.email, p.password);
    expect((await cli.post(`/me/catalog/${curso.id}/enroll`, {})).status).toBe(403);

    await t.db.query("UPDATE aula_companies SET email_domains = '{pharmarket.co}' WHERE id = $1", [empresaId]);
    const res = await cli.post(`/me/catalog/${curso.id}/enroll`, {});
    expect(res.status).toBe(201);
    expect(res.data.courseId).toBe(curso.id);
    expect((await cli.get(`/me/courses/${curso.id}`)).status).toBe(200);
  });

  it('valida los dominios de la empresa en el panel', async () => {
    expect(leerDominios('@Pharmarket.co, pharmarket.co labx.com.co')).toEqual(['pharmarket.co', 'labx.com.co']);
    expect(() => leerDominios(['gmail.com'])).toThrow(/correo gratuito/);
    expect(() => leerDominios('no es dominio')).toThrow(/no parece un dominio/);

    const mal = await a.patch(`/admin/companies/${empresaId}`, { emailDomains: 'hotmail.com' });
    expect(mal.status).toBe(400);
    const bien = await a.patch(`/admin/companies/${empresaId}`, { emailDomains: ['pharmarket.co', 'pharmarket.com.co'] });
    expect(bien.status).toBe(200);
    expect(bien.data.emailDomains).toEqual(['pharmarket.co', 'pharmarket.com.co']);
  });

  it('dice si la cuenta está en otra empresa, y deja entrar a quien administra la empresa', async () => {
    const { rows: [otra] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Pharmarket') RETURNING id");
    const p = await seedUser(t.db, { email: 'prueba.duplicada@pharmarket.co', companyId: otra.id });
    const cli = t.client();
    await cli.login(p.email, p.password);
    const res = await cli.post(`/me/catalog/${curso.id}/enroll`, {});
    expect(res.status).toBe(403);
    expect(res.data.error).toMatchObject({ motivo: 'otra_empresa', otraEmpresa: 'Pharmarket' });

    const jefe = await seedUser(t.db, { email: 'prueba.jefe@pharmarket.co', role: 'empresa', companyId: empresaId });
    const j = t.client();
    await j.login(jefe.email, jefe.password);
    expect((await j.post(`/me/catalog/${curso.id}/enroll`, {})).status).toBe(201);
    expect((await j.get(`/me/courses/${curso.id}`)).status).toBe(200);
  });

  it('al equipo le dice cuál es su institución, qué curso es institucional y que no paga el certificado', async () => {
    const p = await seedUser(t.db, { email: 'prueba.equipo@pharmarket.co' });
    await t.db.query('UPDATE aula_users SET email_verified_at = NOW() WHERE id = $1', [p.id]);
    const cli = t.client();
    await cli.login(p.email, p.password);
    expect((await cli.get('/me/institucion')).data).toEqual({ institucion: { id: empresaId, nombre: 'Pharmarket AI S.A.S.' } });
    const cursos = (await cli.get('/me/courses')).data;
    expect(cursos.find((c) => c.courseId === curso.id)).toMatchObject({ institucional: true, companyName: 'Pharmarket AI S.A.S.' });
    const detalle = (await cli.get(`/me/courses/${curso.id}`)).data;
    expect(detalle.snapshot.course.kind).toBe('empresa');
    const cert = (await cli.get(`/me/courses/${curso.id}/certificate`)).data;
    expect(cert.pago).toMatchObject({ requerido: false, estado: 'institucion' });

    // Quien estudia por su cuenta no tiene institución.
    const solo = await seedUser(t.db, { email: 'prueba.independiente@clinica.co' });
    const s2 = t.client();
    await s2.login(solo.email, solo.password);
    expect((await s2.get('/me/institucion')).data).toEqual({ institucion: null });
  });
});

describe('revisión nueva de un paquete ya sembrado', () => {
  it('se aplica en el mismo curso: las clases conservan su id y su avance, y entran los PDF, el kit y los diálogos', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'en-el-lugar-'));
    try {
      const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
      const revision = (paquete.revision || 1) + 1;
      const { rows: antes } = await t.db.query(
        'SELECT id, title FROM aula_lessons WHERE course_id = $1 AND deleted_at IS NULL ORDER BY id', [curso.id],
      );
      const { rows: [{ current_version_id: versionAntes }] } = await t.db.query('SELECT current_version_id FROM aula_courses WHERE id = $1', [curso.id]);
      // Alguien del equipo ya completó la primera clase obligatoria.
      const p = await seedUser(t.db, { email: 'prueba.avance@pharmarket.co' });
      const { rows: [inscripcion] } = await t.db.query(
        'INSERT INTO aula_enrollments (course_id, user_id, course_version_id) VALUES ($1, $2, $3) RETURNING id',
        [curso.id, p.id, versionAntes],
      );
      const perfil = antes.find((x) => x.title === 'Perfil técnico de LIRATIDA® y reglas de comunicación del producto');
      await t.db.query(
        "INSERT INTO aula_lesson_progress (enrollment_id, lesson_id, status, completed_at) VALUES ($1, $2, 'completado', NOW())",
        [inscripcion.id, perfil.id],
      );
      // El contenido viejo: la clase de la visita en seis pasos, sin diálogo.
      const visita = antes.find((x) => x.title.startsWith('Estructura de la visita médica en seis pasos'));
      await t.db.query(
        "UPDATE aula_lesson_blocks SET data = data - 'dialogos' WHERE lesson_id = $1 AND type = 'experiencia'", [visita.id],
      );
      // Un bloque que se agregó a mano en el panel.
      await t.db.query(
        `INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data) VALUES ($1, 'encabezado', 50, '{"text":"Nota del equipo","level":2}')`,
        [perfil.id],
      );
      // El PDF que se subió con «Importar paquete».
      const { rows: [archivo] } = await t.db.query(
        `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, received_bytes, purpose, status)
         VALUES ('prueba/smpc-0.pdf', 'SmPC_Liratide.pdf', 'application/pdf', 'pdf', 10, 10, 'contenido', 'listo') RETURNING id`,
      );
      const { rows: [bloque] } = await t.db.query(
        `INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data) VALUES ($1, 'pdf', 99, $2) RETURNING id`,
        [perfil.id, JSON.stringify({ fileId: Number(archivo.id), title: 'Ficha técnica', description: '' })],
      );
      await t.db.query('INSERT INTO aula_block_files (block_id, file_id, sort_order) VALUES ($1, $2, 0)', [bloque.id, archivo.id]);
      await writeFile(path.join(dir, 'liratida-pharmarket.json'), JSON.stringify({ ...paquete, revision }));

      const hechos = await sembrarPaquetes(t.db, { dir });
      const { rows: [aplicada] } = await t.db.query('SELECT error, course_id FROM aula_paquetes_sembrados WHERE clave = $1', [`liratida-pharmarket@revision-${revision}`]);
      expect(aplicada.error).toBeNull();
      expect(Number(aplicada.course_id)).toBe(Number(curso.id));
      expect(hechos).toHaveLength(1);
      expect(hechos[0]).toMatchObject({ clave: 'liratida-pharmarket', courseId: Number(curso.id), enElLugar: true, clases: 23 });
      expect(hechos[0].agregados).toBeGreaterThan(0);

      // El mismo curso, las mismas clases, una versión nueva y el avance intacto.
      const { rows: cursos } = await t.db.query('SELECT id, status, current_version_id FROM aula_courses WHERE company_id = $1 AND deleted_at IS NULL', [empresaId]);
      expect(cursos.map((x) => [Number(x.id), x.status])).toEqual([[Number(curso.id), 'publicado']]);
      expect(Number(cursos[0].current_version_id)).not.toBe(Number(versionAntes));
      const { rows: despues } = await t.db.query('SELECT id, title FROM aula_lessons WHERE course_id = $1 AND deleted_at IS NULL ORDER BY id', [curso.id]);
      expect(despues).toEqual(antes);
      const { rows: [ins] } = await t.db.query('SELECT course_version_id FROM aula_enrollments WHERE id = $1', [inscripcion.id]);
      expect(Number(ins.course_version_id)).toBe(Number(cursos[0].current_version_id));
      const { rows: avance } = await t.db.query('SELECT lesson_id, status FROM aula_lesson_progress WHERE enrollment_id = $1', [inscripcion.id]);
      expect(avance.map((x) => [Number(x.lesson_id), x.status])).toEqual([[Number(perfil.id), 'completado']]);

      // Entran el diálogo, el kit con el PDF subido y el PDF en sus clases; lo
      // agregado a mano se conserva, al final.
      const { rows: [exp] } = await t.db.query("SELECT data FROM aula_lesson_blocks WHERE lesson_id = $1 AND type = 'experiencia' AND deleted_at IS NULL", [visita.id]);
      expect(exp.data.dialogos[0].titulo).toBe('La visita completa a la doctora Restrepo, en seis pasos');
      const { rows: kits } = await t.db.query(
        `SELECT b.data FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'archivos' AND b.deleted_at IS NULL`, [curso.id],
      );
      expect(kits).toHaveLength(5);
      expect(kits.every((k) => k.data.items.length === 1 && Number(k.data.items[0].fileId) === Number(archivo.id))).toBe(true);
      const { rows: bloquesPerfil } = await t.db.query(
        'SELECT type, data FROM aula_lesson_blocks WHERE lesson_id = $1 AND deleted_at IS NULL ORDER BY sort_order, id', [perfil.id],
      );
      expect(bloquesPerfil.map((b) => b.type)).toEqual(['destacado', 'experiencia', 'pdf', 'encabezado']);
      expect(Number(bloquesPerfil[2].data.fileId)).toBe(Number(archivo.id));
      const { rows: [{ n: conSmpc }] } = await t.db.query(
        `SELECT count(*)::int AS n FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'pdf' AND (b.data->>'fileId')::bigint = $2 AND b.deleted_at IS NULL`, [curso.id, archivo.id],
      );
      expect(conSmpc).toBe(3);

      // El siguiente arranque no la vuelve a aplicar.
      expect(await sembrarPaquetes(t.db, { dir })).toEqual([]);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('con revisionCursoNuevo se publica como curso nuevo con los PDF ya subidos, reemplaza al anterior, conserva las asignaciones y se aplica una vez', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'revision-'));
    try {
      const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
      const p = await seedUser(t.db, { email: 'prueba.revision@pharmarket.co' });
      await t.db.query('UPDATE aula_users SET company_id = $2 WHERE id = $1', [p.id, empresaId]);
      await t.db.query(
        "INSERT INTO aula_assignments (course_id, target_type, user_id, created_at) VALUES ($1, 'usuario', $2, NOW())",
        [curso.id, p.id],
      );
      // El PDF que se subió con «Importar paquete» para el curso anterior.
      const { rows: [archivo] } = await t.db.query(
        `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, received_bytes, purpose, status)
         VALUES ('prueba/smpc.pdf', 'SmPC_Liratide (1).pdf', 'application/pdf', 'pdf', 10, 10, 'contenido', 'listo') RETURNING id`,
      );
      const { rows: [leccion] } = await t.db.query(
        'SELECT id FROM aula_lessons WHERE course_id = $1 ORDER BY id LIMIT 1', [curso.id],
      );
      const { rows: [bloque] } = await t.db.query(
        `INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data) VALUES ($1, 'pdf', 99, $2) RETURNING id`,
        [leccion.id, JSON.stringify({ fileId: Number(archivo.id), title: 'Ficha técnica', description: '' })],
      );
      await t.db.query('INSERT INTO aula_block_files (block_id, file_id, sort_order) VALUES ($1, $2, 0)', [bloque.id, archivo.id]);
      const revision = (paquete.revision || 1) + 2;
      await writeFile(path.join(dir, 'liratida-pharmarket.json'), JSON.stringify({ ...paquete, revision, revisionCursoNuevo: true }));

      const hechos = await sembrarPaquetes(t.db, { dir });
      const { rows: [aplicada] } = await t.db.query('SELECT error FROM aula_paquetes_sembrados WHERE clave = $1', [`liratida-pharmarket@revision-${revision}`]);
      expect(aplicada?.error ?? null).toBeNull();
      expect(hechos).toHaveLength(1);
      const nuevo = hechos[0];
      expect(nuevo).toMatchObject({ clave: 'liratida-pharmarket', companyId: empresaId, reemplazos: [Number(curso.id)] });
      expect(Number(nuevo.courseId)).not.toBe(Number(curso.id));

      const { rows: estados } = await t.db.query(
        'SELECT id, status FROM aula_courses WHERE company_id = $1 AND deleted_at IS NULL ORDER BY id', [empresaId],
      );
      expect(estados.map((x) => [Number(x.id), x.status])).toEqual([[Number(curso.id), 'archivado'], [Number(nuevo.courseId), 'publicado']]);
      const { rows: destinos } = await t.db.query(
        'SELECT target_type, user_id FROM aula_assignments WHERE course_id = $1 AND revoked_at IS NULL ORDER BY target_type', [nuevo.courseId],
      );
      expect(destinos.map((x) => x.target_type)).toEqual(['empresa', 'usuario']);
      // El curso nuevo lleva ese PDF dentro de sus clases, con descarga.
      const { rows: conPdf } = await t.db.query(
        `SELECT l.title, b.allow_download FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'pdf' AND (b.data->>'fileId')::bigint = $2 AND b.deleted_at IS NULL ORDER BY l.id`,
        [nuevo.courseId, archivo.id],
      );
      expect(conPdf.map((x) => x.title)).toEqual([
        'Perfil técnico de LIRATIDA® y reglas de comunicación del producto',
        'Indicaciones aprobadas, contraindicaciones y poblaciones especiales',
        'Inicio, titulación, seguimiento y criterios de suspensión',
      ]);
      expect(conPdf.every((x) => x.allow_download)).toBe(true);
      // El kit de salida de campo de las clases procedimentales trae los PDF
      // que ya están subidos y omite los que faltan.
      const { rows: kits } = await t.db.query(
        `SELECT l.title, b.data FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'archivos' AND b.deleted_at IS NULL ORDER BY l.id`,
        [nuevo.courseId],
      );
      expect(kits).toHaveLength(5);
      for (const k of kits) {
        expect(k.data.title, k.title).toMatch(/^Kit de salida de campo/);
        expect(k.data.items.map((x) => Number(x.fileId)), k.title).toEqual([Number(archivo.id)]);
      }
      // Los diálogos de visita van dentro de la experiencia de cada clase.
      const { rows: conDialogo } = await t.db.query(
        `SELECT l.title, jsonb_array_length(b.data->'dialogos') AS n FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'experiencia' AND b.data ? 'dialogos' AND b.deleted_at IS NULL ORDER BY l.id`,
        [nuevo.courseId],
      );
      expect(conDialogo).toHaveLength(8);
      expect(conDialogo.reduce((a, x) => a + Number(x.n), 0)).toBe(10);
      const { rows: [fila] } = await t.db.query("SELECT course_id FROM aula_paquetes_sembrados WHERE clave = 'liratida-pharmarket'");
      expect(Number(fila.course_id)).toBe(Number(nuevo.courseId));

      // El siguiente arranque no la vuelve a aplicar.
      expect(await sembrarPaquetes(t.db, { dir })).toEqual([]);
      const { rows: [{ n }] } = await t.db.query('SELECT count(*)::int AS n FROM aula_courses WHERE company_id = $1', [empresaId]);
      expect(n).toBe(2);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
  it('toma de Materiales de campo los PDF que faltan, aunque no estén publicados, y respeta el sello de la pieza publicada', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'materiales-'));
    try {
      const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
      const revision = (paquete.revision || 1) + 3;
      const pieza = async ({ nombre, titulo, imprimir, codigo = null, vence = null, estado = 'publicado' }) => {
        const clave = `material/${titulo.replace(/\W+/g, '-')}.pdf`;
        const contenido = Buffer.from(`%PDF-1.4 ${titulo}`);
        await t.storage.writeFile(clave, contenido);
        const { rows: [f] } = await t.db.query(
          `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, received_bytes, purpose, status)
           VALUES ($1, $2, 'application/pdf', 'pdf', $3, $3, 'material', 'listo') RETURNING id`,
          [clave, nombre, contenido.length],
        );
        await t.db.query(
          `INSERT INTO aula_field_materials (company_id, title, file_id, status, can_print, code, valid_until)
           VALUES ($1, $2, $3, $7, $4, $5, $6)`,
          [empresaId, titulo, f.id, imprimir, codigo, vence, estado],
        );
        return Number(f.id);
      };
      await pieza({ nombre: 'LIRATIDA® · Ficha comercial completa (9 páginas) (1).pdf', titulo: 'Ficha comercial completa', imprimir: true });
      await pieza({ nombre: 'LIRATIDA® · Tríptico.pdf', titulo: 'Tríptico', imprimir: false });
      // En borrador, sin registro ni sello, y con otro nombre de archivo: se
      // encuentra por su código y se descarga como diga el paquete.
      await pieza({ nombre: 'dialogo-final.pdf', titulo: 'Diálogo de visita', imprimir: false, codigo: 'PM-CO-000016', estado: 'borrador' });
      // Vencida: también entra.
      await pieza({ nombre: 'LIRATIDA® · Ficha resumida (4 páginas).pdf', titulo: 'Ficha resumida', imprimir: true, vence: '2026-01-31' });
      await writeFile(path.join(dir, 'liratida-pharmarket.json'), JSON.stringify({ ...paquete, revision }));

      const hechos = await sembrarPaquetes(t.db, { dir, storage: t.storage });
      const { rows: [aplicada] } = await t.db.query('SELECT error FROM aula_paquetes_sembrados WHERE clave = $1', [`liratida-pharmarket@revision-${revision}`]);
      expect(aplicada.error).toBeNull();
      expect(hechos).toHaveLength(1);
      expect(hechos[0].copiadosDeMaterialesDeCampo).toEqual(['ficha-comercial-completa', 'ficha-resumida', 'triptico', 'dialogo-visita']);
      const cursoId = hechos[0].courseId;

      // Cada copia es contenido, con su propio objeto en el almacenamiento.
      const { rows: copias } = await t.db.query(
        `SELECT DISTINCT f.id, f.original_name, f.purpose, f.storage_key FROM aula_files f
           JOIN aula_block_files bf ON bf.file_id = f.id JOIN aula_lesson_blocks b ON b.id = bf.block_id
           JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.deleted_at IS NULL AND f.original_name IN ($2, $3, $4)`,
        [cursoId, 'LIRATIDA® · Ficha comercial completa (9 páginas) (1).pdf', 'LIRATIDA® · Tríptico.pdf', 'dialogo-final.pdf'],
      );
      expect(copias).toHaveLength(3);
      for (const c of copias) {
        expect(c.purpose).toBe('contenido');
        expect(c.storage_key.startsWith('material/')).toBe(false);
        expect(await t.storage.exists(c.storage_key)).toBe(true);
      }
      const id = (n) => Number(copias.find((c) => c.original_name === n).id);

      // El tríptico solo se muestra: en las clases sin descarga y fuera del kit.
      const { rows: pdfs } = await t.db.query(
        `SELECT (b.data->>'fileId')::bigint AS file_id, b.allow_download FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'pdf' AND b.deleted_at IS NULL`, [cursoId],
      );
      const triptico = pdfs.filter((x) => Number(x.file_id) === id('LIRATIDA® · Tríptico.pdf'));
      const ficha = pdfs.filter((x) => Number(x.file_id) === id('LIRATIDA® · Ficha comercial completa (9 páginas) (1).pdf'));
      expect(triptico.length).toBeGreaterThan(0);
      expect(triptico.every((x) => !x.allow_download)).toBe(true);
      expect(ficha.length).toBeGreaterThan(0);
      expect(ficha.every((x) => x.allow_download)).toBe(true);
      const { rows: kits } = await t.db.query(
        `SELECT l.title, b.data FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'archivos' AND b.deleted_at IS NULL ORDER BY l.id`, [cursoId],
      );
      expect(kits).toHaveLength(5);
      const enKits = kits.flatMap((k) => k.data.items.map((x) => Number(x.fileId)));
      expect(enKits).not.toContain(id('LIRATIDA® · Tríptico.pdf'));
      expect(enKits).toContain(id('dialogo-final.pdf'));
      expect(enKits).toContain(id('LIRATIDA® · Ficha comercial completa (9 páginas) (1).pdf'));
      // La ficha resumida vencida también entra.
      const { rows: [{ n: resumida }] } = await t.db.query(
        "SELECT count(*)::int AS n FROM aula_files WHERE original_name = 'LIRATIDA® · Ficha resumida (4 páginas).pdf' AND purpose = 'contenido'",
      );
      expect(resumida).toBe(1);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
  it('cuando una pieza se sube a Materiales de campo, aunque esté en borrador, entra sola a sus clases sin tocar el texto de la clase', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'sincronizar-'));
    try {
      const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
      await writeFile(path.join(dir, 'liratida-pharmarket.json'), JSON.stringify(paquete));
      const { id: cursoId } = await cursoVigente(t.db, 'liratida-pharmarket');
      const contenido = Buffer.from('%PDF-1.4 cartilla');
      await t.storage.writeFile('material/cartilla-frio.pdf', contenido);
      const { rows: [f] } = await t.db.query(
        `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, received_bytes, purpose, status)
         VALUES ('material/cartilla-frio.pdf', 'LIRATIDA® · Cadena de frío y logística · Participantes.pdf', 'application/pdf', 'pdf', $1, $1, 'material', 'listo') RETURNING id`,
        [contenido.length],
      );
      await t.db.query(
        `INSERT INTO aula_field_materials (company_id, title, file_id, status, audience, can_print)
         VALUES ($1, 'Cartilla de cadena de frío', $2, 'borrador', 'interno', FALSE)`,
        [empresaId, f.id],
      );
      // Un cambio hecho en el panel al texto de una clase.
      const { rows: [exp] } = await t.db.query(
        `SELECT b.id, b.data FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'experiencia' AND l.title LIKE 'Cadena de frío%' AND b.deleted_at IS NULL`, [cursoId],
      );
      const editada = { ...exp.data, objetivo: 'Texto editado en el panel.' };
      await t.db.query('UPDATE aula_lesson_blocks SET data = $2 WHERE id = $1', [exp.id, JSON.stringify(editada)]);
      const aprobaciones = async () => (await t.db.query('SELECT count(*)::int AS n FROM aula_republicaciones_aprobadas WHERE course_id = $1', [cursoId])).rows[0].n;
      const antes = await aprobaciones();

      const hechos = await sincronizarArchivosDePaquetes(t.db, { dir, storage: t.storage });
      expect(hechos).toHaveLength(1);
      expect(hechos[0]).toMatchObject({ clave: 'liratida-pharmarket', courseId: Number(cursoId), copiados: ['cartilla-cadena-frio'] });
      expect(hechos[0].agregados).toBeGreaterThan(0);
      expect(hechos[0].version).toBeGreaterThan(0);
      const { rows: conCartilla } = await t.db.query(
        `SELECT DISTINCT l.title FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
           JOIN aula_files x ON x.id = (b.data->>'fileId')::bigint
          WHERE l.course_id = $1 AND b.type = 'pdf' AND b.deleted_at IS NULL AND x.original_name = $2 ORDER BY l.title`,
        [cursoId, 'LIRATIDA® · Cadena de frío y logística · Participantes.pdf'],
      );
      expect(conCartilla.length).toBe(2);
      // El texto editado en el panel se conserva.
      const { rows: [despues] } = await t.db.query('SELECT data FROM aula_lesson_blocks WHERE id = $1', [exp.id]);
      expect(despues.data.objetivo).toBe('Texto editado en el panel.');

      // Sin nada nuevo no hace nada: ni copia ni versión.
      expect(await sincronizarArchivosDePaquetes(t.db, { dir, storage: t.storage })).toEqual([]);
      expect(await aprobaciones()).toBe(antes + 1);
      const { rows: [{ n: copias }] } = await t.db.query(
        "SELECT count(*)::int AS n FROM aula_files WHERE purpose = 'contenido' AND original_name = 'LIRATIDA® · Cadena de frío y logística · Participantes.pdf'",
      );
      expect(copias).toBe(1);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('encuentra las piezas por las palabras de su título aunque el archivo se llame distinto, una pieza por archivo y solo del mismo tipo', async () => {
    const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
    // Otra empresa, para no mezclar con las piezas de las pruebas anteriores.
    const { rows: [otra] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Laboratorio de prueba palabras') RETURNING id");
    const pieza = async (titulo, nombre, extension = 'pdf') => {
      const { rows: [f] } = await t.db.query(
        `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, received_bytes, purpose, status)
         VALUES ($1, $2, 'application/pdf', $3, 10, 10, 'material', 'listo') RETURNING id`,
        [`material/${nombre}`, nombre, extension],
      );
      await t.db.query(
        `INSERT INTO aula_field_materials (company_id, title, file_id, status, audience) VALUES ($1, $2, $3, 'borrador', 'interno')`,
        [otra.id, titulo, f.id],
      );
      return Number(f.id);
    };
    const triptico = await pieza('LIRATIDA - TRIPTICO 2026', 'WhatsApp Document 2026-12-20.pdf');
    const ficha = await pieza('Ficha Comercial LIRATIDA', 'ficha_final_v3.pdf');
    await pieza('Ficha técnica (imagen)', 'ficha-tecnica.png', 'png');
    const farmaco = await pieza('Material interno: Farmacología', 'cartilla1.pdf');
    const halladas = await materialesDeCampo(t.db, paquete, otra.id);
    // La ficha comercial sirve solo a un archivo; la imagen no va a un bloque PDF.
    expect(Object.fromEntries(Object.entries(halladas).map(([k, v]) => [k, v.fileId]))).toEqual({
      'ficha-comercial-v1': ficha, triptico, 'cartilla-farmacologia': farmaco,
    });
    expect(await conteoDeMateriales(t.db, otra.id)).toEqual({
      total: 4, publicados: 0, porTipo: { pdf: 3, png: 1 }, conEnlace: 0, enlacesPorSitio: {}, archivosPorEstado: { listo: 4 },
    });
  });

  it('una pieza que es un enlace (sin archivo en el aula) entra a sus clases como enlace, una sola vez', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'enlace-'));
    try {
      const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
      await writeFile(path.join(dir, 'liratida-pharmarket.json'), JSON.stringify(paquete));
      const { id: cursoId } = await cursoVigente(t.db, 'liratida-pharmarket');
      const url = 'https://drive.google.com/file/d/1AbCdEf/view';
      await t.db.query(
        `INSERT INTO aula_field_materials (company_id, title, external_url, status, audience)
         VALUES ($1, 'Cartilla de capacitación: Medicina interna', $2, 'borrador', 'interno')`,
        [empresaId, url],
      );
      const usan = paquete.unidades.flatMap((u) => u.clases).filter((c) => c.bloques.some((b) => b.archivo === 'cartilla-medicina-interna'
        || (b.type === 'archivos' && b.data.items.some((x) => x.archivo === 'cartilla-medicina-interna'))));
      expect(usan.length).toBeGreaterThan(0);

      const hechos = await sincronizarArchivosDePaquetes(t.db, { dir, storage: t.storage });
      expect(hechos).toHaveLength(1);
      expect(hechos[0].agregados).toBeGreaterThan(0);
      const { rows: enlaces } = await t.db.query(
        `SELECT l.title, b.data FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.type = 'enlace' AND b.deleted_at IS NULL AND b.data->>'url' = $2`, [cursoId, url],
      );
      // Uno por clase que usa la cartilla, con el título del material.
      expect(enlaces.map((e) => e.title).sort()).toEqual(usan.map((c) => c.title).sort());
      expect(enlaces.every((e) => e.data.title.startsWith('Material de campo'))).toBe(true);
      // Una segunda vuelta no repite nada.
      expect(await sincronizarArchivosDePaquetes(t.db, { dir, storage: t.storage })).toEqual([]);
      const c = await conteoDeMateriales(t.db, empresaId);
      expect(c.conEnlace).toBe(1);
      expect(c.enlacesPorSitio).toEqual({ 'drive.google.com': 1 });
      expect(c.archivosPorEstado['sin archivo']).toBe(1);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('usa también el tipo de la pieza (tríptico, ficha…) y dice, sin títulos, qué piezas quedaron sin usar', async () => {
    const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
    const { rows: [otra] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Laboratorio de prueba tipos') RETURNING id");
    const enlace = (titulo, kind, audience = 'medico') => t.db.query(
      `INSERT INTO aula_field_materials (company_id, title, kind, audience, external_url, status)
       VALUES ($1, $2, $3, $4, 'https://drive.google.com/file/d/x/view', 'borrador') RETURNING id`,
      [otra.id, titulo, kind, audience],
    );
    await enlace('Pieza para la visita 2026', 'triptico');
    await enlace('Lámina de inicio', 'lamina');
    const halladas = await materialesDeCampo(t.db, paquete, otra.id);
    expect(Object.keys(halladas)).toEqual(['triptico']);
    expect(halladas.triptico).toMatchObject({ url: 'https://drive.google.com/file/d/x/view', estado: 'borrador' });
    expect(halladas.sinUsar).toEqual([{ tipo: 'lamina', publico: 'medico', estado: 'borrador', comoEnlace: true }]);
    expect(JSON.stringify(halladas)).not.toContain('Lámina');
  });

  it('las piezas que no son ningún archivo del paquete (las láminas) entran a la clase de piezas de visita con su propio título', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'laminas-'));
    try {
      const paquete = JSON.parse(await readFile(path.join(DIR_PAQUETES, 'liratida-pharmarket.json'), 'utf8'));
      expect(paquete.piezasSinClave.clase).toMatch(/^Procedimiento: uso de la ficha comercial/);
      await writeFile(path.join(dir, 'liratida-pharmarket.json'), JSON.stringify(paquete));
      const { id: cursoId } = await cursoVigente(t.db, 'liratida-pharmarket');
      for (const [titulo, url] of [['Lámina de apertura', 'https://drive.google.com/file/d/lam1/view'], ['Lámina de cierre', 'https://drive.google.com/file/d/lam2/view']]) {
        await t.db.query(
          `INSERT INTO aula_field_materials (company_id, title, kind, audience, external_url, status)
           VALUES ($1, $2, 'lamina', 'interno', $3, 'borrador')`, [empresaId, titulo, url],
        );
      }
      const contenido = Buffer.from('%PDF-1.4 lamina');
      await t.storage.writeFile('material/lamina-3.pdf', contenido);
      const { rows: [f] } = await t.db.query(
        `INSERT INTO aula_files (storage_key, original_name, mime_type, extension, size_bytes, received_bytes, purpose, status)
         VALUES ('material/lamina-3.pdf', 'lamina-3.pdf', 'application/pdf', 'pdf', $1, $1, 'material', 'listo') RETURNING id`, [contenido.length],
      );
      await t.db.query(
        `INSERT INTO aula_field_materials (company_id, title, kind, audience, file_id, status, summary)
         VALUES ($1, 'Lámina de dosificación', 'lamina', 'interno', $2, 'borrador', 'Se usa en el paso de presentar.')`, [empresaId, f.id],
      );

      const hechos = await sincronizarArchivosDePaquetes(t.db, { dir, storage: t.storage });
      expect(hechos).toHaveLength(1);
      const { rows: bloques } = await t.db.query(
        `SELECT b.type, b.data FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND l.title = $2 AND b.deleted_at IS NULL AND b.data->>'title' LIKE 'Material de campo · Lámina%'
          ORDER BY b.sort_order`, [cursoId, paquete.piezasSinClave.clase],
      );
      expect(bloques.map((b) => [b.type, b.data.title])).toEqual([
        ['enlace', 'Material de campo · Lámina de apertura'],
        ['enlace', 'Material de campo · Lámina de cierre'],
        ['pdf', 'Material de campo · Lámina de dosificación'],
      ]);
      expect(bloques[2].data.description).toBe('Se usa en el paso de presentar.');
      expect(bloques[0].data.description).toMatch(/^Pieza de visita cargada en Materiales de campo/);
      // Ninguna otra clase las recibe, y una segunda vuelta no repite nada.
      const { rows: [{ n }] } = await t.db.query(
        `SELECT count(*)::int AS n FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
          WHERE l.course_id = $1 AND b.deleted_at IS NULL AND b.data->>'title' LIKE 'Material de campo · Lámina%'`, [cursoId],
      );
      expect(n).toBe(3);
      expect(await sincronizarArchivosDePaquetes(t.db, { dir, storage: t.storage })).toEqual([]);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
