/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (clasificación y
 *     recomendaciones de la guía ESC 2026), Duggan 2026 (dosis y seguimiento),
 *     Valente 2026 (betabloqueadores) y Zakeri 2026 (comorbilidades, ejercicio).
 *   Solo el resumen: Vaduganathan 2022, EMPEROR-Preserved 2021, DELIVER 2022,
 *     FINEARTS-HF 2024, TOPCAT 2014, PRESERVE-HR 2021, STEP-HFpEF 2023, STEP-HFpEF DM
 *     2024, el análisis agrupado de semaglutida 2024 y SUMMIT 2025.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas. Que la guía quitó
 * la categoría «levemente reducida» y sus grados de recomendación se toman de Craciun.
 *
 * Diferencias entre fuentes:
 *   iSGLT2 y muerte cardiovascular: ningún ensayo dedicado la redujo por sí solo; el
 *     metanálisis de cinco ensayos sí (0,87), pero incluye fracción reducida.
 *   Obesidad: Craciun recoge que la guía ESC 2026 recomienda considerar los aGLP-1;
 *     Zakeri dice que aún no están en las guías que revisa. Se cuenta la más reciente.
 *   Betabloqueador: PRESERVE-HR es un ensayo de 52 personas elegidas porque su pulso no
 *     subía con el esfuerzo. No se generaliza.
 *
 * Cálculos propios. Metanálisis: 1 − 0,72 = 28 %; 1 − 0,87 = 13 %; 1 − 0,92 = 8 %.
 * SUMMIT: 15,3 − 9,9 = 5,4 puntos. Ismenia: 88 ÷ 1,56² = 36,2.
 */
import { CRACIUN, DELIVER, DUGGAN, EMPERORP, FINEARTS, PRESERVEHR, SEMA_AGRUPADO, STEP, STEP_DM, SUMMIT, TOPCAT, VADUGANATHAN, VALENTE, ZAKERI } from './fuentes.mjs';

export default {
  titulo: 'Tratamiento de la IC con FEVI preservada (y del antiguo rango levemente reducido): iSGLT2, ARM, diuréticos, comorbilidades y aGLP-1',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. En la lotería hay un premio mayor, y hay premios más pequeños que caen mucho más seguido. Casi nadie los presume, pero pagan el mercado. Con los medicamentos de hoy pasa igual, y quien mejor lo entendió fue una mujer que lleva cuarenta años vendiendo billetes.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar qué reduce de verdad cada tratamiento cuando la fracción de eyección está conservada, vigilarlos, y revisar los que sobran.',
  gancho: {
    titulo: '¿Y este me saca el mayor?',
    texto: 'Ismenia vende lotería en una esquina del centro de Ibagué. Tiene setenta y un años, pesa ochenta y ocho kilos y mide uno con cincuenta y seis. Su ecocardiograma dice 58 %. «Me dijeron que eso está bien», cuenta, y sin embargo hace un mes la hospitalizaron con agua en los pulmones. Toma enalapril, metoprolol y furosemida de ochenta. Le acaban de formular dos cosas más, y en la vitrina vio el afiche de una inyección para adelgazar. Pone las dos fórmulas nuevas sobre el mostrador, como quien extiende un billete. «Yo no compro sin saber qué juega. Dígame, de estos, ¿cuál me saca el mayor?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicion-correcta.webp', ancho: 1200, alto: 800,
      alt: 'Ilustración de una mujer sentada, con la espalda apoyada y el tensiómetro en el brazo.',
      pie: 'Detrás de un corazón tieso suele haber años de presión alta. Medirla bien sigue siendo parte del tratamiento.',
    },
    {
      tipo: 'revista', despuesDe: 1,
      src: '/img/clases/ventriculo-con-eyeccion-conservada.webp', ancho: 1400, alto: 858,
      credito: { fuente: 'Kurisu S, Fujiwara H. Cureus. 2026;18(9):e116676, figura 4', url: 'https://doi.org/10.7759/cureus.116676', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
      alt: 'Dos imágenes de ecografía del mismo corazón: en una la cavidad está llena y en la otra se ve mucho más pequeña.',
      pie: 'El mismo ventrículo lleno y después de exprimirse. La cavidad se achica mucho: expulsa el 70 % de lo que tenía. Es un hombre de 94 años que, aun así, tenía insuficiencia cardíaca. La fuerza para vaciar se ve en esta foto. Lo que le cuesta llenarse no.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/vena-cava-dilatada-con-eyeccion-conservada.webp', ancho: 796, alto: 724,
      credito: { fuente: 'Kurisu S, Fujiwara H. Cureus. 2026;18(9):e116676, figura 4', url: 'https://doi.org/10.7759/cureus.116676', licencia: 'CC BY 4.0', cambios: 'Recorte: panel C.' },
      alt: 'Dos ecografías de la vena cava, una al tomar aire y otra al soltarlo. En la segunda la vena se ve mucho más ancha.',
      pie: 'La vena que trae la sangre al corazón, en el mismo hombre de 94 años. Al soltar el aire mide 24 milímetros: está repleta, porque la sangre hace cola para entrar. Esta imagen explica para qué sirve el diurético. No dice cuánto dar: eso se decide con los síntomas, el peso y el riñón.',
    },
  ],
  activacion: [
    { pregunta: 'Si la fracción de eyección es normal, ¿qué es lo que falla?', respuesta: 'El llenado. El corazón exprime bien, pero está rígido y necesita más presión para recibir la sangre. Esa presión se devuelve hacia los pulmones.' },
    { pregunta: '¿Crees que un medicamento que evita hospitalizaciones también alarga la vida?', respuesta: 'No siempre. Son dos preguntas distintas, y cada estudio responde la suya. En esta clase vas a separarlas todo el tiempo.' },
  ],
  objetivos: [
    'Separar lo que reduce hospitalizaciones, lo que reduce muertes y lo que mejora los síntomas.',
    'Ubicar a una persona con fracción de 41 a 49 % según la clasificación actual.',
    'Vigilar un iSGLT2 y un antagonista mineralocorticoide en fracción conservada.',
    'Decir a quién se le probaron semaglutida y tirzepatida, y qué falta por saber.',
    'Reconocer medicamentos que sobran o que se pueden bajar.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Fracción conservada', definicion: 'De 50 % o más. El corazón expulsa bien, pero está rígido y se llena a presión [1].' },
    { icono: 'Split', termino: 'Fracción levemente reducida', definicion: 'Nombre antiguo del rango de 41 a 49 %. La guía europea de 2026 lo quitó y lo pasó a fracción reducida [1].' },
    { icono: 'Puzzle', termino: 'Comorbilidad', definicion: 'Otra enfermedad que camina al lado. Aquí muchas veces empuja la insuficiencia cardíaca: presión, peso, diabetes, riñón, ritmo.' },
    { icono: 'Users', termino: 'Obesidad', definicion: 'Índice de masa corporal de 30 o más. Es la condición con la que se probaron semaglutida y tirzepatida en esta enfermedad.' },
  ],
  mapa: {
    centro: 'Corazón tieso',
    ramas: [
      { titulo: 'Para casi todos', icono: 'ShieldCheck', nodos: ['iSGLT2', 'Antagonista mineralocorticoide', 'Diurético, lo justo'] },
      { titulo: 'Según la persona', icono: 'UserCheck', nodos: ['Obesidad: semaglutida o tirzepatida', 'Presión alta: lo que la controle', 'Fibrilación: anticoagular según el riesgo'] },
      { titulo: 'Sin receta', icono: 'Activity', nodos: ['Ejercicio', 'Peso', 'Vacunas'] },
      { titulo: 'Lo que se revisa', icono: 'Search', nodos: ['Betabloqueador sin motivo', 'Diurético de más', 'Antiinflamatorios'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un billete que nadie compraba',
      parrafos: [
        'Empiezas por el cincuenta y ocho. Su corazón exprime bien, le dices, pero no afloja. Años de presión alta lo engrosaron. Ahora, para que le entre la sangre hay que empujarla, y ese empujón se devuelve a los pulmones. **La fracción está bien. El corazón, no.**',
        'Ella entorna los ojos. ¿Y por qué nadie le había dado nada para eso? Porque durante mucho tiempo no hubo nada que mostrarle. Los medicamentos que salvaban vidas en el corazón flojo se probaron en el tieso, y los resultados fueron pobres o contradictorios. Eso cambió hace pocos años.',
        'Coges el billete que ella tiene prendido en la solapa y lo usas de tablero. El premio mayor es vivir más. La aproximación es no volver al hospital. Y el reintegro, subir la calle sin parar tres veces. **De cada medicamento hay que preguntar cuál de los tres paga.** Ninguno ha demostrado por sí solo, en un ensayo con personas como ella, que paga el mayor [1].',
        '«Entonces todos son chimbos», dice. Todo lo contrario. Con setenta y un años y una hospitalización hace un mes, no volver a urgencias es un premio grande. Lo que no se vale es venderle uno por otro.',
      ],
    },
    {
      titulo: 'La aproximación que cae seguido',
      parrafos: [
        'La primera fórmula nueva es empagliflozina. «Pero si yo no tengo azúcar», protesta. No importa. Le hace orinar un poco de glucosa y de sal, y le quita trabajo al corazón y al riñón. En el ensayo con personas parecidas, trece de cada cien murieron por el corazón o fueron hospitalizadas. Con placebo, diecisiete [2]. Con dapagliflozina salió casi calcado [3].',
        'Cuando se juntaron cinco ensayos, con veintidós mil personas, **la primera hospitalización bajó un veintiocho por ciento** [4]. Las muertes del corazón bajaron menos, un trece. Aquí hay una letra pequeña: en esa suma también entraron personas con el corazón flojo. Por eso le dices que la aproximación es segura, y que el mayor es posible, sin prometérselo.',
        'La dosis es de diez miligramos al día, la misma siempre. En el primer mes el riñón puede filtrar un poco menos, y hasta un treinta por ciento se acepta sin suspenderla [5]. Le adviertes lo que nadie le va a contar en la esquina. Puede dar hongos en los genitales. Y si un día vomita y no puede comer, ese día no se la toma y llama.',
        'Lo anota detrás de un billete vencido. Es su libreta.',
      ],
    },
    {
      titulo: 'La segunda fórmula y el potasio',
      parrafos: [
        'La segunda es finerenona. Pertenece a la misma familia de la espironolactona. En seis mil personas con fracción de cuarenta o más, los empeoramientos y las muertes del corazón bajaron un dieciséis por ciento. **Casi todo fue por menos empeoramientos. Las muertes no cambiaron de forma clara** [6].',
        'La espironolactona, más barata, también se probó. No alcanzó su meta principal. En lo que sí ayudó fue en las hospitalizaciones, a cambio del doble de potasio alto [7]. Es una opción razonable cuando la otra no se consigue o no se puede pagar. Se cuenta así, con la duda incluida.',
        'Miras el examen de Ismenia. Filtra cincuenta y dos. Con menos de sesenta, la finerenona se empieza en diez miligramos y la meta es veinte [5]. Su potasio está en cuatro con tres. Y toma enalapril, que también lo sube. ¿Qué falta en la fórmula? **La fecha del próximo examen.** La escribes tú y la llamas al consultorio: potasio y creatinina en la primera semana, y otra vez al mes.',
        'Le preguntas si usa sal «dietética». Usa. Se la recomendó una clienta. Esa sal es potasio en un salero, y se queda en la tienda.',
      ],
    },
    {
      titulo: 'Lo que sobra en la bolsa',
      parrafos: [
        'Hasta aquí todo ha sido agregar. Ahora le das la vuelta a la bolsa. Furosemida de ochenta, desde el hospital, y nadie la volvió a mirar. Ismenia se marea al levantarse del banquito y tiene la lengua seca. **El diurético se usa en la dosis más baja que la mantenga sin líquido** [5]. Quita el ahogo y no cambia el futuro. Y ahora entró otra pastilla que también hace orinar.',
        'Después, el metoprolol. ¿Para qué lo toma? «Para el corazón». Su pulso está en cincuenta y cuatro. En el corazón flojo es una de las cuatro familias. En el tieso no se recomienda por la insuficiencia misma, y hay señales de que podría aumentar las hospitalizaciones [8]. Tiene sentido si hay angina, una fibrilación auricular o una presión que no baja con otra cosa. Ella no tiene lo primero ni lo segundo, y su presión está bien.',
        'El corazón tieso no puede llenarse más, así que para subir una cuesta solo le queda latir más rápido. Si lo frenan, no hay de dónde. En un ensayo pequeño, con cincuenta y dos personas a las que el pulso no les subía, **quitarles el betabloqueador mejoró su capacidad de esfuerzo** [9].',
        'No se lo quitas. Un betabloqueador suspendido de golpe puede dar un susto. Le escribes a su médica dos preguntas: ¿para qué lo toma?, ¿se puede ir bajando? Contestó el mismo día. Bajaron los dos, por pasos.',
      ],
    },
    {
      titulo: 'El afiche de la vitrina',
      parrafos: [
        'Y queda la inyección. A Ismenia le da pena preguntar, así que señala el afiche con la boca. Índice de masa corporal, treinta y seis. En ella el peso empuja la enfermedad: más sangre que mover, más presión, grasa alrededor del corazón. **Tratar la obesidad es tratar el corazón.** No es vanidad.',
        'La semaglutida semanal se probó en quinientas personas con obesidad y el corazón tieso. En un año bajaron trece por ciento del peso, caminaron unos veinte metros más y se sintieron mejor [10]. Después se repitió con diabetes, con un efecto algo menor [11]. Esos ensayos no se hicieron para contar hospitalizaciones. Al reunirlos con otros hubo menos empeoramientos, y las muertes no cambiaron [12].',
        'La tirzepatida sí las contó. Diez de cada cien empeoraron o murieron por el corazón, frente a quince con placebo. Pero al mirar solo las muertes, fueron ocho personas con el medicamento y cinco sin él [13]. Son tan pocas que no dicen nada, ni a favor ni en contra. Hay que esperar más estudios.',
        'La guía europea de 2026 dice que se deben considerar con un índice de treinta o más y síntomas, para el peso, el esfuerzo y la calidad de vida [1]. Fuera de ahí nadie sabe. Le hablas de las náuseas, de la vesícula y del músculo que también se va si no se come proteína y no se hace fuerza. Y del precio, porque es un tratamiento para largo. «Esa la pienso», dice. Es una buena respuesta.',
      ],
    },
    {
      titulo: 'Juega hoy',
      parrafos: [
        'Mientras tanto llega Evelia, su compañera de la otra esquina. Oyó «fracción» y saca su propio examen: cuarenta y cuatro. ¿También es tiesa? Hace unos años le habrían dicho «levemente reducida», ni una cosa ni la otra. **Desde la guía europea de 2026, menos de cincuenta es fracción reducida, y le tocan las cuatro familias** [1]. Mismo andén, misma edad, otra lista. A ella el betabloqueador no se le quita.',
        'Ismenia volvió a los tres meses. Potasio en cuatro con ocho, sin sustos. Furosemida de cuarenta. Le habían ajustado la presión y estaba caminando veinte minutos por la mañana, porque el ejercicio también mejora los días de quien tiene el corazón tieso [14]. No había vuelto al hospital.',
        'Sobre la inyección, lo habló con su médica. Decidieron esperar seis meses, por el bolsillo. Está escrito como pendiente, con fecha.',
        'Antes de irse arranca una fracción de billete y te la deja en el mostrador. Termina en cincuenta y ocho. «El mayor no se lo aseguro», dice, ya desde la puerta. «Pero ese número a mí me viene cumpliendo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Un mismo medicamento, tres premios',
      alt: 'Los iSGLT2 bajaron 28 % la primera hospitalización, 13 % la muerte cardiovascular y 8 % la muerte por cualquier causa.',
      eje: 'Cuánto bajó cada riesgo con un iSGLT2, en %',
      barras: [
        { etiqueta: 'Primera hospitalización', valor: 28, rotulo: '28 %', tono: 'bien' },
        { etiqueta: 'Muerte cardiovascular', valor: 13, rotulo: '13 %', tono: 'normal' },
        { etiqueta: 'Muerte por cualquier causa', valor: 8, rotulo: '8 %', tono: 'normal' },
      ],
      nota: 'Son cinco ensayos reunidos, con todas las fracciones de eyección. En los dos hechos solo con fracción mayor de 40 %, la muerte cardiovascular no bajó de forma demostrada.',
      fuente: 'referencias 2 a 4.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué paga cada uno en fracción conservada',
      alt: 'iSGLT2 y finerenona reducen empeoramientos; semaglutida y tirzepatida mejoran síntomas en personas con obesidad; ninguno ha demostrado por sí solo reducir la muerte.',
      columnas: ['Tratamiento', 'Menos hospitalizaciones o empeoramientos', 'Menos muertes', 'Se probó en'],
      filas: [
        ['iSGLT2', 'Sí', 'No en los ensayos dedicados; sí, poco, al sumarlos todos', 'Con diabetes y sin ella'],
        ['Finerenona', 'Sí', 'No demostrado', 'Fracción de 40 % o más'],
        ['Espironolactona', 'Quizás: no cumplió su meta principal', 'No demostrado', 'Fracción de 45 % o más'],
        ['Semaglutida', 'Señal en un análisis reunido', 'No demostrado', 'Solo con obesidad; mejora síntomas y esfuerzo'],
        ['Tirzepatida', 'Sí, en un ensayo con pocos eventos', 'No se sabe', 'Solo con obesidad y fracción de 50 % o más'],
        ['Furosemida', 'Alivia el líquido', 'No', 'Quien tiene congestión'],
      ],
      nota: 'Los inhibidores de la ECA, los ARA-II y sacubitrilo/valsartán pueden usarse aquí para la presión. Por la insuficiencia cardíaca sola, la recomendación es débil.',
      fuente: 'referencias 1 a 7 y 10 a 13.',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Lo que empuja al corazón tieso de Ismenia',
      alt: 'La presión alta, el peso, el riñón y un pulso frenado empujan la presión hacia los pulmones.',
      origen: 'Corazón que exprime bien y no afloja',
      nodos: [
        { dibujo: 'vaso', titulo: 'Presión alta', efecto: 'Engrosa la pared', texto: 'Se controla con lo que mejor la baje.', tono: 'alerta' },
        { dibujo: 'grasa', titulo: 'Obesidad', efecto: 'Más sangre que mover', texto: 'Ejercicio, alimentación y, si cabe, un aGLP-1.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Riñón cansado', efecto: 'Retiene sal', texto: 'El iSGLT2 le ayuda. El potasio se vigila.', tono: 'alerta' },
        { dibujo: 'corazon', titulo: 'Pulso frenado', efecto: 'No alcanza en la cuesta', texto: 'El betabloqueador necesita un motivo propio.', tono: 'alerta' },
      ],
      resultado: 'La presión se devuelve a los pulmones y falta el aire. Quitar un empujón también es tratar.',
      fuente: 'referencias 1, 8, 9 y 14; caso inventado.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'idea',
      titulo: 'Antes de sumar, pregunta qué paga',
      texto: 'De cada medicamento, di en voz alta si reduce hospitalizaciones, muertes o síntomas, y en quién se probó. Si no puedes completar la frase, todavía no lo recomiendes.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre con fracción de 62 % te pregunta si la dapagliflozina le va a alargar la vida. ¿Qué respuesta es más fiel a los estudios?',
      opciones: [
        { texto: 'Sí: en personas como usted redujo las muertes en más de una cuarta parte.', correcta: false, retro: 'Esa cifra es la de hospitalizaciones [4]. Cambiar una por otra es la confusión más común en este tema.' },
        { texto: 'Le baja el riesgo de hospitalizarse; que alargue la vida no está demostrado.', correcta: true, retro: 'Correcto. Si quiere más detalle: al sumar todos los ensayos hay una reducción pequeña de muertes, pero con todo tipo de corazones.' },
        { texto: 'No: solo sirve si además tiene diabetes, porque es para el azúcar.', correcta: false, retro: 'Los ensayos incluyeron personas con diabetes y sin ella, y a los dos grupos les sirvió.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 5,
      pregunta: 'Mujer de 78 años, fracción de 60 %, carvedilol desde hace ocho años «por prevención». Pulso de 52, se cansa en la primera cuadra. Sin angina ni arritmias, y con la presión en 118. ¿Qué haces?',
      opciones: [
        { texto: 'Le explicas que no lo necesita y que lo suspenda desde mañana.', correcta: false, retro: 'La pregunta es buena y la forma no. Suspenderlo de golpe puede acelerar el pulso y subir la presión.' },
        { texto: 'Lo dejas igual: es una de las cuatro familias de la insuficiencia cardíaca.', correcta: false, retro: 'Lo es en fracción reducida. En la conservada necesita otro motivo [8], y ella no lo tiene.' },
        { texto: 'Le preguntas a quien lo formula por el motivo y si se puede bajar por pasos.', correcta: true, retro: 'Eso es. Llevas el pulso, el síntoma y la fracción. Con esos tres datos la conversación dura dos minutos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la finerenona', texto: 'Mira sus interacciones y qué se hace cuando sube el potasio. Es lo que más te van a preguntar.', boton: 'Ver finerenona', ruta: '/vademecum/finerenona' },
    { titulo: 'El peso como tratamiento', texto: 'Este caso clínico trabaja la obesidad con la misma pregunta de Ismenia: qué se gana y qué cuesta.', boton: 'Ver el caso de obesidad', ruta: '/casos-clinicos/obesidad' },
  ],
  ejemploResuelto: {
    titulo: 'Finerenona de veinte, con filtración de 41',
    enunciado: 'Un hombre de 73 años, fracción de 55 %, índice de masa corporal de 28 y sin diabetes, trae una fórmula nueva: finerenona 20 mg al día. Ya toma dapagliflozina 10 mg, losartán 100 mg y espironolactona 25 mg. Filtración de 41, potasio de 4,9 y creatinina estable. Pregunta también por la semaglutida, «la del corazón».',
    pasos: [
      { titulo: 'Busca lo repetido', accion: 'Espironolactona y finerenona son la misma familia.', porque: 'Juntas no suman beneficio, suman potasio [5]. Hay que saber si la nueva reemplaza a la vieja o si alguien no la vio.' },
      { titulo: 'Compara la dosis con el riñón', accion: 'Con filtración de 25 a 59, se empieza con 10 mg.', porque: 'Los 20 mg de inicio son para filtración de 60 o más [5].' },
      { titulo: 'Mira el potasio', accion: '4,9 permite empezar, pero cerca del límite.', porque: 'Además toma losartán, que también lo sube. El examen de la primera semana no se puede saltar.' },
      { titulo: 'Contesta lo de la semaglutida', accion: 'Con un índice de 28, no se ha probado para esta enfermedad.', porque: 'Los ensayos exigieron 30 o más [10]. Decir «no se sabe» es la respuesta correcta.' },
      { titulo: 'Llama', accion: 'Propones suspender la espironolactona, empezar con 10 mg y fijar el examen.', porque: 'Tres datos y una propuesta. Quien formula decide.' },
    ],
    conclusion: 'La idea de la fórmula es buena. Tenía una duplicidad, una dosis alta para ese riñón y ninguna fecha de control.',
  },
  practica: {
    titulo: 'Tres billetes para revisar',
    objetivo: [2, 3, 4],
    enunciado: 'Tres personas con síntomas y fracción medida este mes. Una: mujer de 66 años, 47 %, presión de 128, toma solo furosemida. Dos: hombre de 70 años, 61 %, índice de 34, ya con empagliflozina y finerenona, sin hospitalizaciones, se ahoga en un piso de escaleras. Tres: mujer de 80 años, 56 %, índice de 23, muy delgada de piernas; su hijo quiere tirzepatida «porque es para el corazón». Creatinina normal en los tres.',
    preguntas: ['¿Qué tratamiento le falta a la primera, y por qué?', '¿Qué se puede discutir con el segundo, y qué le prometes?', '¿Qué le contestas al hijo de la tercera?'],
    pistas: ['Cuarenta y siete es menos de cincuenta.', '¿Qué premio paga la inyección en el segundo?', 'Fíjate en el índice y en las piernas de la tercera.'],
    solucion: [
      'A la primera le faltan las cuatro familias. Con 47 % hoy se clasifica como reducida [1]. Se propone empezar, no solo dejarle el diurético.',
      'Con el segundo se discuten semaglutida o tirzepatida: índice de 34 y síntomas. Le prometes mejores días y menos peso. No le prometes más años.',
      'Al hijo le dices que no. Se probó en personas con obesidad, y su mamá pesa poco y ha perdido músculo. Adelgazar podría debilitarla más.',
      'A la tercera sí le puede servir un iSGLT2 y un plan de fuerza y alimentación. Es una respuesta mejor que un no a secas.',
    ],
  },
  caso: {
    titulo: 'Potasio de 5,7',
    objetivo: [3],
    contexto: 'Una mujer de 75 años con fracción de 57 % empezó finerenona de 20 mg hace seis semanas. Filtraba 63 y tenía el potasio en 4,6. Hoy el potasio está en 5,7 y filtra 55. Se siente bien. Hace diez días compró diclofenaco para la rodilla. La muestra no salió hemolizada.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Avisar hoy, quitar el diclofenaco, bajar la finerenona a la mitad y repetir el potasio.', correcta: true, retro: 'Correcto. Por encima de 5,5 la dosis se reduce a la mitad [5], y el antiinflamatorio es la causa que se puede quitar. El examen se repite en pocos días.' },
      { texto: 'Suspender la finerenona para siempre, porque quedó demostrado que no la tolera.', correcta: false, retro: 'Perdería un tratamiento útil por culpa de otro medicamento. Primero se quita el antiinflamatorio y se ajusta.' },
      { texto: 'Seguir igual y repetir el examen en el control de los tres meses, ya que se siente bien.', correcta: false, retro: 'El potasio alto no avisa. Se puede sentir perfecta hasta el día de la arritmia. Tres meses es demasiado.' },
      { texto: 'Doblarle la furosemida para que bote el potasio, y mantener lo demás igual.', correcta: false, retro: 'Podría secarla y dañarle más el riñón, y la causa seguiría en su mesa de noche.' },
    ],
  },
  errores: [
    { error: 'Decir que todo está bien porque la fracción es de 58 %.', correccion: 'La fracción mide cómo se vacía el corazón. El problema aquí es cómo se llena [1].' },
    { error: 'Contar «28 % menos hospitalizaciones» como «28 % menos muertes».', correccion: 'Son resultados distintos. En fracción conservada, la muerte no ha bajado en ningún ensayo por separado [1].' },
    { error: 'Tratar una fracción de 45 % como si fuera conservada.', correccion: 'La guía europea de 2026 la llama reducida. Le corresponden las cuatro familias [1].' },
    { error: 'Ofrecer semaglutida «para el corazón» a alguien sin obesidad.', correccion: 'En esta enfermedad solo se probó con un índice de 30 o más [10,13].' },
    { error: 'Dejar para siempre la furosemida con la que salió del hospital.', correccion: 'Se busca la dosis más baja que la mantenga sin líquido, y se revisa al agregar un iSGLT2 [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué reducen los iSGLT2 en fracción conservada?', respuesta: 'Las hospitalizaciones. En los ensayos dedicados la muerte cardiovascular no bajó de forma demostrada; al sumar todos los ensayos hubo una reducción pequeña.' },
    { objetivo: 2, pregunta: 'Fracción de 43 %. ¿Cómo se clasifica y qué implica?', respuesta: 'Reducida, según la guía europea de 2026. Implica proponer las cuatro familias, incluido el betabloqueador.' },
    { objetivo: 3, pregunta: '¿Con qué dosis de finerenona se empieza si la filtración es de 38, y qué se vigila?', respuesta: 'Con 10 mg al día y meta de 20. Se vigilan potasio y función renal en la primera semana, y de nuevo a las cuatro semanas.' },
    { objetivo: 4, pregunta: '¿A quién se le probó la tirzepatida en insuficiencia cardíaca, y qué no se sabe?', respuesta: 'A personas con fracción de 50 % o más y obesidad. No se sabe si cambia las muertes: hubo muy pocas.' },
    { objetivo: 5, pregunta: '¿Cuándo tiene sentido un betabloqueador en fracción conservada?', respuesta: 'Cuando hay otro motivo: angina, fibrilación auricular o una presión que lo necesite, por ejemplo. Sin motivo, se pregunta si se puede retirar por pasos.' },
  ],
  resumen: [
    'El corazón tieso exprime bien y se llena mal. La fracción normal no lo descarta.',
    'iSGLT2 y antagonista mineralocorticoide evitan hospitalizaciones. El premio mayor sigue sin demostrarse.',
    'Menos de 50 % es fracción reducida desde la guía europea de 2026 [1].',
    'Semaglutida y tirzepatida mejoran los días de quien tiene obesidad. Fuera de ahí no se han probado.',
    'Revisar lo que sobra también es tratar: diurético de más y betabloqueador sin motivo.',
  ],
  referencias: [CRACIUN, EMPERORP, DELIVER, VADUGANATHAN, DUGGAN, FINEARTS, TOPCAT, VALENTE, PRESERVEHR, STEP, STEP_DM, SEMA_AGRUPADO, SUMMIT, ZAKERI],
  keywords: ['FEVI preservada', 'FEVI levemente reducida', 'empagliflozina', 'dapagliflozina', 'finerenona', 'espironolactona', 'semaglutida e insuficiencia cardíaca', 'tirzepatida e insuficiencia cardíaca', 'betabloqueador en FEVI preservada', 'obesidad', 'potasio'],
};
