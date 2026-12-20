/**
 * ============================================================
 *  inicio.js — Textos de la página principal (edvanta.co/)
 *
 *  Diseño aprobado por la dueña el 20-dic-2026 (Edvanta_Landing.html):
 *  héroe «Impulsa tu carrera farmacéutica», beneficios, cursos
 *  destacados, escuelas, preguntas frecuentes y «Cómo funciona».
 *
 *  Todo lo que se afirma aquí es verificable: la primera unidad es
 *  gratis en los cursos propios, el certificado lleva código QR
 *  (api/lib/aula/certificados.js) y las rutas existen. Sin cifras de
 *  ventas, descuentos ni «más populares».
 * ============================================================
 */

/**
 * Cursos destacados, en este orden. Las tarjetas usan la portada que ya
 * tiene cada curso (decisión de la dueña, 20-dic-2026). El nombre y el
 * área sirven de respaldo al buscador mientras carga la API.
 */
export const DESTACADOS_RESPALDO = [
  { titulo: 'Buenas Prácticas de Manufactura (BPM)', to: '/curso-de-buenas-practicas-de-manufactura-bpm', area: 'calidad' },
  { titulo: 'Farmacoterapia de la Diabetes', to: '/curso-de-farmacoterapia-de-la-diabetes', area: 'farmacia-clinica' },
  { titulo: 'Registro Sanitario de Medicamentos ante el INVIMA', to: '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima', area: 'regulatorios' },
  { titulo: 'Buenas Prácticas de Laboratorio (BPL)', to: '/curso-de-buenas-practicas-de-laboratorio-bpl', area: 'calidad' },
  { titulo: 'Auditoría de Calidad Farmacéutica', to: '/curso-de-auditoria-de-calidad-farmaceutica', area: 'calidad' },
  { titulo: 'Farmacología Endocrina', to: '/curso-de-farmacologia-endocrina', area: 'farmacologia' },
];
export const DESTACADOS = DESTACADOS_RESPALDO.map((c) => c.to);

/** Nombre corto del área para la etiqueta de cada tarjeta. */
export const AREA_VISIBLE = {
  'farmacia-clinica': 'Farmacia clínica',
  farmacologia: 'Farmacología',
  calidad: 'Calidad',
  regulatorios: 'Asuntos regulatorios',
  'habilidades-blandas': 'Habilidades blandas',
};

export const BENEFICIOS = [
  { icono: 'book', titulo: 'Primera unidad gratis', texto: 'Prueba antes de pagar' },
  { icono: 'laptop', titulo: '100 % online', texto: 'Estudia a tu ritmo' },
  { icono: 'cases', titulo: 'Casos prácticos', texto: 'Aplica lo que aprendes' },
  { icono: 'medal', titulo: 'Certificado verificable', texto: 'Valídalo con código QR', to: '/certificados' },
];

export const ESCUELAS_INICIO = [
  { nombre: 'Salud y Farmacia Clínica', slug: 'salud-y-farmacia-clinica', texto: 'Estudia farmacoterapia y atención farmacéutica a partir de casos clínicos y situaciones del entorno hospitalario.' },
  { nombre: 'Calidad y Producción Farmacéutica', slug: 'calidad-y-produccion-farmaceutica', texto: 'Aprende a documentar procesos, preparar auditorías y aplicar las buenas prácticas de manufactura y laboratorio.' },
  { nombre: 'Asuntos Regulatorios', slug: 'asuntos-regulatorios', texto: 'Conoce los requisitos del INVIMA y practica cómo preparar expedientes y gestionar registros sanitarios.' },
  { nombre: 'Habilidades Blandas', slug: 'habilidades-blandas', texto: 'Practica cómo orientar a un paciente, presentar una idea y liderar conversaciones difíciles con tu equipo.' },
  { nombre: 'Marketing y Comunicación Farmacéutica', slug: 'marketing-y-comunicacion-farmaceutica', texto: 'Aprende a comunicar evidencia científica a profesionales de la salud y a diseñar contenidos educativos.' },
];

export const RECURSOS_INICIO = [
  { nombre: 'Vademécum', to: '/vademecum' },
  { nombre: 'Casos clínicos', to: '/casos-clinicos' },
  { nombre: 'Guías prácticas', to: '/guias' },
  { nombre: 'Exámenes de práctica', to: '/examenes' },
  { nombre: 'Rutas de aprendizaje', to: '/rutas' },
  { nombre: 'Webinars', to: '/webinars' },
  { nombre: 'Comunidad', to: '/comunidad' },
];

export const SERVICIOS_INICIO = [
  { nombre: 'Verificar certificado', to: '/certificados' },
  { nombre: 'Edvanta Contigo para pacientes', to: '/contigo' },
  { nombre: 'Capacitación para instituciones', to: '/instituciones' },
];

/**
 * Preguntas frecuentes. `partes` mezcla texto y enlaces para que la
 * misma fuente sirva a la página y al HTML estático de los buscadores.
 */
export const PREGUNTAS_INICIO = [
  {
    pregunta: '¿Qué puedo estudiar gratis?',
    partes: ['La primera unidad de cada curso propio de Edvanta es gratuita. En la ficha del curso puedes revisar el temario, el precio y las condiciones para continuar y obtener el certificado.'],
  },
  {
    pregunta: '¿Cómo verifico mi certificado?',
    partes: ['Escanea el código QR de tu certificado o ingresa el código en el ', ['verificador de Edvanta', '/certificados'], '. Si eliges un curso de otra plataforma, revisa las condiciones del proveedor.'],
  },
  {
    pregunta: '¿Dónde continúo un curso que ya empecé?',
    partes: ['Entra al ', ['aula virtual', '/aula'], ' con la cuenta que usaste al inscribirte. Allí puedes retomar tus clases.'],
  },
  {
    pregunta: '¿Hay recursos para pacientes y cuidadores?',
    partes: ['En ', ['Edvanta Contigo', '/contigo'], ' encontrarás guías de salud, fichas de medicamentos y comunidades de apoyo.'],
  },
  {
    pregunta: '¿Puedo capacitar a mi equipo?',
    partes: ['Sí. Edvanta diseña programas para laboratorios, droguerías, clínicas y hospitales. ', ['Solicita una propuesta', '/instituciones#solicitar-propuesta'], ' según el perfil de tu equipo.'],
  },
];

/** Texto plano de una respuesta (para el JSON-LD y el HTML estático). */
export const respuestaEnTexto = (partes) => partes.map((p) => (Array.isArray(p) ? p[0] : p)).join('');

export const PASOS_COMO_FUNCIONA = [
  { titulo: 'Prueba la primera unidad', texto: 'Elige un curso de Edvanta y revisa el temario. Puedes empezar con la primera unidad gratis antes de decidir si quieres continuar.' },
  { titulo: 'Practica a tu ritmo', texto: 'En el aula virtual puedes retomar las clases, resolver casos y revisar la retroalimentación de tus evaluaciones.' },
  { titulo: 'Obtén tu certificado', texto: 'Revisa las condiciones de pago y aprobación de tu curso. Al cumplirlas, solicita el certificado en el aula y comparte tu código de verificación.' },
];
