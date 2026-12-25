/** /contigo/diabetes — contenido de la ruta (reglas en ./index.js). */
export default {
  id: 'diabetes',
  alt: 'Hombre de cabello canoso y camisa verde que sonríe con tranquilidad',
  h1: ['Entiende tu diabetes y ', 'decide con calma'],
  lead: 'Qué dicen tus exámenes, para qué sirve cada medicamento y qué hacer si el azúcar baja. Sin regaños y sin palabras raras.',
  seo: {
    title: 'Diabetes: síntomas, exámenes y cuidados | Edvanta Contigo',
    description: 'Interpreta tu glucosa y tu hemoglobina glicosilada, aprende qué hacer si el azúcar baja y prepara la consulta. Guía interactiva para pacientes de Colombia.',
  },
  claves: [
    { titulo: 'Puede no doler', texto: 'Muchas personas pasan años sin síntomas. La forma segura de saberlo es un examen de sangre.' },
    { titulo: 'No es solo azúcar', texto: 'Cuidar la presión, el colesterol y los riñones protege tanto como bajar la glucosa.' },
    { titulo: 'Se puede vivir bien', texto: 'Con tratamiento, hábitos y controles, la mayoría de las personas previene las complicaciones.' },
  ],
  herramienta: {
    tipo: 'escala',
    titulo: '¿Qué significa mi examen?',
    texto: 'Elige el examen y mueve el control hasta tu número. Te mostramos en qué rango está cuando se usa para el diagnóstico.',
    pruebas: [
      {
        id: 'hba1c', nombre: 'Hemoglobina glicosilada', corto: 'HbA1c', unidad: '%', min: 4, max: 12, paso: 0.1, decimales: 1, inicial: 6,
        explica: 'Muestra el promedio del azúcar en la sangre de los últimos tres meses. No necesitas ayuno.',
        zonas: [
          { hasta: 5.6, nombre: 'Rango normal', tono: 'verde', texto: 'Está por debajo de 5,7 %. Si tienes factores de riesgo, pregunta cada cuánto repetirlo.' },
          { hasta: 6.4, nombre: 'Rango de prediabetes', tono: 'ambar', texto: 'Entre 5,7 % y 6,4 %. Es un buen momento para actuar: la alimentación, el movimiento y bajar de peso, si lo necesitas, reducen el riesgo de llegar a diabetes.' },
          { hasta: Infinity, nombre: 'Rango de diabetes', tono: 'rojo', texto: 'Es de 6,5 % o más. El diagnóstico se confirma con otra prueba y con tu médico. Si ya tienes diabetes, muchas personas adultas buscan menos de 7 %, pero tu meta puede ser distinta.' },
        ],
      },
      {
        id: 'ayunas', nombre: 'Glucosa en ayunas', corto: 'En ayunas', unidad: 'mg/dL', min: 60, max: 250, paso: 1, decimales: 0, inicial: 105,
        explica: 'Mide el azúcar en la sangre en el momento del examen, sin haber comido.',
        zonas: [
          { hasta: 69, nombre: 'Azúcar baja', tono: 'naranja', texto: 'Por debajo de 70 mg/dL es hipoglucemia. Si usas insulina u otro medicamento para la diabetes, mira más abajo qué hacer.' },
          { hasta: 99, nombre: 'Rango normal', tono: 'verde', texto: 'Entre 70 y 99 mg/dL en ayunas.' },
          { hasta: 125, nombre: 'Rango de prediabetes', tono: 'ambar', texto: 'Entre 100 y 125 mg/dL. Vale la pena conversarlo con tu médico y revisar tus hábitos.' },
          { hasta: Infinity, nombre: 'Rango de diabetes', tono: 'rojo', texto: 'Es de 126 mg/dL o más. Una sola medición no basta: se confirma repitiendo la prueba en el laboratorio.' },
        ],
      },
    ],
    nota: 'El glucómetro de la casa sirve para el seguimiento, no para el diagnóstico. La anemia, la enfermedad renal y otras condiciones pueden alterar la HbA1c.',
  },
  explora: {
    titulo: 'Lo que cuidas cuando cuidas tu azúcar',
    texto: 'La glucosa alta daña los vasos y los nervios poco a poco. Toca cada parte y mira cómo protegerla.',
    items: [
      { nombre: 'Corazón', icono: 'HeartPulse', resumen: 'La diabetes aumenta el riesgo de infarto.', puntos: ['Conoce tu presión y tu colesterol, no solo tu glucosa.', 'No fumes: pide ayuda si te cuesta dejarlo.', 'Pregunta si alguno de tus medicamentos también protege el corazón.'] },
      { nombre: 'Riñones', icono: 'Droplets', resumen: 'El daño empieza sin síntomas.', puntos: ['Pide al menos una vez al año el examen de sangre (creatinina) y el de orina (albúmina).', 'Evita tomar antiinflamatorios por tu cuenta.', 'Controla la presión.'], to: '/contigo/enfermedad-renal-cronica', enlace: 'Ir a la ruta renal' },
      { nombre: 'Ojos', icono: 'Eye', resumen: 'Puedes ver bien y tener daño en la retina.', puntos: ['Hazte un examen de ojos al menos una vez al año.', 'La visión borrosa que va y viene puede indicar glucosa alta.', 'Un cambio repentino en la visión necesita atención pronta.'] },
      { nombre: 'Pies', icono: 'Footprints', resumen: 'Si pierdes sensibilidad, no notas una herida.', puntos: ['Míralos todos los días: planta, talones y entre los dedos.', 'Lávalos con agua tibia y sécalos bien. No pongas crema entre los dedos.', 'No camines descalzo y revisa los zapatos por dentro antes de ponértelos.', 'Consulta pronto si una herida no sana.'] },
    ],
  },
  practica: {
    titulo: 'Si el azúcar baja: practica la regla 15-15',
    texto: 'Temblor, sudor frío, hambre, palpitaciones o confusión pueden ser azúcar baja. Ensáyalo hoy, con tu familia, para que salga fácil cuando lo necesites.',
    variantes: [{
      nombre: 'Regla 15-15',
      pasos: [
        { titulo: 'Mide', texto: 'Si tienes glucómetro, mide. Menos de 70 mg/dL es azúcar baja. Si no puedes medir y tienes síntomas, trátala igual.' },
        { titulo: 'Toma 15 gramos de azúcar rápida', texto: 'Elige una: media taza de jugo o de gaseosa normal (no dietética), una cucharada de azúcar o de miel, o 4 tabletas de glucosa. El chocolate no sirve para esto: la grasa lo hace lento.' },
        { titulo: 'Espera 15 minutos', texto: 'Siéntate y no sigas comiendo mientras tanto.', segundos: 900 },
        { titulo: 'Vuelve a medir', texto: 'Si sigue por debajo de 70 mg/dL, toma otros 15 gramos y espera otra vez.' },
        { titulo: 'Come algo y anótalo', texto: 'Cuando se normalice, come tu comida o un refrigerio. Anota la hora y qué pasó, y cuéntaselo a tu médico.' },
      ],
    }],
    aviso: 'Si la persona está inconsciente, convulsiona o no puede tragar, no le des nada por la boca. Llama al 123.',
  },
  alarma: {
    texto: 'Busca atención de inmediato si aparece alguna de estas señales:',
    items: [
      'Mucha sed y mucha orina con vómito, dolor abdominal, respiración rápida, somnolencia o confusión.',
      'Azúcar baja que no mejora después de repetir la regla 15-15.',
      'Desmayo o convulsión.',
      'Herida en el pie con mal olor, pus, fiebre o cambio de color de la piel.',
    ],
  },
  mitos: [
    { frase: 'Si me formulan insulina es porque fracasé.', cierto: false, explica: 'La insulina es una herramienta más. Se usa cuando otros medicamentos no alcanzan o cuando la glucosa está muy alta.' },
    { frase: 'Puedo tener diabetes y no sentir nada.', cierto: true, explica: 'Es muy frecuente al comienzo. Por eso se busca con exámenes, sobre todo si tienes factores de riesgo.' },
    { frase: 'Si mi glucosa ya salió normal, puedo dejar el medicamento.', cierto: false, explica: 'Muchas veces está normal porque el tratamiento funciona. Suspenderlo sin tu médico puede descompensarte.' },
    { frase: 'La prediabetes se puede revertir.', cierto: true, explica: 'Perder entre 5 y 7 % del peso, si tienes sobrepeso, y moverte 150 minutos a la semana reduce de forma importante el riesgo de llegar a diabetes.' },
    { frase: 'Comer dulce es la única causa de la diabetes.', cierto: false, explica: 'Influyen la herencia, el peso, la edad y la actividad física. Una dieta con mucho azúcar favorece el aumento de peso, que sí es un factor de riesgo.' },
  ],
  medicamentos: [
    { nombre: 'Tabletas de primera línea', que: 'Bajan el azúcar que fabrica el hígado.', items: [['Metformina', 'metformina-para-que-sirve']] },
    { nombre: 'Eliminan glucosa por la orina', que: 'También protegen el corazón y los riñones.', items: [['Dapagliflozina', 'dapagliflozina-para-que-sirve'], ['Empagliflozina', 'empagliflozina-para-que-sirve']] },
    { nombre: 'Inyecciones semanales', que: 'Bajan la glucosa y el apetito.', items: [['Semaglutida', 'semaglutida-para-que-sirve'], ['Tirzepatida', 'tirzepatida-para-que-sirve']] },
  ],
  articulos: [
    ['Síntomas de la diabetes tipo 2', 'sintomas-de-diabetes-tipo-2'],
    ['Diabetes tipo 2: tratamiento', 'diabetes-tipo-2-tratamiento'],
    ['Hipoglucemia: síntomas y qué hacer', 'hipoglucemia-sintomas-y-que-hacer'],
    ['Desayunos para personas con diabetes', 'desayunos-para-diabeticos'],
    ['Resistencia a la insulina', 'resistencia-a-la-insulina-sintomas'],
    ['Metformina y alcohol', 'metformina-y-alcohol'],
  ],
  consulta: [
    '¿Cuál es mi meta de hemoglobina glicosilada y por qué?',
    '¿Mis medicamentos pueden bajarme demasiado el azúcar?',
    '¿Cómo están mis riñones, mi presión y mi colesterol?',
    '¿Cuándo me toca el examen de ojos y la revisión de pies?',
    '¿Qué hago con mis medicamentos si tengo vómito, diarrea o no puedo comer?',
  ],
  comunidades: ['diabetes-tipo-2', 'obesidad'],
  pro: { curso: ['Farmacoterapia de la diabetes', '/curso-de-farmacoterapia-de-la-diabetes'], vademecum: '/vademecum/medicamentos-para-la-diabetes-tipo-2' },
  faq: [
    { q: '¿La diabetes tipo 2 se cura?', a: 'Es una enfermedad crónica. Algunas personas logran la remisión: la glucosa vuelve a valores normales sin medicamentos, sobre todo cuando bajan bastante de peso al inicio de la enfermedad. Aun así puede volver, y por eso el seguimiento continúa.' },
    { q: '¿Cada cuánto me hacen la hemoglobina glicosilada?', a: 'En general se recomienda cada 3 a 6 meses si tienes diabetes. Tu médico define la frecuencia según cómo vayas.' },
    { q: '¿Qué puedo desayunar si tengo diabetes?', a: 'Combina proteína, fibra y una porción medida de harina: por ejemplo, huevo con verduras y una arepa pequeña. Tenemos una guía con ideas y porciones en los artículos de esta página.' },
    { q: '¿Puedo comprar semaglutida por redes sociales?', a: 'No. Es un medicamento de venta con fórmula médica y el INVIMA ha alertado sobre productos falsificados que se ofrecen por redes.' },
  ],
  fuentes: [
    { nombre: 'MedlinePlus. Examen de A1C', url: 'https://medlineplus.gov/spanish/ency/article/003640.htm' },
    { nombre: 'MedlinePlus. Nivel bajo de azúcar en sangre: cuidados personales', url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000085.htm' },
    { nombre: 'MedlinePlus. Cuidado de los pies en caso de diabetes', url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000081.htm' },
    { nombre: 'Organización Mundial de la Salud. Diabetes', url: 'https://www.who.int/es/news-room/fact-sheets/detail/diabetes' },
    { nombre: 'ADA. Standards of Care in Diabetes 2026: metas de glucosa e hipoglucemia', url: 'https://doi.org/10.2337/dc26-S006' },
  ],
};
