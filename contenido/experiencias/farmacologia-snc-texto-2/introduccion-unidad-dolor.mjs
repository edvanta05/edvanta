/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): Basbaum 2009 y la guía de los CDC de 2022.
 *   Solo resumen: Raja 2020, Cox 2006, Woolf 2011, Fitzcharles 2021, Soliman
 *     2025, Lasalvia 2022, Jones 2023 (OPAL), Krebs 2018 (SPACE), Bertoch 2025, Paice 2023, Scholz 2019,
 *     Atherton 2007 y Gutierrez-Mecinas 2016 (figuras).
 *
 * Puntos discutibles:
 *   - El dolor nociplástico es una categoría reciente; sus mecanismos no se
 *     entienden del todo (Fitzcharles 2021).
 *   - Los NNT de dolor neuropático son modestos y la certeza para los opioides
 *     es baja (Soliman 2025, con una fe de erratas de 2026 que no se pudo abrir).
 *   - OPAL y SPACE son estudios de dolor de espalda, cuello y artrosis: no
 *     responden sobre el dolor del cáncer ni el de una cirugía.
 *   - No se comprobó si la suzetrigina tiene registro en Colombia.
 * Las personas son ficticias. Cuenta propia (NNT): 100 entre 4,6 da 22; entre
 * 7,4 da 14; entre 8,9 da 11; entre 5,9 da 17 personas de cada 100.
 */
import {
  ATHERTON, BASBAUM, CDC2022, COX, FITZ, IHOMER, LASALVIA, OPAL, PAICE, RAJA, SCHOLZ, SOLIMAN,
  SPACE, SUZE, WOOLF,
} from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: fisiopatología del dolor y analgesia',
  estiloCitas: 'vancouver',
  duracion: 23,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Empieza la unidad del dolor. Es la queja que más vas a oír en el mostrador, y la que menos se ve. Nadie puede mostrártela. Te la tienen que contar. Antes de hablar de morfina, vamos a seguir el viaje de un dolor desde la piel hasta la cabeza. Al final sabrás en qué parada se sube cada medicamento.',
  },
  objetivo: 'Vas a poder oír a alguien describir su dolor y saber de qué clase puede ser, por qué un analgésico le sirve o no, y cuándo hay que mandarlo al médico.',
  gancho: {
    titulo: 'Los pies de doña Carmenza',
    texto: 'Doña Carmenza tiene 58 años y vende arepas en Buga. La inventamos para esta clase, pero seguro la conoces. Lleva doce años con diabetes. Hace tres meses le arden los pies por la noche, y hasta la sábana le molesta. Ha tomado ibuprofeno casi todos los días. «Eso ya no me hace ni cosquillas», dice. Su hija pide algo más fuerte, «un tramadolcito». ¿El problema es que el ibuprofeno es débil?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/fibras-del-dolor-en-la-piel-pgp95-trpv1.webp', ancho: 600, alto: 460,
      credito: { fuente: 'Atherton DD, Facer P, Roberts KM, et al. BMC Neurol. 2007;7:21, figura 4', url: 'https://doi.org/10.1186/1471-2377-7-21', licencia: 'CC BY 2.0', cambios: '' },
      alt: 'Cuatro cortes de piel al microscopio. A la izquierda, dos de una persona sana, con muchos hilos negros. A la derecha, dos de un paciente, con apenas unos pocos.',
      pie: 'Los hilos negros son fibras nerviosas que suben entre las células de la piel. A la izquierda, una persona sana (a, c). A la derecha, un paciente con daño de las fibras finas (b, d). La segunda fila marca las que sienten calor y ají [1]. Tiene menos fibras y aun así le duele. La foto no dice cuánto.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/asta-dorsal-medula-sinapsis-excitadoras.webp', ancho: 790, alto: 492,
      credito: { fuente: 'Gutierrez-Mecinas M, Kuehn ED, Abraira VE, et al. Neuroscience. 2016;329:171–81, figura 1', url: 'https://doi.org/10.1016/j.neuroscience.2016.05.009', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Imagen en grises de una esquina de la médula de un ratón, con forma de media luna y una banda más brillante cerca del borde.',
      pie: 'La puerta de entrada del dolor en la médula de un ratón. El brillo marca los puntos donde una neurona excita a otra. La banda más clara, cerca del borde, es la zona a la que llegan muchas fibras del dolor [6]. Ahí actúan varios analgésicos. Es un ratón sano: la imagen no muestra dolor.',
    },
  ],

  activacion: [
    { pregunta: 'Muerdes un ají y la boca te arde como si quemara, aunque la comida esté tibia. ¿Por qué?', respuesta: 'Porque el ají abre el mismo sensor que se abre con el calor. El nervio no sabe cuál de los dos fue. Lo verás en la segunda parte.' },
    { pregunta: '¿Puede doler algo que ya no está lesionado?', respuesta: 'Sí. A veces el sistema de alarma queda encendido o el cable está dañado. En la tercera parte verás cómo pasa.' },
  ],

  objetivos: [
    'Describir el recorrido del dolor desde la piel hasta el cerebro.',
    'Explicar qué es la sensibilización central y cómo se reconoce en la conversación.',
    'Diferenciar el dolor nociceptivo, el neuropático y el nociplástico.',
    'Ubicar en qué punto del recorrido actúa cada grupo de analgésicos.',
    'Decidir cuándo un dolor no se resuelve en el mostrador.',
  ],

  conceptos: [
    { icono: 'Zap', termino: 'Nociceptor', definicion: 'La neurona que avisa del daño. Sus puntas están en la piel, los músculos y las vísceras.' },
    { icono: 'Activity', termino: 'Dolor neuropático', definicion: 'El que nace de una lesión o enfermedad del propio sistema nervioso. Arde, pasa corriente, hormiguea.' },
    { icono: 'Network', termino: 'Dolor nociplástico', definicion: 'Dolor real sin una lesión que lo explique del todo. El sistema procesa las señales con el volumen alto [2].' },
    { icono: 'Hand', termino: 'Alodinia', definicion: 'Cuando duele algo que no debería doler, como el roce de una sábana.' },
    { icono: 'Users', termino: 'NNT', definicion: 'Número de personas que hay que tratar para que una más mejore, comparado con un placebo.' },
  ],

  mapa: {
    centro: 'Dolor',
    ramas: [
      { titulo: 'El camino', icono: 'Route', nodos: ['Piel', 'Nervio', 'Médula', 'Cerebro'] },
      { titulo: 'Las clases', icono: 'Split', nodos: ['Nociceptivo', 'Neuropático', 'Nociplástico', 'Mezclas'] },
      { titulo: 'Los fármacos', icono: 'Pill', nodos: ['Antiinflamatorios', 'Opioides', 'Antidepresivos', 'Gabapentinoides'] },
      { titulo: 'Tu parte', icono: 'Search', nodos: ['Preguntar cómo duele', 'Mirar lo que ya toma', 'Remitir'] },
    ],
  },

  secciones: [
    {
      titulo: 'Una alarma que nos cuida',
      parrafos: [
        'En unas familias del norte de Pakistán hay personas que nunca han sentido dolor. Nacieron con un canal de sodio dañado, y la señal no arranca [3]. Suena como un regalo. No lo es. Quien no siente dolor no retira la mano de la estufa.',
        'El dolor es una alarma, y casi siempre nos hace un favor. Pero no es un termómetro. La definición que usan hoy los especialistas dice que es una experiencia desagradable, de los sentidos y de las emociones, ligada a un daño real o posible, o parecida a la que causa ese daño [4].',
        'Fíjate en la palabra experiencia. No dice que tenga que haber una herida. Por eso, cuando alguien te cuenta su dolor, no necesitas una radiografía para creerle.',
      ],
    },
    {
      titulo: 'El viaje: piel, médula, cabeza',
      parrafos: [
        'Sigamos un martillazo en el dedo. Primero sientes un corrientazo rápido y sabes exactamente dónde. Un momento después llega otro, sordo, que se riega. Son dos cables distintos: uno forrado y veloz, otro delgado, sin forro y lento [5].',
        'En la punta de esos cables hay sensores. Uno se abre cuando la piel pasa de unos 43 grados. Y también se abre con el picante del ají [5]. Por eso un ají arde sin quemar. El nervio no sabe si fue candela o comida. Solo sabe avisar.',
        'En el dedo, las células golpeadas sueltan una sopa de sustancias. Entre ellas están las prostaglandinas, que vuelven más sensible la punta del nervio [5]. El ibuprofeno trabaja ahí: impide que se fabriquen. No apaga la alarma. Le quita al dedo lo que la tenía tan sensible.',
        'Después la señal entra en la médula, como a una oficina de correos. Alguien decide qué mensajes suben y con qué urgencia. En esa oficina hay receptores para los opioides [5]. La morfina no toca el dedo. Hace que el mensaje pase con menos fuerza.',
        'Ya en la cabeza, el cerebro reparte el trabajo. Una zona dice dónde duele. Otra le pone la angustia. Y desde el tallo del cerebro baja un cable de regreso que puede subir o bajar el volumen en la médula [5]. Por eso un futbolista termina el partido con el tobillo hinchado y solo le duele en el camerino.',
      ],
    },
    {
      titulo: 'Cuando el volumen se queda alto',
      parrafos: [
        'Si la alarma suena mucho tiempo, el sistema aprende. Las neuronas de la médula se vuelven más fáciles de excitar. Se llama sensibilización central, y puede durar más que el daño que la empezó [7].',
        'En el mostrador suena así: «me duele hasta el roce de la ropa», «el dolor se me regó», «sigue doliendo aunque ya me toquen suave». Eso no es exageración. Es una alarma que ahora suena cuando pasa un gato. Se ha visto en la fibromialgia, en la artrosis, en dolores de cabeza y después de algunas cirugías [7].',
        'También ayuda mirar el calendario. Un dolor de menos de un mes es agudo. Si pasa de tres, ya es crónico [8]. En Colombia se calculó que más de cinco millones de personas viven con dolor crónico [9]. Doña Carmenza cumplió justo tres meses. No es una fecha mágica. Es el momento de dejar de repetir la misma caja y preguntar qué está pasando.',
      ],
    },
    {
      titulo: 'Tres dolores con el mismo nombre',
      parrafos: [
        'El primero es el nociceptivo. Hay un tejido inflamado o golpeado, y el nervio hace bien su trabajo. Es la muela, el esguince, la herida. Suele sentirse como un latido, y empeora al mover o apretar la zona. Aquí los antiinflamatorios tienen algo que hacer.',
        'El segundo es el neuropático. El tejido puede estar sano, pero el cable está dañado. Arde, da corrientazos, hormiguea, y muchas veces empeora de noche. La diabetes y el herpes zóster lo causan mucho. Aquí no hay una sopa de prostaglandinas que secar, así que el ibuprofeno tiene poco que hacer.',
        'El tercero es el nociplástico, como en la fibromialgia. No aparece una lesión que explique tanto dolor, y suele venir con cansancio, mal sueño y olvidos. Responde menos a los antiinflamatorios y también a los opioides [2]. Todavía no entendemos bien por qué ocurre.',
        'Y pueden venir juntos. Una espalda que lleva años doliendo puede tener de los tres. Por eso no se trata de ponerle una etiqueta a la persona. Se trata de oír qué parte del dolor sigue sin respuesta.',
      ],
    },
    {
      titulo: 'Más fuerte no quiere decir mejor',
      parrafos: [
        'La hija de doña Carmenza piensa en una escalera: si este no sirvió, deme el que sigue. A veces funciona así. Muchas otras, no. Un analgésico más potente en el lugar equivocado es como gritarle a quien no habla tu idioma. Haces más ruido, y te entiende lo mismo.',
        'En un ensayo, 347 personas con dolor reciente de espalda o cuello recibieron un opioide o un placebo. A las seis semanas, el opioide no fue mejor [11]. En otro, con espalda o artrosis de mucho tiempo, los opioides no ganaron en función después de un año. Y el dolor quedó un poco mejor con los otros medicamentos [12].',
        'Eso no significa que los opioides no sirvan. Alivian el dolor moderado o fuerte del cáncer, y para eso se recomiendan [13]. Significa que hay que preguntar para qué dolor. En el neuropático, la primera línea son ciertos antidepresivos y los gabapentinoides. Los opioides van en tercera [14].',
        'Y siguen apareciendo caminos nuevos. La suzetrigina bloquea un canal de sodio propio de los nervios del dolor. Después de una cirugía alivió más que el placebo, y parecido a un opioide con acetaminofén [15]. Le hace al cable algo parecido a lo que la naturaleza les hizo a aquellas familias, solo que por unas horas.',
      ],
    },
    {
      titulo: 'De vuelta a los pies de doña Carmenza',
      parrafos: [
        'La farmacéutica no le vendió nada más fuerte. Le hizo cuatro preguntas. ¿Cómo es el dolor? Arde. ¿Cuándo? De noche. ¿Le molesta el roce? Sí, la sábana. ¿Siente bien el piso? «Como si caminara con medias puestas».',
        'Ahí estaba todo. No era un ibuprofeno débil. Era un cable dañado. La Asociación que estudia este dolor pone en la lista de causas las neuropatías dolorosas, junto con el herpes y las lesiones de nervio [10].',
        'Entonces hizo tres cosas. Le pidió suspender el ibuprofeno que tomaba por su cuenta, porque tres meses seguidos en una persona con diabetes le preocupan por el riñón. Le revisó los pies y encontró una ampolla que ella no había sentido. Y le escribió una nota al médico: ardor nocturno, roce doloroso, ampolla, tres meses de antiinflamatorio. Cuatro datos, una línea. Un médico con diez minutos por consulta agradece esa línea.',
        'Doña Carmenza salió sin caja nueva y con una cita para el jueves. En las próximas clases vas a entrar en cada parada de este viaje. Primero, los receptores de los opioides. Después, cómo llegan, cómo se revierten y qué pasa cuando el cuerpo se acostumbra. Vas a ver la norma, los antiinflamatorios por dentro del cerebro y, al final, un caso con todo junto.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Las paradas del dolor y quién trabaja en cada una',
      alt: 'Cuatro paradas: piel, nervio, médula y cerebro, con los medicamentos que actúan en cada una.',
      origen: 'Un golpe, una quemadura, una inflamación',
      nodos: [
        { icono: 'Flame', titulo: 'La piel', efecto: 'Sopa de sustancias', texto: 'Las prostaglandinas sensibilizan la punta del nervio. Ahí trabajan los antiinflamatorios.', tono: 'alerta' },
        { icono: 'Zap', titulo: 'El nervio', efecto: 'Canales de sodio', texto: 'La señal corre por el cable. Ahí trabajan los anestésicos locales y la suzetrigina.', tono: 'normal' },
        { icono: 'Filter', titulo: 'La médula', efecto: 'La oficina de correos', texto: 'Aquí se filtra el mensaje. Hay receptores opioides, y también actúan los gabapentinoides.', tono: 'bien' },
        { dibujo: 'cerebro', titulo: 'El cerebro', efecto: 'Lugar, angustia y freno', texto: 'Dice dónde duele y cuánto importa. Envía de regreso órdenes que bajan o suben el volumen.', tono: 'normal' },
      ],
      resultado: 'Un dolor puede necesitar ayuda en más de una parada.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cómo suena cada dolor',
      alt: 'Tabla de los tres tipos de dolor con lo que dice la persona, un ejemplo y qué suele responder menos.',
      columnas: ['Tipo', 'Lo que te dicen', 'Ejemplo', 'Ojo con'],
      filas: [
        ['Nociceptivo', '«Me late», «me duele al moverlo»', 'Esguince, muela, herida', 'Tapar una infección con analgésicos'],
        ['Neuropático [10]', '«Arde», «me da corriente», «me molesta la sábana»', 'Diabetes, herpes zóster, ciática', 'Subir y subir el antiinflamatorio'],
        ['Nociplástico [2]', '«Me duele todo», «amanezco cansada»', 'Fibromialgia', 'Opioides: suelen ayudar poco'],
        ['Mezclado', 'Varias frases a la vez', 'Espalda de muchos años, cáncer', 'Tratar solo una parte'],
      ],
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Dolor neuropático: de cada 100 personas, cuántas mejoran gracias al fármaco',
      alt: 'De cada 100 personas tratadas, 22 mejoran con antidepresivos tricíclicos, 17 con opioides, 14 con antidepresivos duales y 11 con gabapentinoides, por encima del placebo.',
      eje: 'Personas de cada 100 que mejoran por encima del placebo',
      barras: [
        { etiqueta: 'Antidepresivos tricíclicos', valor: 22, rotulo: '22 de 100', tono: 'bien' },
        { etiqueta: 'Antidepresivos duales', valor: 14, rotulo: '14 de 100', tono: 'bien' },
        { etiqueta: 'Gabapentinoides', valor: 11, rotulo: '11 de 100', tono: 'bien' },
        { etiqueta: 'Opioides (tercera línea)', valor: 17, rotulo: '17 de 100', tono: 'alerta' },
      ],
      nota: 'Cuenta de esta clase: 100 dividido entre el NNT publicado. Los opioides alivian, pero la certeza es baja y dañan más; por eso no van primero. Ninguno le sirve a todo el mundo.',
      fuente: 'Soliman 2025 [14].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Pregunta cómo, no solo cuánto',
      texto: '«De uno a diez» te da la intensidad. «¿Cómo es?» te da la clase. Arde, da corriente o molesta el roce: piensa en el nervio.',
    },
  ],

  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre tuvo culebrilla en el pecho hace cinco meses. La piel sanó, pero no aguanta la camisa. ¿Qué está pasando?',
      opciones: [
        { texto: 'La infección sigue activa debajo de la piel y necesita otra ronda de antiviral.', correcta: false, retro: 'La piel está sana y ya pasaron cinco meses. El problema quedó en el nervio.' },
        { texto: 'El nervio quedó dañado y el sistema reacciona al roce como si fuera un golpe.', correcta: true, retro: 'Que duela el roce se llama alodinia. Con el nervio lesionado, encaja con un dolor neuropático. Necesita consulta.' },
        { texto: 'Se acostumbró a quejarse, porque sin lesión visible ya no debería doler.', correcta: false, retro: 'El dolor no necesita una herida a la vista. Decirle eso lo deja solo con un dolor real.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estas parejas de fármaco y lugar de trabajo está bien?',
      opciones: [
        { texto: 'Ibuprofeno: destruye las prostaglandinas que ya llegaron a la corteza del cerebro.', correcta: false, retro: 'No destruye nada. Impide que se fabriquen, sobre todo donde hay inflamación.' },
        { texto: 'Morfina: cierra la herida y así corta la señal en el lugar mismo del golpe.', correcta: false, retro: 'La morfina no toca la herida. Baja la fuerza del mensaje en la médula y en el cerebro.' },
        { texto: 'Lidocaína: traba canales de sodio y la señal no avanza por el nervio.', correcta: true, retro: 'Es lo que viste en la clase de anestésicos locales. La suzetrigina usa una idea parecida.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Practica con un dolor de los nervios', texto: 'Un paciente con ardor y corrientazos. Decide qué preguntas y qué recomiendas.', boton: 'Resolver el caso', ruta: '/casos-clinicos/dolor-neuropatico' },
    { titulo: 'Repasa la base', texto: 'Preguntas de farmacología general para llegar con todo fresco a la clase de receptores.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],

  ejemploResuelto: {
    titulo: 'La espalda de Fredy',
    enunciado: 'Fredy, de 34 años, carga bultos en la plaza de Girardot. Hace cuatro días se agachó y quedó doblado. Le duele la cintura al moverse. No le baja a la pierna, no tiene fiebre y orina normal. Pide «lo que le dieron a mi primo, oxicodona».',
    pasos: [
      { titulo: 'Mira el calendario', accion: 'Cuatro días: es un dolor agudo.', porque: 'La mayoría mejora en pocas semanas. Lo que se decida hoy no tiene que durar meses.' },
      { titulo: 'Pregunta cómo es', accion: 'Duele al moverse, no arde ni da corriente.', porque: 'Suena nociceptivo. Si bajara a la pierna con hormigueo, pensarías en el nervio.' },
      { titulo: 'Descarta lo que no espera', accion: 'Preguntas por fiebre, golpe fuerte, cáncer, pérdida de fuerza y problemas para orinar. Nada.', porque: 'Un solo sí cambia el camino: urgencias o médico el mismo día.' },
      { titulo: 'Contesta lo de la oxicodona', accion: 'Le cuentas que en el dolor reciente de espalda un opioide no fue mejor que un placebo.', porque: 'En el ensayo, además, estriñó más: 7,5 % contra 3,5 % [11].' },
      { titulo: 'Dale un plan', accion: 'Moverse con cuidado, calor si le alivia, un analgésico sin opioide si no tiene contraindicación, y volver si en unos días no mejora.', porque: 'Decir que no es más fácil de aceptar cuando viene con algo que hacer.' },
    ],
    conclusion: 'Fredy no necesitaba el analgésico más fuerte. Necesitaba saber que lo suyo casi siempre pasa, y qué señales no debe dejar pasar.',
  },

  practica: {
    titulo: 'Tres frases, tres dolores', objetivo: 3,
    enunciado: 'En una sola mañana oyes tres frases. Uno: «Me saqué una cordal ayer y me late la quijada». Dos: «Desde que me dio la culebrilla siento corrientazos en la costilla». Tres: «Me duele todo hace dos años, duermo mal y los exámenes salen bien». Las tres personas son inventadas.',
    preguntas: ['¿Qué tipo de dolor sospechas en cada una?', '¿A cuál le ayudaría más un antiinflamatorio?', '¿A quién mandas al médico, y con qué dato escrito?'],
    pistas: ['Busca si hay un tejido inflamado, un nervio lesionado o ninguna de las dos cosas.', 'Un examen normal no borra un dolor.'],
    solucion: [
      '**La cordal:** nociceptivo. Hay un tejido recién operado. Es a quien más le sirve un antiinflamatorio, si puede tomarlo.',
      '**La culebrilla:** neuropático. El nervio quedó lesionado. Va al médico con la nota: «corrientazos en la costilla después de herpes zóster», más la fecha.',
      '**El dolor en todo el cuerpo:** quizá nociplástico. Lo dice el médico, no tú. Va con la nota: dos años, mal sueño, cansancio y la lista de lo que ya tomó.',
      '**Lo que no se hace:** venderles a las tres el mismo analgésico, cada vez más fuerte.',
    ],
  },

  caso: {
    titulo: 'El dolor de cabeza de todos los días', objetivo: 5,
    contexto: 'Nidia tiene 41 años y viene a una farmacia de Chiquinquirá por su caja semanal de analgésicos. Los toma casi a diario desde hace cuatro meses. Hoy cuenta algo nuevo: el dolor empezó anoche de golpe, «como un totazo», es el peor de su vida y le molesta doblar el cuello.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le doy un analgésico más fuerte y le sugiero pedir cita con el neurólogo esta semana.', correcta: false, retro: 'Una semana es demasiado. El peor dolor de la vida, de golpe y con el cuello rígido, puede ser una hemorragia.' },
      { texto: 'Le explico que tomar analgésicos a diario le causa el dolor y le propongo suspenderlos.', correcta: false, retro: 'Eso puede ser cierto para los cuatro meses. No explica lo de anoche, y lo de anoche es lo urgente.' },
      { texto: 'La mando a urgencias ya, acompañada, con la lista de lo que ha tomado.', correcta: true, retro: 'Lo nuevo manda sobre lo viejo. La conversación sobre los analgésicos diarios queda para después.' },
      { texto: 'Le tomo la presión y, si sale normal, le vendo la caja de siempre y anoto el dato.', correcta: false, retro: 'Una presión normal no descarta nada aquí. Le estarías dando una tranquilidad falsa.' },
    ],
  },

  errores: [
    { error: 'Creer que si no hay lesión visible, el dolor es inventado.', correccion: 'La definición actual habla de una experiencia, no de una herida. Hay dolores reales sin daño a la vista.' },
    { error: 'Pensar en el dolor como una escalera donde siempre se sube al más fuerte.', correccion: 'Primero se pregunta la clase de dolor. En el neuropático, los opioides son tercera línea [14].' },
    { error: 'Decirle a la persona que el antidepresivo es «para los nervios» y dejarlo ahí.', correccion: 'Muchos lo abandonan porque creen que no les creyeron. Explica que también sube el freno del dolor.' },
    { error: 'Usar los ensayos de dolor de espalda para negarle un opioide a alguien con cáncer.', correccion: 'Son dolores distintos. Lo verás en la última clase de la unidad.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué un golpe se siente en dos tiempos?', respuesta: 'Porque viaja por dos clases de fibras. Unas rápidas, que dicen dónde. Otras lentas, que traen el dolor sordo.' },
    { objetivo: 2, pregunta: '¿Qué frase te haría pensar en sensibilización central?', respuesta: 'Que duela el roce, que el dolor se haya extendido o que siga después de tocar suave.' },
    { objetivo: 3, pregunta: '¿Cómo suena un dolor neuropático?', respuesta: 'Arde, da corriente, hormiguea y muchas veces empeora de noche.' },
    { objetivo: 4, pregunta: '¿En qué parada actúan los opioides?', respuesta: 'Sobre todo en la médula y en el cerebro. No tocan la lesión: bajan la fuerza del mensaje.' },
    { objetivo: 5, pregunta: '¿Qué dolor no esperas a que mejore en la casa?', respuesta: 'El que empieza de golpe y es el peor de la vida, el que viene con fiebre, pérdida de fuerza o problemas para orinar.' },
  ],

  resumen: [
    'El dolor es una alarma y una experiencia. No hace falta ver una herida para creerlo.',
    'Viaja por la piel, el nervio, la médula y el cerebro, y hay fármacos para cada parada.',
    'Si suena mucho tiempo, el sistema se sensibiliza y duele hasta el roce.',
    '**Nociceptivo, neuropático y nociplástico no responden a lo mismo** [2].',
    'Pregunta cómo duele, no solo cuánto. Y mira qué lleva tomando.',
  ],

  referencias: [
    ATHERTON, FITZ, COX, RAJA, BASBAUM, IHOMER, WOOLF, CDC2022, LASALVIA, SCHOLZ, OPAL, SPACE, PAICE,
    SOLIMAN, SUZE,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'fisiopatología del dolor', 'dolor neuropático',
    'dolor nociplástico', 'dolor nociceptivo', 'sensibilización central', 'alodinia', 'analgésicos', 'neuropatía diabética dolorosa', 'suzetrigina',
  ],
};
