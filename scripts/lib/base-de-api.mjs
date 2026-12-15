/**
 * Dirección base de la API para los scripts de compilación (postbuild).
 *
 * El frontend se sirve desde edvanta.co (Amplify) y la API vive en otro
 * origen (api.edvanta.co), así que las lecturas de /api/* al compilar ya no
 * van a SITIO. Se usa VITE_API_URL, la misma variable que lee el frontend;
 * sin ella, se mantiene el comportamiento anterior (https://edvanta.co).
 * Las URL canónicas y públicas de las páginas siguen usando SITIO.
 */
export function baseDeApi(env = process.env) {
  const valor = String(env.VITE_API_URL || '').trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(valor) ? valor : 'https://edvanta.co';
}
