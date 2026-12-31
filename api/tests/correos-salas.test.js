/**
 * Correos de las salas, los grupos y Edvanta en territorio.
 *
 * Lo que no puede fallar:
 *  - todo nace apagado y «simular» solo cuenta;
 *  - nadie recibe correos por haberse unido hace meses (ventana);
 *  - nunca al equipo de Edvanta, a quien se dio de baja, rebotó o se quejó;
 *    el recordatorio de una sesión confirmada sí llega a quien se dio de
 *    baja de lo comercial, pero no a un correo que rebota;
 *  - un correo del ciclo por persona cada 24 horas, nunca dos veces el mismo,
 *    y solo de 8:00 a 20:00 en Bogotá;
 *  - «Quiero participar» solo registra con el botón (POST) y con firma válida;
 *  - una iniciativa no se convoca sin fecha futura, cupos, responsable y
 *    municipio, y su convocatoria solo llega a quien pidió esa línea.
 */
import express from 'express';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
  correoBienvenidaSala, correoConvocatoria, correrCicloSalas, correrConvocatorias,
} from '../lib/aula/correos-salas.js';
import { cambiarEstadoDeIniciativa, crearIniciativa, enlaceDeIniciativas, faltaParaConvocar } from '../lib/aula/iniciativas.js';
import { AUTOMATICOS, listarAutomaticos } from '../lib/aula/correos-panel.js';
import { crearRutasDeIniciativas } from '../routes/correos-iniciativas.js';
import { seedUser, startTestApp } from './helpers.js';

const SECRETO = 'secreto-de-prueba';
const API = 'https://api.edvanta.test';
const SITIO = 'https://edvanta.test';
const HORA = 3600_000;
const DIA = 24 * HORA;
// 10 de la mañana en Bogotá.
const AHORA = new Date(new Date().setUTCHours(15, 0, 0, 0));
const NOCHE = new Date(new Date(AHORA).setUTCHours(4));
const hace = (ms) => new Date(AHORA - ms);
const en = (ms) => new Date(AHORA.getTime() + ms);

const buzon = () => {
  const enviados = [];
  return { enviados, send: async (m) => { enviados.push(m); return `re_${enviados.length}`; } };
};
const ciclo = (db, mailer, extra = {}) => correrCicloSalas(db, mailer, { modo: 'enviar', now: AHORA, siteUrl: SITIO, apiUrl: API, secreto: SECRETO, ...extra });
const para = (mailer, correo) => mailer.enviados.filter((m) => m.to === correo);

describe('correos de salas, grupos y Edvanta en territorio', () => {
  let t; let sala; let anfitriona;
  const unir = (salaId, user, { rol = 'miembro', cuando = hace(2 * HORA) } = {}) => t.db.query(
    'INSERT INTO aula_sala_miembros (sala_id, user_id, rol, created_at) VALUES ($1, $2, $3, $4)', [salaId, user.id, rol, cuando],
  );
  const persona = (email, extra) => seedUser(t.db, { email, firstName: 'laura', ...extra });

  beforeAll(async () => {
    t = await startTestApp({ now: () => AHORA });
    anfitriona = await persona('anfitriona@correo.co');
    sala = (await t.db.query(
      `INSERT INTO aula_salas (nombre, descripcion, area, creada_por, meta) VALUES ('Seguimiento en diabetes', 'Casos de diabetes tipo 2', 'farmacia-clinica', $1, 'Un caso por semana') RETURNING id`,
      [anfitriona.id],
    )).rows[0].id;
    await unir(sala, anfitriona, { rol: 'anfitrion', cuando: hace(3 * HORA) });
  });
  afterAll(async () => { await t.close(); });

  it('nace apagado y aparece en el panel', async () => {
    expect(await correrCicloSalas(t.db, buzon(), { now: AHORA })).toEqual({ modo: 'apagado', personas: 0, enviados: 0 });
    expect(await correrConvocatorias(t.db, buzon(), { now: AHORA })).toEqual({ modo: 'apagado', personas: 0, enviados: 0 });
    expect(AUTOMATICOS['ciclo-salas'].variable).toBe('CORREOS_SALAS');
    expect(AUTOMATICOS['convocatorias-iniciativas'].variable).toBe('CORREO_CONVOCATORIAS');
    const lista = await listarAutomaticos(t.db, { now: AHORA, siteUrl: SITIO, secreto: SECRETO, env: {} });
    const claves = lista.filter((a) => ['ciclo-salas', 'convocatorias-iniciativas'].includes(a.clave));
    expect(claves).toHaveLength(2);
    expect(claves.every((a) => !a.encendido && !a.simulando)).toBe(true);
    // El interruptor del panel acepta las claves nuevas.
    await t.db.query("INSERT INTO correos_automaticos (clave, encendido) VALUES ('ciclo-salas', FALSE), ('convocatorias-iniciativas', FALSE)");
  });

  it('simular cuenta y no envía', async () => {
    const m = buzon();
    const r = await ciclo(t.db, m, { modo: 'simular' });
    expect(r.modo).toBe('simular');
    expect(r.personas).toBeGreaterThan(0);
    expect(m.enviados).toHaveLength(0);
  });

  it('fuera de horario no envía', async () => {
    const m = buzon();
    const r = await ciclo(t.db, m, { now: NOCHE });
    expect(r.enviados).toBe(0);
    expect(m.enviados).toHaveLength(0);
  });

  it('da la bienvenida a quien se unió, con su invitación a Edvanta en territorio', async () => {
    const nueva = await persona('nueva@correo.co');
    const reciente = await persona('reciente@correo.co');
    const vieja = await persona('vieja@correo.co');
    const admin = await persona('admin-sala@correo.co', { role: 'admin' });
    const baja = await persona('baja@correo.co');
    await unir(sala, nueva);
    await unir(sala, reciente, { cuando: hace(10 * 60_000) });
    await unir(sala, vieja, { cuando: hace(30 * DIA) });
    await unir(sala, admin);
    await unir(sala, baja);
    await t.db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('baja@correo.co', 'enlace')");

    const m = buzon();
    await ciclo(t.db, m);
    const [bienvenida] = para(m, 'nueva@correo.co');
    expect(bienvenida.subject).toBe('Laura, ya eres parte de la sala Seguimiento en diabetes');
    expect(bienvenida.html).toContain('Un caso por semana');
    expect(bienvenida.html).toContain('Quiero participar');
    expect(bienvenida.html).toContain(`${API}/api/correos/iniciativas?i=`);
    expect(bienvenida.html).toContain(`${API}/api/correos/baja?i=`);
    expect(bienvenida.headers['List-Unsubscribe']).toMatch(/^<https:\/\/api\.edvanta\.test\/api\/correos\/baja\?i=\d+&t=/);
    // Sin fechas ni cupos inventados en la invitación.
    expect(bienvenida.html).not.toMatch(/cupos? disponibles|próxima salida el/i);

    const [suya] = para(m, 'anfitriona@correo.co');
    expect(suya.subject).toBe('Laura, tu sala Seguimiento en diabetes ya está abierta');
    expect(suya.html).toContain('Programa la primera sesión');

    for (const c of ['reciente@correo.co', 'vieja@correo.co', 'admin-sala@correo.co', 'baja@correo.co']) expect(para(m, c)).toHaveLength(0);

    // Una segunda vuelta no repite.
    const otra = buzon();
    await ciclo(t.db, otra);
    expect(para(otra, 'nueva@correo.co')).toHaveLength(0);
  });

  it('un correo del ciclo por persona cada 24 horas', async () => {
    const doble = await persona('doble@correo.co');
    const otraSala = (await t.db.query("INSERT INTO aula_salas (nombre, area) VALUES ('Control de calidad aplicado', 'calidad') RETURNING id")).rows[0].id;
    await unir(sala, doble);
    await unir(otraSala, doble);
    const m = buzon();
    await ciclo(t.db, m);
    expect(para(m, 'doble@correo.co')).toHaveLength(1);
    const despues = buzon();
    await ciclo(t.db, despues);
    expect(para(despues, 'doble@correo.co')).toHaveLength(0);
  });

  it('recuerda la sesión confirmada, también a quien se dio de baja de lo comercial', async () => {
    const va = await persona('va@correo.co');
    const rebota = await persona('rebota@correo.co');
    const lejos = await persona('lejos@correo.co');
    for (const u of [va, rebota, lejos]) await unir(sala, u, { cuando: hace(20 * DIA) });
    await t.db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('va@correo.co', 'enlace'), ('rebota@correo.co', 'rebote')");
    const sesion = (await t.db.query(
      "INSERT INTO aula_sala_sesiones (sala_id, titulo, inicia_at, minutos, creada_por) VALUES ($1, 'Caso: metformina y función renal', $2, 60, $3) RETURNING id",
      [sala, en(10 * HORA), anfitriona.id],
    )).rows[0].id;
    const tarde = (await t.db.query(
      "INSERT INTO aula_sala_sesiones (sala_id, titulo, inicia_at, minutos, creada_por) VALUES ($1, 'Sesión de la otra semana', $2, 60, $3) RETURNING id",
      [sala, en(5 * DIA), anfitriona.id],
    )).rows[0].id;
    for (const u of [va, rebota]) await t.db.query('INSERT INTO aula_sala_asistentes (sesion_id, user_id) VALUES ($1, $2)', [sesion, u.id]);
    await t.db.query('INSERT INTO aula_sala_asistentes (sesion_id, user_id) VALUES ($1, $2)', [tarde, lejos.id]);

    const m = buzon();
    await ciclo(t.db, m);
    const [recordatorio] = para(m, 'va@correo.co');
    expect(recordatorio.subject).toBe('Recordatorio: Caso: metformina y función renal');
    expect(recordatorio.headers).toBeUndefined();
    expect(recordatorio.html).not.toContain('Quiero participar');
    expect(para(m, 'rebota@correo.co')).toHaveLength(0);
    expect(para(m, 'lejos@correo.co')).toHaveLength(0);
  });

  it('pide el primer aporte después de la bienvenida y solo a quien no ha escrito', async () => {
    const callada = await persona('callada@correo.co');
    const habla = await persona('habla@correo.co');
    for (const u of [callada, habla]) {
      await unir(sala, u, { cuando: hace(4 * DIA) });
      await t.db.query(
        "INSERT INTO embudo_correos (correo, plantilla, clave, enviado, created_at) VALUES ($1, 'sala-bienvenida', $2, TRUE, $3)",
        [u.email, String(sala), hace(3 * DIA)],
      );
    }
    await t.db.query("INSERT INTO aula_sala_mensajes (sala_id, canal, user_id, cuerpo) VALUES ($1, 'general', $2, 'Hola a todos')", [sala, habla.id]);
    const m = buzon();
    await ciclo(t.db, m);
    const [aporte] = para(m, 'callada@correo.co');
    expect(aporte.subject).toBe('Laura, tu primer aporte en Seguimiento en diabetes toma dos minutos');
    expect(aporte.html).toContain('canal=dudas');
    expect(para(m, 'habla@correo.co')).toHaveLength(0);
  });

  it('el resumen de la sala trae solo cifras', async () => {
    const quieta = await persona('quieta@correo.co');
    const activa = await persona('activa@correo.co');
    await unir(sala, quieta, { cuando: hace(40 * DIA) });
    await unir(sala, activa, { cuando: hace(40 * DIA) });
    for (let i = 0; i < 6; i += 1) {
      await t.db.query("INSERT INTO aula_sala_mensajes (sala_id, canal, user_id, cuerpo, created_at) VALUES ($1, 'casos', $2, $3, $4)",
        [sala, activa.id, `Mensaje privado número ${i}`, hace(2 * DIA)]);
    }
    const m = buzon();
    await ciclo(t.db, m);
    const [resumen] = para(m, 'quieta@correo.co');
    expect(resumen.subject).toMatch(/^Laura, en Seguimiento en diabetes hubo \d+ mensajes esta semana$/);
    expect(resumen.html).not.toContain('Mensaje privado');
    // Quien escribió no recibe el resumen.
    expect(para(m, 'activa@correo.co')).toHaveLength(0);
  });

  it('da la bienvenida al equipo de un proyecto según el rol', async () => {
    const autora = await persona('autora@correo.co');
    const p = (await t.db.query(
      "INSERT INTO aula_proyectos (slug, tipo, titulo, objetivo, estado) VALUES ('rev-adherencia', 'revision-cientifica', 'Adherencia en hipertensión', 'Revisar la evidencia sobre adherencia en hipertensión arterial', 'borrador') RETURNING id",
    )).rows[0].id;
    await t.db.query("INSERT INTO aula_proyecto_equipo (proyecto_id, user_id, rol, created_at) VALUES ($1, $2, 'autor', $3)", [p, autora.id, hace(2 * HORA)]);
    const m = buzon();
    await ciclo(t.db, m);
    const [grupo] = para(m, 'autora@correo.co');
    expect(grupo.subject).toBe('Laura, ya estás en el equipo de «Adherencia en hipertensión»');
    expect(grupo.html).toContain('Acepta el acuerdo de autoría');
  });

  describe('«Quiero participar»', () => {
    let servidor; let base; let envio;
    beforeAll(async () => {
      const app = express();
      app.use('/api/correos', crearRutasDeIniciativas({ db: t.db, secreto: SECRETO, siteUrl: SITIO }));
      servidor = await new Promise((resolve) => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
      base = `http://127.0.0.1:${servidor.address().port}`;
      envio = (await t.db.query("SELECT id FROM embudo_correos WHERE correo = 'nueva@correo.co' AND plantilla = 'sala-bienvenida'")).rows[0].id;
    });
    afterAll(async () => { await new Promise((r) => servidor.close(r)); });
    const url = (id, extra = '') => `${enlaceDeIniciativas(base, id, SECRETO)}${extra}`;
    const formulario = (lineas) => ({
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: lineas.map((l) => `linea=${encodeURIComponent(l)}`).join('&'),
    });
    const lista = async () => (await t.db.query("SELECT linea, evidencia FROM aula_iniciativas_interes WHERE correo = 'nueva@correo.co' ORDER BY linea")).rows;

    it('abrir el enlace muestra las líneas y no registra nada', async () => {
      const r = await fetch(url(envio, '&l=revision-de-medicamentos'));
      const html = await r.text();
      expect(r.status).toBe(200);
      expect(html).toContain('Jornadas de revisión de medicamentos');
      expect(html).toContain('value="revision-de-medicamentos" checked');
      expect(await lista()).toHaveLength(0);
    });

    it('rechaza firmas ajenas y formularios vacíos', async () => {
      const ajena = url(envio).replace(/t=[^&]+/, 't=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
      expect((await fetch(ajena, formulario(['encuentros']))).status).toBe(400);
      expect((await fetch(url(envio), formulario([]))).status).toBe(400);
      expect((await fetch(url(envio), formulario(['no-existe']))).status).toBe(400);
      expect(await lista()).toHaveLength(0);
    });

    it('el botón registra las líneas con su evidencia', async () => {
      const r = await fetch(url(envio), formulario(['revision-de-medicamentos', 'salidas-de-campo', 'revision-de-medicamentos']));
      expect(r.status).toBe(200);
      expect(await r.text()).toContain('Listo, ya estás en la lista');
      const filas = await lista();
      expect(filas.map((f) => f.linea)).toEqual(['revision-de-medicamentos', 'salidas-de-campo']);
      expect(filas[0].evidencia.version).toBe('iniciativas-edvanta-2026-12-v1');
      expect(filas[0].evidencia.envio.plantilla).toBe('sala-bienvenida');
    });

    it('un envío de prueba muestra el camino sin registrar', async () => {
      const prueba = (await t.db.query("INSERT INTO embudo_correos (correo, plantilla, clave) VALUES ('admin-sala@correo.co', 'prueba-de-campana', 'ciclo-salas:1') RETURNING id")).rows[0].id;
      const r = await fetch(url(prueba), formulario(['encuentros']));
      expect(await r.text()).toContain('Prueba');
      expect((await t.db.query("SELECT 1 FROM aula_iniciativas_interes WHERE correo = 'admin-sala@correo.co'")).rows).toHaveLength(0);
    });
  });

  describe('convocatorias', () => {
    let iniciativa;
    const datos = {
      linea: 'revision-de-medicamentos', titulo: 'Revisión de medicamentos en un hogar geriátrico',
      descripcion: 'Revisión de los medicamentos de personas mayores polimedicadas con su consentimiento y el de la institución.',
      modalidad: 'presencial', municipio: 'Soledad', departamento: 'Atlántico', lugar: 'Hogar aliado',
      iniciaEl: en(10 * DIA).toISOString(), horas: 4, cupos: 8, responsable: 'Química farmacéutica de Edvanta',
    };

    it('no se convoca sin lo que la gente necesita para decidir', async () => {
      const incompleta = await crearIniciativa(t.db, null, { ...datos, cupos: null, responsable: null, municipio: null }, AHORA);
      await expect(cambiarEstadoDeIniciativa(t.db, incompleta.id, { estado: 'convocatoria' }, AHORA)).rejects.toThrow(/los cupos.*responsable.*municipio/);
      await expect(t.db.query("UPDATE aula_iniciativas SET estado = 'convocatoria' WHERE id = $1", [incompleta.id])).rejects.toThrow();
      expect(faltaParaConvocar({ ...datos, inicia_at: hace(DIA), cupos: 8 }, AHORA)).toContain('una fecha futura');
      await expect(crearIniciativa(t.db, null, { ...datos, descripcion: 'Llamar al 300 123 4567 para la jornada con los pacientes' }, AHORA)).rejects.toThrow(/celular/);
    });

    it('llega solo a quien pidió esa línea, una vez', async () => {
      iniciativa = await crearIniciativa(t.db, null, datos, AHORA);
      const nadaAntes = buzon();
      await correrConvocatorias(t.db, nadaAntes, { modo: 'enviar', now: AHORA, siteUrl: SITIO, apiUrl: API, secreto: SECRETO });
      expect(nadaAntes.enviados).toHaveLength(0);

      await t.db.query(
        `INSERT INTO aula_iniciativas_interes (correo, linea, origen, evidencia, created_at)
         VALUES ('otra-linea@correo.co', 'encuentros', 'correo', '{}', $1), ('se-fue@correo.co', 'revision-de-medicamentos', 'correo', '{}', $2)`,
        [hace(DIA), hace(5 * DIA)],
      );
      await t.db.query("INSERT INTO correos_bajas (correo, origen) VALUES ('se-fue@correo.co', 'enlace')");
      await cambiarEstadoDeIniciativa(t.db, iniciativa.id, { estado: 'convocatoria' }, AHORA);

      const m = buzon();
      const r = await correrConvocatorias(t.db, m, { modo: 'enviar', now: AHORA, siteUrl: SITIO, apiUrl: API, secreto: SECRETO });
      expect(r.enviados).toBe(1);
      const [conv] = m.enviados;
      expect(conv.to).toBe('nueva@correo.co');
      expect(conv.subject).toBe('Laura, convocatoria: Revisión de medicamentos en un hogar geriátrico');
      expect(conv.html).toContain('Soledad');
      expect(conv.html).toContain('No se cambian tratamientos');
      expect(conv.headers['List-Unsubscribe']).toContain(`${API}/api/correos/baja`);

      const otra = buzon();
      await correrConvocatorias(t.db, otra, { modo: 'enviar', now: AHORA, siteUrl: SITIO, apiUrl: API, secreto: SECRETO });
      expect(otra.enviados).toHaveLength(0);
    });

    it('cerrar los cupos detiene la convocatoria y realizada guarda solo cifras', async () => {
      await t.db.query(
        "INSERT INTO aula_iniciativas_interes (correo, linea, origen, evidencia) VALUES ('tarde@correo.co', 'revision-de-medicamentos', 'correo', '{}')",
      );
      await cambiarEstadoDeIniciativa(t.db, iniciativa.id, { estado: 'cerrada' }, AHORA);
      const m = buzon();
      await correrConvocatorias(t.db, m, { modo: 'enviar', now: AHORA, siteUrl: SITIO, apiUrl: API, secreto: SECRETO });
      expect(m.enviados).toHaveLength(0);
      await expect(cambiarEstadoDeIniciativa(t.db, iniciativa.id, { estado: 'realizada' }, AHORA)).rejects.toThrow(/participaron/);
      await cambiarEstadoDeIniciativa(t.db, iniciativa.id, { estado: 'realizada', participantes: 6, beneficiados: 31 }, AHORA);
      await expect(cambiarEstadoDeIniciativa(t.db, iniciativa.id, { estado: 'convocatoria' }, AHORA)).rejects.toThrow();
    });

    it('la administración la maneja por la API; nadie más', async () => {
      await seedUser(t.db, { email: 'karla@correo.co', firstName: 'Karla', role: 'admin' });
      const a = t.client();
      await a.login('karla@correo.co', 'clave-segura-123');
      const p = t.client();
      await p.login('nueva@correo.co', 'clave-segura-123');
      expect((await p.get('/admin/comunidad/iniciativas')).status).toBe(403);
      const r = await a.post('/admin/comunidad/iniciativas', { ...datos, linea: 'encuentros', titulo: 'Encuentro de la comunidad en Barranquilla' });
      expect(r.status).toBe(200);
      const nueva = r.data.iniciativas.find((i) => i.titulo === 'Encuentro de la comunidad en Barranquilla');
      expect(nueva.estado).toBe('preparacion');
      expect(r.data.interes.find((x) => x.linea === 'revision-de-medicamentos').activos).toBe(2);
      expect(r.data.impacto).toMatchObject({ realizadas: 1, participantes: 6, beneficiados: 31, horasVoluntarias: 24 });
      expect((await a.patch(`/admin/comunidad/iniciativas/${nueva.id}`, { estado: 'convocatoria' })).status).toBe(200);
    });
  });

  it('las muestras se arman sin base de datos', () => {
    const b = correoBienvenidaSala({ nombre: '', sala: { id: 3, nombre: 'Oncología', area: 'farmacia-clinica', integrantes: 1 } }, { siteUrl: SITIO, bajaUrl: '#', interesUrl: '#' });
    expect(b.subject).toBe('Ya eres parte de la sala Oncología');
    const c = correoConvocatoria({ nombre: 'Ana', iniciativa: { linea: 'encuentros', titulo: 'Encuentro virtual', descripcion: 'Un encuentro para conocernos y armar equipos.', modalidad: 'virtual', iniciaEl: en(3 * DIA).toISOString(), cupos: 40, responsable: 'Karla Hernández' } }, { siteUrl: SITIO, bajaUrl: '#' });
    expect(c.html).toContain('En línea');
  });
});
