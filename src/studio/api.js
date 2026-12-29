/** Cliente de Studio: la API del aula, bajo /studio. */
import { useAsync } from '../aula/hooks';
import * as aula from '../aula/api';

const p = (ruta) => `/studio${ruta}`;
export const get = (ruta, o) => aula.get(p(ruta), o);
export const post = (ruta, body, o) => aula.post(p(ruta), body, o);
export const put = (ruta, body, o) => aula.put(p(ruta), body, o);
export const del = (ruta, o) => aula.del(p(ruta), o);
export { ApiError, fileUrl, uploadFile, downloadFrom } from '../aula/api';

/** Lectura con estados de carga y error: `const { data, error, loading, reload } = useStudioGet('/tablero')`. */
export const useStudioGet = (ruta) => useAsync(({ signal }) => (ruta ? get(ruta, { signal }) : null), [ruta]);

/** «medio:<clave>» → dirección visible en el panel (los privados, por la sesión). */
export const urlDeMedioPublico = (src) => (/^medio:/.test(String(src || '')) ? `${aula.fileUrl('x').replace(/\/api\/aula\/files\/x$/, '')}/api/contenido/medio/${src.slice(6)}` : src || '');
