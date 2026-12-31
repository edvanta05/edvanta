/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas técnicas de Dilantin, Tegretol,
 *     Depakote y fenobarbital en DailyMed; Karnes 2021 (CPIC); Iftikhar 2021.
 *   Solo resumen: Patsalos 2008 (guía de la ILAE), Kiang 2016, Wilfred 2022,
 *     Mikati 1989, Morales-Plaza 2017, Perez 2022.
 *
 * Puntos discutibles:
 *   - No hay ensayos aleatorios que muestren que medir niveles mejore el
 *     desenlace; la guía de la ILAE lo dice y aun así recomienda medir en seis
 *     situaciones. La clase da las dos cosas.
 *   - La ecuación de Sheiner y Tozer se enseña como alarma, no como resultado:
 *     las revisiones la encuentran sesgada e imprecisa.
 *   - No se da rango para el fenobarbital: la ficha abierta no trae uno para
 *     epilepsia.
 * Todas las personas son ficticias. Cuentas propias: 300 a 400 mg = 33 % más;
 * 9 ÷ (0,2 × 2,1 + 0,1) = 9 ÷ 0,52 = 17,3 microgramos por mililitro.
 */
import {
  FDEPAKOTE, FDILANTIN, FFENOBARBITAL, FTEGRETOL, IFTIKHAR, KARNES, KIANG, MIKATI, MORALES,
  PATSALOS, PEREZ, WILFRED,
} from './fuentes.mjs';

export default {
  titulo: 'Antiepilépticos clásicos y monitorización de niveles plasmáticos',
  estiloCitas: 'vancouver',
  duracion: 27,

  bienvenida: {
    texto: 'Bienvenido y bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy conoces a los cuatro mayores de la familia: fenitoína, carbamazepina, valproato y fenobarbital. Son baratos, conocidos y tercos. También vas a aprender a leer un nivel en sangre sin asustarte y sin confiarte.',
  },
  objetivo: 'Vas a poder reconocer lo propio de cada antiepiléptico clásico, decir cuándo conviene pedir un nivel, revisar si la muestra se tomó bien y leer el número junto con la persona.',
  gancho: {
    titulo: 'Borracha sin haber tomado',
    texto: 'Doña Edilma, de 54 años, vende tamales en Garzón. Llega agarrada del brazo de su hija porque se va de lado. «Todos creen que estoy tomada», dice, y no se ríe. Toma fenitoína hace once años. Hace tres semanas tuvo una crisis, y le subieron de 300 a 400 miligramos al día. La hija trae un papel: nivel, 27. «¿Eso es mucho?». Es un caso ficticio. Sí, es mucho. Y lo raro es que la dosis subió apenas un tercio.',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/manos-moradas-tras-fenitoina-intravenosa.webp', ancho: 750, alto: 553,
      credito: { fuente: 'Perez Del Nogal G, Rodaniche A, Saragadam SD. Cureus. 2022;14(4):e23958, figura 3', url: 'https://doi.org/10.7759/cureus.23958', licencia: 'CC BY 3.0', cambios: 'Se recortó el borde de la foto.' },
      alt: 'Manos de una persona adulta con la piel morada e hinchada, sobre una sábana.',
      pie: 'Síndrome del guante morado, un día después de recibir fenitoína por la vena. Es raro. Empieza en el sitio de la aguja y avanza hacia los dedos, con hinchazón y dolor [1]. Por eso, cuando se pasa por vena, alguien mira la mano. No solo el goteo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/electrocardiograma-con-fenitoina-alta.webp', ancho: 750, alto: 365,
      credito: { fuente: 'Iftikhar H, Bashir K. Cureus. 2021;13(4):e14381, figura 2', url: 'https://doi.org/10.7759/cureus.14381', licencia: 'CC BY 3.0', cambios: '' },
      alt: 'Electrocardiograma de doce derivaciones en papel cuadriculado, con una elevación en forma de silla en la derivación V2.',
      pie: 'El corazón también tiene canales de sodio. Este trazado es de una persona con la fenitoína por encima del rango tras una dosis de carga. V2 muestra un dibujo llamado Brugada tipo 2. Cuando el nivel bajó, el trazado volvió a ser normal [9].',
    },
  ],

  activacion: [
    { pregunta: 'En la unidad 1, don Fermín tenía un nivel normal de fenitoína y aun así estaba intoxicado. ¿Por qué?', respuesta: 'Porque tenía la albúmina baja. La parte suelta, la que llega al cerebro, estaba alta aunque el total se viera tranquilo.' },
    { pregunta: 'Si duplicas la dosis de un medicamento, ¿esperas que el nivel se duplique?', respuesta: 'Con la mayoría, más o menos sí. Con la fenitoína no. Hoy ves la razón.' },
  ],

  objetivos: [
    'Describir lo propio de fenitoína, carbamazepina, valproato y fenobarbital.',
    'Decir en qué situaciones ayuda medir un nivel.',
    'Revisar si una muestra se tomó en el momento correcto.',
    'Leer un nivel junto con la albúmina y los síntomas.',
  ],

  conceptos: [
    { icono: 'Gauge', termino: 'Rango de referencia', definicion: 'La franja donde a la mayoría le va bien. No es un semáforo: hay quien está bien por fuera de ella.' },
    { icono: 'Clock', termino: 'Nivel valle', definicion: 'El que se mide justo antes de la siguiente dosis. Es el punto más bajo y el que permite comparar.' },
    { icono: 'CalendarClock', termino: 'Estado estable', definicion: 'El momento en que lo que entra y lo que sale se emparejan. Antes de eso, el número todavía se mueve.' },
    { icono: 'Filter', termino: 'Cinética saturable', definicion: 'Lo que pasa cuando el hígado llega a su tope. Un poquito más de dosis sube mucho el nivel.' },
    { icono: 'Percent', termino: 'Nivel libre', definicion: 'La parte que no va pegada a la albúmina. Es la que actúa.' },
  ],

  mapa: {
    centro: 'Un nivel en sangre',
    ramas: [
      { titulo: 'Para qué lo pido', icono: 'Search', nodos: ['Hay síntomas', 'Volvieron las crisis', 'Cambió algo'] },
      { titulo: 'Cuándo se toma', icono: 'Clock', nodos: ['Antes de la dosis', 'Ya en estado estable'] },
      { titulo: 'Cómo lo leo', icono: 'Eye', nodos: ['Con la persona', 'Con la albúmina', 'Con lo que más toma'] },
      { titulo: 'Qué hago', icono: 'ClipboardCheck', nodos: ['Anotar', 'Llamar', 'No ajustar solo'] },
    ],
  },

  secciones: [
    {
      titulo: 'Cuatro mayores con genio propio',
      parrafos: [
        'Siguen siendo los más usados aquí. En un estudio de casi catorce mil personas con anticonvulsivos en Colombia, el ácido valproico y la carbamazepina iban de primeros, y la fenitoína seguía en la lista [2]. Los vas a despachar mucho. Vale la pena saber cómo se porta cada uno.',
        'La **carbamazepina** se acelera a sí misma. El hígado aprende a destruirla. La ficha dice que ese proceso tarda de tres a cinco semanas [3], y un estudio lo vio listo en una o dos [4]. Por eso el nivel que salió bien el día cinco puede bajar solo. También puede bajar el sodio, más en personas mayores o que toman diuréticos [3]. Si alguien con carbamazepina anda confundido, el sodio se mira.',
        'El **valproato** cubre casi todo, y cobra caro. La ficha abre con tres advertencias: hígado, páncreas y daño al bebé en el embarazo [5]. Las plaquetas bajan más cuando el nivel sube. Vómito, sueño raro, dolor fuerte de barriga o moretones se consultan ese día. Del embarazo hablamos en la clase seis, con calma.',
        'El **fenobarbital** es el más lento. En adultos tarda unos tres días en irse a la mitad, a veces cinco [6]. Eso perdona un olvido, pero también hace que el sueño y la torpeza duren. Y si se corta de golpe, la abstinencia puede ser grave.',
        'Los cuatro comparten una regla: ninguno se suspende de un día para otro. Y tres de ellos, todos menos el valproato, aceleran la salida de muchos otros medicamentos. Eso da para la clase cinco. Por ahora quédate con una costumbre: antes de entregar cualquiera de los cuatro, pregunta qué más toma. Una sola pregunta, y la respuesta casi nunca es «nada».',
      ],
    },
    {
      titulo: 'Fenitoína: el embudo que se llena',
      parrafos: [
        'Piensa en un embudo. Si echas agua despacio, pasa toda. Si echas un poquito más de lo que cabe por el pico, empieza a subir, y sube rápido. El hígado hace eso con la fenitoína. La enzima que la transforma, CYP2C9, se llena [7].',
        'La ficha lo dice en números. Cerca de la parte alta del rango, un aumento de 10 % o más puede subir el nivel de forma desproporcionada y terminar en intoxicación [7]. A doña Edilma le subieron 33 %. El embudo se llenó.',
        'El cuerpo avisa en orden. Los ojos empiezan a temblar de lado alrededor de 20 microgramos por mililitro. La persona se tambalea cerca de 30. Se le enreda la lengua y se duerme por encima de 40 [7]. No todo el mundo sigue el libreto, pero la escalera ayuda.',
        'Además hay gente que nace con el embudo angosto. Quien tiene variantes lentas de CYP2C9 puede acumular fenitoína con dosis comunes. La guía de farmacogenética propone empezar con la carga habitual y bajar la dosis de mantenimiento en esas personas [8]. Si alguien se intoxicó con poquito, cuéntalo. Es un dato, no mala suerte.',
        'Y hay cosas del día a día que la bajan. Los antiácidos y la nutrición por sonda reducen lo que se absorbe, y conviene separarlos [7]. Pregunta por el calcio de la mañana.',
        'Otra trampa es la presentación. Las cápsulas llevan la sal sódica, y la suspensión lleva el ácido, que trae un 8 % más de fenitoína por el mismo número de miligramos [7]. Pasar de una a otra parece un trámite. Con el embudo casi lleno, ese 8 % se siente. Si en tu farmacia cambia la presentación, se avisa a quien formuló y se piensa en medir.',
      ],
    },
    {
      titulo: 'Cuándo vale la pena medir',
      parrafos: [
        'Aquí hay una verdad incómoda. Ningún ensayo aleatorio ha demostrado que medir niveles mejore el resultado de la epilepsia. La guía internacional lo reconoce, y aun así recomienda medir cuando hay una pregunta clara [10]. Pedirlo «por rutina» gasta plata y crea sustos.',
        '¿Cuáles son esas preguntas? La primera es la mejor y la más olvidada: medir cuando la persona está bien. Ese número es su referencia personal. Si un año después convulsiona, tienes con qué comparar.',
        'Las otras aparecen cuando algo cambia. Hay síntomas de intoxicación. Volvieron las crisis y no sabes si la está tomando. Es un niño, una persona mayor o alguien con el riñón o el hígado enfermos. Hay un embarazo. Entró o salió un medicamento que interactúa. O se va a mover la dosis de fenitoína [10].',
        'Doña Edilma cumple dos de esas. Y antes de la crisis de hace tres semanas nadie midió nada. Cuando le preguntas con cariño, sale la historia completa: ese fin de semana hubo feria, y se le olvidaron cuatro tomas. O sea que no le faltaba dosis. Le faltaban cápsulas.',
      ],
    },
    {
      titulo: 'La muestra también habla',
      parrafos: [
        'Un nivel mal tomado es peor que no tenerlo, porque parece un dato. Haz dos preguntas. ¿A qué hora fue la última toma? ¿Hace cuánto está con esta misma dosis?',
        'Para comparar se usa el valle: la sangre se saca justo antes de la siguiente dosis. Si la muestra se tomó unas horas después de la cápsula, el número sale más alto y puede engañar. Sirve, eso sí, para ver si los síntomas coinciden con el pico [7].',
        'Y hay que esperar. Con fenitoína se necesitan entre siete y diez días en la misma dosis para que el nivel se quede quieto. La ficha pide no hacer cambios más seguidos que eso [7]. Con fenobarbital la espera se cuenta en semanas, porque se tarda más en salir.',
        'Después viene el número. Para la fenitoína total el rango es de 10 a 20 microgramos por mililitro, y para la libre, de 1 a 2 [7]. Para la carbamazepina, de 4 a 12 [3]. Para el valproato, de 50 a 100 [5]. Es una guía. Alguien sin crisis y sin molestias con un nivel de 9 no necesita que le arreglen nada.',
      ],
    },
    {
      titulo: 'El número y la persona',
      parrafos: [
        'La fenitoína viaja pegada a la albúmina. Si la albúmina está baja, el total engaña. Existe una fórmula para corregirlo, la de Sheiner y Tozer, y la vas a ver en muchos hospitales. Úsala como una alarma, porque las revisiones la encuentran imprecisa [11]. En pacientes críticos clasificó bien a unas tres de cada cuatro personas. Sus autores recomiendan medir la libre [12].',
        'Lo que nunca falla es mirar a quien tienes al frente. Le pides a doña Edilma que siga tu dedo con los ojos. Le tiemblan al llegar al borde. Le pides que camine en línea. No puede. El número de 27 y la persona dicen lo mismo.',
        'La albúmina está normal. La muestra se tomó antes de la dosis. Ya pasaron tres semanas. O sea que el dato es bueno. Llamas al médico con cuatro frases: los síntomas, el nivel, el cambio de dosis y las tomas que se le olvidaron en la feria. Eso último cambia toda la historia.',
        'El médico vuelve a la dosis de antes, le explica cómo hacer el paso y pide repetir el nivel. Tú le armas un pastillero, y la hija pone una alarma con la canción que a la mamá le gusta. Dos semanas después doña Edilma entra sola, derechita, con un tamal para ti.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los cuatro clásicos, de un vistazo',
      alt: 'Tabla con el rango de referencia, lo más propio y la señal de alerta de cada antiepiléptico clásico.',
      columnas: ['Medicamento', 'Rango total, microgramos por mililitro', 'Lo más propio', 'Se consulta ese día'],
      filas: [
        ['Fenitoína', '10 a 20 [7]', 'Poca dosis de más, mucho nivel', 'Tambaleo, ojos que tiemblan, brote'],
        ['Carbamazepina', '4 a 12 [3]', 'Se acelera sola y baja el sodio', 'Confusión, fiebre con brote, llagas'],
        ['Valproato', '50 a 100 [5]', 'Sirve en casi todas las crisis', 'Vómito, dolor de barriga, moretones, embarazo'],
        ['Fenobarbital', 'Lo fija el laboratorio con el médico', 'Dura días en el cuerpo', 'Mucho sueño, respiración lenta'],
      ],
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'La escalera de la fenitoína',
      alt: 'Cuatro peldaños según el nivel total: dentro del rango, cerca de 20, cerca de 30 y por encima de 40.',
      origen: 'Nivel total en microgramos por mililitro',
      nodos: [
        { icono: 'CheckCircle2', titulo: 'De 10 a 20', efecto: 'Rango habitual', texto: 'Si la albúmina es normal.', tono: 'bien' },
        { icono: 'Eye', titulo: 'Cerca de 20', efecto: 'Ojos que tiemblan', texto: 'Al mirar hacia los lados.', tono: 'alerta' },
        { icono: 'Waves', titulo: 'Cerca de 30', efecto: 'Tambaleo', texto: 'Camina como si estuviera tomada.', tono: 'alto' },
        { icono: 'AlertTriangle', titulo: 'Más de 40', efecto: 'Lengua enredada y sueño', texto: 'Es una urgencia.', tono: 'alto' },
      ],
      resultado: 'La ficha describe estos síntomas por nivel. Cada persona puede adelantarse o atrasarse [7].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Antes de creerle a un nivel',
      alt: 'Árbol de tres preguntas: hora de la muestra, tiempo con la dosis y albúmina, con lo que se hace en cada caso.',
      preguntas: [
        { pregunta: '¿Se tomó justo antes de la dosis?', respuestas: [
          { cuando: 'No', hacer: 'Anota las horas. Puede verse más alto de lo que es.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Lleva suficiente tiempo con la misma dosis?', respuestas: [
          { cuando: 'No', hacer: 'Todavía se mueve. Si hay síntomas, avisa igual.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'bien', sigue: true },
        ] },
        { pregunta: 'Si es fenitoína, ¿la albúmina está normal?', respuestas: [
          { cuando: 'No', hacer: 'Propón un nivel libre.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Lee el número con los síntomas y llama si no cuadran.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'El mejor nivel es el de un buen día',
      texto: 'Si la persona lleva meses sin crisis y sin molestias, un valle anotado en su historia será su punto de comparación para siempre.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un señor toma fenitoína y su nivel es 18, sin molestias. Quieren subirle la dosis un 25 % «por si acaso». ¿Qué te preocupa?',
      opciones: [
        { texto: 'Nada, porque subiría a unos 22 y eso se tolera bien.', correcta: false, retro: 'Esa cuenta sirve si el nivel sube parejo. Con fenitoína no.' },
        { texto: 'Que el nivel se dispare, porque el hígado ya está cerca de su tope.', correcta: true, retro: 'Exacto. Y además no tiene crisis ni un motivo para el cambio.' },
        { texto: 'Que el nivel baje, porque la fenitoína acelera su propia salida.', correcta: false, retro: 'Eso se parece más a la carbamazepina.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Te muestran un nivel de carbamazepina de 13. La muestra se sacó dos horas después de la tableta y la persona se siente bien. ¿Qué dices?',
      opciones: [
        { texto: 'Que está intoxicada y debe saltarse la próxima dosis.', correcta: false, retro: 'No tiene síntomas, y la muestra no es un valle.' },
        { texto: 'Que esa muestra no es un valle, y así no se puede comparar.', correcta: true, retro: 'Se lo cuentas al médico, con las horas, y él decide si se repite.' },
        { texto: 'Que hay que calcular el nivel libre con la albúmina.', correcta: false, retro: 'Esa corrección es para la fenitoína.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 5, titulo: 'Cuando el riñón cambia la cuenta', texto: 'Un caso para practicar cómo se leen dosis y exámenes en enfermedad renal.', boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
    { titulo: 'Refuerza la vigilancia', texto: 'Preguntas sobre reacciones adversas, señales y reporte.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],

  ejemploResuelto: {
    titulo: 'Un nivel que parece bajo',
    enunciado: 'Un hombre hospitalizado, con desnutrición, toma fenitoína. Nivel total: 9 microgramos por mililitro. Albúmina: 2,1 gramos por decilitro. Está somnoliento y ve doble. En la ronda alguien propone subir la dosis, «porque está por debajo de 10». Es inventado.',
    pasos: [
      { titulo: 'Mirar a la persona', accion: 'Ve doble y está dormido. Eso suena a exceso, no a falta.', porque: 'Los síntomas pesan más que el número.' },
      { titulo: 'Buscar la albúmina', accion: 'Está muy baja. Entonces hay más fenitoína suelta.', porque: 'El total ya no representa lo que llega al cerebro.' },
      { titulo: 'Usar la fórmula como alarma', accion: 'Multiplica la albúmina por 0,2 y súmale 0,1. Da 0,52. Divide 9 entre 0,52. Da unos 17.', porque: 'Con albúmina normal, ese 9 equivaldría a unos 17. La fórmula es imprecisa, pero ya no dice «bajo» [11].' },
      { titulo: 'Pedir el dato bueno', accion: 'Propones un nivel libre y frenar el aumento hasta tenerlo.', porque: 'La medición directa es lo recomendado en este tipo de paciente [12].' },
      { titulo: 'Dejarlo escrito', accion: 'Anotas hora de la última dosis, hora de la muestra, albúmina y síntomas.', porque: 'Quien entre al siguiente turno no estuvo en la ronda.' },
    ],
    conclusion: 'Un 9 con asterisco. Si nadie mira la albúmina, a este señor le suben la dosis de algo que ya le sobra.',
  },

  practica: {
    titulo: 'Tres papeles del laboratorio', objetivo: [2, 3, 4],
    enunciado: 'Te muestran tres resultados. Primero: valproato 118, valle, con moretones nuevos en las piernas. Segundo: carbamazepina 5, valle, un año sin crisis y sin molestias. Tercero: fenobarbital tomado al cuarto día de empezar. Son personas ficticias.',
    preguntas: ['¿Cuál es urgente y por qué?', '¿A cuál no hay que hacerle nada?', '¿Qué le pasa al tercero?'],
    pistas: ['Piensa en lo que baja cuando el valproato sube.', 'El fenobarbital tarda días en irse a la mitad.'],
    solucion: [
      '**Urgente:** el primero. Las plaquetas pueden caer con niveles altos de valproato [5]. Se llama hoy y se pide un hemograma.',
      '**Nada:** el segundo. Está en rango, sin crisis y sin molestias. Ese 5 es su referencia personal. Anótalo.',
      '**Muy pronto:** el tercero. Al cuarto día el nivel todavía va subiendo, y seguirá así por semanas.',
    ],
  },

  caso: {
    titulo: 'El sodio de don Hugo', objetivo: 4,
    contexto: 'Don Hugo, de 74 años, toma carbamazepina para el dolor de la cara e hidroclorotiazida para la presión. Hace cuatro días está confundido y con náuseas. Su nivel de carbamazepina, tomado en valle, es 8. La familia piensa que «es la edad». Es ficticio.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Los tranquilizas, porque el nivel está en la mitad del rango.', correcta: false, retro: 'El nivel está bien y el señor no. El rango no mide el sodio.' },
      { texto: 'Lo remites hoy y sugieres medir el sodio, por la carbamazepina y el diurético.', correcta: true, retro: 'Los dos pueden bajarlo, y a esa edad más. Confusión nueva es una urgencia.' },
      { texto: 'Les pides repetir el nivel en una semana para confirmar que sigue en 8.', correcta: false, retro: 'Una semana con el sodio bajo puede terminar en convulsión.' },
      { texto: 'Le recomiendas suspender la carbamazepina y tomar suero oral en casa.', correcta: false, retro: 'No se corta de golpe, y un sodio bajo no se corrige a ciegas.' },
    ],
  },

  errores: [
    { error: 'Subir la fenitoína «un poquito» como si fuera cualquier otra.', correccion: 'Con 10 % más puede dispararse. Los cambios los hace el médico, y se espera entre siete y diez días [7].' },
    { error: 'Tratar el número y no a la persona.', correccion: 'Si no hay crisis ni molestias, un nivel algo bajo puede ser el suyo.' },
    { error: 'Pedir niveles por rutina a todo el mundo.', correccion: 'Se piden con una pregunta. Sin ella, el resultado solo trae dudas [10].' },
    { error: 'Pensar que una crisis significa que falta dosis.', correccion: 'Primero se pregunta por las tomas. A doña Edilma le sobraba dosis y le faltaban cápsulas.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál clásico acelera su propia salida en las primeras semanas?', respuesta: 'La carbamazepina.' },
    { objetivo: 2, pregunta: 'Nombra tres motivos buenos para medir un nivel.', respuesta: 'Síntomas de intoxicación, crisis que volvieron y un cambio que mueve el nivel, como un embarazo o un medicamento nuevo. También sirve medir cuando todo va bien.' },
    { objetivo: 3, pregunta: '¿Cuándo se saca la sangre para comparar?', respuesta: 'Justo antes de la siguiente dosis, y ya en estado estable.' },
    { objetivo: 4, pregunta: '¿Qué pides si la albúmina está baja y toma fenitoína?', respuesta: 'Un nivel libre. El total puede verse normal y engañar.' },
  ],

  resumen: [
    'La fenitoína llena el embudo: **poca dosis de más puede ser mucho nivel**.',
    'La carbamazepina se acelera sola y puede bajar el sodio. El valproato pide cuidar hígado, páncreas, plaquetas y embarazo.',
    'Un nivel se pide con una pregunta y se toma en valle.',
    'El número se lee con la persona, la albúmina y las tomas que se olvidaron.',
  ],

  referencias: [
    PEREZ, MORALES, FTEGRETOL, MIKATI, FDEPAKOTE, FFENOBARBITAL, FDILANTIN, KARNES, IFTIKHAR,
    PATSALOS, KIANG, WILFRED,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'niveles plasmáticos de antiepilépticos', 'fenitoína cinética saturable', 'intoxicación por fenitoína',
    'nivel valle', 'fenitoína y albúmina', 'carbamazepina hiponatremia', 'rango terapéutico del valproato', 'monitorización de fármacos en epilepsia',
  ],
};
