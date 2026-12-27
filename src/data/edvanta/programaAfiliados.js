/**
 * Programa de afiliados de Edvanta: textos de /programa-de-afiliados, del
 * panel (/aula/afiliados) y del HTML para buscadores.
 *
 * Los números deben ser los de api/lib/afiliados.js (los compara
 * api/tests/afiliados-condiciones.test.js). Si cambian las condiciones,
 * cambia también la versión en los dos archivos.
 */
export const VERSION_CONDICIONES = '2026-12-27';
export const PORCENTAJE = 20;
export const DIAS_ATRIBUCION = 30;
export const DIAS_VALIDACION = 15;

export const RUTA_PROGRAMA = '/programa-de-afiliados';
export const RUTA_PANEL = '/aula/afiliados';

export const PROGRAMA_AFILIADOS = {
  seoTitle: `Programa de afiliados: gana el ${PORCENTAJE} % | Edvanta`,
  seoDescription: `Recomienda los cursos, ebooks y guías de Edvanta con tu enlace y gana el ${PORCENTAJE} % de cada venta. Mira tus clics, tus ventas y tus comisiones en un panel.`,
  titulo: 'Programa de afiliados',
  lead: `Recomienda los cursos, ebooks y guías de Edvanta con tu propio enlace. Ganas el ${PORCENTAJE} % de cada compra que llegue por él y ves en tu panel cuántas personas le dieron clic.`,
  pasos: [
    { t: 'Inscríbete', d: 'Entra con tu cuenta de Edvanta y acepta las condiciones. No tiene costo.' },
    { t: 'Crea tus enlaces', d: 'Elige un curso, un ebook o una guía, o pega la dirección de cualquier página de Edvanta. Puedes tener un enlace distinto para cada red.' },
    { t: 'Compártelos', d: 'Cópialos, envíalos por WhatsApp, publícalos con el texto que preparamos para cada red o descarga una imagen con tu código QR.' },
    { t: 'Sigue tus resultados', d: 'Tu panel muestra clics, visitantes, inscripciones, ventas y comisiones de cada enlace.' },
  ],
  condiciones: [
    { t: 'Cuánto ganas', d: `El ${PORCENTAJE} % de lo que paga la persona, con los descuentos ya aplicados. Si paga en dólares, la comisión queda en dólares.` },
    { t: 'Qué ventas cuentan', d: 'Los cursos propios con certificado y los ebooks que se pagan en edvanta.co, aunque la persona compre un producto distinto al del enlace. Las guías de Edvanta se pagan en Hotmart: cuentan desde que tu panel muestre su comisión, si la persona entra a pagar desde edvanta.co. No cuentan los cursos externos que recomendamos ni los servicios para instituciones.' },
    { t: 'Cuánto dura tu enlace', d: `La compra cuenta si ocurre en los ${DIAS_ATRIBUCION} días siguientes al último clic, en el mismo navegador. Si la persona abrió enlaces de varios afiliados, cuenta el último.` },
    { t: 'Cuándo está disponible', d: `${DIAS_VALIDACION} días después de que se confirma el pago. Si la compra se devuelve, la comisión se anula; si ya te la habíamos pagado, se descuenta de la siguiente.` },
    { t: 'Cómo te pagamos', d: 'Por Nequi, Daviplata, cuenta bancaria o PayPal, a la cuenta que registres en tu panel. Edvanta hace el pago manualmente y te deja el comprobante. Puede pedirte los documentos que exija la ley y aplicar las retenciones que correspondan.' },
    { t: 'Compras propias', d: 'Comprar por tu propio enlace no genera comisión.' },
    { t: 'Cómo recomendar', d: 'Di siempre que es un enlace de afiliado. No envíes mensajes masivos a quien no los pidió, no te presentes como Edvanta y no prometas empleo, homologaciones ni resultados de salud.' },
    { t: 'Suspensión', d: 'Podemos suspender a quien incumpla estas condiciones o genere clics o compras falsas, y anular las comisiones de esas compras. Si cambiamos las condiciones, lo publicaremos aquí; las ventas ya hechas conservan las que tenían.' },
  ],
  datos: 'Para pagarte tratamos tu nombre, tu documento y tu cuenta. De quien abre tu enlace no guardamos nombre, correo ni dirección IP: solo un identificador al azar, el sitio de origen, el tipo de dispositivo y el país. Tú ves cuántos clics, inscripciones y compras hubo, nunca de quién.',
};
