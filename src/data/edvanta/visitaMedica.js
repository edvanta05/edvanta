/**
 * Textos de /instituciones/visitadores-medicos: el aula empresarial para la
 * fuerza de visita médica. Los comparten la página de React y la versión
 * estática que leen los buscadores (scripts/seo-rutas-fijas.mjs), para que
 * digan exactamente lo mismo.
 */

export const VISITA_MEDICA = {
  h1: 'Capacitación para visitadores médicos',
  lead: 'Un aula privada para tu laboratorio: un curso por producto, el material de visita clasificado por canal y el avance de cada persona a la vista.',
  incluye: [
    { ancla: '#formacion', icono: 'GraduationCap', titulo: 'Un curso por producto', desc: 'Cuatro unidades de tres clases: la enfermedad, la molécula, la evidencia y lo que se puede decir en la visita.', cta: 'Ver cómo es el curso' },
    { ancla: '#material', icono: 'FolderOpen', titulo: 'Material de campo a la mano', desc: 'Láminas, fichas y formatos del laboratorio en el celular del visitador, con su código de pieza y su versión vigente.', cta: 'Ver el material' },
    { ancla: '#canales', icono: 'ShieldCheck', titulo: 'Clasificación de canal', desc: 'Cada pieza dice si se puede imprimir, mostrar en consulta o enviar por correo. Lo que la norma no permite aparece tachado.', cta: 'Ver la clasificación' },
    { ancla: '#material', icono: 'ClipboardList', titulo: 'Pedidos de material', desc: 'El visitador pide desde el aula lo que necesita para su ruta: producto, público, formato, cantidad y fecha.', cta: 'Ver cómo se pide' },
    { ancla: '#seguimiento', icono: 'BarChart3', titulo: 'Seguimiento del equipo', desc: 'Avance por persona y por curso, quién va atrasado y qué certificados se emitieron, descargable para la dirección médica.', cta: 'Ver el seguimiento' },
    { ancla: '#seguimiento', icono: 'BadgeCheck', titulo: 'Certificado verificable', desc: 'Cada persona recibe su certificado al completar el curso de su producto, con código de verificación.', cta: 'Ver los certificados' },
  ],
  formacion: [
    'Unidad 1. La enfermedad y el paciente que la vive, con cifras de Colombia cuando existen.',
    'Unidad 2. La molécula: farmacología, posología y manejo del dispositivo.',
    'Unidad 3. La evidencia y la seguridad, con lo que el estudio sí demuestra y lo que no.',
    'Unidad 4. Lo que se puede decir en la visita, las preguntas frecuentes del médico y el plan de visita.',
  ],
  material: [
    'Las piezas del titular quedan en el aula, con su código y su versión vigente.',
    'Cada una se abre en el celular durante la visita o se descarga para imprimir.',
    'Cuando cambia la ficha técnica, se publica la versión nueva y la anterior se retira.',
    'El visitador pide piezas a la medida desde el aula y el pedido queda registrado.',
  ],
  canales: [
    'Mostrar en consulta: la pieza se enseña en la tableta mientras se conversa con el profesional.',
    'Imprimir y dejar: se entrega impresa al profesional facultado para prescribir.',
    'Enviar por correo: solo a profesionales, cuando el titular lo autoriza por escrito.',
    'Mensajería y redes: apagadas por defecto; se abren solo con autorización escrita del titular.',
  ],
  seguimiento: [
    'Avance por persona, por curso y por grupo, con la fecha límite de cada asignación.',
    'Alerta de quién va atrasado antes de que se venza el plazo.',
    'Certificados emitidos y pendientes, con su código de verificación.',
    'Descarga en Excel del equipo completo para la dirección médica o comercial.',
  ],
  paraQuien: [
    'Laboratorios que lanzan un producto y necesitan preparar a su fuerza de visita.',
    'Distribuidoras y operadores con equipo comercial en campo.',
    'Áreas médicas que quieren que el discurso de visita se apoye en la ficha técnica.',
    'Equipos con varios productos que necesitan el material ordenado por versión.',
  ],
  noHacemos: [
    'No escribimos ni aprobamos claims: eso es del titular y su área regulatoria.',
    'No publicamos material de marca en páginas abiertas ni en redes.',
    'No entregamos material de un producto sin registro sanitario.',
    'No comparamos productos más allá de lo que diga su información para prescribir.',
  ],
  pasos: [
    { titulo: 'Conversamos el alcance', texto: 'Qué productos, cuántas personas y para cuándo. Revisamos la información para prescribir de cada producto.', sale: 'Propuesta escrita' },
    { titulo: 'Escribimos el curso', texto: 'Cada clase se escribe con fuentes de los últimos cinco años y pasa a revisión del titular antes de publicarse.', sale: 'Curso en borrador' },
    { titulo: 'Montamos el aula', texto: 'Creamos la empresa, sus grupos y su material de campo con la clasificación de canal de cada pieza.', sale: 'Aula privada lista' },
    { titulo: 'Acompañamos la operación', texto: 'Seguimiento del avance, atención de los pedidos de material y actualización de las piezas cuando cambia la ficha.', sale: 'Informe por periodo' },
  ],
  preguntas: [
    { q: '¿Los cursos y el material son privados?', a: 'Sí. Un curso de empresa solo lo ven las personas que el laboratorio inscribe: no aparece en el catálogo de Edvanta ni en buscadores, y el material de campo tampoco. Cada aula está separada de las demás.' },
    { q: '¿Se puede usar la marca del producto?', a: 'Dentro del aula de la empresa, sí, con el material aprobado del titular. En las páginas abiertas de Edvanta enseñamos la molécula y no la marca: la publicidad de un medicamento de venta con fórmula solo va por canales restringidos a profesionales facultados para prescribir.' },
    { q: '¿Qué pasa si el producto todavía no tiene registro sanitario?', a: 'El curso se escribe y queda en borrador, y el material se marca como no circulable. Sin registro, nada sale del equipo del titular. Es lo primero que revisamos antes de empezar.' },
    { q: '¿Quién escribe las clases y quién las aprueba?', a: 'Las escribe Edvanta con la ficha técnica del producto y literatura revisada de los últimos cinco años. Las aprueba el titular antes de publicar: las decisiones clínicas y de claims son suyas.' },
    { q: '¿La fuerza de visita puede entrar desde el celular?', a: 'Sí. El aula, las clases y los materiales de campo se ven en el celular, que es donde el visitador los necesita durante su ruta.' },
    { q: '¿Cuánto cuesta y cuánto demora?', a: 'Depende de cuántos productos y cuántas personas. Enviamos una propuesta escrita con alcance, tiempos y valor; no hay compromiso hasta que la empresa la revise.' },
  ],
};
