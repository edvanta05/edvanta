/**
 * La clase en video: sus láminas y su podcast, en un MP4 de 1920 × 1080.
 *
 *   node scripts/generar-video-clase.mjs <paquete> --clase <n> [--dibujos <carpeta>] [--prueba <carpeta>]
 *
 * Cada lámina entra cuando la voz llega a su parte y cada punto aparece
 * cuando la voz lo nombra (lib/momentos-de-lamina.mjs). El sonido se arma con
 * las líneas ya grabadas: no gasta voz y, si falta alguna, se detiene.
 *
 * Deja en public/videos/clases/<paquete>/ el MP4, su portada y los subtítulos,
 * y lo anota en contenido/experiencias/<paquete>/videos.json. `--prueba`
 * solo guarda una imagen de cada momento, sin armar el video.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { archivoDeClase, armarPodcast, sinIntencion } from './generar-podcast-clase.mjs';
import { abrirHojas, raiz } from './lib/hojas-de-laminas.mjs';
import { frasesDeLinea, momentos } from './lib/momentos-de-lamina.mjs';

const [paquete, ...opciones] = process.argv.slice(2);
const valor = (o) => (opciones.includes(o) ? opciones[opciones.indexOf(o) + 1] : null);
const n = Number(valor('--clase'));
if (!/^[a-z0-9-]+$/.test(paquete || '') || !n) {
  console.error('Uso: node scripts/generar-video-clase.mjs <paquete> --clase <n> [--dibujos <carpeta>] [--prueba <carpeta>]');
  process.exit(2);
}

const FPS = 25;
const PASOS = 8; // cuadros de cada fundido
const TENUE = 0.13; // lo que todavía no se ha dicho
// La hoja carta del PDF, llevada a pantalla ancha.
const CSS = `body{background:#fff;overflow:hidden}
.lm.lm.lm-hoja{position:absolute;inset:0;width:1280px;height:720px;padding:26px 48px 14px;gap:10px;visibility:hidden}
.lm.lm-hoja .lm-logo{height:58px}.lm.lm-hoja .lm-foto{--alto:430px}.lm.lm-hoja .lm-real img{max-height:410px}
.lm.lm.lm.lm-hoja .lm-cab :is(h1,h2,h3){font-size:40px;margin-top:8px}
.lm.lm-hoja .lm-pie{font-size:10px;padding-top:6px;line-height:1.3}`;

const carpeta = path.join(raiz, 'contenido', 'experiencias', paquete);
const { CLASES } = await import(pathToFileURL(path.join(carpeta, 'index.mjs')).href);
const { PODCAST, VOCES } = await import(pathToFileURL(path.join(raiz, 'contenido', 'voz', 'podcast', `${paquete}.mjs`)).href);
const { titulo } = CLASES[n - 1];
const { mezcla, lineas, segundos } = await armarPodcast(PODCAST[titulo], VOCES, { soloGrabado: true });

const { hojas, navegador, pagina, problemas } = await abrirHojas({
  paquete, clase: n, dibujos: valor('--dibujos'), css: CSS, ventana: { width: 1280, height: 720 }, escala: 1.5, altoDeDibujo: 430, crecer: 1.25,
});
if (problemas.length) { await navegador.close(); throw new Error(problemas.join('\n')); }

// ── Cuándo entra cada lámina ─────────────────────────────────
const inicio = (h) => lineas.find((l) => l.parte.id === h.voz || l.parte.cubre?.includes(h.voz))?.t;
const orden = hojas.map((h, i) => ({ i, t: i ? inicio(h) : 0 }));
orden.forEach((o, i) => {
  if (o.t === undefined) throw new Error(`La lámina ${i + 1} no tiene parte en el podcast (${hojas[i].voz}).`);
  if (i && o.t <= orden[i - 1].t) throw new Error(`La lámina ${i + 1} empieza antes que la anterior.`);
});

// ── Lo que aparece dentro de cada una, en su orden de lectura ─
const elementos = await pagina.evaluate(() => {
  // Con espacio entre bloques: `textContent` los pega e `innerText` no ve lo oculto.
  const textoDe = (e) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); const t = []; while (w.nextNode()) t.push(w.currentNode.data); return t.join(' ').replace(/\s+/g, ' ').trim(); };
  return [...document.querySelectorAll('.lm-hoja')].map((hoja, h) => {
    let k = 0;
    const lineas = hoja.querySelectorAll('.lm-lineas > g');
    const grupo = (selector, orden) => {
      const es = [...hoja.querySelectorAll(selector)];
      if (orden) es.sort((x, y) => x.querySelector('i').textContent - y.querySelector('i').textContent);
      return es.map((e, i) => { [e, orden && lineas[i]].filter(Boolean).forEach((x) => x.setAttribute('data-paso', `${h}-${k}`)); k += 1; return { k: k - 1, texto: textoDe(e), dibujo: Boolean(orden) }; });
    };
    return [grupo('.lm-et', true), grupo('.lm-dato'), grupo('.lm-mapa>ul>li'), grupo('.lm-puntos>li'), grupo('.lm-pasos>li'), grupo('.lm-comp>section'), grupo('.lm-chat li'), grupo('.lm-frase'), grupo('.lm-nota'),
      grupo('.lm-fig tbody tr'), grupo('.lm-fig .fig-flujo > li')].filter((g) => g.length);
  });
});
/** Las pausas de una grabación, para saber dónde termina de verdad cada frase. */
const pausasDe = (l) => {
  const t = execFileSync('sh', ['-c', 'ffmpeg -hide_banner -nostats -i "$1" -af silencedetect=noise=-34dB:d=0.16 -f null - 2>&1', 'sh', `${l.base}.wav`], { encoding: 'utf8' });
  return [...t.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => ({ t: m[1] - m[2], dura: Number(m[2]) }));
};
const frases = lineas.map((l) => frasesDeLinea({ t: l.t, fin: l.fin, texto: sinIntencion(l.texto) }, pausasDe(l)));

const cuadro = (t) => Math.round(t * FPS);
const cambios = orden.flatMap(({ i, t }) => {
  const fin = orden[i + 1]?.t ?? lineas.at(-1).fin;
  const suyas = lineas.flatMap((l, x) => (l.t >= t - 0.01 && l.t < fin - 0.01 ? frases[x] : []));
  const dentro = elementos[i].flatMap((g) => {
    const { tiempos, nombrados } = momentos(g.map((e) => e.texto), suyas, { libre: g[0].dibujo, desde: t + 1.2, hasta: Math.max(t + 1.5, fin - 2.5) });
    // Una tabla que la voz no recorre se ve completa desde el principio.
    const fila = g === elementos[i].at(-1) && hojas[i].figura && g.length > 1;
    return g.map((e, x) => ({ hoja: i, paso: e.k, texto: e.texto, c: fila && nombrados < g.length / 2 ? null : cuadro(tiempos[x]) }));
  });
  return [{ hoja: i, paso: -1, c: cuadro(t), fijos: dentro.filter((e) => e.c === null).map((e) => e.paso) }, ...dentro.filter((e) => e.c !== null).sort((x, y) => x.c - y.c || x.paso - y.paso)];
});
// Dos cambios no se pisan: cada uno espera a que termine el fundido anterior.
cambios.forEach((c, i) => { if (i) c.c = Math.max(c.c, cambios[i - 1].c + PASOS + 1); });

// ── Los cuadros ──────────────────────────────────────────────
const prueba = valor('--prueba');
const temporal = prueba ? path.resolve(prueba) : mkdtempSync(path.join(tmpdir(), 'video-'));
mkdirSync(temporal, { recursive: true });
const vistos = [];
/** Deja la hoja con `paso` a medio entrar (`a` de 0 a 1); al cambiar de hoja, la anterior sigue debajo. */
const poner = (hoja, paso, a, tenue = TENUE) => pagina.evaluate(([h, p, x, piso, ya]) => {
  document.querySelectorAll('.lm-hoja').forEach((n, i) => {
    n.style.visibility = i === h || (p === -1 && x < 1 && i === h - 1) ? 'visible' : 'hidden';
    n.style.zIndex = i;
    n.style.opacity = p === -1 && i === h ? x : 1;
    if (i === h) n.querySelectorAll('[data-paso]').forEach((e) => {
      const k = Number(e.dataset.paso.split('-')[1]);
      e.style.opacity = ya === null || ya.includes(k) ? 1 : k === p ? piso + (1 - piso) * x : piso;
    });
  });
}, [hoja, paso, a, tenue, paso === 'todo' ? null : vistos]);
const foto = async (nombre) => { const f = path.join(temporal, nombre); await pagina.screenshot({ path: f, type: 'jpeg', quality: 94 }); return f; };

const base = archivoDeClase(titulo);
const publico = path.join(raiz, 'public', 'videos', 'clases', paquete);
await poner(0, 'todo', 1);
const portada = await foto('portada.jpg');

const total = cuadro(segundos);
const lista = [];
for (const [k, c] of cambios.entries()) {
  const nombre = String(k).padStart(3, '0');
  const hasta = cambios[k + 1]?.c ?? total;
  const pasos = prueba || !k ? 0 : PASOS;
  if (c.paso === -1) vistos.splice(0, vistos.length, ...c.fijos);
  for (let x = 1; x <= pasos; x += 1) {
    const u = x / (PASOS + 1);
    await poner(c.hoja, c.paso, u * u * (3 - 2 * u));
    lista.push([await foto(`${nombre}-${x}.jpg`), 1]);
  }
  await poner(c.hoja, c.paso, 1);
  lista.push([await foto(`${nombre}.jpg`), hasta - c.c - pasos]);
  vistos.push(c.paso);
}
await navegador.close();
const reloj = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
if (prueba) {
  console.log(cambios.map((c, k) => `${String(k).padStart(3, '0')} ${reloj(c.c / FPS)} lámina ${c.hoja + 1} ${c.paso < 0 ? 'entra' : c.texto.slice(0, 80)}`).join('\n'));
  process.exit(0);
}

// ── El video ─────────────────────────────────────────────────
const cuenta = lista.reduce((s, [, x]) => s + x, 0);
if (cuenta !== total) throw new Error(`Salieron ${cuenta} cuadros y el sonido pide ${total}.`);
const guion = path.join(temporal, 'lista.txt');
writeFileSync(guion, `ffconcat version 1.0\n${lista.map(([f, x]) => `file '${f}'\nduration ${(x / FPS).toFixed(4)}`).join('\n')}\nfile '${lista.at(-1)[0]}'\n`);
// Son dibujos quietos: con cuadros completos cada 20 s pesa unos 7 MB y se ve igual.
const mp4 = path.join(temporal, 'clase.mp4');
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', guion, '-i', mezcla,
  '-vf', `fps=${FPS},scale=out_color_matrix=bt709:out_range=tv,format=yuv420p`, '-t', String(total / FPS),
  '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'animation', '-crf', '21', '-g', String(FPS * 20),
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
  '-c:a', 'aac', '-b:a', '96k', '-ar', '44100', '-movflags', '+faststart',
  '-metadata', `title=${titulo}`, '-metadata', 'artist=Edvanta', '-metadata:s:a:0', 'language=spa', mp4]);

// ── Subtítulos: frases cortas, con el tiempo de cada línea ───
const hora = (t) => new Date(Math.max(0, t) * 1000).toISOString().slice(11, 23);
const quien = (l) => (l.quien || l.voz === 'doctora' ? `${l.quien || 'Doctora'}: ` : '');
const trozos = lineas.flatMap((l, i) => frases[i].flatMap((f, x) => {
  const partes = [''];
  for (const p of `${x ? '' : quien(l)}${f.texto}`.split(' ')) {
    const u = partes.at(-1);
    if (u && u.length + p.length > 76) partes.push(p); else partes[partes.length - 1] = u ? `${u} ${p}` : p;
  }
  const largo = partes.reduce((n, p) => n + p.length, 0);
  let a = f.t;
  return partes.map((p) => { const b = a + ((f.fin - f.t) * p.length) / largo; const r = { a, b, p }; a = b; return r; });
// Las frases muy cortas se leen junto con la siguiente.
})).reduce((r, x) => {
  const u = r.at(-1);
  if (u && (u.b - u.a < 1.1 || x.b - x.a < 0.9) && x.a - u.b < 0.8 && u.p.length + x.p.length < 76) { u.b = x.b; u.p += ` ${x.p}`; } else r.push({ ...x });
  return r;
}, []);
const enDos = (p) => { if (p.length < 42) return p; const m = p.lastIndexOf(' ', Math.ceil(p.length / 2) + 4); return `${p.slice(0, m)}\n${p.slice(m + 1)}`; };
const vtt = `WEBVTT\n\n${trozos.map((x, i) => `${i + 1}\n${hora(x.a)} --> ${hora(x.b)}\n${enDos(x.p).replaceAll('&', '&amp;').replaceAll('<', '&lt;')}`).join('\n\n')}\n`;

const huella = createHash('sha256').update(readFileSync(mp4)).digest('hex').slice(0, 8);
const nombre = `${base}-${huella}`;
mkdirSync(publico, { recursive: true });
const archivo = path.join(carpeta, 'videos.json');
const manifiesto = existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : {};
const viejo = manifiesto[titulo]?.url;
if (viejo) for (const ext of ['mp4', 'webp', 'vtt']) rmSync(path.join(raiz, 'public', viejo.replace(/mp4$/, ext)), { force: true });
writeFileSync(path.join(publico, `${nombre}.mp4`), readFileSync(mp4));
writeFileSync(path.join(publico, `${nombre}.vtt`), vtt);
await sharp(portada).resize(1280).webp({ quality: 80 }).toFile(path.join(publico, `${nombre}.webp`));
manifiesto[titulo] = {
  url: `/videos/clases/${paquete}/${nombre}.mp4`,
  segundos: Math.round(segundos * 10) / 10,
  laminas: orden.map((o) => Math.round(o.t * 10) / 10),
  transcripcion: lineas.map((l) => `${quien(l)}${sinIntencion(l.texto)}`),
};
const enOrden = Object.fromEntries(CLASES.filter((c) => manifiesto[c.titulo]).map((c) => [c.titulo, manifiesto[c.titulo]]));
writeFileSync(archivo, `${JSON.stringify(enOrden, null, 1)}\n`);
rmSync(temporal, { recursive: true, force: true });
console.log(`${titulo}\n  ${reloj(segundos)} min · ${hojas.length} láminas · ${cambios.length - hojas.length} elementos · ${(statSync(path.join(publico, `${nombre}.mp4`)).size / 1048576).toFixed(1)} MB\n  public${manifiesto[titulo].url}`);
