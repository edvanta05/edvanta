/**
 * Figuras propias de los artículos científicos.
 *
 *   node scripts/figuras-articulos.mjs                 todas
 *   node scripts/figuras-articulos.mjs beers-…  dislip…  solo esas
 *
 * Cada figura se describe en scripts/figuras-articulos.datos.mjs (los números
 * salen del artículo citado en su pie, nunca se inventan) y se guarda en
 * public/img/articulos/cientificos/<id>.webp, a doble resolución.
 *
 * Son imágenes planas: por eso llevan los valores escritos encima y el
 * artículo repite los datos en el texto alternativo y en el pie.
 * Necesita Playwright con Chromium; no corre en el build.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FIGURAS } from './figuras-articulos.datos.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, 'public', 'img', 'articulos', 'cientificos');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Las fuentes de la web van incrustadas: setContent no carga archivos locales.
const fuente = (f) => `url(data:font/woff2;base64,${readFileSync(path.join(RAIZ, 'public', 'fuentes', f)).toString('base64')}) format('woff2')`;

const CSS = `
  @font-face{font-family:Inter;font-weight:100 900;src:${fuente('inter-latin.woff2')}}
  @font-face{font-family:Manrope;font-weight:200 800;src:${fuente('manrope-latin.woff2')}}
  *{box-sizing:border-box;margin:0}
  body{width:800px;font-family:Inter,Arial,sans-serif;color:#152d60;background:#fff}
  .f{padding:40px 44px 36px;background:#fff}
  h1{font-family:Manrope,Inter,sans-serif;font-size:33px;line-height:1.22;font-weight:700;letter-spacing:-.01em}
  .sub{margin-top:8px;font-size:23px;line-height:1.35;color:#4a5878}
  .cuerpo{margin-top:30px}
  .pie{margin-top:28px;padding-top:16px;border-top:1px solid #d5dbe8;font-size:19px;line-height:1.35;color:#5a6785}
  .fila{margin-bottom:20px}.fila:last-child{margin-bottom:0}
  .rot{font-size:24px;line-height:1.3;margin-bottom:7px}
  .linea{display:flex;align-items:center;gap:12px;height:26px;border-left:2px solid #b9c3d6}
  .linea+.linea{margin-top:3px}
  .barra{height:22px;border-radius:0 4px 4px 0;background:#00808c}
  .barra.b{background:#b8602a}.barra.gris{background:#9aa6ba}
  .val{font-size:24px;font-weight:700;white-space:nowrap}
  .ley{display:flex;gap:28px;margin-bottom:22px;font-size:22px}
  .ley i{display:inline-block;width:18px;height:18px;border-radius:4px;margin-right:9px;vertical-align:-2px;background:#00808c}
  .ley i.b{background:#b8602a}
  .paso{display:flex;gap:20px;position:relative;padding-bottom:26px}
  .paso:last-child{padding-bottom:0}
  .paso:not(:last-child)::before{content:'';position:absolute;left:25px;top:52px;bottom:0;width:2px;background:#c3d7da}
  .num{flex:0 0 52px;height:52px;border-radius:50%;background:#00808c;color:#fff;font-size:25px;font-weight:700;display:grid;place-items:center}
  .paso b,.tar b{display:block;font-size:26px;line-height:1.25}
  .paso span,.tar span{display:block;margin-top:4px;font-size:23px;line-height:1.36;color:#33415f}
  .tar{display:grid;grid-template-columns:270px 1fr;gap:24px;align-items:center;padding:19px 0;border-top:1px solid #d5dbe8}
  .tar:first-child{border-top:0;padding-top:0}.tar span{margin:0;color:#152d60}
  .tar small{display:block;margin-top:4px;font-size:21px;line-height:1.35;color:#4a5878}
  .esc{display:grid;grid-template-columns:1fr auto;align-items:center;gap:20px;padding:20px 24px;border-radius:12px;margin-bottom:12px;background:#e6f1f2}
  .esc:nth-child(2){margin-left:44px;background:#cfe4e6}.esc:nth-child(3){margin-left:88px;background:#00808c;color:#fff}
  .esc span{font-size:24px;line-height:1.3}.esc b{font-size:36px;white-space:nowrap}.esc b small{font-size:22px;font-weight:500}
  .aviso{margin-top:26px;padding:20px 24px;border:2px solid #a4432f;border-radius:12px;font-size:23px;line-height:1.36}
  .aviso b{display:block;font-size:25px;color:#8c3423;margin-bottom:3px}`;

const barra = (v, max, texto, clase = '') => `<div class="linea"><div class="barra ${clase}" style="width:${((v / max) * 570).toFixed(1)}px"></div><span class="val">${esc(texto)}</span></div>`;
const FORMAS = {
  barras: (f) => f.datos.map(([r, v]) => `<div class="fila"><div class="rot">${esc(r)}</div>${barra(v, f.max, f.formato(v), f.apagada?.includes(r) ? 'gris' : '')}</div>`).join(''),
  pares: (f) => `<div class="ley"><span><i></i>${esc(f.series[0])}</span><span><i class="b"></i>${esc(f.series[1])}</span></div>${f.datos.map(([r, a, b]) => `<div class="fila"><div class="rot">${esc(r)}</div>${barra(a, f.max, f.formato(a))}${barra(b, f.max, f.formato(b), 'b')}</div>`).join('')}`,
  pasos: (f) => f.datos.map(([t, d], i) => `<div class="paso"><div class="num">${i + 1}</div><div><b>${esc(t)}</b><span>${esc(d)}</span></div></div>`).join(''),
  tarjetas: (f) => f.datos.map(([t, d, n]) => `<div class="tar"><b>${esc(t)}</b><div><span>${esc(d)}</span>${n ? `<small>${esc(n)}</small>` : ''}</div></div>`).join(''),
  escalera: (f) => f.datos.map(([t, d]) => `<div class="esc"><span>${esc(t)}</span><b>${esc(d)} <small>${esc(f.unidad)}</small></b></div>`).join(''),
};
const pagina = (f) => `<!doctype html><html lang="es"><meta charset="utf-8"><style>${CSS}</style><body><div class="f"><h1>${esc(f.titulo)}</h1>${f.sub ? `<div class="sub">${esc(f.sub)}</div>` : ''}<div class="cuerpo">${FORMAS[f.forma](f)}</div>${f.aviso ? `<div class="aviso"><b>${esc(f.aviso[0])}</b>${esc(f.aviso[1])}</div>` : ''}<div class="pie">${esc(f.fuente)} · edvanta.co</div></div></body></html>`;

const pedidas = process.argv.slice(2);
const lista = Object.entries(FIGURAS).filter(([id]) => !pedidas.length || pedidas.includes(id));
if (!lista.length) { console.error('Ninguna figura con ese nombre.'); process.exit(1); }
mkdirSync(SALIDA, { recursive: true });
const nav = await chromium.launch();
const hoja = await nav.newPage({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 2 });
for (const [id, f] of lista) {
  await hoja.setContent(pagina(f));
  await hoja.evaluate(() => document.fonts.ready);
  const sobra = await hoja.evaluate(() => [...document.querySelectorAll('.f *')].some((e) => e.getBoundingClientRect().right > 800));
  if (sobra) console.warn(`⚠ ${id}: hay texto que se sale del borde`);
  const png = await hoja.locator('.f').screenshot();
  const webp = await sharp(png).webp({ quality: 86 }).toBuffer();
  writeFileSync(path.join(SALIDA, `${id}.webp`), webp);
  console.log(`✓ ${id}.webp  ${Math.round(webp.length / 1024)} KB`);
}
await nav.close();
