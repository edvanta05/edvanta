/**
 * Colegas: el directorio de la red (diseño «Red de Químicos
 * Farmacéuticos»). Solo aparece quien tiene el perfil visible; se filtra
 * por área y se busca por nombre, área o ciudad, sin importar las tildes.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedUser, startTestApp } from './helpers.js';

let t;
const ahora = new Date('2027-04-14T15:00:00Z');
const gente = {};

async function entra(clave, datos = {}, perfil = null) {
  const u = await seedUser(t.db, { email: `${clave}@colegas.co`, firstName: clave[0].toUpperCase() + clave.slice(1), lastName: 'Mejía', ...datos });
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
  await entra('ana', {}, { visible: true, titular: 'Química farmacéutica, aseguramiento de la calidad', ciudad: 'Bogotá', carreraObjetivo: 'calidad', portadaLista: 'moleculas' });
  await entra('beto', {}, { visible: true, titular: 'Químico farmacéutico, producción de estériles', ciudad: 'Barranquilla' });
  await entra('cata', {}, { visible: false, titular: 'Química farmacéutica, farmacia clínica', ciudad: 'Cali' });
  await entra('dani', { role: 'docente' }, { visible: true, ciudad: 'Medellín' });
  await entra('eli', {}, { visible: true, titular: 'Estudiante de Química Farmacéutica', ciudad: 'Bogotá', carreraObjetivo: 'calidad' });
}, 120_000);
afterAll(() => t.close());

const c = (k) => gente[k].c;
const bien = (r, s = 200) => { expect(r.status, JSON.stringify(r.data)).toBe(s); return r.data; };
const nombres = (d) => d.items.map((x) => x.nombre).sort();
const colegas = (k, params = '') => c(k).get(`/red/colegas${params}`);

describe('Colegas', () => {
  it('muestra solo perfiles visibles y nunca a quien mira', async () => {
    const d = bien(await colegas('eli'));
    expect(nombres(d)).toEqual(['Ana Mejía', 'Beto Mejía', 'Dani Mejía']);
    expect(d).toMatchObject({ ver: 'descubrir', total: 3, pagina: 1, paginas: 1, siguiendo: 0, yoVisible: true });
    expect(bien(await colegas('cata')).yoVisible).toBe(false);
  });

  it('primero quien va hacia la misma carrera', async () => {
    expect(bien(await colegas('eli')).items[0].nombre).toBe('Ana Mejía');
  });

  it('trae lo que la tarjeta necesita, con la portada lista', async () => {
    const ana = bien(await colegas('eli')).items.find((x) => x.nombre === 'Ana Mejía');
    expect(ana).toMatchObject({
      id: gente.ana.id, iniciales: 'AM', ciudad: 'Bogotá', portadaLista: 'moleculas', portadaId: null, loSigo: false,
      titular: 'Química farmacéutica, aseguramiento de la calidad',
    });
    expect(Object.keys(ana)).not.toContain('email');
  });

  it('filtra por área: carrera objetivo, titular o docencia', async () => {
    expect(nombres(bien(await colegas('eli', '?area=calidad')))).toEqual(['Ana Mejía']);
    expect(nombres(bien(await colegas('eli', '?area=produccion')))).toEqual(['Beto Mejía']);
    expect(nombres(bien(await colegas('eli', '?area=docencia')))).toEqual(['Dani Mejía']);
    const d = bien(await colegas('eli'));
    expect(d.areas.find((a) => a.clave === 'calidad')).toMatchObject({ nombre: 'Calidad', total: 1 });
    expect(d.areas.find((a) => a.clave === 'farmacia-clinica').total).toBe(0);
    expect((await colegas('eli', '?area=astrologia')).status).toBe(400);
  });

  it('busca por nombre, área o ciudad sin importar las tildes', async () => {
    expect(nombres(bien(await colegas('eli', '?q=barranquilla')))).toEqual(['Beto Mejía']);
    expect(nombres(bien(await colegas('eli', '?q=bogota')))).toEqual(['Ana Mejía']);
    expect(nombres(bien(await colegas('eli', '?q=Esteriles')))).toEqual(['Beto Mejía']);
    expect(nombres(bien(await colegas('eli', '?q=dani%20medellin')))).toEqual(['Dani Mejía']);
    expect(bien(await colegas('eli', '?q=nadie')).total).toBe(0);
  });

  it('«Siguiendo» muestra a quienes sigues', async () => {
    bien(await c('eli').put(`/red/seguir/${gente.ana.id}`, { activo: true }));
    const d = bien(await colegas('eli', '?ver=siguiendo'));
    expect(nombres(d)).toEqual(['Ana Mejía']);
    expect(d.items[0].loSigo).toBe(true);
    expect(d.siguiendo).toBe(1);
    expect(bien(await colegas('eli')).siguiendo).toBe(1);
  });

  it('quien oculta su perfil sale del directorio', async () => {
    bien(await c('beto').put('/perfil', { visible: false }));
    expect(nombres(bien(await colegas('eli')))).toEqual(['Ana Mejía', 'Dani Mejía']);
    bien(await c('beto').put('/perfil', { visible: true }));
  });

  it('la visita que llega desde Colegas se cuenta con ese origen', async () => {
    bien(await c('eli').get(`/perfil/${gente.ana.id}?origen=colegas`));
    const v = bien(await c('ana').get('/red/estadisticas/visitas'));
    expect(v.origenes).toEqual([{ origen: 'colegas', n: 1 }]);
  });

  it('pide sesión', async () => {
    expect((await t.client().get('/red/colegas')).status).toBe(401);
  });
});
