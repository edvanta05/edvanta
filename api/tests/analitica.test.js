/**
 * Analítica propia del sitio (docs/ANALITICA.md).
 *
 * Lo que importa:
 *  · una visita sin permiso es anónima: sin visitante, sin cuenta, sin correo;
 *  · con permiso, el navegador se une al correo (formulario o cuenta);
 *  · las páginas de salud no quedan con su dirección cuando la persona es
 *    identificable (solo el área); el conteo diario anónimo sí las tiene;
 *  · bots y administración no cuentan; lo que parece un correo no entra;
 *  · los informes (resumen, tráfico, comportamiento, embudo) cuadran;
 *  · los segmentos filtran por CRM y por navegación, se guardan, se exportan
 *    (con la bitácora) y ponen etiquetas del CRM;
 *  · borrar los datos de una persona borra su navegación.
 */
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import {
  areaDeRuta, buscarPersonas, canalDe, datosLimpios, depurarAnalitica, embudo, esBot, persona, registrarLote, resumen,
  rutaLimpia, segmentoCsv, trafico,
} from '../lib/aula/analitica.js';
import { suprimirContacto } from '../lib/aula/crm-contactos.js';

const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const UA_PC = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const pagina = (r, extra = {}) => ({ t: 'pagina', r, ti: `Título de ${r}`, ts: Date.now(), ...extra });

describe('clasificación de páginas y canales', () => {
  it('cada dirección cae en su área; las de salud son sensibles', () => {
    expect(areaDeRuta('/')).toBe('inicio');
    expect(areaDeRuta('/curso-de-farmacovigilancia')).toBe('cursos');
    expect(areaDeRuta('/curso-de-farmacovigilancia/clase/introduccion')).toBe('cursos');
    expect(areaDeRuta('/aula/curso-de-farmacovigilancia')).toBe('aula');
    expect(areaDeRuta('/academia/retos/x')).toBe('pacientes');
    expect(areaDeRuta('/academia/curso/x')).toBe('cursos');
    expect(areaDeRuta('/salud/levotiroxina')).toBe('pacientes');
    expect(areaDeRuta('/medicamentos/metformina')).toBe('medicamentos');
    expect(areaDeRuta('/ebooks/guia')).toBe('tienda');
    expect(areaDeRuta('/algo-raro')).toBe('otras');
  });

  it('la dirección se limpia: sin consulta, sin identificadores ni correos', () => {
    expect(rutaLimpia('https://edvanta.co/cursos/?utm_source=x#a')).toBe('/cursos');
    expect(rutaLimpia('/aula/curso/123/clase/456')).toBe('/aula/curso/:id/clase/:id');
    expect(rutaLimpia('/certificados/EDV-2026-AB12')).toBe('/certificados/:codigo');
    expect(rutaLimpia('/perfil/ana@correo.co')).toBe('/perfil/:correo');
    expect(rutaLimpia('/curso-de-gestion-de-calidad-iso-9001-2015')).toBe('/curso-de-gestion-de-calidad-iso-9001-2015');
  });

  it('el canal sale de los parámetros y de la página de origen', () => {
    expect(canalDe({ referente: 'https://www.google.com/' })).toBe('organico');
    expect(canalDe({ utm_source: 'chatgpt.com' })).toBe('ia');
    expect(canalDe({ referente: 'https://www.perplexity.ai/search' })).toBe('ia');
    expect(canalDe({ referente: 'https://l.instagram.com/' })).toBe('social');
    expect(canalDe({ utm_source: 'brevo', utm_medium: 'email' })).toBe('email');
    expect(canalDe({ utm_source: 'facebook', utm_medium: 'cpc' })).toBe('pagado');
    expect(canalDe({ pagado: true })).toBe('pagado');
    expect(canalDe({ afiliado: true })).toBe('afiliado');
    expect(canalDe({ referente: 'https://edvanta.co/cursos' })).toBe('directo');
    expect(canalDe({ referente: 'https://unsitio.org/x' })).toBe('referido');
    expect(canalDe({})).toBe('directo');
  });

  it('bots y datos personales quedan fuera', () => {
    expect(esBot('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)')).toBe(true);
    expect(esBot('Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2)')).toBe(true);
    expect(esBot('')).toBe(true);
    expect(esBot(UA)).toBe(false);
    expect(datosLimpios({
      email: 'a@b.co', curso: 12, nota: 'escribe a ana@b.co', tel: '300 123 4567', origen: 'hero', lista: [1], ruta: '/salud/x', destino: 'https://wa.me/573001',
    }, { identificable: true })).toEqual({ curso: 12, origen: 'hero', destino: 'wa.me' });
    expect(datosLimpios({ ruta: '/salud/x' })).toEqual({ ruta: '/salud/x' });
  });
});

describe('recolector y panel', () => {
  let app;
  let admin;
  let participante;
  const ahora = new Date();

  beforeAll(async () => {
    app = await startTestApp();
    await seedUser(app.db, { email: 'karla@edvanta.co', role: 'admin' });
    await seedUser(app.db, { email: 'estudiante@prueba.co', firstName: 'Estela' });
    admin = app.client();
    await admin.login('karla@edvanta.co', 'clave-segura-123');
    participante = app.client();
    await participante.login('estudiante@prueba.co', 'clave-segura-123');
  });
  afterAll(async () => { await app?.close(); });

  const enviar = (cliente, cuerpo, ua = UA) => cliente.post('/analitica/eventos', cuerpo, {
    aulaHeader: false, headers: { 'User-Agent': ua },
  });

  it('una visita sin permiso es anónima y cuenta las páginas de salud solo en el conteo diario', async () => {
    const s = randomUUID();
    const r = await enviar(app.client(), {
      s, p: false, v: randomUUID(),
      o: { ref: 'https://www.google.com/' }, c: { zona: 'America/Bogota', idioma: 'es-CO' },
      id: { correo: 'nadie@prueba.co' },
      e: [pagina('/cursos'), pagina('/salud/levotiroxina'), { t: 'whatsapp_click', r: '/salud/levotiroxina', d: { origen: 'flotante' } }],
    });
    expect(r.status).toBe(204);
    const { rows: [sesion] } = await app.db.query('SELECT * FROM analitica_sesiones WHERE id = $1', [s]);
    expect(sesion).toMatchObject({ visitante_id: null, user_id: null, canal: 'organico', fuente: 'google.com', pais: 'CO', dispositivo: 'celular', paginas: 2, eventos: 1, entrada: '/cursos', salida: '/salud/levotiroxina' });
    const { rows: eventos } = await app.db.query('SELECT tipo, ruta, area, datos FROM analitica_eventos WHERE sesion_id = $1 ORDER BY id', [s]);
    expect(eventos.map((e) => e.ruta)).toEqual(['/cursos', '/salud/levotiroxina', '/salud/levotiroxina']);
    expect(eventos[2].datos).toEqual({ origen: 'flotante' });
    const { rows: visitantes } = await app.db.query('SELECT count(*)::int AS n FROM analitica_visitantes');
    expect(visitantes[0].n).toBe(0);
    const { rows: dia } = await app.db.query("SELECT ruta, vistas, entradas FROM analitica_paginas_dia WHERE ruta IN ('/cursos', '/salud/levotiroxina') ORDER BY ruta");
    expect(dia).toEqual([{ ruta: '/cursos', vistas: 1, entradas: 1 }, { ruta: '/salud/levotiroxina', vistas: 1, entradas: 0 }]);
  });

  it('bots, administración y páginas de administración no cuentan', async () => {
    const bot = randomUUID();
    expect((await enviar(app.client(), { s: bot, e: [pagina('/')] }, 'Mozilla/5.0 (compatible; Googlebot/2.1)')).status).toBe(204);
    const deAdmin = randomUUID();
    expect((await enviar(admin, { s: deAdmin, e: [pagina('/cursos')] })).status).toBe(204);
    const paginaAdmin = randomUUID();
    await enviar(app.client(), { s: paginaAdmin, e: [pagina('/aula/admin/contactos')] });
    const { rows } = await app.db.query('SELECT count(*)::int AS n FROM analitica_sesiones WHERE id = ANY($1::uuid[])', [[bot, deAdmin, paginaAdmin]]);
    expect(rows[0].n).toBe(0);
    expect((await enviar(app.client(), { s: 'no-es-uuid', e: [pagina('/')] })).status).toBe(204);
    expect((await app.client().raw('POST', '/analitica/eventos', { aulaHeader: false, headers: { 'User-Agent': UA, 'Content-Type': 'text/plain' } })).status).toBe(400);
  });

  it('con permiso: el navegador se une al correo del formulario y oculta la página de salud', async () => {
    const v = randomUUID();
    const s = randomUUID();
    await enviar(app.client(), {
      s, v, p: true, o: { utm_source: 'instagram', utm_medium: 'social', utm_campaign: 'tiroides-dic' }, c: { zona: 'America/Lima' },
      id: { correo: 'Lead@Prueba.co' },
      e: [
        pagina('/feliz-sin-tiroides'),
        { t: 'lead_form_submit', r: '/feliz-sin-tiroides', d: { form: 'checklist_levotiroxina' } },
        pagina('/cursos/farmacologia'),
        { t: 'lectura', r: '/cursos/farmacologia', s: 95, d: { scroll: 80 } },
      ],
    }, UA_PC);
    const { rows: [vis] } = await app.db.query('SELECT * FROM analitica_visitantes WHERE id = $1', [v]);
    expect(vis).toMatchObject({
      correo: 'lead@prueba.co', correo_origen: 'formulario', primer_canal: 'social', primera_campana: 'tiroides-dic',
      primera_entrada: null, pais: 'PE', dispositivo: 'computador', sesiones: 1, paginas: 2, eventos: 1, acciones_clave: 1, segundos: 95,
    });
    const { rows: eventos } = await app.db.query('SELECT tipo, ruta, area, titulo, datos, segundos FROM analitica_eventos WHERE sesion_id = $1 ORDER BY id', [s]);
    expect(eventos).toEqual([
      { tipo: 'pagina', ruta: null, area: 'pacientes', titulo: null, datos: {}, segundos: null },
      { tipo: 'lead_form_submit', ruta: null, area: 'pacientes', titulo: null, datos: {}, segundos: null },
      { tipo: 'pagina', ruta: '/cursos/farmacologia', area: 'cursos', titulo: 'Título de /cursos/farmacologia', datos: { scroll: 80 }, segundos: 95 },
    ]);
    const { rows: [sesion] } = await app.db.query('SELECT entrada, area_entrada, salida, segundos FROM analitica_sesiones WHERE id = $1', [s]);
    expect(sesion).toEqual({ entrada: null, area_entrada: 'pacientes', salida: '/cursos/farmacologia', segundos: 95 });
    // Segundo lote de la misma visita: suma, no duplica.
    await enviar(app.client(), { s, v, p: true, e: [pagina('/ebooks')] }, UA_PC);
    const { rows: [despues] } = await app.db.query('SELECT paginas FROM analitica_sesiones WHERE id = $1', [s]);
    expect(despues.paginas).toBe(3);
    const { rows: [v2] } = await app.db.query('SELECT sesiones, paginas FROM analitica_visitantes WHERE id = $1', [v]);
    expect(v2).toEqual({ sesiones: 1, paginas: 3 });
  });

  it('con permiso y sesión del aula: el correo es el de la cuenta, aunque el formulario diga otro', async () => {
    const v = randomUUID();
    await enviar(participante, { s: randomUUID(), v, p: true, id: { correo: 'otro@prueba.co' }, e: [pagina('/aula'), { t: 'checkout_click', r: '/aula' }] });
    const { rows: [vis] } = await app.db.query('SELECT correo, correo_origen, user_id FROM analitica_visitantes WHERE id = $1', [v]);
    expect(vis.correo).toBe('estudiante@prueba.co');
    expect(vis.correo_origen).toBe('cuenta');
    expect(vis.user_id).toBeGreaterThan(0);
    // Sin permiso, la misma cuenta no deja rastro de quién es.
    const s = randomUUID();
    await enviar(participante, { s, p: false, e: [pagina('/aula')] });
    const { rows: [anon] } = await app.db.query('SELECT visitante_id, user_id FROM analitica_sesiones WHERE id = $1', [s]);
    expect(anon).toEqual({ visitante_id: null, user_id: null });
  });

  it('el panel es solo de administración', async () => {
    expect((await participante.get('/admin/analitica/resumen')).status).toBe(403);
    expect((await app.client().get('/admin/analitica/resumen')).status).toBe(401);
  });

  it('resumen, tráfico, comportamiento y embudo cuadran con lo recibido', async () => {
    const r = await admin.get('/admin/analitica/resumen?dias=7');
    expect(r.status).toBe(200);
    expect(r.data.actual.sesiones).toBe(4);
    expect(r.data.actual.paginas).toBe(7);
    expect(r.data.actual.con_permiso).toBe(2);
    expect(r.data.serie).toHaveLength(7);
    expect(r.data.serie.at(-1).sesiones).toBe(4);
    expect(r.data.enVivo.total).toBe(4);

    const t = await admin.get('/admin/analitica/trafico?dias=30');
    expect(t.status).toBe(200);
    const canales = Object.fromEntries(t.data.canales.map((c) => [c.clave, c.sesiones]));
    expect(canales).toEqual({ organico: 1, social: 1, directo: 2 });
    expect(t.data.paginas.find((p) => p.clave === '/salud/levotiroxina').vistas).toBe(1);
    expect(t.data.paginas.find((p) => p.clave === '/feliz-sin-tiroides').vistas).toBe(1);
    expect(t.data.paises.map((p) => p.clave)).toContain('PE');
    expect(t.data.porHora.reduce((a, b) => a + b, 0)).toBe(4);

    const c = await admin.get('/admin/analitica/comportamiento?dias=30&tipo=whatsapp_click');
    expect(c.status).toBe(200);
    expect(c.data.eventos.map((e) => e.clave).sort()).toEqual(['checkout_click', 'lead_form_submit', 'whatsapp_click']);
    expect(c.data.detalle.valores.origen).toEqual([{ valor: 'flotante', n: 1 }]);
    expect(c.data.recientes).toHaveLength(1);
    expect((await admin.get('/admin/analitica/comportamiento?tipo=MAL%20NOMBRE')).status).toBe(400);

    const e = await embudo(app.db, { dias: 30 });
    // El clic de WhatsApp de la visita anónima también es una acción clave.
    expect(e.pasos.map((p) => p.n).slice(0, 3)).toEqual([4, 3, 3]);
    expect(e.porCanal.find((x) => x.clave === 'social')).toMatchObject({ visitantes: 1, identificados: 1, acciones: 1 });

    const vivo = await admin.get('/admin/analitica/en-vivo');
    expect(vivo.data.total).toBe(4);
    expect(vivo.data.recientes.length).toBeGreaterThan(0);

    const sesiones = await admin.get('/admin/analitica/sesiones?dias=1&identificadas=1');
    expect(sesiones.data.sesiones.map((x) => x.correo).sort()).toEqual(['estudiante@prueba.co', 'lead@prueba.co']);
    const una = await admin.get(`/admin/analitica/sesiones/${sesiones.data.sesiones[0].id}`);
    expect(una.status).toBe(200);
    expect(una.data.eventos.length).toBeGreaterThan(0);
    expect((await admin.get('/admin/analitica/sesiones/no-existe')).status).toBe(404);
  });

  it('segmentos: CRM más navegación, con puntaje, CSV, etiquetas y guardado', async () => {
    await app.db.query(`INSERT INTO crm_contactos (correo, nombre, publico, perfiles, profesion, novedades, permiso_el, primera_vez_el, cuenta_aula, cursos_inscritos)
      VALUES ('lead@prueba.co', '=Lead Uno', 'paciente', ARRAY['paciente'], 'sin_dato', ARRAY['feliz-sin-tiroides'], NOW(), NOW(), false, 0),
             ('estudiante@prueba.co', 'Estela', 'profesional', ARRAY['profesional'], 'quimico_farmaceutico', '{}', NULL, NOW(), true, 1),
             ('sin-visitas@prueba.co', 'Sin Visitas', 'estudiante', ARRAY['estudiante'], 'sin_dato', '{}', NULL, NOW(), false, 0)`);

    const todos = await buscarPersonas(app.db, {});
    expect(todos.total).toBe(3);
    expect(todos.resumen).toMatchObject({ total: 3, aptos: 1, con_navegacion: 2 });
    // Puntaje: visitas ×4, páginas, acciones ×8, recencia y relación con el aula.
    expect(Object.fromEntries(todos.personas.map((p) => [p.correo, p.puntaje]))).toEqual({
      'estudiante@prueba.co': 41, 'lead@prueba.co': 31, 'sin-visitas@prueba.co': 0,
    });
    expect(todos.personas.map((p) => p.temperatura)).toEqual(['tibio', 'tibio', 'frio']);
    expect(todos.personas.find((p) => p.correo === 'estudiante@prueba.co').etapa).toBe('estudiante');

    const porArea = await admin.get(`/admin/analitica/personas?reglas=${encodeURIComponent(JSON.stringify({ areas: ['pacientes'] }))}`);
    expect(porArea.status).toBe(200);
    expect(porArea.data.personas.map((p) => p.correo)).toEqual(['lead@prueba.co']);

    const porEvento = await buscarPersonas(app.db, { evento: 'checkout_click' });
    expect(porEvento.personas.map((p) => p.correo)).toEqual(['estudiante@prueba.co']);
    expect((await buscarPersonas(app.db, { ruta: '/cursos' })).personas.map((p) => p.correo)).toEqual(['lead@prueba.co']);
    expect((await buscarPersonas(app.db, { conNavegacion: 'no' })).personas.map((p) => p.correo)).toEqual(['sin-visitas@prueba.co']);
    expect((await buscarPersonas(app.db, { canal: 'social', soloAptos: true })).total).toBe(1);
    expect((await buscarPersonas(app.db, { publico: 'profesional', profesion: 'quimico_farmaceutico' })).total).toBe(1);
    expect((await buscarPersonas(app.db, { temperatura: 'frio' })).personas.map((p) => p.correo)).toContain('sin-visitas@prueba.co');
    const sensible = await admin.get(`/admin/analitica/personas?reglas=${encodeURIComponent(JSON.stringify({ ruta: '/salud/levotiroxina' }))}`);
    expect(sensible.status).toBe(400);

    // CSV: cabecera, una fila por persona y sin fórmulas; queda en la bitácora.
    const { csv, filas } = await segmentoCsv(app.db, { areas: ['pacientes'] }, { nombre: 'Pacientes' });
    expect(filas).toBe(1);
    expect(csv.split('\n')[0]).toContain('correo');
    expect(csv).toContain("'=Lead Uno");
    const csvHttp = await admin.raw('GET', `/admin/analitica/personas.csv?reglas=${encodeURIComponent('{}')}`);
    expect(csvHttp.status).toBe(200);
    expect(csvHttp.headers.get('content-type')).toContain('text/csv');
    const { rows: bitacora } = await app.db.query("SELECT count(*)::int AS n FROM aula_audit_log WHERE action = 'analitica.exportar'");
    expect(bitacora[0].n).toBe(2);

    // Etiquetar en el CRM.
    const et = await admin.post('/admin/analitica/personas/etiquetar', { reglas: { minSesiones: 1 }, etiqueta: 'Navega Mucho' });
    expect(et.status).toBe(200);
    expect(et.data.etiquetados).toBe(2);
    const otra = await admin.post('/admin/analitica/personas/etiquetar', { reglas: JSON.stringify({ minSesiones: 1 }), etiqueta: 'navega mucho' });
    expect(otra.data).toMatchObject({ etiquetados: 0, yaTenian: 2 });
    expect((await admin.post('/admin/analitica/personas/etiquetar', { reglas: {}, etiqueta: '<script>' })).status).toBe(400);
    const { rows: tags } = await app.db.query("SELECT correo FROM crm_contactos WHERE etiquetas @> ARRAY['navega mucho'] ORDER BY correo");
    expect(tags.map((x) => x.correo)).toEqual(['estudiante@prueba.co', 'lead@prueba.co']);

    // Guardar, listar, contar, editar y borrar.
    const nuevo = await admin.post('/admin/analitica/segmentos', { nombre: 'Interesados en salud', reglas: { areas: ['pacientes'] } });
    expect(nuevo.status).toBe(201);
    expect(nuevo.data.ultimoConteo).toBe(1);
    expect((await admin.post('/admin/analitica/segmentos', { nombre: 'interesados en salud', reglas: {} })).status).toBe(400);
    const lista = await admin.get('/admin/analitica/segmentos');
    expect(lista.data.segmentos).toHaveLength(1);
    const editado = await admin.put(`/admin/analitica/segmentos/${nuevo.data.id}`, { nombre: 'Interesados en salud', reglas: { minSesiones: 1 } });
    expect(editado.data.ultimoConteo).toBe(2);
    expect((await admin.post(`/admin/analitica/segmentos/${nuevo.data.id}/contar`)).data.ultimoConteo).toBe(2);
    expect((await admin.del(`/admin/analitica/segmentos/${nuevo.data.id}`)).status).toBe(200);
    expect((await admin.get('/admin/analitica/segmentos')).data.segmentos).toHaveLength(0);

    const op = await admin.get('/admin/analitica/opciones');
    expect(op.status).toBe(200);
    expect(op.data.areas.pacientes.sensible).toBe(true);
    expect(op.data.etiquetas.map((x) => x.etiqueta)).toContain('navega mucho');
  });

  it('la ficha de una persona junta CRM, navegación y aula', async () => {
    const r = await admin.get('/admin/analitica/persona?correo=estudiante@prueba.co');
    expect(r.status).toBe(200);
    expect(r.data.contacto.nombre).toBe('Estela');
    expect(r.data.aula.first_name).toBe('Estela');
    expect(r.data.resumen.sesiones).toBe(1);
    expect(r.data.eventos.map((e) => e.clave)).toEqual(['checkout_click']);
    expect(r.data.linea.length).toBe(2);
    expect((await admin.get('/admin/analitica/persona?correo=nadie@nada.co')).status).toBe(404);
    const lead = await persona(app.db, { correo: 'lead@prueba.co' });
    expect(lead.areas.map((a) => a.clave).sort()).toEqual(['cursos', 'pacientes', 'tienda']);
    expect(lead.linea.every((e) => e.area !== 'pacientes' || e.ruta === null)).toBe(true);
  });

  it('borrar los datos de una persona borra su navegación', async () => {
    const { rows: [c] } = await app.db.query("SELECT id FROM crm_contactos WHERE correo = 'lead@prueba.co'");
    await suprimirContacto(app.db, c.id, { motivo: 'Pidió borrar sus datos por correo', borrarDatos: true });
    const { rows: [v] } = await app.db.query("SELECT count(*)::int AS n FROM analitica_visitantes WHERE correo = 'lead@prueba.co'");
    expect(v.n).toBe(0);
    const t = await trafico(app.db, { dias: 30 });
    expect(t.paginas.find((p) => p.clave === '/feliz-sin-tiroides').vistas).toBe(1);
    const r = await resumen(app.db, { dias: 7 });
    expect(r.actual.sesiones).toBe(4);
    expect(r.actual.con_permiso).toBe(1);
  });

  it('la depuración borra lo viejo y conserva el conteo diario', async () => {
    const s = randomUUID();
    await registrarLote(app.db, { s, e: [pagina('/viejo')] }, { agente: UA, now: new Date(ahora.getTime() - 400 * 86_400_000) });
    const antes = (await app.db.query('SELECT count(*)::int AS n FROM analitica_eventos')).rows[0].n;
    const r = await depurarAnalitica(app.db, { now: ahora, diasEventos: 180 });
    expect(r.eventos).toBe(1);
    expect(r.sesiones).toBe(0);
    expect((await app.db.query('SELECT count(*)::int AS n FROM analitica_eventos')).rows[0].n).toBe(antes - 1);
    const { rows: [dia] } = await app.db.query("SELECT vistas FROM analitica_paginas_dia WHERE ruta = '/viejo'");
    expect(dia.vistas).toBe(1);
  });
});
