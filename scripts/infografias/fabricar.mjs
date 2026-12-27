/**
 * Fábrica de infografías de Edvanta.
 *
 *   node scripts/infografias/fabricar.mjs validar
 *       Revisa los datos de todas las piezas sin abrir el navegador.
 *   node scripts/infografias/fabricar.mjs [producto] [--solo=slug] [--contacto]
 *       Rinde las piezas con Chromium y las guarda en
 *       public/img/infografias/<producto>/<pieza>-<formato>.webp
 *       --contacto añade una hoja de contactos en salida/infografias/.
 *
 * El control falla si una pieza no cabe en su formato: una infografía
 * recortada no sirve, y es el error más fácil de pasar por alto.
 */
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FORMATOS, PRODUCTOS, acentoDe } from '../../contenido/infografias/marca.mjs';
import { cargarProductos, revisar } from './lib/revisar.mjs';
import { html } from './lib/plantilla.mjs';

const require = createRequire(import.meta.url);
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SALIDA = path.join(RAIZ, 'salida/infografias');
/** Lo abierto va a public/ y se versiona; lo de marca, a salida/, que no. */
const DESTINO = (producto, privado) => path.join(RAIZ, privado ? 'salida/infografias' : 'public/img/infografias', producto);

async function rendir({ datos, soloPieza, contacto }) {
  const { chromium } = require('playwright');
  const sharp = require('sharp');
  const producto = PRODUCTOS[datos.producto];
  const acento = acentoDe(datos.producto);
  const dirHtml = path.join(SALIDA, 'html', datos.producto);
  const dirImg = DESTINO(datos.producto, datos.privado);
  mkdirSync(dirHtml, { recursive: true });
  mkdirSync(dirImg, { recursive: true });
  const navegador = await chromium.launch();
  const escritas = [];
  const avisos = [];
  try {
    for (const pieza of datos.piezas) {
      if (soloPieza && pieza.slug !== soloPieza) continue;
      for (const formato of pieza.formatos) {
        const f = FORMATOS[formato];
        const archivoHtml = path.join(dirHtml, `${pieza.slug}-${formato}.html`);
        writeFileSync(archivoHtml, html({ raiz: RAIZ, pieza, producto, acento, formato }));
        const page = await navegador.newPage({ viewport: { width: f.ancho, height: f.alto }, deviceScaleFactor: 1 });
        await page.goto(pathToFileURL(archivoHtml).href, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        // La escala se ajusta sola hasta que la pieza llena su formato sin desbordarse.
        const medir = () => page.evaluate(() => {
          const r = document.querySelector('.rejilla');
          const arriba = r.getBoundingClientRect().top;
          const usado = Math.max(...[...r.children].map((c) => c.getBoundingClientRect().bottom)) - arriba;
          return { usado, libre: r.clientHeight, s: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s')) };
        });
        let m = await medir();
        for (let i = 0; i < 16; i += 1) {
          const razon = m.libre / m.usado;
          if (razon >= 1.005 && razon < 1.05) break;
          const factor = Math.min(1.1, Math.max(0.8, razon ** 0.6));
          const nueva = Math.min(1.6, Math.max(0.5, m.s * factor));
          if (Math.abs(nueva - m.s) < 0.0008) break;
          await page.evaluate((v) => document.documentElement.style.setProperty('--s', String(v)), nueva);
          m = await medir();
        }
        // Último ajuste fino: si todavía asoma, se baja lo justo.
        for (let i = 0; i < 6 && m.usado > m.libre; i += 1) {
          const nueva = Math.max(0.45, m.s * Math.max(0.92, (m.libre / m.usado) * 0.985));
          await page.evaluate((v) => document.documentElement.style.setProperty('--s', String(v)), nueva);
          m = await medir();
        }
        // Si tras la escala máxima sobra aire, se reparte entre los bloques.
        if (m.libre - m.usado > 60) await page.evaluate(() => { document.querySelector('.rejilla').style.alignContent = 'space-between'; });
        if (m.usado > m.libre + 2) {
          avisos.push(`${pieza.slug} en ${formato}: el contenido mide ${m.usado} px y caben ${m.libre} px, incluso con la escala mínima`);
        }
        const png = await page.screenshot({ type: 'png' });
        await page.close();
        const destino = path.join(dirImg, `${pieza.slug}-${formato}.webp`);
        await sharp(png).webp({ quality: 92 }).toFile(destino);
        escritas.push(path.relative(RAIZ, destino));
      }
    }
    if (contacto) {
      const alto = 300;
      const piezas = await Promise.all(escritas.map((r) => sharp(path.join(RAIZ, r)).resize({ height: alto }).toBuffer()));
      const metas = await Promise.all(piezas.map((b) => sharp(b).metadata()));
      const ancho = metas.reduce((a, m) => a + m.width + 12, 12);
      mkdirSync(SALIDA, { recursive: true });
      const hoja = path.join(SALIDA, `contacto-${datos.producto}.png`);
      await sharp({ create: { width: ancho, height: alto + 24, channels: 3, background: '#F8FAFD' } })
        .composite(piezas.map((input, i) => ({ input, top: 12, left: metas.slice(0, i).reduce((a, m) => a + m.width + 12, 12) })))
        .png().toFile(hoja);
      console.log(`Hoja de contactos: ${path.relative(RAIZ, hoja)}`);
    }
  } finally {
    await navegador.close();
  }
  return { escritas, avisos };
}

const args = process.argv.slice(2);
const bandera = (n) => args.find((a) => a.startsWith(`--${n}`))?.split('=')[1] ?? args.includes(`--${n}`);
const posicional = args.filter((a) => !a.startsWith('--'));
const productos = await cargarProductos(posicional.find((a) => a !== 'validar'));
if (!productos.length) throw new Error('No hay infografías en contenido/infografias/');

const fallos = productos.flatMap(revisar);
if (fallos.length) {
  for (const f of fallos) console.error(`ERROR  ${f}`);
  process.exit(1);
}
console.log(`${productos.length} producto(s) · ${productos.reduce((a, p) => a + p.piezas.length, 0)} piezas · datos correctos`);

if (!args.includes('validar')) {
  if (bandera('limpiar')) for (const p of productos) if (existsSync(DESTINO(p.producto, p.privado))) rmSync(DESTINO(p.producto, p.privado), { recursive: true });
  let avisos = [];
  for (const datos of productos) {
    const r = await rendir({ datos, soloPieza: bandera('solo'), contacto: !!bandera('contacto') });
    r.escritas.forEach((e) => console.log(`  ${e}`));
    avisos = avisos.concat(r.avisos);
  }
  if (avisos.length) {
    for (const a of avisos) console.error(`DESBORDE  ${a}`);
    process.exit(1);
  }
}
