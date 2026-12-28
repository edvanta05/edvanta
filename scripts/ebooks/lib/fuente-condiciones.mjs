/**
 * Fuente «condiciones»: las guías para pacientes y cuidadores de Edvanta
 * Contigo (scripts/data/guias-condiciones/), verificadas en MedlinePlus y
 * en las fichas técnicas de cada medicamento. Sin dosis.
 */
import { GUIAS_CONDICIONES } from '../../data/guias-condiciones/index.mjs';
import { ARTICULOS_ALTO_COSTO } from '../../../src/data/articulosAltoCosto.js';
import { articulosSalud } from '../../../src/data/articulosSalud.js';
import { comunidadDeSlug } from '../../../src/data/comunidadesSalud.js';
import { REVISION_CLINICA } from '../../../src/data/revisionClinica.js';

const FICHA = Object.fromEntries([
  ...ARTICULOS_ALTO_COSTO,
  ...articulosSalud.filter((a) => a.slug.endsWith('-para-que-sirve')),
].map((a) => [a.slug.replace(/-para-que-sirve$/, ''), a]));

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
        // Las fichas que hay son de medicamentos de alto costo. Una guía
        // de diabetes o de asma nombra genéricos sin ficha: se nombran
        // igual, sin enlace a una página que no existe.
        items: slugs.map((s) => (FICHA[s]
          ? { nombre: FICHA[s].title.split(':')[0], ruta: `/articulos/${s}-para-que-sirve` }
          : { nombre: s.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()), ruta: null })),
      })),
      comunidadesConNombre: (g.comunidades || []).map(([c, motivo]) => {
        const com = comunidadDeSlug(c);
        return { nombre: com.nombre, ruta: com.ruta, motivo };
      }),
    };
  });
}
