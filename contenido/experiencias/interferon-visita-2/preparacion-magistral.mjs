/**
 * Unidad 2, clase 5. La preparación magistral oftálmica: elaboración,
 * estabilidad y conservación.
 *
 * Normas leídas en la compilación jurídica del INVIMA: Decreto 2200 de 2005,
 * artículo 3; Resolución 444 de 2008, sección 17 del instrumento de
 * verificación, la de preparaciones magistrales; Resolución 1403 de 2007,
 * título II, capítulo II, numerales 5.1.1, literal f, y 5.1.3, y capítulo
 * III, numerales 2 a 2.3. Las secciones 18 y 19 de la 444, con el área gris,
 * son de nutriciones parenterales y oncológicos, y no se usan aquí.
 *
 * Leídos en el texto completo de PMC: Akbarian y Chen, 2022, con su figura
 * 5; Klang y otros, 2025, con su figura 5; Vicario-de-la-Torre y otros,
 * 2024; Chantra y otros, 2022; Lee y otros, 2022; Vilaltella y Huerva, 2022;
 * Yeoh y otros, 2022. Leídos en el resumen de PubMed y en las secciones que
 * se citan: Shields y otros, 2021, métodos; Alvarez y otros, 2021, sección
 * del interferón.
 *
 * Los días de uso del producto no se dicen: los fija la central de mezclas
 * en la etiqueta.
 */
import { DEC2200, RES444, RES1403, AKBARIAN, YEOH, SHIELDS, ALVAREZ, VILALTELLA, VICARIO, KLANG, CHANTRA, LEE } from './fuentes.mjs';

export default {
  titulo: 'La preparación magistral oftálmica: elaboración, estabilidad y conservación',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la quinta clase del Curso de interferón alfa-2b en colirio para visitadores médicos. En la clase anterior viste que el interferón es una proteína frágil. Hoy vas a ver qué significa eso para el colirio: cómo se prepara, qué lo daña y por qué tiene una fecha límite de uso corta. Al final sabrás explicarle a un médico y a un paciente cómo se cuida un frasco.',
  },
  objetivo: 'Al terminar vas a poder explicar cómo se elabora un colirio magistral estéril y por qué tiene una fecha límite de uso corta.',
  gancho: {
    titulo: 'El frasco en la guantera',
    texto: 'Un paciente le cuenta a su oftalmóloga que lleva el colirio de interferón en la guantera del carro para no olvidarlo. Además lo agita bien antes de cada gota, «para que haga efecto». Y piensa seguir usándolo hasta que se acabe, aunque la etiqueta ya marque otra fecha. La oftalmóloga le comenta el caso a Andrés. Cada una de esas tres costumbres puede dañar una proteína o contaminar un frasco sin conservante [1,2].',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/la-agitacion-desdobla-las-proteinas-en-solucion.webp', ancho: 791, alto: 617,
      credito: { fuente: 'Akbarian M, Chen SH. Pharmaceutics. 2022;14(11):2533, figura 5', url: 'https://doi.org/10.3390/pharmaceutics14112533', licencia: 'CC BY 4.0' },
      alt: 'Frasco con una solución de proteínas sobre un agitador. Una ampliación muestra proteínas desdobladas, en rojo, pegadas a la superficie del líquido y a la pared del frasco. Otra ampliación muestra que cada proteína tiene una parte que rechaza el agua y otra que la atrae.',
      pie: 'Qué le pasa a una proteína cuando se agita su solución. A la izquierda, un frasco sobre un agitador. A la derecha, el borde ampliado: las proteínas en rojo se desdoblaron y se pegaron a la superficie que toca el aire, «Air-water» en inglés, y a la pared del frasco, «Solid-water». Arriba se ve la causa: cada proteína tiene una zona que rechaza el agua, en naranja, que busca el aire. La figura muestra anticuerpos de laboratorio, no interferón en un colirio, pero el principio vale para toda proteína [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/contaminacion-de-un-colirio-sin-conservante-en-uso-diario.webp', ancho: 739, alto: 424,
      credito: { fuente: 'Klang V, Brenner S, Grabner J, et al. Life (Basel). 2025;15(11):1646, figura 5', url: 'https://doi.org/10.3390/life15111646', licencia: 'CC BY 4.0' },
      alt: 'Ocho placas de cultivo en dos filas, de la semana uno a la cuatro. En la fila superior, de un gotero de vidrio común, las placas están limpias las dos primeras semanas, tienen puntos en la tercera y quedan llenas de colonias en la cuarta. En la fila inferior, de un frasco que impide la contaminación, las cuatro placas siguen limpias.',
      pie: 'Placas de cultivo de un colirio magistral sin conservante, usado a diario durante cuatro semanas. «Week» significa semana. La fila superior viene de un gotero de vidrio ámbar: limpia dos semanas, con puntos en la tercera y llena de colonias en la cuarta. La cifra entre paréntesis cuenta las colonias por mililitro, que pasan de 17 a casi 2.000. La fila inferior viene de un frasco diseñado para impedir la contaminación, y siguió limpia. El colirio era de atropina, no de interferón: la figura enseña el riesgo del frasco abierto, no los días de este producto [2].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que un colirio preparado para un paciente puede durar lo mismo que uno fabricado en serie?', respuesta: 'No. Un colirio magistral sin conservante suele tener una fecha límite de uso mucho más corta [2,7].' },
    { pregunta: '¿Qué crees que daña más a una proteína en solución: el frío de la nevera, el calor o la agitación?', respuesta: 'El calor y la agitación. La nevera ayuda; lo que hay que evitar es la congelación [1].' },
  ],
  objetivos: [
    'Explicar qué hace magistral a un colirio y qué exige la norma colombiana para prepararlo.',
    'Describir los pasos para elaborar un colirio estéril en una central de mezclas.',
    'Explicar qué factores dañan una proteína en solución.',
    'Explicar por qué un colirio sin conservante tiene una fecha límite de uso corta.',
    'Dar al médico y al paciente las indicaciones correctas de conservación.',
  ],
  conceptos: [
    { icono: 'FlaskConical', termino: 'Preparación magistral', definicion: 'Preparado hecho para un paciente concreto, a partir de una fórmula médica, para dispensarlo de inmediato [3].' },
    { icono: 'ShieldCheck', termino: 'Buenas prácticas de elaboración', definicion: 'Condiciones que la norma exige a quien prepara magistrales: áreas, equipos, procedimientos y registros [4].' },
    { icono: 'Wind', termino: 'Cabina de flujo laminar', definicion: 'Equipo que mantiene un aire filtrado y ordenado sobre la zona de trabajo para preparar productos estériles [5].' },
    { icono: 'Droplets', termino: 'Colirio sin conservante', definicion: 'Colirio que no lleva sustancias que frenen a los microbios. Una vez abierto, se puede contaminar [2,6].' },
    { icono: 'CalendarClock', termino: 'Fecha límite de uso', definicion: 'Fecha hasta la cual la farmacia garantiza el preparado. La fija la farmacia según la estabilidad y la esterilidad [4,7].' },
  ],
  mapa: {
    centro: 'El colirio magistral de interferón',
    ramas: [
      { titulo: 'La norma', icono: 'Scale', nodos: ['Fórmula para un paciente', 'Buenas prácticas certificadas', 'Etiqueta completa'] },
      { titulo: 'La elaboración', icono: 'FlaskConical', nodos: ['Área estéril', 'Flujo laminar', 'Control final'] },
      { titulo: 'La estabilidad', icono: 'Thermometer', nodos: ['Calor', 'Agitación', 'Congelación'] },
      { titulo: 'La esterilidad', icono: 'ShieldAlert', nodos: ['Sin conservante', 'Punta del gotero', 'Días de uso'] },
      { titulo: 'En casa', icono: 'Home', nodos: ['Nevera', 'No agitar', 'Respetar la fecha'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué hace magistral a un colirio',
      parrafos: [
        'En Colombia, una preparación magistral se hace para un paciente concreto, según la fórmula de su médico, y se dispensa de inmediato [3]. No se fabrica en serie ni se guarda en una bodega esperando compradores. Esa definición ya anuncia dos cosas: cada frasco empieza con una fórmula y cada frasco tiene un tiempo de uso limitado.',
        'En los estudios publicados, el colirio de interferón alfa-2b no es un medicamento industrial: lo prepara una farmacia [8,9,10]. La literatura lo describe como un preparado que hay que elaborar, guardar en nevera y pagar a un costo alto [8,10]. En Colombia se elabora con fórmula médica, para un paciente concreto [3], en un establecimiento que debe seguir las Buenas Prácticas de Elaboración [4]. El resultado es una solución oftálmica estéril.',
        'Quien elabora magistrales debe cumplir las buenas prácticas de elaboración y tener un certificado del INVIMA [4]. La norma pide un área independiente para esta tarea y que se prepare solo contra una fórmula que indique cada componente y su cantidad [4]. Pide también procedimientos escritos, incluidos los de estabilidad y control microbiológico, y un registro de cada preparación [4].',
      ],
    },
    {
      titulo: 'Cómo se elabora un colirio estéril',
      parrafos: [
        'Un colirio va al ojo, así que debe ser estéril. La norma dice que las preparaciones magistrales estériles se elaboran en áreas limpias [5]. Al área se entra por esclusas, tanto el personal como los materiales, y solo le llega aire pasado por filtros [5]. El trabajo se hace bajo una corriente de aire laminar. Esa zona debe tener el aire más limpio, el de grado A, rodeada por un ambiente de grado B o C [5].',
        'Dentro de esa corriente de aire, el químico farmacéutico diluye el interferón hasta la concentración que pidió el médico. En la literatura, los colirios magistrales de proteínas se pasan además por un filtro estéril muy fino, que retiene a los microbios [2,7]. La norma pide también una nevera con termómetro de máxima y mínima para guardar los productos que se dañan con el calor [5].',
        'Antes de entregar, la preparación final pasa por una inspección de calidad que queda registrada, y la etiqueta tiene una revisión final [4]. La norma de dispensación describe esa etiqueta con detalle [5]. Debe traer la identificación del paciente, el principio activo, la dilución final, la dosis, la vía, el lote interno y el nombre de quien preparó [5]. También la fecha y la hora, las condiciones de almacenamiento y estabilidad cuando aplica, y la firma del químico farmacéutico [5].',
      ],
    },
    {
      titulo: 'Una proteína que se daña con facilidad',
      parrafos: [
        'Las proteínas solo conservan su forma en un rango estrecho de temperatura, acidez y concentración de sales [1]. Si pierden su forma, se desdoblan y tienden a pegarse entre sí en grumos que ya no funcionan [1]. Varios factores cotidianos aceleran ese daño.',
        'El primero es el calor. La mayoría de las proteínas se desdoblan y forman grumos cuando se calientan [1]. Por eso la guantera de un carro es mal lugar para el colirio. El segundo es el frío extremo. Congelar también es peligroso, porque daña la proteína al formarse el hielo [1]. La nevera es el lugar correcto; el congelador no.',
        'El tercero es la agitación. Al agitar el frasco aumenta el contacto entre el líquido y el aire. La proteína se pega a esa superficie, se desdobla y forma grumos [1]. La luz y la adherencia a la pared del envase también restan proteína disponible [1]. Por eso un grupo de Estados Unidos instruía a sus pacientes a guardar el colirio de interferón en nevera y a no sacudir el frasco [9].',
        'Hay un dato que conviene decir con honestidad. Una revisión de 2022 señaló que no hay estudios publicados sobre la estabilidad del colirio de interferón [11]. Las recomendaciones de nevera y fecha corta se apoyan en lo que se sabe de las proteínas y en la experiencia clínica, no en un estudio propio de este colirio [1,11].',
      ],
    },
    {
      titulo: 'Por qué la fecha límite de uso es corta',
      parrafos: [
        'Para entenderlo sirve un ejemplo cercano: el colirio magistral de insulina, otra proteína. Un estudio español lo preparó con filtración estéril y frascos de vidrio ámbar, y lo guardó en nevera [7]. En nevera, cerrado y en uso, se mantuvo estable durante 15 días [7]. A temperatura ambiente, en una semana de uso perdió cerca de una cuarta parte de la insulina [7]. Los autores insisten en que cada farmacia debe fijar su propia fecha según sus estudios [7].',
        'La segunda razón es la esterilidad. Un colirio sin conservante no tiene cómo defenderse de los microbios que entran al abrir el frasco. En un hospital de Tailandia se cultivaron casi 300 colirios magistrales en uso y cerca de una cuarta parte estaban contaminados [6]. La contaminación era más frecuente en la punta del gotero que en el líquido, y casi siempre por hongos [6].',
        'Un estudio austriaco siguió un colirio magistral sin conservante en uso diario durante 12 semanas [2]. En goteros de vidrio común aparecieron microbios entre la tercera y la cuarta semana, tanto en nevera como a temperatura ambiente [2]. En frascos diseñados para impedir la contaminación no creció nada [2]. Recuerda además una regla de la farmacopea europea: los colirios acuosos sin conservante en frascos multidosis comunes deben usarse en las 24 horas siguientes a su apertura [2].',
        'Por eso la fecha límite de uso del colirio de interferón es corta. No es un capricho de la farmacia: protege al paciente de una proteína degradada y de un frasco contaminado. La central de mezclas la fija según sus procedimientos y la escribe en la etiqueta [4,5]. Tu trabajo no es inventar ni ampliar esa fecha, sino pedir que se respete.',
      ],
    },
    {
      titulo: 'Lo que el paciente debe saber en casa',
      parrafos: [
        'La norma dice que, al entregar un medicamento, quien dispensa informa sobre su uso adecuado [5]. Eso incluye las condiciones de almacenamiento, los cuidados al aplicarlo y las advertencias [5]. El visitador no entrega el colirio, pero sí puede ayudar a que el médico y la farmacia den el mismo mensaje.',
        'El mensaje se resume en cinco puntos. Guardar el frasco en la nevera, sin congelarlo [1,10]. No agitarlo y no dejarlo al sol ni en el carro [1,9]. Lavarse las manos antes de la gota y no tocar el ojo ni los dedos con la punta [6,12]. Cerrar el frasco después de cada uso. Y no usarlo después de la fecha que indica la etiqueta, aunque quede líquido [2,5].',
        'El punto de la punta merece una explicación. En un estudio coreano con lágrimas artificiales sin conservante, tocar la punta con el dedo contaminó casi la mitad de los frascos [12]. Tocar el párpado contaminó una décima parte. Aplicar sin tocar nada no contaminó ninguno [12]. Es un dato sencillo que el paciente entiende de inmediato.',
        'Con todo esto, Andrés le responde a la oftalmóloga del gancho. El calor de la guantera y la agitación pueden dañar la proteína [1]. Y usar el frasco más allá de la fecha expone al paciente a un colirio que ya no está garantizado [2,5]. Ella decide qué decirle a su paciente. Andrés solo le dio los argumentos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'De la fórmula al frasco: lo que exige la norma',
      alt: 'Tabla con cinco momentos de la elaboración del colirio y lo que la norma colombiana exige en cada uno.',
      columnas: ['Momento', 'Qué exige la norma'],
      filas: [
        ['La fórmula', 'Preparar solo contra una fórmula que indique cada componente y su cantidad [4]'],
        ['El área', 'Área limpia con esclusas, aire filtrado y trabajo bajo flujo laminar de grado A [5]'],
        ['El control', 'Inspección de calidad de la preparación final, con registro, y revisión de la etiqueta [4]'],
        ['La etiqueta', 'Paciente, principio activo, dilución, dosis, vía, lote, quién preparó, fecha y hora, almacenamiento y firma [5]'],
        ['La entrega', 'Informar sobre almacenamiento, cuidados y advertencias [5]'],
      ],
      nota: 'Quien elabora magistrales debe tener el certificado de buenas prácticas de elaboración del INVIMA.',
      fuente: 'Resolución 444 de 2008; Resolución 1403 de 2007.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿El colirio sigue en condiciones de usarse?',
      alt: 'Árbol de decisión con tres preguntas: si pasó la fecha de la etiqueta, si estuvo fuera de la nevera y si se ve turbio o con partículas.',
      preguntas: [
        {
          pregunta: '¿Ya pasó la fecha límite de uso de la etiqueta?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No usarlo y pedir un frasco nuevo con una fórmula [2,5].', tono: 'alto' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Estuvo al calor, al sol o se congeló?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Consultar a la farmacia antes de seguir usándolo [1].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Se ve turbio, con partículas o cambió de color?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No usarlo y avisar a la farmacia. Los grumos pueden ser proteína dañada [1].', tono: 'alto' },
            { cuando: 'No', hacer: 'Seguir usándolo según la fórmula, con la técnica sin tocar [12].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'No inventes la fecha',
      texto: 'La fecha límite de uso la fija la central de mezclas y está en la etiqueta. Nunca prometas más días que los que allí aparecen [4,5].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué define a una preparación magistral según la norma colombiana?',
      opciones: [
        { texto: 'Que se hace para un paciente, según su fórmula médica.', correcta: true, retro: 'Correcto. Es la definición del Decreto 2200 de 2005 [3].' },
        { texto: 'Que se fabrica en lotes grandes en una planta.', correcta: false, retro: 'Eso describe a un medicamento industrial. Lo magistral se hace para un paciente [3].' },
        { texto: 'Que se puede vender sin fórmula médica.', correcta: false, retro: 'Al contrario: cada preparación empieza con una fórmula [3,4].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Qué costumbre del paciente puede dañar más la proteína del colirio?',
      opciones: [
        { texto: 'Guardarlo en la nevera.', correcta: false, retro: 'La nevera es el lugar recomendado. Lo que daña es el calor o la congelación [1,10].' },
        { texto: 'Agitarlo con fuerza antes de cada gota.', correcta: true, retro: 'Exacto. La agitación aumenta el contacto con el aire y desdobla la proteína [1].' },
        { texto: 'Cerrarlo bien después de usarlo.', correcta: false, retro: 'Cerrarlo es correcto y ayuda a evitar la contaminación [2].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Por qué un colirio sin conservante tiene una fecha límite de uso corta?',
      opciones: [
        { texto: 'Porque pierde el color y el olor con los días.', correcta: false, retro: 'Esos cambios no son la razón principal. La razón es la estabilidad y la contaminación [2,7].' },
        { texto: 'Porque la proteína se degrada y el frasco se contamina.', correcta: true, retro: 'Correcto. Son las dos razones que muestra la literatura [2,6,7].' },
        { texto: 'Porque así lo decide el laboratorio para vender más.', correcta: false, retro: 'No. La fija la farmacia para proteger al paciente [4,7].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa la calidad farmacéutica', texto: 'Las buenas prácticas, el control de calidad y la documentación aparecen también en este examen.', boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Practica la farmacovigilancia', texto: 'Un colirio contaminado o degradado también es un problema de seguridad. Repasa cómo se reporta.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés prepara su explicación para la oftalmóloga',
    enunciado: 'Andrés quiere responder las tres costumbres del paciente del gancho con argumentos, sin dar indicaciones médicas por su cuenta.',
    pasos: [
      { titulo: 'La guantera', accion: 'Explica que el calor desdobla las proteínas y que el colirio debe ir en nevera, sin congelar.', porque: 'La mayoría de las proteínas forman grumos con el calor [1].' },
      { titulo: 'La agitación', accion: 'Explica que agitar aumenta el contacto con el aire y daña la proteína.', porque: 'Es uno de los mecanismos de daño mejor descritos [1,9].' },
      { titulo: 'La fecha', accion: 'Explica que la fecha de la etiqueta protege de la degradación y de la contaminación.', porque: 'Los colirios sin conservante se contaminan con el uso [2,6].' },
      { titulo: 'El límite de su papel', accion: 'Deja que la oftalmóloga decida qué decirle al paciente y sugiere confirmar con la farmacia.', porque: 'Quien dispensa es quien informa sobre el uso adecuado [5].' },
    ],
    conclusion: 'La oftalmóloga recibe tres argumentos con respaldo y la decisión sigue siendo suya.',
  },
  practica: {
    titulo: 'La paciente que quiere guardar el colirio para después',
    objetivo: [4, 5],
    enunciado: 'Una paciente terminó su tratamiento y le sobró medio frasco. Le pregunta a su oftalmólogo si puede guardarlo en el congelador por si la lesión vuelve. El médico le pide a Andrés información para responderle [1,2].',
    preguntas: [
      '¿Qué le pasa a una proteína si se congela?',
      '¿Qué riesgo tiene usar un frasco sin conservante abierto hace semanas?',
      '¿Dónde está la fecha que debe respetar la paciente?',
    ],
    pistas: [
      'Recuerda los factores que dañan una proteína.',
      'Piensa en el estudio de las placas de cultivo.',
      'Piensa en lo que exige la norma para la etiqueta.',
    ],
    solucion: [
      'La congelación puede dañarla; el lugar correcto es la nevera [1].',
      'Que el frasco esté contaminado; en el estudio austriaco aparecieron microbios entre la tercera y la cuarta semana [2].',
      'En la etiqueta que pone la central de mezclas. Si la lesión vuelve, el médico debe formular un frasco nuevo [3,5].',
    ],
  },
  caso: {
    titulo: 'Preparar por adelantado',
    objetivo: [1, 4],
    contexto: 'Una clínica le pregunta a Andrés si la central de mezclas puede enviar diez frascos de colirio de interferón sin nombre de paciente, para tenerlos listos en la nevera [3,4].',
    pregunta: '¿Qué debería responder Andrés?',
    opciones: [
      { texto: 'Que cada frasco exige una fórmula y vence pronto.', correcta: true, retro: 'Correcto. Así lo exigen la definición de preparación magistral y las buenas prácticas [3,4].' },
      { texto: 'Que sí, porque en la nevera dura indefinidamente.', correcta: false, retro: 'No. La nevera ayuda, pero no elimina la degradación ni el límite de uso [7].' },
      { texto: 'Que sí, si los guardan en el congelador.', correcta: false, retro: 'La congelación daña las proteínas y tampoco cambia la regla de la fórmula [1,3].' },
    ],
  },
  errores: [
    { error: 'Decir que el colirio de interferón dura meses en la nevera.', correccion: 'La fecha límite de uso la fija la central de mezclas y está en la etiqueta [4,5].' },
    { error: 'Recomendar agitar el frasco antes de cada gota.', correccion: 'La agitación daña la proteína. Se aconseja no sacudir el frasco [1,9].' },
    { error: 'Pensar que el congelador lo conserva mejor que la nevera.', correccion: 'La congelación también daña las proteínas [1].' },
    { error: 'Afirmar que hay estudios que demuestran la estabilidad del colirio de interferón.', correccion: 'Una revisión señaló que no hay estudios publicados sobre su estabilidad [11].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué norma define la preparación magistral en Colombia?', respuesta: 'El Decreto 2200 de 2005.' },
    { objetivo: 1, pregunta: '¿Qué certificado necesita quien elabora magistrales?', respuesta: 'El de buenas prácticas de elaboración, que otorga el INVIMA.' },
    { objetivo: 2, pregunta: '¿Dónde se prepara un colirio estéril?', respuesta: 'En un área limpia, con aire filtrado, bajo una corriente de aire laminar.' },
    { objetivo: 2, pregunta: 'Nombra tres datos que debe traer la etiqueta.', respuesta: 'Por ejemplo, la identificación del paciente, la fecha y hora de preparación y las condiciones de almacenamiento.' },
    { objetivo: 3, pregunta: '¿Qué tres factores cotidianos dañan una proteína en solución?', respuesta: 'El calor, la congelación y la agitación.' },
    { objetivo: 4, pregunta: '¿Qué dos razones explican la fecha límite de uso corta?', respuesta: 'La degradación de la proteína y la contaminación del frasco abierto.' },
    { objetivo: 5, pregunta: '¿Qué técnica de aplicación evitó la contaminación en el estudio coreano?', respuesta: 'Aplicar la gota sin tocar el ojo ni los dedos con la punta.' },
  ],
  resumen: [
    'El colirio de interferón es una preparación magistral: se hace para un paciente, según su fórmula, en un área estéril certificada [3,4].',
    'La etiqueta debe identificar al paciente y traer la fecha, las condiciones de almacenamiento y la firma del químico farmacéutico [5].',
    'El calor, la congelación y la agitación dañan la proteína; el colirio va en nevera y sin sacudir [1,9].',
    'La fecha límite de uso es corta porque la proteína se degrada y el frasco sin conservante se contamina [2,6,7].',
  ],
  referencias: [AKBARIAN, KLANG, DEC2200, RES444, RES1403, CHANTRA, VICARIO, YEOH, SHIELDS, ALVAREZ, VILALTELLA, LEE],
  keywords: ['preparación magistral oftálmica', 'colirio magistral estéril', 'estabilidad del interferón en colirio', 'conservación del colirio de interferón', 'fecha límite de uso', 'colirio sin conservante', 'buenas prácticas de elaboración', 'central de mezclas', 'visitador médico'],
};
