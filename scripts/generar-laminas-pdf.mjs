/**
 * Las láminas de un paquete de clases, en PDF tamaño carta horizontal.
 *
 *   node scripts/generar-laminas-pdf.mjs <paquete> <salida.pdf> [--clase <n>] [--dibujos <carpeta>] [--png <carpeta>]
 *
 * Usa el mismo componente de la clase (src/components/experiencia/Lamina.jsx),
 * con las referencias completas al pie. `--dibujos` toma los originales
 * grandes (<nombre>.jpg) en vez de los .webp de la web; `--png` guarda además
 * una imagen de cada hoja. Avisa si a una hoja no le cabe su contenido.
 *
 * El PDF es material de venta: no se guarda en el repositorio ni en public/.
 */
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { abrirHojas } from './lib/hojas-de-laminas.mjs';

const [paquete, salida, ...opciones] = process.argv.slice(2);
const valor = (o) => (opciones.includes(o) ? opciones[opciones.indexOf(o) + 1] : null);
if (!/^[a-z0-9-]+$/.test(paquete || '') || !salida) {
  console.error('Uso: node scripts/generar-laminas-pdf.mjs <paquete> <salida.pdf> [--clase <n>] [--dibujos <carpeta>] [--png <carpeta>]');
  process.exit(2);
}
const { hojas, navegador, pagina, problemas } = await abrirHojas({ paquete, clase: valor('--clase'), dibujos: valor('--dibujos') });
if (valor('--png')) {
  mkdirSync(valor('--png'), { recursive: true });
  const todas = await pagina.locator('.lm-hoja').all();
  for (const [i, h] of todas.entries()) await h.screenshot({ path: path.join(valor('--png'), `${String(i + 1).padStart(2, '0')}.png`) });
}
await pagina.pdf({ path: salida, width: '11in', height: '8.5in', printBackground: true });
await navegador.close();
console.log(`${salida}: ${hojas.length} láminas.`);
if (problemas.length) { console.error(problemas.join('\n')); process.exitCode = 1; }
