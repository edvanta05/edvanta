/**
 * Cliente de la API de Edvanta Docs (/api/aula/docs).
 *
 * Usa el cliente del Aula (cookie httpOnly, cabecera X-Aula-Request,
 * errores como ApiError). Cada función corresponde a una ruta del contrato:
 * docs/docs-edvanta/CONTRATO.md, punto 4. Si una ruta cambia, se cambia
 * aquí y en el contrato a la vez.
 */
import { del, get, patch, post, put } from '../aula/api';

export { ApiError, fileUrl, uploadFile, cancelUpload } from '../aula/api';

const D = (p) => `/docs${p}`;

/** Arma «?a=1&b=2» sin claves vacías. */
export function consulta(params = {}) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue;
    q.set(k, String(v));
  }
  const s = q.toString();
  return s ? `?${s}` : '';
}

// ── 4.1 Sesión y tablero ────────────────────────────────────
export const yo = () => get(D('/yo'));
export const tablero = () => get(D('/tablero'));
export const entrar = ({ email, password }) => post('/auth/login', { email, password });
export const salir = () => post('/auth/logout', {});
export const recuperar = (email) => post('/auth/recover', { email });
export const revisarEnlace = (token) => post('/auth/link/inspect', { token });
export const canjearEnlace = ({ token, password }) => post('/auth/link/redeem', { token, password });
export const cambiarContrasena = ({ current, next }) => post('/auth/password', { current, next });

// ── 4.2 Cursos ──────────────────────────────────────────────
export const listarCursos = (params = {}) => get(D(`/cursos${consulta(params)}`));
export const crearCurso = (body) => post(D('/cursos'), body);
export const leerCurso = (id) => get(D(`/cursos/${id}`));
export const actualizarCurso = (id, body) => patch(D(`/cursos/${id}`), body);
export const asignarCurso = (id, { redactores = [], revisores = [] }) => put(D(`/cursos/${id}/asignaciones`), { redactores, revisores });
export const asignarEnLote = (body) => post(D('/asignaciones/lote'), body);
export const enviarCurso = (id, nota) => post(D(`/cursos/${id}/enviar`), { nota });
export const revisarPublicacion = (id) => get(D(`/cursos/${id}/publicar`));
export const publicarCurso = (id, { resumen, obligatoria = false }) => post(D(`/cursos/${id}/publicar`), { resumen, obligatoria });

// ── 4.3 Estructura ──────────────────────────────────────────
export const crearUnidad = (courseId, body) => post(D(`/cursos/${courseId}/unidades`), body);
export const actualizarUnidad = (id, body) => patch(D(`/unidades/${id}`), body);
export const borrarUnidad = (id) => del(D(`/unidades/${id}`));
export const ordenarUnidades = (courseId, ids) => put(D(`/cursos/${courseId}/unidades/orden`), { ids });
export const crearClase = (moduleId, body) => post(D(`/unidades/${moduleId}/clases`), body);
export const actualizarClase = (id, body) => patch(D(`/clases/${id}`), body);
export const borrarClase = (id) => del(D(`/clases/${id}`));
export const ordenarClases = (moduleId, ids) => put(D(`/unidades/${moduleId}/clases/orden`), { ids });
export const moverClase = (id, { moduleId, position }) => post(D(`/clases/${id}/mover`), { moduleId, position });
export const duplicarClase = (id) => post(D(`/clases/${id}/duplicar`), {});

// ── 4.4 Una clase en el editor ──────────────────────────────
export const leerClase = (id, opts) => get(D(`/clases/${id}`), opts);
/** { revision, documento, bloques, title?, subtitle?, guardarVersion?, etiqueta?, forzar? } */
export const guardarContenido = (id, body, opts) => put(D(`/clases/${id}/contenido`), body, opts);
export const latido = (id, { editando = false } = {}) => post(D(`/clases/${id}/presencia`), { editando });
export const dejarClase = (id) => del(D(`/clases/${id}/presencia`), { keepalive: true });
export const historial = (id) => get(D(`/clases/${id}/historial`));
export const leerVersion = (historialId) => get(D(`/historial/${historialId}`));
export const cambiarEstado = (id, { estado, nota }) => post(D(`/clases/${id}/estado`), { estado, nota });
export const comentarios = (id) => get(D(`/clases/${id}/comentarios`));
export const comentar = (id, body) => post(D(`/clases/${id}/comentarios`), body);
export const actualizarComentario = (id, body) => patch(D(`/comentarios/${id}`), body);
export const borrarComentario = (id) => del(D(`/comentarios/${id}`));

// ── 4.5 Revisión ────────────────────────────────────────────
export const colaDeRevision = (params = {}) => get(D(`/revision${consulta(params)}`));

// ── 4.6 Equipo ──────────────────────────────────────────────
export const listarEquipo = (params = {}) => get(D(`/equipo${consulta(params)}`));
export const crearPersona = (body) => post(D('/equipo'), body);
export const importarEquipo = ({ filas, simular }) => post(D('/equipo/importar'), { filas, simular });
export const invitarPersona = (id) => post(D(`/equipo/${id}/invitar`), {});
export const actualizarPersona = (id, body) => patch(D(`/equipo/${id}`), body);

// ── 4.7 Importación masiva ──────────────────────────────────
export const revisarImportacion = (filas) => post(D('/importar/revisar'), { filas });
export const importarCursos = (body) => post(D('/importar'), body);
export const listarLotes = () => get(D('/lotes'));

// ── 4.8 Plantillas ──────────────────────────────────────────
export const listarPlantillas = () => get(D('/plantillas'));
export const crearPlantilla = (body) => post(D('/plantillas'), body);
export const actualizarPlantilla = (id, body) => patch(D(`/plantillas/${id}`), body);
export const borrarPlantilla = (id) => del(D(`/plantillas/${id}`));

// ── 4.9 Búsqueda ────────────────────────────────────────────
export const buscar = (q) => get(D(`/buscar${consulta({ q })}`));
