/** /contigo/enfermedad-renal-cronica — contenido de la ruta (reglas en ./index.js). */
export default {
  id: 'renal',
  alt: 'Mujer de cabello canoso y blusa lila con la mano en la mejilla, sonriente',
  h1: ['Tus riñones avisan tarde. ', 'Aprende a leerlos antes'],
  lead: 'Entiende tu examen de función renal, qué medicamentos necesitan cuidado y qué puedes hacer para frenar el daño.',
  seo: {
    title: 'Enfermedad renal crónica: etapas y cuidados | Edvanta',
    description: 'Ubica tu filtración glomerular y tu albuminuria, aprende qué medicamentos cuidar y prepara tu consulta. Guía interactiva para pacientes en Colombia.',
  },
  claves: [
    { titulo: 'Casi no da síntomas', texto: 'Al comienzo no se siente. Se descubre con un examen de sangre y uno de orina.' },
    { titulo: 'Son dos exámenes', texto: 'La filtración dice cuánto limpian los riñones. La albúmina en la orina dice si el filtro está dañado.' },
    { titulo: 'Se puede frenar', texto: 'Controlar la presión y la glucosa, y elegir bien los medicamentos, retrasa el avance.' },
  ],
  herramienta: {
    tipo: 'renal',
    titulo: 'Ubica tu resultado en el mapa del riñón',
    texto: 'Busca en tu examen la TFG (tasa de filtración glomerular) y la albúmina en orina. Los dos juntos dicen más que uno solo.',
    nota: 'Para hablar de enfermedad renal crónica, la alteración debe durar más de tres meses. Una TFG de 60 o más con albúmina normal no es enfermedad renal si no hay otra señal de daño. Con la edad, la TFG baja un poco.',
  },
  explora: {
    titulo: 'Tus riñones hacen más que orina',
    texto: 'Toca cada función y descubre qué pasa cuando falla y qué puedes hacer.',
    items: [
      { nombre: 'Limpian la sangre', icono: 'Filter', resumen: 'Sacan desechos como la creatinina.', puntos: ['Si filtran menos, los desechos se acumulan: puede haber cansancio, náuseas o picazón.', 'Algunos medicamentos también salen por el riñón, así que la dosis puede cambiar.', 'Una creatinina alta aislada no siempre es enfermedad renal: hay que mirar la TFG y repetir.'] },
      { nombre: 'Regulan el agua y la sal', icono: 'Droplets', resumen: 'Mantienen el equilibrio de líquidos.', puntos: ['Cuando fallan, se hinchan los pies, los tobillos o los párpados.', 'La meta habitual es menos de 5 gramos de sal al día, contando la que ya traen los alimentos.', 'No todos deben limitar el agua. Eso lo define tu equipo.'] },
      { nombre: 'Ayudan a controlar la presión', icono: 'Gauge', resumen: 'Y la presión alta los daña: es un círculo.', puntos: ['Mide tu presión en casa y lleva el registro a la consulta.', 'Pregunta cuál es tu meta de presión.', 'Algunos medicamentos para la presión también protegen el riñón.'], to: '/contigo/enfermedades-cardiovasculares', enlace: 'Aprender a medirme la presión' },
      { nombre: 'Equilibran potasio y fósforo', icono: 'Scale', resumen: 'No todos deben hacer la misma dieta.', puntos: ['No elimines frutas ni verduras sin mirar tus exámenes.', 'Cuidado con la sal «light» o dietética: suele tener potasio.', 'Limita embutidos, gaseosas oscuras y ultraprocesados con fosfatos.'] },
    ],
  },
  practica: {
    titulo: 'Antes de tomar cualquier medicamento, haz esta pausa',
    texto: 'Un medicamento de venta libre también puede afectar tus riñones. Practica las cinco preguntas que te haría un químico farmacéutico.',
    variantes: [{
      nombre: 'Pausa de 5 preguntas',
      pasos: [
        { titulo: '¿Qué es?', texto: 'Lee el nombre del principio activo en la caja, no solo la marca. Tómale una foto.' },
        { titulo: '¿Es un antiinflamatorio?', texto: 'Ibuprofeno, naproxeno y diclofenaco pueden empeorar la función renal. No los tomes por tu cuenta: pregunta por una alternativa.' },
        { titulo: '¿Estoy perdiendo líquidos?', texto: 'Con vómito, diarrea o fiebre alta, el riñón sufre más. Llama a tu equipo: puede que debas pausar temporalmente algún medicamento, pero no lo decidas sin ayuda.' },
        { titulo: '¿Saben cómo están mis riñones?', texto: 'Di siempre tu TFG a quien te formula y en la droguería. Con ese número se ajustan las dosis.' },
        { titulo: '¿Es «natural»?', texto: 'Los suplementos y las hierbas «para el riñón» también pueden hacer daño. Llévalos a la consulta antes de tomarlos.' },
      ],
    }],
    aviso: 'No suspendas por tu cuenta los medicamentos que ya te formularon, aunque leas que «dañan el riñón».',
  },
  alarma: {
    texto: 'Busca atención de inmediato si aparece alguna de estas señales:',
    items: [
      'Orinas muy poco o dejas de orinar.',
      'Falta de aire o hinchazón que aumenta rápido.',
      'Confusión o mucha somnolencia.',
      'Vómito o diarrea que no te dejan tomar líquidos.',
      'Dolor en el costado con fiebre.',
    ],
  },
  mitos: [
    { frase: 'Si orino bien, mis riñones están bien.', cierto: false, explica: 'Puedes orinar normal y tener enfermedad renal. Solo los exámenes lo muestran.' },
    { frase: 'La diabetes y la presión alta son causas frecuentes de daño renal.', cierto: true, explica: 'Por eso, si tienes alguna de las dos, pide que revisen tus riñones de forma periódica.' },
    { frase: 'Tomar mucha agua cura la creatinina alta.', cierto: false, explica: 'Solo ayuda si la causa es deshidratación. En enfermedad renal avanzada o falla cardíaca, el exceso de agua puede ser peligroso.' },
    { frase: 'Todas las personas con enfermedad renal llegan a diálisis.', cierto: false, explica: 'Muchas no. Detectarla temprano y tratarla retrasa el avance.' },
    { frase: 'La orina muy espumosa merece un examen.', cierto: true, explica: 'Puede ser proteína en la orina. No siempre lo es, pero vale la pena revisarlo.' },
  ],
  medicamentos: [
    { nombre: 'Para la presión y el filtro del riñón', que: 'Se usan sobre todo cuando hay albúmina en la orina.', items: [['Losartán', 'losartan-para-que-sirve'], ['Enalapril', 'enalapril-para-que-sirve']] },
    { nombre: 'Protegen riñón y corazón', que: 'Se usan con o sin diabetes, según el caso.', items: [['Dapagliflozina', 'dapagliflozina-para-que-sirve'], ['Empagliflozina', 'empagliflozina-para-que-sirve']] },
    { nombre: 'Ayudan a sacar líquido', que: 'Alivian la hinchazón.', items: [['Furosemida', 'furosemida-para-que-sirve']] },
    { nombre: 'Con cuidado: antiinflamatorios', que: 'No los tomes por tu cuenta.', items: [['Ibuprofeno', 'ibuprofeno-para-que-sirve'], ['Naproxeno', 'naproxeno-para-que-sirve'], ['Diclofenaco', 'diclofenaco-para-que-sirve']] },
  ],
  articulos: [
    ['Enfermedad renal crónica: síntomas y etapas', 'enfermedad-renal-cronica-sintomas-y-etapas'],
    ['Creatinina alta: qué significa', 'creatinina-alta-que-significa'],
    ['Dieta para la enfermedad renal crónica', 'dieta-para-enfermedad-renal-cronica'],
    ['Cálculos renales: síntomas y tratamiento', 'calculos-renales-sintomas-y-tratamiento'],
    ['Cómo tomar la presión en casa', 'como-tomar-la-presion-arterial-en-casa'],
  ],
  consulta: [
    '¿Cuál es mi TFG y cómo ha cambiado?',
    '¿Me midieron la albúmina en la orina?',
    '¿Cuál es mi meta de presión?',
    '¿Hay que ajustar la dosis de alguno de mis medicamentos?',
    '¿Qué puedo tomar para el dolor?',
    '¿Necesito cambiar algo en mi alimentación según mis exámenes?',
  ],
  comunidades: ['enfermedad-renal-cronica', 'calculos-renales'],
  pro: { curso: ['Farmacología renal', '/curso-de-farmacologia-renal'], vademecum: '/vademecum/medicamentos-para-la-enfermedad-renal-cronica' },
  faq: [
    { q: '¿La enfermedad renal crónica tiene cura?', a: 'En la mayoría de los casos no se cura, pero se puede frenar. El tratamiento busca retrasar el avance, evitar complicaciones y conservar tu calidad de vida.' },
    { q: '¿Cuál es la diferencia entre creatinina y TFG?', a: 'La creatinina es un desecho que se mide en la sangre. La TFG se calcula con ella y con datos como tu edad y tu sexo, y estima cuánto filtran tus riñones. Por eso la TFG dice más que la creatinina sola.' },
    { q: '¿Puedo tomar ibuprofeno?', a: 'Es mejor evitarlo si tienes enfermedad renal, sobre todo de forma repetida o si estás deshidratado. Pregunta antes qué alternativa te conviene.' },
    { q: '¿Cada cuánto debo controlarme?', a: 'Depende de tu TFG y de tu albúmina en orina. Mientras más alto sea el riesgo en el mapa, más seguidos son los controles.' },
  ],
  fuentes: [
    { nombre: 'KDIGO. Nomenclatura de la función y la enfermedad renal: categorías y mapa de riesgo (PMC)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7745658/' },
    { nombre: 'KDIGO 2024. Guía de evaluación y manejo de la enfermedad renal crónica', url: 'https://kdigo.org/guidelines/ckd-evaluation-and-management/' },
    { nombre: 'MedlinePlus. Tasa de filtración glomerular', url: 'https://medlineplus.gov/spanish/ency/article/007305.htm' },
    { nombre: 'MedlinePlus. Enfermedad renal crónica', url: 'https://medlineplus.gov/spanish/ency/article/000471.htm' },
  ],
};
