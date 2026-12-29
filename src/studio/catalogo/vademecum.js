/** Las monografías y grupos del vademécum (src/data/vademecum) para Edvanta Studio. */
import { leerMonografia } from '../../../api/lib/estudio/monografia.js';

/** JSON con las claves ordenadas: para comparar sin que importe su orden ni un «sin enlace» escrito como null. */
const estable = (v) => JSON.stringify(v, (k, x) => (x === null ? undefined : x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((y) => [y, x[y]])) : x));

export function convertirMonografia(p, categoria = p.tipo === 'grupo' ? 'Grupos terapéuticos' : p.clase || null) {
  const datos = leerMonografia(p);
  if (estable(JSON.parse(JSON.stringify(p))) !== estable(datos)) {
    throw Object.assign(new Error(`«${p.nombre}» tiene campos que Studio no conserva completos. No se trajo nada; la monografía sigue igual en el sitio.`), { code: 'con_perdida' });
  }
  return { tipo: 'monografia', slug: p.slug, titulo: p.titulo, categoria, etiquetas: [], audiencia: 'profesional', seo: { titulo: p.seo.titulo, descripcion: p.seo.descripcion, indexar: true }, datos };
}

export async function indiceDelVademecum() {
  const [{ PAGINAS_VADEMECUM, grupoDe }, { tituloDeVademecum, robotsDePaginaDelVademecum }] = await Promise.all([import('../../data/vademecum/index.js'), import('../../lib/vademecum/indexable.js')]);
  return PAGINAS_VADEMECUM.map((p) => ({
    slug: p.slug, ruta: `/vademecum/${p.slug}`, titulo: p.titulo, nombre: p.nombre, categoria: p.tipo === 'grupo' ? 'Grupos terapéuticos' : grupoDe(p)?.nombre || 'Sin grupo',
    seoTitulo: tituloDeVademecum(p), descripcion: p.seo.descripcion, indexar: robotsDePaginaDelVademecum(p).startsWith('index'), actualizado: p.actualizado, esGrupo: p.tipo === 'grupo',
    tipo: 'monografia', formato: 'monografia', cargar: async () => convertirMonografia(p, p.tipo === 'grupo' ? undefined : grupoDe(p)?.nombre),
  }));
}
