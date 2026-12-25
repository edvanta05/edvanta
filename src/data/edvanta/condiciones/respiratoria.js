/** /contigo/asma-y-epoc — contenido de la ruta (reglas en ./index.js). */
const CAMARA = [
  { titulo: 'Destapa y agita', texto: 'Quita la tapa, revisa que la boquilla esté limpia y agita el inhalador de 10 a 15 veces.' },
  { titulo: 'Conecta la cámara y bota el aire', texto: 'Une el inhalador a la cámara. Exhala suavemente hasta vaciar los pulmones.' },
  { titulo: 'Inhala lento y dispara una vez', texto: 'Cierra los labios alrededor de la boquilla, empieza a inhalar despacio por la boca y presiona una sola vez. Sigue inhalando profundo.' },
  { titulo: 'Contén el aire', texto: 'Cuenta hasta 10, si puedes. Así el medicamento llega más adentro.', segundos: 10 },
  { titulo: 'Exhala y espera', texto: 'Bota el aire despacio. Si te indicaron otra inhalación del inhalador de alivio rápido, espera entre 1 y 2 minutos.', segundos: 60 },
  { titulo: 'Enjuaga y escupe', texto: 'Enjuágate la boca, haz gárgaras y escupe el agua. Es clave si tu inhalador tiene corticoide.' },
];

export default {
  id: 'respiratoria',
  alt: 'Mujer de cabello rizado y blusa verde que sonríe',
  h1: ['Respira mejor: ', 'conoce tu asma o tu EPOC'],
  lead: 'Aprende a usar bien tu inhalador, reconoce cuándo empeoras y llega a tu consulta con un plan.',
  seo: {
    title: 'Asma y EPOC: inhaladores, síntomas y cuidados | Edvanta',
    description: 'Practica paso a paso cómo usar el inhalador, revisa tu semáforo de síntomas y diferencia el asma de la EPOC. Guía interactiva para pacientes en Colombia.',
  },
  claves: [
    { titulo: 'Aliviar no es controlar', texto: 'El inhalador de rescate abre los bronquios un rato. El de control baja la inflamación y previene las crisis.' },
    { titulo: 'La técnica es la mitad', texto: 'Mal usado, el inhalador deja casi todo el medicamento en la boca. Se aprende y se repasa.' },
    { titulo: 'Asma y EPOC no son iguales', texto: 'Se parecen en la falta de aire, pero cambian la causa, la edad y el tratamiento.' },
  ],
  herramienta: {
    tipo: 'semaforo',
    titulo: 'Tu semáforo de hoy',
    texto: 'Marca lo que te está pasando. El semáforo te ayuda a decidir si sigues igual, llamas a tu equipo o buscas urgencias.',
    signos: [
      { nivel: 1, texto: 'Me falta el aire más de lo habitual' },
      { nivel: 1, texto: 'La tos o los silbidos me despiertan de noche' },
      { nivel: 1, texto: 'Tengo asma y uso el inhalador de rescate más de dos veces por semana' },
      { nivel: 1, texto: 'Tengo más flema o cambió de color' },
      { nivel: 1, texto: 'Dejé de hacer cosas por la respiración' },
      { nivel: 2, texto: 'Me cuesta hablar o caminar por la falta de aire' },
      { nivel: 2, texto: 'Tengo los labios o las uñas morados o grises' },
      { nivel: 2, texto: 'Tengo confusión o mucho sueño' },
      { nivel: 2, texto: 'El inhalador de rescate no me alivia' },
    ],
    niveles: [
      { nombre: 'Verde: sigue tu plan', tono: 'verde', texto: 'No marcaste señales de alerta. Sigue con tu inhalador de control todos los días, aunque te sientas bien.' },
      { nombre: 'Amarillo: habla con tu equipo', tono: 'ambar', texto: 'Tu asma o tu EPOC puede no estar controlada. Sigue tu plan de acción, si lo tienes, y pide una cita pronto. Lleva tus inhaladores.' },
      { nombre: 'Rojo: es una urgencia', tono: 'rojo', texto: 'Usa tu inhalador de rescate como te lo indicaron y llama al 123 o ve a urgencias ya. No esperes a ver si pasa.' },
    ],
    nota: 'Este semáforo orienta, no reemplaza tu plan de acción escrito. Si no tienes uno, pídelo en tu próxima consulta.',
  },
  explora: {
    titulo: '¿Asma o EPOC? Mira las diferencias',
    texto: 'Solo la espirometría y tu médico lo confirman, pero estas pistas te ayudan a entender lo tuyo.',
    items: [
      { nombre: 'Asma', icono: 'Wind', resumen: 'Los bronquios se inflaman y se cierran por momentos.', puntos: ['Es frecuente que empiece en la infancia, aunque puede aparecer a cualquier edad.', 'Los síntomas van y vienen, y suelen empeorar de noche o con el ejercicio.', 'El tratamiento debe incluir un corticoide inhalado, no solo salbutamol.'], to: '/articulos/asma-bronquial-sintomas-y-tratamiento', enlace: 'Leer sobre el asma' },
      { nombre: 'EPOC', icono: 'Cigarette', resumen: 'El daño es permanente y avanza despacio.', puntos: ['Suele notarse después de los 40 años.', 'La causan el cigarrillo y también el humo de leña o de carbón durante años.', 'Dejar de fumar es lo que más ayuda, a cualquier edad.'], to: '/articulos/epoc-que-es-sintomas-y-tratamiento', enlace: 'Leer sobre la EPOC' },
      { nombre: 'Lo que dispara una crisis', icono: 'CloudFog', resumen: 'Cada persona tiene sus desencadenantes.', puntos: ['Los más comunes son resfriados, humo, polvo, ácaros, polen, mascotas y olores fuertes.', 'Lava la ropa de cama cada semana con agua caliente.', 'No permitas que fumen dentro de la casa.'] },
      { nombre: 'Lo que previene', icono: 'ShieldCheck', resumen: 'Vacunas, movimiento y control.', puntos: ['Pregunta en tu EPS por la vacuna de influenza y las demás que te correspondan.', 'Con EPOC, pregunta por la rehabilitación pulmonar.', 'Pide que revisen tu técnica con el inhalador en cada control.'] },
    ],
  },
  practica: {
    titulo: 'Practica con tu inhalador',
    texto: 'Elige el tuyo y sigue los pasos. Si puedes, hazlo frente a un espejo.',
    variantes: [
      { nombre: 'Aerosol con cámara', pasos: CAMARA },
      {
        nombre: 'Aerosol sin cámara',
        pasos: [
          CAMARA[0],
          { titulo: 'Bota el aire', texto: 'Exhala suavemente hasta vaciar los pulmones.' },
          { titulo: 'Coordina', texto: 'Cierra los labios sobre la boquilla. Empieza a inhalar lento y, al mismo tiempo, presiona una vez. Sigue inhalando profundo.' },
          CAMARA[3], CAMARA[4], CAMARA[5],
        ],
      },
      {
        nombre: 'Polvo seco',
        pasos: [
          { titulo: 'Carga la dosis', texto: 'Cada dispositivo es distinto: sigue el inserto del tuyo. No lo agites.' },
          { titulo: 'Bota el aire lejos', texto: 'Exhala con la cara hacia un lado. Nunca soples dentro del inhalador: la humedad daña el polvo.' },
          { titulo: 'Inhala fuerte y profundo', texto: 'A diferencia del aerosol, aquí la fuerza de tu inhalación es la que lleva el medicamento.' },
          { titulo: 'Contén el aire', texto: 'Retén el aire unos segundos, hasta 10 si puedes.', segundos: 10 },
          CAMARA[5],
        ],
      },
    ],
    aviso: 'Los niños deben usar el aerosol siempre con cámara, y con máscara si son pequeños. Lleva tu inhalador a la consulta o a la droguería para que revisen tu técnica.',
  },
  alarma: {
    texto: 'Llama al 123 o ve a urgencias si aparece alguna de estas señales:',
    items: [
      'La falta de aire te impide hablar o caminar.',
      'Los labios o las uñas se ponen morados o grises.',
      'Hay confusión, mucha somnolencia o la persona reacciona menos.',
      'El inhalador de rescate no te alivia.',
      'En un niño: se le hunde la piel del cuello o del pecho al respirar.',
    ],
  },
  mitos: [
    { frase: 'Si uso solo salbutamol, mi asma está tratada.', cierto: false, explica: 'El salbutamol alivia, pero no baja la inflamación. Las guías piden que el tratamiento del asma incluya un corticoide inhalado.' },
    { frase: 'Puedo tener EPOC sin haber fumado.', cierto: true, explica: 'El humo de leña o de carbón, los químicos del trabajo y una condición genética también pueden causarla.' },
    { frase: 'Una persona con asma no debe hacer ejercicio.', cierto: false, explica: 'Con el asma controlada, sí puede y le conviene. Lleva el inhalador de rescate y calienta antes.' },
    { frase: 'Enjuagarme la boca después del corticoide evita hongos.', cierto: true, explica: 'También ayuda a prevenir la ronquera. Enjuaga y escupe.' },
    { frase: 'Si me siento bien, puedo dejar el inhalador de control.', cierto: false, explica: 'Te sientes bien porque está funcionando. Cualquier cambio se decide con tu médico.' },
  ],
  medicamentos: [
    { nombre: 'De rescate', que: 'Alivian en minutos. No reemplazan el control.', items: [['Salbutamol', 'salbutamol-para-que-sirve']] },
    { nombre: 'De control', que: 'Bajan la inflamación y previenen las crisis.', items: [['Budesonida-formoterol', 'budesonida-formoterol-mart-air-gina-2026'], ['Corticoides inhalados', 'corticoides-inhalados-efectos-secundarios']] },
    { nombre: 'Para crisis, por pocos días', que: 'Solo con indicación médica.', items: [['Prednisona', 'prednisona-para-que-sirve']] },
  ],
  articulos: [
    ['Asma bronquial: síntomas y tratamiento', 'asma-bronquial-sintomas-y-tratamiento'],
    ['EPOC: qué es, síntomas y tratamiento', 'epoc-que-es-sintomas-y-tratamiento'],
    ['Inhaladores para el asma: preguntas frecuentes', 'inhaladores-para-el-asma-preguntas-frecuentes'],
    ['Gripa, resfriado o COVID: diferencias', 'gripa-resfriado-o-covid-diferencias'],
  ],
  consulta: [
    '¿Mi asma o mi EPOC está controlada?',
    '¿Cuál es mi inhalador de control y cuál el de rescate?',
    '¿Me puede revisar cómo uso el inhalador?',
    '¿Me puede dar un plan de acción por escrito?',
    '¿Qué vacunas me corresponden?',
  ],
  comunidades: ['asma', 'epoc'],
  pro: { curso: ['Farmacoterapia del asma y la EPOC', '/curso-de-farmacoterapia-del-asma-y-la-epoc'], vademecum: '/vademecum/alergia-y-vias-respiratorias' },
  faq: [
    { q: '¿El asma se cura?', a: 'No se cura, pero la mayoría de las personas puede controlarla y hacer una vida normal: estudiar, trabajar, hacer deporte y dormir bien.' },
    { q: '¿Cuántas veces es normal usar el inhalador de rescate?', a: 'Si tienes asma y lo necesitas más de dos veces por semana, sin contar antes del ejercicio, tu asma no está bien controlada. Pide una cita.' },
    { q: '¿Necesito oxígeno en casa si tengo EPOC?', a: 'Solo si tu médico lo indica después de medir tu oxígeno. No todas las personas lo necesitan, y usarlo sin indicación puede ser peligroso.' },
    { q: '¿Es mejor nebulizar que usar inhalador?', a: 'En la mayoría de los casos el inhalador con cámara es la opción recomendada. La nebulización se reserva para los casos que defina el médico.' },
  ],
  fuentes: [
    { nombre: 'GINA 2026. Estrategia global para el asma', url: 'https://ginasthma.org/2026-gina-strategy-report/' },
    { nombre: 'GOLD 2026. Informe sobre la EPOC', url: 'https://goldcopd.org/2026-gold-report-and-pocket-guide/' },
    { nombre: 'MedlinePlus. Cómo usar un inhalador con espaciador', url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000042.htm' },
    { nombre: 'MedlinePlus. Cómo usar un inhalador sin espaciador', url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000041.htm' },
    { nombre: 'MedlinePlus. Signos de un ataque de asma', url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000062.htm' },
  ],
};
