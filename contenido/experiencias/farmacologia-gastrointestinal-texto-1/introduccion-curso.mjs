/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guía ACG 2022 (señales de alarma, prueba de ocho semanas),
 *     Machado-Alba 2013 (uso en Colombia), Romano 2025, Beers 2023 (fila de
 *     antiinflamatorios), Wu 2026 y Takeda 2020 (casos de las imágenes);
 *   resumen: Sperber 2021, Machado-Alba 2014, Tandun 2019 y Rostom 2002.
 *
 * Cálculo propio: 26.211 / 113.560 = 23,1 %, casi una de cada cuatro. Los
 * datos colombianos son de octubre de 2010 y de un hospital de Pereira: la
 * clase dice la fecha porque no hay una cifra nacional más reciente abierta.
 *
 * Romano 2025 no fue aleatorizado y Tandun 2019 comparó hogares: se dice.
 */
import {
  ACG, BEERS, CASTRO, MACHADO13, MACHADO14, ROMANO, ROSTOM, SPERBER, TAKEDA20, TANDUN,
  WU,
} from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: el QF frente a la farmacoterapia digestiva',
  estiloCitas: 'vancouver',
  duracion: 22,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Vamos a hablar de lo que se vende todos los días sin que nadie levante la vista: la pastilla para la agriera, el sobre para el estómago, el remedio para «la gastritis». Hoy no necesitas saber nada de memoria. Basta con que hayas estado alguna vez al lado de un mostrador.',
  },
  objetivo: 'Al final vas a poder escuchar un «deme algo para el estómago» y saber, con tres preguntas, si lo que sigue es un remedio, una consulta o una urgencia.',
  gancho: {
    titulo: 'Lo mismo de siempre',
    texto: 'Doña Dora hornea almojábanas en Duitama desde las dos de la mañana. Tiene 58 años, las manos quemadas por las latas y una frase que la farmacia ya se sabe: «Deme lo mismo de siempre, para la agriera». Lo mismo de siempre es una caja de omeprazol. Lleva dos años comprándola. Hoy llega más pálida y se apoya en el mostrador mientras busca los billetes. La auxiliar ya tiene la caja en la mano. El químico farmacéutico, desde atrás, hace una pregunta que nadie le había hecho: «¿Y usted qué se toma para las manos?».',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/recursos/medicamentos-1280.webp',
      ancho: 1280,
      alto: 543,
      alt: 'Farmacéutico de bata blanca lee una caja de medicamento frente a un estante lleno de cajas.',
      pie: 'Antes de entregar la caja hay un momento para preguntar. De eso trata este curso.',
    },
    {
      tipo: 'revista',
      despuesDe: 1,
      src: '/img/clases/esofagitis-leve-en-endoscopia.webp',
      ancho: 637,
      alto: 482,
      alt: 'Endoscopia del final del esófago: sobre la mucosa rosada se ven líneas rojas alargadas que suben desde la unión con el estómago.',
      pie: 'Así se ve por dentro una agriera que dejó marca. Son erosiones del esófago, vistas por endoscopia y clasificadas como grado B [4]. Desde el mostrador no se ven, y muchas personas con las mismas molestias no las tienen.',
      credito: {
        fuente: 'Takeda T, Asaoka D, Abe D, et al. BMC Gastroenterol. 2020;20:356, figura 3',
        url: 'https://doi.org/10.1186/s12876-020-01511-9',
        licencia: 'CC BY 4.0',
        cambios: 'Recorte: se muestra solo el panel a, con luz blanca.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 3,
      src: '/img/clases/ulcera-de-estomago-con-base-amarilla.webp',
      ancho: 1400,
      alto: 1252,
      alt: 'Endoscopia del estómago: una herida ovalada con el fondo blanco amarillento, rodeada de mucosa roja e hinchada.',
      pie: 'Una úlcera de casi un centímetro en el estómago de un hombre de 61 años. Llegó a urgencias después de tres días de vómito con sangre y heces negras, con la hemoglobina en 6,8 [8]. No es doña Dora, pero es lo que su palidez obliga a pensar.',
      credito: {
        fuente: 'Wu D, Wei H, Sun DY, et al. Medicine (Baltimore). 2026;105(40):e50817, figura 1',
        url: 'https://doi.org/10.1097/MD.0000000000050817',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
  ],

  activacion: [
    { pregunta: 'De cada cien personas adultas, ¿cuántas crees que viven con algún trastorno digestivo funcional, de los que dan molestias sin una herida que se vea?', respuesta: 'Cerca de cuarenta, según una encuesta por internet en decenas de países [3]. Por eso el mostrador nunca descansa de este tema.' },
    { pregunta: 'Piensa en la última persona que te pidió «algo para el estómago». ¿Qué te habría gustado preguntarle?', respuesta: 'Guarda tu respuesta. En la tercera parte vas a encontrar tres preguntas cortas y podrás comparar.' },
  ],

  objetivos: [
    'Reconocer cuándo una molestia digestiva puede manejarse en la farmacia y cuándo debe remitirse.',
    'Hacer las tres preguntas que separan una venta de una atención farmacéutica.',
    'Explicar con datos por qué importa que el químico farmacéutico revise los antisecretores.',
    'Ubicar cada tema del curso dentro del recorrido de las cinco unidades.',
  ],

  conceptos: [
    { icono: 'Pill', termino: 'Antisecretor', definicion: 'Medicamento que hace que el estómago fabrique menos ácido. El omeprazol es el más conocido: en un registro colombiano fue casi el 98 % de los que se despacharon de su grupo [1].' },
    { icono: 'AlertTriangle', termino: 'Señal de alarma', definicion: 'Dato que obliga a mirar por dentro antes de seguir tratando. Entre ellos están el sangrado, la dificultad para tragar, la pérdida de peso, el vómito y la anemia [2].' },
    { icono: 'ClipboardCheck', termino: 'Indicación', definicion: 'La razón por la que alguien toma un medicamento hoy. No es la razón por la que empezó hace cinco años.' },
    { icono: 'RefreshCw', termino: 'Deprescribir', definicion: 'Bajar o suspender un medicamento que ya no hace falta, con un plan y con seguimiento. No es abandonar el tratamiento.' },
  ],

  mapa: {
    centro: 'El QF y el aparato digestivo',
    ramas: [
      { titulo: 'Escuchar', icono: 'Search', nodos: ['Desde cuándo', 'Qué más toma', 'Señales de alarma'] },
      { titulo: 'Decidir', icono: 'Route', nodos: ['Alivio corto', 'Consulta', 'Urgencias'] },
      { titulo: 'Revisar', icono: 'ClipboardCheck', nodos: ['Indicación vigente', 'Dosis y hora', 'Interacciones'] },
      { titulo: 'Aprender', icono: 'BookOpen', nodos: ['Ácido y seguridad', 'Reflujo y úlcera', 'Motilidad', 'Intestino inflamado', 'Hígado y páncreas'] },
    ],
  },

  secciones: [
    {
      titulo: 'Una molestia que cabe en cualquier fila',
      parrafos: [
        'Párate un sábado al lado de la caja y cuenta. El que pide un sobre efervescente porque anoche hubo asado. La señora de la gastritis. El muchacho que lleva tres días sin ir al baño y se ríe para no contarlo. El estómago es uno de los motivos más comunes para entrar a una farmacia, y también uno de los que menos se explican.',
        'No es solo una impresión. Un estudio encuestó a más de 73.000 adultos en 33 países, con investigadores de Colombia en el equipo. Por internet, cuatro de cada diez cumplían los criterios de algún trastorno digestivo funcional. En las entrevistas casa a casa fueron dos de cada diez [3]. La cifra cambia con la forma de preguntar. La conclusión no: es muchísima gente.',
        'Funcional quiere decir que molesta de verdad, aunque el examen salga limpio. Y ahí empieza el trabajo fino. La misma queja, «me arde aquí», puede venir de un esófago irritado, de una herida que sangra o de un cuerpo sano que cenó tarde. **La palabra que usa la persona no te dice cuál de las tres es.**',
        'Doña Dora dice «agriera». Lo ha dicho igual durante dos años. Lo que cambió no fue la palabra. Fue el color de su cara.',
      ],
    },
    {
      titulo: 'La caja que nadie revisa',
      parrafos: [
        'Hay un medicamento que se volvió paisaje. En octubre de 2010, un grupo de la Universidad Tecnológica de Pereira miró lo que se despachó en un solo mes a afiliados del sistema de salud colombiano. Encontró 113.560 fórmulas de la familia del omeprazol [1].',
        'Después revisaron para qué era cada una. En casi una de cada cuatro no apareció ninguna razón que la justificara. Y al sumar los costos, lo injustificado pesaba más que lo justificado: unos 2,2 millones de dólares al año contra 1,6 [1]. Son datos viejos y salieron de registros, no de conversaciones con la gente. Aun así, son los que tenemos de casa.',
        'Hay un dato más reciente que apunta al mismo lado. En 2017 buscaron a las personas que tomaban quince medicamentos o más. Casi nueve de cada diez llevaban en la lista uno para el estómago [5].',
        'En el hospital pasó algo parecido. En una institución de tercer nivel siguieron a 778 personas hospitalizadas que recibían un antiulceroso. En casi la mitad, la fórmula no tenía justificación [6].',
        '¿Cómo se llega ahí? Sin mala intención. Alguien lo formula por dos semanas para acompañar un antiinflamatorio. El dolor se va, el antiinflamatorio se suspende y la cápsula de la mañana se queda. Pasan los años y ya nadie recuerda quién la puso. A ese olvido le vamos a dedicar varias clases.',
        'También existe el olvido contrario, y es más peligroso. La persona que sí necesita protección y no la tiene. Quédate con esa idea, porque nos devuelve al mostrador de Duitama.',
      ],
    },
    {
      titulo: 'Tres preguntas antes de la caja',
      parrafos: [
        'La primera es **desde cuándo**. Una agriera de tres días después de un matrimonio no es lo mismo que una de dos años. Para la molestia típica y sin señales de alarma, la guía del Colegio Americano de Gastroenterología propone un ciclo de ocho semanas y después intentar suspender [2]. Dos años de cajas compradas por cuenta propia ya son una conversación pendiente.',
        'La segunda es **qué más se toma**. Aquí hay que preguntar con nombres y con partes del cuerpo, porque mucha gente no cuenta como medicamento lo que compra sin fórmula. «¿Qué se toma para el dolor?». «¿Y para las rodillas?». «¿Algo para el corazón?». Los antiinflamatorios como el naproxeno pueden abrir úlceras que sangran. El riesgo crece después de los 75 años, y también si se mezclan con anticoagulantes, antiplaquetarios o corticoides [7].',
        'La tercera es la que más pena da: **¿ha notado algo raro al ir al baño?**. Heces negras y pegajosas, como alquitrán, o vómito con sangre, son sangrado hasta que se demuestre lo contrario. La guía incluye el sangrado, la anemia, la pérdida de peso, el vómito y la dificultad para tragar entre los motivos para hacer una endoscopia pronto [2].',
        'Fíjate en que ninguna de las tres suena a interrogatorio. Caben en el tiempo que tarda el datáfono. Y si alguna respuesta enciende la luz roja, ya no estás vendiendo: estás remitiendo.',
      ],
    },
    {
      titulo: '¿De verdad cambia algo que estés tú?',
      parrafos: [
        'Es una pregunta justa. Tal vez la persona va a comprar la caja de todos modos, en la esquina siguiente.',
        'En Portugal lo pusieron a prueba. Farmacias de barrio y médicos de familia trabajaron juntos con 166 personas de unos 74 años, que llevaban en promedio más de diez años con un antisecretor. En un grupo, el farmacéutico revisaba la razón, conversaba y le proponía un plan al médico. En el otro, todo siguió como siempre. A los tres meses, **la mitad del primer grupo había bajado o suspendido el medicamento**. En el otro lo hizo una de cada veinte [9].',
        'No fue un sorteo, así que los grupos podían ser distintos desde el principio. Pero la diferencia es difícil de ignorar. En un hogar de personas mayores en Canadá ocurrió algo parecido con una orden liderada por el farmacéutico: 83 % contra 42 % [10].',
        'Y al revés también funciona. Cuando alguien necesita un antiinflamatorio por mucho tiempo, sumar un protector baja el riesgo de úlcera. Una revisión Cochrane calculó una reducción del 60 % con la familia del omeprazol [11]. A veces tu mejor aporte es pedir que se quite una pastilla. Otras veces es pedir que se ponga.',
      ],
    },
    {
      titulo: 'El camino que empieza hoy',
      parrafos: [
        'El curso tiene cinco unidades y se recorre casi en el orden en que baja un bocado. La primera se queda con el ácido: cómo se fabrica, con qué se frena, qué tan seguro es frenarlo por años y cómo se retira. La segunda lleva esas herramientas a las enfermedades: el reflujo, la úlcera y la bacteria que vive en el estómago.',
        'La tercera trata del movimiento. Lo que va muy lento, lo que va muy rápido y lo que se devuelve en forma de náusea. La cuarta entra al intestino inflamado, donde los medicamentos son más fuertes y el seguimiento lo es todo. La quinta visita a los vecinos: el hígado y el páncreas.',
        'En cada clase va a haber alguien con nombre, un problema y una decisión. Puedes escucharla en el bus. Lo que se ve en una imagen también se cuenta con palabras.',
        '**Y ahora, doña Dora.** A la pregunta por las manos contestó que se tomaba un naproxeno por la mañana y otro por la noche, desde que empezó el dolor en los dedos. Que se lo recomendó una vecina. Que eso no lo había dicho porque «eso es para la artritis, no para el estómago». Y a la tercera pregunta se quedó callada. Llevaba cuatro días con las heces negras. Pensó que era por la mora.',
        'La caja se quedó en el mostrador. El químico farmacéutico la sentó, llamó a la hija y le explicó, sin asustarla, que eso se veía hoy mismo en urgencias. Le escribió en un papel lo que tomaba y desde cuándo, para que nadie tuviera que adivinarlo. El omeprazol no era el error. El error era que nadie había juntado las dos cajas.',
        'No todo naproxeno termina así, y tampoco se trata de asustar. En un año de uso continuo, entre dos y cuatro de cada cien personas tienen una úlcera, un sangrado o una perforación por los antiinflamatorios [7]. Parece poco hasta que piensas en cuántas cajas salen de tu farmacia cada semana. Doña Dora era una de esas cuatro. Y alguien le hizo la pregunta a tiempo.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'grafico',
      despuesDe: 2,
      titulo: 'Lo que se despachó en un mes y lo que tenía una razón',
      alt: 'Gráfico de barras: de 113.560 fórmulas de antisecretores en Colombia en octubre de 2010, 76,9 por ciento tenían justificación y 23,1 por ciento no.',
      eje: 'Porcentaje de las fórmulas',
      barras: [
        { etiqueta: 'Con una razón registrada', valor: 76.9, rotulo: '76,9 % (87.349)', tono: 'bien' },
        { etiqueta: 'Sin una razón registrada', valor: 23.1, rotulo: '23,1 % (26.211)', tono: 'alerta' },
      ],
      nota: 'La justificación se dedujo de los otros medicamentos despachados, no de la historia clínica. Puede haber razones que no quedaron en el registro.',
      fuente: 'Machado-Alba y colaboradores, 2013 [1].',
    },
    {
      tipo: 'flujo',
      despuesDe: 3,
      titulo: '«Deme algo para el estómago»: qué sigue',
      alt: 'Flujo de tres preguntas: señales de alarma, uso de antiinflamatorios u otros medicamentos de riesgo y duración de la molestia, con la acción para cada respuesta.',
      preguntas: [
        { pregunta: '¿Hay heces negras, vómito con sangre, palidez, dificultad para tragar o pérdida de peso?', respuestas: [
          { cuando: 'Sangrado o palidez con mareo', hacer: 'Urgencias hoy. No la dejes ir sola y escribe lo que toma.', tono: 'alto' },
          { cuando: 'Otra señal de alarma', hacer: 'Cita médica pronto: puede necesitar endoscopia [2].', tono: 'alerta' },
          { cuando: 'Ninguna', hacer: 'Sigue con la otra pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma antiinflamatorios, aspirina, anticoagulantes o corticoides?', respuestas: [
          { cuando: 'Sí', hacer: 'No lo trates como una agriera cualquiera. Revisa si necesita el antiinflamatorio y si necesita protección [7].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue con la última pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Desde cuándo le pasa?', respuestas: [
          { cuando: 'Días, y con un motivo claro', hacer: 'Alivio corto y consejos. Dile cuándo volver.', tono: 'bien' },
          { cuando: 'Semanas o meses, o vuelve siempre', hacer: 'Consulta médica. Mientras tanto, una dosis correcta y con fecha de revisión.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es una ayuda para conversar. No reemplaza la valoración médica ni el protocolo de tu institución.',
    },
    {
      tipo: 'clave',
      variante: 'idea',
      despuesDe: 4,
      titulo: 'Lo que hay que llevarse',
      texto: 'Pregunta por el dolor con partes del cuerpo: «¿qué se toma para las rodillas, para las manos, para la cabeza?». Lo que se compra sin fórmula casi nunca aparece si preguntas «¿toma algún medicamento?».',
    },
    {
      tipo: 'tabla',
      despuesDe: 5,
      titulo: 'Las cinco unidades del curso',
      alt: 'Tabla con las cinco unidades del curso, la pregunta que responde cada una y a quién vas a poder ayudar.',
      columnas: ['Unidad', 'La pregunta que responde', 'A quién te sirve para ayudar'],
      filas: [
        ['1. El ácido y sus medicamentos', '¿Cómo se frena el ácido y cuándo hay que dejar de frenarlo?', 'A quien lleva años con un antisecretor'],
        ['2. Reflujo, úlcera y Helicobacter pylori', '¿Qué tratamiento, cuánto tiempo y cómo se confirma?', 'A quien le arde o sangra'],
        ['3. Motilidad', '¿Qué hacer con lo que va lento, rápido o se devuelve?', 'A quien no va al baño, va demasiado o vomita'],
        ['4. Enfermedad inflamatoria intestinal', '¿Cómo se cuida un tratamiento que baja las defensas?', 'A quien vive con colitis o enfermedad de Crohn'],
        ['5. Hígado y páncreas', '¿Qué cambia cuando esos órganos fallan?', 'A quien tiene cirrosis, hepatitis o mala digestión'],
      ],
    },
  ],

  pausas: [
    {
      despuesDe: 2,
      objetivo: 3,
      pregunta: 'Un gerente te dice: «Eso de revisar el omeprazol es perder el tiempo». ¿Qué dato colombiano responde mejor?',
      opciones: [
        { texto: 'Que el omeprazol es un medicamento peligroso y debería venderse solo con fórmula.', correcta: false, retro: 'El estudio no dice eso. Muestra uso sin una razón registrada, que es otra cosa. Exagerar el riesgo te quita autoridad.' },
        { texto: 'Que casi una de cada cuatro fórmulas de un mes no tenía una razón registrada, y eso costaba más que lo justificado.', correcta: true, retro: 'Es un dato de aquí, con número y con costo. Aclara también que es de 2010 y que salió de registros.' },
        { texto: 'Que cuatro de cada diez personas tienen algún trastorno digestivo y por eso todas lo necesitan.', correcta: false, retro: 'Que haya muchas molestias no significa que todas se traten con un antisecretor. Ese es el salto que hay que evitar.' },
      ],
    },
    {
      despuesDe: 3,
      objetivo: [1, 2],
      pregunta: 'Un hombre de 70 años compra naproxeno para la rodilla y te pide además «algo suave para la acidez». Se ve bien. ¿Por dónde empiezas?',
      opciones: [
        { texto: 'Le entregas un antiácido: es barato, es suave y no pidió nada más.', correcta: false, retro: 'Quizá el alivio llegue, pero taparía una señal. Falta saber si hay sangrado y desde cuándo toma el naproxeno.' },
        { texto: 'Le dices que suspenda el naproxeno de inmediato y que compre omeprazol.', correcta: false, retro: 'Puede que haya que llegar ahí, pero todavía no sabes si hay sangrado, por qué lo toma ni quién lo formuló.' },
        { texto: 'Le preguntas por heces negras o vómito, desde cuándo toma el naproxeno y qué más usa.', correcta: true, retro: 'Primero la luz roja, después el contexto. Con esas respuestas sabrás si es urgencia, consulta o ajuste.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 2, titulo: 'Conoce al protagonista de la unidad', texto: 'Mira en el vademécum para qué está indicado el omeprazol, en qué dosis y por cuánto tiempo.', boton: 'Ver omeprazol', ruta: '/vademecum/omeprazol' },
    { titulo: 'Practica con un paciente', texto: 'Una persona llega con ardor y regurgitación. Decide qué preguntar y qué hacer.', boton: 'Resolver el caso', ruta: '/casos-clinicos/reflujo-gastroesofagico' },
    { titulo: 'Mide cómo estás en atención farmacéutica', texto: 'Un examen corto para saber qué dominas y qué conviene repasar antes de seguir.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],

  ejemploResuelto: {
    titulo: 'Un minuto con don Fidel',
    enunciado: 'Don Fidel tiene 66 años y arregla relojes en Honda. Pide un antiácido. Cuenta que le arde el pecho desde hace cinco semanas, sobre todo al acostarse. Toma losartán y, desde un infarto, aspirina de 100 mg. No toma nada para proteger el estómago.',
    pasos: [
      { titulo: 'La luz roja', accion: 'Preguntas por heces negras, vómito con sangre, dificultad para tragar y pérdida de peso. Dice que no. Pero el ardor en el pecho le da al subir escaleras.', porque: 'Un ardor que aparece con el esfuerzo, en alguien que ya tuvo un infarto, puede ser del corazón. Eso va antes que cualquier duda digestiva.' },
      { titulo: 'La decisión', accion: 'No le vendes el antiácido para que se vaya a la casa. Le explicas que ese ardor hay que revisarlo hoy en urgencias.', porque: 'Un antiácido puede tranquilizar sin resolver nada. El tiempo perdido en un problema del corazón no se recupera.' },
      { titulo: 'Lo que queda anotado', accion: 'Le escribes que toma aspirina sin protector y que tiene más de 65 años.', porque: 'Cuando el corazón esté aclarado, alguien debe decidir si necesita protección para el estómago. Si no queda escrito, se pierde.' },
      { titulo: 'El cierre', accion: 'Le pides que vuelva o que llame para contarte qué encontraron, y no le dices que suspenda la aspirina.', porque: 'Suspender la aspirina por cuenta propia después de un infarto es peligroso. Esa decisión es de cardiología.' },
    ],
    conclusion: 'Pidió un antiácido y necesitaba una valoración. Lo supiste por una sola pregunta más: «¿cuándo le da?».',
  },

  practica: {
    titulo: 'La joven del parcial',
    objetivo: [1, 2],
    enunciado: 'Lina tiene 21 años y estudia arquitectura. Está en semana de entregas: duerme poco, vive a punta de café y come a cualquier hora. Desde hace seis días le arde la boca del estómago. No toma ningún medicamento. Ha bajado de peso «un poquito» en los últimos meses, sin proponérselo.',
    preguntas: ['¿Qué dato te haría cambiar de plan y cómo lo aclaras?', '¿Qué le recomiendas si ese dato no se confirma?'],
    pistas: ['Busca en su relato algo que esté en la lista de señales de alarma.', '«Un poquito» no es una medida. ¿Qué pregunta la vuelve una medida?'],
    solucion: [
      'El dato es la pérdida de peso sin proponérselo. Pregúntale cuántos kilos, en cuánto tiempo y si la ropa le queda grande. Pregunta también si le cuesta tragar, si vomita y cómo son sus heces.',
      'Si la pérdida es real, necesita consulta médica pronto, aunque sea joven y aunque haya una explicación fácil a la mano.',
      'Si no se confirma y no hay más señales, le sirven un alivio corto, comer a horas y menos café. Dile una fecha: si en dos semanas sigue igual, consulta.',
    ],
  },

  caso: {
    titulo: 'Tres años de la misma caja',
    objetivo: [2, 3],
    contexto: 'Un señor de 62 años compra omeprazol cada mes desde hace tres años. Se siente bien, no tiene señales de alarma y no toma nada más. Dice que se lo formularon por quince días, cuando tomó un antiinflamatorio para un esguince. El esguince sanó hace tres años.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes la caja: se siente bien y no hay razón para tocar lo que funciona.', correcta: false, retro: 'Se siente bien, pero no hay una razón actual para tomarlo. Justo así se acumulan los años.' },
      { texto: 'Le niegas la venta y le dices que lo suspenda hoy mismo porque ya no le sirve.', correcta: false, retro: 'Tienes razón en la duda y no en la forma. Suspender de golpe puede traer unos días de más acidez, y si no se lo adviertes, volverá a comprarlo.' },
      { texto: 'Le explicas que la razón ya no existe y le propones revisarlo con su médico, con un plan.', correcta: true, retro: 'Reconoces la indicación vencida y no lo dejas solo. En la clase 8 vas a aprender a armar ese plan paso a paso.' },
    ],
  },

  errores: [
    { error: 'Preguntar «¿toma algún medicamento?» y quedarse con el no.', correccion: 'Pregunta por dolores y partes del cuerpo. Los antiinflamatorios comprados sin fórmula aparecen ahí.' },
    { error: 'Creer que toda molestia del estómago se trata con un antisecretor.', correccion: 'Mucha gente tiene trastornos funcionales [3]. Tratar antes de escuchar esconde lo importante.' },
    { error: 'Pensar que revisar es siempre quitar.', correccion: 'A veces falta un protector. Con un antiinflamatorio por largo tiempo, baja el riesgo de úlcera [11].' },
    { error: 'Asustarse ante las heces negras y decirle a la persona solo «vaya al médico».', correccion: 'Dile adónde, cuándo y por qué. Entrégale por escrito lo que toma y asegúrate de que vaya acompañada.' },
  ],

  comprueba: [
    { objetivo: 2, pregunta: '¿Cuáles son las tres preguntas antes de entregar la caja?', respuesta: 'Desde cuándo le pasa, qué más toma y si ha notado señales de alarma, como heces negras.' },
    { objetivo: 1, pregunta: 'Menciona cuatro señales de alarma digestivas.', respuesta: 'Sangrado o heces negras, dificultad para tragar, pérdida de peso, vómito y anemia. Con cuatro basta para no olvidarlas.' },
    { objetivo: 3, pregunta: '¿Qué pasó en Portugal cuando la farmacia y el médico revisaron juntos los antisecretores?', respuesta: 'A los tres meses la mitad los había bajado o suspendido, contra una de cada veinte personas con la atención habitual.' },
    { objetivo: 4, pregunta: '¿En qué unidad vas a estudiar las náuseas? ¿Y la cirrosis?', respuesta: 'Las náuseas, en la tercera, la de motilidad. La cirrosis, en la quinta, la de hígado y páncreas.' },
    { objetivo: 1, pregunta: '¿Por qué doña Dora no necesitaba otra caja de omeprazol?', respuesta: 'Porque tenía heces negras y palidez mientras tomaba naproxeno. Eso es un posible sangrado y se atiende en urgencias.' },
  ],

  resumen: [
    'La misma queja puede ser una molestia pasajera, una enfermedad o un sangrado. La palabra que usa la persona no alcanza para saberlo.',
    'Tres preguntas: **desde cuándo, qué más toma y si hay señales de alarma**.',
    'En Colombia, casi una de cada cuatro fórmulas de antisecretores de un mes de 2010 no tenía una razón registrada [1].',
    'Cuando el farmacéutico revisa con el médico, más personas dejan lo que ya no necesitan [9]. Y algunas reciben la protección que les faltaba.',
  ],

  referencias: [
    MACHADO13, ACG, SPERBER, TAKEDA20, CASTRO, MACHADO14, BEERS, WU, ROMANO, TANDUN,
    ROSTOM,
  ],

  keywords: [
    'farmacología gastrointestinal', 'químico farmacéutico', 'atención farmacéutica', 'antisecretores', 'omeprazol', 'señales de alarma digestivas',
    'heces negras', 'naproxeno úlcera', 'acidez en la farmacia', 'uso de omeprazol en Colombia', 'deprescripción',
  ],
};
