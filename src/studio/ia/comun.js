/** Textos y formatos de los agentes. */
export const usd = (n) => { const v = Number(n) || 0; return `${v.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: v > 0 && v < 0.1 ? 4 : 2 })} USD`; };
export const miles = (n) => (Number(n) || 0).toLocaleString('es-CO');
export const FORMATO = { documento: 'artículos y páginas', clase: 'clases', monografia: 'monografías', ficha: 'fichas del sitio' };
export const ESTADO_TRABAJO = { en_cola: 'En cola', en_proceso: 'Trabajando', completado: 'Terminado', cancelado: 'Cancelado', detenido_presupuesto: 'Detenido por presupuesto', error: 'Con errores' };
export const ESTADO_ITEM = { pendiente: 'En cola', en_proceso: 'Trabajando', propuesto: 'Por revisar', sin_cambios: 'Sin cambios', aplicado: 'Aplicado', rechazado: 'Rechazado', error: 'Error', cancelado: 'Cancelado' };
export const enMarcha = (t) => ['en_cola', 'en_proceso'].includes(t?.estado);
