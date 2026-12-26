/**
 * Sube a producción el PDF de cada ebook a la venta, para que se pueda
 * cobrar y entregar (api/routes/ebooks.js). Solo sube los que faltan o
 * cambiaron (compara la huella SHA-256 con la del servidor).
 *
 *   ADMIN_TOKEN=… node scripts/ebooks/subir-ebooks.mjs [--api https://api.edvanta.co] [--solo slug] [--prueba]
 *   (la API vive en api.edvanta.co: el sitio edvanta.co es estático en Amplify
 *   y no atiende /api/*)
 *
 * --prueba dice qué subiría sin subir nada. Los PDF salen de
 * salida/ebooks/pdf/<colección>/<ebook>.pdf (npm run ebooks).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (n, d = null) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const API = String(arg('--api', process.env.EDVANTA_API || 'https://api.edvanta.co')).replace(/\/+$/, '');
const SOLO = arg('--solo');
const PRUEBA = process.argv.includes('--prueba');
// Sin token propio se manda uno de relleno: un proxy que guarda la clave la pone.
const TOKEN = process.env.ADMIN_TOKEN || 'clave-en-el-proxy';

const { ebooksALaVenta } = await import(pathToFileURL(path.join(RAIZ, 'src/data/ebooks/catalogo.js')).href);
const ebooks = ebooksALaVenta().filter((e) => !SOLO || e.slug === SOLO);

const pedir = async (ruta, opciones = {}, intentos = 4) => {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(`${API}${ruta}`, { ...opciones, headers: { 'x-admin-token': TOKEN, ...(opciones.headers || {}) } });
      if (r.status >= 500 && i < intentos) throw new Error(`HTTP ${r.status}`);
      return r;
    } catch (e) {
      if (i >= intentos) throw e;
      await new Promise((ok) => setTimeout(ok, 1500 * 2 ** i));
    }
  }
};

const r = await pedir('/api/admin/ebooks');
if (!r.ok) { console.error(`No se pudo leer el estado (${r.status}): ${await r.text()}`); process.exit(1); }
const remoto = new Map((await r.json()).ebooks.map((e) => [e.id, e]));

let subidos = 0, iguales = 0, faltan = 0, fallos = 0;
const cola = [];
for (const e of ebooks) {
  const archivo = path.join(RAIZ, 'salida', 'ebooks', 'pdf', e.coleccion, `${e.slug}.pdf`);
  if (!existsSync(archivo)) { console.warn(`✗ ${e.slug}: no está ${path.relative(RAIZ, archivo)}`); faltan++; continue; }
  if (!remoto.has(e.slug)) { console.warn(`✗ ${e.slug}: el servidor todavía no lo vende (¿desplegado?)`); faltan++; continue; }
  const buf = readFileSync(archivo);
  const sha = createHash('sha256').update(buf).digest('hex');
  if (remoto.get(e.slug).sha256 === sha) { iguales++; continue; }
  cola.push({ e, buf });
}
console.log(`${ebooks.length} ebooks a la venta · ${iguales} ya están · ${cola.length} por subir${faltan ? ` · ${faltan} sin archivo` : ''}`);
if (PRUEBA) { for (const { e } of cola) console.log(`  subiría ${e.slug}`); process.exit(0); }

const trabajar = async () => {
  for (let x = cola.shift(); x; x = cola.shift()) {
    const { e, buf } = x;
    try {
      const s = await pedir(`/api/admin/ebooks/${e.slug}`, { method: 'PUT', headers: { 'Content-Type': 'application/pdf' }, body: buf });
      if (!s.ok) throw new Error(`HTTP ${s.status}: ${(await s.text()).slice(0, 200)}`);
      subidos++;
      console.log(`✓ ${e.slug} · ${(buf.length / 1048576).toFixed(1)} MB`);
    } catch (err) {
      fallos++;
      console.error(`✗ ${e.slug}: ${err.message}`);
    }
  }
};
await Promise.all([trabajar(), trabajar(), trabajar()]);
console.log(`Listo: ${subidos} subidos, ${iguales} sin cambios, ${fallos} con error.`);
if (fallos || faltan) process.exitCode = 1;
