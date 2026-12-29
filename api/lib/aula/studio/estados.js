/** El flujo editorial: qué paso sigue a cuál y qué permiso exige. */
export const ESTADOS = {
  borrador: 'Borrador',
  en_investigacion: 'En investigación',
  pendiente_revision: 'Pendiente de revisión',
  en_revision_cientifica: 'En revisión científica',
  en_revision_regulatoria: 'En revisión regulatoria',
  aprobado: 'Aprobado',
  programado: 'Programado',
  publicado: 'Publicado',
  archivado: 'Archivado',
  requiere_actualizacion: 'Requiere actualización',
};

const E = ['contenido.editar'];
const C = ['contenido.aprobar_cientifica'];
const R = ['contenido.aprobar_regulatoria'];
const P = ['contenido.publicar'];
const REVISA = [...E, ...C, ...R];

/** desde → { hacia: permisos (basta uno) } */
export const TRANSICIONES = {
  borrador: { en_investigacion: E, pendiente_revision: E, aprobado: C, archivado: P },
  en_investigacion: { borrador: E, pendiente_revision: E, archivado: P },
  pendiente_revision: { borrador: REVISA, en_revision_cientifica: REVISA, en_revision_regulatoria: REVISA, aprobado: C },
  en_revision_cientifica: { borrador: REVISA, en_revision_regulatoria: C, aprobado: C },
  // Lo que se envió a revisión regulatoria solo lo aprueba quien la hace.
  en_revision_regulatoria: { borrador: REVISA, en_revision_cientifica: R, aprobado: R },
  aprobado: { borrador: REVISA, archivado: P },
  programado: { aprobado: P, borrador: P },
  publicado: { requiere_actualizacion: REVISA, borrador: E, archivado: P },
  requiere_actualizacion: { borrador: E, en_investigacion: E, pendiente_revision: E, archivado: P },
  archivado: { borrador: P },
};
// «publicado» y «programado» no se eligen a mano: son el resultado de
// publicar o programar, que comprueban la aprobación.

export const DEVUELVE = (de, a) => a === 'borrador' && ['pendiente_revision', 'en_revision_cientifica', 'en_revision_regulatoria', 'aprobado'].includes(de);
export const siguientes = (estado, permisos) => Object.entries(TRANSICIONES[estado] || {}).filter(([, p]) => p.some((x) => permisos.has(x))).map(([a]) => a);
/** Si alguien edita en estos estados, el contenido vuelve a borrador. */
export const VUELVE_A_BORRADOR = new Set(['aprobado', 'programado', 'publicado', 'requiere_actualizacion']);
