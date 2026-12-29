/**
 * El catálogo del sitio, por tipo, para traerlo a Edvanta Studio.
 *
 *   cargarCatalogo(tipo)  [{ slug, ruta, titulo, nombre, categoria, seoTitulo, descripcion, indexar, cargar() }]
 *   paginasDelSitio()     todo lo anterior en una lista, para SEO y relaciones
 *
 * `cargar()` devuelve el cuerpo de POST /contenidos/importar. Todo se importa
 * al pedirlo: pesa varios megas y no debe viajar en el paquete público.
 */
import { apiUrl } from '../../config/api';

const leerMd = async (ruta) => {
  const r = await fetch(ruta);
  const t = r.ok ? await r.text() : '';
  // Sin el archivo, el sitio responde su página de respaldo en HTML.
  if (!t || /^\s*<!doctype/i.test(t)) throw new Error('El sitio no entregó el texto de este artículo. Revisa tu conexión e inténtalo de nuevo.');
  return t;
};
const pedir = async (ruta) => {
  const r = await fetch(apiUrl(ruta), { credentials: 'omit' });
  if (!r.ok) throw new Error('No se pudieron leer las rutas de aprendizaje del sitio. Inténtalo de nuevo en un momento.');
  return r.json();
};

const guardado = new Map();
export function cargarCatalogo(tipo) {
  if (!guardado.has(tipo)) {
    const p = (async () => {
      if (tipo === 'articulo') return (await import('./articulos.js')).indiceDeArticulos(leerMd);
      if (tipo === 'monografia') return (await import('./vademecum.js')).indiceDelVademecum();
      return (await import('./fichas.js')).fichasDe(tipo, { pedir });
    })();
    guardado.set(tipo, p);
    p.catch(() => guardado.delete(tipo));
  }
  return guardado.get(tipo);
}

export const TIPOS_DEL_CATALOGO = ['articulo', 'monografia', 'comunidad', 'herramienta', 'guia', 'caso_clinico', 'contigo', 'institucion', 'escuela', 'marketing', 'landing', 'ruta'];
export async function paginasDelSitio() {
  const listas = await Promise.all(TIPOS_DEL_CATALOGO.map((t) => cargarCatalogo(t).catch(() => [])));
  return listas.flat().map((p) => ({ ruta: p.ruta, titulo: p.seoTitulo, descripcion: p.descripcion, indexar: p.indexar, tipo: p.tipo, nombre: p.nombre, esGrupo: p.esGrupo, origen: 'sitio' }));
}
