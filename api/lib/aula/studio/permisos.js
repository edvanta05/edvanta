/**
 * Permisos de Studio: mínimo privilegio.
 *
 * El rol del aula (aula_users.role) no cambia. Un administrador del aula es
 * superadministrador de Studio; a los demás se les dan roles editoriales en
 * aula_studio_permisos. El servidor comprueba el permiso en cada ruta; el
 * menú del navegador solo evita mostrar lo que no se puede usar.
 *
 * Ningún rol editorial ve personas, pagos ni avances: eso sigue siendo solo
 * del administrador del aula.
 */
import { one } from '../db.js';
import { forbidden, unauthorized } from '../http.js';

export const ROLES = {
  superadministrador: 'Superadministrador',
  administrador: 'Administrador',
  editor: 'Editor',
  docente: 'Docente',
  investigador: 'Investigador',
  revisor_cientifico: 'Revisor científico',
  revisor_regulatorio: 'Revisor regulatorio',
  disenador: 'Diseñador',
  especialista_seo: 'Especialista SEO',
  colaborador_institucional: 'Colaborador institucional',
};

export const PERMISOS = {
  'contenido.ver': 'Ver contenidos, versiones e historial',
  'contenido.comentar': 'Comentar en un contenido',
  'contenido.editar': 'Crear y editar borradores',
  'contenido.aprobar_cientifica': 'Aprobar la revisión científica',
  'contenido.aprobar_regulatoria': 'Aprobar la revisión regulatoria',
  'contenido.publicar': 'Publicar, programar y archivar',
  'contenido.comercial': 'Cambiar precios, descuentos y enlaces de venta',
  'cursos.estructura': 'Crear, mover y ordenar unidades y clases',
  'preguntas.editar': 'Editar el banco de preguntas',
  'referencias.editar': 'Agregar y corregir referencias',
  'referencias.verificar': 'Declarar verificada una referencia',
  'medios.editar': 'Subir y describir archivos',
  'plantillas.editar': 'Guardar plantillas y componentes',
  'seo.editar': 'Editar títulos, descripciones y redirecciones',
  'ia.usar': 'Pedir propuestas a los agentes de IA',
  'ia.masivo': 'Lanzar trabajos masivos con IA',
  'ia.ajustes': 'Cambiar el modelo y el presupuesto de IA',
  'permisos.administrar': 'Dar y quitar roles de Studio',
};

const TODOS = Object.keys(PERMISOS);
const base = ['contenido.ver', 'contenido.comentar'];
export const PERMISOS_DE_ROL = {
  superadministrador: TODOS,
  administrador: TODOS.filter((p) => p !== 'permisos.administrar'),
  editor: [...base, 'contenido.editar', 'cursos.estructura', 'preguntas.editar', 'referencias.editar', 'medios.editar', 'plantillas.editar', 'seo.editar', 'ia.usar'],
  docente: [...base, 'contenido.editar', 'preguntas.editar', 'referencias.editar', 'medios.editar', 'ia.usar'],
  investigador: [...base, 'contenido.editar', 'referencias.editar', 'referencias.verificar', 'ia.usar'],
  revisor_cientifico: [...base, 'contenido.aprobar_cientifica', 'referencias.editar', 'referencias.verificar'],
  revisor_regulatorio: [...base, 'contenido.aprobar_regulatoria', 'referencias.editar', 'referencias.verificar'],
  disenador: [...base, 'medios.editar', 'plantillas.editar'],
  especialista_seo: [...base, 'seo.editar', 'ia.usar'],
  colaborador_institucional: base,
};

export async function permisosDe(db, user) {
  if (!user) return null;
  if (user.role === 'admin') return { roles: ['superadministrador'], permisos: new Set(TODOS), cursos: null };
  const fila = await one(db, 'SELECT roles, cursos FROM aula_studio_permisos WHERE user_id = $1', [user.id]);
  if (!fila) return null;
  return {
    roles: fila.roles,
    permisos: new Set(fila.roles.flatMap((r) => PERMISOS_DE_ROL[r] || [])),
    cursos: fila.cursos ? fila.cursos.map(Number) : null,
  };
}

/** Deja req.studio = { roles, permisos, cursos } o rechaza. */
export async function exigirStudio(req, _res, next) {
  try {
    if (!req.aula?.user) throw unauthorized();
    const p = await permisosDe(req.aula.db, req.aula.user);
    if (!p) throw forbidden('Tu cuenta no tiene acceso a Edvanta Studio. Pídeselo a quien administra Edvanta.');
    req.studio = p;
    next();
  } catch (err) { next(err); }
}

export const puede = (studio, permiso) => Boolean(studio?.permisos.has(permiso));
export function exigir(studio, permiso) {
  if (!puede(studio, permiso)) throw forbidden(`Tu rol no permite: ${PERMISOS[permiso].toLowerCase()}.`);
}
export const conPermiso = (permiso) => (req, _res, next) => {
  try { exigir(req.studio, permiso); next(); } catch (err) { next(err); }
};
/** Con cursos asignados solo se ven y se tocan esas clases: ni otros cursos ni el resto del sitio. */
export function exigirCurso(studio, courseId) {
  if (studio.cursos && !studio.cursos.includes(Number(courseId))) throw forbidden('Tu rol en Studio solo cubre los cursos que tienes asignados.');
}
