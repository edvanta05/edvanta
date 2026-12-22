/**
 * ============================================================
 *  descargas.js — Qué recibe quien compra un producto digital
 *
 *  Mientras la dirección sea PEGA_AQUI_EL_LINK no hay archivo que
 *  entregar: ese producto no se puede cobrar en línea y el sitio lo
 *  ofrece por WhatsApp. Para activar uno:
 *    1) Pega aquí la dirección https del archivo.
 *    2) Agrega su id en src/data/entregaInmediata.js.
 *  Una prueba (api/tests/compra.test.js) revisa que las dos listas digan
 *  lo mismo.
 * ============================================================
 */
const DOWNLOADS_PLACEHOLDER = 'PEGA_AQUI_EL_LINK';

const DOWNLOADS = {
  'atencion-farmaceutica':   { name: 'Pack Atención Farmacéutica Pro',                 url: DOWNLOADS_PLACEHOLDER },
  'calidad-farmaceutica':    { name: 'Pack Calidad Farmacéutica 360',                  url: DOWNLOADS_PLACEHOLDER },
  'calidad-auditoria':       { name: 'Pack Calidad, Auditoría y Mejora Continua Pro',  url: DOWNLOADS_PLACEHOLDER },
  'calidad-clinica':         { name: 'Pack Calidad Clínica y Seguridad del Paciente',  url: DOWNLOADS_PLACEHOLDER },
  'indicadores-dashboards':  { name: 'Pack Indicadores, Dashboards y Gestión Pro',     url: DOWNLOADS_PLACEHOLDER },
  'empleabilidad-farmasalud':{ name: 'Kit Empleabilidad FarmaSalud',                   url: DOWNLOADS_PLACEHOLDER },
  'linkedin-marca-personal':  { name: 'Guía: cómo generar ingresos con LinkedIn y tu marca personal', url: DOWNLOADS_PLACEHOLDER },
  'fst-coleccion-sana':        { name: 'Colección SANA TU TIROIDES desde 0',           url: DOWNLOADS_PLACEHOLDER },
  'fst-comer-hipotiroidismo':  { name: 'Aprende a Comer con Hipotiroidismo',           url: DOWNLOADS_PLACEHOLDER },
  'fst-dieta-antiinflamatoria':{ name: 'Dieta Antiinflamatoria y Sana tu Tiroides',    url: DOWNLOADS_PLACEHOLDER },
  'fst-comer-hipertiroidismo': { name: 'Aprende a Comer para el Hipertiroidismo',      url: DOWNLOADS_PLACEHOLDER },
  'fst-guia-ayunos':           { name: 'Guía completa de Ayunos',                      url: DOWNLOADS_PLACEHOLDER },
  'fst-yodoterapia':           { name: 'Guía práctica para la Yodoterapia I-131',      url: DOWNLOADS_PLACEHOLDER },
  'fst-diario-hipotiroidismo': { name: 'Diario de las Emociones para el Hipotiroidismo', url: DOWNLOADS_PLACEHOLDER },
  'fst-diario-hipertiroidismo':{ name: 'Diario de Manejo de Emociones en Hipertiroidismo', url: DOWNLOADS_PLACEHOLDER },
  'fst-producto-pendiente':    { name: 'Nuevo recurso para tu tiroides',               url: DOWNLOADS_PLACEHOLDER },
};

export function getDownload(id) {
  return DOWNLOADS[id] || null;
}

/** ¿Hay un archivo listo para enviar al aprobarse el pago? */
export function tieneEntrega(id) {
  return /^https:\/\//.test(DOWNLOADS[id]?.url || '');
}

/** Los productos que hoy se pueden cobrar en línea. */
export const productosConEntrega = () => Object.keys(DOWNLOADS).filter(tieneEntrega);

export const SIN_ENTREGA = (nombre) => `«${nombre}» todavía no se paga en línea. Escríbenos por WhatsApp y te ayudamos a recibirlo.`;
