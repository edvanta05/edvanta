/**
 * Importa un curso privado de empresa desde un paquete (.json) armado con
 * `.claude/skills/edvanta-activos-visuales/herramienta/empaquetar-curso.mjs`.
 *
 * Usa las mismas rutas del editor, así que valida y audita igual. Se puede
 * repetir: módulos, clases, documentos y recursos se reconocen por su título
 * y se actualizan en vez de duplicarse. Nunca publica el curso.
 */
export const FORMATO = 'edvanta-curso/1';

const igual = (a, b) => (a || '').trim().toLowerCase() === (b || '').trim().toLowerCase();
const lista = (v) => (Array.isArray(v) ? v : []);

const bloquesDe = (p) => lista(p.modulos).flatMap((m) => lista(m.clases).flatMap((c) => lista(c.bloques)));

/** Lee el texto del paquete; lanza un Error con un mensaje para la persona. */
export function leerPaquete(texto) {
  let p;
  try { p = JSON.parse(texto); } catch { throw new Error('Ese archivo no es un paquete de curso.'); }
  if (p?.formato !== FORMATO || !p.curso?.title) throw new Error('Ese archivo no es un paquete de curso.');
  for (const { archivo } of [...bloquesDe(p), ...lista(p.recursos), { archivo: p.portada }]) {
    if (archivo && !p.archivos?.[archivo]) throw new Error(`Al paquete le falta el archivo «${archivo}». Vuelve a generarlo.`);
  }
  return p;
}

export function resumenDe(p) {
  return {
    modulos: lista(p.modulos).length,
    clases: lista(p.modulos).reduce((n, m) => n + lista(m.clases).length, 0),
    recursos: lista(p.recursos).length,
  };
}

const aArchivo = (p, nombre) => new File([Uint8Array.from(atob(p.archivos[nombre]), (c) => c.charCodeAt(0))], nombre);

/**
 * @param api      { get, post, patch } del aula
 * @param subir    (File, purpose) => Promise<{ id }>
 * @param courseId curso de empresa existente, o null para crear uno
 */
export async function importarCurso({ api, subir, paquete, companyId, courseId = null, onAvance = () => {} }) {
  // Primero los archivos: si algo falla a mitad, el curso no queda a medias.
  const conArchivo = [
    ...bloquesDe(paquete).filter((b) => b.archivo).map((b) => [b, 'contenido']),
    ...lista(paquete.recursos).map((r) => [r, 'recurso']),
  ];
  const ids = new Map();
  for (const [i, [item, purpose]] of conArchivo.entries()) {
    onAvance(`Subiendo ${i + 1} de ${conArchivo.length}: ${item.archivo}`);
    ids.set(item, (await subir(aArchivo(paquete, item.archivo), purpose)).id);
  }

  // La portada solo se pone al crear: en un curso existente manda la que tenga.
  const coverFileId = paquete.portada && !courseId ? (await subir(aArchivo(paquete, paquete.portada), 'portada')).id : null;

  onAvance('Armando el curso');
  const id = courseId
    || (await api.post('/admin/courses', { ...paquete.curso, coverFileId, kind: 'empresa', companyId })).id;
  const curso = await api.get(`/admin/courses/${id}`);
  if (curso.kind !== 'empresa' || curso.companyId !== companyId) {
    throw new Error('Este contenido es privado: solo puede ir en un curso de la empresa elegida.');
  }

  for (const m of lista(paquete.modulos)) {
    const modulo = curso.outline.find((x) => igual(x.title, m.title))
      || await api.post(`/admin/courses/${id}/modules`, { title: m.title, description: m.description });
    for (const c of lista(m.clases)) {
      const existente = lista(modulo.lessons).find((x) => igual(x.title, c.title));
      const claseId = existente?.id
        || (await api.post(`/admin/modules/${modulo.id}/lessons`, { title: c.title, subtitle: c.subtitle, durationMinutes: c.durationMinutes })).id;
      const actuales = existente ? (await api.get(`/admin/lessons/${claseId}`)).blocks : [];
      for (const b of lista(c.bloques)) {
        // En una clase que ya existía no se tocan los textos: pudieron editarse a mano.
        if (existente && !b.archivo) continue;
        const data = b.archivo ? { ...b.data, fileId: ids.get(b) } : b.data;
        const previo = actuales.find((x) => x.type === b.type && igual(x.data.title, b.data.title));
        if (previo) await api.patch(`/admin/blocks/${previo.id}`, { data });
        else await api.post(`/admin/lessons/${claseId}/blocks`, { type: b.type, data, allowDownload: Boolean(b.allowDownload) });
      }
    }
  }

  if (lista(paquete.recursos).length) {
    if (!curso.resourcesEnabled) await api.patch(`/admin/courses/${id}`, { resourcesEnabled: true });
    const { categories, resources } = await api.get(`/admin/courses/${id}/resources`);
    for (const r of paquete.recursos) {
      const previo = resources.find((x) => igual(x.title, r.title));
      if (previo) {
        await api.post(`/admin/resources/${previo.id}/versions`, { fileId: ids.get(r), notes: r.notes || 'Actualizado desde el paquete del curso.' });
        continue;
      }
      let categoria = r.categoria ? categories.find((x) => igual(x.name, r.categoria)) : null;
      if (r.categoria && !categoria) {
        categoria = await api.post(`/admin/courses/${id}/resource-categories`, { name: r.categoria });
        categories.push(categoria);
      }
      const nuevo = await api.post(`/admin/courses/${id}/resources`, {
        title: r.title, description: r.description, categoryId: categoria?.id ?? null, allowDownload: Boolean(r.allowDownload), fileId: ids.get(r),
      });
      // Si el curso ya está publicado, un recurso publicado se vería de inmediato:
      // en ese caso queda en borrador para que alguien lo revise.
      if (!curso.version) await api.post(`/admin/resources/${nuevo.id}/status`, { status: 'publicado' });
    }
  }
  return { courseId: id, creado: !courseId };
}
