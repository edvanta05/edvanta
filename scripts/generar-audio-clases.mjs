/**
 * Audio de las clases en texto, con ElevenLabs.
 *
 *   node scripts/generar-audio-clases.mjs <paquete> --estimar          caracteres y minutos, sin gastar
 *   node scripts/generar-audio-clases.mjs <paquete> --guion            escribe en pantalla lo que se va a decir
 *   node scripts/generar-audio-clases.mjs <paquete> [--clase <n>]      genera lo que falte
 *
 * Cada clase se graba una sola vez: el resultado queda en
 * public/audio/clases/<paquete>/ y en contenido/experiencias/<paquete>/audio.json
 * con su huella. Si el texto cambia, la huella deja de coincidir, la migración
 * no publica ese audio y aquí se vuelve a grabar solo el tema que cambió.
 *
 * El estudiante nunca llama a ElevenLabs: escucha el archivo ya grabado.
 *
 * Entorno: ELEVENLABS_VOICE_ID (por defecto, Laura) y ELEVENLABS_API_KEY. En
 * una sesión de Claude Code la clave la pone el proxy, sin que nadie la vea.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { leerExperiencia } from '../api/lib/experiencia.js';
import { partesDeClase } from '../api/lib/partes-de-clase.js';
import { pronunciar, siglasSinRegla } from '../contenido/voz/pronunciacion.mjs';

export const VOZ = { nombre: 'Laura', id: process.env.ELEVENLABS_VOICE_ID || 'Pl8gaBI339vz0ZMPYu2b' };
export const MODELO = 'eleven_v4';
const AJUSTES = { stability: 0.5, similarity_boost: 0.75 };
/** Tope por petición: un tema largo se parte entre párrafos, nunca dentro de una frase. */
const TOPE = 2400;
const PAUSA = 0.7; // silencio entre temas, en segundos

const punto = (t) => (/[.!?:…]$/.test(t) ? t : `${t}.`);

/** Lo que se dice en cada parte. */
export function guionDeClase(titulo, d) {
  let capitulo = null;
  return partesDeClase(d).map((p) => {
    const nuevo = p.capitulo !== capitulo;
    capitulo = p.capitulo;
    const cuerpo = p.items
      ? p.items.map(punto).join(' ')
      : p.imagen !== undefined ? `En la imagen: ${punto(p.texto)}`
        : p.figura !== undefined && d.figuras[p.figura].tipo !== 'clave' ? `En la figura: ${punto(p.texto)}` : punto(p.texto);
    // La bienvenida y el objetivo ya se presentan solos; «Empecemos» da paso a la situación.
    const entrada = p.id === 'bienvenida' || p.id === 'objetivo' ? ''
      : p.id === 'situacion' ? `${d.bienvenida ? 'Empecemos.' : punto(titulo)} ${punto(p.titulo)}`
        : p.id === 'objetivos' ? punto(p.titulo)
          : nuevo ? punto(p.titulo) : '';
    return { id: p.id, tema: capitulo, texto: pronunciar(`${entrada} ${cuerpo}`.trim()) };
  });
}

export const huellaDeGuion = (guion) => createHash('sha256').update(JSON.stringify([VOZ.id, MODELO, AJUSTES, guion.map((g) => [g.id, g.texto])])).digest('hex').slice(0, 16);

/** Grupos de partes que se graban juntas: por tema y sin pasar del tope. */
export function tomasDe(guion) {
  const tomas = [];
  for (const g of guion) {
    const u = tomas[tomas.length - 1];
    if (u && u.tema === g.tema && u.texto.length + g.texto.length + 2 <= TOPE) {
      u.partes.push({ id: g.id, desde: u.texto.length + 2 });
      u.texto += `\n\n${g.texto}`;
    } else tomas.push({ tema: g.tema, texto: g.texto, partes: [{ id: g.id, desde: 0 }] });
  }
  return tomas;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await principal();

async function principal() {
  const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const [paquete, ...opciones] = process.argv.slice(2);
  if (!paquete || !/^[a-z0-9-]+$/.test(paquete)) {
    console.error('Uso: node scripts/generar-audio-clases.mjs <paquete> [--estimar | --guion] [--clase <n>]');
    process.exit(2);
  }
  const carpeta = path.join(raiz, 'contenido', 'experiencias', paquete);
  const { CLASES } = await import(pathToFileURL(path.join(carpeta, 'index.mjs')).href);
  const solo = opciones.includes('--clase') ? Number(opciones[opciones.indexOf('--clase') + 1]) : null;
  const archivoManifiesto = path.join(carpeta, 'audio.json');
  const manifiesto = existsSync(archivoManifiesto) ? JSON.parse(readFileSync(archivoManifiesto, 'utf8')) : {};
  const salida = path.join(raiz, 'public', 'audio', 'clases', paquete);
  const cache = path.join(raiz, 'contenido', 'voz', '.cache');
  mkdirSync(cache, { recursive: true });

  let total = 0;
  for (const [i, { titulo, unidad, ...exp }] of CLASES.entries()) {
    if (solo && solo !== i + 1) continue;
    // Esa clase ya tiene su versión en podcast (generar-podcast-clase.mjs): no se reemplaza.
    if (manifiesto[titulo]?.tipo === 'podcast') { console.log(`✓ ${i + 1}. ${titulo} (podcast)`); continue; }
    const guion = guionDeClase(titulo, leerExperiencia(exp));
    const texto = guion.map((g) => g.texto).join('\n\n');
    const huella = huellaDeGuion(guion);
    const listo = manifiesto[titulo]?.huella === huella && existsSync(path.join(raiz, 'public', manifiesto[titulo].url));
    const sueltas = siglasSinRegla(texto);
    total += listo ? 0 : texto.length;
    console.log(`${listo ? '✓' : '·'} ${i + 1}. ${titulo}\n    ${texto.length.toLocaleString('es-CO')} caracteres · unos ${Math.round(texto.split(/\s+/).length / 158)} min${sueltas.length ? `\n    siglas sin regla: ${sueltas.join(', ')}` : ''}`);
    if (opciones.includes('--guion')) console.log(`\n${guion.map((g) => `[${g.id}] ${g.texto}`).join('\n')}\n`);
    if (listo || opciones.includes('--estimar') || opciones.includes('--guion')) continue;
    manifiesto[titulo] = await grabar({ titulo, guion, huella, cache, salida, paquete });
    writeFileSync(archivoManifiesto, `${JSON.stringify(manifiesto, null, 1)}\n`);
  }
  console.log(`\nPor grabar: ${total.toLocaleString('es-CO')} caracteres.`);
}

async function pedir(texto) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ.id}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    // La clave real la agrega el proxy de la sesión; en otro equipo, el entorno.
    headers: { 'content-type': 'application/json', 'xi-api-key': process.env.ELEVENLABS_API_KEY || 'la-pone-el-proxy' },
    body: JSON.stringify({ text: texto, model_id: MODELO, language_code: 'es', voice_settings: AJUSTES, seed: 7 }),
  });
  if (!r.ok) throw new Error(`ElevenLabs respondió ${r.status}: ${(await r.text()).slice(0, 400)}`);
  return r.json();
}

const ffmpeg = (...a) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...a]);
const duracionDe = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

async function grabar({ titulo, guion, huella, cache, salida, paquete }) {
  const pistas = [];
  const marcas = [];
  let t = 0;
  let gastados = 0;
  for (const toma of tomasDe(guion)) {
    const nombre = createHash('sha256').update(JSON.stringify([VOZ.id, MODELO, AJUSTES, toma.texto])).digest('hex').slice(0, 20);
    const base = path.join(cache, nombre);
    if (!existsSync(`${base}.json`)) {
      const { audio_base64: audio, alignment } = await pedir(toma.texto);
      if (!audio || !alignment) throw new Error('La respuesta no trae el audio o los tiempos.');
      writeFileSync(`${base}.mp3`, Buffer.from(audio, 'base64'));
      writeFileSync(`${base}.json`, JSON.stringify(alignment));
      gastados += toma.texto.length;
    }
    const tiempos = JSON.parse(readFileSync(`${base}.json`, 'utf8'));
    // El servicio devuelve los caracteres tal como los recibió; si no cuadran, no se adivina.
    if (tiempos.characters.length !== [...toma.texto].length) throw new Error(`Los tiempos no cuadran con el texto en «${toma.tema}».`);
    const indice = (desde) => [...toma.texto.slice(0, desde)].length;
    toma.partes.forEach((p) => marcas.push([Math.round((t + (p.desde ? tiempos.character_start_times_seconds[indice(p.desde)] : 0)) * 10) / 10, p.id]));
    // A WAV con su silencio al final: así las duraciones suman exacto.
    ffmpeg('-i', `${base}.mp3`, '-af', `apad=pad_dur=${PAUSA}`, '-ar', '44100', '-ac', '1', `${base}.wav`);
    pistas.push(`${base}.wav`);
    t += duracionDe(`${base}.wav`);
  }
  mkdirSync(salida, { recursive: true });
  const slug = titulo.split(/[:(]/)[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
  const archivo = `${slug}-${huella.slice(0, 8)}.mp3`;
  const lista = path.join(cache, 'lista.txt');
  writeFileSync(lista, pistas.map((p) => `file '${p}'`).join('\n'));
  // Volumen parejo entre clases y peso para datos móviles.
  ffmpeg('-f', 'concat', '-safe', '0', '-i', lista, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', '-b:a', '48k', '-metadata', `title=${titulo}`, '-metadata', 'artist=Edvanta', path.join(salida, archivo));
  console.log(`    grabada: ${Math.round(t)} s · ${gastados.toLocaleString('es-CO')} caracteres gastados`);
  return { url: `/audio/clases/${paquete}/${archivo}`, segundos: Math.round(t * 10) / 10, voz: VOZ.nombre, modelo: MODELO, caracteres: guion.reduce((s, g) => s + g.texto.length, 0), huella, marcas };
}
