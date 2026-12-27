/**
 * Datos de las infografías: carga y control. Sin navegador, para que el
 * control corra también en las pruebas (`src/__tests__/infografias.test.js`).
 */
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { AVISOS, FORMATOS, PRODUCTOS, TEMAS } from '../../../contenido/infografias/marca.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const TIPOS = new Set(['datos', 'pasos', 'tarjetas', 'alerta', 'regla', 'tabla', 'escalera', 'esquema', 'momentos', 'prescribir']);
const TONOS = new Set(['normal', 'bien', 'alerta']);
const MARCAS = /\b(victoza|saxenda|ozempic|wegovy|trulicity|mounjaro|zepbound)\b/i;

/**
 * Carga los productos. `contenido/infografias/*.mjs` es contenido abierto, que
 * se versiona; `contenido/infografias/privado/*.mjs` es material de marca de un
 * titular, que no entra al repositorio y se rinde fuera de `public/`.
 */
export async function cargarProductos(soloProducto) {
  const salida = [];
  for (const [dir, privado] of [[path.join(RAIZ, 'contenido/infografias'), false], [path.join(RAIZ, 'contenido/infografias/privado'), true]]) {
    if (!existsSync(dir)) continue;
    const archivos = readdirSync(dir).filter((f) => f.endsWith('.mjs') && f !== 'marca.mjs');
    for (const archivo of archivos) {
      const slug = archivo.replace(/\.mjs$/, '');
      if (soloProducto && slug !== soloProducto) continue;
      const datos = (await import(pathToFileURL(path.join(dir, archivo)).href)).default;
      // La identidad de un titular viaja con su contenido privado.
      if (privado && datos.marca) {
        TEMAS[datos.producto] = datos.marca.tema;
        PRODUCTOS[datos.producto] = datos.marca.producto;
      }
      salida.push({ ...datos, archivo, privado });
    }
  }
  return salida;
}

/** Devuelve la lista de problemas. Vacía quiere decir que los datos están bien. */
export function revisar(datos) {
  const fallos = [];
  const mal = (m) => fallos.push(`${datos.producto}: ${m}`);
  const producto = PRODUCTOS[datos.producto];
  if (!producto) return [`${datos.producto}: no está en PRODUCTOS de contenido/infografias/marca.mjs`];
  if (producto.acento && !producto.acento.origen) mal('el acento de producto necesita «origen» con el manual de marca y su fecha');
  const vistos = new Set();
  for (const p of datos.piezas || []) {
    const n = (m) => mal(`${p.slug || 'sin slug'}: ${m}`);
    if (!p.slug || !/^[a-z0-9-]+$/.test(p.slug)) n('el slug lleva solo minúsculas, números y guiones');
    if (vistos.has(p.slug)) n('slug repetido');
    vistos.add(p.slug);
    if (!AVISOS[p.publico]) n('el público es «pacientes» o «profesionales»');
    if (!['abierto', 'restringido'].includes(p.canal)) n('el canal es «abierto» o «restringido»');
    if (p.publico === 'profesionales' && p.canal !== 'restringido') n('una pieza para profesionales va en canal restringido');
    if (producto.acento && p.canal !== 'restringido') n('con acento de laboratorio la pieza solo puede ir en canal restringido');
    if (producto.acento && !datos.privado) n('el material de marca vive en contenido/infografias/privado/, que no se versiona');
    if (!p.formatos?.length || p.formatos.some((f) => !FORMATOS[f])) n(`formatos válidos: ${Object.keys(FORMATOS).join(', ')}`);
    for (const campo of ['kicker', 'titulo', 'bajada']) if (!p[campo]?.trim()) n(`falta ${campo}`);
    if (p.titulo?.length > 64) n(`el título tiene ${p.titulo.length} caracteres; van hasta 64`);
    if (p.bajada?.length > 190) n(`la bajada tiene ${p.bajada.length} caracteres; van hasta 190`);
    if (!TEMAS[p.tema]) n(`temas válidos: ${Object.keys(TEMAS).join(', ')}`);
    if (p.resalta && !p.titulo?.includes(p.resalta)) n('«resalta» tiene que ser un trozo exacto del título');
    if (!p.fuentes?.length) n('cada pieza cita sus fuentes');
    if (!p.bloques?.length || p.bloques.length > 5) n('van de 1 a 5 bloques');
    if (p.imagen && !existsSync(path.join(RAIZ, p.imagen))) n(`no existe la imagen ${p.imagen}`);
    if (p.tituloLigero && p.resalta) n('el título lleva resaltado o segunda línea ligera, no las dos');
    for (const b of p.bloques || []) {
      if (!TIPOS.has(b.tipo)) n(`bloque desconocido: ${b.tipo}`);
      if (['datos', 'pasos', 'tarjetas'].includes(b.tipo) && !(b.items?.length >= 2)) n(`${b.tipo}: se necesitan al menos dos elementos`);
      if (b.tipo === 'datos' && b.items?.length > 4) n('datos: como máximo cuatro');
      if (b.tipo === 'pasos' && b.items?.length > 7) n('pasos: como máximo siete');
      if (b.tipo === 'tarjetas' && b.items?.some((t) => t.tono && !TONOS.has(t.tono))) n(`tonos válidos: ${[...TONOS].join(', ')}`);
      if (b.tipo === 'tabla' && b.filas?.some((f) => f.length !== b.columnas.length)) n('tabla: alguna fila no tiene todas las celdas');
      if (b.tipo === 'escalera' && !(b.pasos?.length >= 2)) n('escalera: se necesitan al menos dos escalones');
      if (b.tipo === 'esquema' && !b.filas?.every((fi) => fi.etiqueta && fi.titulo && fi.dosis?.length >= 2)) n('esquema: cada fila lleva etiqueta, título y al menos dos dosis');
      if (b.tipo === 'momentos' && !(b.items?.length >= 3 && b.items.length <= 6)) n('momentos: de tres a seis');
      if (b.tipo === 'prescribir' && !b.campos?.every((c) => c.campo && c.texto)) n('prescribir: cada campo lleva nombre y texto');
    }
    const texto = JSON.stringify(p);
    const cuerpo = JSON.stringify([p.titulo, p.bajada, p.bloques]);
    const marca = texto.match(MARCAS);
    if (marca) n(`nombra una marca comercial: «${marca[0]}». Las piezas nombran la molécula.`);
    if (p.publico === 'pacientes' && /\bmg\b/.test(cuerpo) && !/no cambies tu dosis|solo tu médico/i.test(cuerpo)) {
      n('una pieza de pacientes con dosis en miligramos debe recordar que la dosis la cambia el médico');
    }
  }
  return fallos;
}

