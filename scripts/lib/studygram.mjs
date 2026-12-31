/**
 * Hojas studygram en PDF carta horizontal: fondo blanco, texto oscuro, nada por
 * debajo de 14 px. Aquí vive lo que no depende del curso: tipografía, piezas,
 * ajuste de tamaño y comprobación de que todo cabe.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const C = ['#1138a8', '#0b7f87', '#6a3fd0', '#c6203c', '#a84a05'];
/** Escapa y no deja que una cifra se separe de su unidad al final de la línea. */
export const e = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replace(/(\d) (?=(?:mg|kg|g|h|%|°C|min|años|horas|semanas|días)(?![\wáéíóú]))/g, '$1\u00a0').replaceAll('GLP-1', 'GLP\u20111');
/** «**x**» resalta con marcador amarillo. */
export const r = (t) => e(t).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
const dato = (f, tipo) => `data:${tipo};base64,${readFileSync(path.join(raiz, 'public', f)).toString('base64')}`;
const vistas = new Map();
/** Cada imagen se incrusta una sola vez, como variable CSS. */
export const imagen = (f) => { const k = f.replace(/\W+/g, '-'); if (!vistas.has(k)) vistas.set(k, dato(f, 'image/webp')); return `var(--d-${k})`; };
export const dibujo = (n) => `<i class="dib" style="background-image:${imagen(`img/clases/laminas/${n}.webp`)}"></i>`;
export const ico = {
  voz: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  si: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  no: '<svg viewBox="0 0 24 24"><path d="M6.5 6.5l11 11m0-11-11 11"/></svg>',
};
const logo = readFileSync(path.join(raiz, 'public', 'img', 'logo-edvanta.svg'), 'utf8').replace('<svg', '<svg class="logo"');
let numero = 0;
export const hoja = ({ pildora, titulo, min, color = C[0], cuerpo, clase = '', pie }) => {
  numero += 1;
  return `<section class="h ${clase}" style="--c:${color}"><header><div><span class="pil">${e(pildora)}</span>${min ? `<span class="min">${min} min</span>` : ''}<h2>${r(titulo)}</h2></div>${logo}</header><div class="cu">${cuerpo}</div><footer><span>${e(pie)}</span><b>${numero}</b></footer></section>`;
};

const css = () => `
@font-face{font-family:Manrope;src:url(${dato('fuentes/manrope-latin.woff2', 'font/woff2')});font-weight:200 800}
@font-face{font-family:Inter;src:url(${dato('fuentes/inter-latin.woff2', 'font/woff2')});font-weight:100 900}
:root{${[...vistas].map(([n, d]) => `--d-${n}:url(${d})`).join(';')}}
@page{size:11in 8.5in;margin:0}*{box-sizing:border-box}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
p,ul,ol,h2,h3{margin:0;padding:0}ul,ol{list-style:none}i,em{font-style:normal}
.h{position:relative;width:1056px;height:816px;padding:32px 42px 18px;display:flex;flex-direction:column;gap:14px;overflow:hidden;break-after:page;color:#14214a;background:#fff;font:500 17px/1.4 Inter,sans-serif}
header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}.logo{flex:none;width:auto;height:58px}
.pil{display:inline-block;padding:7px 15px;border-radius:20px;background:var(--c);color:#fff;font:700 14px/1.15 Manrope}.min{margin-left:12px;font:700 15px Manrope}
h2{margin-top:9px;color:#1138a8;font:800 36px/1.12 Manrope;letter-spacing:-.03em;text-wrap:balance}h3{color:var(--c);font:800 20px/1.2 Manrope;letter-spacing:-.015em}
mark{color:inherit;padding:0 4px;margin:0 -4px;background:linear-gradient(transparent 60%,#ffd935 60%,#ffd935 93%,transparent 93%)}
.cu{flex:1;min-height:0;display:flex;flex-direction:column;gap:18px;justify-content:safe center}.porta h2,.tapa h2{font-size:50px}
footer{display:flex;justify-content:space-between;padding-top:8px;border-top:1.5px solid #cdd5ef;font-size:14px;line-height:1.3}
.col{display:flex;flex-direction:column;gap:14px;min-width:0}.dos{display:grid;gap:28px}.dos.p{grid-template-columns:54fr 46fr;align-items:center}.dos.q{grid-template-columns:44fr 56fr}.dos.r{grid-template-columns:1fr 1fr;align-items:start}
.dib{display:block;width:100%;height:470px;background:center/contain no-repeat}.tapa .dib{height:330px}
.sub{font:700 25px/1.22 Manrope}.meta{font:600 21px/1.42 Manrope}
.caja{padding:16px 19px;border:2.5px solid var(--c);border-radius:18px;display:grid;gap:9px}.caja>p{font-size:18.5px;line-height:1.45}
.ok{display:grid;gap:9px}.ok li{display:grid;grid-template-columns:26px 1fr;gap:10px}
svg:not(.logo):not(.g){flex:none;width:26px;height:26px;padding:4px;border-radius:50%;background:var(--c);fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.cierre{display:grid;gap:22px}.cierre .caja{padding:28px 32px}.cierre .caja>p{font-size:23px;line-height:1.5}.cierre .caja .preg-c{margin:18px 0 22px;font-size:30px;line-height:1.3;font-weight:800;color:#14214a}.cierre .inv{font-size:22px;line-height:1.45;font-weight:600}
.nota{padding:12px 17px;border-left:7px solid #ffd935;border-radius:12px;background:#fff6c9;font-size:16.5px}.nota h3{color:#14214a;font-size:18px;margin-bottom:4px}
.esc{font-size:18px;font-weight:600}
.cara{flex:none;width:58px;height:58px;border-radius:50%;border:3px solid var(--c);background:#fff center/cover no-repeat}
.ch{display:grid;gap:8px}.ch>div{display:flex;gap:10px;align-items:flex-end}.ch .de{flex-direction:row-reverse}
.ch p{padding:9px 16px 10px;border-radius:18px 18px 18px 4px;background:#e3eafd;border:2px solid #1138a8}.ch .de p{border-radius:18px 18px 4px 18px;background:#d8f1f0;border-color:#0b7f87}
.ch small{display:block;font:800 14px/1.25 Manrope}.ch strong{display:block;font:600 18px/1.36 Inter}
.cu:has(.visita){gap:11px}.visita{gap:6px}.visita>div{max-width:92%}.visita strong{font-size:17px;line-height:1.3}.visita p{padding:5px 15px 7px}.visita .cara{width:50px;height:50px}.visita .de{justify-self:end}
.tut{gap:8px}.tut>div{max-width:94%}.tut .de{justify-self:end}.tut strong{font-size:17px}.tut .cara{width:44px;height:44px}.tut .de p{background:#fff;border-style:dashed}
.preg{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.preg p{display:flex;gap:10px;padding:10px 13px;border-radius:14px;border:2.5px solid var(--c);font-weight:600;font-size:16.5px;line-height:1.3}
.preg i,.ej i,.resp i,.cam i,.paso i,.siete i{flex:none;display:inline-block;width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;font:800 16px/28px Manrope;text-align:center}
.resp{display:flex;flex-wrap:wrap;gap:5px 18px;padding:9px 15px;border-radius:12px;background:#eaf0ff;font-size:15px}.resp b{font-family:Manrope;font-weight:800}.resp i{width:20px;height:20px;font-size:12.5px;line-height:20px;margin-right:6px}
.cinco{display:grid;gap:11px}.cinco li{display:grid;grid-template-columns:236px 1fr;gap:20px;align-items:center;padding:13px 20px;border-radius:17px;border:2.5px solid var(--c)}.cinco b{color:var(--c);font:800 33px/1.08 Manrope;letter-spacing:-.03em}.cinco p{font-size:19px;line-height:1.38}
.par3{display:grid;gap:14px}.par3 li{display:grid;grid-template-columns:1fr 1fr;border-radius:18px;overflow:hidden;border:2.5px solid #14214a}.par3 p{display:flex;gap:12px;align-items:center;padding:15px 18px;font:700 19px/1.3 Manrope}.par3 .no{--c:#c6203c;background:#fde4e8}.par3 .si{--c:#0b7f87;background:#d8f1f0}.par3 .por{display:block;grid-column:span 2;padding:10px 18px;font:500 16.5px/1.4 Inter;border-top:2.5px solid #14214a}
.ej{display:grid;gap:18px}.ej li{display:flex;gap:11px}.ej p{flex:1;font-weight:600;line-height:1.34}.ej u{display:block;height:27px;border-bottom:2px solid #1138a8}
.dilo{padding:22px 26px;border-radius:20px;border:3px solid var(--c);font:700 23px/1.46 Manrope;letter-spacing:-.01em}
.ta{display:grid;gap:7px}.ta li{display:grid;grid-template-columns:1fr 1fr;border:2px solid #1138a8;border-radius:12px;overflow:hidden;font-size:15.5px;line-height:1.3}.ta span,.ta strong{padding:8px 12px}.ta strong{background:#1138a8;color:#fff;font:700 15.5px/1.3 Manrope}
.tutora{display:flex;gap:15px;align-items:center}.tutora .cara{width:88px;height:88px;--c:#6a3fd0}.tutora b{display:block;font:800 21px Manrope}
.cam{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.cam li{display:grid;align-content:start;grid-template-columns:28px 1fr;gap:3px 11px;padding:15px 15px;border-radius:15px;border:2.5px solid var(--c);font-size:16px;line-height:1.32}.cam i{grid-row:span 2}.cam b{color:var(--c);font:800 19px/1.2 Manrope}
.siete{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}.siete li{display:flex;gap:13px;padding:12px 16px;border-radius:15px;border:2.5px solid var(--c);font-size:16.5px;line-height:1.36}.siete b{color:var(--c);font:800 19px/1.25 Manrope}
table{width:100%;border-collapse:separate;border-spacing:0;border:2.5px solid #1138a8;border-radius:18px;overflow:hidden;font-size:18px;line-height:1.36}th,td{padding:14px 18px;text-align:left;vertical-align:middle}th{background:#1138a8;color:#fff;font:800 18.5px/1.25 Manrope}td{border-top:1.5px solid #cdd5ef}td:first-child{font:800 18px/1.3 Manrope;color:#1138a8}tr:nth-child(even) td{background:#f3f6ff}
.barras{display:grid;gap:15px}.barras li{display:grid;grid-template-columns:270px 1fr;gap:18px;align-items:center;font:700 18px/1.25 Manrope}.barras div{display:flex;align-items:center;gap:12px}.barras u{display:block;height:46px;border-radius:0 12px 12px 0;background:var(--c)}.barras b{white-space:nowrap;font:800 24px Manrope;letter-spacing:-.02em}.pocas{gap:26px}.pocas u{height:78px}table.densa td,table.densa th{padding:7px 12px;font-size:16px;line-height:1.25}.unidad{font-size:16px;font-weight:600}
.paso{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:14px}.paso li{padding:20px 17px;border-radius:18px;border:2.5px solid var(--c);font-size:17px;line-height:1.4}.paso i{width:42px;height:42px;font-size:23px;line-height:42px}.paso b{display:block;margin:12px 0 5px;color:var(--c);font:800 21px/1.18 Manrope}
.escal{display:grid;grid-template-columns:3fr 5fr;gap:36px;align-items:end}.escal ol{display:flex;align-items:flex-end;gap:7px}.escal li{flex:1;display:flex;align-items:flex-start;justify-content:center;padding-top:9px;border-radius:12px 12px 0 0;background:var(--c);color:#fff;font:800 23px Manrope}.escal h3{margin-bottom:12px;font-size:23px}.escal p{margin-top:10px;font-weight:600}
.g{width:100%;height:auto;display:block}.g text{font-family:Inter;fill:#14214a}
.crit{display:grid;grid-template-columns:1fr 1fr;gap:14px}.crit li{display:flex;gap:13px;align-items:center;padding:17px 18px;border-radius:18px;border:2.5px solid var(--c);font-size:18.5px;line-height:1.35;font-weight:600}
.fu{list-style:decimal;padding-left:32px;display:grid;gap:9px;font-size:14.5px;line-height:1.38;overflow-wrap:anywhere}.fu a{color:#1138a8}
sup{color:var(--c);font-weight:800;font-size:.68em;line-height:0;margin-left:2px}th sup{color:#fff}`;

function ajustar(doc) {
  for (const h of doc.querySelectorAll('.h')) {
    const cu = h.querySelector('.cu'); const borde = h.getBoundingClientRect().right - 40;
    const cabe = () => {
      const c = cu.getBoundingClientRect(); const b = [...cu.children].map((n) => n.getBoundingClientRect());
      return Math.max(...b.map((x) => x.bottom)) - Math.min(...b.map((x) => x.top)) <= c.height - 6
        && [...cu.querySelectorAll('*')].every((n) => n.getBoundingClientRect().right <= borde && n.scrollWidth <= n.clientWidth + 2 || n.closest('svg') || getComputedStyle(n).display === 'inline');
    };
    for (let z = 1.02; z <= 1.3; z += 0.02) { const antes = cu.style.zoom; cu.style.zoom = z; if (!cabe()) { cu.style.zoom = antes; break; } }
  }
}

/** Escribe el PDF (y, si se pide, un PNG por hoja). Devuelve lo que no cabe. */
export async function imprimir({ titulo, cuerpo, salida, png }) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1056, height: 816 } });
  await pag.setContent(`<!doctype html><html lang="es"><meta charset="utf-8"><title>${e(titulo)}</title><style>${css()}</style><body>${cuerpo}</body></html>`, { waitUntil: 'load' });
  await pag.evaluate(() => document.fonts.ready);
  await pag.evaluate(`(${ajustar})(document)`);
  const problemas = await pag.evaluate(() => [...document.querySelectorAll('.h')].flatMap((h, i) => {
    const cu = h.querySelector('.cu'); const c = cu.getBoundingClientRect(); const o = h.getBoundingClientRect(); const x = [];
    const hijos = [...cu.children].map((n) => n.getBoundingClientRect());
    const alto = Math.max(...hijos.map((b) => b.bottom)) - Math.min(...hijos.map((b) => b.top));
    if (alto > c.height + 1) x.push(`Hoja ${i + 1}: sobran ${Math.round(alto - c.height)} px.`);
    if ([...cu.querySelectorAll('*')].some((n) => n.getBoundingClientRect().right > o.right - 30 && !n.closest('svg'))) x.push(`Hoja ${i + 1}: algo se sale por la derecha.`);
    if ([...h.querySelectorAll('p,span,strong,b,em,small,li,td,th')].some((n) => n.textContent.trim() && !n.closest('sup') && parseFloat(getComputedStyle(n).fontSize) < 14)) x.push(`Hoja ${i + 1}: letra de menos de 14 px.`);
    return x;
  }));
  if (png) { mkdirSync(png, { recursive: true }); for (const [i, h] of (await pag.locator('.h').all()).entries()) await h.screenshot({ path: path.join(png, `${String(i + 1).padStart(2, '0')}.png`) }); }
  await pag.pdf({ path: salida, width: '11in', height: '8.5in', printBackground: true });
  await nav.close();
  return problemas;
}
