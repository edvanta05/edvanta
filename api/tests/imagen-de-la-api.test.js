/**
 * La imagen de la API (Dockerfile.api) copia api/ en /app y, aparte, unos
 * pocos archivos de src/. Si la API importa un archivo de fuera de api/ que
 * la imagen no copia, el servidor no arranca en producción
 * (ERR_MODULE_NOT_FOUND), aunque aquí, con el repositorio completo, todo
 * funcione. Pasó el 23-dic-2026 con presentacionDeCurso.js: la API quedó
 * respondiendo 502.
 *
 * Desde /app, una importación relativa que sale de api/ llega a la misma
 * ruta del repositorio colgada de /: ../../src/x.js desde /app/routes es
 * /src/x.js. Esta prueba exige un COPY de cada archivo así a su carpeta.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const API = path.join(RAIZ, 'api');
const FUERA = new Set(['node_modules', 'tests', 'migrations', 'migrations-pendientes']);

function archivosDeLaApi(dir = API) {
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = path.join(dir, nombre);
    if (statSync(ruta).isDirectory()) return FUERA.has(nombre) ? [] : archivosDeLaApi(ruta);
    return /\.m?js$/.test(nombre) ? [ruta] : [];
  });
}

const IMPORTACION = /(?:^|[\s;])(?:import|export)\s[^'"]*?from\s*['"](\.{1,2}\/[^'"]+)['"]|(?:^|[\s;])import\s*['"](\.{1,2}\/[^'"]+)['"]/g;

function importacionesRelativas(archivo) {
  const texto = readFileSync(archivo, 'utf8');
  return [...texto.matchAll(IMPORTACION)].map((m) => path.resolve(path.dirname(archivo), m[1] || m[2]));
}

/** Archivos de fuera de api/ que la API necesita, con lo que ellos importan. */
function necesariosFueraDeApi() {
  const fuera = new Set();
  const pendientes = archivosDeLaApi().flatMap(importacionesRelativas).filter((r) => !r.startsWith(API + path.sep));
  while (pendientes.length) {
    const ruta = pendientes.pop();
    if (fuera.has(ruta)) continue;
    fuera.add(ruta);
    if (existsSync(ruta)) pendientes.push(...importacionesRelativas(ruta));
  }
  return [...fuera].map((r) => path.relative(RAIZ, r).split(path.sep).join('/')).sort();
}

/** COPY de Dockerfile.api con destino absoluto: archivo → carpeta destino. */
function copiasAbsolutas() {
  const copias = new Map();
  for (const linea of readFileSync(path.join(RAIZ, 'Dockerfile.api'), 'utf8').split('\n')) {
    const partes = linea.trim().split(/\s+/);
    if (partes[0] !== 'COPY' || partes.length < 3) continue;
    const destino = partes[partes.length - 1];
    if (!destino.startsWith('/')) continue;
    for (const origen of partes.slice(1, -1)) copias.set(origen, destino.replace(/\/?$/, '/'));
  }
  return copias;
}

describe('imagen de la API', () => {
  it('copia cada archivo de fuera de api/ que la API importa, en la ruta donde lo busca', () => {
    const copias = copiasAbsolutas();
    const faltan = necesariosFueraDeApi().filter((archivo) => copias.get(archivo) !== `/${path.posix.dirname(archivo)}/`);
    expect(faltan, 'Agrega en Dockerfile.api: COPY <archivo> /<su carpeta>/').toEqual([]);
  });

  it('los archivos que copia existen', () => {
    for (const origen of copiasAbsolutas().keys()) expect(existsSync(path.join(RAIZ, origen)), origen).toBe(true);
  });

  it('el actualizador de EC2 reconstruye la API cuando cambia uno de esos archivos', () => {
    // deploy/aws-ec2/actualizar.sh solo reconstruye si el cambio toca su
    // lista. Una portada nueva cambia src/data/edvanta/heroesDePortada.js y
    // nada más: sin él en la lista, la API seguía con el héroe viejo.
    const guion = readFileSync(path.join(RAIZ, 'deploy', 'aws-ec2', 'actualizar.sh'), 'utf8');
    const lista = new RegExp(/grep -qE '([^']+)'/.exec(guion)[1]);
    const todos = [...copiasAbsolutas().keys(), ...necesariosFueraDeApi()];
    const sinReconstruir = [...new Set(todos)].filter((archivo) => archivo.startsWith('src/') && !lista.test(archivo));
    expect(sinReconstruir, 'Agrega el archivo a la lista de deploy/aws-ec2/actualizar.sh').toEqual([]);
  });
});
