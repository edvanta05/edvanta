/**
 * Clase 10. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Robson 2023 y las partes citadas de la Resolución 1160 y la Resolución 3619.
 * Solo resumen: De Cassai 2021 (y su figura), Stoimenova 2020 y Greenfield 2013.
 *
 * ISO 19011:2026, capítulo 7: es de pago y NO se leyó. Del índice público que muestra el
 * organismo esloveno de normalización salen solo los títulos de sus partes. De la vista
 * pública de ISO, en paráfrasis, las definiciones de competencia y de experto técnico. La
 * clase lo aclara y no atribuye a la norma ningún rasgo, nivel ni método que no se vea allí.
 *
 * Robson y De Cassai no estudiaron auditores: son peritos en huellas y personal de anestesia.
 * La interpretación de Robson (el experto filtra lo que no importa) se cuenta como suya.
 *
 * El laboratorio de Sabaneta, sus personas, los perfiles y el formato son inventados.
 */
import { ROBSON, DECASSAI, ISO19011, SIST, R1160, R3619, STOIMENOVA, GREENFIELD } from './fuentes.mjs';

export default {
  titulo: 'Competencias, selección y evaluación de auditores (capítulo 7 ISO 19011)',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Ya decidiste qué auditar y por dónde empezar. Ahora hay que escoger a quién enviar. Parece fácil: mandar a la persona que más sabe. Hoy vas a ver por qué esa respuesta se queda corta, y qué conviene buscar además del conocimiento.' },
  objetivo: 'El objetivo de esta clase es que puedas armar un equipo auditor que se complemente, comprobar que cada persona es competente para lo que va a revisar y ayudarla a mejorar con el tiempo.',
  gancho: {
    titulo: 'La cuña de cartón',
    texto: 'Anuar lleva veintidós años trabajando con productos estériles. En el laboratorio de Sabaneta donde audita hoy, todos lo respetan. Pasa dos horas inclinado sobre las gráficas del esterilizador y encuentra algo que nadie más habría visto: una curva que se demora once segundos de más. Lo acompaña Dorelly, que está haciendo su práctica de ingeniería y no ha abierto la boca en toda la mañana. Cuando recogen los papeles, ella pregunta bajito: «Profe, ¿esa puerta siempre está así?». Anuar levanta la vista. La puerta que separa la zona limpia del pasillo está abierta, detenida con una cuña de cartón. Había pasado por ahí tres veces.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre de bata blanca muestra un frasco a cinco personas con uniforme azul. Una de ellas toma notas.',
      pie: 'Quien enseña también aprende a mirar de nuevo, sobre todo si deja que le pregunten.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/radiografia-con-gorila.webp', ancho: 746, alto: 746,
      alt: 'Radiografía de tórax en blanco y negro. En la parte inferior derecha, junto al corazón, se distingue la cara de un gorila.',
      pie: 'Mira la radiografía completa, no solo los pulmones. Junto al corazón, abajo a la derecha, hay una cara de gorila. La pusieron los investigadores. De casi setecientas personas que respondieron, la vieron 34 [3].',
      credito: { fuente: 'De Cassai A, Negro S, Geraldini F, et al. PLoS One. 2021;16(9):e0257508, figura 1', url: 'https://doi.org/10.1371/journal.pone.0257508', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/quien-vio-el-gorila-peritos.webp', ancho: 597, alto: 650,
      alt: 'Barras con el número de personas que vieron un gorila escondido en una huella. Con el gorila pequeño: 4 novatos y 6 peritos. Con el gorila grande: 9 novatos y 2 peritos.',
      pie: 'En amarillo, los novatos; en morado, los peritos. Cada barra es sobre veinte personas. Con el gorila pequeño, a la altura de la primera huella, casi no hubo diferencia. Con el grande, los novatos ganaron por mucho [2].',
      credito: { fuente: 'Robson SG, Tangen JM. Cogn Res Princ Implic. 2023;8:33, figura 2', url: 'https://doi.org/10.1186/s41235-023-00486-x', licencia: 'CC BY 4.0', cambios: 'Recorte: solo la parte superior de la figura, sobre quién vio el gorila.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Le quita valor a Anuar no haber visto la puerta?',
      respuesta: 'No. Encontró algo que nadie más podía encontrar. La pregunta útil es otra: ¿quién mira lo demás mientras él mira las gráficas?',
    },
    {
      pregunta: '¿Qué has dejado de notar en tu lugar de trabajo de tanto pasar por ahí?',
      respuesta: 'Casi todos tenemos algo: un letrero viejo, un cajón que no cierra, un ruido. A eso se acostumbra también quien audita.',
    },
  ],
  objetivos: [
    'Explicar qué significa ser competente para auditar y por qué el conocimiento técnico no basta.',
    'Armar un equipo cuyos miembros cubran lo que a los demás les falta, y diferenciar el papel de auditor del de experto técnico.',
    'Escoger maneras de comprobar la competencia antes, durante y después de una auditoría.',
    'Proponer un plan sencillo para que una persona nueva llegue a auditar por su cuenta.',
  ],
  conceptos: [
    { icono: 'BadgeCheck', termino: 'Competencia', definicion: 'Poder aplicar lo que sabes y lo que sabes hacer para lograr el resultado que se espera [1]. Un diploma muestra una parte.' },
    { icono: 'Users', termino: 'Equipo auditor', definicion: 'Una o varias personas que hacen la auditoría. Entre todas deben cubrir lo que la visita necesita.' },
    { icono: 'FileSearch', termino: 'Experto técnico', definicion: 'Quien aporta un conocimiento especial al equipo. Explica y orienta, pero no actúa como auditor [1].' },
    { icono: 'Eye', termino: 'Ceguera por falta de atención', definicion: 'No ver algo evidente porque la atención está puesta en otra cosa. Le pasa a gente muy preparada [2].' },
  ],
  mapa: {
    centro: 'Quién audita',
    ramas: [
      { titulo: 'Qué necesita', icono: 'BadgeCheck', nodos: ['Saber del tema', 'Saber auditar', 'Saber tratar a la gente'] },
      { titulo: 'Cómo se arma el equipo', icono: 'Users', nodos: ['Quien lidera', 'Quien audita', 'Quien explica', 'Quien aprende'] },
      { titulo: 'Cómo se comprueba', icono: 'ClipboardCheck', nodos: ['Antes: registros y conversación', 'Durante: alguien acompaña', 'Después: qué dice su trabajo'] },
      { titulo: 'Cómo se crece', icono: 'RefreshCw', nodos: ['Observar', 'Auditar con compañía', 'Rotar de área'] },
    ],
  },
  secciones: [
    {
      titulo: 'Saber mucho cambia lo que ves',
      parrafos: [
        'Lo de Anuar tiene explicación, y hasta un nombre curioso. Unos investigadores reunieron a cuarenta peritos en huellas digitales y a cuarenta personas sin experiencia. Les pidieron comparar huellas. Sin avisar, dibujaron un gorila dentro de una de ellas [2].',
        'En el trabajo de comparar, los peritos fueron muy superiores. Acertaron en más de nueve de cada diez casos. Pero cuando el gorila era grande, lo vieron apenas dos de veinte. Entre los novatos lo vieron nueve de veinte [2].',
        'Los autores no lo cuentan como un defecto. Creen que es la otra cara de la experiencia: quien sabe va directo a lo que importa y descarta lo demás [2]. Por eso Anuar encontró los once segundos. Y por eso no vio la puerta.',
        'Repitieron la broma con personal de anestesia de diecisiete países y una radiografía. De cada veinte personas, una vio el gorila. Tener más años de trabajo no hizo diferencia [3]. Ninguno de los dos estudios se hizo con auditores, así que no traslades las cifras. Quédate con la idea. **Más experiencia no te cura de esto. Otra persona al lado, sí ayuda.**',
      ],
    },
    {
      titulo: 'Qué significa ser competente',
      parrafos: [
        'La guía ISO 19011 dedica un capítulo completo a este tema, el siete. Vamos a ser claros sobre lo que podemos contarte. El texto es de pago y no lo leímos. Lo que sí es público es su índice. Allí se ve que habla de comportamiento, de conocimientos y habilidades, de cómo se adquieren, de los criterios para evaluar y de cómo escoger el método [4]. Lo que sigue es explicación nuestra sobre ese mapa. Para aplicarla en tu empresa, consigue la norma.',
        'La definición pública es muy práctica. Competente es quien puede **aplicar** lo que sabe para lograr un resultado [1]. No dice quien tomó el curso. Dice quien puede hacerlo.',
        'En una auditoría farmacéutica eso son tres cosas a la vez. Una es **saber del tema**: entender qué pasa si una curva se demora. Otra es **saber auditar**: seguir un hilo, pedir la evidencia justa y escribirla bien. La tercera es **saber tratar a la gente**, para que te cuenten lo que de verdad ocurre. Anuar tenía las tres. Aun así, le faltó un par de ojos.',
        'La norma colombiana lo pide con otras palabras. El equipo de autoinspección debe estar formado por expertos en su campo que conozcan las buenas prácticas de manufactura. Pueden ser de adentro o de afuera, y los escogen las directivas [5]. En los laboratorios de control de calidad, quien audita debe ser personal calificado, entrenado e independiente de la actividad que revisa [6].',
        'Fíjate en lo que ninguna de las dos pide: un título con la palabra «auditor». Te toca a ti definir qué exige tu empresa, escribirlo y poder demostrarlo.',
      ],
    },
    {
      titulo: 'Un equipo es una suma de puntos ciegos distintos',
      parrafos: [
        'Buscar a una persona perfecta es perder el tiempo. Es mejor juntar personas a las que se les escapen cosas diferentes.',
        'Empieza por la visita y no por los nombres. ¿Qué hay que entender para contestar el objetivo? Haz una lista corta. Luego mira quién cubre cada punto. Si algo queda vacío, tienes tres salidas: sumar a alguien, traer a una persona experta o cambiar el alcance.',
        'La persona experta merece una aclaración. Aporta lo que el equipo no sabe, y **no actúa como auditora** [1]. Una ingeniera de sistemas puede explicarte qué muestra un registro de cambios. La decisión de si eso es un hallazgo la toma el equipo auditor. Si la contratas, la norma pide que esté calificada para lo que va a hacer, y que quede evidencia [5].',
        '¿Qué pasa cuando nadie nota el vacío? En Bulgaria revisaron dos años de inspecciones a fabricantes. Vieron que sus inspectores casi nunca señalaban problemas en sistemas computarizados, validación, personal o proveedores, a diferencia de otras autoridades europeas [7]. Quizá allí todo estaba mejor. Quizá era lo que menos se miraba. El resumen no permite saberlo. La pregunta sirve para tu equipo: ¿de qué tema nunca escribimos nada?',
        'Y deja siempre un puesto para quien está aprendiendo. No va de adorno. Dale una tarea que nadie más tenga: caminar despacio y anotar todo lo que le parezca raro. En las áreas productivas alguien sin capacitación debe entrar solo si es necesario, con información previa, ropa adecuada y acompañamiento [5]. Dorelly había recibido su inducción esa misma semana.',
      ],
    },
    {
      titulo: 'Comprobar, en tres momentos',
      parrafos: [
        'Un certificado de asistencia prueba que alguien estuvo sentado. Para saber si puede auditar hay que mirarlo trabajar.',
        '**Antes**, revisa su formación y su experiencia, y conversa. Una pregunta reveladora es esta: «Cuéntame de una vez que cambiaste de opinión durante una auditoría». Quien nunca ha cambiado de opinión preocupa un poco.',
        '**Durante**, que alguien con más recorrido lo acompañe y observe. ¿Deja hablar? ¿Pide el registro o se conforma con la respuesta? ¿Anota lo que vio o lo que supuso?',
        '**Después**, lee sus informes. Pregunta también a las áreas, con cuidado. Una mala nota puede venir de alguien molesto con un hallazgo justo. Busca lo que se repite.',
        'Hay un ejercicio que vale por muchos. Dale la misma evidencia a dos personas por separado y compara lo que escriben. En Australia hicieron algo parecido con dos equipos que evaluaron el mismo hospital a la vez. Coincidieron mucho. Pero los evaluadores habían terminado comentando la evidencia entre ellos, contra lo acordado [8]. Aprendemos dos cosas. Que se puede lograr un criterio común. Y que, para medirlo de verdad, primero se escribe y después se conversa.',
        'Si algo falla, el paso siguiente es entrenar. La Resolución 1160 pide capacitación inicial y continua, con registros, y que su efectividad en la práctica se revise cada cierto tiempo [5]. Vale para quien opera una máquina y vale para quien la audita.',
      ],
    },
    {
      titulo: 'Cómo se llega a auditar por cuenta propia',
      parrafos: [
        'Nadie nace sabiendo. Una ruta razonable, y es propuesta nuestra, tiene tres escalones. Primero **observas** dos o tres auditorías con una tarea pequeña. Después **auditas acompañado**: tú preguntas y escribes, y alguien te devuelve comentarios el mismo día. Al final **auditas** un proceso sencillo por tu cuenta y otra persona revisa tu informe.',
        'Guarda registro de cada escalón: la norma pide que la capacitación quede registrada [5]. Subir de escalón no depende de los meses. Depende de lo que ya haces bien. Y también se baja: si pasas dos años sin auditar, vuelve a ir acompañado la primera vez.',
        'Quienes llevan mucho tiempo necesitan otra medicina. Cambiarlos de área de vez en cuando. Ponerlos a auditar con alguien que venga de otro oficio. Invitarlos a que alguien los audite a ellos.',
        'Anuar escribió dos hallazgos ese día. El de la curva lo firmó él. El de la puerta decía que lo había detectado Dorelly, con nombre y apellido. La puerta llevaba abierta desde que cambiaron la cerradura, hacía un mes, porque la tarjeta nueva no la abría. Todos se habían acostumbrado. Los que trabajaban allí y el que la había cruzado tres veces.',
        'Desde entonces Anuar tiene una regla. Los primeros cinco minutos en un área no toca un papel. Se para en la entrada, con las manos en los bolsillos, y le pregunta a quien venga aprendiendo: «¿Qué ves?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'En su oficio, los peritos ganan de lejos',
      alt: 'Porcentaje de aciertos al comparar huellas: peritos 93 y novatos 69.',
      eje: 'Aciertos al comparar huellas, por ciento',
      barras: [
        { etiqueta: 'Peritos', valor: 93, rotulo: '93 %', tono: 'bien' },
        { etiqueta: 'Novatos', valor: 69, rotulo: '69 %', tono: 'normal' },
      ],
      nota: 'Los mismos peritos que vieron menos el gorila grande. La experiencia mejora la tarea y estrecha la mirada.',
      fuente: 'Robson y Tangen, 2023 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Tres cosas que se necesitan a la vez',
      alt: 'Para cada tipo de competencia se da una señal de que está presente, lo que pasa si falta y una manera de comprobarla.',
      columnas: ['Qué se necesita', 'Se nota cuando…', 'Si falta…', 'Cómo comprobarlo'],
      filas: [
        ['Saber del tema', 'Explica qué riesgo trae una desviación', 'Escribe detalles y deja pasar lo grave', 'Un caso real para que lo analice'],
        ['Saber auditar', 'Sigue un hilo de la respuesta al registro', 'Vuelve con opiniones y sin pruebas', 'Leer tres informes suyos'],
        ['Saber tratar a la gente', 'Le cuentan problemas que nadie preguntó', 'Recibe respuestas de una palabra', 'Acompañarlo en una entrevista'],
      ],
      nota: 'Clasificación y ejemplos nuestros. No son el texto del capítulo 7 de ISO 19011.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Quién cubre qué en la visita de Sabaneta',
      alt: 'Matriz de ejemplo con tres personas y cuatro necesidades de la visita. Una necesidad, los registros electrónicos, queda sin cubrir.',
      columnas: ['Lo que pide la visita', 'Anuar', 'Yobany, de almacén', 'Dorelly, en práctica'],
      filas: [
        ['Entender la esterilización', 'Sí', 'No', 'Aprende'],
        ['Seguir materiales y rótulos', 'Un poco', 'Sí', 'Aprende'],
        ['Mirar el área con ojos nuevos', 'Le cuesta', 'Un poco', 'Sí'],
        ['Leer registros electrónicos', 'No', 'No', 'No'],
      ],
      nota: 'Ejemplo nuestro. La última fila es la más útil: dice que falta una persona experta, o que ese punto sale del alcance.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Puede ir a esta auditoría?',
      alt: 'Flujo de tres preguntas sobre una persona: si es independiente del área, si conoce el tema y las buenas prácticas, y si alguien la ha visto auditar.',
      preguntas: [
        { pregunta: '¿Trabaja en el área o decidió algo de lo que se va a revisar?', respuestas: [
          { cuando: 'Sí', hacer: 'Que audite otra área. En esta puede responder preguntas.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Conoce el tema y las buenas prácticas que aplican?', respuestas: [
          { cuando: 'El tema sí, las buenas prácticas no', hacer: 'Puede ir como persona experta, junto a quien audita.', tono: 'alerta' },
          { cuando: 'Ninguno de los dos', hacer: 'Puede ir a observar y a aprender, con acompañamiento.', tono: 'alerta' },
          { cuando: 'Los dos', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Alguien competente lo ha visto auditar?', respuestas: [
          { cuando: 'No', hacer: 'Que audite acompañado y reciba comentarios el mismo día.', tono: 'alerta' },
          { cuando: 'Sí, y hay registro', hacer: 'Puede auditar. Guarda la evidencia de su competencia.', tono: 'bien' },
        ] },
      ],
      nota: 'Recorrido de ejemplo. Los criterios de tu empresa van escritos en su procedimiento.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Dale crédito a quien lo vio',
      texto: 'Si la persona nueva encuentra algo, que su nombre quede en el informe. La próxima vez no preguntará bajito.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Después de leer sobre los gorilas, ¿qué cambio le harías a tu equipo auditor?',
      opciones: [
        { texto: 'Enviar solo personas nuevas, porque ellas notan más cosas.', correcta: false, retro: 'Verían la puerta y se perderían los once segundos. En la tarea de fondo, los peritos acertaron mucho más.' },
        { texto: 'Pedirle a los más expertos que se concentren mucho más.', correcta: false, retro: 'Concentrarse es justamente lo que estrecha la mirada. El problema no se arregla con más esfuerzo.' },
        { texto: 'Juntar a alguien experto con alguien que mire de otro modo.', correcta: true, retro: 'Cada uno ve lo que al otro se le escapa. Funciona mejor si la persona nueva tiene permiso para preguntar.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una experta en refrigeración acompaña la visita a un cuarto frío y dice: «Esto es una no conformidad mayor». ¿Qué hace quien lidera?',
      opciones: [
        { texto: 'Escuchar por qué lo dice y decidir el hallazgo con el equipo auditor.', correcta: true, retro: 'Su explicación técnica vale mucho. Compararla con el criterio y decidir el hallazgo es trabajo de quienes auditan.' },
        { texto: 'Escribirlo tal como lo dijo, porque es quien más sabe de frío.', correcta: false, retro: 'Sabe de frío. Clasificar un hallazgo pide mirar el criterio, la evidencia y el riesgo del producto.' },
        { texto: 'Pedirle que no opine delante de las personas auditadas.', correcta: false, retro: 'Se puede acordar cuándo hablar, pero callarla desperdicia lo que vino a aportar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué evidencia dice más sobre si alguien puede auditar?',
      opciones: [
        { texto: 'El certificado de un curso de ochenta horas aprobado el mes pasado.', correcta: false, retro: 'Ayuda, y conviene tenerlo. Muestra lo que estudió, no lo que puede hacer frente a un operario nervioso.' },
        { texto: 'Una auditoría suya observada por alguien con experiencia, con comentarios.', correcta: true, retro: 'Allí se ve la competencia en acción: cómo pregunta, qué pide y qué escribe.' },
        { texto: 'Diez años de trabajo en producción, sin una sola falta en su hoja de vida.', correcta: false, retro: 'Es un gran punto de partida para saber del tema. Auditar es otro oficio, y se aprende.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Qué te falta para auditar?', texto: 'Este artículo reúne las competencias que se buscan en quien trabaja como auditor. Marca una que tengas y una que quieras trabajar este mes.', boton: 'Ver las competencias', ruta: '/articulos/competencias-para-trabajar-como-auditor' },
    { titulo: 'Compara criterios con alguien', texto: 'Resuelvan el examen de calidad farmacéutica por separado, tú y un colega. Donde respondan distinto, ahí hay una buena conversación.', boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El equipo para una visita difícil',
    enunciado: 'El laboratorio de Sabaneta va a auditar su propio laboratorio de control de calidad. El objetivo es saber si los resultados electrónicos se pueden modificar sin dejar rastro. Hay cuatro personas disponibles: el jefe de ese laboratorio, una auditora de producción, Yobany, que audita bodegas, y una ingeniera de sistemas que nunca ha auditado.',
    pasos: [
      { titulo: 'Leer el objetivo', accion: 'Subraya lo que hay que entender: análisis de laboratorio, registros electrónicos y manera de auditar.', porque: 'El equipo se arma para contestar una pregunta. Los cargos vienen después.' },
      { titulo: 'Descartar a quien no puede', accion: 'El jefe del laboratorio queda por fuera del equipo. Responderá preguntas como cualquier otra persona del área.', porque: 'En un laboratorio de control, quien audita debe ser independiente de esa actividad [6].' },
      { titulo: 'Escoger a quien lidera', accion: 'Lidera la auditora de producción. Sabe auditar, conoce las buenas prácticas y no trabaja en el laboratorio.', porque: 'Para liderar pesa mucho saber conducir la conversación y decidir con evidencia.' },
      { titulo: 'Cubrir el vacío', accion: 'La ingeniera va como experta técnica. Explica qué muestra el sistema y qué permisos tiene cada usuario. No decide hallazgos.', porque: 'Aporta lo que a nadie más le sobra, sin cargarle un papel para el que no está preparada.' },
      { titulo: 'Guardar la evidencia', accion: 'Se archivan la formación de las dos, la razón de haberlas escogido y una observación de la visita.', porque: 'La guía de inspección pregunta si quienes auditan están capacitados en buenas prácticas [5]. Hay que poder mostrarlo.' },
    ],
    conclusion: 'Van dos personas y no cuatro. Yobany es buen auditor, pero en esta visita no cubría nada que faltara. Dejarlo para la bodega también fue una buena decisión.',
  },
  practica: {
    titulo: 'Tres perfiles para una auditoría de quejas', objetivo: [2, 4],
    enunciado: 'Vas a auditar cómo se atienden las quejas de los pacientes. Una persona recibe las quejas todos los días y conoce cada caso. Otra audita desde hace seis años, siempre en producción, y sus informes son claros. La tercera es auxiliar en despacho, tiene mucha curiosidad y quiere aprender a auditar.',
    preguntas: [
      '¿Qué papel le darías a cada una en esta auditoría?',
      '¿Qué le falta al equipo y cómo lo resolverías?',
      'Escribe los tres pasos siguientes para que la tercera persona llegue a auditar sola.',
    ],
    pistas: [
      'Una de las tres conoce demasiado bien lo que se va a revisar.',
      'Quien siempre audita producción, ¿qué podría no preguntar sobre los pacientes?',
      'Piensa en los tres escalones: mirar, hacer con compañía y hacer sola.',
    ],
    solucion: [
      '**Quien recibe las quejas** no audita, porque revisaría su propio trabajo. Es la mejor persona para entrevistar.',
      '**Quien lleva seis años auditando** lidera. Conviene que antes estudie el procedimiento de quejas, porque es un tema nuevo.',
      '**La auxiliar de despacho** va a observar con una tarea propia: seguir una queja desde la llamada hasta la respuesta.',
      '**Falta** alguien que sepa valorar si una queja esconde un daño al paciente. Puede ser una persona de farmacovigilancia como experta técnica.',
      '**Los tres pasos:** observar esta visita y contar qué vio, auditar un proceso pequeño con acompañamiento y recibir comentarios ese día, y luego auditar uno sencillo sola con revisión del informe.',
    ],
  },
  caso: {
    titulo: 'La auditora a la que nadie le cuenta nada', objetivo: [1, 3],
    contexto: 'En el mismo laboratorio hay una auditora brillante. Sus hallazgos técnicos son impecables. Pero dos áreas dicen que interrumpe, que corrige a la gente en público y que después de sus visitas nadie quiere hablar. En su última auditoría, un operario le ocultó un derrame. Ella dice: «Vengo a encontrar fallas, no a hacer amigos».',
    pregunta: '¿Qué debería hacer quien maneja el programa?',
    opciones: [
      { texto: 'Dejar todo igual, porque sus hallazgos son correctos y eso es lo que importa.', correcta: false, retro: 'Le ocultaron un derrame. Sus hallazgos son correctos, pero ya no son completos.' },
      { texto: 'Retirarla de inmediato del programa y mandar a alguien que las áreas prefieran.', correcta: false, retro: 'Se perdería lo mucho que sabe, y las áreas aprenderían a escoger a quien las audita. Primero hay que comprobar y ayudar.' },
      { texto: 'Acompañarla en una visita, mostrarle qué se le escapa y acordar qué va a practicar.', correcta: true, retro: 'Se comprueba en vez de suponer. Y el derrame es un buen argumento: su manera de tratar a la gente le está costando evidencia.' },
      { texto: 'Pedirle que escriba menos hallazgos hasta que las áreas se tranquilicen.', correcta: false, retro: 'El problema nunca fue escribir hallazgos. Callarlos dañaría la auditoría y no arreglaría el trato.' },
    ],
  },
  errores: [
    { error: 'Mandar siempre a la persona que más sabe, y mandarla sola.', correccion: 'La experiencia encuentra lo fino y puede saltarse lo evidente. Acompáñala de alguien que mire distinto.' },
    { error: 'Tratar el certificado de un curso como prueba de competencia.', correccion: 'Competente es quien puede aplicarlo [1]. Obsérvalo en una auditoría y deja registro.' },
    { error: 'Dejar que la persona experta decida los hallazgos.', correccion: 'Aporta conocimiento y no actúa como auditora [1]. La decisión es del equipo.' },
    { error: 'Llevar a alguien en práctica y pedirle que solo escuche.', correccion: 'Dale una tarea propia. Sus preguntas pueden ser lo mejor de la visita.' },
    { error: 'Evaluar a quienes auditan una vez y para siempre.', correccion: 'La capacitación es continua y su efectividad se revisa [5]. Quien lleva tiempo sin auditar vuelve acompañado.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres cosas que necesita quien audita, según esta clase?', respuesta: 'Saber del tema, saber auditar y saber tratar a la gente.' },
    { objetivo: 1, pregunta: '¿Por qué los peritos vieron menos el gorila grande si acertaban más con las huellas?', respuesta: 'Los autores creen que la experiencia los lleva directo a lo importante y les hace descartar lo demás.' },
    { objetivo: 2, pregunta: '¿Qué diferencia hay entre auditor y experto técnico?', respuesta: 'El experto técnico aporta un conocimiento especial al equipo. No actúa como auditor ni decide los hallazgos.' },
    { objetivo: 3, pregunta: 'Quieres saber si dos auditoras tienen el mismo criterio. ¿Qué haces?', respuesta: 'Les das la misma evidencia por separado, cada una escribe su hallazgo y después comparan. Si conversan antes, no sabrás si coincidían.' },
    { objetivo: 4, pregunta: '¿Qué determina que alguien pase a auditar por su cuenta?', respuesta: 'Lo que ya demuestra que hace bien, observado y registrado. No el número de meses.' },
  ],
  resumen: [
    'Ser competente es **poder aplicar** lo que se sabe, no solo haberlo estudiado [1].',
    'La experiencia afina la mirada y también **la estrecha**. Por eso se audita en equipo [2].',
    'El equipo se arma **desde el objetivo**: qué hay que entender y quién lo cubre.',
    'La persona experta **explica**. Quien audita **decide**.',
    'La competencia se comprueba **viendo trabajar**, y se vuelve a comprobar con el tiempo.',
  ],
  referencias: [
    ISO19011('Términos de la vista previa pública: competencia y experto técnico. La norma completa es de pago'),
    ROBSON,
    DECASSAI,
    SIST('Títulos del capítulo 7, competencia y evaluación de auditores'),
    R1160('Anexo 1, numerales 8.3, 9.14 (h), 10.1, 10.2, 10.5 y 10.6; guía de inspección, capítulo 8, pregunta 8.5'),
    R3619('Anexo técnico 1, numeral 2.4'),
    STOIMENOVA,
    GREENFIELD,
  ],
  keywords: [
    'competencias del auditor', 'capítulo 7 ISO 19011', 'evaluación de auditores', 'selección del equipo auditor',
    'experto técnico en auditoría', 'auditor interno farmacéutico', 'formación de auditores', 'perfil del auditor de calidad',
  ],
};
