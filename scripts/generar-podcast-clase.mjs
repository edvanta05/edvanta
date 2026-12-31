/**
 * Clase en formato podcast: guion propio, dos voces y música suave.
 *
 *   node scripts/generar-podcast-clase.mjs <paquete> --clase <n> --guion     lo que se va a decir, sin gastar
 *   node scripts/generar-podcast-clase.mjs <paquete> --clase <n>             graba lo que falte y mezcla
 *   node scripts/generar-podcast-clase.mjs <paquete> --clase <n> --master <salida.mp3>   además, copia en alta calidad
 *
 * El guion está en contenido/voz/podcast/<paquete>.mjs y la música en
 * contenido/voz/pistas/. El resultado reemplaza la lectura en voz alta de esa
 * clase en contenido/experiencias/<paquete>/audio.json: el reproductor del
 * aula lo toma igual, con sus marcas y con la transcripción de lo que suena.
 *
 * Cada línea se graba una vez (contenido/voz/.cache): al corregir una, solo
 * se paga esa. Entorno: ELEVENLABS_API_KEY; en Claude Code la pone el proxy.
 */
import { createHash } from 'node:crypto';
import { execFile, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { leerExperiencia } from '../api/lib/experiencia.js';
import { partesDeClase } from '../api/lib/partes-de-clase.js';
import { pronunciar, siglasSinRegla } from '../contenido/voz/pronunciacion.mjs';
import { guionDeClase } from './generar-audio-clases.mjs';

export const MODELO = 'eleven_v4';
const PARECIDO = 0.8;
export const PAUSA = 0.5; // entre líneas, si la línea no pide otra
const COLA = 7.5; // la música que cierra, después de la última palabra
/** Cada pista suena parecido de fuerte aunque venga con otro volumen. */
export const NIVEL_VOZ = -17;
const NIVEL_MUSICA = -28;
const NIVEL_CORTINA = -22;

const sha = (x, n) => createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0, n);
export const sinIntencion = (t) => t.replace(/\s*\[[^\]]*\]\s*/g, ' ').replace(/ +/g, ' ').trim();

/** Huella del texto escrito: el guion dice con cuál se revisó. */
export const huellaDeLectura = (titulo, d) => sha(guionDeClase(titulo, d).map((g) => [g.id, g.texto]), 16);
export const huellaDePodcast = (podcast, voces) => sha([MODELO, PARECIDO, voces, podcast.partes], 16);

/** Transcripción de cada parte, línea por línea: lo que se oye, escrito como en la clase. */
export const transcripcion = (podcast) => Object.fromEntries(podcast.partes.map((p) => [
  p.id, p.lineas.map((l) => `${l.quien || l.voz === 'doctora' ? `${l.quien || 'Doctora'}: ` : ''}${sinIntencion(l.texto)}`),
]));

/** Errores que se pueden ver sin oír: partes que no existen, sin contar o siglas sin regla. */
export function revisarPodcast(podcast, voces, d) {
  const ids = partesDeClase(d).map((p) => p.id);
  const contadas = podcast.partes.flatMap((p) => [p.id, ...(p.cubre || [])]);
  const dicho = pronunciar(podcast.partes.flatMap((p) => p.lineas.map((l) => sinIntencion(l.texto))).join(' '));
  return [
    ...contadas.filter((x) => !ids.includes(x)).map((x) => `La parte «${x}» no está en la clase.`),
    ...ids.filter((x) => !contadas.includes(x)).map((x) => `Nadie cuenta la parte «${x}» de la clase.`),
    ...contadas.filter((x, i) => contadas.indexOf(x) !== i).map((x) => `La parte «${x}» se cuenta dos veces.`),
    ...podcast.partes.flatMap((p) => p.lineas).filter((l) => !voces[l.voz]).map((l) => `No hay voz «${l.voz}».`),
    ...siglasSinRegla(dicho).map((s) => `Sigla sin regla: ${s}`),
  ];
}

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Arma el episodio con sus líneas en el tiempo ({ t, fin } en segundos).
 * Con `soloGrabado` no gasta: si falta la grabación de una línea, se detiene.
 */
export async function armarPodcast(podcast, voces, { soloGrabado = false } = {}) {
  const lineas = podcast.partes.flatMap((p) => p.lineas.map((l, i) => ({ ...l, parte: p, i })));
  const cache = path.join(raiz, 'contenido', 'voz', '.cache');
  mkdirSync(cache, { recursive: true });
  const faltan = lineas.filter((l) => !existsSync(`${baseDe(l, voces[l.voz], cache)}.mp3`));
  if (soloGrabado && faltan.length) throw new Error(`Faltan ${faltan.length} líneas por grabar: corre antes generar-podcast-clase.mjs.`);
  let gastados = 0;
  // De a cuatro: el servicio limita las peticiones a la vez.
  const cola = [...lineas];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (cola.length) {
      const l = cola.shift();
      const nueva = await grabarLinea(l, voces[l.voz], cache);
      if (nueva) gastados += pronunciar(l.texto).length;
    }
  }));
  // Aparte, para poder armar varias clases a la vez.
  const trabajo = mkdtempSync(path.join(tmpdir(), 'podcast-'));
  const { voz, marcas, eventos, fin } = armarVoz(lineas, voces, trabajo);
  const mezcla = mezclar({ voz, eventos, fin, cache: trabajo, pistas: path.join(raiz, 'contenido', 'voz', 'pistas') });
  return { mezcla, marcas, lineas, gastados, segundos: duracionDe(mezcla) };
}

/** Nombre del archivo de una clase: su título hasta los dos puntos. */
export const archivoDeClase = (titulo) => titulo.split(/[:(]/)[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);

async function principal() {
  const [paquete, ...opciones] = process.argv.slice(2);
  const valor = (o) => (opciones.includes(o) ? opciones[opciones.indexOf(o) + 1] : null);
  const n = Number(valor('--clase'));
  if (!paquete || !/^[a-z0-9-]+$/.test(paquete) || !n) {
    console.error('Uso: node scripts/generar-podcast-clase.mjs <paquete> --clase <n> [--guion] [--master <salida.mp3>]');
    process.exit(2);
  }
  const carpeta = path.join(raiz, 'contenido', 'experiencias', paquete);
  const { CLASES } = await import(pathToFileURL(path.join(carpeta, 'index.mjs')).href);
  const { PODCAST, VOCES } = await import(pathToFileURL(path.join(raiz, 'contenido', 'voz', 'podcast', `${paquete}.mjs`)).href);
  const { titulo, unidad, ...exp } = CLASES[n - 1];
  const podcast = PODCAST[titulo];
  if (!podcast) throw new Error(`«${titulo}» no tiene guion de podcast.`);
  const d = leerExperiencia(exp);
  const lectura = huellaDeLectura(titulo, d);
  const errores = revisarPodcast(podcast, VOCES, d);
  if (podcast.lectura !== lectura) errores.push(`El guion se revisó con otra versión de la clase. Reléelo y pon lectura: '${lectura}'.`);

  const lineas = podcast.partes.flatMap((p) => p.lineas.map((l, i) => ({ ...l, parte: p, i })));
  const caracteres = lineas.reduce((s, l) => s + pronunciar(l.texto).length, 0);
  console.log(`${titulo}\n  ${lineas.length} líneas · ${caracteres.toLocaleString('es-CO')} caracteres`);
  if (opciones.includes('--guion')) console.log(lineas.map((l) => `[${l.parte.id}] ${l.voz}: ${pronunciar(l.texto)}`).join('\n'));
  if (errores.length) { console.error(errores.map((e) => `  ✗ ${e}`).join('\n')); process.exit(1); }
  if (opciones.includes('--guion')) return;

  const { mezcla, marcas, gastados, segundos: dura } = await armarPodcast(podcast, VOCES);
  const huella = huellaDePodcast(podcast, VOCES);
  const url = `/audio/clases/${paquete}/${archivoDeClase(titulo)}-podcast-${huella.slice(0, 8)}.mp3`;
  mkdirSync(path.dirname(path.join(raiz, 'public', url)), { recursive: true });
  const etiquetas = ['-metadata', `title=${titulo}`, '-metadata', 'artist=Edvanta'];
  // Para el celular: voz clara y música, en unos 5 MB.
  ffmpeg('-i', mezcla, '-ac', '1', '-ar', '44100', '-b:a', '64k', ...etiquetas, path.join(raiz, 'public', url));
  if (valor('--master')) ffmpeg('-i', mezcla, '-b:a', '192k', ...etiquetas, valor('--master'));

  const segundos = Math.round(dura * 10) / 10;
  const archivo = path.join(carpeta, 'audio.json');
  const manifiesto = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : {};
  manifiesto[titulo] = { tipo: 'podcast', url, segundos, voz: [...new Set(lineas.map((l) => VOCES[l.voz].nombre))].join(' y '), modelo: MODELO, caracteres, huella, marcas, textos: transcripcion(podcast) };
  writeFileSync(archivo, `${JSON.stringify(manifiesto, null, 1)}\n`);
  console.log(`  ${Math.floor(segundos / 60)}:${String(Math.round(segundos % 60)).padStart(2, '0')} min · ${gastados.toLocaleString('es-CO')} caracteres gastados\n  public${url}`);
}

const ffmpeg = (...a) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...a]);
const duracionDe = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

const baseDe = (l, voz, cache) => path.join(cache, `p-${sha([voz.id, voz.estabilidad, MODELO, PARECIDO, l.toma || 7, pronunciar(l.texto)], 20)}`);

export async function grabarLinea(l, voz, cache) {
  l.base = baseDe(l, voz, cache);
  const nueva = !existsSync(`${l.base}.mp3`);
  if (nueva) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voz.id}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'xi-api-key': process.env.ELEVENLABS_API_KEY || 'la-pone-el-proxy' },
      // `toma` en una línea del guion pide otra interpretación del mismo texto.
      body: JSON.stringify({ text: pronunciar(l.texto), model_id: MODELO, language_code: 'es', voice_settings: { stability: voz.estabilidad, similarity_boost: PARECIDO }, seed: l.toma || 7 }),
    });
    if (!r.ok) throw new Error(`ElevenLabs respondió ${r.status}: ${(await r.text()).slice(0, 400)}`);
    writeFileSync(`${l.base}.mp3`, Buffer.from(await r.arrayBuffer()));
  }
  if (!nueva && existsSync(`${l.base}.wav`)) return false;
  // Sin el silencio de los bordes: las pausas las decide el guion.
  const borde = 'silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.06';
  await promisify(execFile)('ffmpeg', ['-loglevel', 'error', '-y', '-i', `${l.base}.mp3`, '-af', `${borde},areverse,${borde},areverse,highpass=f=70`, '-ar', '44100', '-ac', '1', `${l.base}.wav`]);
  return nueva;
}

/** Fuerza percibida de un archivo, en LUFS. */
export function lufs(f) {
  // ffmpeg escribe la medida en la salida de errores.
  const t = execFileSync('sh', ['-c', 'ffmpeg -hide_banner -nostats -i "$1" -af ebur128 -f null - 2>&1', 'sh', f], { encoding: 'utf8', maxBuffer: 1e8 });
  return Number(t.slice(t.lastIndexOf('Integrated loudness')).match(/I:\s*(-?[\d.]+) LUFS/)[1]);
}

/** Pone las líneas en el tiempo y anota qué parte suena y qué música entra. */
function armarVoz(lineas, voces, cache) {
  // Una frase corta no se puede medir sola: a cada voz, una sola ganancia.
  const ganancia = {};
  for (const v of new Set(lineas.map((l) => l.voz))) {
    const lista = path.join(cache, `voz-${v}.txt`);
    writeFileSync(lista, lineas.filter((l) => l.voz === v).map((l) => `file '${l.base}.wav'`).join('\n'));
    ffmpeg('-f', 'concat', '-safe', '0', '-i', lista, path.join(cache, `voz-${v}.wav`));
    ganancia[v] = NIVEL_VOZ - lufs(path.join(cache, `voz-${v}.wav`));
  }
  const marcas = [];
  const eventos = [];
  const piezas = [];
  let t = 0;
  for (const l of lineas) {
    if (l.i === 0) {
      const s = Math.round(t * 10) / 10;
      // Las partes que resume van antes, en el mismo segundo: se puede saltar a ellas y suena la principal.
      (l.parte.cubre || []).forEach((x) => marcas.push([s, x]));
      marcas.push([s, l.parte.id]);
      if (l.parte.pista) eventos.push({ pista: l.parte.pista, t: l.parte.cortina === undefined ? t - 1.6 : null });
    }
    const pausa = l.pausa ?? PAUSA;
    const f = path.join(cache, `${piezas.length}.listo.wav`);
    const sala = voces[l.voz].consultorio ? 'highpass=f=130,aecho=1:0.95:17|29|43:0.13|0.09|0.06,' : '';
    ffmpeg('-i', `${l.base}.wav`, '-af', `${sala}volume=${ganancia[l.voz].toFixed(2)}dB,acompressor=threshold=-20dB:ratio=2.2:attack=12:release=180:makeup=1.3,alimiter=limit=0.8:level=0,apad=pad_dur=${pausa}`, '-ar', '44100', '-ac', '1', f);
    piezas.push(f);
    l.t = t;
    t += duracionDe(f);
    l.fin = t - pausa;
    if (l.parte.cortina === l.i) {
      eventos.push({ cortina: t - pausa - 0.2 });
      eventos.find((e) => e.t === null).t = t + 5;
    }
  }
  const lista = path.join(cache, 'podcast.txt');
  writeFileSync(lista, piezas.map((p) => `file '${p}'`).join('\n'));
  const voz = path.join(cache, 'podcast-voz.wav');
  ffmpeg('-f', 'concat', '-safe', '0', '-i', lista, voz);
  return { voz, marcas, eventos, fin: duracionDe(voz) };
}

/** Voz al frente; la música baja cuando alguien habla y sube en las pausas. */
function mezclar({ voz, eventos, fin, cache, pistas }) {
  const entradas = ['-i', voz];
  const filtros = [];
  const buses = [];
  const camas = eventos.filter((e) => e.pista).sort((a, b) => a.t - b.t);
  const cierre = fin - 9;
  const poner = (archivo, { desde, hasta, entra, sale, nivel, salto = 0, repetir = false }) => {
    const k = entradas.filter((x) => x === '-i').length;
    if (repetir) entradas.push('-stream_loop', '-1');
    entradas.push('-i', archivo);
    const dura = hasta - desde;
    filtros.push(`[${k}:a]aresample=44100,aformat=channel_layouts=stereo,atrim=${salto}:${(salto + dura).toFixed(2)},asetpts=PTS-STARTPTS,volume=${(nivel - lufs(archivo)).toFixed(2)}dB,afade=t=in:d=${entra},afade=t=out:st=${(dura - sale).toFixed(2)}:d=${sale},adelay=${Math.round(desde * 1000)}:all=1[m${k}]`);
    buses.push(`[m${k}]`);
  };
  camas.forEach((c, i) => poner(path.join(pistas, `${c.pista}.mp3`), {
    desde: c.t, hasta: i + 1 < camas.length ? camas[i + 1].t + 3 : cierre + 4, entra: 3, sale: 3, nivel: NIVEL_MUSICA, repetir: true,
  }));
  const cortina = path.join(pistas, 'cortina.mp3');
  const larga = duracionDe(cortina);
  const inicio = eventos.find((e) => e.cortina !== undefined);
  if (inicio) poner(cortina, { desde: inicio.cortina, hasta: inicio.cortina + 12, entra: 0.05, sale: 5, nivel: NIVEL_CORTINA });
  // Al final entra a tiempo para terminar con su propio acorde.
  const total = fin + COLA;
  const desde = Math.max(cierre, total - larga);
  poner(cortina, { desde, hasta: total, entra: 3.5, sale: 1.2, nivel: NIVEL_CORTINA, salto: Math.max(0, larga - (total - desde)) });

  const previa = path.join(cache, 'podcast-mezcla.wav');
  ffmpeg(...entradas, '-filter_complex', [
    `[0:a]apad=pad_dur=${COLA},aformat=channel_layouts=stereo,asplit=2[v][llave]`,
    ...filtros,
    `${buses.join('')}amix=inputs=${buses.length}:normalize=0:duration=longest[musica]`,
    // Un hueco en los medios deja sitio a la voz.
    '[musica]equalizer=f=2200:t=q:w=0.9:g=-4,lowpass=f=11000[eq]',
    '[eq][llave]sidechaincompress=threshold=0.006:ratio=8:attack=70:release=1000:makeup=1[baja]',
    '[v][baja]amix=inputs=2:normalize=0:duration=first[mix]',
  ].join(';'), '-map', '[mix]', '-ar', '44100', previa);
  // Un solo ajuste para todo el episodio: no aplasta los susurros ni los énfasis.
  const salida = path.join(cache, 'podcast-final.wav');
  ffmpeg('-i', previa, '-af', `volume=${(-16 - lufs(previa)).toFixed(2)}dB,alimiter=limit=0.84:level=0`, '-ar', '44100', salida);
  return salida;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await principal();
