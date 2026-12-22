/**
 * Rediseño de los correos (dic-2026): los datos salen de la base, lo que
 * falta no se inventa, las imágenes sirven en Outlook y los dos envíos
 * nuevos están apagados mientras nadie los encienda.
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createTestDb, seedUser } from './helpers.js';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { publicarAprobados } from '../lib/aula/publicaciones.js';
import { enrollUsers } from '../lib/aula/enrollments.js';
import { recomputeEnrollment } from '../lib/aula/progress.js';
import { correrEmbudoProgramado } from '../lib/aula/embudo-programado.js';
import { KIT_CON_ENTREGA, PLANTILLAS, armarCorreo, enviarCorreoEmbudo, temaDelCurso } from '../lib/aula/correos-embudo.js';
import { datosDelCurso, duracion } from '../lib/aula/correo-datos.js';
import { CLASES_DESTACADAS, contenidoDeClase, correrClaseSemanal, modoClaseSemanal } from '../lib/aula/correo-clases.js';
import { audienciaDeInstituciones, correoDeInstituciones, correrCampanaInstituciones } from '../lib/aula/campana-instituciones.js';
import { PORTADAS_DE_CORREO, portadaDeCorreo } from '../lib/aula/correo-portadas.js';
import { enlaceDeBaja, registrarBaja } from '../lib/aula/bajas.js';
import { CATALOG } from '../lib/catalog.js';
import { getDownload } from '../routes/create-preference.js';

const PUBLICO = fileURLToPath(new URL('../../public', import.meta.url));
const SITIO = 'https://edvanta.co';
const DIA = 24 * 60 * 60 * 1000;
// 10 a. m. en Bogotá.
const AHORA = new Date('2026-12-22T15:00:00Z');
const HTA = 'Curso de Farmacoterapia de la Hipertensión Arterial';
const imagenes = (html) => [...html.matchAll(/<img[^>]*>/g)].map((m) => m[0]);
const texto = (html) => html.replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');

describe('plantillas', () => {
  const clase = { id: 1, titulo: 'Desviaciones', url: `${SITIO}/aula/x`, asunto: 'Una desviación', titular: 'Una desviación', texto: 'Lote detenido.' };
  const datos = { nombre: 'Laura Gómez', area: 'Tiroides', curso: 'Curso de Prueba', cursoUrl: `${SITIO}/aula/x`, siteUrl: SITIO, comunidad: 'tiroides', clase };

  it('las imágenes son del sitio, en JPG o PNG, existen y tienen texto alternativo', () => {
    const correos = [...Object.keys(PLANTILLAS).map((p) => [p, armarCorreo(p, datos).html]), ['instituciones', correoDeInstituciones({ nombre: 'Laura' }).html]];
    for (const [nombre, html] of correos) {
      for (const img of imagenes(html)) {
        const src = /src="([^"]+)"/.exec(img)[1];
        expect(src, nombre).toMatch(/^https:\/\/edvanta\.co\/.+\.(jpe?g|png)$/);
        expect(existsSync(`${PUBLICO}${new URL(src).pathname}`), src).toBe(true);
        expect(img, nombre).toMatch(/alt="[^"]*"/);
      }
    }
  });

  it('las portadas de los cursos tienen su versión en JPG', () => {
    for (const jpg of Object.values(PORTADAS_DE_CORREO)) expect(existsSync(`${PUBLICO}${jpg}`), jpg).toBe(true);
    expect(portadaDeCorreo(SITIO, '/img/no-esta-en-la-lista.webp')).toBe(null);
  });

  it('sin nombre no hay saludo inventado ni asunto que empiece con coma', () => {
    for (const plantilla of Object.keys(PLANTILLAS)) {
      const m = armarCorreo(plantilla, { ...datos, nombre: '' });
      expect(m.subject, plantilla).toMatch(/^[«¿¡A-ZÁÉÍÓÚ0-9]/);
      expect(texto(m.html), plantilla).not.toMatch(/Hola, *[:.]|Hola:|colega|undefined|null/);
      for (const [, mensaje] of m.html.matchAll(/wa\.me\/\d+\?text=([^"&]+)/g)) {
        expect(decodeURIComponent(mensaje), plantilla).not.toMatch(/\bsoy\s*[.,]|undefined/i);
      }
    }
  });

  it('sin datos del curso no salen cifras: ni clases, ni minutos, ni precio', () => {
    for (const plantilla of ['inscripcion-curso', 'pago-pendiente', 'certificado-por-vencer', 'reactivacion-curso', 'recordatorio-curso', 'curso-completado']) {
      const t = texto(armarCorreo(plantilla, datos).html);
      expect(t, plantilla).not.toMatch(/\$ ?\d|COP \d|\d+ clases|\d+ min|clase \d+ de/);
    }
  });

  it('los correos comerciales llevan su baja firmada y el encabezado de un clic', () => {
    const m = armarCorreo('novedades', { ...datos, bajaUrl: `${SITIO}/api/correos/baja?i=1` });
    expect(m.html).toContain('Dejar de recibir estos correos');
    expect(m.headers['List-Unsubscribe']).toBe(`<${SITIO}/api/correos/baja?i=1>`);
    // Los de un curso no prometen una baja que no los detendría.
    expect(armarCorreo('inscripcion-curso', datos).html).not.toContain('Dejar de recibir');
  });

  it('el kit no se ofrece mientras no tenga enlace de descarga, y su precio es el del catálogo', () => {
    if (KIT_CON_ENTREGA) expect(getDownload('atencion-farmaceutica').url).toMatch(/^https:\/\//);
    const con = (conKit) => texto(armarCorreo('pago-pendiente', { ...datos, curso: HTA, conKit }).html);
    expect(con(KIT_CON_ENTREGA).includes('Llévalo a tu servicio')).toBe(KIT_CON_ENTREGA);
    expect(con(true)).toContain(`COP ${CATALOG['atencion-farmaceutica'].price.toLocaleString('es-CO')}`);
  });

  it('el tema de un curso se dice sin repetir «Curso de»', () => {
    expect(temaDelCurso(HTA)).toBe('Farmacoterapia de la Hipertensión Arterial');
    expect(temaDelCurso('Farmacovigilancia práctica')).toBe('Farmacovigilancia práctica');
  });

  it('las duraciones se leen en horas y minutos', () => {
    expect(duracion(8)).toBe('8 min');
    expect(duracion(77)).toBe('1 h 17 min');
    expect(duracion(8, { larga: true })).toBe('8 minutos');
    expect(duracion(null)).toBeFalsy();
  });
});

describe('con el curso real de Hipertensión', () => {
  let db; let pglite; let curso; let clases;
  const enviados = [];
  const mailer = { send: async (m) => { enviados.push(m); return true; } };

  async function inscribir(email, nombre, hace, hechas = 0) {
    const { id } = await seedUser(db, { email, firstName: nombre });
    await enrollUsers(db, { course: curso, userIds: [id], now: new Date(AHORA - hace * DIA) });
    const { rows: [e] } = await db.query('SELECT * FROM aula_enrollments WHERE user_id = $1', [id]);
    for (const l of clases.slice(0, hechas)) {
      await db.query("INSERT INTO aula_lesson_progress (enrollment_id, lesson_id, status, completed_at, last_activity_at) VALUES ($1, $2, 'completado', $3, $3)", [e.id, l.id, AHORA]);
    }
    if (hechas) await recomputeEnrollment(db, e.id, { now: AHORA });
    await db.query('UPDATE aula_enrollments SET last_access_at = $2 WHERE id = $1', [e.id, new Date(AHORA - 2 * DIA)]);
    return e;
  }

  beforeAll(async () => {
    ({ db, pglite } = await createTestDb());
    for (const f of ['055_cursos_farmacoterapia', '118_portadas_editoriales_2026', '129_experiencias_farmacoterapia_hta_1']) {
      await pglite.exec(cleanMigrationSql(await readFile(new URL(`../migrations/${f}.sql`, import.meta.url), 'utf8')));
    }
    await publicarAprobados(db);
    ({ rows: [curso] } = await db.query('UPDATE aula_courses SET certificate_price = 60000 WHERE title = $1 RETURNING *', [HTA]));
    const { rows: [v] } = await db.query('SELECT snapshot FROM aula_course_versions WHERE id = $1', [curso.current_version_id]);
    clases = v.snapshot.modules.flatMap((m) => m.lessons);
  }, 120_000);

  afterAll(async () => { await pglite.close(); });

  it('las clases, los minutos, la portada y el precio salen de la base', async () => {
    await inscribir('laura@prueba.co', 'Laura', 0);
    const d = await datosDelCurso(db, { correo: 'laura@prueba.co', cursoId: curso.id, cursoUrl: `${SITIO}/aula/x`, siteUrl: SITIO, now: AHORA });
    expect(d.titulo).toBe(HTA);
    expect(d.totalClases).toBe(clases.length);
    expect(d.unidad.clases.map((c) => c.minutos)).toEqual(clases.slice(0, d.unidad.clases.length).map((l) => l.durationMinutes));
    expect(d.portada).toBe(`${SITIO}/img/correos/cursos/farmacoterapia-hipertension.jpg`);
    expect(d.oferta).toMatchObject({ precio: 60000, precioLista: 199000 });

    enviados.length = 0;
    await enviarCorreoEmbudo(db, mailer, { correo: 'laura@prueba.co', plantilla: 'inscripcion-curso', clave: String(curso.id), now: AHORA, datos: { nombre: 'Laura', curso: HTA, cursoUrl: `${SITIO}/aula/x`, siteUrl: SITIO } });
    const t = texto(enviados[0].html);
    expect(enviados[0].subject).toBe(`Ya estás dentro: ${HTA}`);
    expect(t).toContain('Hola, Laura. Tu primera unidad ya está abierta');
    expect(t).toContain('Son seis clases de Farmacoterapia de la Hipertensión Arterial');
    expect(t).toContain(clases[0].title);
  });

  it('retomar dice en qué clase va y su caso', async () => {
    await inscribir('caro@prueba.co', 'Caro', 25, 2);
    enviados.length = 0;
    await enviarCorreoEmbudo(db, mailer, { correo: 'caro@prueba.co', plantilla: 'reactivacion-curso', clave: String(curso.id), now: AHORA, datos: { nombre: 'Caro', curso: HTA, cursoUrl: `${SITIO}/aula/x`, siteUrl: SITIO, avance: 5 } });
    expect(enviados[0].subject).toBe(`Tu próxima clase dura ${clases[2].durationMinutes} minutos`);
    expect(texto(enviados[0].html)).toContain(`Quedaste en la clase 3 de ${clases.length}`);
    expect(texto(enviados[0].html)).toContain('150/90 en consultorio');
  });

  it('el precio que vence nunca sale sin su fecha, su condición y el de lista', async () => {
    enviados.length = 0;
    await enviarCorreoEmbudo(db, mailer, { correo: 'laura@prueba.co', plantilla: 'certificado-por-vencer', clave: String(curso.id), now: AHORA, datos: { nombre: 'Laura', curso: HTA, cursoUrl: `${SITIO}/aula/x`, siteUrl: SITIO } });
    const t = texto(enviados[0].html);
    expect(enviados[0].subject).toMatch(/^Tu precio de \$60\.000 termina el \d+ de \p{L}+$/u);
    expect(t).toMatch(/7 días siguientes a tu inscripción: COP 60\.000 en Colombia/);
    expect(t).toContain('Después cuesta COP 199.000');
  });

  it('los envíos nuevos están apagados si nadie los enciende', async () => {
    enviados.length = 0;
    expect(modoClaseSemanal(undefined)).toBe(null);
    expect(modoClaseSemanal('si')).toBe(null);
    const r = await correrEmbudoProgramado(db, mailer, { now: AHORA, siteUrl: SITIO, env: {} });
    expect(r.claseSemanal).toBeUndefined();
    expect(r.instituciones).toBeUndefined();
    const { rows } = await db.query("SELECT 1 FROM embudo_correos WHERE plantilla IN ('clase-semana', 'campana-instituciones')");
    expect(rows).toHaveLength(0);
  });

  it('la clase de la semana: una por semana, sin repetir, y nunca a quien se dio de baja', async () => {
    await inscribir('mario@prueba.co', 'Mario', 10, 2);
    await inscribir('baja@prueba.co', 'Rosa', 10, 2);
    await db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('baja@prueba.co', 'enlace')");
    await db.query('DELETE FROM embudo_correos');
    const opciones = { siteUrl: SITIO, secreto: 'prueba' };
    enviados.length = 0;

    const simulacro = await correrClaseSemanal(db, mailer, { ...opciones, modo: 'simular', now: AHORA });
    expect(simulacro).toMatchObject({ personas: 2, enviados: 0 }); // Caro y Mario; Laura se inscribió hoy.
    expect(enviados).toHaveLength(0);

    // De noche no sale nada; sin secreto para la baja, tampoco.
    expect((await correrClaseSemanal(db, mailer, { ...opciones, modo: 'enviar', now: new Date('2026-12-22T04:00:00Z') })).enviados).toBe(0);
    expect((await correrClaseSemanal(db, mailer, { modo: 'enviar', now: AHORA })).enviados).toBe(0);

    process.env.JWT_SECRET ||= 'prueba';
    expect((await correrClaseSemanal(db, mailer, { ...opciones, modo: 'enviar', now: AHORA })).enviados).toBe(2);
    expect(enviados.map((m) => m.to).sort()).toEqual(['caro@prueba.co', 'mario@prueba.co']);
    expect(enviados[0].subject).toBe('150/92 o 138/86: la diferencia fue la técnica');
    expect(enviados[0].headers['List-Unsubscribe']).toMatch(/^<https:\/\/edvanta\.co\/.+>$/);
    // Dentro de la misma semana, nada más.
    await db.query("UPDATE embudo_correos SET created_at = $1", [AHORA]);
    expect((await correrClaseSemanal(db, mailer, { ...opciones, modo: 'enviar', now: new Date(AHORA.getTime() + 3 * DIA) })).enviados).toBe(0);
    // A la semana, otra clase.
    enviados.length = 0;
    await correrClaseSemanal(db, mailer, { ...opciones, modo: 'enviar', now: new Date(AHORA.getTime() + 8 * DIA) });
    // Laura ya cumplió su semana: entra también.
    expect(enviados.map((m) => m.to).sort()).toEqual(['caro@prueba.co', 'laura@prueba.co', 'mario@prueba.co']);
    for (const m of enviados) expect(m.subject).not.toMatch(/150\/92/);
  });

  it('el texto editado solo se usa si la clase publicada sigue teniendo esas cifras', () => {
    const d = CLASES_DESTACADAS[0];
    const base = { id: 1, titulo: d.clase, url: '#', minutos: 8, proceso: { titulo: 'Pasos', pasos: [{ titulo: 'Uno', texto: 'x' }] } };
    expect(contenidoDeClase({ ...base, gancho: { titulo: 'G', texto: d.exige.join(' ') } }).titular).toBe(d.titular);
    expect(contenidoDeClase({ ...base, gancho: { titulo: 'G', texto: 'Otra historia' } }).titular).toBe('G');
    expect(contenidoDeClase({ ...base, gancho: null })).toBe(null);
  });

  it('las instituciones: solo con permiso, sin respuesta, una vez; y la baja las detiene', async () => {
    const hace = new Date(AHORA - 8 * DIA);
    const nueva = (correo, extra = {}) => db.query(
      `INSERT INTO solicitudes (tipo, nombre, correo, publico, institucion, acepta_tratamiento, acepta_novedades, estado, created_at)
       VALUES ('propuesta', 'Laura Gómez', $1, 'institucion', 'Clínica Norte', TRUE, $2, $3, $4)`,
      [correo, extra.permiso ?? true, extra.estado || 'nueva', extra.fecha || hace],
    );
    await nueva('si@clinica.co');
    await nueva('sin-permiso@clinica.co', { permiso: false });
    await nueva('respondida@clinica.co', { estado: 'en_conversacion' });
    await nueva('reciente@clinica.co', { fecha: AHORA });
    expect((await audienciaDeInstituciones(db, { now: AHORA })).map((p) => p.correo)).toEqual(['si@clinica.co']);

    enviados.length = 0;
    const o = { now: AHORA, siteUrl: SITIO, secreto: 'prueba' };
    expect(await correrCampanaInstituciones(db, mailer, o)).toMatchObject({ modo: 'apagada', enviados: 0 });
    expect(await correrCampanaInstituciones(db, mailer, { ...o, modo: 'simular' })).toMatchObject({ personas: 1, enviados: 0 });
    expect((await correrCampanaInstituciones(db, mailer, { ...o, modo: 'enviar' })).enviados).toBe(1);
    expect((await correrCampanaInstituciones(db, mailer, { ...o, modo: 'enviar' })).enviados).toBe(0);
    expect(enviados).toHaveLength(1);
    expect(enviados[0].subject).toBe('¿Tu equipo está preparado para una auditoría?');

    const { rows: [envio] } = await db.query("SELECT id FROM embudo_correos WHERE plantilla = 'campana-instituciones'");
    expect(enviados[0].html).toContain(enlaceDeBaja(SITIO, envio.id, 'prueba').replace('&', '&amp;'));
    await registrarBaja(db, envio.id);
    await db.query("DELETE FROM embudo_correos WHERE plantilla = 'campana-instituciones'");
    expect(await audienciaDeInstituciones(db, { now: AHORA })).toHaveLength(0);
  });
});
