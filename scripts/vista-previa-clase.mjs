/**
 * Clase en un solo archivo HTML, para revisarla sin publicar.
 *
 *   node scripts/vista-previa-clase.mjs <clave> <número desde 1> <salida.html>
 *
 * Usa el componente y los estilos reales de la página.
 */
import react from '@vitejs/plugin-react';
import { build } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { leerExperiencia } from '../api/lib/experiencia.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [clave, numero, salida] = process.argv.slice(2);
if (!clave || !numero || !salida) {
  console.error('Uso: node scripts/vista-previa-clase.mjs <clave> <número desde 1> <salida.html>');
  process.exit(2);
}
const { CURSO, CLASES } = await import(pathToFileURL(path.join(raiz, 'contenido', 'experiencias', clave, 'index.mjs')).href);
const { titulo, unidad: _u, ...exp } = CLASES[Number(numero) - 1];
const datosDeLaClase = leerExperiencia(exp);
// El archivo se abre solo: las imágenes van dentro.
const MIME = { svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png' };
const dentro = (src) => `data:${MIME[src.split('.').pop()]};base64,${readFileSync(path.join(raiz, 'public', src)).toString('base64')}`;
const enLinea = new Map();
for (const m of datosDeLaClase.ilustraciones || []) {
  const dato = dentro(m.src);
  enLinea.set(m.src, dato);
  m.src = dato;
}
// Las diapositivas nombran la imagen por su ruta: se cambia por la misma copia.
for (const p of datosDeLaClase.presentaciones || []) {
  for (const s of p.diapositivas) {
    if (s.imagen) s.imagen = enLinea.get(s.imagen);
    if (s.ilustracion) s.ilustracion.src = dentro(s.ilustracion.src);
  }
}
const datos = JSON.stringify(datosDeLaClase).replaceAll('<', '\\u003c');

const ENTRADA = 'virtual:vista-previa';
const { output } = (await build({
  configFile: false, root: raiz, logLevel: 'error', publicDir: false,
  plugins: [react(), {
    name: 'vista-previa',
    resolveId: (id) => (id === ENTRADA ? `\0${ENTRADA}.jsx` : null),
    load: (id) => (id === `\0${ENTRADA}.jsx` ? `import { createRoot } from 'react-dom/client';
      import { MemoryRouter } from 'react-router-dom';
      import '/src/styles/edvanta-sitio.css';
      import ExperienciaDeClase from '/src/components/experiencia/ExperienciaDeClase.jsx';
      createRoot(document.getElementById('clase')).render(<MemoryRouter><ExperienciaDeClase data={window.CLASE} idBase="clase" /></MemoryRouter>);` : null),
  }],
  build: { write: false, rollupOptions: { input: ENTRADA, output: { format: 'iife' } } },
}));
const js = output.find((f) => f.type === 'chunk').code.replaceAll('</script', '<\\/script').replaceAll('/img/logo-edvanta.svg', dentro('/img/logo-edvanta.svg'));
const css = output.filter((f) => f.fileName.endsWith('.css')).map((f) => f.source).join('\n');
const esc = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
writeFileSync(salida, `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&display=swap" rel="stylesheet">
<style>*,::before,::after{box-sizing:border-box;border:0 solid}body{margin:0;background:#f5f7fc;font-family:Inter,system-ui,sans-serif;color:#17233f}button{font:inherit;color:inherit;background:none}h1,h2,h3,p,ul,ol,dl,dd,figure{margin:0;padding:0}ul,ol{list-style:none}svg{display:block}a{color:inherit;text-decoration:inherit}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}main{max-width:900px;margin:auto;padding:28px 16px 60px}.p{color:#0f7480;font-size:14px;font-weight:600}h1{margin:6px 0 24px;font:800 clamp(26px,4vw,36px)/1.2 Manrope,Inter,sans-serif;color:#031d5c}${css.replaceAll('</style', '')}</style>
<main><p class="p">${esc(CURSO)}</p><h1>${esc(titulo)}</h1><div id="clase"></div></main><script>window.CLASE=${datos}</script><script>${js}</script></html>`);
console.log(`Escrita ${salida} (${Math.round((js.length + css.length + datos.length) / 1024)} KB)`);
