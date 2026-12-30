/**
 * Las láminas de un paquete, abiertas en un navegador y listas para capturar.
 * Lo usan el PDF para imprimir (generar-laminas-pdf.mjs) y el video de la
 * clase (generar-video-clase.mjs): las dos salen del mismo componente que ve
 * quien estudia (src/components/experiencia/Lamina.jsx).
 */
import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { leerExperiencia } from '../../api/lib/experiencia.js';

export const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const enPublic = (src) => pathToFileURL(path.join(raiz, 'public', src)).href;

/** `clase`: solo esa (desde 1). `css`: ajustes de la salida. `crecer`: cuánto más puede agrandarse el texto si sobra espacio. */
export async function abrirHojas({ paquete, clase = null, dibujos = null, css: ajustes = '', ventana = { width: 1056, height: 816 }, escala = 1.5, altoDeDibujo = 460, crecer = 1 }) {
  const { CLASES } = await import(pathToFileURL(path.join(raiz, 'contenido', 'experiencias', paquete, 'index.mjs')).href);

  const hojas = CLASES.flatMap(({ titulo, unidad: _u, ...exp }, i) => {
    if (clase && Number(clase) !== i + 1) return [];
    const d = leerExperiencia(exp);
    return (d.presentaciones || []).filter((p) => p.estilo === 'lamina').flatMap((p) => p.diapositivas.map((s, j) => {
      const imagen = s.imagen ? d.ilustraciones.find((m) => m.src === s.imagen) : null;
      const grande = s.ilustracion && dibujos && path.resolve(dibujos, path.basename(s.ilustracion.src).replace('.webp', '.jpg'));
      return {
        clase: i + 1,
        voz: s.voz,
        s: s.ilustracion ? { ...s, ilustracion: { ...s.ilustracion, src: grande && existsSync(grande) ? pathToFileURL(grande).href : enPublic(s.ilustracion.src) } } : s,
        rotulo: `Clase ${i + 1} · ${titulo.split(/[:(]/)[0].trim()} · ${j + 1} de ${p.diapositivas.length}`,
        imagen: imagen && { ...imagen, src: enPublic(imagen.src) },
        figura: s.figura === undefined ? null : d.figuras[s.figura],
        mapa: s.mapa ? d.mapa : null,
        fuentes: (s.fuentes || []).map((n) => ({ n, ...d.referencias[n - 1] })),
      };
    }));
  });
  if (!hojas.length) throw new Error(`«${paquete}» no tiene láminas${clase ? ` en la clase ${clase}` : ''}.`);

  const ENTRADA = 'virtual:laminas';
  const { output } = (await build({
    configFile: false, root: raiz, logLevel: 'error', publicDir: false,
    plugins: [react(), {
      name: 'laminas',
      resolveId: (id) => (id === ENTRADA ? `\0${ENTRADA}.jsx` : null),
      load: (id) => (id === `\0${ENTRADA}.jsx` ? `import { createRoot } from 'react-dom/client';
        import Lamina from '/src/components/experiencia/Lamina.jsx';
        createRoot(document.getElementById('hojas')).render(window.HOJAS.map((h, i) => <Lamina key={i} {...h} impresa nivel="h1" />));` : null),
    }],
    build: { write: false, assetsInlineLimit: 0, rollupOptions: { input: ENTRADA, output: { format: 'iife' } } },
  }));
  const js = output.find((f) => f.type === 'chunk').code.replaceAll('</script', '<\\/script').replaceAll('/img/logo-edvanta.svg', enPublic('/img/logo-edvanta.svg'));
  const css = output.filter((f) => f.fileName.endsWith('.css')).map((f) => f.source).join('\n');
  const letra = (f, nombre, peso) => `@font-face{font-family:${nombre};font-weight:${peso};src:url(${enPublic(`/fuentes/${f}-es.woff2`)})}@font-face{font-family:${nombre};font-weight:${peso};src:url(${enPublic(`/fuentes/${f}-latin.woff2`)})}`;
  const temporal = mkdtempSync(path.join(tmpdir(), 'laminas-'));
  const html = path.join(temporal, 'laminas.html');
  writeFileSync(html, `<!doctype html><html lang="es"><meta charset="utf-8"><title>Láminas de Edvanta</title><style>${letra('inter', 'Inter', '100 900')}${letra('manrope', 'Manrope', '200 800')}
@page{size:11in 8.5in;margin:0}*,::before,::after{box-sizing:border-box;border:0 solid}body{margin:0;font-family:Inter,sans-serif}h1,h2,h3,h4,p,ul,ol,figure{margin:0;padding:0}a{color:inherit;text-decoration:inherit}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.lm-hoja{break-after:page}.lm-hoja:last-child{break-after:auto}
${css}
${ajustes}</style><body><div id="hojas"></div><script>window.HOJAS=${JSON.stringify(hojas).replaceAll('<', '\\u003c')}</script><script>${js}</script></body></html>`);

  // Playwright puede estar en el proyecto o instalado en el equipo.
  const pedir = createRequire(import.meta.url);
  let playwright;
  try { playwright = pedir('playwright'); } catch { playwright = pedir(path.join(execFileSync('npm', ['root', '-g']).toString().trim(), 'playwright')); }
  const navegador = await playwright.chromium.launch();
  const pagina = await navegador.newPage({ viewport: ventana, deviceScaleFactor: escala });
  await pagina.goto(pathToFileURL(html).href);
  await pagina.evaluate(async () => {
    document.querySelectorAll('img').forEach((m) => { m.loading = 'eager'; });
    await document.fonts.ready;
    await Promise.all([...document.images].map((m) => m.decode()));
  });
  // Cada hoja usa su espacio: el texto crece hasta donde quepa y, si aun así no
  // cabe, el dibujo se reduce.
  await pagina.evaluate(([altoDeDibujo, crecer]) => document.querySelectorAll('.lm-cu').forEach((c) => {
    const cabe = () => c.scrollHeight <= c.clientHeight && [...c.children].reduce((n, h) => n + h.getBoundingClientRect().height, 0) + (c.children.length - 1) * 16 * Number(c.style.zoom || 1) <= c.getBoundingClientRect().height;
    const tope = c.querySelector('.lm-escena') ? 1.14 : c.querySelector('.lm-dos,.lm-mapa') ? 1.22 : 1.42;
    for (let z = tope * crecer; z >= 1; z -= 0.04) { c.style.zoom = z.toFixed(2); if (cabe()) return; }
    c.style.zoom = 1;
    for (let alto = altoDeDibujo; alto >= 220 && !cabe(); alto -= 20) c.querySelectorAll('.lm-foto').forEach((f) => f.style.setProperty('--alto', `${alto}px`));
    for (let z = 0.98; z >= 0.84 && !cabe(); z -= 0.02) c.style.zoom = z.toFixed(2);
  }), [altoDeDibujo, crecer]);
  await pagina.waitForTimeout(400);
  const problemas = await pagina.evaluate(() => [...document.querySelectorAll('.lm-hoja')].flatMap((h, i) => {
    const caja = h.getBoundingClientRect();
    const cuerpo = h.querySelector('.lm-cu');
    const sobra = Math.max(h.scrollHeight - h.clientHeight, cuerpo.scrollHeight - cuerpo.clientHeight);
    const fuera = [...h.querySelectorAll('.lm-cu > *')].some((n) => { const r = n.getBoundingClientRect(); return r.right > caja.right || r.left < caja.left; });
    return sobra > 1 || fuera ? [`Hoja ${i + 1}: no cabe (${sobra} px).`] : [];
  }));
  return { hojas, navegador, pagina, problemas };
}
