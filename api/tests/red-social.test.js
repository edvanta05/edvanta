import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { consejosDe } from '../lib/aula/red.js';
import { diversificar, interesesDe, puntuar } from '../lib/aula/feed.js';
import { pdfBytes, pngBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

let t;
let ahora = new Date('2027-03-09T15:00:00Z'); // martes
const gente = {};
const pasa = (horas) => { ahora = new Date(ahora.getTime() + horas * 3_600_000); };

async function entra(clave, datos) {
  const u = await seedUser(t.db, { email: `${clave}@red.co`, firstName: clave[0].toUpperCase() + clave.slice(1), lastName: 'Rojas', ...datos });
  const c = t.client();
  await c.login(u.email, u.password);
  gente[clave] = { id: Number(u.id), c };
}

beforeAll(async () => {
  t = await startTestApp({ now: () => ahora });
  for (const k of ['ana', 'beto', 'cata', 'dani', 'eli']) await entra(k);
  await entra('jefa', { role: 'admin' });
}, 120_000);
afterAll(() => t.close());

const c = (k) => gente[k].c;
const bien = (r, s = 200) => { expect(r.status, JSON.stringify(r.data)).toBe(s); return r.data; };
const foto = (k, nombre = 'foto.png') => uploadFile(c(k), { purpose: 'muro', filename: nombre, bytes: pngBytes(400) });

// ─── El algoritmo, sin base ────────────────────────────────

const base = {
  id: 1, user_id: 2, tipo: 'publicacion', area: 'calidad', created_at: '2027-03-09T14:00:00Z', resuelta_por: null, autor_rol: 'participant',
  reacciones: 0, guardados: 0, comentarios: 0, compartidos: 0, vistas: 20, aperturas: 0, recientes: 0, imagenes: 0, pdfs: 0,
  previas_autor: 10, sigo: false, me_sigue: false, mi_vista: null, reaccione: false, comente: false,
};
const ctx = (cambios = {}) => ({ yo: 99, afinidad: new Map(), salasComunes: new Map(), autoresOcultos: new Map(), intereses: {}, ...cambios });
const ya = new Date('2027-03-09T15:00:00Z').getTime();
const p = (cambios, contexto = ctx()) => puntuar({ ...base, ...cambios }, contexto, ya);

describe('el algoritmo «Para ti»', () => {
  it('lo reciente le gana a lo viejo y lo muy viejo conserva un piso', () => {
    const nueva = p({});
    const vieja = p({ created_at: '2027-03-06T15:00:00Z' });
    const antigua = p({ created_at: '2027-01-01T15:00:00Z' });
    expect(nueva.puntos).toBeGreaterThan(vieja.puntos);
    expect(antigua.partes.frescura).toBeCloseTo(0.12, 2);
  });

  it('la calidad usa un previo: pocas vistas no bastan para ganar', () => {
    const suerte = p({ reacciones: 3, vistas: 3 });
    const solida = p({ reacciones: 40, comentarios: 10, vistas: 200 });
    expect(solida.partes.calidad).toBeGreaterThan(suerte.partes.calidad);
    expect(p({ reacciones: 1000, vistas: 1 }).partes.calidad).toBe(4);
  });

  it('a quien sigues, con quien conversas y tus áreas suben; lo que ocultas baja', () => {
    expect(p({ sigo: true }).motivo).toBe('sigues');
    expect(p({ sigo: true }).puntos).toBeGreaterThan(p({}).puntos);
    expect(p({}, ctx({ afinidad: new Map([[2, 5]]) })).puntos).toBeGreaterThan(p({}).puntos);
    expect(p({}, ctx({ autoresOcultos: new Map([[2, 1]]) })).puntos).toBeCloseTo(p({}).puntos / 2, 6);
    const intereses = { calidad: 1, regulatorio: 0.1 };
    expect(p({}, ctx({ intereses })).puntos).toBeGreaterThan(p({ area: 'regulatorio' }, ctx({ intereses })).puntos);
    expect(p({}, ctx({ intereses })).motivo).toBe('interes');
  });

  it('una pregunta sin respuesta sube y una persona nueva recibe distribución', () => {
    const q = p({ tipo: 'pregunta' });
    expect(q.motivo).toBe('pregunta');
    expect(q.partes.ayuda).toBe(1.6);
    expect(p({ tipo: 'pregunta', comentarios: 2 }).partes.ayuda).toBe(1.15);
    expect(p({ tipo: 'pregunta', resuelta_por: 7 }).partes.ayuda).toBe(1);
    expect(p({ previas_autor: 0 }).motivo).toBe('nuevo');
    expect(p({ vistas: 1 }).partes.arranque).toBe(1.25);
  });

  it('lo ya visto baja, y más si ya respondiste', () => {
    expect(p({ mi_vista: '2027-03-09T14:30:00Z' }).partes.visto).toBe(0.4);
    expect(p({ mi_vista: '2027-03-09T14:30:00Z', comente: true }).partes.visto).toBe(0.15);
  });

  it('lo propio recién publicado va arriba un rato', () => {
    expect(p({ user_id: 99, created_at: '2027-03-09T14:55:00Z' }).motivo).toBe('propia');
    expect(p({ user_id: 99 }).partes.mio).toBe(0.5);
  });

  it('nadie acapara la pantalla', () => {
    const lista = [
      { id: 1, autor: 'a', area: 'x', puntos: 100 }, { id: 2, autor: 'a', area: 'x', puntos: 99 }, { id: 3, autor: 'a', area: 'x', puntos: 98 },
      { id: 4, autor: 'b', area: 'y', puntos: 60 }, { id: 5, autor: 'c', area: 'z', puntos: 55 },
    ];
    expect(diversificar(lista).map((x) => x.id)).toEqual([1, 4, 5, 2, 3]);
  });

  it('el interés se normaliza y sin señales no hay preferencia', () => {
    expect(interesesDe({ calidad: 6, regulatorio: 3, otra: -2 })).toEqual({ calidad: 1, regulatorio: 0.5, otra: 0 });
    expect(interesesDe({})).toEqual({});
  });

  it('los consejos se callan sin datos suficientes', () => {
    const vacio = { formatos: [], horas: Array.from({ length: 24 }, (_, h) => ({ hora: h, vistas: 0 })), dias: [], racha: { semanas: 0, estaSemana: false }, diasSinPublicar: null, resueltas: 0 };
    expect(consejosDe({ ...vacio, totalPublicaciones: 0 }).map((x) => x.clave)).toEqual(['primera']);
    expect(consejosDe({ ...vacio, totalPublicaciones: 1 })).toEqual([]);
    const conFotos = consejosDe({
      ...vacio,
      totalPublicaciones: 4,
      formatos: [{ formato: 'texto', publicaciones: 2, interaccionesMedia: 2 }, { formato: 'foto', publicaciones: 2, interaccionesMedia: 3 }],
    });
    expect(conFotos[0].texto).toContain('50 % más');
  });
});

// ─── Con la API ─────────────────────────────────────────────

describe('publicar con fotos, PDF y fondo', () => {
  let conFotos;
  it('fotos: las ve cualquiera con sesión una vez publicadas, antes solo quien las subió', async () => {
    const a = await foto('ana', 'congreso.png');
    const b = await foto('ana', 'poster.png');
    expect((await c('beto').raw('GET', `/files/${a.id}`)).status).toBe(404);
    expect((await c('ana').raw('GET', `/files/${a.id}`)).status).toBe(200);
    conFotos = bien(await c('ana').post('/muro', { adjuntos: [{ fileId: a.id, alt: 'Auditorio del congreso' }, { fileId: b.id }] }), 201);
    expect(conFotos).toMatchObject({ tipo: 'publicacion', area: 'general', cuerpo: '' });
    expect(conFotos.adjuntos.map((x) => [x.clase, x.nombre, x.alt])).toEqual([['imagen', 'congreso.png', 'Auditorio del congreso'], ['imagen', 'poster.png', '']]);
    const r = await c('beto').raw('GET', `/files/${a.id}`);
    expect(r.status).toBe(200);
    expect(r.headers.get('cache-control')).toContain('max-age');
    expect((await c('beto').post('/muro', { cuerpo: 'Robo la foto', adjuntos: [{ fileId: a.id }] })).status).toBe(400);
    expect((await c('ana').post('/muro', { cuerpo: 'Otra vez', adjuntos: [{ fileId: a.id }] })).status).toBe(400);
  });

  it('un PDF va solo, y una encuesta no lleva adjuntos', async () => {
    const pdf = await uploadFile(c('beto'), { purpose: 'muro', filename: 'resumen.pdf', bytes: pdfBytes() });
    const img = await foto('beto');
    expect((await c('beto').post('/muro', { cuerpo: 'Mezcla', adjuntos: [{ fileId: pdf.id }, { fileId: img.id }] })).status).toBe(400);
    expect((await c('beto').post('/muro', { tipo: 'encuesta', area: 'calidad', cuerpo: '¿Sí?', opciones: ['a', 'b'], adjuntos: [{ fileId: pdf.id }] })).status).toBe(400);
    const recurso = bien(await c('beto').post('/muro', { tipo: 'recurso', area: 'calidad', cuerpo: 'Mi resumen de BPM', adjuntos: [{ fileId: pdf.id }] }), 201);
    expect(recurso.adjuntos[0]).toMatchObject({ clase: 'pdf', nombre: 'resumen.pdf' });
    expect((await uploadFile(c('beto'), { purpose: 'muro', filename: 'clase.docx', bytes: pdfBytes() })).init.status).toBe(400);
  });

  it('el fondo de color es para texto corto y sin adjuntos', async () => {
    const corta = bien(await c('cata').post('/muro', { cuerpo: '¡Aprobé el examen de BPM!', fondo: 'menta' }), 201);
    expect(corta.fondo).toBe('menta');
    expect((await c('cata').post('/muro', { cuerpo: 'x'.repeat(201), fondo: 'menta' })).status).toBe(400);
    expect((await c('cata').post('/muro', { cuerpo: 'Hola a todos', fondo: 'neón' })).status).toBe(400);
    expect((await c('cata').post('/muro', { tipo: 'pregunta', area: 'calidad', cuerpo: '¿Quién va?', fondo: 'menta' })).status).toBe(400);
    expect((await c('cata').post('/muro', {})).status).toBe(400);
  });

  it('se edita lo propio y queda marcado', async () => {
    expect((await c('beto').patch(`/muro/${conFotos.id}`, { cuerpo: 'No es mío' })).status).toBe(403);
    const e = bien(await c('ana').patch(`/muro/${conFotos.id}`, { cuerpo: 'Así se vio el congreso' }));
    expect(e.cuerpo).toBe('Así se vio el congreso');
    expect(e.editadaEl).toBeTruthy();
    expect((await c('ana').patch(`/muro/${conFotos.id}`, { cuerpo: 'Escríbeme a ana@correo.com' })).status).toBe(400);
  });
});

describe('reacciones, hilos y respuestas que resuelven', () => {
  let pregunta;
  it('una reacción por persona; la nueva reemplaza a la anterior', async () => {
    pregunta = bien(await c('ana').post('/muro', { tipo: 'pregunta', area: 'calidad', cuerpo: '¿Cada cuánto calibran las balanzas?' }), 201);
    bien(await c('beto').put(`/muro/${pregunta.id}/reaccion`, { tipo: 'interesante', activo: true }));
    const v = bien(await c('beto').put(`/muro/${pregunta.id}/reaccion`, { tipo: 'aprendi', activo: true }));
    expect(v.reacciones).toMatchObject({ total: 1, mia: 'aprendi' });
    expect(v.reacciones.tipos).toMatchObject({ interesante: 0, aprendi: 1 });
    bien(await c('beto').put(`/muro/${pregunta.id}/guardar`, { activo: true }));
    expect(bien(await c('beto').get(`/muro/${pregunta.id}`))).toMatchObject({ guardado: true, reacciones: { total: 1 } });
    expect((await c('beto').put(`/muro/${pregunta.id}/reaccion`, { tipo: 'meenoja', activo: true })).status).toBe(400);
    const sirve = bien(await c('cata').put(`/muro/${pregunta.id}/sirve`, { activo: true }));
    expect(sirve).toMatchObject({ sirve: 1, reacciones: { total: 2 } });
  });

  it('las respuestas van en un solo nivel de hilo y avisan a quien comentó', async () => {
    let { items } = bien(await c('beto').post(`/muro/${pregunta.id}/respuestas`, { cuerpo: 'Cada seis meses.' }), 201);
    const arriba = items[0];
    ({ items } = bien(await c('cata').post(`/muro/${pregunta.id}/respuestas`, { cuerpo: '¿Con patrón certificado?', respuestaA: arriba.id }), 201));
    const hija = items.find((x) => x.respuestaA === arriba.id);
    ({ items } = bien(await c('dani').post(`/muro/${pregunta.id}/respuestas`, { cuerpo: 'Sí, siempre.', respuestaA: hija.id }), 201));
    expect(items.filter((x) => x.respuestaA === arriba.id)).toHaveLength(2);
    const avisos = bien(await c('beto').get('/avisos'));
    expect(avisos.items.some((a) => a.titulo === 'Contestaron tu comentario')).toBe(true);
    ({ items } = bien(await c('ana').put(`/muro/respuestas/${arriba.id}/sirve`, { activo: true })));
    expect(items.find((x) => x.id === arriba.id)).toMatchObject({ sirve: 1, meSirve: true });
  });

  it('quien preguntó marca la respuesta que resolvió; la persona que respondió se entera', async () => {
    const { items } = bien(await c('ana').get(`/muro/${pregunta.id}/respuestas`));
    const deBeto = items.find((x) => x.autor.nombre.startsWith('Beto'));
    expect((await c('beto').put(`/muro/${pregunta.id}/resuelta`, { respuestaId: deBeto.id })).status).toBe(403);
    const v = bien(await c('ana').put(`/muro/${pregunta.id}/resuelta`, { respuestaId: deBeto.id }));
    expect(v.resuelta).toBe(true);
    expect(bien(await c('beto').get('/avisos')).items[0].titulo).toBe('Tu respuesta resolvió una pregunta');
    expect(bien(await c('ana').get(`/muro/${pregunta.id}/respuestas`)).items.find((x) => x.id === deBeto.id).laQueResolvio).toBe(true);
  });

  it('al llegar a tres reacciones, quien publicó recibe un aviso con sus estadísticas', async () => {
    bien(await c('dani').put(`/muro/${pregunta.id}/reaccion`, { tipo: 'apoyo', activo: true }));
    const aviso = bien(await c('ana').get('/avisos')).items.find((a) => a.titulo.includes('3 reacciones'));
    expect(aviso.enlace).toBe(`/aula/muro/estadisticas?p=${pregunta.id}`);
    // Quitar y volver a poner no repite el aviso.
    bien(await c('dani').put(`/muro/${pregunta.id}/reaccion`, { tipo: 'apoyo', activo: false }));
    bien(await c('dani').put(`/muro/${pregunta.id}/reaccion`, { tipo: 'apoyo', activo: true }));
    expect(bien(await c('ana').get('/avisos')).items.filter((a) => a.titulo.includes('3 reacciones'))).toHaveLength(1);
  });
});

describe('compartir', () => {
  it('se comparte con comentario, se avisa y compartir lo compartido apunta al original', async () => {
    const original = bien(await c('dani').post('/muro', { area: 'regulatorio', cuerpo: 'Resumen de la nueva resolución de etiquetado.' }), 201);
    const s1 = bien(await c('eli').post('/muro', { cuerpo: 'Muy útil para quien hace registros.', compartir: original.id }), 201);
    expect(s1.compartida).toMatchObject({ id: original.id, cuerpo: original.cuerpo });
    const s2 = bien(await c('beto').post('/muro', { compartir: s1.id }), 201);
    expect(s2.compartida.id).toBe(original.id);
    expect(bien(await c('dani').get(`/muro/${original.id}`)).compartidos).toBe(2);
    expect(bien(await c('dani').get('/avisos')).items[0].titulo).toBe('Compartieron tu publicación');
    expect((await c('beto').post('/muro', { tipo: 'pregunta', cuerpo: '¿?', compartir: original.id })).status).toBe(400);
    bien(await c('dani').del(`/muro/${original.id}`));
    expect(bien(await c('eli').get(`/muro/${s1.id}`)).compartida).toEqual({ id: original.id, retirada: true });
  });
});

describe('seguir y el muro «Siguiendo»', () => {
  it('seguir avisa una sola vez y alimenta «Siguiendo»', async () => {
    expect((await c('eli').put(`/red/seguir/${gente.eli.id}`, { activo: true })).status).toBe(400);
    let r = bien(await c('eli').put(`/red/seguir/${gente.cata.id}`, { activo: true }));
    expect(r).toMatchObject({ seguidores: 1, loSigo: true });
    bien(await c('eli').put(`/red/seguir/${gente.cata.id}`, { activo: false }));
    r = bien(await c('eli').put(`/red/seguir/${gente.cata.id}`, { activo: true }));
    expect(bien(await c('cata').get('/avisos')).items.filter((a) => a.titulo.includes('empezó a seguirte'))).toHaveLength(1);
    const { items } = bien(await c('eli').get('/muro?orden=siguiendo'));
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((x) => x.autor.nombre.startsWith('Cata') || x.autor.yo)).toBe(true);
    expect(items.every((x) => x.autor.yo || x.sigoAutor)).toBe(true);
  });

  it('el perfil de un colega trae su red; sugerencias solo con perfil visible', async () => {
    bien(await c('cata').put('/perfil', { visible: true, titular: 'QF en planta', carreraObjetivo: 'calidad' }));
    bien(await c('dani').put('/perfil', { visible: true, carreraObjetivo: 'calidad' }));
    const perfil = bien(await c('eli').get(`/perfil/${gente.cata.id}`));
    expect(perfil.red).toMatchObject({ seguidores: 1, loSigo: true });
    bien(await c('beto').put('/perfil', { carreraObjetivo: 'calidad' }));
    const { items } = bien(await c('beto').get('/red/sugerencias'));
    expect(items.map((x) => x.nombre).sort()).toEqual(['Cata Rojas', 'Dani Rojas']);
    expect(items.find((x) => x.nombre === 'Cata Rojas').motivo).toMatch(/Interactuó|Calidad/);
    expect(JSON.stringify(items)).not.toContain('@');
  });

  it('la actividad de alguien se lista solo si dejó ver su perfil', async () => {
    const deCata = bien(await c('dani').get(`/muro?autor=${gente.cata.id}`));
    expect(deCata.items.every((x) => x.autor.id === gente.cata.id)).toBe(true);
    expect((await c('dani').get(`/muro?autor=${gente.beto.id}`)).status).toBe(404);
    expect((await c('beto').get(`/muro?autor=${gente.beto.id}`)).status).toBe(200);
    expect((await c('jefa').get(`/muro?autor=${gente.beto.id}`)).status).toBe(200);
  });
});

describe('vistas, «Para ti» y estadísticas', () => {
  let nueva;
  it('las vistas no cuentan lo propio y una segunda impresión exige media hora', async () => {
    nueva = bien(await c('eli').post('/muro', { tipo: 'pregunta', area: 'calidad', cuerpo: '¿Cómo validan una limpieza?' }), 201);
    expect(bien(await c('eli').post('/muro/vistas', { ids: [nueva.id] })).anotadas).toBe(0);
    bien(await c('ana').post('/muro/vistas', { ids: [nueva.id, 999999], origen: 'para-ti' }));
    bien(await c('ana').post('/muro/vistas', { ids: [nueva.id], origen: 'para-ti' }));
    let s = bien(await c('eli').get(`/muro/${nueva.id}/estadisticas`));
    expect(s).toMatchObject({ alcance: 1, impresiones: 1 });
    pasa(1);
    bien(await c('ana').post('/muro/vistas', { ids: [nueva.id] }));
    bien(await c('ana').post(`/muro/${nueva.id}/apertura`));
    s = bien(await c('eli').get(`/muro/${nueva.id}/estadisticas`));
    expect(s).toMatchObject({ alcance: 1, impresiones: 2, aperturas: 1, origen: { 'para-ti': 1 } });
    expect(s.audiencia).toBeNull();
    expect((await c('ana').get(`/muro/${nueva.id}/estadisticas`)).status).toBe(403);
    expect((await c('jefa').get(`/muro/${nueva.id}/estadisticas`)).status).toBe(200);
  });

  it('«Para ti» explica el motivo, sube la pregunta sin respuesta, respeta lo oculto y pagina sin repetir', async () => {
    const primera = bien(await c('beto').get('/muro?orden=para-ti'));
    expect(primera.orden).toBe('para-ti');
    const laPregunta = primera.items.find((x) => x.id === nueva.id);
    expect(laPregunta.motivo).toBe('pregunta');
    const posicion = primera.items.findIndex((x) => x.id === nueva.id);
    expect(posicion).toBeLessThan(3);
    bien(await c('beto').put(`/muro/${nueva.id}/ocultar`, { activo: true }));
    const otra = bien(await c('beto').get('/muro?orden=para-ti'));
    expect(otra.items.some((x) => x.id === nueva.id)).toBe(false);
    expect(bien(await c('beto').get('/muro')).items.some((x) => x.id === nueva.id)).toBe(false);
    expect((await c('eli').put(`/muro/${nueva.id}/ocultar`, { activo: true })).status).toBe(400);

    // Suficientes publicaciones para dos páginas.
    for (let i = 0; i < 8; i += 1) bien(await c('dani').post('/muro', { area: 'calidad', cuerpo: `Nota de estudio número ${i}` }), 201);
    for (let i = 0; i < 8; i += 1) bien(await c('ana').post('/muro', { area: 'farmacia-clinica', cuerpo: `Apunte clínico número ${i}` }), 201);
    const p1 = bien(await c('cata').get('/muro?orden=para-ti'));
    expect(p1.items).toHaveLength(15);
    expect(p1.siguiente).toMatch(/^1\.\d+$/);
    const p2 = bien(await c('cata').get(`/muro?orden=para-ti&cursor=${p1.siguiente}`));
    const ids = [...p1.items, ...p2.items].map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    // Nadie ocupa tres lugares seguidos al principio.
    const autores = p1.items.slice(0, 6).map((x) => x.autor.id);
    expect(autores.some((a, i) => i >= 2 && a === autores[i - 1] && a === autores[i - 2])).toBe(false);
    expect((await c('cata').get('/muro?orden=todo')).status).toBe(400);
    expect(bien(await c('cata').get(`/muro/nuevas?despues=${p1.items.at(-1).id}`)).nuevas).toBeGreaterThanOrEqual(0);
  });

  it('el tablero de quien publica compara con el periodo anterior y da consejos con datos', async () => {
    const s = bien(await c('ana').get('/muro/estadisticas?dias=7'));
    expect(s.periodo.dias).toBe(7);
    expect(s.serie).toHaveLength(7);
    expect(s.resumen.publicaciones).toBeGreaterThan(0);
    expect(s.resumen.interacciones).toBeGreaterThan(0);
    expect(s.reacciones).toHaveProperty('aprendi');
    expect(s.mejores[0].interacciones).toBeGreaterThan(0);
    expect(s.racha).toMatchObject({ semanas: 1, estaSemana: true });
    expect(Array.isArray(s.consejos)).toBe(true);
    expect((await c('ana').get('/muro/estadisticas?dias=3')).status).toBe(400);
    const b = bien(await c('beto').get('/muro/estadisticas'));
    expect(b.resueltas).toBe(1);
    expect(b.consejos.some((x) => x.clave === 'resueltas')).toBe(true);
  });

  it('el inicio de la red trae lo que invita a participar', async () => {
    const i = bien(await c('cata').get('/red/inicio'));
    expect(i.yo).toMatchObject({ nombre: 'Cata Rojas', seguidores: 1 });
    expect(i.tema.texto.length).toBeGreaterThan(10);
    expect(i.tema.area).toBe('calidad');
    expect(Array.isArray(i.preguntas)).toBe(true);
    expect(i.salas.length).toBeGreaterThan(0);
    expect(i.salas[0]).toHaveProperty('mensajes7');
  });
});

describe('retención para administración', () => {
  it('cuenta activos, creadores y cohortes; solo para administración', async () => {
    expect((await c('ana').get('/admin/comunidad/metricas')).status).toBe(403);
    // Una semana después, vuelve una parte.
    pasa(7 * 24);
    bien(await c('ana').get('/muro'));
    bien(await c('beto').get('/muro'));
    const m = bien(await c('jefa').get('/admin/comunidad/metricas'));
    expect(m.resumen.activosHoy).toBe(2);
    expect(m.resumen.activos28).toBeGreaterThanOrEqual(5);
    expect(m.semanas).toHaveLength(8);
    const anterior = m.semanas.at(-2);
    expect(anterior.creadores).toBeGreaterThanOrEqual(4);
    expect(anterior.publicaciones).toBeGreaterThan(10);
    const cohorte = m.retencion.find((x) => x.semana === anterior.semana);
    expect(cohorte.personas).toBeGreaterThanOrEqual(5);
    expect(cohorte.vuelven[0]).toBeNull(); // la semana que sigue todavía no termina
    expect(m.resumen.minutosPrimeraRespuesta).not.toBeNull();
  });
});
