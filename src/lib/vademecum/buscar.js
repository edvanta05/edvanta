/** Búsqueda de medicamentos: sin tildes y con tolerancia a un error de escritura. */
export const simplificar = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

/** ¿`b` empieza como `a` con un error como máximo (letra cambiada, de más o de menos)? */
function casiEmpieza(a, b) {
  if (a.length < 5) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  return i === a.length
    || b.slice(i + 1).startsWith(a.slice(i + 1))
    || b.slice(i + 1).startsWith(a.slice(i))
    || b.slice(i).startsWith(a.slice(i + 1))
    || (a[i] === b[i + 1] && a[i + 1] === b[i] && b.slice(i + 2).startsWith(a.slice(i + 2)));
}

/** Medicamentos que coinciden por nombre, marca, ATC, clase o grupo, del mejor al peor. */
export function buscarMedicamento(monografias, consulta, nombreDeGrupo = () => '', limite = 8) {
  const q = simplificar(consulta);
  if (q.length < 2) return [];
  return monografias
    .map((m) => {
      const nombre = simplificar(m.nombre);
      const marcas = (m.marcas || []).map(simplificar);
      const puntos = nombre.startsWith(q) ? 6
        : marcas.some((x) => x.startsWith(q)) || simplificar(m.atc).startsWith(q) ? 5
          : nombre.includes(q) ? 4
            : [nombre, ...marcas].some((x) => casiEmpieza(q, x)) ? 3
              : simplificar(m.clase).includes(q) ? 2
                : simplificar(nombreDeGrupo(m)).includes(q) ? 1 : 0;
      return { m, puntos };
    })
    .filter((x) => x.puntos)
    .sort((a, b) => b.puntos - a.puntos || a.m.nombre.localeCompare(b.m.nombre, 'es'))
    .slice(0, limite)
    .map((x) => x.m);
}
