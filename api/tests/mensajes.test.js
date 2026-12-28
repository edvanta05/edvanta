/**
 * Mensajes 1:1 entre colegas: quién puede escribir a quién, lo sin leer,
 * los tres mensajes sin respuesta, bloqueos, borrar, reportar y los
 * límites contra el spam.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { CONVERSACIONES_NUEVAS_POR_DIA } from '../lib/aula/mensajes.js';
import { seedUser, startTestApp } from './helpers.js';

let t;
let ahora = new Date('2027-05-04T15:00:00Z');
const pasa = (min) => { ahora = new Date(ahora.getTime() + min * 60_000); };
const gente = {};

async function entra(clave, datos = {}, perfil = null) {
  const u = await seedUser(t.db, { email: `${clave}@mensajes.co`, firstName: clave[0].toUpperCase() + clave.slice(1), lastName: 'Ortiz', ...datos });
  const c = t.client();
  await c.login(u.email, u.password);
  gente[clave] = { id: Number(u.id), c };
  if (perfil) {
    const r = await c.put('/perfil', perfil);
    expect(r.status, JSON.stringify(r.data)).toBe(200);
  }
}

beforeAll(async () => {
  t = await startTestApp({ now: () => ahora });
  await entra('mariana', {}, { titular: 'Química farmacéutica, farmacia clínica' });
  await entra('valentina', {}, { titular: 'Química farmacéutica, asuntos regulatorios' });
  // Quien solo creó su cuenta, sin tocar su perfil.
  await entra('nueva');
  await entra('karla', {}, { ciudad: 'Bogotá' });
  await entra('jefa', { role: 'admin' });
}, 120_000);
afterAll(() => t.close());

const c = (k) => gente[k].c;
const id = (k) => gente[k].id;
const bien = (r, s = 200) => { expect(r.status, JSON.stringify(r.data)).toBe(s); return r.data; };
const escribe = (de, a, texto) => c(de).post(`/mensajes/con/${id(a)}`, { texto });

describe('Mensajes', () => {
  it('se le escribe a cualquier colega; la conversación aparece en las dos bandejas', async () => {
    const r = bien(await escribe('karla', 'mariana', 'Hola, vi que también te interesa la farmacia clínica.'), 201);
    expect(r.mensaje).toMatchObject({ mio: true, texto: 'Hola, vi que también te interesa la farmacia clínica.', retirado: false });

    const mia = bien(await c('karla').get('/mensajes'));
    expect(mia.items).toHaveLength(1);
    expect(mia.items[0]).toMatchObject({ persona: { id: id('mariana'), nombre: 'Mariana Ortiz', titular: 'Química farmacéutica, farmacia clínica' }, sinLeer: 0, ultimo: { mio: true } });

    const suya = bien(await c('mariana').get('/mensajes'));
    expect(suya.items[0]).toMatchObject({ persona: { id: id('karla') }, sinLeer: 1, ultimo: { mio: false } });
    expect(suya.sinLeer).toBe(1);
    expect(bien(await c('mariana').get('/mensajes/sin-leer'))).toEqual({ sinLeer: 1 });
  });

  it('el primer mensaje llega también a la campana, una sola vez', async () => {
    bien(await escribe('karla', 'mariana', 'Te cuento que abrí una sala.'), 201);
    const avisos = bien(await c('mariana').get('/avisos'));
    const deMensajes = avisos.items.filter((a) => a.titulo === 'Karla Ortiz te escribió');
    expect(deMensajes).toHaveLength(1);
    expect(deMensajes[0].enlace).toBe(`/aula/mensajes/${id('karla')}`);
  });

  it('abrir la conversación la marca como leída', async () => {
    const h = bien(await c('mariana').get(`/mensajes/con/${id('karla')}`));
    expect(h.items.map((m) => m.texto)).toEqual(['Hola, vi que también te interesa la farmacia clínica.', 'Te cuento que abrí una sala.']);
    expect(h.items.every((m) => !m.mio)).toBe(true);
    expect(h).toMatchObject({ puedeEscribir: true, bloqueada: false, persona: { nombre: 'Karla Ortiz' } });
    expect(bien(await c('mariana').get('/mensajes/sin-leer')).sinLeer).toBe(0);
  });

  it('con «despues» trae solo lo nuevo', async () => {
    const h = bien(await c('karla').get(`/mensajes/con/${id('mariana')}`));
    const ultimo = h.items.at(-1).id;
    bien(await escribe('mariana', 'karla', 'Cuenten conmigo.'), 201);
    const nuevo = bien(await c('karla').get(`/mensajes/con/${id('mariana')}?despues=${ultimo}`));
    expect(nuevo.items.map((m) => m.texto)).toEqual(['Cuenten conmigo.']);
  });

  it('hasta tres mensajes sin respuesta; cuando responde, se sigue la conversación', async () => {
    bien(await escribe('karla', 'valentina', 'Hola Valentina'), 201);
    bien(await escribe('karla', 'valentina', '¿Tienes un minuto?'), 201);
    bien(await escribe('karla', 'valentina', 'Es sobre el curso de requerimientos.'), 201);
    const cuarto = await escribe('karla', 'valentina', '¿Hola?');
    expect(cuarto.status).toBe(400);
    expect(cuarto.data.error.message).toMatch(/Espera su respuesta/);
    expect(bien(await c('karla').get(`/mensajes/con/${id('valentina')}`))).toMatchObject({ puedeEscribir: false, motivo: 'Espera su respuesta para seguir escribiendo.' });

    bien(await escribe('valentina', 'karla', 'Listo, te guardo el puesto.'), 201);
    bien(await escribe('karla', 'valentina', 'Gracias'), 201);
  });

  it('a quien acaba de crear su cuenta, sin perfil, también se le escribe', async () => {
    const h = bien(await c('karla').get(`/mensajes/con/${id('nueva')}`));
    expect(h.persona).toMatchObject({ nombre: 'Nueva Ortiz', foto: null });
    bien(await escribe('karla', 'nueva', 'Hola, te vi en Colegas.'), 201);
    bien(await escribe('nueva', 'mariana', 'Hola Mariana, te leo en el muro.'), 201);
    bien(await escribe('mariana', 'nueva', 'Hola, gracias por escribir.'), 201);
  });

  it('a una cuenta de administración solo se le escribe si te sigue', async () => {
    expect((await escribe('karla', 'jefa', 'Hola')).status).toBe(404);
    // Pedir «visible» ya no cambia nada: no hay perfiles ocultos ni visibles.
    bien(await c('jefa').put('/perfil', { visible: true }));
    expect((await escribe('karla', 'jefa', 'Hola')).status).toBe(404);
    bien(await c('jefa').put(`/red/seguir/${id('karla')}`, { activo: true }));
    bien(await escribe('karla', 'jefa', 'Vi que me sigues, ¡hola!'), 201);
    bien(await c('jefa').put(`/red/seguir/${id('karla')}`, { activo: false }));
  });

  it('«Escríbele a alguien más» propone a quienes sigues y todavía no les escribes', async () => {
    // Seguir a una cuenta de administración no la vuelve alguien a quien escribirle…
    bien(await c('mariana').put(`/red/seguir/${id('jefa')}`, { activo: true }));
    expect(bien(await c('mariana').get('/mensajes')).sugeridos).toEqual([]);
    // …que ella te siga, sí.
    bien(await c('jefa').put(`/red/seguir/${id('mariana')}`, { activo: true }));
    expect(bien(await c('mariana').get('/mensajes')).sugeridos.map((p) => p.id)).toEqual([id('jefa')]);
    bien(await c('jefa').put(`/red/seguir/${id('mariana')}`, { activo: false }));
  });

  it('bloquear corta la conversación en los dos sentidos y se puede deshacer', async () => {
    bien(await c('mariana').put(`/mensajes/bloqueos/${id('karla')}`, { activo: true }));
    expect((await escribe('karla', 'mariana', '¿Sigues ahí?')).status).toBe(400);
    expect(bien(await c('karla').get(`/mensajes/con/${id('mariana')}`))).toMatchObject({ puedeEscribir: false, motivo: 'No puedes escribirle a esta persona.' });
    expect(bien(await c('mariana').get(`/mensajes/con/${id('karla')}`))).toMatchObject({ puedeEscribir: false, bloqueada: true });
    expect((await escribe('mariana', 'karla', 'Hola')).status).toBe(400);
    bien(await c('mariana').put(`/mensajes/bloqueos/${id('karla')}`, { activo: false }));
    bien(await escribe('karla', 'mariana', 'Ya te escribo de nuevo.'), 201);
  });

  it('quien escribió un mensaje lo borra; nadie más', async () => {
    const r = bien(await escribe('karla', 'mariana', 'Me equivoqué de chat'), 201);
    expect((await c('mariana').del(`/mensajes/mensaje/${r.mensaje.id}`)).status).toBe(404);
    expect((await c('valentina').del(`/mensajes/mensaje/${r.mensaje.id}`)).status).toBe(404);
    bien(await c('karla').del(`/mensajes/mensaje/${r.mensaje.id}`));
    const h = bien(await c('mariana').get(`/mensajes/con/${id('karla')}`));
    expect(h.items.at(-1)).toMatchObject({ id: r.mensaje.id, texto: null, retirado: true });
  });

  it('reportar un mensaje lo pone en la cola de moderación, sin el resto de la conversación', async () => {
    const r = bien(await escribe('mariana', 'karla', 'Esto es spam, compra aquí'), 201);
    expect((await c('mariana').post(`/mensajes/mensaje/${r.mensaje.id}/reportar`, {})).status).toBe(400);
    expect((await c('valentina').post(`/mensajes/mensaje/${r.mensaje.id}/reportar`, {})).status).toBe(404);
    bien(await c('karla').post(`/mensajes/mensaje/${r.mensaje.id}/reportar`, { motivo: 'Spam' }), 201);

    const cola = bien(await c('jefa').get('/admin/comunidad/reportes')).reportes;
    const mios = cola.filter((x) => x.tipo === 'mensaje');
    expect(mios).toHaveLength(1);
    expect(mios[0]).toMatchObject({ id: r.mensaje.id, cuerpo: 'Esto es spam, compra aquí', lugar: 'Mensaje privado', motivos: ['Spam'] });
  });

  it('valida el texto y no deja escribirse a sí misma', async () => {
    expect((await escribe('karla', 'mariana', '   ')).status).toBe(400);
    expect((await escribe('karla', 'mariana', 'x'.repeat(2001))).status).toBe(400);
    expect((await escribe('karla', 'karla', 'Hola')).status).toBe(400);
    expect((await c('karla').post('/mensajes/con/999999', { texto: 'Hola' })).status).toBe(404);
  });

  it('pone un tope a las conversaciones nuevas por día', async () => {
    const nuevas = [];
    for (let i = 0; i < CONVERSACIONES_NUEVAS_POR_DIA + 1; i += 1) {
      const k = `colega${i}`;
      await entra(k);
      nuevas.push(k);
    }
    pasa(60 * 24); // otro día: las de antes no cuentan
    for (const k of nuevas.slice(0, CONVERSACIONES_NUEVAS_POR_DIA)) bien(await escribe('valentina', k, 'Hola, colega'), 201);
    const tope = await escribe('valentina', nuevas.at(-1), 'Hola, colega');
    expect(tope.status).toBe(429);
    pasa(60 * 24);
    bien(await escribe('valentina', nuevas.at(-1), 'Hola, colega'), 201);
  }, 120_000);

  it('pide sesión', async () => {
    expect((await t.client().get('/mensajes')).status).toBe(401);
  });
});
