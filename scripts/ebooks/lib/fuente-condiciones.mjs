/**
 * Fuente «condiciones»: las guías para pacientes y cuidadores de Edvanta
 * Contigo (scripts/data/guias-condiciones/), verificadas en MedlinePlus y
 * en las fichas técnicas de cada medicamento. Sin dosis.
 */
import { GUIAS_CONDICIONES } from '../../data/guias-condiciones/index.mjs';
import { ARTICULOS_ALTO_COSTO } from '../../../src/data/articulosAltoCosto.js';
import { comunidadDeSlug } from '../../../src/data/comunidadesSalud.js';
import { REVISION_CLINICA } from '../../../src/data/revisionClinica.js';

const FICHA = Object.fromEntries(ARTICULOS_ALTO_COSTO.map((a) => [a.slug.replace(/-para-que-sirve$/, ''), a]));

export function cargarCondiciones() {
  return GUIAS_CONDICIONES.map((g) => {
    const articulo = `${g.slug}-sintomas-tratamiento-y-medicamentos`;
    const rev = REVISION_CLINICA[articulo];
    return {
      ...g,
      articulo: `/articulos/${articulo}`,
      revision: rev ? { nombre: rev.revisor, fecha: rev.reviewedAt } : null,
      medicamentosConNombre: (g.medicamentos || []).map(([grupo, slugs, nota]) => ({
        grupo,
        nota,
        items: slugs.map((s) => ({ nombre: FICHA[s].title.split(':')[0], ruta: `/articulos/${s}-para-que-sirve` })),
      })),
      comunidadesConNombre: (g.comunidades || []).map(([c, motivo]) => {
        const com = comunidadDeSlug(c);
        return { nombre: com.nombre, ruta: com.ruta, motivo };
      }),
    };
  });
}
