/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): Beniczky 2025 (clasificación), página de
 *     convulsiones de MedlinePlus en español.
 *   Solo resumen: Fisher 2014, Krumholz 2015, Chen 2018, Trinka 2015, Glauser
 *     2016 (guía de la AES), Kapur 2019, Harden 2017, Pantoja-Ruiz 2025, Vélez
 *     2006, Machado-Alba 2016, Millán 2020, Kwan
 *     2010; Del Brutto y Almarwani (figuras).
 *
 * Puntos discutibles:
 *   - Prevalencia en Colombia: 8,57 por mil sale de registros de atención (RIPS
 *     2019-2023); el estudio de casa en casa dio 11,3 por mil (Vélez 2006). La
 *     clase da las dos cifras y dice de dónde sale cada una. En la unidad 1 se
 *     citó otra cifra del mismo estudio poblacional.
 *   - Las dosis del estado epiléptico no se dan: el texto completo de la guía
 *     de la AES no se pudo abrir, solo su resumen.
 *   - El desenlace del caso (se decide tratar) depende de un electroencefalograma
 *     con descargas; con uno normal, esperar también habría sido razonable.
 * Todas las personas son ficticias. Cuenta propia: 50,5 + 11,6 = 62,1 % de
 * control con los dos primeros medicamentos (el total publicado es 63,7 %).
 */
import {
  ALMARWANI, BENICZKY, CHEN2018, DELBRUTTO, FISHER, GLAUSER, HARDEN, KAPUR, KRUMHOLZ, KWAN2010,
  MACHADO2016, MEDLINEPLUS, MILLAN, PANTOJA, TRINKA, VELEZ,
} from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: epilepsia y principios del tratamiento antiepiléptico',
  estiloCitas: 'vancouver',
  duracion: 26,

  bienvenida: {
    texto: 'Bienvenido y bienvenida al Curso de Farmacología del Sistema Nervioso Central. Empezamos la unidad de epilepsia, que da más miedo del que debería. Aquí no vas a memorizar veinte medicamentos de una vez. Primero vas a entender para qué se dan, cuándo se dan y qué hacer si alguien convulsiona delante de ti.',
  },
  objetivo: 'Vas a poder distinguir una crisis suelta de una epilepsia, explicar por qué se empieza con un solo medicamento y reconocer el momento en que una crisis se vuelve una urgencia.',
  gancho: {
    titulo: 'La olla que se cayó',
    texto: 'Deiver tiene 21 años y es ayudante de cocina en Puerto Asís. El sábado, a mitad del almuerzo, soltó una olla, se puso rígido y cayó al piso sacudiéndose. Duró menos de dos minutos. El lunes llega a tu farmacia con Aleida, su mamá. Ella pone un papel en el mostrador y pregunta bajito: «¿Entonces mi hijo es epiléptico para toda la vida?». Es un caso ficticio. La respuesta corta es que todavía no se sabe. Vamos a ver por qué.',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/neurocisticercosis-resonancia-y-tomografia.webp', ancho: 741, alto: 513,
      credito: { fuente: 'Del Brutto OH. Pathogens. 2022;11(10):1212, figura 1', url: 'https://doi.org/10.3390/pathogens11101212', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Seis imágenes de cerebro, por tomografía y resonancia, con quistes oscuros, anillos claros y puntos blancos de calcio.',
      pie: 'Neurocisticercosis: larvas de la tenia del cerdo dentro del cerebro. En A hay muchos quistes, y las flechas señalan la cabeza del parásito. En D, los puntos blancos son cicatrices de calcio [1]. Una crisis puede ser el primer aviso de algo así. Por eso se busca la causa antes de pensar solo en la tableta.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/electroencefalograma-punta-onda-generalizada.webp', ancho: 783, alto: 258,
      credito: { fuente: 'Almarwani RAS, Alkalbi AMB, Perez JT. Neurol Int. 2026;18(7):122, figura 1', url: 'https://doi.org/10.3390/neurolint18070122', licencia: 'CC BY 4.0', cambios: 'Se recortó el trazado superior, sin los menús del programa.' },
      alt: 'Trazado de electroencefalograma con ondas altas y picudas que aparecen a la vez en los canales de los dos lados.',
      pie: 'El electroencefalograma de una niña con epilepsia generalizada. Cada renglón es una zona de la cabeza. Las puntas seguidas de una onda salen en los dos lados al tiempo, unas tres por segundo [8]. En una epilepsia focal, en cambio, las descargas nacen en una zona.',
    },
  ],

  activacion: [
    { pregunta: '¿Alguna vez viste convulsionar a alguien? ¿Qué hizo la gente alrededor?', respuesta: 'Casi siempre alguien trata de abrirle la boca o de sujetarlo. Las dos cosas hacen daño. Al final de la clase sabrás qué hacer en cambio.' },
    { pregunta: 'De la primera clase del curso: ¿qué puede pasar si un anticonvulsivo se corta de golpe?', respuesta: 'Pueden volver las crisis, y a veces seguidas y sin parar. Guarda esa idea, porque sostiene toda la unidad.' },
  ],

  objetivos: [
    'Diferenciar una crisis epiléptica de una epilepsia.',
    'Hacer las preguntas que ayudan a saber qué tipo de crisis fue.',
    'Explicar cuándo se empieza tratamiento y por qué con un solo medicamento.',
    'Actuar ante una crisis y reconocer el estado epiléptico.',
  ],

  conceptos: [
    { icono: 'Zap', termino: 'Crisis epiléptica', definicion: 'Un rato corto en el que muchas neuronas disparan juntas y de más. Se ve como sacudidas, ausencia, un hormigueo o un olor raro.' },
    { icono: 'Repeat', termino: 'Epilepsia', definicion: 'La enfermedad de quien tiende a repetir crisis sin una causa inmediata que las provoque [2].' },
    { icono: 'Target', termino: 'Crisis focal', definicion: 'La que nace en una zona de un solo lado del cerebro, aunque después se extienda.' },
    { icono: 'Network', termino: 'Crisis generalizada', definicion: 'La que compromete desde el inicio redes de los dos lados.' },
    { icono: 'Timer', termino: 'Estado epiléptico', definicion: 'Una crisis que no se apaga sola. En la convulsiva, se trata como tal desde los cinco minutos [3].' },
  ],

  mapa: {
    centro: 'Tratar la epilepsia',
    ramas: [
      { titulo: '¿Es epilepsia?', icono: 'Search', nodos: ['Dos crisis', 'O una con alto riesgo', 'Buscar la causa'] },
      { titulo: '¿Qué crisis es?', icono: 'GitBranch', nodos: ['Focal', 'Generalizada', 'Desconocida'] },
      { titulo: '¿Con qué se empieza?', icono: 'Pill', nodos: ['Un medicamento', 'Dosis que sube', 'No cortar'] },
      { titulo: '¿Cuándo es urgente?', icono: 'AlertTriangle', nodos: ['Cinco minutos', 'No despierta', 'Se repite'] },
    ],
  },

  secciones: [
    {
      titulo: 'Una crisis no siempre es epilepsia',
      parrafos: [
        'Cualquier cerebro puede tener una crisis si lo empujan lo suficiente. Azúcar muy baja, sodio bajo, un golpe, dejar el alcohol de repente. Son crisis provocadas. Quitas la causa y puede que no vuelvan nunca.',
        'Por eso, antes de decir la palabra epilepsia, alguien tiene que hacer de detective. ¿Venía trasnochado? ¿Estrenó un medicamento? ¿Suspendió otro? A Deiver se lo preguntaron en urgencias, y todo salió limpio: el azúcar, el sodio, la tomografía. Una crisis, sin culpable a la vista.',
        'La epilepsia es otra cosa. Se diagnostica con dos crisis sin provocación, separadas por más de un día. También con una sola, si la probabilidad de repetir es de 60 % o más en los diez años siguientes. O cuando el cuadro encaja en un síndrome epiléptico conocido [2]. Esa segunda opción sorprende a mucha gente: a veces basta una.',
        '¿Y para toda la vida? No siempre. Se considera resuelta en quien lleva diez años sin crisis y los últimos cinco sin medicamento [2]. Eso ya es una mejor respuesta para Aleida.',
        'Además, Deiver no está solo. En los registros de atención de Colombia, entre 2019 y 2023, hubo cerca de 8,6 personas con epilepsia por cada mil habitantes [4]. Un estudio anterior, hecho de casa en casa, había encontrado 11,3 [5]. La diferencia tiene sentido: en un registro solo aparece quien logra una consulta.',
      ],
    },
    {
      titulo: 'Qué clase de crisis fue',
      parrafos: [
        'El medicamento se escoge según el tipo de crisis. Por eso lo más valioso que trae la familia no es la orden. Es el relato.',
        'La clasificación actual, de 2025, tiene cuatro grupos: focales, generalizadas, de inicio desconocido y sin clasificar. Después se mira la conciencia: si la persona se daba cuenta y si respondía [7]. No hace falta que te aprendas los 21 tipos. Con preguntar bien ayudas mucho.',
        'Le preguntas a Aleida cómo empezó. Ella no estaba. Pero un compañero grabó el final con el celular, y le contó algo: antes de caer, Deiver giró la cabeza a la derecha y la mano derecha le empezó a temblar sola. ¿Ves? Una mano que empieza primero hace pensar en un inicio focal. Nadie se lo había contado al médico.',
        'Lo escribes en una hoja, con la hora y la duración, para que la lleven a neurología. También le dices que guarde el video. No estás diagnosticando. Estás evitando que el dato se pierda.',
        'La causa también se busca. En Colombia hay una que se puede prevenir: la neurocisticercosis. Casi siempre llega por tragar huevos de tenia que eliminó otra persona, en manos o comida sin lavar [1]. No por comer cerdo, como cree mucha gente. En los registros nacionales aparecía en 29 de cada diez mil personas con epilepsia, y en menos de una de cada diez mil sin ella [4]. Parecen pocas. Pero para verla hace falta una imagen del cerebro, y en muchos municipios esa imagen queda a horas de camino.',
      ],
    },
    {
      titulo: 'Empezar ya o esperar',
      parrafos: [
        'Después de una primera crisis sin causa, entre 21 y 45 de cada cien adultos repiten en los dos primeros años. El riesgo sube si hay una lesión en el cerebro, si el electroencefalograma muestra descargas o si la crisis fue dormido [6].',
        'Tratar de una vez baja la probabilidad de repetir en esos dos años. A largo plazo, en cambio, no cambia el pronóstico [6]. O sea que esperar con vigilancia puede ser razonable. No es descuido. Es una decisión que se conversa, porque el medicamento también cobra: entre 7 y 31 % tiene efectos adversos, casi siempre leves y reversibles [6].',
        '¿Qué se pone en la balanza? Si maneja moto, si trabaja con fuego, si vive solo, si le aterra repetir. A Deiver la cocina le pesa. Una olla de aceite hirviendo no perdona dos minutos de ausencia. Mientras se decide, él y su jefe pueden acordar tareas lejos del fuego, y que no se bañe en el río sin compañía. Eso no lo receta nadie, y evita quemaduras y ahogamientos.',
        'Hay otra razón para tomarse en serio el control. Existe la muerte súbita en epilepsia. Es poco común: cerca de 1,2 adultos por cada mil al año. El principal factor de riesgo son las crisis tonicoclónicas generalizadas, sobre todo si son frecuentes [9]. Se dice con calma, y se dice. Muchas familias se enteran tarde.',
      ],
    },
    {
      titulo: 'Uno solo, bien llevado',
      parrafos: [
        'Un estudio en Glasgow siguió durante años a 1.795 personas recién diagnosticadas. Casi 64 de cada cien llegaron a pasar un año o más sin crisis. La mitad del grupo lo logró con el primer medicamento. El segundo sumó 11,6 %. El tercero, apenas 4,4 % [10].',
        'De ahí salen dos ideas. Una da esperanza: el primer intento, bien escogido y bien tomado, es el que más rinde. La otra pide actuar: si dos medicamentos bien escogidos y bien tomados fallan, ya se habla de epilepsia resistente [11]. Ahí no se trata de probar siete más en silencio. Se remite a un centro de epilepsia, donde se revisa si el diagnóstico es correcto y si hay otras salidas, como la cirugía.',
        'Y casi siempre se empieza con uno. De quienes quedaron controlados en ese estudio, el 86,8 % tomaba un solo fármaco [10]. Menos efectos, menos interacciones, menos olvidos. Se comienza con poco y se sube despacio, hasta que las crisis paren o el cuerpo proteste. Ese «despacio» hay que explicarlo, porque mucha gente espera que la primera tableta lo arregle todo. Si convulsiona en la segunda semana, cree que no sirve, y la deja.',
        '¿Y qué falla más? A menudo, algo tan simple como tomarlo. En un estudio colombiano, quienes eran constantes con el tratamiento tuvieron mucho menos riesgo de fracaso [12]. Ahí entras tú: una fórmula incompleta, una marca que cambió, un «se me acabó el viernes». Un antiepiléptico no se corta de golpe. Ni por un fin de semana.',
      ],
    },
    {
      titulo: 'Cinco minutos',
      parrafos: [
        'La mayoría de las crisis para sola [13]. Mientras tanto, protege la cabeza, afloja la ropa del cuello y ponlo de lado. No lo sujetes. No le metas nada en la boca, ni una cuchara ni tus dedos. Quédate hasta que despierte [13]. Y mira el reloj.',
        'El reloj importa. Una crisis convulsiva que llega a cinco minutos ya no se va a apagar fácil: es un estado epiléptico. A los treinta puede dejar daño permanente [3]. En hospitales de Medellín, casi 17 de cada cien adultos con estado epiléptico murieron durante la hospitalización [14].',
        'Lo primero que se da es una benzodiacepina. En adultos, el midazolam intramuscular le ganó al lorazepam intravenoso cuando todavía no hay vena. ¿Y el miedo a que deje de respirar? La depresión respiratoria fue menor con la benzodiacepina que con placebo [15]. Lo que ahoga es la crisis que sigue.',
        'Si no cede, viene un segundo medicamento por la vena. Levetiracetam, fosfenitoína y valproato funcionaron en cerca de la mitad de los casos cada uno, sin un ganador [16].',
        'Deiver volvió a las tres semanas. El electroencefalograma mostró descargas en el lado izquierdo, y con neurología decidieron empezar tratamiento. Aleida ya no preguntó si era para siempre. Preguntó a qué hora se la daba.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'De una crisis a un diagnóstico',
      alt: 'Cuatro pasos: descartar una causa inmediata, contar las crisis, estimar el riesgo de repetir y poner nombre al tipo.',
      origen: 'Una crisis',
      nodos: [
        { icono: 'Search', titulo: 'Causa inmediata', efecto: '¿La provocó algo?', texto: 'Azúcar o sodio bajos, golpe, alcohol, fiebre, un medicamento.', tono: 'alerta' },
        { icono: 'Repeat', titulo: 'Cuántas', efecto: '¿Es la segunda?', texto: 'Dos sin provocación, separadas por más de un día [2].', tono: 'normal' },
        { icono: 'Percent', titulo: 'Riesgo de repetir', efecto: '¿Llega a 60 %?', texto: 'Una lesión o descargas en el trazado lo suben [6].', tono: 'normal' },
        { icono: 'Tag', titulo: 'Tipo', efecto: '¿Dónde empezó?', texto: 'Focal, generalizada, desconocida o sin clasificar [7].', tono: 'bien' },
      ],
      resultado: 'Solo entonces se habla de epilepsia y se escoge un medicamento.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuánto suma cada medicamento',
      alt: 'Barras: el primer medicamento controla a 50,5 por ciento, el segundo suma 11,6 y el tercero 4,4.',
      eje: 'Personas que quedaron un año sin crisis, por ciento',
      barras: [
        { etiqueta: 'Con el primero', valor: 50.5, rotulo: '50,5 %', tono: 'bien' },
        { etiqueta: 'Lo que suma el segundo', valor: 11.6, rotulo: '11,6 %', tono: 'normal' },
        { etiqueta: 'Lo que suma el tercero', valor: 4.4, rotulo: '4,4 %', tono: 'alerta' },
      ],
      nota: 'Es un solo centro de Escocia, con 1.795 personas. El segundo y el tercero se dieron a quienes el anterior no les sirvió o no lo toleraron.',
      fuente: 'Chen 2018 [10]',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Una crisis convulsiva, minuto a minuto',
      alt: 'Cuatro momentos: al comenzar, de dos a cinco minutos, desde los cinco minutos y a los treinta minutos.',
      hitos: [
        { cuando: 'Minuto 0', titulo: 'Proteger', texto: 'De lado, la cabeza cuidada, nada en la boca. Mirar la hora.', tono: 'normal' },
        { cuando: 'Entre 2 y 5', titulo: 'Pedir ayuda', texto: 'Llamar al 123. Antes, si es la primera crisis, hay embarazo o se golpeó [13].', tono: 'alerta' },
        { cuando: 'Minuto 5', titulo: 'Estado epiléptico', texto: 'Benzodiacepina ya, por la vía que esté disponible.', tono: 'alto' },
        { cuando: 'Minuto 30', titulo: 'Riesgo de daño', texto: 'Desde aquí puede quedar daño a largo plazo [3].', tono: 'alto' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Tratar no es lo mismo que curar',
      texto: 'Los antiepilépticos evitan crisis mientras se toman. No borran la causa. Por eso saltarse dosis se nota pronto, y por eso esperar tras una primera crisis no arruina el futuro.',
    },
  ],

  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un hombre con diabetes convulsionó con el azúcar en 32. Nunca le había pasado. ¿Qué le explicas a la esposa?',
      opciones: [
        { texto: 'Que ya se puede hablar de epilepsia, porque convulsionó.', correcta: false, retro: 'Convulsionar no alcanza. Esta crisis tuvo un culpable a la vista.' },
        { texto: 'Que fue una crisis provocada, y que hay que evitar esas bajas de azúcar.', correcta: true, retro: 'Eso es. Lo urgente es revisar qué pasó con la insulina o la comida, y avisar al médico.' },
        { texto: 'Que hay que esperar otra crisis igual para saber si era el azúcar.', correcta: false, retro: 'Nadie quiere otra. La causa se corrige hoy.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien lleva su primer antiepiléptico hace un mes, con la dosis más baja, y tuvo una crisis. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que hay que agregarle otro medicamento, porque el primero ya falló.', correcta: false, retro: 'Todavía no se sabe. Quizá la dosis está subiendo, o se saltó tomas.' },
        { texto: 'Que conviene revisar cómo lo toma y si la dosis ya llegó a donde iba.', correcta: true, retro: 'Primero eso. Un medicamento solo falla cuando se tomó bien y en dosis suficiente.' },
        { texto: 'Que su epilepsia es de las que no responden a ningún tratamiento.', correcta: false, retro: 'Para decir eso deben fallar dos medicamentos adecuados y bien tomados.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 2, titulo: 'Practica el relato de una crisis', texto: 'Un caso para preguntar, ordenar lo que cuenta la familia y decidir qué sigue.', boton: 'Resolver el caso', ruta: '/casos-clinicos/epilepsia' },
    { titulo: 'Ponte a prueba', texto: 'Preguntas de mostrador para llegar con buen ritmo a la próxima clase.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],

  ejemploResuelto: {
    titulo: 'Cinco preguntas para la familia',
    enunciado: 'Llega alguien que vio una primera crisis. Está asustado y mezcla todo. Así puedes ordenar la charla en dos minutos. Es un guion inventado.',
    pasos: [
      { titulo: 'El comienzo', accion: '«¿Qué fue lo primero que notó, antes de que cayera?».', porque: 'El inicio separa lo focal de lo generalizado. Es lo que más se olvida.' },
      { titulo: 'La conciencia', accion: '«¿Le contestaba? ¿Después se acordó?».', porque: 'La clasificación mira si se daba cuenta y si respondía [7].' },
      { titulo: 'El reloj', accion: '«¿Cuánto duró? ¿Cuánto tardó en volver en sí?».', porque: 'Cinco minutos cambian el manejo [3].' },
      { titulo: 'El empujón', accion: '«¿Venía enfermo, sin dormir, tomando algo nuevo, o dejó de tomar algo?».', porque: 'Busca una crisis provocada. Los medicamentos también cuentan.' },
      { titulo: 'La hoja', accion: 'Lo escribes y se lo entregas para la consulta.', porque: 'Dentro de una semana la familia ya no recordará el orden.' },
    ],
    conclusion: 'No pusiste un nombre. Dejaste listo lo que el neurólogo necesita para ponerlo.',
  },

  practica: {
    titulo: 'La llamada de una profesora', objetivo: [2, 4],
    enunciado: 'Una profesora de primaria te llama. Un niño de 8 años se quedó mirando al vacío unos diez segundos, varias veces hoy, y siguió como si nada. Además pregunta qué hacer si un día alguno convulsiona en el salón. Todo es ficticio.',
    preguntas: ['¿Qué le preguntas sobre el niño?', '¿Qué le recomiendas hacer con lo que vio?', '¿Qué cuatro cosas le enseñas para una crisis convulsiva?'],
    pistas: ['No todas las crisis sacuden el cuerpo.', 'Acuérdate de lo que no se hace con la boca.'],
    solucion: [
      '**Preguntar:** si responde cuando lo llaman en ese momento, si parpadea o mueve la boca, cuántas veces al día y si el rendimiento bajó.',
      '**Recomendar:** contarle a la familia y grabar un episodio si ellos lo autorizan. Podría ser distracción o una crisis de ausencia. Lo decide la consulta.',
      '**Enseñar:** de lado, cabeza protegida, nada en la boca y mirar el reloj. Llamar al 123 si es la primera vez, si pasa de dos a cinco minutos o si no despierta [13].',
    ],
  },

  caso: {
    titulo: 'Un sábado en la fila', objetivo: 4,
    contexto: 'Una mujer cae en la fila de tu farmacia y empieza a sacudirse. Lleva un brazalete que dice «epilepsia». Un señor quiere abrirle la boca con un lapicero. Miras el reloj: han pasado cuatro minutos y sigue igual.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Esperar a que pare, porque ella ya tiene el diagnóstico y estas crisis suelen ceder solas.', correcta: false, retro: 'Muchas ceden, sí. Esta ya casi cumple cinco minutos, y ahí dejan de ceder.' },
      { texto: 'Ponerla de lado, apartar el lapicero, pedir que llamen al 123 y seguir contando el tiempo.', correcta: true, retro: 'Proteges, pides ayuda y mides. El dato de los minutos le servirá mucho a la ambulancia.' },
      { texto: 'Buscar en su bolso el medicamento y dárselo con un poco de agua antes de que llegue la ambulancia.', correcta: false, retro: 'No puede tragar. Terminaría en el pulmón.' },
      { texto: 'Pedir que entre varios la sujeten fuerte de brazos y piernas hasta que se calme.', correcta: false, retro: 'Sujetar no apaga la crisis y puede lastimarla.' },
    ],
  },

  errores: [
    { error: 'Decir «es epiléptico» después de cualquier convulsión.', correccion: 'Primero se busca una causa inmediata. Y siempre es mejor decir «tiene epilepsia»: es una enfermedad, no un apellido.' },
    { error: 'Pensar que no tratar una primera crisis es abandonar.', correccion: 'Puede ser una decisión razonable. Tratar ya baja la repetición en dos años, pero no cambia el largo plazo [6].' },
    { error: 'No dar la benzodiacepina por miedo a que deje de respirar.', correccion: 'En los ensayos hubo menos depresión respiratoria con ella que con placebo [15]. Igual se vigila la respiración.' },
    { error: 'Vender «unas pocas» y que vuelva la otra semana, sin preguntar si ya se quedó sin tomas.', correccion: 'Pregunta cuántas le quedan. Quedarse sin antiepiléptico es un riesgo que se puede prever.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Cuándo una sola crisis alcanza para hablar de epilepsia?', respuesta: 'Cuando la probabilidad de repetir es de 60 % o más en diez años, o cuando encaja en un síndrome epiléptico.' },
    { objetivo: 2, pregunta: '¿Por qué importa si una mano tembló primero?', respuesta: 'Porque sugiere que la crisis nació en una zona, es decir, que es focal. Eso orienta el medicamento.' },
    { objetivo: 3, pregunta: '¿Qué parte del grupo de Glasgow se controló con el primer medicamento?', respuesta: 'Cerca de la mitad. El segundo sumó 11,6 % y el tercero 4,4 %.' },
    { objetivo: 4, pregunta: '¿A los cuántos minutos se trata una convulsión como estado epiléptico?', respuesta: 'A los cinco.' },
  ],

  resumen: [
    'Una crisis provocada no es epilepsia. **Primero se busca la causa.**',
    'El relato de cómo empezó vale tanto como un examen.',
    'Se empieza con un solo medicamento, bajo y subiendo. La mitad se controla con el primero [10].',
    'Si dos medicamentos adecuados fallan, se remite. Y ninguno se corta de golpe.',
    'A los cinco minutos de convulsión ya es una urgencia: benzodiacepina y 123.',
  ],

  referencias: [
    DELBRUTTO, FISHER, TRINKA, PANTOJA, VELEZ, KRUMHOLZ, BENICZKY, ALMARWANI, HARDEN, CHEN2018,
    KWAN2010, MACHADO2016, MEDLINEPLUS, MILLAN, GLAUSER, KAPUR,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'epilepsia', 'primera crisis epiléptica', 'crisis focal y generalizada',
    'estado epiléptico cinco minutos', 'monoterapia en epilepsia', 'primeros auxilios convulsión', 'epilepsia en Colombia', 'atención farmacéutica en epilepsia',
  ],
};
