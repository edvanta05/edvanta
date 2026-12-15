/**
 * Driver de S3 para los archivos del aula.
 *
 * Cumple la misma interfaz que `createDiskStorage`. Las partes de una
 * subida en curso (appendChunk / tempSize / discardTemp) siguen en disco
 * local, en `tempDir`: los dos procesos del cluster comparten host y por
 * eso comparten esos temporales. Solo el archivo ya terminado vive en S3.
 *
 * Credenciales: la cadena estándar del SDK (AWS_ACCESS_KEY_ID,
 * AWS_SECRET_ACCESS_KEY, AWS_REGION o el rol de la máquina).
 */
import fsp from 'node:fs/promises';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { PassThrough } from 'node:stream';
import {
  S3Client, GetObjectCommand, HeadObjectCommand, PutObjectCommand,
  DeleteObjectCommand, HeadBucketCommand,
} from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { createDiskStorage, hashFile } from './storage.js';

const noExiste = (err) => err?.name === 'NotFound' || err?.name === 'NoSuchKey'
  || err?.$metadata?.httpStatusCode === 404;

export function createS3Storage({ bucket, region = 'us-east-1', prefix = 'aula/', tempDir, client } = {}) {
  if (!bucket) throw new Error('createS3Storage necesita el nombre del bucket (AULA_S3_BUCKET)');
  const s3 = client || new S3Client({ region });
  // Los temporales reutilizan el driver de disco tal cual.
  const disk = createDiskStorage(tempDir);
  const objectKey = (key) => `${prefix}${key}`;

  /** Sube un archivo local en streaming (multipart): sirve para 8 GB. */
  async function subirArchivo(key, file, extra = {}) {
    const upload = new Upload({
      client: s3,
      params: { Bucket: bucket, Key: objectKey(key), Body: fs.createReadStream(file), ...extra },
      queueSize: 4,
      partSize: 64 * 1024 * 1024,
    });
    await upload.done();
  }

  return {
    root: disk.root,
    bucket,
    prefix,

    /** Prepara los temporales y comprueba que el bucket responde. */
    async init() {
      await disk.init();
      await s3.send(new HeadBucketCommand({ Bucket: bucket }));
    },

    appendChunk: disk.appendChunk,
    tempSize: disk.tempSize,
    discardTemp: disk.discardTemp,

    /** Hash y tamaño desde el temporal, subida a S3 y borrado del temporal. */
    async finalize(key) {
      const from = disk.tempFile(key);
      const sha256 = await hashFile(from);
      const { size } = await fsp.stat(from);
      await subirArchivo(key, from);
      await fsp.rm(from, { force: true });
      return { sha256, size };
    },

    /** Sube un archivo local ya existente (datos demostrativos, importaciones). */
    async importFile(key, sourcePath) {
      const sha256 = await hashFile(sourcePath);
      const { size } = await fsp.stat(sourcePath);
      await subirArchivo(key, sourcePath);
      return { sha256, size };
    },

    async writeFile(key, buffer) {
      await s3.send(new PutObjectCommand({ Bucket: bucket, Key: objectKey(key), Body: buffer }));
      return { sha256: crypto.createHash('sha256').update(buffer).digest('hex'), size: buffer.length };
    },

    async exists(key) {
      try {
        await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: objectKey(key) }));
        return true;
      } catch (err) {
        if (noExiste(err)) return false;
        throw err;
      }
    },

    /**
     * Devuelve el Readable de inmediato (como fs.createReadStream) y pide el
     * objeto en segundo plano. `range` es { start, end } con end inclusive,
     * igual que en fs y en la cabecera HTTP. Los fallos salen como 'error'.
     */
    readStream(key, range) {
      const out = new PassThrough();
      let body = null;
      // Si el cliente cierra la conexión, se corta también la descarga de S3.
      out.on('close', () => { if (body && !body.destroyed) body.destroy(); });
      const params = { Bucket: bucket, Key: objectKey(key) };
      if (range) params.Range = `bytes=${range.start}-${range.end ?? ''}`;
      s3.send(new GetObjectCommand(params)).then((res) => {
        if (out.destroyed) { res.Body?.destroy?.(); return; }
        body = res.Body;
        body.on('error', (err) => out.destroy(err));
        body.pipe(out);
      }, (err) => out.destroy(err));
      return out;
    },

    async remove(key) {
      await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: objectKey(key) }));
    },
  };
}

/** S3 si hay AULA_S3_BUCKET; si no, disco (desarrollo y pruebas). */
export function createAulaStorage(env = process.env) {
  const dir = env.AULA_STORAGE_DIR || './.data/aula';
  if (env.AULA_S3_BUCKET) {
    return createS3Storage({
      bucket: env.AULA_S3_BUCKET,
      region: env.AULA_S3_REGION || env.AWS_REGION || 'us-east-1',
      prefix: env.AULA_S3_PREFIX || 'aula/',
      tempDir: dir,
    });
  }
  return createDiskStorage(dir);
}
