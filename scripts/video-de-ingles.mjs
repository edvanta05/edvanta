/**
 * Los videos del curso de inglés: las láminas de cada clase con sus voces.
 *
 *   node scripts/video-de-ingles.mjs <unidad> --estimar             caracteres por grabar, sin gastar
 *   node scripts/video-de-ingles.mjs <unidad> --grabar              graba lo que falte
 *   node scripts/video-de-ingles.mjs <unidad> --revisar [--nuevas]  transcribe cada línea (o solo las que no están en git) y avisa si no coincide
 *   node scripts/video-de-ingles.mjs <unidad> [--clase <n>]         arma los MP4 con lo ya grabado
 *
 * Cada línea se graba una vez en contenido/voz/ingles/ y se reutiliza: la
 * conversación suena dos veces y cada frase se repite sin volver a pagar.
 * Deja el MP4, la portada y los subtítulos en public/videos/clases/ingles-a1/
 * y lo anota en contenido/idiomas/ingles-a1-farmaceuticos/videos.json.
 * Si una toma sale mal, se borra y se graba otra con SEMILLA=<n>.
 * La clave de ElevenLabs la pone el proxy de la sesión (o ELEVENLABS_API_KEY).
 */
import { execFile, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { UNIDADES } from './lib/ingles.mjs';
import { aperturaDe } from '../contenido/idiomas/ingles-a1-farmaceuticos/aperturas.mjs';
import { PERSONAJES, SUELTAS, VOCES } from '../contenido/voz/ingles/voces.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [u, ...op] = process.argv.slice(2);
const U = UNIDADES[Number(u) - 1];
if (!U) { console.error('Uso: node scripts/video-de-ingles.mjs <1-12> [--estimar | --grabar | --revisar] [--clase <n>]'); process.exit(2); }
const solo = op.includes('--clase') ? Number(op[op.indexOf('--clase') + 1]) : null;
const MODELO = 'eleven_v4';
const HZ = 44100;
const FPS = 25;
const voz = path.join(raiz, 'contenido', 'voz', 'ingles');
const PAQUETE = 'ingles-a1';
/** Las láminas de una unidad; la pantalla final de cada clase se agrega después. */
const HOJAS = 34;

// ── El guion ─────────────────────────────────────────────────
/** Lo que se dice no siempre se escribe igual: letras sueltas y siglas. */
const CIFRAS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const cifras = (n) => [...n].map((d) => CIFRAS[d]).join(', ');
const decir = (t) => t
  .replace(/\b[A-Z](?:-[A-Z])+\b/g, (x) => x.split('-').join('... '))
  .replace(/\b([A-Z])(\d{3})\b/g, (_, l, n) => `${l}, ${cifras(n)}`)
  .replace(/\b0(\d)\/0(\d)\/20(\d\d)\b/g, (_, x, y, z) => `oh ${CIFRAS[x]}, oh ${CIFRAS[y]}, twenty ${z}`)
  .replace(/\([^)]*\) ?/g, '').replace(/[«»]/g, '').replace(/ …|…/g, '').replace(/ — | \/ /g, ' ').replace(/ · /g, '. ');
/** La forma correcta a veces trae una glosa: «May cause…» = puede causar. */
const soloIngles = (t) => (t === '05/06 = May 6' ? 'May sixth.' : decir(t.split(' = ')[0]));
const suelta = (t) => { const x = t.replace(/ «.*»/, ''); return SUELTAS[x] || x; };
const narra = (texto) => ({ quien: 'Narradora', texto });
const habla = (quien, texto, extra = {}) => ({ quien, texto, ...extra });

/** Pasos: hoja que se ve, qué se resalta, qué sigue oculto, qué suena y cuánto silencio queda. */
function guion(c, base, n) {
  const P = [];
  const paso = (hoja, linea, { foco = null, oculto = [], calla = 0.6 } = {}) => P.push({ hoja: base + hoja, linea, foco, oculto, calla });
  const resp = ['.resp'];
  const conversacion = (d, hoja, sel, oculto) => d.forEach(([q, en], i) => paso(hoja, habla(q, en), { foco: sel && [sel, i], oculto, calla: 0.45 }));
  // Cómo abre y cierra cada clase: contenido/idiomas/ingles-a1-farmaceuticos/aperturas.mjs.
  const a = aperturaDe(Number(u), n);
  paso(0, narra(a.saludo), { calla: 0.25 });
  paso(0, habla('Megan', c.titulo), { calla: 0.6 });
  paso(0, narra(a.aprende), { foco: ['.caja', 0], calla: 0.4 });
  paso(0, narra(a.empecemos), { calla: 0.9 });
  const cerrar = () => {
    const fin = HOJAS + n - 1 - base;
    paso(fin, narra(a.teToca), { oculto: ['.ch', '.nota'], calla: 0.3 });
    paso(fin, narra(a.actividad), { oculto: ['.ch', '.nota'], calla: 0.7 });
    paso(fin, narra('Por ejemplo:'), { oculto: ['.nota'], calla: 0.2 });
    paso(fin, habla('Megan', a.ejemplo), { foco: ['.ch', 0], oculto: ['.nota'], calla: 1 });
    paso(fin, narra(a.conversa), { calla: 0.5 });
    paso(fin, habla('Megan', a.despedida), { calla: 3 });
    return P;
  };
  if (c.escucha) {
    paso(0, narra('Repaso de la unidad. Primero, escucha la conversación sin leer.'), { calla: 1 });
    conversacion(c.escucha.dialogo, 0, null, []);
    paso(1, narra('Ahora escúchala otra vez y lee.'), { oculto: resp });
    conversacion(c.escucha.dialogo, 1, '.ch>div', resp);
    paso(1, narra('¿Qué entendiste? Pausa el video y responde.'), { foco: ['.preg', 0], oculto: resp, calla: 9 });
    paso(1, narra('Estas son las respuestas.'), { foco: ['.resp', 0], calla: 7 });
    paso(2, narra('Ahora haz la misión con la tutora y revisa estos cuatro puntos.'), { calla: 9 });
    return cerrar();
  }
  paso(0, narra('Primero, escucha la conversación sin leer.'), { calla: 1 });
  conversacion(c.dialogo, 0, null, []);
  paso(1, narra('Ahora escúchala otra vez y lee.'), { oculto: resp });
  conversacion(c.dialogo, 1, '.ch>div', resp);
  paso(1, narra('¿Qué entendiste? Pausa el video y responde.'), { foco: ['.preg', 0], oculto: resp, calla: 7 });
  paso(1, narra('Estas son las respuestas.'), { foco: ['.resp', 0], calla: 5 });
  paso(2, narra('Cinco frases para usar hoy. Escucha y repite en voz alta.'));
  c.frases.forEach(([en], i) => { for (let v = 0; v < 2; v += 1) paso(2, habla('Laura', en), { foco: ['.fr>li', i], calla: 2.2 + en.length * 0.035 }); });
  paso(3, narra('Fíjate en esta diferencia.'), { foco: ['.xy', 0], oculto: ['.son'], calla: 1.5 });
  paso(3, habla('Laura', c.fijate.bien, { dice: soloIngles(c.fijate.bien) }), { foco: ['.xy .si', 0], oculto: ['.son'], calla: 3 });
  paso(3, narra('Ahora afina el oído. Escucha cada par y repite.'), { foco: ['.son', 0] });
  c.sonido.pares.forEach((par, i) => { for (let v = 0; v < 2; v += 1) par.slice(0, 2).forEach((x, k) => paso(3, habla('Laura', x, { dice: decir(suelta(x)) }), { foco: ['.par>div', i], calla: k ? 1.8 : 0.7 })); });
  paso(4, narra('Conversa con Megan, tu tutora virtual. Ella pregunta y tú respondes con tus datos.'), { foco: ['.tut', 0], oculto: resp });
  c.conversa.forEach(([en], i) => paso(4, habla('Megan', en.replace(/ \/ What does she do\?| \/ Where does she work\?/g, '')), { foco: ['.tut>div', i * 2, i * 2 + 1], oculto: resp, calla: 4.5 }));
  paso(5, narra('Otra escena. Escucha y responde la pregunta.'), { foco: ['.dos.r>.col', 0], oculto: ['.qa'] });
  conversacion(c.otra.dialogo, 5, '.mini>div', ['.qa']);
  paso(5, narra('Estas son las respuestas.'), { foco: ['.qa', 0], calla: 3 });
  paso(5, narra('Repasa estas frases mañana, en tres días y en una semana.'), { foco: ['.dos.r>.col', 1], calla: 2.5 });
  return cerrar();
}
const clases = [...U.CLASES.map((c, i) => ({ n: i + 1, titulo: c.titulo, pasos: guion(c, 1 + i * 6, i + 1) })), { n: 6, titulo: U.CIERRE.titulo, pasos: guion(U.CIERRE, 31, 6) }]
  .filter((c) => !solo || c.n === solo);

const vozDe = (l, dialogo) => {
  const v = PERSONAJES[`${dialogo}:${l.quien}`] || PERSONAJES[l.quien];
  if (!VOCES[v]) throw new Error(`Falta la voz de «${l.quien}» (unidad ${u}) en contenido/voz/ingles/voces.mjs.`);
  return VOCES[v];
};
const archivo = (l) => path.join(voz, `${createHash('sha256').update(JSON.stringify([vozDe(l, u), MODELO, l.dice || decir(l.texto)])).digest('hex').slice(0, 16)}.mp3`);
const unicas = [...new Map(clases.flatMap((c) => c.pasos).map(({ linea: l }) => [archivo(l), l]))];
const faltan = unicas.filter(([f]) => !existsSync(f));
const enTandas = async (xs, n, f) => { const cola = [...xs]; await Promise.all(Array.from({ length: n }, async () => { while (cola.length) await f(cola.shift()); })); };

if (op.includes('--estimar')) {
  console.log(`${unicas.length} líneas, ${faltan.length} por grabar: ${faltan.reduce((s, [, l]) => s + (l.dice || decir(l.texto)).length, 0)} caracteres.`);
  process.exit(0);
}
const clave = { 'xi-api-key': process.env.ELEVENLABS_API_KEY || 'la-pone-el-proxy' };
const ejecutar = promisify(execFile);
// curl y no fetch: respeta el proxy de la sesión.
if (op.includes('--grabar')) {
  mkdirSync(voz, { recursive: true });
  let gasto = 0;
  await enTandas(faltan, 3, async ([f, l]) => {
    const texto = l.dice || decir(l.texto);
    const cuerpo = { text: texto, model_id: MODELO, language_code: l.quien === 'Narradora' ? 'es' : 'en', seed: Number(process.env.SEMILLA) || 7, voice_settings: { stability: 0.6, similarity_boost: 0.8, speed: l.quien === 'Narradora' ? 1 : 0.92 } };
    await ejecutar('curl', ['-sS', '--fail-with-body', '-m', '60', '-o', f, '-H', 'content-type: application/json', '-H', `xi-api-key: ${clave['xi-api-key']}`, '-d', JSON.stringify(cuerpo),
      `https://api.elevenlabs.io/v1/text-to-speech/${vozDe(l, u)}?output_format=mp3_44100_128`])
      .catch((e) => { const m = existsSync(f) ? readFileSync(f, 'utf8').slice(0, 300) : e.message; rmSync(f, { force: true }); throw new Error(`«${texto}»: ${m}`); });
    gasto += texto.length;
  });
  console.log(`${faltan.length} líneas grabadas · ${gasto} caracteres.`);
  process.exit(0);
}
if (faltan.length) throw new Error(`Faltan ${faltan.length} líneas: corre --grabar.`);
if (op.includes('--revisar')) {
  const plano = (t) => t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  // --nuevas: solo las que todavía no están en git, para no pagar dos veces la misma transcripción.
  const enGit = new Set(op.includes('--nuevas') ? execFileSync('git', ['ls-files', voz], { cwd: raiz, encoding: 'utf8' }).split('\n').map((x) => path.basename(x)) : []);
  await enTandas(unicas.filter(([f]) => !enGit.has(path.basename(f))), 4, async ([f, l]) => {
    const { stdout } = await ejecutar('curl', ['-sS', '-m', '60', '-H', `xi-api-key: ${clave['xi-api-key']}`, '-F', 'model_id=scribe_v1', '-F', `language_code=${l.quien === 'Narradora' ? 'es' : 'en'}`, '-F', `file=@${f}`, 'https://api.elevenlabs.io/v1/speech-to-text']);
    const oye = JSON.parse(stdout).text;
    if (plano(oye || '') !== plano(l.dice || decir(l.texto))) console.log(`${path.basename(f)} ${l.quien}: «${l.dice || decir(l.texto)}» → «${oye ?? stdout.slice(0, 200)}»`);
  });
  process.exit(0);
}

// ── Sonido: cada línea sin silencios en las puntas y a la misma fuerza ──
const limpias = new Map();
const pista = (f) => {
  if (limpias.has(f)) return limpias.get(f);
  const b = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', String(HZ), '-'], { maxBuffer: 1 << 28 });
  const x = Float32Array.from(new Int16Array(b.buffer, b.byteOffset, b.length >> 1), (v) => v / 32768);
  const marco = 441; const fuerza = [];
  for (let i = 0; i + marco <= x.length; i += marco) { let s = 0; for (let k = 0; k < marco; k += 1) s += x[i + k] ** 2; fuerza.push(Math.sqrt(s / marco)); }
  const piso = Math.max(...fuerza) * 0.02;
  const a = Math.max(0, fuerza.findIndex((v) => v > piso) - 6); const z = Math.min(fuerza.length, fuerza.findLastIndex((v) => v > piso) + 16);
  const y = x.slice(a * marco, z * marco);
  const habladas = fuerza.filter((v) => v > Math.max(...fuerza) * 0.1);
  const rms = Math.sqrt(habladas.reduce((s, v) => s + v * v, 0) / habladas.length);
  const pico = y.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  const g = Math.min(0.11 / rms, 0.89 / pico);
  const borde = 220;
  y.forEach((v, i) => { y[i] = v * g * Math.min(1, i / borde, (y.length - 1 - i) / borde); });
  limpias.set(f, y);
  return y;
};

const temporal = mkdtempSync(path.join(tmpdir(), 'ingles-'));
const paginaHtml = path.join(temporal, 'hojas.html');
execFileSync('node', [path.join(raiz, 'scripts', 'laminas-de-ingles.mjs'), u, 'sin-pdf', '--html', paginaHtml], { stdio: 'inherit' });
const { chromium } = createRequire(import.meta.url)('playwright');
const nav = await chromium.launch();
const pag = await nav.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
await pag.goto(`file://${paginaHtml}`);
await pag.addStyleTag({ content: 'body{overflow:hidden}.h{position:absolute!important;inset:0;visibility:hidden}.h.ya{visibility:visible}.h.ya .fuera{visibility:hidden}.h.ya .tenue{opacity:.3}'
  + '.fin .cu{gap:26px}.fin .caja{padding:26px 32px}.fin .caja>p{font:700 29px/1.38 Manrope}.fin .ch>div{max-width:92%}.fin .cara{width:74px;height:74px}.fin .ch p{padding:13px 24px 15px}.fin .ch small{font-size:17px}.fin .ch strong{font-size:27px}.fin .nota{font-size:22px;padding:16px 22px}' });
const sobra = await pag.evaluate(([finales, hojas]) => {
  const todas = [...document.querySelectorAll('.h')];
  if (todas.length !== hojas) return `hay ${todas.length} láminas y se esperaban ${hojas}`;
  for (const [n, a] of finales) {
    const h = todas[1 + (n - 1) * 6].cloneNode(true);
    h.classList.remove('porta', 'tapa'); h.classList.add('fin');
    h.querySelector('.min')?.remove();
    h.querySelector('h2').innerHTML = '<mark>¡Ahora te toca a ti!</mark>';
    h.querySelector('.cu').innerHTML = '<div class="caja"><h3>Responde en los comentarios de la clase</h3><p></p></div><div class="ch"><div class="iz"><i class="cara meg"></i><p><small>Ejemplo</small><strong></strong></p></div></div><p class="nota"></p>';
    h.querySelector('.caja p').textContent = a.actividad; h.querySelector('.ch strong').textContent = a.ejemplo; h.querySelector('.nota').textContent = a.conversa;
    document.body.append(h);
    const cu = h.querySelector('.cu');
    if (cu.scrollHeight > cu.clientHeight + 1) return `no cabe la actividad de la clase ${n}`;
  }
  return null;
}, [clases.map((c) => [c.n, aperturaDe(Number(u), c.n)]), HOJAS]);
if (sobra) throw new Error(sobra);
await pag.evaluate(() => document.fonts.ready);

const publico = path.join(raiz, 'public', 'videos', 'clases', PAQUETE);
mkdirSync(publico, { recursive: true });
const manifiestoRuta = path.join(raiz, 'contenido', 'idiomas', 'ingles-a1-farmaceuticos', 'videos.json');
const leerManifiesto = () => (existsSync(manifiestoRuta) ? JSON.parse(readFileSync(manifiestoRuta, 'utf8')) : {});
const manifiesto = leerManifiesto();
const nuevos = {};
const reloj = (t) => new Date(t * 1000).toISOString().slice(11, 23);

for (const c of clases) {
  const fotos = new Map(); const lista = []; const trozos = []; const subtitulos = []; const transcripcion = [];
  let muestras = 0; let cuadros = 0;
  for (const p of c.pasos) {
    const clavePaso = JSON.stringify([p.hoja, p.foco, p.oculto]);
    if (!fotos.has(clavePaso)) {
      const mal = await pag.evaluate(([h, foco, oculto]) => {
        document.querySelectorAll('.tenue,.fuera').forEach((n) => n.classList.remove('tenue', 'fuera'));
        const hojas = [...document.querySelectorAll('.h')];
        hojas.forEach((n, i) => n.classList.toggle('ya', i === h));
        const hoja = hojas[h];
        for (const s of oculto) { const x = hoja.querySelectorAll(s); if (!x.length) return `no está ${s}`; x.forEach((n) => n.classList.add('fuera')); }
        if (!foco) return null;
        const [s, ...cuales] = foco; const todos = [...hoja.querySelectorAll(s)];
        if (cuales.some((k) => !todos[k])) return `no está ${s} ${cuales}`;
        const vivos = cuales.map((k) => todos[k]);
        // Se atenúa todo lo que no contiene ni está dentro de lo resaltado.
        const bajar = (n) => { for (const x of n.children) { if (vivos.includes(x)) continue; if (vivos.some((v) => x.contains(v))) bajar(x); else x.classList.add('tenue'); } };
        bajar(hoja.querySelector('.cu'));
        return null;
      }, [p.hoja, p.foco, p.oculto]);
      if (mal) throw new Error(`${c.titulo}, hoja ${p.hoja + 1}: ${mal}`);
      const f = path.join(temporal, `${c.n}-${fotos.size}.png`);
      await pag.screenshot({ path: f });
      fotos.set(clavePaso, f);
    }
    const y = pista(archivo(p.linea));
    const ini = muestras / HZ;
    const largo = y.length + Math.round(p.calla * HZ);
    trozos.push([y, largo]); muestras += largo;
    const hasta = Math.round((muestras / HZ) * FPS);
    lista.push([fotos.get(clavePaso), hasta - cuadros]); cuadros = hasta;
    const dice = `${p.linea.quien === 'Narradora' ? '' : `${p.linea.quien}: `}${p.linea.texto}`;
    subtitulos.push(`${subtitulos.length + 1}\n${reloj(ini)} --> ${reloj(ini + y.length / HZ + Math.min(p.calla * 0.8, 0.8))}\n${dice}`);
    if (transcripcion.at(-1) !== dice) transcripcion.push(dice);
  }
  const mezcla = new Int16Array(muestras); let d = 0;
  for (const [y, largo] of trozos) { y.forEach((v, i) => { mezcla[d + i] = Math.round(v * 32767); }); d += largo; }
  const pcm = path.join(temporal, `${c.n}.raw`); writeFileSync(pcm, Buffer.from(mezcla.buffer));
  const guionFf = path.join(temporal, `${c.n}.txt`);
  writeFileSync(guionFf, `ffconcat version 1.0\n${lista.map(([f, x]) => `file '${f}'\nduration ${(x / FPS).toFixed(4)}`).join('\n')}\nfile '${lista.at(-1)[0]}'\n`);
  const mp4 = path.join(temporal, `${c.n}.mp4`);
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', guionFf, '-f', 's16le', '-ar', String(HZ), '-ac', '1', '-i', pcm,
    '-vf', `fps=${FPS},scale=out_color_matrix=bt709:out_range=tv,format=yuv420p`, '-t', String(cuadros / FPS),
    '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'animation', '-crf', '21', '-g', String(FPS * 20), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', '-metadata', `title=${c.titulo}`, '-metadata', 'artist=Edvanta', mp4]);
  const slug = c.titulo.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const nombre = `u${String(u).padStart(2, '0')}-${c.n}-${slug}-${createHash('sha256').update(readFileSync(mp4)).digest('hex').slice(0, 8)}`;
  const id = `${u}.${c.n}`; const viejo = manifiesto[id]?.url;
  if (viejo) for (const ext of ['mp4', 'webp', 'vtt']) rmSync(path.join(raiz, 'public', viejo.replace(/mp4$/, ext)), { force: true });
  writeFileSync(path.join(publico, `${nombre}.mp4`), readFileSync(mp4));
  writeFileSync(path.join(publico, `${nombre}.vtt`), `WEBVTT\n\n${subtitulos.join('\n\n')}\n`);
  await sharp(lista[0][0]).resize(1280).webp({ quality: 80 }).toFile(path.join(publico, `${nombre}.webp`));
  nuevos[id] = { url: `/videos/clases/${PAQUETE}/${nombre}.mp4`, segundos: Math.round((muestras / HZ) * 10) / 10, transcripcion };
  console.log(`${id} ${c.titulo}: ${Math.floor(muestras / HZ / 60)}:${String(Math.round((muestras / HZ) % 60)).padStart(2, '0')} · ${(statSync(mp4).size / 1048576).toFixed(1)} MB`);
}
await nav.close();
writeFileSync(manifiestoRuta, `${JSON.stringify(Object.fromEntries(Object.entries({ ...leerManifiesto(), ...nuevos }).sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))), null, 1)}\n`);
rmSync(temporal, { recursive: true, force: true });
