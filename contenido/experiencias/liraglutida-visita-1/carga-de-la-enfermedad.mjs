/**
 * Unidad 1, clase 2. Diabetes tipo 2 y obesidad: la carga que ve el médico.
 *
 * Leídos en el texto completo de PMC: GBD 2021 Diabetes Collaborators, 2023,
 * con su figura 4; NCD-RisC, 2024, diabetes, con su figura 3; Arteaga y
 * otros, 2024. Leídos en el resumen: NCD-RisC, 2024, obesidad; Rubino y
 * otros, 2025; Gutiérrez-Romero y otros, 2025; Castro-Prieto y Spijker, 2025.
 * Leídas completas en who.int: las notas descriptivas de diabetes
 * (11-nov-2026) y de obesidad y sobrepeso (7-oct-2026). Decreto 334 de 2022,
 * artículo 16, leído en la compilación jurídica del INVIMA.
 *
 * Daniela y la internista son ficticias.
 */
import { GBD, OMS_DIABETES, OMS_OBESIDAD, RUBINO, NCD_DIABETES, NCD_OBESIDAD, ARTEAGA, GUTIERREZ, CASTRO, DEC334 } from './fuentes.mjs';
import { CARGA } from './presentaciones.mjs';

export default {
  titulo: 'Diabetes tipo 2 y obesidad: la carga que ve el médico',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase del Curso de liraglutida para visitadores médicos. Hoy vas a mirar el problema desde el consultorio. Vas a conocer las cifras más recientes de diabetes tipo 2 y de obesidad en el mundo, en las Américas y en Colombia. Y vas a aprender a citar cada cifra con su fuente, su año y su alcance. Ten a mano papel para anotar los números clave.',
  },
  objetivo: 'Al terminar vas a poder describir con cifras recientes la carga de la diabetes tipo 2 y de la obesidad, y citarlas sin exagerar.',
  gancho: {
    titulo: 'Dígame un número',
    texto: 'Daniela visita a una internista en un hospital de Bogotá. Antes de que abra el maletín, la médica le pregunta: «¿Cuántos adultos tienen diabetes en esta ciudad? ¿Y cuántos no lo saben?». Daniela recuerda haber leído que es uno de cada diez, pero no sabe dónde. La médica sonríe: «Si no sabe de dónde sale, no me sirve». Hoy vas a armar esa respuesta con datos que puedas mostrar.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/prevalencia-mundial-de-diabetes-tipo-1-y-tipo-2-hasta-2050.webp', ancho: 789, alto: 715,
      credito: { fuente: 'Ong KL. Lancet. 2023;402(10397):203–34, figura 4', url: 'https://doi.org/10.1016/S0140-6736(23)01301-6', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de líneas de 1990 a 2050. La prevalencia de diabetes tipo 2 sube de cerca del 3 % a más del 9 %, con una banda de incertidumbre. La de diabetes tipo 1 se mantiene casi plana, por debajo del 0,5 %.',
      pie: 'Prevalencia mundial estandarizada por edad de la diabetes tipo 1 y tipo 2 entre 1990 y 2050. La curva que sube es la de la tipo 2 [1].',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/personas-con-diabetes-y-diabetes-sin-tratar-por-pais-2022.webp', ancho: 800, alto: 659,
      credito: { fuente: 'Zhou B. Lancet. Author manuscript; Available in PMC 2024 Nov 21., figura 3', url: 'https://doi.org/10.1016/S0140-6736(24)02317-1', licencia: 'CC BY 4.0' },
      alt: 'Dos mapas del mundo con círculos de colores por región. El de arriba muestra el número de adultos con diabetes en 2022 y el de abajo, los que no reciben tratamiento. Los círculos más grandes están en India y China; en América Latina destacan Brasil y México.',
      pie: 'Adultos con diabetes y con diabetes sin tratar por país en 2022. El área de cada círculo es proporcional al número de personas [5].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuántas personas crees que vivían con diabetes en el mundo en 2022?', respuesta: 'Según la OMS, 830 millones, frente a 200 millones en 1990 [2].' },
    { pregunta: '¿El índice de masa corporal basta para saber si una persona tiene una enfermedad por obesidad?', respuesta: 'No. Una comisión internacional de 2025 propone confirmar el exceso de grasa con otra medida y valorar la función de los órganos [4].' },
  ],
  objetivos: [
    'Describir con cifras recientes la carga mundial de la diabetes tipo 2 y su relación con el peso.',
    'Explicar cómo se define hoy la obesidad y por qué el índice de masa corporal no basta.',
    'Resumir lo que muestran los estudios recientes sobre diabetes y obesidad en Colombia y en las Américas.',
    'Citar una cifra epidemiológica con su fuente, su año y su alcance.',
  ],
  conceptos: [
    { icono: 'Percent', termino: 'Prevalencia', definicion: 'Proporción de una población que tiene una enfermedad en un momento dado. En 2022, el 14 % de los adultos del mundo vivía con diabetes [2].' },
    { icono: 'Scale', termino: 'Prevalencia estandarizada por edad', definicion: 'Prevalencia ajustada a una misma estructura de edad para comparar países o años sin que pese el envejecimiento. En 2021 fue del 6,1 % para la diabetes en el mundo [1].' },
    { icono: 'Activity', termino: 'Años de vida ajustados por discapacidad', definicion: 'Medida de la carga de una enfermedad que combina la muerte prematura y la discapacidad. La diabetes tipo 2 causa el 95,4 % de esa carga dentro de la diabetes [1].' },
    { icono: 'Ruler', termino: 'Índice de masa corporal', definicion: 'Peso en kilogramos dividido por la talla en metros al cuadrado. En adultos, 25 o más es sobrepeso y 30 o más es obesidad [3].' },
    { icono: 'AlertTriangle', termino: 'Obesidad clínica', definicion: 'Enfermedad crónica y sistémica en la que el exceso de grasa altera la función de tejidos u órganos, o limita las actividades de la vida diaria [4].' },
    { icono: 'Pill', termino: 'Cobertura de tratamiento', definicion: 'Proporción de personas con diabetes que toma medicamentos para ella. En 2022, el 59 % de los adultos de 30 años o más con diabetes no los tomaba [5].' },
  ],
  mapa: {
    centro: 'La carga que ve el médico',
    ramas: [
      { titulo: 'Diabetes en el mundo', icono: 'Globe', nodos: ['830 millones en 2022', 'Más del 95 % es tipo 2', 'Más de 1.310 millones en 2050'] },
      { titulo: 'El peso', icono: 'Ruler', nodos: ['La mitad de la carga de la tipo 2', '1.100 millones con obesidad', 'Obesidad clínica y preclínica'] },
      { titulo: 'Colombia', icono: 'MapPin', nodos: ['Bogotá: 11,0 %', 'Cinco ciudades: 12,9 %', 'Más obesidad entre 2010 y 2015'] },
      { titulo: 'Brechas', icono: 'Users', nodos: ['59 % sin tratamiento', 'Diagnóstico tardío', 'Más carga con menos educación'] },
      { titulo: 'Cómo citar', icono: 'FileCheck', nodos: ['Fuente', 'Año', 'Población medida'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una epidemia mundial en cifras',
      parrafos: [
        'Empieza por la cifra más citada. Según la OMS, las personas con diabetes pasaron de 200 millones en 1990 a 830 millones en 2022. En ese año, el 14 % de los adultos vivía con diabetes. En 1990 era el 7 % [2]. Más del 95 % de las personas con diabetes tiene diabetes tipo 2 [2].',
        'La diabetes mata. En 2023 fue la causa directa de 2 millones de muertes. El 44 % de esas muertes ocurrió antes de los 70 años. Otras 390.000 muertes por enfermedad renal se debieron a la diabetes. Además, la glucosa alta causa cerca del 10 % de las muertes cardiovasculares [2].',
        'La colaboración NCD-RisC llega a una cifra parecida. Este grupo reunió 1.108 estudios de población con 141 millones de participantes. Estimó que en 2022 había 828 millones de adultos con diabetes, 630 millones más que en 1990 [5]. Los mayores aumentos se dieron en países de ingresos bajos y medios, entre ellos algunos de América Latina y el Caribe [5].',
        'El estudio de Carga Mundial de Enfermedad da otro número. Calculó 529 millones de personas con diabetes en 2021, con una prevalencia estandarizada por edad del 6,1 % [1]. En ese estudio, la diabetes tipo 2 fue el 96,0 % de los casos y el 95,4 % de la carga por diabetes [1]. Cada grupo usa sus propias fuentes y métodos. Por eso, cuando cites una cifra, di siempre de dónde sale y de qué año es.',
      ],
    },
    {
      titulo: 'Hacia 2050: el peso explica la mitad',
      parrafos: [
        'El estudio de Carga Mundial de Enfermedad también proyectó el futuro. Para 2050 habría más de 1.310 millones de personas con diabetes [1]. Dos grandes regiones superarían el 10 % de prevalencia estandarizada. Una es el norte de África y el Medio Oriente, con el 16,8 %. La otra es América Latina y el Caribe, con el 11,3 %. En total, 89 de 204 países pasarían del 10 % [1].',
        '¿Qué empuja ese aumento? Sobre todo, el peso. En 2021, el 52,2 % de la carga de la diabetes tipo 2 se atribuyó a un índice de masa corporal alto. Esa contribución creció un 24,3 % entre 1990 y 2021 [1]. Los autores concluyen que el aumento de la diabetes se debe principalmente al aumento de la obesidad, que tiene múltiples causas [1].',
        'Hay también un mensaje de esperanza. Según los mismos autores, la diabetes tipo 2 es en gran parte prevenible. En algunos casos podría revertirse si se identifica y se maneja temprano [1]. Esto le da al médico un motivo para actuar pronto, y te da a ti un contexto honesto para hablar del peso.',
      ],
    },
    {
      titulo: 'La obesidad: de un número a una enfermedad',
      parrafos: [
        'En 2024, una de cada siete personas en el mundo vivía con obesidad: 1.100 millones. La obesidad en adultos se duplicó desde 1990. La de los adolescentes se cuadruplicó [3]. Ese año, el 45 % de los adultos tenía sobrepeso, unos 2.600 millones. De ellos, 940 millones vivían con obesidad, el 16 % de todos los adultos [3].',
        'Las Américas están en el extremo alto. El sobrepeso en adultos fue del 68 % en la Región de las Américas, frente al 32 % en el Sudeste Asiático y en África [3]. La OMS define la obesidad como una enfermedad crónica. Su aumento contribuye a la diabetes tipo 2, la enfermedad cardiovascular, las enfermedades del hígado y del riñón y varios cánceres [3].',
        'El cambio es global. En 2022, la obesidad ya superaba al bajo peso en 177 países en las mujeres y en 145 en los hombres. En casi todos los países, la carga combinada de bajo peso y obesidad creció por el aumento de la obesidad [6].',
        'Pero ¿basta con el índice de masa corporal? En 2025, una comisión de 58 expertos propuso una respuesta distinta. Dijo que ese índice puede subestimar o sobrestimar la grasa corporal y que informa poco sobre la salud de cada persona. Recomendó usarlo solo en estudios de población o para tamizaje [4]. Propuso confirmar el exceso de grasa con una medición directa o con un criterio como la circunferencia de la cintura. Con un índice mayor de 40, el exceso se puede asumir [4].',
        'La comisión separó dos estados. La obesidad preclínica es el exceso de grasa con órganos que funcionan bien, pero con más riesgo de enfermar. La obesidad clínica es una enfermedad: el exceso de grasa altera la función de los órganos o limita las actividades diarias [4]. La propuesta fue respaldada por 76 organizaciones. También advierte que el estigma por el peso es un obstáculo para prevenir y tratar la obesidad [4].',
      ],
    },
    {
      titulo: 'Lo que muestran los estudios en Colombia',
      parrafos: [
        'Vuelve a la pregunta de la internista. En Bogotá, una encuesta probabilística de 2022 y 2023 visitó 2.860 hogares. Tomó muestras de laboratorio a 1.070 personas. La prevalencia de diabetes tipo 2 fue del 11,0 % [7]. Pero solo el 7,5 % de los encuestados dijo tener diabetes. La diferencia sugiere que muchas personas no saben que la tienen [7].',
        'La misma encuesta encontró obesidad abdominal en el 47,8 % de los adultos y síndrome metabólico en el 33,9 %, según los criterios ATP III. La hipertensión llegó al 28,3 % [7]. La diabetes fue más frecuente en personas de 55 años o más, con obesidad abdominal, con triglicéridos altos y sin educación formal [7].',
        'Los autores compararon esos resultados con los registros del sistema de salud. Para 2022, la prevalencia ajustada de diabetes diagnosticada fue del 3,89 % en el régimen contributivo y del 2,17 % en el subsidiado. Ellos estiman que los no diagnosticados serían cerca del 4,8 % y del 6,4 % en cada régimen [7].',
        'Otro estudio midió la diabetes en cinco ciudades a finales de 2022. Incluyó a 1.786 adultos y encontró una prevalencia del 12,9 %. Hubo brechas sociales: en las mujeres, la diferencia por nivel educativo fue de 12 puntos. En los hombres, la diferencia por nivel socioeconómico fue de 7 puntos [8]. Y un dato que te toca de cerca: los profesionales de la salud fueron la fuente de información de salud más frecuente [8].',
        'La obesidad también sube. Un análisis de las encuestas nacionales de nutrición de 2010 y 2015 incluyó a 162.119 adultos de 18 a 64 años. La obesidad pasó del 16,47 % al 18,67 %. Fue más frecuente en las mujeres y en la población afrocolombiana [9]. Hay también una buena noticia regional. Entre 1990 y 2022, Colombia fue uno de los países que más mejoró su cobertura de tratamiento de la diabetes. En esa lista están también México, Chile y Costa Rica [5].',
      ],
    },
    {
      titulo: 'Lo que significa para tu visita',
      parrafos: [
        'La brecha de tratamiento sigue siendo enorme. En 2022, 445 millones de adultos de 30 años o más con diabetes no recibían tratamiento. Eran el 59 % de ese grupo y 3,5 veces más que en 1990 [5]. La cobertura más baja estaba en los países de ingresos bajos y medios [2].',
        'Estas cifras le dan contexto a tu conversación, pero no son un argumento de venta. La norma prohíbe usar frases que creen falsas expectativas sobre un producto [10]. Una cifra de carga sirve para entender el problema del médico, no para presionarlo.',
        'Cita bien. Di la fuente, el año y la población medida. «Once por ciento de diabetes tipo 2 en adultos de Bogotá, encuesta de 2022 y 2023» es una cifra útil [7]. «Uno de cada diez colombianos» no lo es, porque no dice de dónde sale. Un médico que recibe cifras precisas confía más en lo que le dices después.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Tres fuentes, tres cifras',
      alt: 'Tabla que compara la cifra de diabetes de la OMS, de NCD-RisC y del estudio de Carga Mundial de Enfermedad, con su año y lo que mide cada una.',
      columnas: ['Fuente', 'Año', 'Qué mide', 'Resultado'],
      filas: [
        ['OMS [2]', '2022', 'Personas que viven con diabetes', '830 millones'],
        ['NCD-RisC [5]', '2022', 'Adultos de 18 años o más con diabetes', '828 millones'],
        ['Carga Mundial de Enfermedad [1]', '2021', 'Personas con diabetes', '529 millones'],
        ['Carga Mundial de Enfermedad [1]', '2050', 'Proyección de personas con diabetes', 'Más de 1.310 millones'],
      ],
      fuente: 'Nota descriptiva de la OMS, 2026; NCD-RisC, 2024; GBD 2021 Diabetes Collaborators, 2023.',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Obesidad preclínica y clínica según la comisión de 2025',
      alt: 'Esquema de cuatro pasos: el índice de masa corporal como tamizaje, la confirmación del exceso de grasa, la obesidad preclínica y la obesidad clínica.',
      nodos: [
        { icono: 'Ruler', titulo: 'Índice de masa corporal', efecto: 'Tamizaje', texto: 'Útil en estudios de población y tamizaje, no como medida individual de salud [4].', tono: 'normal' },
        { icono: 'Search', titulo: 'Confirmar el exceso de grasa', efecto: 'Otra medida', texto: 'Medición directa o un criterio como la cintura; con índice mayor de 40 se asume [4].', tono: 'normal' },
        { icono: 'Activity', titulo: 'Obesidad preclínica', efecto: 'Riesgo', texto: 'Exceso de grasa con órganos que funcionan bien, pero con más riesgo de enfermar [4].', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: 'Obesidad clínica', efecto: 'Enfermedad', texto: 'El exceso de grasa altera órganos o limita las actividades diarias [4].', tono: 'alto' },
      ],
      resultado: 'La comisión pide tratar a tiempo la obesidad clínica y vigilar y aconsejar a quien tiene obesidad preclínica [4].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Lo que encontró la encuesta de Bogotá, 2022 y 2023',
      alt: 'Barras horizontales: obesidad abdominal 47,8 %, triglicéridos altos 44,1 %, colesterol HDL bajo 42,6 %, síndrome metabólico 33,9 %, hipertensión 28,3 %, diabetes tipo 2 11,0 % y diabetes autorreportada 7,5 %.',
      eje: 'Porcentaje de adultos',
      barras: [
        { etiqueta: 'Obesidad abdominal', valor: 47.8, rotulo: '47,8 %', tono: 'alto' },
        { etiqueta: 'Triglicéridos altos', valor: 44.1, rotulo: '44,1 %', tono: 'alerta' },
        { etiqueta: 'Colesterol HDL bajo', valor: 42.6, rotulo: '42,6 %', tono: 'alerta' },
        { etiqueta: 'Síndrome metabólico, ATP III', valor: 33.9, rotulo: '33,9 %', tono: 'alerta' },
        { etiqueta: 'Hipertensión', valor: 28.3, rotulo: '28,3 %', tono: 'normal' },
        { etiqueta: 'Diabetes tipo 2 medida', valor: 11.0, rotulo: '11,0 %', tono: 'alto' },
        { etiqueta: 'Diabetes autorreportada', valor: 7.5, rotulo: '7,5 %', tono: 'normal' },
      ],
      nota: 'La distancia entre la diabetes medida y la autorreportada sugiere personas que no saben que tienen la enfermedad.',
      fuente: 'Arteaga y otros, 2024 [7].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', titulo: 'El dato que más pesa',
      texto: 'En 2022, 445 millones de adultos de 30 años o más con diabetes no recibían tratamiento: el 59 % de ellos [5].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Según el estudio de Carga Mundial de Enfermedad, ¿qué parte de la carga de la diabetes tipo 2 se atribuye al índice de masa corporal alto?',
      opciones: [
        { texto: 'Algo más de la mitad, el 52,2 %.', correcta: true, retro: 'Correcto. Y esa contribución creció un 24,3 % entre 1990 y 2021 [1].' },
        { texto: 'Menos de la décima parte de esa carga.', correcta: false, retro: 'Es mucho más. El peso explica algo más de la mitad de esa carga [1].' },
        { texto: 'Toda, el 100 %.', correcta: false, retro: 'No. La diabetes tipo 2 tiene varios factores, aunque el peso es el principal.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Para qué recomienda la comisión de 2025 usar el índice de masa corporal?',
      opciones: [
        { texto: 'Para estudios de población y para tamizaje.', correcta: true, retro: 'Exacto. Para cada persona hay que confirmar el exceso de grasa y valorar sus órganos [4].' },
        { texto: 'Para diagnosticar la obesidad clínica en cada persona.', correcta: false, retro: 'No basta. La obesidad clínica exige ver la función de los órganos o las limitaciones diarias [4].' },
        { texto: 'Para elegir por sí solo un tratamiento.', correcta: false, retro: 'La comisión lo considera una medida sustituta del riesgo, no una guía de tratamiento.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué prevalencia de diabetes tipo 2 encontró la encuesta de Bogotá de 2022 y 2023?',
      opciones: [
        { texto: '11,0 % de los adultos.', correcta: true, retro: 'Correcto. Con laboratorio y autorreporte juntos [7].' },
        { texto: '7,5 % de los adultos.', correcta: false, retro: 'Ese es solo el autorreporte. La medida fue mayor [7].' },
        { texto: '3,89 % de los adultos.', correcta: false, retro: 'Es la diabetes diagnosticada del régimen contributivo, no la encuesta [7].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Practica con un caso', texto: 'Lee el caso clínico de diabetes tipo 2 y anota qué cifras de esta clase le darían contexto a su médico tratante.', boton: 'Ver el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
    { titulo: 'Profundiza en diabetes', texto: 'Mide tu dominio de la diabetes con el examen avanzado antes de estudiar el mecanismo de las incretinas.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-diabetes' },
  ],
  ejemploResuelto: {
    titulo: 'Daniela arma su respuesta',
    enunciado: 'Daniela vuelve donde la internista. Esta vez quiere responder cuántos adultos tienen diabetes en Bogotá y cuántos no lo saben.',
    pasos: [
      { titulo: 'Elegir la fuente local', accion: 'Busca un estudio de Bogotá con laboratorio y muestra probabilística.', porque: 'La encuesta de 2022 y 2023 midió una prevalencia del 11,0 % [7].' },
      { titulo: 'Separar medido y declarado', accion: 'Compara el 11,0 % medido con el 7,5 % que declaró tener diabetes.', porque: 'Esa diferencia sugiere casos sin diagnóstico [7].' },
      { titulo: 'Dar el contexto mundial', accion: 'Añade la cifra de la OMS con su año.', porque: 'En 2022, el 14 % de los adultos del mundo vivía con diabetes [2].' },
      { titulo: 'Conectar con el peso', accion: 'Menciona la obesidad abdominal de la misma encuesta.', porque: 'Se encontró en el 47,8 % de los adultos de Bogotá [7].' },
    ],
    conclusion: 'La internista recibe una respuesta con fuente, año y población. Daniela no exageró ninguna cifra y ahora tiene algo más valioso: la atención de la médica.',
  },
  practica: {
    titulo: 'El folleto de las cifras sueltas',
    objetivo: [3, 4],
    enunciado: 'Un folleto de una campaña dice: «En Colombia, uno de cada diez adultos tiene diabetes y nadie lo sabe». Revísalo antes de que llegue a un médico.',
    preguntas: [
      '¿Qué estudios colombianos recientes se acercan a esa cifra y en qué población?',
      '¿Qué parte de la frase no tiene sustento?',
      '¿Cómo la reescribirías?',
    ],
    pistas: [
      'Recuerda la encuesta de Bogotá y el estudio de cinco ciudades.',
      'Compara la prevalencia medida con la autorreportada.',
      'Incluye fuente, año y población.',
    ],
    solucion: [
      'Bogotá midió el 11,0 % en adultos en 2022 y 2023, y cinco ciudades el 12,9 % a finales de 2022. Ninguno es una cifra nacional [7,8].',
      '«Nadie lo sabe» es falso: en Bogotá, el 7,5 % sí declaró tener diabetes [7].',
      '«En Bogotá, una encuesta de 2022 y 2023 encontró diabetes tipo 2 en el 11,0 % de los adultos; solo el 7,5 % sabía que la tenía» [7].',
    ],
  },
  caso: {
    titulo: 'El índice que lo decide todo',
    objetivo: [2, 4],
    contexto: 'En una reunión, un médico general comenta que solo mira el índice de masa corporal para decidir quién tiene una enfermedad por obesidad. Le pide a Daniela su opinión.',
    pregunta: '¿Qué respuesta de Daniela se apoya mejor en la evidencia?',
    opciones: [
      { texto: 'La comisión de 2025 propone confirmar la grasa con otra medida y ver los órganos.', correcta: true, retro: 'Correcto. Separa la obesidad preclínica de la clínica, que es una enfermedad [4].' },
      { texto: 'Tiene razón: con un índice de 30, toda persona necesita un medicamento.', correcta: false, retro: 'La comisión no lo plantea así, y decidir el tratamiento le corresponde al médico.' },
      { texto: 'El índice de masa corporal ya no sirve para nada y debe olvidarse.', correcta: false, retro: 'Sigue siendo útil en población y para tamizaje [4].' },
    ],
  },
  errores: [
    { error: 'Citar «830 millones» sin decir de dónde sale ni de qué año es.', correccion: 'Es la cifra de la OMS para 2022; di siempre la fuente y el año [2].' },
    { error: 'Confundir la diabetes autorreportada con la medida.', correccion: 'En Bogotá, el autorreporte fue del 7,5 % y la prevalencia medida, del 11,0 % [7].' },
    { error: 'Usar el índice de masa corporal como diagnóstico de enfermedad en una persona.', correccion: 'La comisión de 2025 lo recomienda para población y tamizaje [4].' },
    { error: 'Usar las cifras de carga para asustar y vender.', correccion: 'La norma prohíbe crear falsas expectativas; las cifras informan, no presionan [10].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuántas personas con diabetes había en el mundo en 2022, según la OMS?', respuesta: '830 millones, frente a 200 millones en 1990.' },
    { objetivo: 1, pregunta: '¿Qué proporción de la carga de la diabetes tipo 2 se atribuye al índice de masa corporal alto?', respuesta: 'El 52,2 % en 2021.' },
    { objetivo: 2, pregunta: '¿Qué diferencia hay entre obesidad preclínica y clínica?', respuesta: 'En la preclínica los órganos funcionan bien; en la clínica el exceso de grasa altera órganos o limita la vida diaria.' },
    { objetivo: 2, pregunta: '¿Con qué medidas se confirma el exceso de grasa según la comisión de 2025?', respuesta: 'Con medición directa de la grasa o con un criterio como la circunferencia de la cintura.' },
    { objetivo: 3, pregunta: '¿Qué prevalencia de diabetes encontró el estudio de cinco ciudades colombianas?', respuesta: '12,9 % en adultos, a finales de 2022.' },
    { objetivo: 3, pregunta: '¿Cuánto sobrepeso había en los adultos de la Región de las Américas en 2024?', respuesta: 'El 68 %, la cifra más alta entre las regiones de la OMS.' },
    { objetivo: 4, pregunta: '¿Qué tres datos debe llevar toda cifra que cites?', respuesta: 'La fuente, el año y la población medida.' },
  ],
  resumen: [
    'En 2022 había 830 millones de personas con diabetes, y más del 95 % tenía diabetes tipo 2 [2].',
    'El índice de masa corporal alto explica el 52,2 % de la carga de la diabetes tipo 2 [1].',
    'La obesidad clínica es una enfermedad que se confirma con algo más que el índice de masa corporal [4].',
    'En Bogotá, el 11,0 % de los adultos tiene diabetes tipo 2 y muchos no lo saben [7].',
    'Una cifra útil dice su fuente, su año y su población, y nunca se usa para presionar [10].',
  ],
  presentaciones: CARGA,
  referencias: [GBD, OMS_DIABETES, OMS_OBESIDAD, RUBINO, NCD_DIABETES, NCD_OBESIDAD, ARTEAGA, GUTIERREZ, CASTRO, DEC334],
  keywords: ['epidemiología de la diabetes tipo 2', 'prevalencia de diabetes en Colombia', 'obesidad en Colombia', 'obesidad clínica', 'índice de masa corporal', 'diabetes en Bogotá', 'carga mundial de enfermedad', 'cobertura de tratamiento de la diabetes', 'visitador médico'],
};
