import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtemp, rm, stat, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { S3Client } from '@aws-sdk/client-s3';
import { createS3Storage, createAulaStorage } from '../lib/aula/storage-s3.js';
import { createDiskStorage } from '../lib/aula/storage.js';
import { migrar } from '../scripts/migrar-aula-a-s3.js';

// Cliente falso: guarda los comandos y responde según el nombre del comando.
function fakeClient(handlers = {}) {
  const sent = [];
  // Un S3Client de verdad (Upload lee su configuración) con `send` sustituido:
  // nada sale a la red.
  const client = new S3Client({ region: 'us-east-1', credentials: { accessKeyId: 'x', secretAccessKey: 'y' } });
  client.sent = sent;
  client.send = async (command) => {
    const name = command.constructor.name;
    sent.push({ name, input: command.input });
    const h = handlers[name];
    return h ? h(command.input) : {};
  };
  return client;
}
const leer = async (stream) => {
  const partes = [];
  for await (const p of stream) partes.push(p);
  return Buffer.concat(partes);
};

describe('driver S3 del aula', () => {
  let dir;
  beforeEach(async () => { dir = await mkdtemp(path.join(tmpdir(), 'aula-s3-')); });
  afterEach(async () => { await rm(dir, { recursive: true, force: true }); });

  it('finalize sube con la clave con prefijo y borra el temporal', async () => {
    const client = fakeClient();
    const s = createS3Storage({ bucket: 'b', prefix: 'aula/', tempDir: dir, client });
    await s.init();
    const a = Buffer.from('hola ');
    const b = Buffer.from('mundo');
    await s.appendChunk('2026/01/x.txt', a);
    await s.appendChunk('2026/01/x.txt', b);
    expect(await s.tempSize('2026/01/x.txt')).toBe(10);
    const r = await s.finalize('2026/01/x.txt');
    expect(r).toEqual({ sha256: crypto.createHash('sha256').update('hola mundo').digest('hex'), size: 10 });
    const put = client.sent.find((c) => c.name === 'PutObjectCommand');
    expect(put.input.Bucket).toBe('b');
    expect(put.input.Key).toBe('aula/2026/01/x.txt');
    expect(await s.tempSize('2026/01/x.txt')).toBe(0);
    await expect(stat(path.join(dir, 'tmp', '2026/01/x.txt.part'))).rejects.toThrow();
  });

  it('si la subida falla, el temporal se conserva y el error se propaga', async () => {
    const client = fakeClient({ PutObjectCommand: () => { throw new Error('boom'); } });
    const s = createS3Storage({ bucket: 'b', tempDir: dir, client });
    await s.init();
    await s.appendChunk('k.txt', Buffer.from('abc'));
    await expect(s.finalize('k.txt')).rejects.toThrow('boom');
    expect(await s.tempSize('k.txt')).toBe(3);
  });

  it('writeFile hace PutObject y devuelve hash y tamaño', async () => {
    const client = fakeClient();
    const s = createS3Storage({ bucket: 'b', tempDir: dir, client });
    const r = await s.writeFile('a/b.png', Buffer.from('xyz'));
    expect(r.size).toBe(3);
    expect(client.sent[0].input.Key).toBe('aula/a/b.png');
  });

  it('exists: true, false con NotFound/404 y rethrow del resto', async () => {
    let modo = 'ok';
    const client = fakeClient({
      HeadObjectCommand: () => {
        if (modo === 'nf') { const e = new Error('nf'); e.name = 'NotFound'; throw e; }
        if (modo === '404') { const e = new Error('x'); e.$metadata = { httpStatusCode: 404 }; throw e; }
        if (modo === 'err') { const e = new Error('denegado'); e.name = 'AccessDenied'; throw e; }
        return {};
      },
    });
    const s = createS3Storage({ bucket: 'b', tempDir: dir, client });
    expect(await s.exists('k')).toBe(true);
    modo = 'nf'; expect(await s.exists('k')).toBe(false);
    modo = '404'; expect(await s.exists('k')).toBe(false);
    modo = 'err'; await expect(s.exists('k')).rejects.toThrow('denegado');
  });

  it('readStream devuelve un stream al instante y lee el objeto completo sin Range', async () => {
    const client = fakeClient({ GetObjectCommand: () => ({ Body: Readable.from([Buffer.from('contenido')]) }) });
    const s = createS3Storage({ bucket: 'b', tempDir: dir, client });
    const stream = s.readStream('k.mp4');
    expect(typeof stream.pipe).toBe('function');
    expect((await leer(stream)).toString()).toBe('contenido');
    expect(client.sent[0].input).toEqual({ Bucket: 'b', Key: 'aula/k.mp4' });
  });

  it('readStream con range pide bytes=start-end (end inclusive)', async () => {
    const client = fakeClient({ GetObjectCommand: () => ({ Body: Readable.from([Buffer.from('cde')]) }) });
    const s = createS3Storage({ bucket: 'b', tempDir: dir, client });
    expect((await leer(s.readStream('k', { start: 2, end: 4 }))).toString()).toBe('cde');
    expect(client.sent[0].input.Range).toBe('bytes=2-4');
  });

  it('readStream propaga como evento error tanto el fallo de S3 como el del cuerpo', async () => {
    const c1 = fakeClient({ GetObjectCommand: () => { const e = new Error('NoSuchKey'); e.name = 'NoSuchKey'; throw e; } });
    const s1 = createS3Storage({ bucket: 'b', tempDir: dir, client: c1 });
    await expect(leer(s1.readStream('k'))).rejects.toThrow('NoSuchKey');

    const cuerpo = new Readable({ read() { this.destroy(new Error('corte de red')); } });
    const c2 = fakeClient({ GetObjectCommand: () => ({ Body: cuerpo }) });
    const s2 = createS3Storage({ bucket: 'b', tempDir: dir, client: c2 });
    await expect(leer(s2.readStream('k'))).rejects.toThrow('corte de red');
  });

  it('remove hace DeleteObject e init comprueba el bucket', async () => {
    const client = fakeClient();
    const s = createS3Storage({ bucket: 'b', tempDir: dir, client });
    await s.init();
    await s.remove('k');
    expect(client.sent.map((c) => c.name)).toEqual(['HeadBucketCommand', 'DeleteObjectCommand']);
    expect(client.sent[1].input.Key).toBe('aula/k');
  });

  it('exige bucket', () => {
    expect(() => createS3Storage({ tempDir: dir })).toThrow(/bucket/);
  });
});

describe('createAulaStorage', () => {
  it('sin AULA_S3_BUCKET usa disco', () => {
    const s = createAulaStorage({ AULA_STORAGE_DIR: '/tmp/aula-x' });
    expect(s.root).toBe(path.resolve('/tmp/aula-x'));
    expect(s.bucket).toBeUndefined();
    expect(typeof s.importFile).toBe('function');
  });

  it('con AULA_S3_BUCKET usa S3 con sus valores por defecto', () => {
    const s = createAulaStorage({ AULA_S3_BUCKET: 'mi-bucket', AULA_STORAGE_DIR: '/tmp/aula-y' });
    expect(s.bucket).toBe('mi-bucket');
    expect(s.prefix).toBe('aula/');
    expect(s.root).toBe(path.resolve('/tmp/aula-y'));
    const t = createAulaStorage({ AULA_S3_BUCKET: 'b', AULA_S3_PREFIX: 'x/' });
    expect(t.prefix).toBe('x/');
    expect(t.root).toBe(path.resolve('./.data/aula'));
  });

  it('createDiskStorage sigue exponiendo los mismos métodos que el de S3', () => {
    const d = createDiskStorage('/tmp/aula-z');
    const s = createS3Storage({ bucket: 'b', tempDir: '/tmp/aula-z', client: fakeClient() });
    for (const m of Object.keys(d).filter((k) => typeof d[k] === 'function' && k !== 'tempFile')) {
      expect(typeof s[m], m).toBe('function');
    }
  });
});

describe('migrar-aula-a-s3', () => {
  it('sube los que faltan, salta los existentes y respeta --dry-run', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'aula-mig-'));
    await mkdir(path.join(dir, 'files', '2026', '01'), { recursive: true });
    await writeFile(path.join(dir, 'files', '2026', '01', 'a.pdf'), 'a');
    await writeFile(path.join(dir, 'files', '2026', '01', 'b.pdf'), 'b');
    const yaEsta = (i) => {
      if (i.Key === 'aula/2026/01/a.pdf') return {};
      const e = new Error('nf'); e.name = 'NotFound'; throw e;
    };
    const quieto = () => {};
    const seco = fakeClient({ HeadObjectCommand: yaEsta });
    expect(await migrar({ rootDir: dir, bucket: 'b', dryRun: true, client: seco, log: quieto }))
      .toEqual({ encontrados: 2, subidos: 1, saltados: 1, fallidos: 0 });
    expect(seco.sent.some((c) => c.name === 'PutObjectCommand')).toBe(false);

    const real = fakeClient({ HeadObjectCommand: yaEsta });
    expect(await migrar({ rootDir: dir, bucket: 'b', client: real, log: quieto }))
      .toEqual({ encontrados: 2, subidos: 1, saltados: 1, fallidos: 0 });
    expect(real.sent.filter((c) => c.name === 'PutObjectCommand').map((c) => c.input.Key)).toEqual(['aula/2026/01/b.pdf']);
    await rm(dir, { recursive: true, force: true });
  });
});
