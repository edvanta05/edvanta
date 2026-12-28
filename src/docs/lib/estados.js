/**
 * Nombres, tonos y orden de los estados de producción de Edvanta Docs
 * (docs/docs-edvanta/CONTRATO.md, puntos 4.2 y 4.4). Los estados los
 * calcula el servidor; aquí solo se nombran.
 */

/**
 * La meta que Karla fijó para el estudio: 1.000 cursos publicados en el
 * Aula. Es un objetivo, no un dato: el avance (cuántos van) sale siempre
 * de la API.
 */
export const META_DE_CURSOS = 1000;

/** Estados de un curso, en el orden en que avanza la producción. */
export const ESTADOS_DE_CURSO = ['por_asignar', 'en_redaccion', 'en_revision', 'cambios', 'aprobado', 'publicado'];

export const ESTADO_DE_CURSO = {
  por_asignar: { label: 'Por asignar', tone: 'neutral', color: '#8593AB' },
  en_redaccion: { label: 'En redacción', tone: 'info', color: '#3F6FD8' },
  en_revision: { label: 'En revisión', tone: 'accent', color: '#8981CE' },
  cambios: { label: 'Con cambios pedidos', tone: 'warning', color: '#C77D0A' },
  aprobado: { label: 'Aprobado', tone: 'success', color: '#1F9AA3' },
  publicado: { label: 'Publicado', tone: 'success', color: '#082E86' },
};

/** Estados de una clase, en el orden en que avanza. */
export const ESTADOS_DE_CLASE = ['pendiente', 'borrador', 'en_revision', 'cambios', 'aprobada'];

export const ESTADO_DE_CLASE = {
  pendiente: { label: 'Sin empezar', tone: 'neutral', color: '#8593AB' },
  borrador: { label: 'Borrador', tone: 'info', color: '#3F6FD8' },
  en_revision: { label: 'En revisión', tone: 'accent', color: '#8981CE' },
  cambios: { label: 'Cambios pedidos', tone: 'warning', color: '#C77D0A' },
  aprobada: { label: 'Aprobada', tone: 'success', color: '#1F9AA3' },
};

/** Prioridad: 1 alta, 2 media, 3 baja (en el CSV: alta, media, baja). */
export const PRIORIDAD = {
  1: { label: 'Alta', tone: 'danger', clave: 'alta' },
  2: { label: 'Media', tone: 'warning', clave: 'media' },
  3: { label: 'Baja', tone: 'neutral', clave: 'baja' },
};

export const PRIORIDAD_OPCIONES = [1, 2, 3].map((value) => ({ value: String(value), label: PRIORIDAD[value].label }));

export const NIVEL = { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' };
export const NIVEL_OPCIONES = Object.entries(NIVEL).map(([value, label]) => ({ value, label }));

export const ESTADO_DE_PERSONA = {
  invited: { label: 'Invitación enviada', tone: 'warning' },
  active: { label: 'Activa', tone: 'success' },
  suspended: { label: 'Suspendida', tone: 'danger' },
};

export const ROL = { admin: 'Administración', redactor: 'Redacción' };

/** Órdenes de la lista de cursos (GET /cursos?orden=). */
export const ORDENES = [
  { value: 'actualizado', label: 'Última actividad' },
  { value: 'fecha_limite', label: 'Fecha límite más cercana' },
  { value: 'prioridad', label: 'Prioridad' },
  { value: 'avance', label: 'Avance' },
  { value: 'titulo', label: 'Título (A–Z)' },
];

/** Qué pasó, según el `tipo` de una actividad del tablero. */
const VERBOS = {
  guardado: 'guardó',
  creado: 'creó',
  enviada: 'envió a revisión',
  aprobada: 'aprobó',
  cambios: 'pidió cambios en',
  comentario: 'comentó',
  publicado: 'publicó',
  asignado: 'recibió',
  importado: 'importó',
};
export const verboDeActividad = (tipo) => VERBOS[tipo] || 'actualizó';

const hoyEnBogota = (ahora = Date.now()) => new Date(ahora - 5 * 3600000).toISOString().slice(0, 10);

/**
 * Días que faltan para una fecha límite AAAA-MM-DD (negativo si ya pasó),
 * contados en la hora de Colombia. `null` si no hay fecha.
 */
export function diasParaLaFecha(fecha, ahora = Date.now()) {
  if (!fecha || !/^\d{4}-\d{2}-\d{2}/.test(String(fecha))) return null;
  const hoy = Date.parse(`${hoyEnBogota(ahora)}T00:00:00Z`);
  const dia = Date.parse(`${String(fecha).slice(0, 10)}T00:00:00Z`);
  return Math.round((dia - hoy) / 86400000);
}

/** «Vence hoy», «Faltan 3 días», «Venció hace 2 días». */
export function textoDeFecha(fecha, ahora = Date.now()) {
  const dias = diasParaLaFecha(fecha, ahora);
  if (dias === null) return '';
  if (dias === 0) return 'Vence hoy';
  if (dias === 1) return 'Vence mañana';
  if (dias > 1) return `Faltan ${dias} días`;
  if (dias === -1) return 'Venció ayer';
  return `Venció hace ${-dias} días`;
}

/** «hace 5 min», «hace 3 h», «ayer», «hace 4 días» o la fecha. */
export function hace(instante, ahora = Date.now()) {
  if (!instante) return '';
  const t = new Date(instante).getTime();
  if (!Number.isFinite(t)) return '';
  const s = Math.max(0, Math.round((ahora - t) / 1000));
  if (s < 60) return 'hace un momento';
  const min = Math.round(s / 60);
  if (min < 60) return `hace ${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.round(h / 24);
  if (d === 1) return 'ayer';
  if (d < 7) return `hace ${d} días`;
  return new Date(t).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const numero = (n) => Number(n || 0).toLocaleString('es-CO');

/** Iniciales para un avatar a partir de «Ana Ruiz». */
export function iniciales(nombre = '') {
  const partes = String(nombre).trim().split(/\s+/).filter(Boolean);
  return ((partes[0]?.[0] || '') + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase() || '·';
}
