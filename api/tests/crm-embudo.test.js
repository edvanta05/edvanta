/**
 * El CRM del embudo y sus correos.
 *
 * Lo que importa: que cada registro llegue clasificado (público, interés,
 * temperatura y siguiente acción), que guarde de qué publicación vino,
 * que la persona reciba su enlace una sola vez, y que los correos no
 * digan nada inventado.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';
import { clasificarSolicitud } from '../lib/aula/clasificacion.js';
import { PLANTILLAS, armarCorreo, enviarCorreoEmbudo, plantillaDeRegistro } from '../lib/aula/correos-embudo.js';

describe('algoritmo de clasificación', () => {
  it('una asesoría con WhatsApp desde LinkedIn es caliente', () => {
    const c = clasificarSolicitud({ tipo: 'interes', referencia: 'unete-asesorias', whatsapp: '300 1234567', utmSource: 'linkedin', areas: ['Atención farmacéutica'] });
    expect(c).toMatchObject({ publico: 'profesional', interes: 'asesoria', puntaje: 60, temperatura: 'caliente' });
    expect(c.siguienteAccion).toMatch(/WhatsApp/);
  });

  it('un registro a cursos sin WhatsApp es frío y se le envía el curso para probarlo', () => {
    const c = clasificarSolicitud({ tipo: 'interes', referencia: 'unete-cursos', areas: ['Calidad y BPM'] });
    expect(c).toMatchObject({ interes: 'curso', puntaje: 20, temperatura: 'frio', segmento: 'Profesional · Calidad y BPM · Cursos' });
    expect(c.siguienteAccion).toMatch(/primera unidad/);
  });

  it('quien vuelve a escribir sube de temperatura', () => {
    const una = clasificarSolicitud({ tipo: 'interes', referencia: 'unete-guias', rol: 'quimico' });
    const tres = clasificarSolicitud({ tipo: 'interes', referencia: 'unete-guias', rol: 'quimico' }, { repeticiones: 2 });
    expect(tres.puntaje - una.puntaje).toBe(20);
    expect(una.temperatura).toBe('tibio');
    expect(tres.temperatura).toBe('caliente');
  });

  it('reconoce instituciones y pacientes', () => {
    expect(clasificarSolicitud({ tipo: 'propuesta', referencia: 'unete-instituciones', participantes: 40 }).publico).toBe('institucion');
    expect(clasificarSolicitud({ tipo: 'interes', referencia: 'unete-pacientes', rol: 'paciente' }).publico).toBe('paciente');
  });
});

// La «clase de la semana» solo existe con el contenido de una clase real.
const CLASE = { id: 1, titulo: 'Desviaciones', url: 'https://edvanta.co/aula/x', asunto: 'Una desviación', titular: 'Una desviación', texto: 'Lote detenido.' };

describe('correos del ciclo de vida', () => {
  const datos = { nombre: 'Laura Gómez', area: 'Calidad y BPM', curso: 'Gestión de calidad', fichaUrl: 'https://edvanta.co/curso-de-gestion-de-calidad', cursoUrl: 'https://edvanta.co/aula/curso-de-gestion-de-calidad', precio: 60000, institucion: 'Clínica Norte', siteUrl: 'https://edvanta.co', clase: CLASE };

  it('todas las plantillas se arman sin huecos', () => {
    for (const nombre of Object.keys(PLANTILLAS)) {
      const m = armarCorreo(nombre, datos);
      expect(m.subject, nombre).toBeTruthy();
      expect(m.html, nombre).not.toMatch(/undefined|NaN|\[object Object\]|\{\{/);
      expect(m.html, nombre).toContain('Tratamiento de datos');
    }
  });

  it('la bienvenida al curso ofrece WhatsApp y el certificado con su precio real', () => {
    const m = armarCorreo('bienvenida-curso', datos);
    expect(m.html).toContain('wa.me/573006332244');
    expect(m.html).toContain('COP 60.000');
  });

  it('las novedades llevan el enlace para darse de baja', () => {
    expect(armarCorreo('novedades', datos).html).toMatch(/Dejar de recibir estos correos/);
  });

  it('cada página de registro tiene su correo', () => {
    expect(plantillaDeRegistro({ publico: 'profesional', interes: 'curso' })).toBe('registro-profesional');
    expect(plantillaDeRegistro({ publico: 'profesional', interes: 'guia' })).toBe('registro-guia');
    expect(plantillaDeRegistro({ publico: 'paciente', interes: 'general' })).toBe('registro-paciente');
    expect(plantillaDeRegistro({ publico: 'institucion', interes: 'propuesta' })).toBe('registro-institucion');
    expect(plantillaDeRegistro({ publico: 'profesional', interes: 'asesoria' })).toBe('registro-asesoria');
  });
});

describe('registro desde una página /unete', () => {
  let t;
  let admin;
  const registro = {
    tipo: 'interes',
    referencia: 'unete-cursos',
    nombre: 'Laura Gómez',
    correo: 'laura@prueba.co',
    pais: 'Colombia',
    profesion: 'Química farmacéutica',
    rol: 'quimico',
    areas: ['Calidad y BPM'],
    aceptaTratamiento: true,
    origen: '/unete/cursos',
    utmSource: 'LinkedIn',
    utmCampaign: 'post calidad nov',
  };

  beforeAll(async () => {
    t = await startTestApp();
    const a = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    admin = t.client();
    await admin.login(a.email, a.password);
  });

  afterAll(async () => { await t.close(); });

  it('guarda la solicitud clasificada y con su origen', async () => {
    const r = await t.client().post('/solicitudes', registro);
    expect(r.status).toBe(201);
    const { rows } = await t.db.query('SELECT * FROM solicitudes WHERE id = $1', [r.data.id]);
    expect(rows[0]).toMatchObject({
      publico: 'profesional', interes: 'curso', temperatura: 'tibio', puntaje: 35,
      profesion: 'Química farmacéutica', pais: 'Colombia', utm_source: 'linkedin', utm_campaign: 'post-calidad-nov',
    });
  });

  it('le envía su enlace a los cursos una sola vez', async () => {
    const paraElla = t.mails.filter((m) => m.to === 'laura@prueba.co');
    expect(paraElla).toHaveLength(1);
    expect(paraElla[0].subject).toMatch(/aquí están tus cursos/);
    await t.client().post('/solicitudes', registro);
    expect(t.mails.filter((m) => m.to === 'laura@prueba.co')).toHaveLength(1);
  });

  it('administración filtra por temperatura y descarga el CRM', async () => {
    const lista = await admin.get('/admin/solicitudes?publico=profesional');
    expect(lista.status).toBe(200);
    expect(lista.data.solicitudes.length).toBeGreaterThanOrEqual(2);
    expect(lista.data.solicitudes[0].segmento).toBe('Profesional · Calidad y BPM · Cursos');
    expect(lista.data.porTemperatura).toBeTruthy();
    const csv = await admin.raw('GET', '/admin/solicitudes.csv');
    expect(csv.status).toBe(200);
    const texto = await csv.text();
    expect(texto).toMatch(/temperatura/);
    expect(texto).toContain('laura@prueba.co');
  });

  it('el CRM no es público', async () => {
    expect((await t.client().get('/admin/solicitudes.csv')).status).toBe(401);
  });

  it('un correo del embudo no sale dos veces', async () => {
    const mailer = { send: async () => true };
    const datos = { nombre: 'Ana', curso: 'X', cursoUrl: 'https://edvanta.co/aula', siteUrl: 'https://edvanta.co' };
    expect(await enviarCorreoEmbudo(t.db, mailer, { correo: 'Ana@prueba.co', plantilla: 'inscripcion-curso', clave: '7', datos })).toBe(true);
    expect(await enviarCorreoEmbudo(t.db, mailer, { correo: 'ana@prueba.co', plantilla: 'inscripcion-curso', clave: '7', datos })).toBe(false);
  });
});

describe('diseño de los correos (rediseño de dic-2026)', () => {
  const datos = { nombre: 'Laura', area: 'Calidad y BPM', curso: 'Gestión de calidad', fichaUrl: 'https://edvanta.co/curso-de-gestion-de-calidad', cursoUrl: 'https://edvanta.co/aula', precio: 60000, siteUrl: 'https://edvanta.co', clase: CLASE };

  it('todos los correos usan el mismo diseño: azul marino, logotipo en PNG, sin degradados', () => {
    for (const nombre of Object.keys(PLANTILLAS)) {
      const { html } = armarCorreo(nombre, datos);
      expect(html, nombre).toContain('#152D60');
      expect(html, nombre).not.toMatch(/linear-gradient|radial-gradient|box-shadow/);
      expect(html, nombre).toMatch(/https:\/\/edvanta\.co\/img\/correos\/logo-edvanta-(color|claro)\.png/);
    }
  });

  it('las cartas llevan la firma de Karla', () => {
    for (const nombre of ['registro-profesional', 'registro-guia', 'registro-asesoria', 'bienvenida-comunidad', 'bienvenida-curso', 'novedades']) {
      expect(armarCorreo(nombre, datos).html, nombre).toContain('Karla Hernández');
    }
  });

  it('todos los correos ofrecen estudiar con certificado y escribir por WhatsApp', () => {
    for (const nombre of Object.keys(PLANTILLAS)) {
      const { html } = armarCorreo(nombre, datos);
      expect(html, nombre).toContain('Tus opciones con Edvanta');
      expect(html, nombre).toMatch(/certificado/i);
      expect(html, nombre).toContain('wa.me/573006332244');
    }
  });

  it('el precio de 60.000 nunca se anuncia sin su condición de los primeros 7 días o su fecha', () => {
    for (const nombre of Object.keys(PLANTILLAS)) {
      const { html } = armarCorreo(nombre, datos);
      const texto = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      for (const m of texto.matchAll(/COP 60\.000[^.]{0,160}/g)) {
        expect(m[0], nombre).toMatch(/7 días|hasta el|Colombia|un solo pago/);
      }
    }
  });

  it('el estilo es propio: ningún correo nombra o imita a una universidad real', () => {
    for (const nombre of Object.keys(PLANTILLAS)) {
      expect(armarCorreo(nombre, datos).html, nombre).not.toMatch(/harvard|stanford|oxford|yale|veritas|crimson/i);
    }
  });
});

describe('la baja se respeta en los correos automáticos', () => {
  const datos = { nombre: 'Laura', curso: 'Curso', cursoUrl: 'https://edvanta.co/aula/x', pagarUrl: 'https://edvanta.co/aula/x/certificado', certificadoUrl: 'https://edvanta.co/aula/x/certificado', siteUrl: 'https://edvanta.co', bajaUrl: 'https://api.edvanta.co/api/correos/baja?i=1&t=x' };
  const VENTA = ['certificado-por-vencer', 'recordatorio-curso', 'reactivacion-curso', 'curso-completado', 'pago-pendiente'];

  it('los que invitan a pagar o a volver llevan enlace de baja; la inscripción y el certificado no', () => {
    for (const p of VENTA) {
      const m = armarCorreo(p, datos);
      expect(m.html, p).toContain('Dejar de recibir estos correos');
      expect(m.html, p).not.toContain('pediste novedades');
      expect(m.headers['List-Unsubscribe'], p).toContain('/api/correos/baja');
    }
    for (const p of ['inscripcion-curso', 'certificado-emitido', 'certificado-pagado']) expect(armarCorreo(p, datos).html, p).not.toContain('Dejar de recibir estos correos');
  });

  it('no salen a quien se dio de baja; los de su curso sí', async () => {
    const enviados = [];
    const db = { query: async (sql) => ({ rows: /INSERT INTO embudo_correos/.test(sql) ? [{ id: 1 }] : /FROM correos_bajas/.test(sql) ? [{}] : [] }) };
    const mailer = { send: async (m) => { enviados.push(m.subject); return true; } };
    const aula = {};
    for (const plantilla of VENTA) expect(await enviarCorreoEmbudo(db, mailer, { correo: 'baja@x.co', plantilla, datos: { ...datos, aula } }), plantilla).toBe(false);
    expect(enviados).toHaveLength(0);
    expect(await enviarCorreoEmbudo(db, mailer, { correo: 'baja@x.co', plantilla: 'certificado-pagado', datos: { ...datos, aula } })).toBe(true);
  });
});
