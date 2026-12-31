/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): guía de los CDC 2022, ficha de morfina
 *     (DailyMed), Treillet 2018.
 *   Solo resumen: Colvin 2019, Mercadante 2019, Fletcher 2014, Yang 2019,
 *     Davis 2025 (MASCC), Vowles 2015, Agnoli 2021, Santo 2021, Downs 2022;
 *     Peng 2025 y Priovoulos 2020 (figuras).
 *
 * Puntos discutibles:
 *   - La hiperalgesia por opioides se ve en el laboratorio y después de
 *     remifentanilo; su peso en el consultorio no se ha podido medir (Yang 2019).
 *   - Las tablas de equivalencia no se apoyan en ensayos grandes (Treillet 2018)
 *     y los expertos no coinciden en todas las cifras (MASCC 2025).
 *   - Los factores de los CDC miden riesgo. La guía pide no usarlos para rotar.
 *   - Agnoli 2021 es observacional: no prueba que bajar la dosis cause el daño.
 *   - La guía de los CDC no aplica al dolor del cáncer ni a cuidados paliativos.
 * Las personas son ficticias. Cuentas propias: oxicodona 60 mg al día por 1,5 =
 * 90 EMM; morfina oral 120 mg al día entre 5 = 24 mg de hidromorfona oral al
 * día; menos 25 % = 18 mg; menos 50 % = 12 mg.
 */
import {
  AGNOLI, CDC2022, COLVIN, DOWNS, FLETCHER, FMORFINA, IPENG, MASCC, MERCADANTE, PRIOV, SANTO,
  TREILLET, VOWLES, YANG,
} from './fuentes.mjs';

export default {
  titulo: 'Tolerancia, dependencia, hiperalgesia y rotación de opioides',
  estiloCitas: 'vancouver',
  duracion: 26,

  bienvenida: {
    texto: 'Te voy a decir cuatro palabras que la gente usa como si fueran la misma: tolerancia, dependencia, adicción, hiperalgesia. No lo son. Y confundirlas le ha costado mucho a personas con dolor. Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. En esta clase las vamos a separar, una por una. Después vamos a hacer con calma la cuenta que más miedo da en una farmacia: cambiar un opioide por otro.',
  },
  objetivo: 'Vas a poder oír a alguien que dice «ya no me hace efecto» y ordenar qué puede estar pasando, revisar la cuenta de una rotación y explicar por qué un opioide no se quita de un día para otro.',
  gancho: {
    titulo: '«Yo no soy ningún vicioso»',
    texto: 'Don Eliseo, de 58 años, manejó mula hasta que lo operaron de la espalda. Vive en Puerto Berrío y lleva tres años con oxicodona. Empezó con poco. Hoy va por 60 miligramos diarios y le duele más que antes. Le molesta hasta el cinturón, y el dolor se le regó a las piernas. En la última consulta le dijeron «adicto» y le cortaron la fórmula. «Yo no soy ningún vicioso», dice en el mostrador, sudando y con la nariz tapada. El personaje es ficticio. ¿Qué le pasa a don Eliseo?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/locus-coeruleus-resonancia-tallo-cerebral.webp', ancho: 704, alto: 640,
      credito: { fuente: 'Priovoulos N, van Boxel SCJ, Jacobs HIL, et al. Brain Struct Funct. 2020;225(9):2757–74, figura 4', url: 'https://doi.org/10.1007/s00429-020-02153-z', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron los gráficos.' },
      alt: 'Cortes de resonancia del tallo del cerebro con flechas que señalan dos puntos pequeños y claros.',
      pie: 'Tallo del cerebro de una persona viva, visto con resonancia. Las flechas marcan el locus coeruleus, un punto del tamaño de un grano de arroz, y la sustancia negra [1]. De ese punto sale buena parte de la noradrenalina del cerebro. Con la abstinencia se desboca [2]. La imagen es de anatomía: nadie aquí estaba en abstinencia.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/asta-dorsal-ratas-tolerantes-a-morfina.webp', ancho: 800, alto: 220,
      credito: { fuente: 'Peng X, Ju J, Li Z, et al. CNS Neurosci Ther. 2025;31(1):e70216, figura 4', url: 'https://doi.org/10.1111/cns.70216', licencia: 'CC BY 4.0', cambios: 'Recorte y ampliación: solo las dos primeras filas del panel.' },
      alt: 'Dos filas de imágenes de la médula de ratas, rotuladas NS y MT. En la segunda, la de morfina, hay más brillo rojo y verde que en la de solución salina.',
      pie: 'Médula de ratas. En la primera fila recibieron solución salina. En la segunda, morfina hasta volverse tolerantes. El verde marca astrocitos, que son células de apoyo. El rojo, una proteína de la inflamación llamada C3 [5]. Con morfina repetida hay más de las dos. Es un hallazgo en ratas. En personas todavía no sabemos cuánto pesa.',
    },
  ],

  activacion: [
    { pregunta: 'Una persona toma un betabloqueador hace años. Si lo suspende de golpe, el corazón se le acelera. ¿Es adicta?', respuesta: 'No. Su cuerpo se adaptó y necesita una bajada lenta. Con los opioides pasa lo mismo, y a eso se le llama dependencia física.' },
    { pregunta: 'Si una tabla dice que 5 de esto equivalen a 1 de aquello, ¿se puede formular esa cifra tal cual?', respuesta: 'Casi nunca. Es un promedio de otras personas. En la quinta parte verás por qué se arranca con menos.' },
  ],

  objetivos: [
    'Diferenciar tolerancia, dependencia física, adicción e hiperalgesia.',
    'Reconocer una abstinencia y explicar por qué no se suspende un opioide de golpe.',
    'Revisar la cuenta de una rotación paso a paso.',
    'Distinguir los equivalentes para medir riesgo de los que sirven para rotar.',
    'Conversar con alguien que toma opioides sin tratarlo como sospechoso.',
  ],

  conceptos: [
    { icono: 'Gauge', termino: 'Tolerancia', definicion: 'Con el tiempo hace falta más para lograr lo mismo. Le pasa a cualquier cuerpo.' },
    { icono: 'Repeat', termino: 'Dependencia física', definicion: 'El cuerpo se adaptó. Si el opioide falta de golpe, aparece una abstinencia. No es adicción.' },
    { icono: 'AlertTriangle', termino: 'Adicción', definicion: 'Perder el control sobre el uso y seguir a pesar del daño. Es una enfermedad y tiene tratamiento.' },
    { icono: 'Flame', termino: 'Hiperalgesia por opioides', definicion: 'El opioide vuelve más sensible al dolor. Más dosis, más dolor.' },
    { icono: 'Calculator', termino: 'Rotación', definicion: 'Cambiar un opioide por otro, o una vía por otra, para recuperar alivio o quitar un efecto adverso.' },
  ],

  mapa: {
    centro: '«Ya no me hace efecto»',
    ramas: [
      { titulo: 'Puede ser', icono: 'Search', nodos: ['Tolerancia', 'La enfermedad avanzó', 'Hiperalgesia', 'No lo está tomando igual'] },
      { titulo: 'La salida', icono: 'GitBranch', nodos: ['Ajustar', 'Rotar', 'Bajar despacio', 'Sumar otra cosa'] },
      { titulo: 'La cuenta', icono: 'Calculator', nodos: ['Sumar el día', 'Convertir', 'Reducir', 'Dejar rescate'] },
      { titulo: 'El trato', icono: 'Users', nodos: ['Preguntar sin juzgar', 'No cortar de golpe', 'Acompañar'] },
    ],
  },

  secciones: [
    {
      titulo: 'Un receptor que se cansa de oír lo mismo',
      parrafos: [
        'Si vives al lado de una carrilera, el primer mes te despierta el tren. Al año ya no lo oyes. El tren pasa igual. El que cambió fuiste tú. Eso es la tolerancia. La ficha de la morfina lo dice más seco: hace falta más dosis para el efecto que antes se lograba con menos [3].',
        'Cuando un opioide enciende el receptor todos los días, la célula se defiende. Le baja la respuesta, guarda receptores y ajusta los circuitos de alrededor [4]. El fármaco es el mismo. La casa ya no oye el tren.',
        'Pero no todo se apaga parejo. El sueño y la náusea suelen mejorar en días. El estreñimiento casi no. Por eso alguien puede llevar tres años sin náusea y seguir sin ir al baño.',
        'Y ojo, que no todo lo que parece tolerancia lo es. Antes de pensar en el receptor, pregunta lo sencillo. ¿Cambió de marca, de horario, de forma de tomarlo? ¿Vomita? ¿Hay un dolor nuevo? Una metástasis que creció, una hernia que se movió o una pastilla que ya no traga entera se parecen mucho a la tolerancia. Y ninguna se arregla subiendo la dosis a ciegas.',
      ],
    },
    {
      titulo: 'Depender no es ser adicto',
      parrafos: [
        'En el tallo del cerebro hay un punto pequeñito que fabrica noradrenalina, la sustancia de la alerta. Los opioides lo frenan. Él se adapta trabajando más. Si el freno desaparece de repente, ese trabajo de más queda suelto [2]. Llegan el sudor, la nariz aguada, la piel de gallina, los cólicos, el corazón rápido y la angustia.',
        'Es feo, y se parece a una gripa con miedo. Empuja a la gente a buscar lo que sea para que pare. A veces lo encuentra en la calle, sin saber qué trae.',
        'Eso es dependencia física, y le pasa a cualquiera que tome un opioide el tiempo suficiente. No tiene que ver con el carácter. La adicción es otra cosa: perder el control, usarlo a pesar del daño, no poder parar aunque se quiera.',
        'También existe, y hay que decirlo con números honestos. En estudios de dolor crónico, entre 8 y 12 de cada 100 personas con opioides tenían adicción [6]. No es una rareza. Tampoco es la regla. De don Eliseo, por ahora, solo sabemos que está en abstinencia.',
      ],
    },
    {
      titulo: 'Cuando el analgésico sube el dolor',
      parrafos: [
        'Hay algo más raro todavía. A veces el opioide vuelve al cuerpo más sensible. Subes la dosis y duele más. Se llama hiperalgesia inducida por opioides, y se ha visto bien con el remifentanilo en cirugía. Quien recibió dosis altas despertó con un poco más de dolor [7].',
        '¿Y en el consultorio? Ahí hay que ser humildes. Los estudios de laboratorio la encuentran, pero usan pruebas distintas y no se ponen de acuerdo. Nadie ha podido medir cuánto le pesa a una persona como don Eliseo [8].',
        'Aun así, hay pistas. El dolor se riega más allá del sitio original. Duele el roce. Y cada aumento empeora las cosas en vez de mejorarlas. Si es tolerancia, subir ayuda por un tiempo. Si es hiperalgesia, subir es echarle leña al fogón [9].',
        'Tú no vas a hacer ese diagnóstico en el mostrador. Lo que sí puedes hacer es contarle al médico la historia en orden: cuándo subió la dosis, qué pasó con el dolor y hasta dónde llega hoy. Lleva a la conversación los medicamentos que toma y los que dejó. Con esa historia, muchas veces la respuesta salta sola.',
      ],
    },
    {
      titulo: 'Quitarlo de golpe también hace daño',
      parrafos: [
        'La reacción fácil es cortar. Ese es el error que más caro sale. Un estudio siguió a más de 113 mil personas en Estados Unidos con dosis altas y estables. Cuando les bajaban la dosis hubo más sobredosis y más crisis de salud mental que cuando no [10]. No prueba la causa, pero enseña a no correr.',
        'La ficha de la morfina propone bajar no más del 10 al 25 % cada dos a cuatro semanas [3]. Los CDC son más lentos con quien lleva un año o más: cerca del 10 % al mes, y con pausas [11]. Lo decide el médico con la persona, no contra ella. Y no siempre hay que bajar. Si el alivio es real y el daño es poco, a veces lo sensato es dejar las cosas como están y seguir mirando.',
        'Y si hay adicción, la respuesta tampoco es la calle. Es tratamiento con metadona o buprenorfina. Mientras las personas estuvieron en él, la mortalidad fue menos de la mitad [12]. Un número así, en cualquier otra enfermedad, saldría en los noticieros.',
      ],
    },
    {
      titulo: 'Cambiar de opioide sin caerse',
      parrafos: [
        'Rotar es cambiar de llave. Cuando el cuerpo se cansó de una, otra puede abrir mejor, porque la tolerancia no se pasa completa. Esa es la ventaja. También es el peligro: si das la dosis equivalente entera, puedes pasarte. Se rota cuando el alivio se perdió, cuando un efecto adverso no se aguanta, cuando el riñón cambió o cuando la persona ya no puede tragar.',
        'Por eso la cuenta tiene cuatro pasos. Sumas todo lo que tomó en 24 horas, con los rescates. Conviertes con una tabla. Quitas entre un 25 y un 50 %. Y dejas un rescate para el dolor que se escape. Con la metadona se quita mucho más, entre 75 y 90 %, y lo hace un especialista [13].',
        'Las tablas no son la ley. Los mismos que las hacen reconocen que se apoyan en estudios pequeños [13]. En 2025, varias sociedades científicas votaron 84 frases sobre cómo rotar, y solo aprobaron 58 [14]. Con la metadona, las cifras cambian mucho de un experto a otro.',
        'Hay otra confusión que mata. Los factores para calcular miligramos equivalentes de morfina, los que usan muchas pantallas, miden riesgo. No sirven para rotar, y la propia guía lo dice [11]. Si alguien te manda una rotación hecha con esos factores, levanta el teléfono.',
      ],
    },
    {
      titulo: 'De vuelta a don Eliseo',
      parrafos: [
        'La química farmacéutica lo sentó en una silla, lejos de la fila. «Lo que usted tiene hoy se llama abstinencia. No es vicio. Es que se lo quitaron de golpe». Don Eliseo se quedó callado un rato. Nadie se lo había dicho así. Pidió un vaso de agua y contó el resto.',
        'Llamó al médico, y no a reclamar. Le dijo: «Doctor, 60 miligramos de oxicodona al día por tres años, sin dosis hace treinta horas, con sudor, diarrea y pulso de 110. ¿Lo vemos hoy?». Lo vieron esa tarde.',
        'El plan que salió fue despacio. Volver a una dosis segura y bajar un poco cada mes [11]. Fisioterapia, un medicamento para el nervio y una psicóloga que sabe de dolor. A los ocho meses toma menos de la mitad. Le duele menos. No está curado, pero volvió a pescar los domingos.',
        'A veces el mejor analgésico es la palabra correcta. Dependencia no es adicción. Esa frase, dicha a tiempo, lo mantuvo dentro del consultorio.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Cuatro palabras, cuatro conversaciones',
      alt: 'Tabla que compara tolerancia, dependencia física, hiperalgesia y adicción según lo que dice la persona y lo que haces.',
      columnas: ['Qué es', 'Cómo suena', 'Si sube la dosis', 'Qué haces tú'],
      filas: [
        ['Tolerancia', '«Me dura menos»', 'Mejora por un tiempo', 'Revisas horario y mezclas, y avisas al médico'],
        ['Dependencia física', '«Si se me olvida, sudo y me da diarrea»', 'Se quita la abstinencia', 'Explicas que no es vicio y que no se suspende solo'],
        ['Hiperalgesia [9]', '«Mientras más tomo, más me duele y más partes»', 'Empeora', 'Lo cuentas con esas mismas palabras al médico'],
        ['Adicción [6]', '«No puedo parar, y ya perdí el trabajo»', 'No es la pregunta correcta', 'Sin juzgar, lo conectas con tratamiento'],
      ],
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Lo que pasó cuando a la gente le bajaron la dosis',
      alt: 'Por cada 100 personas al año hubo 9,3 sobredosis o abstinencias tras bajar la dosis y 5,5 sin bajarla; las crisis de salud mental fueron 7,6 y 3,3.',
      eje: 'Eventos por cada 100 personas seguidas un año',
      barras: [
        { etiqueta: 'Sobredosis o abstinencia, al bajar', valor: 9.3, rotulo: '9,3', tono: 'alto' },
        { etiqueta: 'Sobredosis o abstinencia, sin bajar', valor: 5.5, rotulo: '5,5', tono: 'normal' },
        { etiqueta: 'Crisis de salud mental, al bajar', valor: 7.6, rotulo: '7,6', tono: 'alto' },
        { etiqueta: 'Crisis de salud mental, sin bajar', valor: 3.3, rotulo: '3,3', tono: 'normal' },
      ],
      nota: 'Es un estudio observacional. Quizá a algunas personas les bajaron la dosis porque ya iban mal. Mientras más rápida la bajada, más eventos.',
      fuente: 'Agnoli 2021 [10].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Te llega una rotación: qué revisas',
      alt: 'Tres preguntas: si está la dosis total del día, qué tabla usaron y si redujeron la dosis nueva.',
      preguntas: [
        { pregunta: '¿Sumaron todo lo de 24 horas, con rescates y parches?', respuestas: [
          { cuando: 'No, o no lo sé', hacer: 'Pregunta a la persona y a la familia. Arma la lista completa.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Mira la cuenta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿De dónde salió el factor?', respuestas: [
          { cuando: 'De los factores de riesgo de los CDC', hacer: 'Llama. Esa tabla no es para rotar.', tono: 'alto' },
          { cuando: 'De una tabla de equivalencia', hacer: 'Repite la cuenta por tu lado.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Quitaron entre 25 y 50 %?', respuestas: [
          { cuando: 'No', hacer: 'Pregunta si fue a propósito. Con metadona no entregues hasta hablar.', tono: 'alto' },
          { cuando: 'Sí, y hay rescate', hacer: 'Explica qué se suspende, qué empieza y a qué hora.', tono: 'bien' },
        ] },
      ],
      nota: 'El parche de fentanilo es distinto: su ficha trae una tabla que ya es prudente. La usarás en la última clase.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'La tabla de riesgo no es para rotar',
      texto: 'Los miligramos equivalentes de morfina sirven para saber quién corre más peligro. Usarlos al revés, para calcular la dosis de un opioide nuevo, puede causar una sobredosis.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer con artritis lleva un año con tramadol como se lo formularon. Se le olvidó dos días y tuvo sudor, diarrea y mal genio. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que tiene una adicción y conviene que deje el tramadol hoy mismo.', correcta: false, retro: 'Lo toma como se lo mandaron. Dejarlo hoy le repetiría la abstinencia.' },
        { texto: 'Que su cuerpo se acostumbró, y que para dejarlo hay que bajarlo despacio.', correcta: true, retro: 'Es dependencia física. Se lo cuentas sin susto y le avisas al médico.' },
        { texto: 'Que le dio un virus, porque el tramadol no produce esos síntomas.', correcta: false, retro: 'Sí los produce. Es un opioide, y además sube la serotonina.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un colega usa los factores de miligramos equivalentes para pasar a alguien de morfina a metadona. ¿Qué le dices?',
      opciones: [
        { texto: 'Que está bien si después le resta el 25 %, como con los demás opioides.', correcta: false, retro: 'Dos errores juntos: el factor no es para rotar, y con metadona se resta mucho más.' },
        { texto: 'Que esos factores miden riesgo, y que a la metadona la rota un especialista.', correcta: true, retro: 'La metadona se acumula y cada cuerpo la elimina a su ritmo. No es una cuenta de mostrador.' },
        { texto: 'Que es mejor usar la mitad del factor, porque la metadona es más suave.', correcta: false, retro: 'No es suave. Y partir a la mitad una cifra equivocada no la arregla.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Dolor de años', texto: 'Una persona con artrosis que quiere algo más fuerte. Practica las preguntas y las alternativas.', boton: 'Resolver el caso', ruta: '/casos-clinicos/artrosis' },
    { titulo: 'Ponte a prueba en la conversación', texto: 'Preguntas sobre entrevista, seguimiento y cómo comunicar un problema al médico.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],

  ejemploResuelto: {
    titulo: 'La cuenta de doña Amparo',
    enunciado: 'Doña Amparo, de 61 años, recibe en Zipaquirá 120 miligramos diarios de morfina por boca, con los rescates incluidos, por un cáncer. Le alivia, pero no soporta la náusea. Su médico quiere pasarla a hidromorfona por boca y te pide revisar la cuenta. Sus riñones están bien. Es un caso ficticio, y la cuenta es para aprender.',
    pasos: [
      { titulo: 'Suma el día', accion: 'Confirmas los 120 miligramos: lo fijo más los rescates que de verdad tomó.', porque: 'Lo formulado y lo tomado casi nunca coinciden.' },
      { titulo: 'Convierte', accion: 'La tabla usa 5 de morfina por 1 de hidromorfona. 120 entre 5 da 24 miligramos al día.', porque: 'Es la razón más usada para la vía oral [13].' },
      { titulo: 'Reduce', accion: 'Menos 25 % son 18 miligramos. Menos 50 % son 12.', porque: 'La tolerancia no se pasa completa. Lo que era justo con una puede ser mucho con la otra.' },
      { titulo: 'Escoge con el médico', accion: 'Con náusea y el dolor controlado, se inclinan por la parte baja: unos 12 miligramos, repartidos en el día.', porque: 'Si el motivo hubiera sido dolor sin control, tal vez irían a la parte alta.' },
      { titulo: 'Deja red', accion: 'Rescate escrito, laxante y una llamada al día siguiente.', porque: 'La cuenta es el comienzo. La respuesta de ella corrige lo que la tabla no sabe.' },
    ],
    conclusion: 'La tabla dijo 24 y empezaron con 12. No es desconfianza de la aritmética. Es respeto por un cuerpo que todavía no conoce esa molécula.',
  },

  practica: {
    titulo: 'Tres mensajes para tres médicos', objetivo: [2, 3],
    enunciado: 'Uno: Rodrigo toma oxicodona hace dos años, le quitaron la fórmula y tiembla. Dos: una rotación de morfina a hidromorfona llega con la dosis completa de la tabla, sin reducir. Tres: Marina recibe cada mes más opioide y ahora le duele todo el cuerpo, hasta el pelo. Son personas inventadas.',
    preguntas: ['¿Qué palabra describe cada situación?', 'Escribe el mensaje para el médico en dos frases.', '¿Qué le dices a la persona mientras tanto?'],
    pistas: ['Un buen mensaje trae fármaco, dosis, tiempo y lo que ves hoy.', 'Evita la palabra «adicto» si no la puedes sostener.'],
    solucion: [
      '**Rodrigo, abstinencia:** «Oxicodona hace dos años, suspendida hace dos días. Tiembla y suda: ¿lo valoramos hoy para una bajada gradual?».',
      '**La rotación, dosis sin reducir:** «La cuenta da la dosis completa de la tabla. ¿La dejamos entre 25 y 50 % menos, con rescate?».',
      '**Marina, posible hiperalgesia:** «Cada aumento la ha empeorado, y el dolor se extendió. ¿Revisamos si el opioide está sumando?».',
      '**A los tres:** «Vamos a resolverlo hoy con su médico. No lo suspenda ni lo suba por su cuenta».',
    ],
  },

  caso: {
    titulo: 'La fórmula que se acabó antes', objetivo: 5,
    contexto: 'Jhon Fredy, de 35 años, recoge cada mes tapentadol por un dolor de un accidente. Hoy viene diez días antes. Dice que se le acabó, evita mirarte y tiene los ojos rojos. Es la primera vez que pasa. En tu farmacia de Granada, Meta, hay gente en la fila.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le digo delante de todos que con esos medicamentos no se juega y que vuelva en diez días.', correcta: false, retro: 'Lo avergüenzas y lo dejas en abstinencia. Lo más probable es que no vuelva, y que busque en otra parte.' },
      { texto: 'Le vendo una caja por esta vez, sin fórmula, para que no pase un mal rato en la casa.', correcta: false, retro: 'Es un medicamento de control especial. Además tapas algo que necesita que alguien lo mire.' },
      { texto: 'Lo llevo aparte, le pregunto qué pasó y llamo al médico con él ahí presente.', correcta: true, retro: 'Puede ser más dolor, una pérdida, un robo o un uso que se salió de control. Se averigua preguntando.' },
      { texto: 'Le entrego lo del mes siguiente y anoto en el sistema que es un paciente problemático.', correcta: false, retro: 'Una etiqueta no ayuda a nadie. Y adelantar la entrega sin hablar puede empeorar lo que sea que esté pasando.' },
    ],
  },

  errores: [
    { error: 'Decirle «adicto» a quien tiene abstinencia.', correccion: 'La abstinencia muestra dependencia física. La adicción es perder el control y seguir a pesar del daño.' },
    { error: 'Suspender un opioide de un día para otro porque «está muy alto».', correccion: 'Se baja poco a poco y con acompañamiento. La ficha habla de no más del 10 al 25 % cada dos a cuatro semanas [3].' },
    { error: 'Formular la dosis completa que da la tabla.', correccion: 'Se quita entre 25 y 50 %, y con metadona mucho más [13].' },
    { error: 'Aplicar las guías de dolor crónico a una persona con cáncer avanzado.', correccion: 'La guía de los CDC dice que no es para el dolor del cáncer ni para cuidados paliativos [11].' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es la diferencia entre tolerancia e hiperalgesia?', respuesta: 'En la tolerancia, subir la dosis ayuda por un tiempo. En la hiperalgesia, subirla empeora el dolor.' },
    { objetivo: 2, pregunta: 'Nombra cuatro señales de abstinencia de opioides.', respuesta: 'Sudor, nariz aguada, piel de gallina, cólicos o diarrea, corazón rápido, angustia.' },
    { objetivo: 3, pregunta: '¿Cuáles son los cuatro pasos de una rotación?', respuesta: 'Sumar lo de 24 horas, convertir con una tabla, reducir y dejar un rescate.' },
    { objetivo: 4, pregunta: '¿Para qué sirven los miligramos equivalentes de morfina de los CDC?', respuesta: 'Para medir riesgo. No para calcular la dosis de un opioide nuevo.' },
    { objetivo: 5, pregunta: '¿Qué le dices a alguien que teme ser adicto porque suda si no toma su dosis?', respuesta: 'Que su cuerpo se acostumbró, que eso no es adicción y que con su médico se puede bajar despacio.' },
  ],

  resumen: [
    'Tolerancia, dependencia, adicción e hiperalgesia son cuatro cosas distintas.',
    '**La abstinencia no prueba una adicción.** Prueba que el cuerpo se adaptó.',
    'Un opioide de mucho tiempo se baja despacio. Cortarlo de golpe se asocia con más daño [10].',
    'Para rotar: sumar, convertir, reducir entre 25 y 50 %, dejar rescate.',
    'Los factores de riesgo de los CDC no son una tabla de rotación.',
  ],

  referencias: [
    PRIOV, DOWNS, FMORFINA, MERCADANTE, IPENG, VOWLES, FLETCHER, YANG, COLVIN, AGNOLI, CDC2022,
    SANTO, TREILLET, MASCC,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'tolerancia a opioides', 'dependencia física', 'hiperalgesia inducida por opioides',
    'rotación de opioides', 'equianalgesia', 'miligramos equivalentes de morfina', 'abstinencia de opioides', 'desescalada de opioides', 'hidromorfona',
  ],
};
