/**
 * Colegas: el directorio de la red (diseño «Red de Químicos
 * Farmacéuticos»). Aparecen todas las cuentas activas de participantes y
 * docentes, con su perfil completo: no hay perfiles ocultos. Se filtra por
 * área y se busca por nombre, área o ciudad, sin importar las tildes.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pngBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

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
  await entra('ana', {}, { titular: 'Química farmacéutica, aseguramiento de la calidad', ciudad: 'Bogotá', carreraObjetivo: 'calidad', portadaLista: 'moleculas' });
  await entra('beto', {}, { titular: 'Químico farmacéutico, producción de estériles', ciudad: 'Barranquilla' });
  await entra('cata', {}, { titular: 'Química farmacéutica, farmacia clínica', ciudad: 'Cali' });
  await entra('dani', { role: 'docente' }, { ciudad: 'Medellín' });
  await entra('eli', {}, { titular: 'Estudiante de Química Farmacéutica', ciudad: 'Bogotá', carreraObjetivo: 'calidad' });
  // Quien solo creó su cuenta, sin tocar su perfil.
  await entra('fede');
}, 120_000);
afterAll(() => t.close());

const c = (k) => gente[k].c;
const bien = (r, s = 200) => { expect(r.status, JSON.stringify(r.data)).toBe(s); return r.data; };
const nombres = (d) => d.items.map((x) => x.nombre).sort();
const colegas = (k, params = '') => c(k).get(`/red/colegas${params}`);

describe('Colegas', () => {
  it('muestra todas las cuentas activas de colegas y nunca a quien mira', async () => {
    const d = bien(await colegas('eli'));
    expect(nombres(d)).toEqual(['Ana Mejía', 'Beto Mejía', 'Cata Mejía', 'Dani Mejía', 'Fede Mejía']);
    expect(d).toMatchObject({ ver: 'descubrir', total: 5, pagina: 1, paginas: 1, siguiendo: 0 });
    expect(nombres(bien(await colegas('cata')))).toEqual(['Ana Mejía', 'Beto Mejía', 'Dani Mejía', 'Eli Mejía', 'Fede Mejía']);
  });

  it('una cuenta cerrada o inactiva no aparece', async () => {
    await t.db.query("UPDATE aula_users SET status = 'suspended' WHERE id = $1", [gente.fede.id]);
    expect(nombres(bien(await colegas('eli')))).not.toContain('Fede Mejía');
    await t.db.query("UPDATE aula_users SET status = 'active' WHERE id = $1", [gente.fede.id]);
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
    // El titular de Cata cuenta aunque su perfil esté oculto: el titular sale en la tarjeta.
    expect(nombres(bien(await colegas('eli', '?area=farmacia-clinica')))).toEqual(['Cata Mejía']);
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

  it('nadie puede ocultar su perfil: la foto se ve aunque una pantalla vieja pida ocultarlo', async () => {
    const foto = await uploadFile(c('beto'), { purpose: 'perfil', filename: 'beto.png', bytes: pngBytes(600) });
    expect(foto.done?.status).toBe(200);
    bien(await c('beto').put('/perfil', { fotoId: foto.id }));
    expect(bien(await colegas('eli')).items.find((x) => x.nombre === 'Beto Mejía')).toMatchObject({ foto: foto.id });

    const propio = bien(await c('beto').put('/perfil', { visible: false }));
    expect(propio).not.toHaveProperty('visible');
    const beto = bien(await colegas('eli')).items.find((x) => x.nombre === 'Beto Mejía');
    expect(beto).toMatchObject({ foto: foto.id, titular: 'Químico farmacéutico, producción de estériles', ciudad: 'Barranquilla' });
    expect((await c('eli').get(`/files/${foto.id}`)).status).toBe(200);
  });

  it('la experiencia de cualquiera sirve para encontrarlo', async () => {
    bien(await c('cata').post('/perfil/experiencia', { cargo: 'Jefa de manufactura', organizacion: 'Laboratorios Andinos', desde: '2020-01' }), 201);
    expect(nombres(bien(await colegas('eli', '?q=manufactura')))).toEqual(['Cata Mejía']);
  });

  it('el perfil de cualquier colega se abre completo, aunque esté vacío', async () => {
    const p = bien(await c('eli').get(`/perfil/${gente.cata.id}`));
    expect(p).toMatchObject({ nombre: 'Cata Mejía', titular: 'Química farmacéutica, farmacia clínica', ciudad: 'Cali' });
    expect(p.experiencia.map((e) => e.cargo)).toEqual(['Jefa de manufactura']);
    expect(p).not.toHaveProperty('limitado');
    expect(p.red).toMatchObject({ loSigo: false });
    expect(bien(await c('eli').get(`/perfil/${gente.fede.id}`))).toMatchObject({ nombre: 'Fede Mejía', experiencia: [], certificados: [] });
  });

  it('las cuentas de administración y de empresa no salen en Colegas ni tienen perfil en la red', async () => {
    await entra('gina', { role: 'admin' }, { titular: 'Equipo Edvanta' });
    const { rows: [co] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Clínica de prueba') RETURNING id");
    await entra('hugo', { role: 'empresa', companyId: co.id }, { titular: 'Jefe de talento humano' });
    expect(nombres(bien(await colegas('eli')))).not.toEqual(expect.arrayContaining(['Gina Mejía']));
    expect(nombres(bien(await colegas('eli')))).not.toEqual(expect.arrayContaining(['Hugo Mejía']));
    expect((await c('eli').get(`/perfil/${gente.gina.id}`)).status).toBe(404);
    expect((await c('eli').get(`/perfil/${gente.hugo.id}`)).status).toBe(404);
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
