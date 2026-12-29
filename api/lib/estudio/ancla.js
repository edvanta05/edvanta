/** El ancla de un encabezado. Aparte de html.js para que el sitio la use sin cargar los bloques. */
export const anclaDe = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
