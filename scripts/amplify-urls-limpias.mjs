/**
 * scripts/amplify-urls-limpias.mjs — URL sin .html en Amplify Gen 3
 *
 * nginx servía /x desde x.html (try_files $uri.html). Amplify Gen 3 sirve
 * /x desde x/index.html, pero no desde x.html: sin este paso, cada artículo
 * prerenderizado caía en index.html con el canonical del inicio.
 *
 * Copia cada x.html del build a x/index.html y deja el original, así las
 * direcciones con .html siguen respondiendo. Si x/index.html ya existe con otro
 * contenido, gana x.html, como en nginx para /x.
 *
 * Uso: node scripts/amplify-urls-limpias.mjs [dist]
 */

import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2] || 'dist');
const especialesRaiz = new Set(['index.html', '404.html', 'inicio.html', '__aplicacion__.html']);
const carpetasIgnoradas = new Set(['assets', 'pdfjs']);

let copiadas = 0;
let reemplazadas = 0;

function recorrer(dir) {
  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    const ruta = path.join(dir, entrada.name);
    if (entrada.isDirectory()) {
      if (dir === dist && carpetasIgnoradas.has(entrada.name)) continue;
      recorrer(ruta);
      continue;
    }
    if (!entrada.name.endsWith('.html') || entrada.name === 'index.html') continue;
    if (dir === dist && (especialesRaiz.has(entrada.name) || /^google[0-9a-f]+\.html$/.test(entrada.name))) continue;

    const destino = path.join(dir, entrada.name.slice(0, -'.html'.length), 'index.html');
    const html = fs.readFileSync(ruta);
    if (fs.existsSync(destino)) {
      if (!fs.readFileSync(destino).equals(html)) {
        fs.writeFileSync(destino, html);
        reemplazadas++;
      }
      continue;
    }
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, html);
    copiadas++;
  }
}

recorrer(dist);
console.log(`URL limpias para Amplify: ${copiadas} páginas copiadas a carpeta/index.html, ${reemplazadas} reemplazadas.`);
