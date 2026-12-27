/**
 * El cargador de material de campo (scripts/aula/cargar-materiales.mjs),
 * probado de punta a punta contra el aula: lee un manifiesto, sube el
 * archivo de verdad al almacenamiento y deja el material con sus canales.
 *
 * Es la prueba de que el comando que carga el material de un laboratorio
 * funciona antes de ejecutarlo contra producción.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pdfBytes, seedUser, startTestApp } from './helpers.js';
import { cargar, clienteDelAula, leerManifiesto } from '../../scripts/aula/cargar-materiales.mjs';

describe('aula · cargar materiales de campo desde un manifiesto', () => {
  let t;
  let carpeta;
  let manifiestoRuta;
  let api;
  let empresaId;

  beforeAll(async () => {
    t = await startTestApp();
    const admin = await seedUser(t.db, { email: 'carga@edvanta.co', role: 'admin' });
    const cliente = t.client();
    await cliente.login(admin.email, admin.password);

    const { rows: [c] } = await t.db.query("INSERT INTO aula_companies (name) VALUES ('Laboratorio de prueba S.A.S.') RETURNING id");
    empresaId = c.id;

    carpeta = await mkdtemp(path.join(tmpdir(), 'material-'));
    await writeFile(path.join(carpeta, 'ficha.pdf'), pdfBytes(5000));
    manifiestoRuta = path.join(carpeta, 'manifiesto.json');
    await writeFile(manifiestoRuta, JSON.stringify({
      empresa: 'Laboratorio de prueba S.A.S.',
      carpeta: '.',
      materiales: [
        {
          archivo: 'ficha.pdf',
          title: 'Ficha comercial',
          product: 'PRODUCTO',
          kind: 'ficha',
          audience: 'medico',
          code: 'PM-CO-000001',
          status: 'borrador',
          canales: { mostrar: true, imprimir: true, correo: false, mensajeria: false, redes: false },
          channelNote: 'No circula hasta que el registro sanitario tenga número.',
        },
      ],
    }));

    api = clienteDelAula({ base: t.baseUrl, cookie: cliente.cookie });
  });

  afterAll(async () => {
    await t.close();
    await rm(carpeta, { recursive: true, force: true });
  });

  it('rechaza un manifiesto que apunta a un archivo que no existe', async () => {
    const malo = path.join(carpeta, 'malo.json');
    await writeFile(malo, JSON.stringify({ empresa: 'X', materiales: [{ title: 'Y', archivo: 'no-existe.pdf' }] }));
    expect(() => leerManifiesto(malo)).toThrow(/no existe el archivo/i);
  });

  it('avisa si la empresa no está creada en el aula', async () => {
    const otro = path.join(carpeta, 'otra-empresa.json');
    await writeFile(otro, JSON.stringify({ empresa: 'Nadie S.A.S.', materiales: [{ title: 'Z', externalUrl: 'https://x.co/z.pdf' }] }));
    await expect(cargar({ manifiesto: leerManifiesto(otro), api, log: () => {} }))
      .rejects.toThrow(/no existe en el aula/i);
  });

  it('con --dry-run no escribe nada', async () => {
    const { hechos } = await cargar({ manifiesto: leerManifiesto(manifiestoRuta), api, dryRun: true, log: () => {} });
    expect(hechos).toEqual([{ title: 'Ficha comercial', accion: 'crear' }]);
    const { rows } = await t.db.query('SELECT count(*)::int AS n FROM aula_field_materials WHERE company_id = $1', [empresaId]);
    expect(rows[0].n).toBe(0);
  });

  it('sube el archivo y deja el material con sus canales y su nota', async () => {
    const { empresa, hechos } = await cargar({ manifiesto: leerManifiesto(manifiestoRuta), api, log: () => {} });
    expect(empresa.name).toBe('Laboratorio de prueba S.A.S.');
    expect(hechos[0].accion).toBe('creado');

    const { items } = await api.get(`/admin/empresarial/${empresaId}/materiales`);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      title: 'Ficha comercial',
      code: 'PM-CO-000001',
      status: 'borrador',
      canales: { mostrar: true, imprimir: true, correo: false, mensajeria: false, redes: false },
    });
    expect(items[0].fileId).toBeTruthy();
    expect(items[0].fileName).toBe('ficha.pdf');
    expect(items[0].fileSize).toBe(5000);
  });

  it('al volver a cargarlo actualiza la pieza en vez de duplicarla', async () => {
    const { hechos } = await cargar({ manifiesto: leerManifiesto(manifiestoRuta), api, log: () => {} });
    expect(hechos[0].accion).toBe('actualizado');
    const { items } = await api.get(`/admin/empresarial/${empresaId}/materiales`);
    expect(items).toHaveLength(1);
  });
});
