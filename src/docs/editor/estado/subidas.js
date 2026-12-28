/**
 * Subidas de archivos del editor.
 *
 * Cada archivo que se pega, se arrastra, se elige o llega de un .docx se
 * sube por partes con `uploadFile(file, { purpose: 'contenido' })` (se
 * reanuda si se cae la red). El nodo del documento guarda solo el
 * identificador de la tarea; el avance vive aquí, fuera del documento,
 * para no llenar el historial de deshacer.
 */
import { useSyncExternalStore } from 'react';
import { cancelUpload, uploadFile } from '../../api';
import { BLOCK_ACCEPT } from '../../../aula/blocks/meta';

const tareas = new Map();
const oyentes = new Set();
let secuencia = 0;

function avisar() { oyentes.forEach((fn) => fn()); }

function actualizar(id, cambios) {
  const t = tareas.get(id);
  if (!t) return;
  tareas.set(id, { ...t, ...cambios });
  avisar();
}

export const extensionDe = (nombre) => (/\.([a-z0-9]+)$/i.exec(String(nombre || ''))?.[1] || '').toLowerCase();

const IMAGEN = BLOCK_ACCEPT.imagen;
const VIDEO = BLOCK_ACCEPT.video;
const AUDIO = BLOCK_ACCEPT.audio;

/** Qué es un archivo, por su extensión (o su tipo MIME si no tiene). */
export function claseDeArchivo(file) {
  const ext = extensionDe(file?.name);
  const mime = String(file?.type || '');
  if (IMAGEN.includes(ext) || (!ext && mime.startsWith('image/'))) return 'imagen';
  if (VIDEO.includes(ext) || (!ext && mime.startsWith('video/'))) return 'video';
  if (AUDIO.includes(ext) || (!ext && mime.startsWith('audio/'))) return 'audio';
  if (ext === 'pdf') return 'pdf';
  if (ext === 'docx') return 'docx';
  return 'otro';
}

/** Un archivo sin nombre útil (captura pegada) recibe uno con su formato. */
export function conNombre(file) {
  if (extensionDe(file.name)) return file;
  const ext = (/^image\/(png|jpe?g|webp|gif)$/.exec(file.type)?.[1] || 'png').replace('jpeg', 'jpg');
  const hoy = new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-');
  try {
    return new File([file], `imagen-${hoy}.${ext}`, { type: file.type || `image/${ext}` });
  } catch {
    return file;
  }
}

async function correr(id) {
  const t = tareas.get(id);
  if (!t) return null;
  const controller = new AbortController();
  actualizar(id, { estado: 'subiendo', progreso: 0, error: null, controller });
  try {
    const archivo = await uploadFile(t.file, {
      purpose: 'contenido',
      context: t.accept ? { accept: t.accept } : {},
      signal: controller.signal,
      onStart: (u) => actualizar(id, { uploadId: u.id }),
      onProgress: (p) => actualizar(id, { progreso: p, estado: p >= 1 ? 'verificando' : 'subiendo' }),
    });
    const listo = {
      id: archivo.id,
      name: archivo.name ?? t.file.name,
      size: archivo.size ?? t.file.size,
      extension: archivo.extension ?? extensionDe(t.file.name),
      mime: archivo.mime ?? t.file.type,
    };
    actualizar(id, { estado: 'lista', progreso: 1, archivo: listo, controller: null });
    return listo;
  } catch (err) {
    if (err?.name === 'AbortError') {
      const actual = tareas.get(id);
      if (actual?.uploadId) cancelUpload(actual.uploadId);
      actualizar(id, { estado: 'cancelada', controller: null });
    } else {
      actualizar(id, { estado: 'error', error: err?.message || 'No se pudo subir el archivo.', controller: null });
    }
    throw err;
  }
}

/**
 * Empieza a subir un archivo. Devuelve { id, promesa }: la promesa se
 * cumple con { id, name, size, extension, mime } del archivo del Aula.
 */
export function iniciarSubida(file, { accept } = {}) {
  secuencia += 1;
  const id = `s${secuencia}-${Date.now().toString(36)}`;
  const f = conNombre(file);
  tareas.set(id, { id, file: f, nombre: f.name, tamano: f.size, accept, estado: 'subiendo', progreso: 0, error: null, archivo: null });
  avisar();
  const promesa = correr(id);
  promesa.catch(() => {});
  tareas.set(id, { ...tareas.get(id), promesa });
  return { id, promesa };
}

/** Vuelve a intentar una subida fallida; devuelve la nueva promesa. */
export function reintentarSubida(id) {
  if (!tareas.has(id)) return null;
  const promesa = correr(id);
  promesa.catch(() => {});
  actualizar(id, { promesa });
  return promesa;
}

export function cancelarSubida(id) {
  tareas.get(id)?.controller?.abort();
}

export const leerSubida = (id) => (id ? tareas.get(id) || null : null);

/** Subidas que siguen en curso (para avisar antes de salir). */
export function subidasEnCurso() {
  return [...tareas.values()].filter((t) => t.estado === 'subiendo' || t.estado === 'verificando').length;
}

function suscribir(fn) {
  oyentes.add(fn);
  return () => oyentes.delete(fn);
}

/** Estado de una subida, para la vista de un nodo. */
export function useSubida(id) {
  return useSyncExternalStore(suscribir, () => leerSubida(id), () => null);
}

/** Cuántas subidas hay en curso. */
export function useSubidasEnCurso() {
  return useSyncExternalStore(suscribir, subidasEnCurso, () => 0);
}
