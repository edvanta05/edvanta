import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { pdfBytes, pngBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

let t;
let ahora = new Date('2027-05-12T15:00:00Z');
const gente = {};

async function entra(clave, datos) {
  const u = await seedUser(t.db, { email: `${clave}@perfil.co`, firstName: clave[0].toUpperCase() + clave.slice(1), lastName: 'Gómez', ...datos });
  const c = t.client();
  await c.login(u.email, u.password);
  gente[clave] = { id: Number(u.id), c };
}

beforeAll(async () => {
  t = await startTestApp({ now: () => ahora });
  for (const k of ['ana', 'beto', 'cata']) await entra(k);
  await entra('jefa', { role: 'admin' });
}, 120_000);
afterAll(() => t.close());

const c = (k) => gente[k].c;
const bien = (r, s = 200) => { expect(r.status, JSON.stringify(r.data)).toBe(s); return r.data; };
const imagen = async (k, purpose = 'perfil', nombre = 'foto.png') => {
  const r = await uploadFile(c(k), { purpose, filename: nombre, bytes: pngBytes(600) });
  expect(r.done?.status, JSON.stringify(r.done?.data || r.init?.data)).toBe(200);
  return r.id;
};

describe('la foto de perfil y la portada', () => {
  let foto;
  let portada;

  it('solo se suben imágenes, y quedan en el perfil', async () => {
    const pdf = await uploadFile(c('ana'), { purpose: 'perfil', filename: 'hoja.pdf', bytes: pdfBytes(400) });
    expect(pdf.init.status).toBe(400);
    foto = await imagen('ana');
    portada = await imagen('ana', 'perfil', 'portada.png');
    const p = bien(await c('ana').put('/perfil', { fotoId: foto, portadaId: portada, titular: 'QF en farmacia hospitalaria' }));
    expect(p).toMatchObject({ fotoId: foto, portadaId: portada, visible: false });
    expect((await c('ana').get('/auth/me')).data.user.fotoId).toBe(foto);
  });

  it('no se puede poner la foto de otra persona ni un archivo del muro', async () => {
    const ajena = await imagen('beto');
    expect((await c('ana').put('/perfil', { fotoId: ajena })).status).toBe(400);
    const delMuro = await imagen('ana', 'muro');
    expect((await c('ana').put('/perfil', { portadaId: delMuro })).status).toBe(400);
    expect(bien(await c('ana').get('/perfil')).perfil.portadaId).toBe(portada);
  });

  it('una portada lista reemplaza la foto de portada, y subir una foto quita la lista', async () => {
    expect((await c('beto').put('/perfil', { portadaLista: 'playa' })).status).toBe(400);
    const lista = bien(await c('beto').put('/perfil', { portadaLista: 'botanica' }));
    expect(lista).toMatchObject({ portadaLista: 'botanica', portadaId: null });
    const subida = await imagen('beto', 'perfil', 'portada-beto.png');
    const conFoto = bien(await c('beto').put('/perfil', { portadaId: subida }));
    expect(conFoto).toMatchObject({ portadaId: subida, portadaLista: null });
    const otraVez = bien(await c('beto').put('/perfil', { portadaLista: 'moleculas' }));
    expect(otraVez).toMatchObject({ portadaLista: 'moleculas', portadaId: null });
    // Cambiar otro dato no toca la portada.
    expect(bien(await c('beto').put('/perfil', { titular: 'QF de calidad' })).portadaLista).toBe('moleculas');
    expect(bien(await c('beto').put('/perfil', { portadaLista: null })).portadaLista).toBeNull();
  });

  it('con el perfil oculto, solo la ve su dueña; visible, la ve cualquiera con sesión', async () => {
    expect((await c('ana').get(`/files/${foto}`)).status).toBe(200);
    expect((await c('beto').get(`/files/${foto}`)).status).toBe(404);
    bien(await c('ana').put('/perfil', { visible: true }));
    expect((await c('beto').get(`/files/${foto}`)).status).toBe(200);
    expect((await c('beto').get(`/files/${portada}`)).status).toBe(200);
    // La descarga como archivo no está habilitada para otros.
    expect((await c('beto').get(`/files/${foto}?download=1`)).status).toBe(403);
  });

  it('la foto acompaña lo que publica, y deja de verse si cambia', async () => {
    const pub = bien(await c('ana').post('/muro', { tipo: 'publicacion', area: 'general', cuerpo: 'Hoy terminé mi rotación en farmacia clínica.' }), 201);
    const vista = bien(await c('beto').get(`/muro/${pub.id}`));
    expect(vista.autor.foto).toBe(foto);
    const nueva = await imagen('ana', 'perfil', 'nueva.png');
    bien(await c('ana').put('/perfil', { fotoId: nueva }));
    expect((await c('beto').get(`/files/${foto}`)).status).toBe(404);
    expect((await c('beto').get(`/files/${nueva}`)).status).toBe(200);
    expect(bien(await c('beto').get(`/muro/${pub.id}`)).autor.foto).toBe(nueva);
    // Si oculta el perfil, nadie más ve la foto, ni en el muro.
    bien(await c('ana').put('/perfil', { visible: false }));
    expect(bien(await c('beto').get(`/muro/${pub.id}`)).autor.foto).toBeNull();
    expect(bien(await c('ana').get(`/muro/${pub.id}`)).autor.foto).toBe(nueva);
    expect((await c('beto').get(`/files/${nueva}`)).status).toBe(404);
    bien(await c('ana').put('/perfil', { visible: true }));
    foto = nueva;
  });

  it('quitar la foto la deja en blanco', async () => {
    const quitada = await imagen('ana', 'perfil', 'temporal.png');
    bien(await c('ana').put('/perfil', { fotoId: quitada }));
    expect(bien(await c('ana').put('/perfil', { fotoId: null })).fotoId).toBeNull();
    bien(await c('ana').put('/perfil', { fotoId: foto }));
  });
});

describe('experiencia y educación', () => {
  let exp;

  it('guarda una experiencia actual y otra pasada, y las ordena', async () => {
    const pasada = bien(await c('ana').post('/perfil/experiencia', {
      cargo: 'Regente de farmacia', organizacion: 'Droguería La Salud', tipo: 'medio-tiempo', ciudad: 'Cali', desde: '2022-02', hasta: '2023-11',
    }), 201);
    expect(pasada).toMatchObject({ desde: '2022-02', hasta: '2023-11', actual: false, tipo: 'medio-tiempo' });
    exp = bien(await c('ana').post('/perfil/experiencia', {
      cargo: 'Química farmacéutica', organizacion: 'Clínica del Norte', tipo: 'tiempo-completo', desde: '2024-01',
      descripcion: 'Conciliación de medicamentos al ingreso y al egreso.',
    }), 201);
    expect(exp).toMatchObject({ actual: true, hasta: null });
    const lista = bien(await c('ana').get('/perfil')).experiencia;
    expect(lista.map((x) => x.cargo)).toEqual(['Química farmacéutica', 'Regente de farmacia']);
  });

  it('valida las fechas y lo que no se publica', async () => {
    const mal = (datos) => c('ana').post('/perfil/experiencia', { cargo: 'Auxiliar', organizacion: 'Farmacia', desde: '2023-01', ...datos });
    expect((await mal({ desde: '2027-08' })).status).toBe(400);
    expect((await mal({ hasta: '2022-05' })).status).toBe(400);
    expect((await mal({ hasta: '2027-09' })).status).toBe(400);
    expect((await mal({ desde: 'enero' })).status).toBe(400);
    expect((await mal({ tipo: 'gerente' })).status).toBe(400);
    expect((await mal({ descripcion: 'Escríbanme a ana.gomez@correo.com' })).status).toBe(400);
  });

  it('se edita y se quita; nadie más la toca', async () => {
    const editada = bien(await c('ana').put(`/perfil/experiencia/${exp.id}`, { ...exp, cargo: 'Química farmacéutica clínica' }));
    expect(editada.cargo).toBe('Química farmacéutica clínica');
    expect((await c('beto').put(`/perfil/experiencia/${exp.id}`, { ...exp, cargo: 'Otra' })).status).toBe(404);
    bien(await c('beto').del(`/perfil/experiencia/${exp.id}`));
    expect(bien(await c('ana').get('/perfil')).experiencia).toHaveLength(2);
  });

  it('la educación admite el año en que se espera terminar', async () => {
    const u = bien(await c('ana').post('/perfil/educacion', { institucion: 'Universidad del Valle', titulo: 'Química farmacéutica', desde: 2017, hasta: 2022 }), 201);
    expect(u).toMatchObject({ desde: 2017, hasta: 2022 });
    bien(await c('ana').post('/perfil/educacion', { institucion: 'Universidad Nacional', titulo: 'Especialización en farmacia clínica', desde: 2026, hasta: 2028 }), 201);
    expect((await c('ana').post('/perfil/educacion', { institucion: 'X', desde: 2020 })).status).toBe(400);
    expect((await c('ana').post('/perfil/educacion', { institucion: 'Sena', desde: 2021, hasta: 2019 })).status).toBe(400);
    const lista = bien(await c('ana').get('/perfil')).educacion;
    expect(lista.map((x) => x.hasta)).toEqual([2028, 2022]);
    bien(await c('ana').del(`/perfil/educacion/${u.id}`));
    expect(bien(await c('ana').get('/perfil')).educacion).toHaveLength(1);
  });

  it('idiomas: hasta ocho, sin repetir y con nivel', async () => {
    const p = bien(await c('ana').put('/perfil', { idiomas: [{ idioma: 'Español', nivel: 'nativo' }, { idioma: 'Inglés', nivel: 'intermedio' }] }));
    expect(p.idiomas).toHaveLength(2);
    expect((await c('ana').put('/perfil', { idiomas: [{ idioma: 'Inglés', nivel: 'alto' }] })).status).toBe(400);
    expect((await c('ana').put('/perfil', { idiomas: [{ idioma: 'Inglés', nivel: 'basico' }, { idioma: 'inglés', nivel: 'avanzado' }] })).status).toBe(400);
  });

  it('el titular y el «Acerca de» admiten más texto que antes', async () => {
    const largo = 'Acompaño a pacientes con enfermedad renal crónica en el ajuste de sus medicamentos. '.repeat(40).slice(0, 2400);
    const p = bien(await c('ana').put('/perfil', { sobreMi: largo, titular: 'QF en farmacia hospitalaria · Conciliación de medicamentos · Farmacovigilancia activa en UCI' }));
    expect(p.sobreMi).toHaveLength(2400);
    expect((await c('ana').put('/perfil', { sobreMi: 'x'.repeat(2601) })).status).toBe(400);
  });
});

describe('aptitudes y validaciones', () => {
  let aptitudes;

  it('se guardan en orden, sin repetirse', async () => {
    aptitudes = bien(await c('ana').put('/perfil/aptitudes', { aptitudes: ['Conciliación de medicamentos', 'Farmacovigilancia', 'farmacovigilancia', 'Atención farmacéutica'] })).aptitudes;
    expect(aptitudes.map((a) => a.nombre)).toEqual(['Conciliación de medicamentos', 'Farmacovigilancia', 'Atención farmacéutica']);
    expect((await c('ana').put('/perfil/aptitudes', { aptitudes: ['x'] })).status).toBe(400);
    expect((await c('ana').put('/perfil/aptitudes', { aptitudes: Array.from({ length: 31 }, (_, i) => `Aptitud ${i}`) })).status).toBe(400);
  });

  it('un colega valida; la dueña no puede, y se ve cuántos, no quiénes', async () => {
    const [primera] = aptitudes;
    const ruta = `/perfil/${gente.ana.id}/aptitudes/${primera.id}/validacion`;
    expect(bien(await c('beto').put(ruta, { activo: true }))).toMatchObject({ validaciones: 1, yoValide: true });
    bien(await c('beto').put(ruta, { activo: true }));
    expect(bien(await c('cata').put(ruta, { activo: true })).validaciones).toBe(2);
    expect((await c('ana').put(ruta, { activo: true })).status).toBe(400);
    const vista = bien(await c('beto').get(`/perfil/${gente.ana.id}`));
    expect(vista.aptitudes[0]).toEqual({ id: primera.id, nombre: 'Conciliación de medicamentos', validaciones: 2, yoValide: true });
    expect(JSON.stringify(vista.aptitudes)).not.toMatch(/Beto|Cata/);
    const avisos = bien(await c('ana').get('/avisos'));
    expect(avisos.items.filter((a) => a.titulo === 'Un colega validó tu aptitud «Conciliación de medicamentos»')).toHaveLength(2);
    expect(bien(await c('beto').put(ruta, { activo: false })).validaciones).toBe(1);
  });

  it('reordenar o renombrar en mayúsculas conserva las validaciones; quitarla las borra', async () => {
    const nuevas = bien(await c('ana').put('/perfil/aptitudes', { aptitudes: ['Atención farmacéutica', 'CONCILIACIÓN DE MEDICAMENTOS'] })).aptitudes;
    expect(nuevas.map((a) => [a.nombre, a.validaciones])).toEqual([['Atención farmacéutica', 0], ['CONCILIACIÓN DE MEDICAMENTOS', 1]]);
    bien(await c('ana').put('/perfil/aptitudes', { aptitudes: ['Atención farmacéutica'] }));
    const { rows } = await t.db.query('SELECT count(*)::int AS n FROM aula_perfil_validaciones');
    expect(rows[0].n).toBe(0);
  });

  it('con el perfil oculto se ve solo lo básico y no se pueden validar aptitudes', async () => {
    const [una] = bien(await c('ana').get('/perfil')).aptitudes;
    bien(await c('ana').put('/perfil', { visible: false }));
    try {
      expect((await c('beto').put(`/perfil/${gente.ana.id}/aptitudes/${una.id}/validacion`, { activo: true })).status).toBe(404);
      const basico = bien(await c('beto').get(`/perfil/${gente.ana.id}`));
      expect(basico).toMatchObject({ nombre: 'Ana Gómez', limitado: true, fotoId: null, portadaId: null, aptitudes: [], experiencia: [], educacion: [], certificados: [] });
      expect(basico.sobreMi).toBe('');
    } finally {
      bien(await c('ana').put('/perfil', { visible: true }));
    }
  });
});

describe('lo que ve un colega', () => {
  it('trae foto, portada, secciones y cifras de la red; sin códigos de certificado', async () => {
    const d = bien(await c('cata').get(`/perfil/${gente.ana.id}`));
    expect(d).toMatchObject({
      nombre: 'Ana Gómez', iniciales: 'AG', disponible: false,
      idiomas: [{ idioma: 'Español', nivel: 'nativo' }, { idioma: 'Inglés', nivel: 'intermedio' }],
    });
    expect(d.fotoId).toBeTruthy();
    expect(d.portadaId).toBeTruthy();
    expect(d.experiencia.map((x) => x.organizacion)).toEqual(['Clínica del Norte', 'Droguería La Salud']);
    expect(d.educacion).toHaveLength(1);
    expect(d.red).toMatchObject({ publicaciones: 1 });
    for (const cert of d.certificados) expect(cert.codigo).toBeUndefined();
  });

  it('«Disponible para oportunidades» lo decide la persona', async () => {
    bien(await c('ana').put('/perfil', { disponible: true }));
    expect(bien(await c('cata').get(`/perfil/${gente.ana.id}`)).disponible).toBe(true);
    const propio = bien(await c('ana').get('/perfil'));
    expect(propio.perfil.disponible).toBe(true);
    expect(propio.red).toEqual({ seguidores: 0, siguiendo: 0, publicaciones: 1 });
  });

  it('la sugerencia de a quién seguir lleva la foto', async () => {
    const inicio = bien(await c('beto').get('/red/inicio'));
    const ana = inicio.sugerencias.find((s) => s.id === gente.ana.id);
    expect(ana?.foto).toBeTruthy();
  });
});
