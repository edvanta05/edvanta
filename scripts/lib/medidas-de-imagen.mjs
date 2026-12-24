/**
 * Ancho y alto de una imagen de public/, leídos de su cabecera (WebP, PNG,
 * JPEG o GIF), sin dependencias. El prerender los pone en cada <img> del
 * cuerpo para que la página no salte al cargar (CLS): Google lo mide en
 * Core Web Vitals. Devuelve null si el archivo no existe o no se reconoce.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

const cache = new Map();

export function medidasDeBuffer(b) {
  if (b.length < 30) return null;
  // WebP: RIFF....WEBP y un bloque VP8, VP8L o VP8X.
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const tipo = b.toString('ascii', 12, 16);
    if (tipo === 'VP8X') return { ancho: 1 + b.readUIntLE(24, 3), alto: 1 + b.readUIntLE(27, 3) };
    if (tipo === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { ancho: 1 + (bits & 0x3fff), alto: 1 + ((bits >> 14) & 0x3fff) };
    }
    if (tipo === 'VP8 ') return { ancho: b.readUInt16LE(26) & 0x3fff, alto: b.readUInt16LE(28) & 0x3fff };
    return null;
  }
  // PNG: firma y el bloque IHDR.
  if (b.readUInt32BE(0) === 0x89504e47) return { ancho: b.readUInt32BE(16), alto: b.readUInt32BE(20) };
  // GIF
  if (b.toString('ascii', 0, 3) === 'GIF') return { ancho: b.readUInt16LE(6), alto: b.readUInt16LE(8) };
  // JPEG: se recorren los marcadores hasta un SOFn.
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i += 1; continue; }
      const marca = b[i + 1];
      if (marca >= 0xc0 && marca <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marca)) {
        return { ancho: b.readUInt16BE(i + 7), alto: b.readUInt16BE(i + 5) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  return null;
}

/** Medidas de una ruta del sitio (/img/…) buscada en la carpeta public. */
export function medidasDeImagen(src, publico = path.resolve('public')) {
  if (typeof src !== 'string' || !src.startsWith('/') || src.startsWith('//')) return null;
  const limpia = decodeURIComponent(src.split(/[?#]/)[0]);
  if (cache.has(limpia)) return cache.get(limpia);
  let medidas = null;
  try {
    const archivo = path.join(publico, limpia);
    if (archivo.startsWith(publico)) medidas = medidasDeBuffer(readFileSync(archivo));
  } catch { medidas = null; }
  cache.set(limpia, medidas);
  return medidas;
}
