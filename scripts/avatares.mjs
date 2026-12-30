/**
 * Las caras de las tutoras virtuales (api/lib/aula/avatares.js).
 *
 *   node scripts/avatares.mjs                          lista avatares y cursos
 *   node scripts/avatares.mjs --revisar                comprueba fotos y asignaciones
 *   node scripts/avatares.mjs --recortar <id> <foto> --centro 0.30 --arriba 0.03 --lado 0.62
 *   node scripts/avatares.mjs --hoja <salida.jpg>      todas las caras en una hoja
 *
 * Recortar: `centro` es dónde está la cara a lo ancho (0 a 1), `arriba`
 * dónde empieza el recorte y `lado` cuánto mide; los dos últimos, en
 * proporción a la altura de la foto.
 */
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { AVATARES, CURSOS_POR_AVATAR } from '../api/lib/aula/avatares.js';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const web = (id) => path.join(RAIZ, 'public/img/avatares', `${id}.webp`);
const correo = (id) => path.join(RAIZ, 'public/img/correos/avatares', `${id}.jpg`);
const args = process.argv.slice(2);
const valor = (n, d) => { const i = args.indexOf(`--${n}`); return i < 0 ? d : Number(args[i + 1]); };

async function recortar(id, foto) {
  if (!AVATARES.some((a) => a.id === id)) throw new Error(`Primero agrega «${id}» a api/lib/aula/avatares.js.`);
  const { width: w, height: h } = await sharp(foto).metadata();
  const lado = Math.min(Math.round(valor('lado', 0.62) * h), w, h);
  const left = Math.max(0, Math.min(w - lado, Math.round(valor('centro', 0.5) * w - lado / 2)));
  const top = Math.max(0, Math.min(h - lado, Math.round(valor('arriba', 0.03) * h)));
  for (const p of [web(id), correo(id)]) mkdirSync(path.dirname(p), { recursive: true });
  const cara = () => sharp(foto).extract({ left, top, width: lado, height: lado });
  await cara().resize(480, 480).webp({ quality: 82 }).toFile(web(id));
  await cara().resize(192, 192).jpeg({ quality: 84, mozjpeg: true }).toFile(correo(id));
}

async function revisar() {
  const fallas = [];
  for (const a of AVATARES) {
    for (const [p, lado, max] of [[web(a.id), 480, 60_000], [correo(a.id), 192, 20_000]]) {
      if (!existsSync(p)) { fallas.push(`${a.nombre}: falta ${path.relative(RAIZ, p)}`); continue; }
      const m = await sharp(p).metadata();
      if (m.width !== lado || m.height !== lado) fallas.push(`${a.nombre}: ${path.basename(p)} mide ${m.width}×${m.height}`);
      if (statSync(p).size > max) fallas.push(`${a.nombre}: ${path.basename(p)} pesa demasiado`);
    }
  }
  const vistos = new Map();
  for (const [id, cursos] of Object.entries(CURSOS_POR_AVATAR)) {
    if (!AVATARES.some((a) => a.id === id)) fallas.push(`${id}: tiene cursos, pero no existe`);
    for (const c of cursos) {
      if (vistos.has(c)) fallas.push(`${c}: está en ${vistos.get(c)} y en ${id}`);
      vistos.set(c, id);
    }
  }
  try {
    const r = await fetch('https://api.edvanta.co/api/cursos-edvanta', { signal: AbortSignal.timeout(15000) });
    const { data } = await r.json();
    for (const c of data) if (!vistos.has(c.slug)) console.log(`Sin avatar asignado (usa uno por defecto): ${c.slug}`);
  } catch { console.log('No se pudo leer la lista de cursos publicados; se revisó solo el repositorio.'); }
  if (fallas.length) { console.error(fallas.join('\n')); process.exit(1); }
  console.log(`${AVATARES.length} avatares y ${vistos.size} cursos, sin fallas.`);
}

async function hoja(salida) {
  const L = 240; const col = 5;
  const piezas = await Promise.all(AVATARES.map(async (a, i) => ({
    input: await sharp(web(a.id)).resize(L, L).composite([{
      input: Buffer.from(`<svg width="${L}" height="${L}"><rect y="${L - 34}" width="${L}" height="34" fill="${a.color}"/><text x="${L / 2}" y="${L - 11}" font-family="Arial" font-size="18" fill="#fff" text-anchor="middle">${a.nombre}</text></svg>`),
    }]).png().toBuffer(),
    left: (i % col) * L, top: Math.floor(i / col) * L,
  })));
  await sharp({ create: { width: L * col, height: L * Math.ceil(AVATARES.length / col), channels: 3, background: '#fff' } })
    .composite(piezas).jpeg({ quality: 88 }).toFile(salida);
}

if (args[0] === '--recortar') await recortar(args[1], args[2]);
else if (args[0] === '--revisar') await revisar();
else if (args[0] === '--hoja') await hoja(args[1]);
else for (const a of AVATARES) console.log(`${a.nombre} (${a.id}): ${CURSOS_POR_AVATAR[a.id]?.length || 0} cursos\n  ${(CURSOS_POR_AVATAR[a.id] || []).join('\n  ')}`);
