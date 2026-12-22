#!/usr/bin/env node
/**
 * ============================================================
 *  generar-correos-imagenes.mjs — Portadas en JPG para los correos
 *
 *  Outlook no abre WebP. Convierte cada portada del catálogo que está en
 *  api/lib/aula/correo-portadas.js a JPG de 960 px en
 *  public/img/correos/cursos/. No toca las originales. Las fotos y los
 *  logos de public/img/correos/ vienen del diseño y no se regeneran aquí.
 *
 *  Uso: node scripts/generar-correos-imagenes.mjs
 * ============================================================
 */
import { mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { PORTADAS_DE_CORREO } from '../api/lib/aula/correo-portadas.js';

const PUBLICO = join(dirname(dirname(fileURLToPath(import.meta.url))), 'public');
let peso = 0;
for (const [origen, destino] of Object.entries(PORTADAS_DE_CORREO)) {
  const salida = join(PUBLICO, destino);
  mkdirSync(dirname(salida), { recursive: true });
  // eslint-disable-next-line no-await-in-loop
  await sharp(join(PUBLICO, origen)).resize({ width: 960, withoutEnlargement: true })
    .flatten({ background: '#ffffff' }).jpeg({ quality: 72, mozjpeg: true }).toFile(salida);
  peso += statSync(salida).size;
}
console.log(`${Object.keys(PORTADAS_DE_CORREO).length} portadas en public/img/correos/cursos/ (${Math.round(peso / 1024)} KB)`);
