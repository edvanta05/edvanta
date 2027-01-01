/**
 * La práctica de conversación con Megan, la tutora virtual del curso de inglés.
 *
 *   node scripts/practica-con-megan.mjs
 *
 * No graba nada: usa las mismas grabaciones de los videos (contenido/voz/ingles)
 * y las copia a public/audio/ingles/megan, porque contenido/voz no va al sitio.
 * Escribe src/aula/avatar/practica-ingles.json: por clase, lo que dice Megan, la
 * ayuda para responder y cuánto abre la boca en cada instante (`b`, 20 por segundo).
 * Se vuelve a correr si cambian las clases o sus grabaciones.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLASES_DEL_AULA, UNIDADES } from './lib/ingles.mjs';
import { aperturaDe } from '../contenido/idiomas/ingles-a1-farmaceuticos/aperturas.mjs';
import { decir, MODELO, UNA_PREGUNTA } from './lib/voz-de-ingles.mjs';
import { VOCES } from '../contenido/voz/ingles/voces.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const destino = path.join(raiz, 'public', 'audio', 'ingles', 'megan');
mkdirSync(destino, { recursive: true });
const HZ = 8000;
const CUADRO = HZ / 20;

/** Volumen por cuadro, de 0 a 9, relativo al pico de la misma frase. */
function boca(mp3) {
  const b = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', mp3, '-f', 's16le', '-ac', '1', '-ar', String(HZ), '-'], { maxBuffer: 1 << 26 });
  const xs = new Int16Array(b.buffer, b.byteOffset, b.length >> 1);
  const rms = [];
  for (let i = 0; i < xs.length; i += CUADRO) {
    const t = xs.subarray(i, i + CUADRO);
    rms.push(Math.sqrt(t.reduce((s, x) => s + x * x, 0) / t.length));
  }
  const tope = [...rms].sort((a, c) => a - c)[Math.floor(rms.length * 0.95)] || 1;
  return rms.map((r) => Math.min(9, Math.round((r / tope) * 9))).join('');
}

const hechas = new Map();
function dice(texto) {
  const id = createHash('sha256').update(JSON.stringify([VOCES.sarah, MODELO, decir(texto)])).digest('hex').slice(0, 16);
  if (!hechas.has(id)) {
    const mp3 = path.join(raiz, 'contenido', 'voz', 'ingles', `${id}.mp3`);
    if (!existsSync(mp3)) throw new Error(`Megan no tiene grabada: «${texto}». Grábala con scripts/video-de-ingles.mjs.`);
    copyFileSync(mp3, path.join(destino, `${id}.mp3`));
    hechas.set(id, boca(mp3));
  }
  return { t: texto, a: id, b: hechas.get(id) };
}

const clases = {};
for (const { llave, titulo } of CLASES_DEL_AULA) {
  const [u, n] = llave.split('.').map(Number);
  const c = UNIDADES[u - 1].CLASES[n - 1];
  if (!c) { clases[titulo] = { llave }; continue; } // el repaso ofrece las cinco conversaciones de su unidad
  const a = aperturaDe(u, n);
  clases[titulo] = {
    llave,
    corto: c.titulo,
    turnos: c.conversa.map(([en, ayuda]) => ({ ...dice(UNA_PREGUNTA(en)), ayuda })),
    cierre: dice(a.despedida),
  };
}
writeFileSync(path.join(raiz, 'src', 'aula', 'avatar', 'practica-ingles.json'), `${JSON.stringify(clases)}\n`);
console.log(`${Object.values(clases).filter((c) => c.turnos).length} conversaciones y ${hechas.size} grabaciones reutilizadas.`);
