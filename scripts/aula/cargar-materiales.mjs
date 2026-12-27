#!/usr/bin/env node
/**
 * Carga el material de campo de una empresa en el aula.
 *
 *   node scripts/aula/cargar-materiales.mjs <manifiesto.json> [--dry-run]
 *
 * Sube cada archivo al almacenamiento del aula y crea o actualiza su
 * material con la clasificación de canal. **Los archivos nunca pasan por el
 * repositorio**: salen de la carpeta que indique el manifiesto y llegan al
 * almacenamiento privado del aula, que solo abre quien pertenece a esa
 * empresa.
 *
 * Qué hace falta para ejecutarlo:
 *
 *   AULA_API      dirección de la API, por ejemplo https://api.edvanta.co/api/aula
 *   AULA_COOKIE   la cookie de sesión de un administrador del aula
 *
 * Cómo se obtiene la cookie: entra a /aula/admin en el navegador, abre las
 * herramientas de desarrollo, pestaña Red, mira cualquier petición a
 * /api/aula y copia el encabezado `Cookie`. Vale unas horas; no se guarda
 * en ningún archivo del proyecto.
 *
 * Formato del manifiesto (vive fuera del repositorio):
 *
 *   {
 *     "empresa": "Pharmarket AI S.A.S.",
 *     "carpeta": "/ruta/a/los/archivos",
 *     "materiales": [
 *       {
 *         "archivo": "ficha-comercial.pdf",
 *         "title": "Ficha comercial",
 *         "product": "LIRATIDA",
 *         "kind": "ficha",
 *         "audience": "medico",
 *         "code": "PM-CO-000001",
 *         "status": "borrador",
 *         "canales": { "mostrar": true, "imprimir": false },
 *         "channelNote": "Por qué, y quién lo autorizó."
 *       }
 *     ]
 *   }
 *
 * Es idempotente por título: si el material ya existe en esa empresa, lo
 * actualiza en vez de duplicarlo.
 */
import { readFileSync, statSync } from 'node:fs';
import { open } from 'node:fs/promises';
import path from 'node:path';

const CHUNK = 64 * 1024 * 1024;

export function leerManifiesto(ruta) {
  const datos = JSON.parse(readFileSync(ruta, 'utf8'));
  if (!datos.empresa) throw new Error('El manifiesto necesita «empresa» con el nombre exacto de la empresa en el aula.');
  if (!Array.isArray(datos.materiales) || !datos.materiales.length) throw new Error('El manifiesto no tiene materiales.');
  const carpeta = datos.carpeta ? path.resolve(path.dirname(ruta), datos.carpeta) : path.dirname(ruta);
  for (const m of datos.materiales) {
    if (!m.title) throw new Error('Cada material necesita «title».');
    if (!m.archivo && !m.externalUrl) throw new Error(`«${m.title}»: falta el archivo o el enlace.`);
    if (m.archivo) {
      const ruta2 = path.join(carpeta, m.archivo);
      if (!statSync(ruta2, { throwIfNoEntry: false })) throw new Error(`«${m.title}»: no existe el archivo ${ruta2}`);
    }
  }
  return { ...datos, carpeta };
}

/** Cliente mínimo del aula: la sesión va en la cookie y el aula exige su encabezado. */
export function clienteDelAula({ base, cookie, fetch: f = fetch }) {
  const pedir = async (ruta, { method = 'GET', body, headers = {}, raw } = {}) => {
    const res = await f(`${base}${ruta}`, {
      method,
      headers: {
        'X-Aula-Request': '1',
        cookie,
        ...(raw ? { 'Content-Type': 'application/octet-stream' } : body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: raw || (body ? JSON.stringify(body) : undefined),
    });
    const texto = await res.text();
    const datos = texto ? JSON.parse(texto) : null;
    if (!res.ok) {
      const msg = datos?.error?.message || `${res.status} en ${ruta}`;
      throw new Error(msg);
    }
    return datos;
  };
  return {
    get: (ruta) => pedir(ruta),
    post: (ruta, body) => pedir(ruta, { method: 'POST', body }),
    patch: (ruta, body) => pedir(ruta, { method: 'PATCH', body }),
    put: (ruta, raw, headers) => pedir(ruta, { method: 'PUT', raw, headers }),
  };
}

/** Sube un archivo por partes y devuelve su id en el aula. */
export async function subirArchivo(api, ruta) {
  const { size } = statSync(ruta);
  const subida = await api.post('/uploads', { purpose: 'material', filename: path.basename(ruta), size });
  const fd = await open(ruta, 'r');
  try {
    let offset = subida.receivedBytes || 0;
    while (offset < size) {
      const trozo = Buffer.alloc(Math.min(subida.chunkSize || CHUNK, size - offset));
      const { bytesRead } = await fd.read(trozo, 0, trozo.length, offset);
      const res = await api.put(`/uploads/${subida.id}/chunk`, trozo.subarray(0, bytesRead), { 'X-Chunk-Offset': String(offset) });
      offset = res.receivedBytes;
    }
  } finally {
    await fd.close();
  }
  const listo = await api.post(`/uploads/${subida.id}/complete`, {});
  return listo.id;
}

export async function cargar({ manifiesto, api, dryRun = false, log = console.log }) {
  const empresas = await api.get(`/admin/empresarial?q=${encodeURIComponent(manifiesto.empresa)}`);
  const empresa = empresas.items.find((e) => e.name.toLowerCase() === manifiesto.empresa.toLowerCase());
  if (!empresa) throw new Error(`La empresa «${manifiesto.empresa}» no existe en el aula. Créala primero en Formación › Empresas.`);

  const existentes = (await api.get(`/admin/empresarial/${empresa.id}/materiales`)).items;
  const porTitulo = new Map(existentes.map((m) => [m.title.toLowerCase(), m]));
  const hechos = [];

  for (const m of manifiesto.materiales) {
    const { archivo, ...datos } = m;
    const anterior = porTitulo.get(m.title.toLowerCase());
    if (dryRun) {
      log(`  [prueba] ${anterior ? 'actualizaría' : 'crearía'} «${m.title}»${archivo ? ` con ${archivo}` : ''}`);
      hechos.push({ title: m.title, accion: anterior ? 'actualizar' : 'crear' });
      continue;
    }
    if (archivo) {
      datos.fileId = await subirArchivo(api, path.join(manifiesto.carpeta, archivo));
      datos.externalUrl = null;
    }
    const guardado = anterior
      ? await api.patch(`/admin/empresarial/materiales/${anterior.id}`, datos)
      : await api.post(`/admin/empresarial/${empresa.id}/materiales`, datos);
    const canales = Object.entries(guardado.canales).filter(([, v]) => v).map(([k]) => k);
    log(`  ${anterior ? '↻' : '+'} ${guardado.title} · ${guardado.status} · ${canales.join(', ') || 'sin canales'}`);
    hechos.push({ title: guardado.title, id: guardado.id, accion: anterior ? 'actualizado' : 'creado' });
  }
  return { empresa, hechos };
}

// ── Ejecución desde la terminal ─────────────────────────────
if (import.meta.url === `file://${process.argv[1]}`) {
  const ruta = process.argv[2];
  const dryRun = process.argv.includes('--dry-run');
  if (!ruta) {
    console.error('Uso: node scripts/aula/cargar-materiales.mjs <manifiesto.json> [--dry-run]');
    process.exit(1);
  }
  const base = process.env.AULA_API || 'https://api.edvanta.co/api/aula';
  const cookie = process.env.AULA_COOKIE;
  if (!cookie && !dryRun) {
    console.error('Falta AULA_COOKIE: la sesión de un administrador del aula. Con --dry-run no hace falta.');
    process.exit(1);
  }
  const manifiesto = leerManifiesto(ruta);
  console.log(`Material de ${manifiesto.empresa}: ${manifiesto.materiales.length} piezas desde ${manifiesto.carpeta}`);
  const api = clienteDelAula({ base, cookie: cookie || '' });
  const { empresa, hechos } = await cargar({ manifiesto, api, dryRun });
  console.log(`${hechos.length} piezas en «${empresa.name}».`);
}
