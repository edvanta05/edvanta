/**
 * Clase 20. Librada y las demás personas son ficticias.
 *
 * Texto completo: Cameron 2025, Zeniodi 2026, Giacona 2026 y guía de la OMS de 2021 (resumen ejecutivo).
 * Solo resumen: Wang 2025 (cuánto baja cada esquema), Parati 2021, Kengne 2024, GMRx2 (dos ensayos de 2024), QUARTET 2021 y TRIUMPH 2018.
 * La cifra de dos fármacos a media dosis sale de la tabla que Cameron 2025 toma de Wang 2025.
 * No se comprobó qué combinaciones de dosis fija tienen registro en Colombia, y por eso la clase no lo afirma.
 */
import { cameron, dosis, zeniodi, giacona, unaTableta, kengne, oms, triumph, gmrxDoble, gmrxPlacebo, quartet } from './fuentes.mjs';

export default {
  titulo: 'Terapia combinada inicial y combinaciones en dosis fija',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy vas a responder una pregunta que asusta a mucha gente en el mostrador: ¿por qué me mandan dos medicamentos si es la primera vez? La respuesta huele a aserrín y a cedro recién cortado.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué se empieza con dos medicamentos, qué gana una persona cuando vienen en una sola tableta y qué revisar antes de entregarla.',
  gancho: {
    titulo: '¿Tan mal estoy?',
    texto: 'Librada hace muebles en Sonsón. Tiene cincuenta y dos años, las manos llenas de cicatrices pequeñas y una fórmula nueva: telmisartán de 40 con amlodipino de 5, una tableta al día. La presión le salió en 164 sobre 98, dos días distintos. Lee la caja y se queda callada. «Aquí dice dos medicamentos», te muestra. «A mi hermana le empezaron con uno. ¿Tan mal estoy?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica le muestra a un hombre un organizador de tabletas mientras conversan sentados.',
      pie: 'La pregunta «¿tan mal estoy?» merece sentarse un minuto. De esa conversación depende que la caja se abra en la casa.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tabletas-de-dos-capas-blancas.webp', ancho: 793, alto: 320, credito: { fuente: 'Tuyen NTL, Nghiem LQ, Tuan ND, et al. Pharmaceutics. 2021;13(11):1797, figura 2', url: 'https://doi.org/10.3390/pharmaceutics13111797', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'A la izquierda, un grupo de tabletas ovaladas blancas sobre fondo azul. A la derecha, una tableta de frente y otra de canto.',
      pie: 'Tabletas de prueba con dos medicamentos en dos capas: amlodipino, que se libera de una vez, y metoprolol, que sale despacio. Por fuera parecen una tableta cualquiera. Si alguien la parte, la capa lenta puede dejar de serlo.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tableta-experimental-de-dos-compartimentos.webp', ancho: 688, alto: 770, credito: { fuente: 'Acosta-Vélez GF, Linsley CS, Zhu TZ, et al. Polymers (Basel). 2018;10(12):1372, figura 8', url: 'https://doi.org/10.3390/polym10121372', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron los rótulos en inglés del borde. Se convirtió a formato web.' },
      alt: 'Dos piezas huecas de color blanco vistas de lado y desde arriba. Una contiene un líquido naranja y la otra, uno amarillo.',
      pie: 'Prototipo impreso en 3D con dos cámaras, una para lisinopril y otra para espironolactona. Es un trabajo de laboratorio: no se ha probado en personas ni está a la venta. Muestra hacia dónde va la idea de juntar fármacos sin que se toquen.',
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de leer: si una dosis baja la presión 9 puntos, ¿cuánto crees que baja el doble de esa dosis?',
      respuesta: 'Casi todo el mundo dice 18. En promedio son unos 10. En la segunda sección verás por qué.',
    },
  ],
  objetivos: [
    'Explicar por qué dos dosis moderadas bajan más que una dosis alta.',
    'Decidir a quién le conviene empezar con uno y no con dos.',
    'Contar qué se gana y qué no se sabe de la dosis fija.',
    'Revisar duplicidades y ajustes antes de entregar una combinación.',
  ],
  conceptos: [
    { icono: 'Shuffle', termino: 'Terapia combinada', definicion: 'Dos o más antihipertensivos de familias distintas que actúan a la vez.' },
    { icono: 'Pill', termino: 'Dosis fija', definicion: 'Dos o más medicamentos en la misma tableta, cada uno en una dosis que no se puede cambiar por separado.' },
    { icono: 'Scale', termino: 'Dosis estándar', definicion: 'La que se usa para comparar fármacos entre sí. Por ejemplo, 5 mg de amlodipino o 40 de telmisartán [1].' },
    { icono: 'AlertTriangle', termino: 'Duplicidad', definicion: 'Tomar dos veces el mismo fármaco, o dos de la misma familia, sin que nadie lo haya querido.' },
  ],
  mapa: {
    centro: 'Dos de entrada',
    ramas: [
      { titulo: 'Por qué dos', icono: 'Scale', nodos: ['Doblar suma poco', 'Dos caminos', 'Menos efectos por dosis'] },
      { titulo: 'Quién con uno', icono: 'Users', nodos: ['Fragilidad', 'Mareo al pararse', 'Presión apenas elevada'] },
      { titulo: 'En una tableta', icono: 'Pill', nodos: ['Más constancia', 'Presión algo menor', 'Sin prueba en infartos'] },
      { titulo: 'Antes de entregar', icono: 'Search', nodos: ['Cajas viejas', 'No partir', 'Laboratorio'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos tornillos sostienen mejor que uno',
      parrafos: [
        '«Usted que hace mesas», le dices, «¿qué pasa si a una pata floja le aprieta el mismo tornillo una y otra vez?». Librada ni lo piensa: «Se raja la madera». ¿Y qué hace entonces? «Le pongo otro, del otro lado, sin apretar tanto». Pues eso mismo hizo su médico.',
        'La presión se sostiene por varias vías a la vez: los vasos apretados, la sal retenida, las hormonas del riñón. Cuando un medicamento cierra una, el cuerpo empuja por otra. Por eso un solo fármaco muchas veces se queda corto, aunque esté bien escogido. De 57 fármacos estudiados solos en dosis estándar, 45 bajaron menos de 10 puntos la presión sistólica [2].',
        'Dos fármacos no quieren decir doble enfermedad. Quieren decir **dos puntos de apoyo**. Y ella necesita bajar más de 30 puntos para llegar a su meta. Con esa distancia por recorrer, un solo tornillo no iba a alcanzar. A su hermana quizá le bastó uno porque arrancó más cerca de la meta. Comparar las fórmulas no dice quién está peor. Dice quién tenía que bajar más.',
      ],
    },
    {
      titulo: 'Lo que baja y lo que no baja al doblar',
      parrafos: [
        'En 2025 se juntaron 484 ensayos con más de cien mil personas para contestar una pregunta simple: ¿cuánto baja cada esquema? Un fármaco en dosis estándar bajó la presión sistólica **8,7 puntos**. Al doblar la dosis se ganó apenas un punto y medio más. Dos fármacos en dosis estándar bajaron **14,9** [2].',
        'Hay un dato que le va a gustar a Librada. Dos medicamentos a media dosis cada uno bajaron 9,8 puntos [1]. Es casi lo mismo que uno solo al doble, sin exprimir ninguno. Y muchos efectos molestos, como los pies hinchados del amlodipino, crecen con la dosis. Al repartir el trabajo, cada fármaco se queda en la zona donde ayuda bastante y molesta poco.',
        'Los números son promedios, con una presión de partida de 154. Quien empieza más alto baja más, y quien empieza cerca de la meta baja menos [2]. Son también estudios cortos, de unas ocho semanas. Miden presión y no infartos. Sirven para decidir cómo arrancar, y para eso los usas.',
      ],
    },
    {
      titulo: 'Quién empieza con dos y quién con uno',
      parrafos: [
        'La guía ESC 2024 recomienda dos fármacos en dosis bajas para la mayoría de las personas con hipertensión [3]. La guía estadounidense de 2025 pide dos familias distintas desde 140 sobre 90, ojalá en una tableta [4]. Las dos prefieren que uno sea un inhibidor de la enzima convertidora o un ARA-II, y que el otro sea un calcioantagonista o una tiazida.',
        'Ahora las excepciones, que son las que te toca ver a ti. La ESC deja **un solo fármaco** para quien tiene la presión apenas elevada, para quien se marea al ponerse de pie y para la persona frágil o muy mayor [3]. En ellas, bajar 15 puntos de una vez puede terminar en el piso. La guía estadounidense acepta empezar con uno en la etapa uno.',
        'Y una pareja que no se arma nunca: un inhibidor de la enzima con un ARA-II [4]. Son dos tornillos en el mismo hueco. No sostienen más, y dañan el riñón y suben el potasio.',
        '¿Y Librada? Tiene 52 años, 164 sobre 98, no se marea y su riñón está bien. Dos de entrada, sin discusión.',
      ],
    },
    {
      titulo: 'Por qué en la misma tableta',
      parrafos: [
        '«¿Y por qué no me los dan aparte?», pregunta. Porque una tableta se olvida menos que dos. En 23 estudios que midieron la adherencia, 18 encontraron que mejoraba con la **dosis fija**. La presión sistólica quedó unos 4 puntos más baja que con los mismos fármacos por separado [5]. Otra revisión, con más de 346.000 personas, también vio más constancia, aunque la diferencia de presión fue menor: 1,5 puntos [6].',
        'Seamos honestos con lo que falta. La Organización Mundial de la Salud las incluyó en su lista de medicamentos esenciales en 2019, y reconoce que no hay estudios hechos para saber si una tableta evita más infartos que las mismas dos por separado [7]. La ganancia que sí se ve es que la gente sigue tomándola.',
        'La tableta única también tiene precio. Si a Librada se le hinchan los pies, no se puede bajar solo el amlodipino: hay que cambiar de presentación. Si un día está deshidratada, no puede suspender una mitad y dejar la otra. Y muchas no se deben partir. Lo que se gana en sencillez se pierde en ajuste fino. Por eso conviene explicarlo desde el primer día: si algo molesta, la salida es llamar, y no inventar mitades en la mesa de la cocina.',
      ],
    },
    {
      titulo: 'Tres y cuatro en dosis pequeñas',
      parrafos: [
        'Si dos dosis bajas funcionan, ¿qué tal tres muy bajas? En Sri Lanka, 700 personas recibieron una tableta con tres fármacos en dosis pequeñas o la atención de siempre. A los seis meses estaba en la meta el 70 % de un grupo y el 55 % del otro. Hubo algo más de mareo, 5,2 frente a 2,8 %, y casi nadie abandonó por eso [8].',
        'Otro ensayo, con 1.385 personas, enfrentó una tableta triple contra las parejas de sus propios componentes. Ganó la triple: 74 % con la presión controlada, frente a un rango de 53 a 61 % con dos [9]. Con mitades y cuartos de esas dosis también superó al placebo [10]. En Australia probaron cuatro fármacos, cada uno a un cuarto de dosis. A las doce semanas controló al 76 %, contra el 58 % con un ARA-II solo [11].',
        'Suena muy bien, y todavía faltan piezas. Son estudios de meses, con la presión como resultado, y en personas sin fragilidad. No te puedo decir que esas tabletas se consigan en Colombia, porque no lo comprobé. Si alguien te pregunta por ellas, dile qué mostraron y averigua antes de prometer. Quédate con la idea: **muchos apoyos suaves pueden sostener más que uno muy apretado**.',
      ],
    },
    {
      titulo: 'La caja que seguía en el cajón',
      parrafos: [
        'Librada ya tiene su respuesta y guarda la caja en el bolso. Falta la pregunta que cambia la tarde: «¿En su casa hay alguna otra pastilla para la presión?». Se ríe. «Un losartán que me dieron el año pasado. Me lo tomo cuando me duele la cabeza».',
        'Ahí estaba. Telmisartán y losartán son de la misma familia. Con los dos encima podría marearse, subir el potasio o lastimar el riñón. Y nadie lo habría visto en la fórmula nueva. Le explicas que esa caja vieja ya no va, que la traiga mañana y que la presión se trata todos los días, duela o no la cabeza.',
        'Le escribes tres cosas en la bolsa: una al día, a la misma hora; laboratorio de potasio y creatinina entre las dos y las cuatro semanas; y la cita del mes. También le cuentas por qué insistes tanto en que sea una sola tableta. En 14 de 16 estudios, quien la recibía así abandonaba menos el tratamiento que quien tomaba las mismas por separado [5].',
        'Volvió con 134 sobre 84 y la caja vieja de losartán, casi llena. «Sigo queriendo bajar un poquito más», dijo. «Pero ya no me asusta que sean dos». Pasó la mano por el borde del mostrador, lo empujó y sonrió. «A este también le falta un tornillo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Cuánto baja cada forma de empezar',
      alt: 'Gráfico de barras: un fármaco en dosis estándar baja 8,7 milímetros de mercurio; al doble, 10,4; dos a media dosis, 9,8; dos en dosis estándar, 14,9.',
      eje: 'Puntos que baja la presión sistólica, descontando el placebo',
      barras: [
        { etiqueta: 'Uno, dosis estándar', valor: 8.7, rotulo: '8,7', tono: 'normal' },
        { etiqueta: 'Uno, al doble', valor: 10.4, rotulo: '10,4', tono: 'alerta' },
        { etiqueta: 'Dos, a media dosis', valor: 9.8, rotulo: '9,8', tono: 'bien' },
        { etiqueta: 'Dos, dosis estándar', valor: 14.9, rotulo: '14,9', tono: 'bien' },
      ],
      nota: 'Promedios de 484 ensayos de corta duración, con una presión de partida de 154/100.',
      fuente: 'Datos de las referencias [1,2].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Uno o dos para empezar?',
      alt: 'Flujo para decidir si una persona con hipertensión recién diagnosticada empieza con uno o con dos medicamentos.',
      preguntas: [
        { pregunta: '¿Es frágil, muy mayor o se marea al pararse?', respuestas: [
          { cuando: 'Sí', hacer: 'Suele empezarse con uno, en dosis baja.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿La presión está en 140/90 o más?', respuestas: [
          { cuando: 'Sí', hacer: 'Dos familias distintas, mejor en una tableta.', tono: 'bien' },
          { cuando: 'No', hacer: 'Mira el riesgo.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: 'Entre 130 y 139, ¿hay riesgo alto que pida tratamiento?', respuestas: [
          { cuando: 'Sí', hacer: 'Uno puede bastar para empezar.', tono: 'normal' },
          { cuando: 'No', hacer: 'Hábitos y nueva medida con fecha.', tono: 'normal' },
        ] },
      ],
      nota: 'Orienta la conversación. La decisión es de quien formula. En embarazo no se usa este flujo.',
      fuente: 'Adaptado de las referencias [3,4].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Tres ensayos con varias dosis pequeñas',
      alt: 'Tabla con los ensayos TRIUMPH, GMRx2 y QUARTET: qué se comparó, en cuántas personas y qué porcentaje llegó a la meta.',
      columnas: ['Ensayo', 'Qué se dio', 'Personas', 'Con la presión en meta'],
      filas: [
        ['TRIUMPH', 'Triple en dosis bajas o atención habitual', '700', '70 % frente a 55 %'],
        ['GMRx2', 'Triple o cada una de sus parejas', '1.385', '74 % frente a 53–61 %'],
        ['QUARTET', 'Cuádruple a un cuarto o irbesartán', '591', '76 % frente a 58 %'],
      ],
      nota: 'La meta fue menos de 140/90; en TRIUMPH, menos de 130/80 si había diabetes o enfermedad renal. Ninguno contó infartos como resultado principal.',
      fuente: 'Elaborada con las referencias [8,9,11].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'La combinación nueva reemplaza, no se suma',
      texto: 'Antes de entregarla, pregunta qué pastillas para la presión hay en la casa. Lo que ya viene dentro de la tableta nueva sale del cajón, y quien formula debe confirmarlo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una persona con amlodipino de 5 mg sigue en 152 sobre 94. Quien la atiende duda entre subirlo a 10 o agregar otro fármaco. ¿Qué le aportas?',
      opciones: [
        { texto: 'Que subirlo a 10 baja el doble y resulta más sencillo', correcta: false, retro: 'Al doblar una dosis se gana en promedio punto y medio más. Y con 10 aparecen más tobillos hinchados.' },
        { texto: 'Que agregar otro en dosis moderada suele bajar más', correcta: true, retro: 'Eso es. Dos en dosis estándar bajan cerca de 15 puntos, y uno al doble, cerca de 10.' },
        { texto: 'Que conviene cambiarlo por otro y seguir solo con ese', correcta: false, retro: 'Cambiar de familia sin sumar deja otra vez un solo punto de apoyo.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿A quién le propondrías empezar con un solo medicamento?',
      opciones: [
        { texto: 'A una mujer de 86 años que se marea cada vez que se levanta', correcta: true, retro: 'Así es. Con mareo al pararse y esa edad, se empieza con uno, bajo, y se vuelve a mirar.' },
        { texto: 'A un hombre de 47 años con 166 sobre 102 y el riñón sano', correcta: false, retro: 'Tiene mucha distancia por recorrer y buena reserva. Es el candidato típico para dos.' },
        { texto: 'A una mujer de 55 años con 158 sobre 96 y sin más problemas', correcta: false, retro: 'Las dos guías empezarían con dos familias. Con uno solo, lo más probable es que se quede corta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un visitador te dice que la tableta combinada «está demostrado que evita más infartos que los dos por separado». ¿Qué respondes?',
      opciones: [
        { texto: 'Que es verdad, porque la adherencia siempre mejora los infartos', correcta: false, retro: 'Es razonable esperarlo, pero esperar no es demostrar. Ese estudio no se ha hecho.' },
        { texto: 'Que es falso, porque la dosis fija no cambia nada importante', correcta: false, retro: 'Sí cambia: la gente la toma con más constancia y la presión queda algo más baja.' },
        { texto: 'Que mejora la constancia y la presión; lo de infartos falta', correcta: true, retro: 'Exacto. Defiendes lo que se sabe y dices lo que no. Así te creen la próxima vez.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Arma la pareja con los datos a la vista',
      texto: 'Abre la monografía de hidroclorotiazida y escribe con qué fármaco la combinarías, y qué examen pedirías después.',
      boton: 'Ver hidroclorotiazida', ruta: '/vademecum/hidroclorotiazida',
    },
    {
      titulo: 'Practica con alguien que toma varias',
      texto: 'Resuelve el caso de síndrome metabólico. Cuenta cuántas tabletas toma la persona y piensa cuáles podrían ir juntas.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/sindrome-metabolico',
    },
  ],
  ejemploResuelto: {
    titulo: 'El conductor de los siete frascos',
    enunciado: 'Edelberto, de 59 años, maneja un bus entre Pasto y Mocoa. Toma por separado enalapril de 10 mg dos veces al día, amlodipino de 5 mg e hidroclorotiazida de 25 mg. Tiene 148 sobre 90. Reconoce que en carretera se salta la dosis de la noche casi siempre. Le formularon una tableta de olmesartán, amlodipino e hidroclorotiazida, una vez al día.',
    pasos: [
      { titulo: 'Compara lo viejo con lo nuevo', accion: 'La tableta nueva trae amlodipino e hidroclorotiazida, que él ya toma. El olmesartán ocupa el lugar del enalapril.', porque: 'Es un reemplazo completo. Si suma las dos cosas, queda con dosis dobles.' },
      { titulo: 'Busca la pareja prohibida', accion: 'El enalapril tiene que salir hoy.', porque: 'Un inhibidor de la enzima y un ARA-II no se juntan.' },
      { titulo: 'Nombra lo que gana', accion: 'Pasa de cuatro tomas a una, y ya no hay dosis de la noche.', porque: 'La que se saltaba era justo esa.' },
      { titulo: 'Nombra lo que hay que vigilar', accion: 'Mareo al bajarse del bus, y laboratorio en dos a cuatro semanas.', porque: 'Si antes no la tomaba bien, ahora recibirá el efecto completo.' },
      { titulo: 'Cierra el riesgo', accion: 'Le escribes qué frascos salen y le pides que los traiga.', porque: 'En una casa con siete frascos, lo que no se retira se vuelve a tomar.' },
    ],
    conclusion: 'La combinación en dosis fija arregla un problema de constancia. Bien entregada, también evita uno de duplicidad.',
  },
  practica: {
    titulo: 'La profesora de Mocoa', objetivo: [2, 4],
    enunciado: 'Fermina, de 71 años, fue maestra en Mocoa. Vive sola, camina con bastón y se cayó en abril. Hoy tiene 146 sobre 84 sentada y 122 sobre 76 al minuto de ponerse de pie. No toma nada para la presión, aunque guarda una caja de valsartán de su esposo, «por si acaso». Le formularon una tableta de valsartán con amlodipino e hidroclorotiazida.',
    preguntas: [
      '¿Qué dato te hace dudar de empezar con tres fármacos?',
      '¿Qué le propones a quien formuló?',
      '¿Qué haces con la caja del esposo?',
    ],
    pistas: [
      'Resta la presión de pie de la presión sentada.',
      'La guía ESC tiene una excepción que la describe casi completa.',
      'Mira de qué familia es lo que guarda.',
    ],
    solucion: [
      'Al pararse la sistólica cae 24 puntos. Con caída de 20 o más se habla de hipotensión ortostática, y ella ya se cayó una vez.',
      'Llamas antes de entregar. Cuentas las dos medidas y la caída, y propones empezar con un solo fármaco en dosis baja, después de buscar por qué se le baja al pararse. La decisión es de quien formula.',
      'Le explicas que el valsartán ya viene dentro de la tableta que le formularon y que «por si acaso» puede salir caro. Le pides que la traiga para desecharla bien.',
    ],
  },
  caso: {
    titulo: 'Los pies de la modista', objetivo: [3, 4],
    contexto: 'Cleofe, de 60 años, toma desde hace un mes una tableta de losartán con amlodipino de 10. Su presión bajó a 126 sobre 76. Desde hace dos semanas termina el día con los tobillos hinchados, los dos por igual. No tiene ahogo, no le duele una pierna más que la otra y respira bien acostada. Quiere partir la tableta por la mitad.',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Que la parta por la mitad y mida la presión en una semana', correcta: false, retro: 'Partirla baja también el losartán, que ayuda a que los pies se hinchen menos. Y no todas se pueden partir.' },
      { texto: 'Que no la parta y hablen hoy de una presentación con menos amlodipino', correcta: true, retro: 'Muy bien. La hinchazón por amlodipino depende de la dosis. Con la dosis fija, el ajuste se hace cambiando de presentación.' },
      { texto: 'Que siga igual y pida un diurético para bajar esa hinchazón', correcta: false, retro: 'Sería tratar el efecto de un medicamento con otro. Primero se revisa la dosis del que lo causa.' },
    ],
  },
  errores: [
    { error: 'Decir «le dieron dos porque está grave».', correccion: 'Se empieza con dos porque así baja más con dosis moderadas [2]. Es lo habitual desde 140 sobre 90 [4].' },
    { error: 'Entregar la combinación sin preguntar por las cajas anteriores.', correccion: 'La tableta nueva suele reemplazar a las viejas. Lo que no sale del cajón se toma doble.' },
    { error: 'Partir o triturar una combinación sin revisar el inserto.', correccion: 'Algunas tienen capas de liberación lenta. Partirlas puede soltar todo de una vez.' },
    { error: 'Darle dos fármacos de entrada a una persona frágil porque «lo dice la guía».', correccion: 'La misma guía ESC la exceptúa y sugiere empezar con uno [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Explica con la mesa de Librada por qué no se dobla una y otra vez la misma dosis.', respuesta: 'Apretar más el mismo tornillo raja la madera y sostiene poco más. Otro tornillo, del otro lado, sostiene mejor sin forzar ninguno.' },
    { objetivo: 2, pregunta: '¿Qué tres situaciones hacen pensar en un solo fármaco, según la ESC?', respuesta: 'Presión apenas elevada, mareo por caída de la presión al ponerse de pie, y fragilidad o edad muy avanzada.' },
    { objetivo: 3, pregunta: 'Di una ganancia comprobada de la dosis fija y una pregunta sin responder.', respuesta: 'Mejora la adherencia y baja un poco más la presión. No se sabe con ensayos si evita más infartos que los mismos fármacos por separado.' },
    { objetivo: 4, pregunta: '¿Qué dos fármacos no deben coincidir nunca en la bolsa de una persona con una combinación nueva?', respuesta: 'Un inhibidor de la enzima convertidora y un ARA-II. Tampoco dos ARA-II distintos.' },
    { objetivo: 4, pregunta: '¿Por qué una persona que tomaba mal sus pastillas puede marearse con la dosis fija?', respuesta: 'Porque empieza a recibir de verdad la dosis completa. Conviene avisarle y medir pronto.' },
  ],
  resumen: [
    'Doblar una dosis suma cerca de un punto y medio. Agregar otra familia baja mucho más.',
    'Dos fármacos desde el inicio son lo habitual. Se exceptúan la fragilidad, el mareo al pararse y la presión apenas elevada.',
    'En una sola tableta la gente es más constante. Falta saber si eso evita más infartos.',
    'La dosis fija dificulta el ajuste fino, y muchas no se parten.',
    'Antes de entregarla, vacía el cajón: lo viejo que ya viene adentro tiene que salir.',
  ],
  referencias: [cameron, dosis, zeniodi, giacona, unaTableta, kengne, oms, triumph, gmrxDoble, gmrxPlacebo, quartet],
  keywords: ['terapia combinada en hipertensión', 'combinación a dosis fija', 'telmisartán con amlodipino', 'una sola tableta', 'polipíldora', 'duplicidad terapéutica', 'adherencia', 'dosis baja de tres fármacos'],
};
