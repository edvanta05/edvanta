import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { FORMATO, importarCurso, leerPaquete } from '../../src/aula/importarCurso.js';
import { pdfBytes, pngBytes, seedUser, startTestApp, uploadFile } from './helpers.js';

const b64 = (n) => pdfBytes(n).toString('base64');
const paquete = (cambios = {}) => leerPaquete(JSON.stringify({
  formato: FORMATO,
  curso: { title: 'Producto X: capacitación', resourcesEnabled: true },
  modulos: [{
    title: 'Farmacología',
    clases: [{
      title: 'Mecanismo',
      bloques: [
        { type: 'destacado', data: { tone: 'importante', title: 'Uso interno', html: '<p>No distribuir.</p>' } },
        { type: 'pdf', archivo: 'cartilla.pdf', data: { title: 'Cartilla' } },
      ],
    }],
  }],
  recursos: [{ title: 'Ficha comercial', categoria: 'Visita', archivo: 'ficha.pdf' }],
  portada: 'portada.png',
  archivos: { 'portada.png': pngBytes(300).toString('base64'), 'cartilla.pdf': b64(2000), 'ficha.pdf': b64(900) },
  ...cambios,
}));

describe('aula · importar un curso privado', () => {
  let t; let cliente; let api; let subir; let empresa; let otra;
  const ok = (r) => { if (r.status >= 300) throw new Error(JSON.stringify(r.data)); return r.data; };

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'admin@edvanta.co', role: 'admin' });
    cliente = t.client();
    await cliente.login(admin.email, admin.password);
    api = { get: async (p) => ok(await cliente.get(p)), post: async (p, b) => ok(await cliente.post(p, b)), patch: async (p, b) => ok(await cliente.patch(p, b)) };
    subir = async (file, purpose) => {
      const r = await uploadFile(cliente, { purpose, filename: file.name, bytes: Buffer.from(await file.arrayBuffer()) });
      return ok(r.done);
    };
    empresa = (await api.post('/admin/companies', { name: 'Laboratorio' })).id;
    otra = (await api.post('/admin/companies', { name: 'Otro laboratorio' })).id;
  });
  afterAll(async () => { await t.close(); });

  it('crea el curso en borrador y privado, y al repetir actualiza sin duplicar', async () => {
    const { courseId } = await importarCurso({ api, subir, paquete: paquete(), companyId: empresa });
    const curso = await api.get(`/admin/courses/${courseId}`);
    expect(curso).toMatchObject({ kind: 'empresa', companyId: empresa, status: 'borrador', version: null, coverFileId: expect.any(Number) });
    const claseId = curso.outline[0].lessons[0].id;
    const antes = await api.get(`/admin/lessons/${claseId}`);
    expect(antes.blocks.map((b) => b.type)).toEqual(['destacado', 'pdf']);
    expect((await api.get(`/admin/courses/${courseId}/resources`)).resources[0]).toMatchObject({ status: 'publicado', categoryName: 'Visita', allowDownload: false });
    expect((await api.get(`/admin/courses/${courseId}/publish`)).errors ?? []).toEqual([]);

    await importarCurso({ api, subir, paquete: paquete(), companyId: empresa, courseId });
    const despues = await api.get(`/admin/lessons/${claseId}`);
    expect(despues.blocks).toHaveLength(2);
    expect(despues.blocks[1].data.fileId).not.toBe(antes.blocks[1].data.fileId);
    const { resources } = await api.get(`/admin/courses/${courseId}/resources`);
    expect(resources).toHaveLength(1);
    expect(resources[0].current.number).toBe(2);
  });

  it('en un curso ya publicado, un recurso nuevo queda en borrador', async () => {
    const { courseId } = await importarCurso({ api, subir, paquete: paquete({ recursos: [] }), companyId: empresa });
    await api.post(`/admin/courses/${courseId}/publish`, {});
    await importarCurso({ api, subir, paquete: paquete(), companyId: empresa, courseId });
    expect((await api.get(`/admin/courses/${courseId}/resources`)).resources[0].status).toBe('borrador');
  });

  it('lo ve quien está inscrito y nadie más', async () => {
    const { courseId } = await importarCurso({ api, subir, paquete: paquete(), companyId: empresa });
    await api.post(`/admin/courses/${courseId}/publish`, {});
    const curso = await api.get(`/admin/courses/${courseId}`);
    const { blocks } = await api.get(`/admin/lessons/${curso.outline[0].lessons[0].id}`);
    const archivo = blocks[1].data.fileId;
    const entrar = async (companyId) => {
      const u = await seedUser(t.db, { companyId });
      const c = t.client();
      await c.login(u.email, u.password);
      return [u, c];
    };
    const [persona, dentro] = await entrar(empresa);
    const [, fuera] = await entrar(otra);
    await api.post('/admin/assignments', { courseIds: [courseId], targetType: 'usuario', targetIds: [persona.id] });
    expect((await dentro.get(`/me/courses/${courseId}/resources`)).data.resources).toHaveLength(1);
    expect((await dentro.raw('GET', `/files/${archivo}`)).status).toBe(200);
    expect((await fuera.get(`/me/courses/${courseId}/resources`)).status).toBeGreaterThanOrEqual(403);
    expect((await fuera.raw('GET', `/files/${archivo}`)).status).toBeGreaterThanOrEqual(403);
  });

  it('nunca escribe en un curso público ni en el de otra empresa', async () => {
    const publico = await api.post('/admin/courses', { title: 'Curso de la molécula', kind: 'edvanta' });
    const ajeno = await api.post('/admin/courses', { title: 'Ajeno', kind: 'empresa', companyId: otra });
    for (const c of [publico, ajeno]) {
      await expect(importarCurso({ api, subir, paquete: paquete(), companyId: empresa, courseId: c.id })).rejects.toThrow('privado');
      expect((await api.get(`/admin/courses/${c.id}`)).outline).toEqual([]);
    }
  });

  it('rechaza un archivo que no es un paquete o que viene incompleto', () => {
    expect(() => leerPaquete('{')).toThrow('no es un paquete');
    expect(() => leerPaquete('{"title":"x"}')).toThrow('no es un paquete');
    expect(() => paquete({ archivos: {} })).toThrow('cartilla.pdf');
  });
});
