/**
 * Mueve los archivos del aula de un volumen local (el del servidor viejo) a S3.
 *
 * Uso:
 *   AULA_S3_BUCKET=mi-bucket AWS_REGION=us-east-1 \
 *     node scripts/migrar-aula-a-s3.js <carpeta-del-aula> [--dry-run]
 *
 * <carpeta-del-aula> es la misma que AULA_STORAGE_DIR: la que contiene
 * `files/` (con claves tipo 2026/03/<uuid>.mp4). Si se omite, se usa
 * AULA_STORAGE_DIR. Cada archivo se sube con la misma clave que tenía
 * (más AULA_S3_PREFIX, 'aula/' por defecto). Los que ya existen en S3 se
 * saltan, así que se puede repetir sin miedo. No borra nada del origen.
 */
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { S3Client, HeadObjectCommand } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';

async function* recorrer(dir, base = dir) {
  for (const entry of await fsp.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* recorrer(full, base);
    else if (entry.isFile()) yield path.relative(base, full).split(path.sep).join('/');
  }
}

async function existe(client, bucket, key) {
  try {
    await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    return true;
  } catch (err) {
    if (err?.name === 'NotFound' || err?.name === 'NoSuchKey' || err?.$metadata?.httpStatusCode === 404) return false;
    throw err;
  }
}

export async function migrar({ rootDir, bucket, prefix = 'aula/', dryRun = false, client, log = console.log }) {
  const filesDir = path.join(path.resolve(rootDir), 'files');
  const totales = { encontrados: 0, subidos: 0, saltados: 0, fallidos: 0 };
  for await (const key of recorrer(filesDir)) {
    totales.encontrados += 1;
    const destino = `${prefix}${key}`;
    try {
      if (await existe(client, bucket, destino)) {
        totales.saltados += 1;
        log(`saltado (ya existe): ${destino}`);
        continue;
      }
      if (dryRun) {
        totales.subidos += 1;
        log(`[dry-run] subiría: ${destino}`);
        continue;
      }
      const upload = new Upload({
        client,
        params: { Bucket: bucket, Key: destino, Body: fs.createReadStream(path.join(filesDir, key)) },
        queueSize: 4,
        partSize: 64 * 1024 * 1024,
      });
      await upload.done();
      totales.subidos += 1;
      log(`subido: ${destino}`);
    } catch (err) {
      totales.fallidos += 1;
      console.error(`FALLO ${destino}: ${err.message}`);
    }
  }
  return totales;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const rootDir = args.find((a) => !a.startsWith('--')) || process.env.AULA_STORAGE_DIR;
  const bucket = process.env.AULA_S3_BUCKET;
  if (!rootDir || !bucket) {
    console.error('Uso: AULA_S3_BUCKET=<bucket> node scripts/migrar-aula-a-s3.js <carpeta-del-aula> [--dry-run]');
    process.exit(2);
  }
  const region = process.env.AULA_S3_REGION || process.env.AWS_REGION || 'us-east-1';
  const prefix = process.env.AULA_S3_PREFIX || 'aula/';
  const client = new S3Client({ region });
  const t = await migrar({ rootDir, bucket, prefix, dryRun, client });
  console.log(`\n${dryRun ? '[dry-run] ' : ''}Encontrados: ${t.encontrados}  Subidos: ${t.subidos}  Saltados: ${t.saltados}  Fallidos: ${t.fallidos}`);
  process.exit(t.fallidos ? 1 : 0);
}
