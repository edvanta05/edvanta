/**
 * scripts/plantilla-de-respaldo.mjs — la página que Amplify sirve cuando no hay archivo
 *
 * Amplify responde con spa_fallback (200) a toda dirección sin HTML propio:
 * las secciones de la aplicación (aula, cuenta, fst-app…), pero también las
 * direcciones que no existen. Si el respaldo fuera index.html, cada una de
 * ellas diría «index, follow» con el canonical del inicio: un 404 falso que
 * Google cuenta como copia de la portada (19-dic-2026).
 *
 * index.html no se toca: la API lo pide como plantilla de las fichas de curso
 * (api/routes/paginas-publicas.js) y cambia su canonical y su título. Este
 * paso escribe una copia, dist/__aplicacion__.html, sin canonical y con
 * «noindex, follow». La aplicación sigue funcionando igual en el navegador.
 *
 * Uso: node scripts/plantilla-de-respaldo.mjs [dist]
 */

import fs from 'node:fs';
import path from 'node:path';

export const NOMBRE_DEL_RESPALDO = '__aplicacion__.html';

export function plantillaDeRespaldo(html) {
  const sinCanonical = html.replace(/[ \t]*<link rel="canonical"[^>]*>\r?\n?/g, '');
  const conRobots = sinCanonical.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');
  if (conRobots === sinCanonical) {
    return sinCanonical.replace('</head>', '    <meta name="robots" content="noindex, follow" />\n  </head>');
  }
  return conRobots;
}

const ejecutadoDirecto = process.argv[1] && path.basename(process.argv[1]) === 'plantilla-de-respaldo.mjs';
if (ejecutadoDirecto) {
  const dist = path.resolve(process.argv[2] || 'dist');
  const origen = path.join(dist, 'index.html');
  if (!fs.existsSync(origen)) {
    console.error(`plantilla-de-respaldo: no existe ${origen}; corre antes npm run build.`);
    process.exit(1);
  }
  fs.writeFileSync(path.join(dist, NOMBRE_DEL_RESPALDO), plantillaDeRespaldo(fs.readFileSync(origen, 'utf8')));
  console.log(`Respaldo de Amplify: ${NOMBRE_DEL_RESPALDO} con noindex y sin canonical.`);
}
