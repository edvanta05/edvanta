/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas técnicas de Tegretol, Depakote y
 *     fenobarbital en DailyMed; ficha de Depakine Crono en CIMA (España);
 *     página de la EMA sobre valproato; Phillips 2018 (CPIC); Murillo-Casas
 *     (guía latinoamericana).
 *   Solo resumen: Battino 2024, Meador 2013, Bjørk 2022, Hernández-Díaz 2024,
 *     Pack 2024 (guía de la AAN), Colas 2025, Christensen 2026, Machado-Alba
 *     2025, Chen 2011, McCormack 2011, Spina Tensini 2023, Hernández-Mejía;
 *     Batool, Simper y Khadka (figuras).
 *
 * Puntos discutibles:
 *   - El Plan de Prevención de Embarazos es europeo. La clase lo usa como
 *     ejemplo de buenas prácticas y dice que no es una norma colombiana. No se
 *     comprobó qué pide hoy el Invima.
 *   - Padres con valproato: Colas 2025 halló más trastornos del neurodesarrollo;
 *     un metaanálisis de 2026 no. Se cuentan los dos y la precaución europea.
 *   - HLA-B*15:02: la ficha pide la prueba según la ascendencia; la CPIC dice
 *     que un resultado positivo cuenta sin importar la ascendencia. En Colombia
 *     no aparece entre los alelos frecuentes; la tabla completa del estudio no
 *     se revisó.
 * Todas las personas son ficticias. Cuentas propias: 9,9 % = 10 de cada 100;
 * 2,5 % = 2 a 3 de cada 100.
 */
import {
  BATOOL, BATTINO, BJORK, CHEN2011, CHRISTENSEN, COLAS, EMA2018, FDEPAKINE, FDEPAKOTE, FTEGRETOL,
  HERNANDEZDIAZ, HERNANDEZMEJIA, KHADKA, MACHADO2025, MCCORMACK, MEADOR, MURILLO, PACK, PHILLIPS,
  SIMPER, SPINA,
} from './fuentes.mjs';

export default {
  titulo: 'Seguridad: teratogenicidad del valproato y HLA-B*1502 con carbamazepina',
  estiloCitas: 'vancouver',
  duracion: 28,

  bienvenida: {
    texto: 'Bienvenido y bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta es la clase que más puede cambiar una vida desde el mostrador. Vamos a hablar de dos daños graves que casi siempre se pueden prevenir. Uno se previene con una conversación. El otro, con una pregunta y a veces con una prueba.',
  },
  objetivo: 'Vas a poder explicar el riesgo del valproato en el embarazo sin asustar ni ocultar, saber qué revisar antes de entregarlo, y reconocer a quién preguntarle por el HLA y qué señales de la piel son una urgencia.',
  gancho: {
    titulo: 'Dos fórmulas, la misma mañana',
    texto: 'A las nueve entra Damaris, de 23 años, a tu farmacia en Palmira. Trae valproato para la migraña. Nadie le ha preguntado si se cuida. A las diez entra don Kenny, de 48, con carbamazepina para un dolor en la cara. Su mamá nació en Filipinas y él lo cuenta con orgullo. Los dos llevan prisa. Las dos fórmulas están bien escritas. Son casos ficticios. ¿Qué pregunta le harías a cada uno?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/stevens-johnson-por-carbamazepina-antebrazo.webp', ancho: 750, alto: 369,
      credito: { fuente: 'Batool S, Voloshyna D, Usama M, et al. Cureus. 2022;14(9):e28917, figura 1', url: 'https://doi.org/10.7759/cureus.28917', licencia: 'CC BY 3.0', cambios: '' },
      alt: 'Antebrazo con manchas rojas oscuras en forma de diana y algunas ampollas.',
      pie: 'Síndrome de Stevens-Johnson por carbamazepina. Las manchas parecen un tiro al blanco, con el centro oscuro, y algunas ya hacen ampolla [1]. Si ves algo así, la persona va a urgencias. No a una crema.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/mielomeningocele-ecografia-prenatal.webp', ancho: 610, alto: 640,
      credito: { fuente: 'Khadka A, Regmi P, Saroj Raj KC. Cureus. 2026;18(9):e117231, figura 1', url: 'https://doi.org/10.7759/cureus.117231', licencia: 'CC BY 4.0', cambios: 'Se recortaron los bordes con datos del equipo.' },
      alt: 'Ecografía de la columna de un feto, con una bolsa oscura en la parte baja de la espalda señalada por una flecha.',
      pie: 'La columna de un bebé a las 18 semanas. La flecha señala una bolsa donde la espalda no cerró: un mielomeningocele [12]. En este caso no se atribuyó a ningún medicamento. Es uno de los defectos que el valproato vuelve más probables, y ocurre en las primeras semanas.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/hla-b1502-modelo-con-epoxido.webp', ancho: 724, alto: 470,
      credito: { fuente: 'Simper GS, Hò GGT, Celik AA, et al. J Immunol Res. 2018;2018:5086503, figura 5', url: 'https://doi.org/10.1155/2018/5086503', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Modelo por computador de una proteína gris con una ranura, un péptido en cintas de color y una molécula verde pequeña.',
      pie: 'Modelo por computador de la proteína HLA-B*15:02, en gris. En verde, el epóxido de la carbamazepina acomodado junto al fragmento que ella muestra [17]. Cambia la forma de la vitrina, y las defensas la leen como ajena.',
    },
  ],

  activacion: [
    { pregunta: 'En Colombia, ¿para qué crees que más se formula el ácido valproico a mujeres en edad fértil?', respuesta: 'Para la migraña y el dolor de cabeza. En un estudio con más de 22 mil mujeres fue el diagnóstico más común. Casi nadie lo espera.' },
    { pregunta: 'De la clase cuatro: ¿qué haces si alguien con lamotrigina llega con brote y ojos rojos?', respuesta: 'Lo mandas a urgencias con la caja. Con carbamazepina es igual.' },
  ],

  objetivos: [
    'Explicar los riesgos del valproato en el embarazo con cifras claras.',
    'Revisar lo necesario antes de entregar valproato a quien puede quedar en embarazo.',
    'Decir a quién conviene hacerle la prueba de HLA antes de la carbamazepina.',
    'Reconocer las señales tempranas de una reacción grave de la piel.',
  ],

  conceptos: [
    { icono: 'AlertTriangle', termino: 'Teratógeno', definicion: 'Lo que puede dañar al bebé mientras se forma. A veces antes de que la mujer sepa que está en embarazo.' },
    { icono: 'GraduationCap', termino: 'Neurodesarrollo', definicion: 'Cómo aprende, habla y se relaciona un niño. Un daño ahí no se ve en la ecografía.' },
    { icono: 'Fingerprint', termino: 'HLA', definicion: 'Las proteínas con que las células muestran a las defensas lo que tienen dentro. Cada familia hereda las suyas.' },
    { icono: 'Flame', termino: 'Stevens-Johnson', definicion: 'Reacción en la que la piel y las mucosas se desprenden. Cuando afecta más del 30 % del cuerpo se llama necrólisis epidérmica tóxica [2].' },
  ],

  mapa: {
    centro: 'Dos daños que se previenen',
    ramas: [
      { titulo: 'Valproato', icono: 'Users', nodos: ['¿Puede quedar en embarazo?', '¿Se cuida?', '¿Hay otra opción?'] },
      { titulo: 'Si ya hay embarazo', icono: 'Clock', nodos: ['No suspender sola', 'Especialista ya'] },
      { titulo: 'Carbamazepina', icono: 'Fingerprint', nodos: ['¿De dónde es la familia?', 'Prueba antes'] },
      { titulo: 'La piel', icono: 'Eye', nodos: ['Fiebre', 'Boca y ojos', 'Piel que duele'] },
    ],
  },

  secciones: [
    {
      titulo: 'Lo que hace el valproato, en números',
      parrafos: [
        'Un registro internacional siguió casi diez mil embarazos en los que la madre tomaba un solo antiepiléptico. Con valproato, diez de cada cien bebés tuvieron una malformación mayor. Con levetiracetam fueron entre dos y tres. Con lamotrigina, tres [3]. Con más dosis de valproato, más riesgo.',
        'Son defectos de la columna, del corazón, del paladar. Pero hay otro daño que no sale en la ecografía. A los seis años, los niños expuestos a valproato tuvieron, en promedio, entre ocho y once puntos menos de coeficiente intelectual que los expuestos a otros antiepilépticos [4].',
        'También hay más autismo. En un estudio nórdico lo tuvieron 2,7 % de los niños expuestos a valproato y 1,5 % de los no expuestos [5]. En otro, hecho en Estados Unidos entre hijos de mujeres con epilepsia, fueron 10,5 % y 4,2 % [6]. Las cifras cambian según el país y la manera de contar. La dirección es la misma.',
        'Dilo como es y con las dos caras. La mayoría de los bebés expuestos nace sin malformaciones. Y el riesgo es mucho más alto que con otras opciones. Las dos frases son ciertas, y una mujer merece oírlas antes, no después.',
      ],
    },
    {
      titulo: 'Antes de entregar la caja',
      parrafos: [
        'Vuelve a Damaris. Tiene 23 años y migraña. La ficha de Estados Unidos es tajante: para la migraña, el valproato está contraindicado en el embarazo y en quien puede quedar en embarazo y no usa un método eficaz [8]. La guía de neurología pide evitarlo, si es posible, en cualquier persona con epilepsia que pueda quedar en embarazo [9].',
        '¿Y en la vida real? En Colombia, entre 2022 y 2023, casi 23 mil mujeres de 15 a 49 años recibieron ácido valproico. Solo a 8 de cada cien les dispensaron un anticonceptivo hormonal en algún momento [10]. Algunas usarían otro método, y eso el estudio no lo ve. Aun así, el hueco es enorme.',
        'Europa armó un plan para eso desde 2018 [11]. Antes de empezar se hace una prueba de embarazo. Se usa un método eficaz sin interrupción, ojalá uno que no dependa de acordarse, como una T o un implante. Cada año un especialista revisa si todavía hace falta. Y en cada entrega la farmacia da una tarjeta y pregunta si la entiende [7].',
        'Ese plan no es norma colombiana. Pero la última parte, la de la farmacia, la puedes hacer hoy. Le preguntas a Damaris, bajito y aparte: «¿Hay alguna posibilidad de que quede en embarazo en estos meses?». Ella abre los ojos. Dice que sí, que justo lo están pensando. Le explicas y llamas al médico antes de entregar. Para la migraña hay varios caminos que no son este.',
      ],
    },
    {
      titulo: 'Cuando la noticia ya llegó',
      parrafos: [
        'Alguien con epilepsia te dice: «Estoy en embarazo y tomo valproato». Lo primero que le sale es botar la caja. Eso es lo que hay que evitar. Una convulsión fuerte también pone en riesgo a la madre y al bebé, y cortar de golpe puede traer un estado epiléptico.',
        'La instrucción tiene dos mitades y van juntas: no lo suspendas, y te ven esta semana. La guía pide mucha cautela al quitar o cambiar un antiepiléptico que controla convulsiones cuando el embarazo ya empezó [9]. Lo decide el especialista, con ella. Tu trabajo es que esa cita ocurra. Llama tú, si hace falta.',
        '¿El ácido fólico lo arregla? No. Se recomiendan al menos 0,4 miligramos al día desde antes del embarazo [9]. Sirve en general. No se sabe si baja el riesgo propio del valproato [8]. Que nadie salga pensando que con la vitamina queda cubierta.',
        '¿Y los hombres? Hay un estudio que encontró más trastornos del neurodesarrollo en hijos de padres que tomaban valproato [13]. Un análisis posterior, que juntó varios países, no lo confirmó [14]. Mientras se aclara, en Europa se les informa y se les propone cuidarse durante el tratamiento y tres meses más [7]. Cuéntalo así, con la duda incluida.',
      ],
    },
    {
      titulo: 'La vitrina de cada célula',
      parrafos: [
        'Cada célula tiene una vitrina donde muestra pedacitos de lo que lleva dentro. Las defensas pasan y miran. Esa vitrina es el HLA, y cada familia hereda un modelo. A quien tiene el modelo HLA-B*15:02, la carbamazepina se le puede acomodar ahí. Las defensas ven algo raro y atacan la piel.',
        'La reacción es rara. En países de población sobre todo europea se calcula entre 1 y 6 por cada diez mil personas que empiezan. En algunos países de Asia es unas diez veces más frecuente [15]. Allá ese modelo es común: lo lleva más del 15 % de la gente en Tailandia, Malasia y partes de Filipinas [15]. ¿Recuerdas de dónde era la mamá de don Kenny?',
        'La prueba sirve. En Taiwán se la hicieron a casi cinco mil personas antes de empezar. Quienes salieron positivas recibieron otro medicamento. Se esperaban unos diez casos graves. No hubo ninguno [16].',
        'La ficha pide la prueba antes de iniciar en personas con ascendencia de esas zonas [15]. Si sale positiva y nunca ha tomado carbamazepina, no se empieza, ni tampoco oxcarbazepina [2]. Eso vale para cualquiera, sin importar el apellido. Y si lleva más de tres meses tomándola sin problema, una reacción nueva es muy poco probable [2].',
        'No es asunto de una sola caja. La fenitoína y la lamotrigina también pueden causar esta reacción, y en una persona con B*15:02 se busca otra opción si la hay [15]. Por eso el resultado se anota en la historia y se le entrega a la persona. Es para toda la vida. No sirve de nada en una gaveta del laboratorio.',
      ],
    },
    {
      titulo: 'Aquí, en Colombia, manda la piel',
      parrafos: [
        '¿Le pedimos la prueba a todo el mundo? En casi 1.800 donantes colombianos, el B*15:02 no apareció entre los tipos más frecuentes [18]. En Brasil no lo tenía ninguna de más de cuatro mil personas estudiadas. Y aun así hubo reacciones, casi la mitad con carbamazepina [19]. O sea que una prueba negativa no es un seguro.',
        'Hay otro tipo, el A*31:01, que sí se ve en América Latina, y eleva el riesgo de reacciones de 5 a 26 % en estudios europeos [20]. Si alguien ya tiene ese resultado, se prefiere otra opción cuando la hay [2].',
        'Por eso lo que más protege aquí es saber mirar. La reacción suele empezar entre 5 y 28 días después de la primera tableta. Y no empieza en la piel. Empieza con fiebre, malestar y ojos que arden, como una gripa. Después duele la piel, y salen llagas en la boca, los ojos o los genitales [21]. Mueren entre 20 y 25 de cada cien en la fase aguda [21]. Un día cuenta.',
        'A don Kenny le explicas por qué preguntas y llamas al médico. Le piden la prueba y mientras tanto le manejan el dolor con otra cosa. Sale positiva. Vuelve con una bolsa de mangos. Damaris también volvió, meses después, con una ecografía normal y otra fórmula para la migraña. Dos preguntas. Entre las dos no sumaron tres minutos.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Malformaciones mayores según el antiepiléptico',
      alt: 'Barras con intervalo: valproato 9,9 por ciento, fenobarbital 6,2, carbamazepina 5,4, topiramato 4,9, lamotrigina 3,1 y levetiracetam 2,5.',
      eje: 'Bebés con una malformación mayor, por ciento',
      barras: [
        { etiqueta: 'Valproato', valor: 9.9, min: 8.5, max: 11.5, rotulo: '9,9 %', tono: 'alto' },
        { etiqueta: 'Fenobarbital', valor: 6.2, min: 4.1, max: 9.3, rotulo: '6,2 %', tono: 'alerta' },
        { etiqueta: 'Carbamazepina', valor: 5.4, min: 4.5, max: 6.4, rotulo: '5,4 %', tono: 'alerta' },
        { etiqueta: 'Topiramato', valor: 4.9, min: 2.7, max: 8.8, rotulo: '4,9 %', tono: 'alerta' },
        { etiqueta: 'Lamotrigina', valor: 3.1, min: 2.5, max: 3.7, rotulo: '3,1 %', tono: 'bien' },
        { etiqueta: 'Levetiracetam', valor: 2.5, min: 1.8, max: 3.5, rotulo: '2,5 %', tono: 'bien' },
      ],
      nota: 'Embarazos con un solo antiepiléptico. La línea de cada barra es el margen de error. En la población general se calcula de 2 a 3 % [7].',
      fuente: 'Battino 2024 [3]',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Llega una fórmula de valproato',
      alt: 'Árbol de tres preguntas: si puede quedar en embarazo, si ya lo está y si usa un método eficaz, con lo que se hace.',
      preguntas: [
        { pregunta: '¿Es una persona que puede quedar en embarazo, ahora o pronto?', respuestas: [
          { cuando: 'No', hacer: 'Entrega con la educación de siempre: hígado, páncreas, moretones.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Pasa a un lugar privado y sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Está o podría estar en embarazo?', respuestas: [
          { cuando: 'Sí', hacer: 'Que no lo suspenda sola. Llama al médico y consigue la cita de esta semana.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Usa un método eficaz y sabe por qué?', respuestas: [
          { cuando: 'No', hacer: 'Explica el riesgo y llama a quien formuló antes de iniciar. Pregunta si hay otra opción.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Refuerza el mensaje, anótalo y pregunta por la revisión de este año.', tono: 'bien' },
        ] },
      ],
      nota: 'Si es una continuación por epilepsia, no se deja a la persona sin tomas mientras se resuelve la llamada.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Una reacción grave, día por día',
      alt: 'Cuatro momentos: primera semana, entre 5 y 28 días, uno a tres días después y luego la fase aguda.',
      hitos: [
        { cuando: 'Primeros días', titulo: 'Todo parece bien', texto: 'Es cuando se explica qué vigilar. Después ya nadie pregunta.', tono: 'normal' },
        { cuando: 'Días 5 a 28', titulo: 'Como una gripa', texto: 'Fiebre, malestar, ojos que arden [21].', tono: 'alerta' },
        { cuando: 'Horas o pocos días después', titulo: 'Duele la piel', texto: 'Manchas oscuras, ampollas, llagas en boca, ojos o genitales.', tono: 'alto' },
        { cuando: 'De inmediato', titulo: 'Urgencias', texto: 'Se suspende el medicamento sospechoso y se hospitaliza.', tono: 'alto' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato',
      titulo: 'No lo suspendas, y te ven esta semana',
      texto: 'Son dos mitades de una sola frase. Si dices solo la primera, el riesgo sigue. Si dices solo la segunda, quizá bote la caja esta noche.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una joven de 19 años reclama valproato por epilepsia. Dice que «no tiene novio». ¿Le explicas el riesgo?',
      opciones: [
        { texto: 'No, porque no lo necesita y podría ofenderse.', correcta: false, retro: 'La vida cambia en una semana. La ficha europea incluye a quien hoy no tiene relaciones.' },
        { texto: 'Sí, en privado, y le digo que le explico lo mismo a todas.', correcta: true, retro: 'Esa última frase quita el juicio. Y le deja el dato para cuando lo necesite.' },
        { texto: 'Sí, pero solo a la mamá, que es quien reclama siempre.', correcta: false, retro: 'Es adulta. La información es suya.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer con abuelos chinos toma carbamazepina hace seis años sin problemas. Leyó sobre el HLA y quiere suspenderla hoy. ¿Qué le dices?',
      opciones: [
        { texto: 'Que hace bien en suspenderla hasta tener la prueba.', correcta: false, retro: 'Cortarla sí es un peligro inmediato.' },
        { texto: 'Que tras seis años es muy poco probable, y que lo converse en su control.', correcta: true, retro: 'El riesgo se concentra en los primeros meses. Suspender de golpe trae convulsiones.' },
        { texto: 'Que esa prueba no sirve para nada y que no vuelva a leer sobre el tema.', correcta: false, retro: 'Sirve antes de empezar. Y leer estuvo muy bien.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Practica una consulta en embarazo', texto: 'Un caso para entrenar qué preguntas no pueden faltar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/preeclampsia' },
    { titulo: 'Aprende a reportar', texto: 'Un brote por un antiepiléptico se reporta. Repasa cómo.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],

  ejemploResuelto: {
    titulo: 'La conversación con Damaris',
    enunciado: 'Así puede sonar la charla en dos minutos, en un rincón del mostrador. Es un guion inventado.',
    pasos: [
      { titulo: 'Pedir permiso', accion: '«¿Le puedo hacer una pregunta personal? Se la hago a todas las que reciben este medicamento».', porque: 'Baja la guardia y quita el juicio.' },
      { titulo: 'Preguntar', accion: '«¿Podría quedar en embarazo en estos meses? ¿Está usando algo para cuidarse?».', porque: 'Es el dato que falta en la fórmula.' },
      { titulo: 'Decir el riesgo', accion: '«De cada cien bebés expuestos, unos diez nacen con una malformación. También puede afectar cómo aprenden».', porque: 'Un número de personas se entiende mejor que un porcentaje [3].' },
      { titulo: 'Dar salida', accion: '«Para la migraña hay otras opciones. Déjeme llamar a su médico ya».', porque: 'Un riesgo sin salida solo asusta.' },
      { titulo: 'Comprobar', accion: '«¿Qué le va a contar a su pareja de lo que hablamos?».', porque: 'Te muestra qué entendió.' },
    ],
    conclusion: 'No la regañaste ni la asustaste. Le diste lo que necesitaba para decidir.',
  },

  practica: {
    titulo: 'Tres mensajes por contestar', objetivo: [1, 2, 4],
    enunciado: 'Llegan tres mensajes al celular de la farmacia. Uno: «tomo valproato por epilepsia y la prueba me salió positiva». Dos: «mi esposo empezó carbamazepina hace doce días, tiene fiebre y le arden los ojos». Tres: «tomo valproato y ácido fólico, entonces ya puedo buscar bebé, ¿cierto?». Todo es ficticio.',
    preguntas: ['¿Cuál contestas primero?', '¿Qué le dices al de la prueba positiva?', '¿Qué le aclaras a la tercera?'],
    pistas: ['Doce días cae dentro de una ventana que ya conoces.', 'El ácido fólico ayuda, pero no borra el riesgo.'],
    solucion: [
      '**Primero el segundo:** fiebre y ojos que arden en el día doce son señal de alarma. A urgencias ya, con la caja, aunque no haya brote.',
      '**A la primera:** no lo suspendas, y te ven esta semana. La llamas, no solo le escribes, y ayudas a conseguir la cita.',
      '**A la tercera:** el ácido fólico se recomienda, pero no se sabe si reduce el riesgo propio del valproato [8]. Antes de buscar bebé necesita al especialista, y sin dejar todavía el anticonceptivo.',
    ],
  },

  caso: {
    titulo: 'La fórmula de don Wen', objetivo: 3,
    contexto: 'Don Wen, de 60 años, llegó de Taiwán hace veinte. Trae carbamazepina por primera vez, para una neuralgia del trigémino. Nunca le han hecho una prueba genética. Le duele mucho y quiere empezar hoy mismo. Es ficticio.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se la entregas, porque la reacción es muy rara, y le pides que te avise si le sale algún brote.', correcta: false, retro: 'Rara en general. Con su ascendencia, la ficha pide la prueba antes de empezar.' },
      { texto: 'Llamas al médico, propones la prueba de HLA antes de iniciar y preguntas qué usar hoy para el dolor.', correcta: true, retro: 'Proteges la piel y no lo dejas con el dolor. Las dos cosas en la misma llamada.' },
      { texto: 'Le sugieres cambiarla por oxcarbazepina, que es una pariente más nueva y mejor tolerada.', correcta: false, retro: 'Si es portador, la oxcarbazepina también se evita. Y tú no cambias la fórmula.' },
      { texto: 'Le das solo media dosis los primeros días para ver cómo reacciona la piel.', correcta: false, retro: 'Esta reacción no se evita probando con poquito. Aparece después de varios días.' },
    ],
  },

  errores: [
    { error: 'Decirle a una mujer en embarazo que deje el valproato de inmediato.', correccion: 'Puede convulsionar. No lo suspende sola, y la ve el especialista esta semana.' },
    { error: 'Pensar que el riesgo del valproato es solo para quien tiene epilepsia.', correccion: 'En Colombia se formula mucho para la migraña, y ahí la ficha lo contraindica en el embarazo y sin anticoncepción eficaz.' },
    { error: 'Creer que una prueba de HLA negativa quita todo el riesgo.', correccion: 'En Brasil hubo reacciones sin el B*15:02 [19]. Siempre se explica qué vigilar.' },
    { error: 'Esperar el brote para preocuparse.', correccion: 'La fiebre y los ojos que arden llegan antes que la piel [21].' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: 'De cada cien bebés expuestos a valproato, ¿cuántos tuvieron una malformación mayor?', respuesta: 'Unos diez. Con levetiracetam o lamotrigina fueron cerca de tres.' },
    { objetivo: 2, pregunta: '¿Qué dos cosas dices a quien queda en embarazo tomando valproato?', respuesta: 'Que no lo suspenda por su cuenta y que la van a ver esta semana.' },
    { objetivo: 3, pregunta: '¿A quién pide la ficha hacerle la prueba de HLA-B*15:02?', respuesta: 'A personas con ascendencia de zonas de Asia donde es frecuente, antes de la primera tableta.' },
    { objetivo: 4, pregunta: '¿Entre qué días suele empezar la reacción grave?', respuesta: 'Entre el 5 y el 28, casi siempre con síntomas como de gripa.' },
  ],

  resumen: [
    'El valproato es el antiepiléptico con más riesgo para el bebé: malformaciones y aprendizaje [3,4].',
    'Se conversa antes, en privado y con todas. En migraña hay otras opciones.',
    'Si ya hay embarazo: **no lo suspendas, y te ven esta semana**.',
    'Antes de la carbamazepina, pregunta de dónde es la familia. La prueba se hace antes, no después.',
    'Fiebre y ojos que arden en el primer mes: urgencias, con la caja en la mano.',
  ],

  referencias: [
    BATOOL, PHILLIPS, BATTINO, MEADOR, BJORK, HERNANDEZDIAZ, FDEPAKINE, FDEPAKOTE, PACK, MACHADO2025,
    EMA2018, KHADKA, COLAS, CHRISTENSEN, FTEGRETOL, CHEN2011, SIMPER, HERNANDEZMEJIA, SPINA,
    MCCORMACK, MURILLO,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'valproato y embarazo', 'teratogenicidad del valproato', 'ácido valproico en mujeres en edad fértil',
    'HLA-B*15:02 y carbamazepina', 'síndrome de Stevens-Johnson por carbamazepina', 'valproato para migraña', 'plan de prevención de embarazos valproato', 'antiepilépticos en el embarazo',
  ],
};
