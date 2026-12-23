/**
 * El caso de Ulpiano es ficticio, construido para estudiar. También los de la práctica, el ejemplo y el caso corto.
 *
 * Fuentes abiertas el 22-dic-2026.
 * Texto completo: Ylli 2019 y Zhang 2025 (coma mixedematoso), Liu 2023 (interacciones), Duntas 2019, Vacante 2019,
 *   Benvenga 2019 y Saboo 2026 (cambio de marca).
 * Solo resumen: Brito 2022 y Flinterman 2020 (cambio de marca).
 *
 * Diferencias entre fuentes que la clase muestra:
 *   Cambio de marca. Brito (Estados Unidos, 2.780 parejas) no encuentra diferencia. Flinterman (Países Bajos) encuentra
 *     poca con dosis de hasta 100 µg y mucha por encima. Saboo (India, 142 personas, autores de un laboratorio que
 *     fabrica el medicamento) ve que casi todos siguen con la misma dosis. Benvenga (revisión pagada por otro
 *     fabricante) recomienda no cambiar y, si se cambia, medir la TSH.
 *   No se nombran marcas ni se compara la calidad de los productos.
 *
 * Cálculos propios:
 *   Brito: 100 − 82,7 = 17,3 % fuera de rango sin cambio; 100 − 84,5 = 15,5 % con cambio.
 *   Flinterman: 24 − 19 = 5 puntos con dosis de hasta 100 µg; 63 − 24 = 39 puntos por encima.
 *   Zhang: 271 de 698 = 38,8 %.
 */
import { ylli, zhang, benvenga, liuH, brito, flinterman, saboo, duntas, vacante } from './fuentes.mjs';

export default {
  titulo: 'Caso: hipotiroidismo descompensado por interacciones y cambio de marca',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy no hay tema nuevo: hay un caso. Tiene una urgencia al comienzo, un sospechoso que todos señalan y un almanaque de cocina que cuenta otra historia.' },
  objetivo: 'El objetivo de esta clase es que puedas reconocer un hipotiroidismo que se volvió urgencia, ordenar en el tiempo lo que cambió antes de que la TSH subiera, y hablar del cambio de marca con lo que los estudios muestran, sin asustar y sin restarle importancia.',
  gancho: {
    titulo: 'La caja nueva',
    texto: 'Samaniego, Nariño, lunes de helada. Una mujer pone sobre el mostrador una caja de levotiroxina casi sin empezar. «Me la cambia por la de antes, por favor», dice. «Desde que a mi papá le dieron esta, se nos fue apagando». Su papá es Ulpiano, tiene setenta y un años y encuaderna libros. «¿Cómo así que se fue apagando?», preguntas. «Está dormido desde ayer. Lo despierto, me contesta enredado y se vuelve a dormir. Y está helado, aunque le puse tres ruanas». Ella vino por una caja. Tú acabas de dejar de pensar en la caja.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un equipo de farmacia rodea a una compañera que muestra un frasco y explica.',
      pie: 'Un caso se aprende mejor entre varios. Antes de seguir, decide qué harías tú con esa caja.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/electrocardiograma-lento-en-hipotiroidismo.webp', ancho: 750, alto: 313, credito: { fuente: 'Al Janabi T, Gupta V, Naintara FNU, et al. Cureus. 2024;16(10):e70617, figura 1', url: 'https://doi.org/10.7759/cureus.70617', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma de doce derivaciones. Los latidos están muy separados y las ondas son pequeñas.',
      pie: 'Electrocardiograma de un hombre con tiroiditis de Hashimoto y una TSH mayor de 100. El corazón late despacio y las ondas se ven bajas. Sin hormona, casi todo va más lento, también el pulso.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/liquido-alrededor-del-corazon-en-mixedema.webp', ancho: 750, alto: 484, credito: { fuente: 'Saad H, Horani O, Truscinski J, et al. Cureus. 2026;18(7):e112848, figura 1', url: 'https://doi.org/10.7759/cureus.112848', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tomografía de tórax en corte transversal. Un anillo gris de líquido rodea el corazón; flechas amarillas lo señalan.',
      pie: 'Líquido alrededor del corazón, señalado por las flechas, en una mujer que llegó somnolienta, confusa y con la piel fría. Tenía la TSH en 61. No se ve desde afuera: hay que llegar al hospital para encontrarlo.',
    },
  ],
  activacion: [
    {
      pregunta: 'De la clase de levotiroxina: ¿qué dos cosas hacen que una tableta de siempre deje de alcanzar sin que nadie toque la dosis?',
      respuesta: 'Algo que se le pega, como el hierro o el calcio, y algo que le quita ácido al estómago, como el omeprazol.',
    },
    {
      pregunta: 'Si llegas tarde a una reunión y justo se va la luz, ¿quién la apagó?',
      respuesta: 'Tú no, aunque hayas sido lo último que pasó. Que algo llegue de último no lo hace culpable.',
    },
  ],
  objetivos: [
    'Reconocer las señales de un coma mixedematoso y actuar de inmediato.',
    'Ordenar en el tiempo los cambios que explican una TSH que sube.',
    'Explicar lo que muestran los estudios sobre el cambio de marca, con sus desacuerdos.',
    'Proponer un plan de horarios y control después de la descompensación.',
  ],
  conceptos: [
    { icono: 'Snowflake', termino: 'Coma mixedematoso', definicion: 'El extremo del hipotiroidismo: mente lenta, cuerpo frío y órganos que fallan. No hace falta estar en coma [1].' },
    { icono: 'Zap', termino: 'Precipitante', definicion: 'Lo que empuja a alguien que ya venía mal: una infección, el frío o un sedante [2].' },
    { icono: 'CalendarClock', termino: 'Línea de tiempo', definicion: 'La lista de cambios con fecha. Sirve para saber qué pasó antes y qué pasó después.' },
    { icono: 'Repeat', termino: 'Cambio de marca', definicion: 'La misma medicina y la misma dosis, hecha por otro laboratorio. Puede traer otros ingredientes de relleno [3].' },
  ],
  mapa: {
    centro: 'El caso de Ulpiano',
    ramas: [
      { titulo: 'Primero', icono: 'AlertTriangle', nodos: ['Dormido, frío, confuso', 'Línea de emergencias'] },
      { titulo: 'Después, las fechas', icono: 'CalendarClock', nodos: ['Marzo: hierro y omeprazol', 'Junio: TSH ya alta', 'Julio: caja nueva'] },
      { titulo: 'La marca', icono: 'Repeat', nodos: ['Los estudios no coinciden', 'TSH 6 semanas después', 'No botar la caja'] },
      { titulo: 'El plan', icono: 'ClipboardCheck', nodos: ['Hierro, 4 horas después', 'Sin sedantes prestados', 'Fecha de la próxima TSH'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero el papá, luego la caja',
      parrafos: [
        'Le haces cuatro preguntas rápidas. ¿Responde con sentido? A medias. ¿Está frío al tocarle la barriga, no solo las manos? Sí. ¿Respira despacio? «Como con pereza». ¿Ha estado enfermo? «Tosiendo, desde el jueves».',
        'Una persona con hipotiroidismo que está **dormida, confusa y fría** no necesita otra caja. Necesita un hospital. Marcas a la línea de emergencias ahí mismo y le pasas el teléfono.',
        'Mientras llega la ambulancia le das tres indicaciones. Que lo cubra con cobijas corrientes. Nada de bolsas de agua caliente ni mantas eléctricas: abrir de golpe los vasos de la piel puede tumbarle la presión [1]. Que no le dé comida, agua ni tabletas mientras esté así de dormido, porque puede ahogarse. Y que no intente reponer con dos o tres levotiroxinas juntas.',
        'Le pides una cosa más: que lleve **todas** las cajas de la casa. También las que no son de él.',
      ],
    },
    {
      titulo: 'Cuando todo va en cámara lenta',
      parrafos: [
        'Lo que sospechas tiene un nombre que confunde: **coma mixedematoso**. Muchas personas no llegan en coma. Llegan dormidas, desorientadas, lentas [1].',
        'Piensa en lo que hace la hormona tiroidea: sostiene el calor, el pulso, la respiración y el pensamiento. Cuando falta durante meses, el cuerpo se acomoda bajando todo un poco. Aguanta así, a duras penas. Hasta que algo lo empuja.',
        'Ese empujón aparece en unos **ocho de cada diez** casos. Una infección es lo más frecuente, y después el frío. También los sedantes, los analgésicos fuertes y algunos antidepresivos [2]. Y hay una trampa: la infección puede venir sin fiebre, porque el cuerpo no logra calentarse [1]. La tos de Ulpiano, sin fiebre, no tranquiliza.',
        'Es muy raro. Pero una revisión que reunió casi setecientos casos encontró que murieron **cerca de cuatro de cada diez** [2]. Por eso no se espera el resultado de la TSH para actuar. El diagnóstico se hace con la persona al frente, y el tratamiento empieza en cuidados intensivos [1].',
        'Allá le darán hormona tiroidea por la vena. Antes, un corticoide [1]. Si además le fallan las suprarrenales, acelerar el cuerpo sin cortisol sería peligroso. Los dos ejes de esta unidad se encuentran en esa camilla.',
      ],
    },
    {
      titulo: 'El almanaque de la cocina',
      parrafos: [
        'Ulpiano llegó al hospital con treinta y tres grados de temperatura, el pulso en cuarenta y seis y una neumonía. La TSH salió en 74. El martes, su hija vuelve a la farmacia. Él ya abre los ojos. «Fue la caja», repite. «Yo quiero que quede escrito».',
        'Tú no le discutes. Le pides ayuda para poner fechas. En la casa tienen un almanaque donde anotan todo: las citas, los exámenes, los libros entregados. Lo trajo en el bolso.',
        '**Enero.** TSH en 2,6. Todo en orden, con 100 microgramos. **Marzo.** Le encuentran anemia y le mandan hierro. En la misma cita, omeprazol. Ella le arma un vasito con todo lo de la mañana, para que no se le olvide. La levotiroxina, el hierro y el omeprazol caen juntos.',
        '**Junio.** TSH en 8,9. Aquí te detienes. Le muestras la fecha con el dedo. «¿Cuándo le dieron la caja nueva?». Ella busca. «En julio», dice. Y se queda callada.',
        'La TSH ya venía subiendo **un mes antes** de que esa caja existiera en la casa. El hierro se le pega a la hormona y la deja en el intestino. En un grupo de catorce personas, la TSH pasó de menos de dos a más de cinco en doce semanas, solo con eso [4]. Marzo a junio son doce semanas.',
        'El omeprazol pudo sumar por otro lado. Con menos ácido, la tableta se deshace peor [4]. Dos frenos distintos, puestos el mismo día, en el mismo vasito.',
        'Faltaba septiembre. Se resfría. Hiela en la vereda. Y una vecina, con cariño, le presta una pastilla para dormir. El hierro lo había dejado sin reservas. La neumonía, el frío y el sedante lo empujaron.',
      ],
    },
    {
      titulo: '¿Y la caja no tuvo nada que ver?',
      parrafos: [
        'Sería cómodo decirle que no. Pero sería decir más de lo que sabes. La pregunta es buena, y los estudios **no contestan lo mismo**.',
        'En Estados Unidos compararon casi tres mil personas que cambiaron de un genérico a otro con casi tres mil que no. La TSH quedó normal en ochenta y cinco de cada cien de las que cambiaron. En las que no, en ochenta y tres [5]. Ninguna diferencia que importe.',
        'En los Países Bajos, un laboratorio dejó de surtir y miles de personas tuvieron que cambiar. Con dosis de hasta 100 microgramos, la TSH se salió del rango un poco más. Con dosis **mayores de 100**, se salió en más de seis de cada diez, casi siempre porque sobraba hormona [6].',
        'En India siguieron a ciento cuarenta y dos personas que cambiaron. Nueve de cada diez siguieron con la misma dosis. Varios autores trabajan en un laboratorio que la fabrica, y conviene saberlo [7]. También conviene saber que la revisión que recomienda no cambiar nunca de preparado la pagó otro fabricante [3].',
        'Entonces, ¿qué se hace? Algo en lo que casi todos caben. La levotiroxina se mueve en un margen estrecho. Si alguien está bien, no se le cambia el producto sin motivo. Y si el cambio llega, porque llega, se avisa y se mide la **TSH a las seis semanas** [3]. Eso no convierte a la caja nueva en mala. Muchas personas cambian y no les pasa nada.',
        'A Ulpiano, con 100 microgramos, el cambio pudo sumarle o restarle un poco. No explica una TSH de 74. Y no puede explicar un 8,9 de un mes antes.',
      ],
    },
    {
      titulo: 'Lo que quedó pegado en la nevera',
      parrafos: [
        'A la hija le quedó una espina: ella había armado el vasito. Le dices la verdad. Lo hizo para cuidarlo, y nadie le advirtió que esas tabletas no podían ir juntas. Cuando le entregaron el hierro, bastaba una pregunta: «¿Él toma algo para la tiroides?». Esa pregunta le tocaba a la farmacia, no a ella.',
        'Ulpiano salió del hospital a los trece días. Con la misma dosis y con la misma caja. El médico revisó el omeprazol y lo suspendió, porque ya no tenía razón para tomarlo. El hierro se quedó, pero cambió de hora.',
        'Armaste el horario con la hija. Levotiroxina a las cinco, con agua. Desayuno a las seis. El hierro, con el almuerzo, **más de cuatro horas después**. El vasito de la mañana quedó con una sola tableta.',
        'Debajo escribieron tres reglas. Ningún medicamento prestado. Todo medicamento nuevo se pregunta primero en la farmacia. Si está muy dormido, muy frío o confundido, línea de emergencias, sin esperar a mañana.',
        'La TSH tenía fecha: seis semanas [8]. Salió en 5,1. La hija se asustó, porque el papel la marcaba en rojo. A los setenta y un años, su médico buscaba un número entre cuatro y seis [9]. Estaba donde debía.',
        'En diciembre, Ulpiano pasó en persona. Traía un paquete. Había terminado de coser el libro que dejó a medias en septiembre. «Mi hija ya no pelea con las cajas», contó. «Ahora anota la fecha en que llegan».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'Hipotiroidismo y algo anda mal: ¿cita o emergencia?',
      alt: 'Flujo de decisión: somnolencia, confusión o cuerpo frío lleva a la línea de emergencias; ahogo o dolor en el pecho, a urgencias; cansancio y estreñimiento sin esos signos, a cita con TSH.',
      preguntas: [
        {
          pregunta: '¿Está muy dormido, confuso o frío al tocarle el tronco?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Línea de emergencias ya. Cobijas corrientes, nada por la boca.', tono: 'alto' },
            { cuando: 'No', hacer: 'Pregunta por el corazón y la respiración.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Tiene ahogo, dolor en el pecho o desmayos?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Urgencias hoy, con todas las cajas.', tono: 'alto' },
            { cuando: 'No', hacer: 'Revisa cansancio, frío leve, estreñimiento.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Cambió algún medicamento, suplemento o la marca en estos meses?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Anota las fechas y pide cita para medir TSH.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pregunta cómo la toma y cuándo fue la última TSH.', tono: 'normal' },
          ],
        },
      ],
      nota: 'Una infección puede no dar fiebre en estas personas. Que «no tenga calentura» no descarta nada.',
      fuente: 'Primera pregunta: Ylli et al., 2019 [1] y Zhang et al., 2025 [2]. Las otras dos son orientación para el mostrador.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'El almanaque de Ulpiano',
      alt: 'Línea de tiempo del caso de enero a septiembre: TSH normal, inicio de hierro y omeprazol, TSH alta, cambio de marca, y descompensación.',
      hitos: [
        { cuando: 'Enero', titulo: 'TSH 2,6', texto: 'Levotiroxina de 100 microgramos. Todo en orden.', tono: 'bien' },
        { cuando: 'Marzo', titulo: 'Hierro y omeprazol', texto: 'Los toma junto con la levotiroxina.', tono: 'alerta' },
        { cuando: 'Junio', titulo: 'TSH 8,9', texto: 'Ya está alta. La caja es la de siempre.', tono: 'alto' },
        { cuando: 'Julio', titulo: 'Cambia la marca', texto: 'Misma dosis, otro laboratorio.', tono: 'normal' },
        { cuando: 'Septiembre', titulo: 'TSH 74 y urgencias', texto: 'Neumonía, helada y un sedante prestado.', tono: 'alto' },
      ],
      nota: 'Caso ficticio. Tapa con la mano la fila de julio: la historia se entiende igual.',
      fuente: 'Efecto del hierro en la TSH: Liu et al., 2023 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'TSH fuera de rango: con cambio y sin cambio',
      alt: 'Gráfico de barras con el porcentaje de personas con TSH fuera de rango. Estados Unidos: 17,3 sin cambio y 15,5 con cambio. Países Bajos hasta 100 microgramos: 19 y 24. Países Bajos más de 100 microgramos: 24 y 63.',
      eje: 'Personas con la TSH fuera de rango, de cada 100',
      barras: [
        { etiqueta: 'EE. UU., sin cambio', valor: 17.3, rotulo: '17,3', tono: 'normal' },
        { etiqueta: 'EE. UU., con cambio', valor: 15.5, rotulo: '15,5', tono: 'bien' },
        { etiqueta: 'Países Bajos, hasta 100 µg, sin cambio', valor: 19, rotulo: '19', tono: 'normal' },
        { etiqueta: 'Países Bajos, hasta 100 µg, con cambio', valor: 24, rotulo: '24', tono: 'alerta' },
        { etiqueta: 'Países Bajos, más de 100 µg, sin cambio', valor: 24, rotulo: '24', tono: 'normal' },
        { etiqueta: 'Países Bajos, más de 100 µg, con cambio', valor: 63, rotulo: '63', tono: 'alto' },
      ],
      nota: 'Son poblaciones y productos distintos: no se pueden sumar ni promediar. Los dos valores de Estados Unidos se calcularon restando de 100 las personas con TSH normal.',
      fuente: 'Brito et al., 2022, resumen [5]; Flinterman et al., 2020, resumen [6].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Los sospechosos, uno por uno',
      alt: 'Tabla de los cambios que tuvo Ulpiano, si ocurrieron antes de que la TSH subiera y qué papel pudieron tener.',
      columnas: ['Cambio', '¿Antes de la TSH de junio?', 'Qué papel pudo tener'],
      filas: [
        ['Hierro junto a la hormona', 'Sí, tres meses', 'Explica bien la subida'],
        ['Omeprazol', 'Sí, tres meses', 'Pudo sumar'],
        ['Caja de otra marca', 'No, un mes después', 'No explica junio; después, no se sabe'],
        ['Neumonía y helada', 'No', 'Empujaron la crisis'],
        ['Sedante prestado', 'No', 'Empujó la crisis'],
      ],
      nota: 'Decir «no se sabe» también es una respuesta. Es más honesta que elegir un culpable.',
      fuente: 'Análisis propio del caso, con Liu et al., 2023 [4] y Zhang et al., 2025 [2].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta', titulo: 'Dormido, confuso y frío',
      texto: 'En alguien con hipotiroidismo, esas tres palabras juntas son línea de emergencias. No se espera la TSH ni se dan tabletas de más.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'Primero las fechas, después el culpable',
      texto: 'Lo último que cambió es lo primero que se señala. Pon cada cambio en su mes y mira si la TSH ya venía alta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer de 78 años con hipotiroidismo está «atontada» desde la mañana. Tiene 34,5 grados, tos y nada de fiebre. La familia quiere esperar la TSH de mañana. ¿Qué dices?',
      opciones: [
        { texto: 'Que esperen: sin fiebre no puede haber infección', correcta: false, retro: 'En estas personas la infección puede venir sin fiebre. La temperatura baja es la alarma.' },
        { texto: 'Que es una emergencia y se llama sin esperar el examen', correcta: true, retro: 'Correcto. El diagnóstico se sospecha con la persona al frente. El examen confirma después.' },
        { texto: 'Que le den dos tabletas y la dejen dormir abrigada', correcta: false, retro: 'Puede ahogarse al tragar, y una dosis doble no la saca de ahí. Necesita hospital.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'A una mujer le cambian la marca en abril. En mayo empieza calcio con el desayuno, media hora después de la hormona. En agosto la TSH sale en 7. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que fue la marca, porque cambió primero que el calcio', correcta: false, retro: 'Ser primero tampoco basta. El calcio está demasiado cerca y puede explicarlo.' },
        { texto: 'Que fue el calcio, y la marca queda descartada', correcta: false, retro: 'Es lo más probable, pero no puedes descartar la marca: los dos cambios van antes de la TSH.' },
        { texto: 'Que hay dos candidatos; se corrige el calcio y se repite', correcta: true, retro: 'Eso es. Se separa el calcio cuatro horas, se mide a las seis semanas y se mira qué queda por explicar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre toma 150 microgramos, está estable, y esta vez le entregan otra marca. «¿Me va a hacer daño?», pregunta. ¿Qué respuesta es más fiel a los estudios?',
      opciones: [
        { texto: '«Es la misma medicina; puede olvidarse del asunto»', correcta: false, retro: 'Con más de 100 microgramos, un estudio grande vio que la TSH se movía en muchas personas.' },
        { texto: '«Muchos siguen igual; mida la TSH en seis semanas»', correcta: true, retro: 'Sí. Es honesto, no asusta y deja una fecha. Y que avise antes si siente palpitaciones o temblor.' },
        { texto: '«No la reciba; exija la anterior aunque quede sin dosis»', correcta: false, retro: 'Quedarse sin tomarla sí hace daño. La nueva se puede usar mientras se controla.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Qué anotar cuando cambia la caja',
      texto: 'Este artículo del sitio trae la lista de datos que conviene llevar a la consulta. Compárala con el almanaque de Ulpiano.',
      boton: 'Ver qué anotar', ruta: '/articulos/cambio-de-marca-levotiroxina',
    },
    {
      titulo: 'Otro caso, menos urgente',
      texto: 'Una mujer de 45 años con la TSH alta y varios cambios a la vez. Ordena las fechas antes de contestar.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/hipotiroidismo',
    },
  ],
  ejemploResuelto: {
    titulo: 'Cómo se arma una línea de tiempo en cinco minutos',
    enunciado: 'Una mujer de 60 años dice que «la levotiroxina ya no le hace». Toma 88 µg. Trae una bolsa con cajas y dos exámenes: TSH 2,1 en febrero y 6,8 en octubre.',
    pasos: [
      { titulo: 'Marca los exámenes', accion: 'Febrero, 2,1. Octubre, 6,8. Lo que buscas está entre esas dos fechas.', porque: 'Un cambio de antes de febrero no explica lo que pasó después.' },
      { titulo: 'Saca las cajas', accion: 'Lees la fecha de entrega de cada una. Aparece un antiácido con aluminio, desde junio.', porque: 'La memoria falla. La etiqueta, menos.' },
      { titulo: 'Pregunta la hora', accion: 'Se lo toma al despertar, «para que no me arda la pastilla».', porque: 'El dato que importa es a qué distancia queda de la hormona.' },
      { titulo: 'Pregunta por la marca', accion: 'Es la misma desde hace tres años.', porque: 'Se pregunta igual, aunque ya tengas otro candidato.' },
      { titulo: 'Pregunta por ella', accion: 'Está cansada, pero despierta, orientada y sin ahogo.', porque: 'Eso decide si es cita o emergencia.' },
      { titulo: 'Escribe la nota', accion: '«Antiácido con aluminio junto a levotiroxina desde junio. TSH subió de 2,1 a 6,8. Se sugiere separar y repetir en 6 semanas».', porque: 'El médico recibe una hipótesis con fechas, no una queja.' },
    ],
    conclusion: 'No hizo falta un examen nuevo para encontrarlo. Hizo falta poner tres fechas en fila.',
  },
  practica: {
    titulo: 'El caso de los dos hermanos', objetivo: [2, 3, 4],
    enunciado: 'Dos hermanos reciben el mismo día una marca nueva de levotiroxina. Zoilo toma 75 µg; su TSH era 2,0 y seis semanas después es 2,4. Su hermana Anselma toma 137 µg; su TSH era 1,8 y seis semanas después es 0,2. Ninguno cambió nada más. Ella siente palpitaciones suaves al acostarse.',
    preguntas: [
      '¿El resultado de cada uno cabe en lo que muestran los estudios?',
      '¿Qué haces con cada hermano?',
      'Zoilo quiere volver a la caja de antes «por si acaso». ¿Qué le dices?',
    ],
    pistas: [
      'En el estudio de los Países Bajos, el límite que separaba los dos grupos era 100 microgramos.',
      'Una TSH que baja quiere decir que sobra hormona.',
    ],
    solucion: [
      'Sí, los dos. Con dosis de hasta 100 µg, unos tres de cada cuatro siguieron en rango, como Zoilo. Con dosis mayores, muchos quedaron con hormona de más, como Anselma.',
      'Zoilo sigue igual, con su control anual. Anselma llama a su médico esta semana, que decidirá si ajusta la dosis. Si tiene dolor en el pecho, ahogo o el pulso desbocado, va a urgencias.',
      'Que su TSH está bien con la nueva. Otro cambio sería empezar de nuevo y volver a medir en seis semanas, sin ganar nada.',
      'Esto no prueba que la marca sea mala. Prueba que, después de un cambio, se mide.',
    ],
  },
  caso: {
    titulo: 'La cuenta que no cierra', objetivo: [4, 2],
    contexto: 'Un hombre de 68 años salió del hospital por un hipotiroidismo descompensado. Toma levotiroxina a las 6:00, desayuna a las 7:00 y toma hierro a las 8:00. Lleva una semana así. Pregunta si ya se puede hacer la TSH, «para salir de dudas».',
    pregunta: '¿Qué respuesta es mejor?',
    opciones: [
      { texto: 'Pasar el hierro a las 10:00 o después, y medir en seis semanas', correcta: true, retro: 'Correcto. Dos horas se quedan cortas frente a las cuatro que usamos. Y con una semana, la TSH todavía no refleja nada.' },
      { texto: 'Medir la TSH mañana y corregir el hierro según el resultado', correcta: false, retro: 'Es muy pronto: la TSH traería el rastro de la crisis. Y el hierro ya se sabe que está cerca.' },
      { texto: 'Dejar el hierro donde está, porque ya hay dos horas de por medio', correcta: false, retro: 'Hay fuentes que aceptan dos horas. En alguien que acaba de descompensarse, dejar cuatro no cuesta nada.' },
    ],
  },
  errores: [
    { error: 'Empezar por la caja cuando la persona está dormida y fría.', correccion: 'Primero la emergencia. La revisión de medicamentos puede esperar unas horas [1].' },
    { error: 'Calentar con bolsas de agua caliente o manta eléctrica.', correccion: 'Puede bajar la presión de golpe. Se usan cobijas corrientes [1].' },
    { error: 'Culpar a la marca porque fue lo último que cambió.', correccion: 'Ordena las fechas. En este caso la TSH ya estaba alta antes.' },
    { error: 'Decir que cambiar de marca nunca importa.', correccion: 'Con dosis mayores de 100 microgramos, un estudio encontró muchas TSH fuera de rango [6]. Se mide a las seis semanas.' },
    { error: 'Prestar o recibir una pastilla para dormir.', correccion: 'En un hipotiroidismo mal controlado, un sedante puede precipitar la crisis [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres señales en alguien con hipotiroidismo obligan a llamar a la línea de emergencias?', respuesta: 'Mucho sueño, confusión y cuerpo frío. No se espera la TSH.' },
    { objetivo: 2, pregunta: '¿Qué fecha del almanaque sacó a la caja nueva del primer lugar de la lista?', respuesta: 'Junio: la TSH ya estaba en 8,9 un mes antes del cambio de marca.' },
    { objetivo: 3, pregunta: '¿En qué se diferencian el estudio de Estados Unidos y el de los Países Bajos?', respuesta: 'El primero no vio diferencia al cambiar. El segundo vio poca con dosis de hasta 100 microgramos y mucha por encima.' },
    { objetivo: 4, pregunta: 'Levotiroxina a las 5:00. ¿Desde qué hora puede ir el hierro, y cuándo se repite la TSH tras corregirlo?', respuesta: 'Desde las 9:00. La TSH, a las seis semanas.' },
  ],
  resumen: [
    'Hipotiroidismo con sueño profundo, confusión y cuerpo frío: línea de emergencias, sin esperar exámenes.',
    'La infección, el frío y los sedantes empujan a quien ya venía mal.',
    'Antes de buscar un culpable, se ponen las fechas en orden.',
    'Los estudios sobre el cambio de marca no coinciden. Ante un cambio, se avisa y se mide la TSH a las seis semanas.',
    'El hierro va cuatro horas después de la levotiroxina.',
  ],
  referencias: [ylli, zhang, benvenga, liuH, brito, flinterman, saboo, duntas, vacante],
  keywords: ['coma mixedematoso', 'hipotiroidismo descompensado', 'cambio de marca de levotiroxina', 'levotiroxina y hierro', 'levotiroxina genérica', 'TSH alta', 'caso clínico de hipotiroidismo', 'línea de tiempo de medicamentos'],
};
