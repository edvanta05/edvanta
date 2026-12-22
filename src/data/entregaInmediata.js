/**
 * Productos digitales con archivo listo: se pagan en línea y la descarga
 * llega al correo al aprobarse el pago. Los que no están aquí se ofrecen
 * por WhatsApp, porque cobrarlos dejaría a la persona sin su archivo.
 *
 * Es copia de api/lib/descargas.js (ahí va la dirección del archivo). Una
 * prueba (api/tests/compra.test.js) revisa que las dos digan lo mismo.
 */
export const CON_ENTREGA_INMEDIATA = [];

const esCurso = (id) => /^certificado-\d+$/.test(String(id || ''));

/** ¿Se puede cobrar en línea? Los cursos, siempre: el pago abre el aula. */
export const seCobraEnLinea = (id) => esCurso(id) || CON_ENTREGA_INMEDIATA.includes(String(id));
