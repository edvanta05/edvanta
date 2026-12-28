import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import express from 'express';
import { crearRutasPublicas } from '../routes/paginas-publicas.js';
import { diasDeRepaso } from '../lib/aula/perfil.js';
import { sinDatosPersonales } from '../lib/aula/comunidad.js';
import { pdfBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

let t;
let ahora = new Date('2027-01-12T15:00:00Z'); // martes
const gente = {};

async function entra(clave, datos) {
  const u = await seedUser(t.db, { email: `${clave}@prueba.co`, firstName: clave[0].toUpperCase() + clave.slice(1), lastName: 'Zapata', ...datos });
  const c = t.client();
  await c.login(u.email, u.password);
  gente[clave] = { id: Number(u.id), c };
}

beforeAll(async () => {
  t = await startTestApp({ now: () => ahora });
  for (const k of ['ana', 'beto', 'cata', 'dani', 'eli', 'fabi']) await entra(k);
  await entra('docente', { role: 'docente' });
  await entra('jefa', { role: 'admin' });
}, 120_000);
afterAll(() => t.close());

const c = (k) => gente[k].c;
const bien = (r, s = 200) => { expect(r.status, JSON.stringify(r.data)).toBe(s); return r.data; };

describe('datos que identifican a alguien', () => {
  it('rechaza documentos, correos, celulares e historias clínicas', () => {
    for (const malo of ['Paciente CC 1.020.333.444', 'cédula: 1020333444', 'escribe a ana@correo.com', 'mi cel 300 123 4567', 'HC: 889900']) {
      expect(() => sinDatosPersonales(malo), malo).toThrow();
    }
  });
  it('deja pasar texto clínico normal', () => {
    for (const bueno of ['TFG de 45 mL/min y HbA1c 8,2 %', 'Dosis de 500 mg cada 12 h en 2024', 'La historia clínica muestra 3 consultas', 'Resolución 1403 de 2007']) {
      expect(sinDatosPersonales(bueno)).toBe(bueno);
    }
  });
});

describe('acceso', () => {
  it('sin sesión no se entra a nada de la comunidad', async () => {
    const x = t.client();
    for (const ruta of ['/perfil', '/avisos', '/muro', '/salas', '/proyectos']) expect((await x.get(ruta)).status, ruta).toBe(401);
    expect((await x.get('/publicaciones')).status).toBe(200);
  });
  it('la administración de la comunidad es solo de administradores', async () => {
    expect((await c('ana').get('/admin/comunidad/proyectos')).status).toBe(403);
    expect((await c('docente').get('/admin/comunidad/reportes')).status).toBe(403);
  });
});

describe('perfil y semana', () => {
  it('un perfil sin activar se ve solo en lo básico', async () => {
    bien(await c('ana').put('/perfil', { titular: 'QF hospitalaria', ciudad: 'Cali', sobreMi: 'Trabajo en farmacia hospitalaria.' }));
    const basico = bien(await c('beto').get(`/perfil/${gente.ana.id}`));
    expect(basico).toMatchObject({ nombre: 'Ana Zapata', titular: 'QF hospitalaria', ciudad: 'Cali', limitado: true, sobreMi: '' });
    bien(await c('ana').put('/perfil', { visible: true }));
    const visto = bien(await c('beto').get(`/perfil/${gente.ana.id}`));
    expect(visto).toMatchObject({ nombre: 'Ana Zapata', titular: 'QF hospitalaria', ciudad: 'Cali', limitado: false, sobreMi: 'Trabajo en farmacia hospitalaria.' });
    expect(JSON.stringify(visto)).not.toContain('@');
  });

  it('elegir carrera marca su meta; las propias se agregan, marcan y quitan', async () => {
    let s = bien(await c('ana').get('/perfil/semana')).semana;
    expect(s.semana).toBe('2027-01-11');
    expect(s.items.find((i) => i.id === 'carrera').hecha).toBe(false);
    bien(await c('ana').put('/perfil', { carreraObjetivo: 'calidad' }));
    s = bien(await c('ana').post('/perfil/metas', { texto: 'Leer la guía de antibióticos' }), 201);
    expect(s.items.find((i) => i.id === 'carrera').hecha).toBe(true);
    const mia = s.items.find((i) => !i.automatica);
    expect((await c('beto').patch(`/perfil/metas/${mia.id}`, { hecha: true })).status).toBe(404);
    s = bien(await c('ana').patch(`/perfil/metas/${mia.id}`, { hecha: true }));
    expect(s.hechas).toBe(2);
    s = bien(await c('ana').del(`/perfil/metas/${mia.id}`));
    expect(s.items.some((i) => !i.automatica)).toBe(false);
    expect((await c('ana').put('/perfil', { carreraObjetivo: 'astronauta' })).status).toBe(400);
  });

  it('el repaso vuelve más tarde con cada acierto y no se adelanta el mismo día', async () => {
    expect([0, 1, 2, 3, 4, 5, 9].map(diasDeRepaso)).toEqual([1, 2, 4, 9, 20, 45, 45]);
    const q = { pregunta: 'seguridad-del-paciente/p1' };
    expect(bien(await c('ana').post('/perfil/repaso', { ...q, acierto: true })).proxima).toBe('2027-01-14');
    expect(bien(await c('ana').post('/perfil/repaso', { ...q, acierto: true })).proxima).toBe('2027-01-14');
    ahora = new Date('2027-01-14T15:00:00Z');
    expect(bien(await c('ana').get('/perfil/semana')).repaso.vencidas).toEqual([q.pregunta]);
    expect(bien(await c('ana').post('/perfil/repaso', { ...q, acierto: true })).proxima).toBe('2027-01-18');
    expect(bien(await c('ana').post('/perfil/repaso', { ...q, acierto: false })).proxima).toBe('2027-01-15');
    expect((await c('ana').post('/perfil/repaso', { pregunta: '<script>', acierto: true })).status).toBe(400);
  });
});

describe('muro', () => {
  let id;
  it('publica, reacciona, responde y avisa a quien publicó', async () => {
    const p = bien(await c('ana').post('/muro', { tipo: 'pregunta', area: 'calidad', cuerpo: '¿Cómo registran la cadena de frío?' }), 201);
    id = p.id;
    expect(p).toMatchObject({ sirve: 0, respuestas: 0, autor: { nombre: 'Ana Zapata', yo: true } });
    expect(bien(await c('beto').put(`/muro/${id}/sirve`, { activo: true }))).toMatchObject({ sirve: 1, meSirve: true });
    expect(bien(await c('beto').put(`/muro/${id}/sirve`, { activo: true })).sirve).toBe(1);
    const r = bien(await c('beto').post(`/muro/${id}/respuestas`, { cuerpo: 'Con registro cada 12 horas.' }), 201);
    expect(r.items[0].autor.nombre).toBe('Beto Z.');
    const avisos = bien(await c('ana').get('/avisos'));
    expect(avisos.sinLeer).toBe(1);
    expect(avisos.items[0].enlace).toBe(`/aula/muro?p=${id}`);
    expect(bien(await c('ana').post('/avisos/leidos', {})).sinLeer).toBe(0);
  });

  it('filtra por área y guardados', async () => {
    bien(await c('beto').put(`/muro/${id}/guardar`, { activo: true }));
    expect(bien(await c('beto').get('/muro?filtro=guardados')).items).toHaveLength(1);
    expect(bien(await c('cata').get('/muro?filtro=guardados')).items).toHaveLength(0);
    expect(bien(await c('cata').get('/muro?area=regulatorio')).items).toHaveLength(0);
    expect((await c('cata').get('/muro?area=otra')).status).toBe(400);
  });

  it('la encuesta muestra el reparto solo después de votar y admite cambiar el voto', async () => {
    const e = bien(await c('ana').post('/muro', { tipo: 'encuesta', area: 'empleabilidad', cuerpo: '¿Qué prefieren?', opciones: ['Hospital', 'Industria'] }), 201);
    expect(e.encuesta.opciones[0].votos).toBeNull();
    bien(await c('beto').put(`/muro/${e.id}/voto`, { opcion: 0 }));
    const tras = bien(await c('beto').put(`/muro/${e.id}/voto`, { opcion: 1 }));
    expect(tras.encuesta).toMatchObject({ total: 1, miVoto: 1 });
    expect(tras.encuesta.opciones.map((o) => o.votos)).toEqual([0, 1]);
    expect((await c('beto').put(`/muro/${e.id}/voto`, { opcion: 5 })).status).toBe(400);
    expect((await c('beto').put(`/muro/${id}/voto`, { opcion: 0 })).status).toBe(400);
  });

  it('no deja publicar datos de pacientes ni enlaces inseguros', async () => {
    const base = { tipo: 'caso', area: 'farmacia-clinica' };
    expect((await c('ana').post('/muro', { ...base, cuerpo: 'Paciente con CC 1020333444' })).status).toBe(400);
    expect((await c('ana').post('/muro', { ...base, tipo: 'recurso', cuerpo: 'Miren', enlace: 'javascript:alert(1)' })).status).toBe(400);
    expect((await c('ana').post('/muro', { ...base, tipo: 'recurso', cuerpo: 'Miren' })).status).toBe(400);
  });

  it('otro no puede retirar lo ajeno; el reporte llega a administración y se resuelve', async () => {
    expect((await c('beto').del(`/muro/${id}`)).status).toBe(404);
    bien(await c('cata').post(`/muro/${id}/reporte`, { motivo: 'No es del tema' }));
    const cola = bien(await c('jefa').get('/admin/comunidad/reportes')).reportes;
    expect(cola).toHaveLength(1);
    expect(cola[0]).toMatchObject({ tipo: 'muro', id, motivos: ['No es del tema'] });
    expect(bien(await c('jefa').post(`/admin/comunidad/reportes/muro/${id}`, { accion: 'retirar' })).reportes).toHaveLength(0);
    expect((await c('ana').get(`/muro/${id}`)).status).toBe(404);
  });
});

describe('salas de estudio', () => {
  let sala;
  it('vienen trece salas sin nadie dentro ni mensajes', async () => {
    const { items } = bien(await c('ana').get('/salas'));
    expect(items).toHaveLength(13);
    expect(items.every((s) => s.integrantes === 0 && !s.soyMiembro && s.imagen)).toBe(true);
  });

  it('solo los miembros ven lo que pasa dentro', async () => {
    sala = bien(await c('ana').post('/salas', { nombre: 'Preparo mi examen', area: 'calidad', descripcion: 'Estudiamos juntos' }), 201).id;
    expect((await c('beto').get(`/salas/${sala}`)).status).toBe(403);
    expect((await c('beto').get(`/salas/${sala}/mensajes`)).status).toBe(403);
    expect((await c('beto').post(`/salas/${sala}/mensajes`, { cuerpo: 'Hola' })).status).toBe(403);
    const v = bien(await c('beto').post(`/salas/${sala}/unirme`, {}));
    expect(v).toMatchObject({ integrantes: 2, soyMiembro: true, puedoOrganizar: false });
    expect((await c('beto').patch(`/salas/${sala}`, { meta: 'Otra' })).status).toBe(403);
    expect(bien(await c('ana').patch(`/salas/${sala}`, { meta: 'Terminar el módulo 2' })).meta).toBe('Terminar el módulo 2');
    expect((await c('cata').post('/salas', { nombre: 'preparo mi EXAMEN', area: 'calidad' })).status).toBe(400);
  });

  it('el chat entrega solo lo nuevo desde el último visto', async () => {
    const uno = bien(await c('ana').post(`/salas/${sala}/mensajes`, { cuerpo: 'Bienvenidos' }), 201);
    const dos = bien(await c('beto').post(`/salas/${sala}/mensajes`, { cuerpo: 'Gracias' }), 201);
    expect(bien(await c('ana').get(`/salas/${sala}/mensajes?despues=${uno.id}`)).items.map((m) => m.id)).toEqual([dos.id]);
    expect(bien(await c('ana').get(`/salas/${sala}/mensajes?canal=casos`)).items).toEqual([]);
    expect(bien(await c('ana').get(`/salas/${sala}`)).misAportes).toBe(1);
  });

  it('la respuesta correcta no viaja antes de responder y no se puede cambiar', async () => {
    const q = bien(await c('ana').post(`/salas/${sala}/mensajes`, { cuerpo: '¿Cuál va refrigerado?', opciones: ['Insulina', 'Losartán', 'Ácido fólico'], correcta: 0 }), 201);
    const antes = bien(await c('beto').get(`/salas/${sala}/mensajes`)).items.at(-1);
    expect(antes.pregunta).toMatchObject({ correcta: null, miRespuesta: null });
    expect(antes.pregunta.opciones[0].n).toBeNull();
    const r = bien(await c('beto').post(`/salas/${sala}/mensajes/${q.id}/respuesta`, { opcion: 1 }));
    expect(r.pregunta).toMatchObject({ correcta: 0, miRespuesta: 1, respuestas: 1 });
    expect(bien(await c('beto').post(`/salas/${sala}/mensajes/${q.id}/respuesta`, { opcion: 0 })).pregunta.miRespuesta).toBe(1);
    expect((await c('ana').post(`/salas/${sala}/mensajes`, { cuerpo: 'X', opciones: ['a', 'a', 'b'], correcta: 2 })).status).toBe(400);
  });

  it('sesiones: enlace conocido, aviso a la sala, asistencia y cancelación', async () => {
    const s = { titulo: 'Repaso de buenas prácticas', iniciaEl: '2027-01-20T00:00:00Z' };
    expect((await c('beto').post(`/salas/${sala}/sesiones`, { ...s, enlace: 'https://meet.google.com.malo.co/x' })).status).toBe(400);
    expect((await c('beto').post(`/salas/${sala}/sesiones`, { ...s, iniciaEl: '2026-01-01T00:00:00Z' })).status).toBe(400);
    const v = bien(await c('beto').post(`/salas/${sala}/sesiones`, { ...s, enlace: 'https://meet.google.com/abc-defg-hij' }), 201);
    expect(v.sesiones[0]).toMatchObject({ confirmados: 1, voy: true, puedoCancelar: true });
    expect(bien(await c('ana').get('/avisos')).items[0].titulo).toContain('Nueva sesión');
    const sid = v.sesiones[0].id;
    expect(bien(await c('ana').put(`/salas/${sala}/sesiones/${sid}/voy`, { voy: true })).sesiones[0].confirmados).toBe(2);
    expect(bien(await c('ana').get('/perfil/semana')).proximaSesion).toMatchObject({ salaId: sala, titulo: s.titulo });
    expect(bien(await c('beto').del(`/salas/${sala}/sesiones/${sid}`)).sesiones).toHaveLength(0);
  });

  it('los archivos los abren los miembros y nadie más', async () => {
    expect((await uploadFile(c('cata'), { purpose: 'sala', filename: 'a.pdf', bytes: pdfBytes(), extra: { salaId: sala } })).init.status).toBe(403);
    const { id } = await uploadFile(c('beto'), { purpose: 'sala', filename: 'resumen.pdf', bytes: pdfBytes(), extra: { salaId: sala } });
    expect((await c('ana').post(`/salas/${sala}/archivos`, { fileId: id })).status).toBe(404);
    const v = bien(await c('beto').post(`/salas/${sala}/archivos`, { fileId: id }), 201);
    expect(v.archivos[0].nombre).toBe('resumen.pdf');
    expect((await c('ana').raw('GET', `/files/${id}`)).status).toBe(200);
    expect((await c('cata').raw('GET', `/files/${id}`)).status).toBe(404);
    bien(await c('ana').del(`/salas/${sala}/archivos/${v.archivos[0].id}`));
    expect((await c('ana').raw('GET', `/files/${id}`)).status).toBe(404);
  });

  it('si se va quien organiza, hereda el siguiente', async () => {
    bien(await c('ana').post(`/salas/${sala}/salir`, {}));
    expect(bien(await c('beto').get(`/salas/${sala}`)).puedoOrganizar).toBe(true);
    expect((await c('ana').get(`/salas/${sala}`)).status).toBe(403);
  });
});

describe('salas de proyectos, de la idea a la publicación', () => {
  let id;
  const pr = (k) => c(k);
  const estado = async () => bien(await c('jefa').get(`/proyectos/${id}`)).estado;

  it('siete proyectos de Edvanta, uno con convocatoria abierta; pedir aviso y proponer', async () => {
    const { items } = bien(await c('ana').get('/proyectos'));
    expect(items).toHaveLength(7);
    expect(items.filter((p) => p.estado === 'convocatoria')).toHaveLength(1);
    expect(items.every((p) => p.autores === 0)).toBe(true);
    const proxima = items.find((p) => p.estado === 'proxima');
    bien(await c('ana').put(`/proyectos/${proxima.id}/avisarme`, { activo: true }));
    bien(await c('jefa').patch(`/admin/comunidad/proyectos/${proxima.id}`, { estado: 'convocatoria' }));
    expect(bien(await c('ana').get('/avisos')).items[0].titulo).toContain('convocatoria');
    const mias = bien(await c('ana').post('/proyectos', { tipo: 'guias', titulo: 'Guía de inhaladores', objetivo: 'Explicar la técnica de cada dispositivo' }), 201).items;
    expect(mias.some((p) => p.esMia && p.estado === 'propuesto')).toBe(true);
    expect(bien(await c('beto').get('/proyectos')).items.some((p) => p.titulo === 'Guía de inhaladores')).toBe(false);
  });

  it('el equipo lo arma administración con quien se inscribió', async () => {
    id = bien(await c('ana').get('/proyectos')).items.find((p) => p.estado === 'convocatoria').id;
    expect((await c('ana').get(`/proyectos/${id}`)).status).toBe(403);
    expect((await c('ana').post(`/proyectos/${id}/inscripcion`, { interes: 'autoria', area: 'Clínica' })).status).toBe(400);
    expect((await c('ana').post(`/proyectos/${id}/inscripcion`, { interes: 'autoria', area: 'Clínica', orcid: '12', autoriza: true })).status).toBe(400);
    for (const k of ['ana', 'beto', 'cata', 'dani', 'eli']) {
      bien(await c(k).post(`/proyectos/${id}/inscripcion`, { interes: 'autoria', area: 'Farmacia clínica', autoriza: true }), 201);
    }
    expect((await c('ana').post(`/proyectos/${id}/inscripcion`, { interes: 'autoria', area: 'Farmacia clínica', autoriza: true })).status).toBe(409);
    const asigna = (k, rol) => c('jefa').put(`/admin/comunidad/proyectos/${id}/equipo`, { userId: gente[k].id, rol });
    bien(await asigna('ana', 'lider')); bien(await asigna('beto', 'autor')); bien(await asigna('cata', 'autor'));
    bien(await asigna('dani', 'par')); bien(await asigna('eli', 'par'));
    expect((await asigna('beto', 'par')).status).toBe(400);
    expect((await asigna('fabi', 'clinica')).status).toBe(400);
    bien(await asigna('docente', 'clinica'));
    bien(await c('jefa').patch(`/admin/comunidad/proyectos/${id}`, { estado: 'borrador' }));
    expect((await c('fabi').get(`/proyectos/${id}`)).status).toBe(403);
  });

  it('no se envía a revisión hasta cumplir la lista completa', async () => {
    const v = bien(await pr('ana').get(`/proyectos/${id}`));
    expect(v.puedo).toMatchObject({ escribir: true, organizar: true });
    expect(v.requisitos.every((r) => r.ok)).toBe(false);
    expect((await pr('ana').post(`/proyectos/${id}/enviar`, {})).status).toBe(400);
    expect((await pr('dani').put(`/proyectos/${id}/secciones/pregunta`, { texto: 'Hola', version: 0 })).status).toBe(403);
  });

  it('dos personas no se pisan el texto', async () => {
    let v = bien(await pr('ana').put(`/proyectos/${id}/secciones/pregunta`, { texto: 'Primera', version: 0 }));
    expect(v.secciones[0]).toMatchObject({ version: 1, estado: 1, editadaPor: 'Ana Zapata' });
    expect((await pr('beto').put(`/proyectos/${id}/secciones/pregunta`, { texto: 'Encima', version: 0 })).status).toBe(409);
    v = bien(await pr('beto').put(`/proyectos/${id}/secciones/pregunta`, { texto: 'Primera y segunda', version: 1 }));
    expect(v.secciones[0].version).toBe(2);
  });

  it('la fuente la verifica otra persona', async () => {
    expect((await pr('ana').post(`/proyectos/${id}/fuentes`, { titulo: 'Sin DOI', doi: 'hola' })).status).toBe(400);
    let v;
    for (const n of [1, 2, 3]) v = bien(await pr('ana').post(`/proyectos/${id}/fuentes`, { titulo: `Fuente ${n}`, doi: `https://doi.org/10.1000/prueba${n}` }), 201);
    expect(v.fuentes[0].doi).toBe('10.1000/prueba1');
    expect((await pr('ana').post(`/proyectos/${id}/fuentes`, { titulo: 'Repetida', doi: '10.1000/PRUEBA1' })).status).toBe(409);
    for (const f of v.fuentes) {
      expect((await pr('ana').put(`/proyectos/${id}/fuentes/${f.id}/verificada`, { verificada: true })).status).toBe(403);
      v = bien(await pr('beto').put(`/proyectos/${id}/fuentes/${f.id}/verificada`, { verificada: true }));
    }
    expect(v.fuentes.every((f) => f.verificada)).toBe(true);
  });

  it('pares, cambios, revisión clínica, publicación y constancias', async () => {
    let v = bien(await pr('ana').get(`/proyectos/${id}`));
    for (const s of v.secciones) bien(await pr('ana').put(`/proyectos/${id}/secciones/${s.clave}`, { texto: `Texto de ${s.titulo}`, estado: 2, version: s.version }));
    bien(await pr('ana').put(`/proyectos/${id}/mi-aporte`, { aportes: [true, true, true, true], acepta: true }));
    bien(await pr('beto').put(`/proyectos/${id}/mi-aporte`, { aportes: [true, true, true, true], acepta: true }));
    bien(await pr('cata').put(`/proyectos/${id}/mi-aporte`, { aportes: [true, false, false, false], acepta: true }));
    v = bien(await pr('ana').patch(`/proyectos/${id}`, { usoIa: 'No usamos IA.', sinPacientes: true }));
    expect(v.requisitos.filter((r) => !r.ok)).toEqual([]);
    expect(bien(await pr('ana').post(`/proyectos/${id}/enviar`, {})).estado).toBe('revision_pares');
    expect((await pr('ana').put(`/proyectos/${id}/secciones/pregunta`, { texto: 'Tarde', version: 9 })).status).toBe(409);

    const aprueba = { decision: 'aprobar', lista: [0, 1, 2, 3, 4] };
    expect((await pr('ana').post(`/proyectos/${id}/revisiones`, aprueba)).status).toBe(403);
    expect((await pr('docente').post(`/proyectos/${id}/revisiones`, aprueba)).status).toBe(403);
    expect((await pr('dani').post(`/proyectos/${id}/revisiones`, { decision: 'aprobar', lista: [0] })).status).toBe(400);
    bien(await pr('dani').post(`/proyectos/${id}/revisiones`, { decision: 'cambios', comentarios: 'Aclaren el criterio de inclusión.' }), 201);
    expect(await estado()).toBe('borrador');

    v = bien(await pr('ana').get(`/proyectos/${id}`));
    const cambio = v.tareas.find((x) => x.esCambio);
    expect((await pr('ana').post(`/proyectos/${id}/enviar`, {})).status).toBe(400);
    expect((await pr('ana').del(`/proyectos/${id}/tareas/${cambio.id}`)).status).toBe(400);
    bien(await pr('ana').patch(`/proyectos/${id}/tareas/${cambio.id}`, { estado: 2 }));
    bien(await pr('ana').post(`/proyectos/${id}/enviar`, {}));
    bien(await pr('dani').post(`/proyectos/${id}/revisiones`, aprueba), 201);
    expect((await pr('dani').post(`/proyectos/${id}/revisiones`, aprueba)).status).toBe(409);
    expect(await estado()).toBe('revision_pares');
    bien(await pr('eli').post(`/proyectos/${id}/revisiones`, aprueba), 201);
    expect(await estado()).toBe('revision_clinica');
    v = bien(await pr('docente').post(`/proyectos/${id}/revisiones`, aprueba), 201);
    expect(v).toMatchObject({ estado: 'publicado', avance: 100 });
    const tipos = Object.fromEntries(v.constancias.map((x) => [x.titular.split(' ')[0], x.tipo]));
    expect(tipos).toEqual({ Ana: 'autoria', Beto: 'autoria', Cata: 'participacion', Dani: 'revision', Eli: 'revision', Docente: 'revision' });

    const publico = t.client();
    const [corto] = bien(await publico.get('/publicaciones')).items;
    const pub = bien(await publico.get(`/publicaciones/${corto.slug}`));
    expect(pub.autores.map((a) => a.nombre)).toEqual(['Ana Zapata', 'Beto Zapata']);
    expect(pub).toMatchObject({ agradecimientos: ['Cata Zapata'], revisionClinica: ['Docente Zapata'] });
    expect(pub.fuentes).toHaveLength(3);
    const cod = v.constancias[0].codigo;
    expect(bien(await publico.get(`/publicaciones/constancias/${cod.toLowerCase()}`)).tipo).toBe('autoria');
    expect((await publico.get('/publicaciones/constancias/EDP-0000-0000')).status).toBe(404);
    const mia = bien(await c('ana').get('/perfil')).constancias[0];
    bien(await c('ana').patch(`/perfil/constancias/${mia.codigo}`, { enPerfil: true }));
    expect((await c('beto').patch(`/perfil/constancias/${mia.codigo}`, { enPerfil: true })).status).toBe(404);
    expect(bien(await c('beto').get(`/perfil/${gente.ana.id}`)).constancias).toHaveLength(1);
  });

  it('la publicación tiene su página para buscadores y su sitemap', async () => {
    const plantilla = `<!DOCTYPE html><html><head><title>Edvanta</title><meta name="description" content="x" /><meta name="robots" content="index, follow" /><link rel="canonical" href="https://edvanta.test/" /><meta property="og:type" content="website" /></head><body><div id="root"></div></body></html>`;
    const app = express();
    app.use('/api', crearRutasPublicas({ db: t.db, sitio: 'https://edvanta.test', obtenerPlantilla: async () => plantilla }));
    const server = await new Promise((r) => { const s = app.listen(0, '127.0.0.1', () => r(s)); });
    const pide = async (ruta) => { const r = await fetch(`http://127.0.0.1:${server.address().port}/api${ruta}`, { redirect: 'manual' }); return { status: r.status, lugar: r.headers.get('location'), texto: await r.text() }; };
    try {
      const mapa = await pide('/sitemap-publicaciones.xml');
      const rutas = [...mapa.texto.matchAll(/<loc>https:\/\/edvanta\.test([^<]+)</g)].map((m) => m[1]);
      expect(rutas).toHaveLength(2);
      expect(rutas[0]).toBe('/publicaciones');
      const lista = await pide('/paginas/publicaciones');
      expect(lista.texto).toContain(`href="${rutas[1]}"`);
      const pag = await pide(`/paginas${rutas[1]}`);
      expect(pag.status).toBe(200);
      expect(pag.texto).toContain(`<link rel="canonical" href="https://edvanta.test${rutas[1]}"`);
      expect(pag.texto).toContain('og:type" content="article"');
      expect(pag.texto).toContain('Texto de Pregunta y objetivo');
      expect(pag.texto).toContain('Revisión clínica: Docente Zapata');
      expect(pag.texto).not.toContain('noindex');
      const datos = [...pag.texto.matchAll(/ld\+json" data-prerender>(.+?)<\/script>/g)].map((m) => JSON.parse(m[1]));
      expect(datos[0]).toMatchObject({ '@type': 'Article', author: [{ name: 'Ana Zapata' }, { name: 'Beto Zapata' }] });
      expect((await pide(`/paginas${rutas[1].toUpperCase().replace('/PUBLICACIONES', '/publicaciones')}`)).lugar).toBe(`https://edvanta.test${rutas[1]}`);
      const nada = await pide('/paginas/publicaciones/no-existe');
      expect(nada.status).toBe(404);
      expect(nada.texto).toContain('noindex');
    } finally { await new Promise((r) => server.close(r)); }
  });

  it('un proyecto sin publicar no se ve desde fuera', async () => {
    const otro = bien(await c('jefa').get('/admin/comunidad/proyectos')).proyectos.find((p) => p.estado === 'proxima');
    expect((await t.client().get(`/publicaciones/${otro.slug}`)).status).toBe(404);
  });
});

describe('freno a los envíos en serie', () => {
  it('el muro admite ocho publicaciones por hora', async () => {
    const codigos = [];
    for (let i = 0; i < 9; i += 1) codigos.push((await c('fabi').post('/muro', { tipo: 'pregunta', area: 'calidad', cuerpo: `Pregunta número ${i}` })).status);
    expect(codigos.filter((x) => x === 201)).toHaveLength(8);
    expect(codigos.at(-1)).toBe(429);
  });
});
