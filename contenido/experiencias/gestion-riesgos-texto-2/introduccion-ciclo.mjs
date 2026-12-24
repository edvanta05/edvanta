/**
 * Clase 7. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), Hruska 2022 y Hecker 2021. Leído en lo que se cita: OMS TRS 981,
 * Anexo 2, y Resolución 1160, Anexo 1. Solo resumen: Wani 2014.
 *
 * Los rangos de Hruska (de 3 a 97 %) vienen de varios estudios con métodos distintos.
 * Wani: 102 de 250 frascos (40,8 %) con aguja roma y 9 de 215 (4,2 %) con aguja afilada.
 *
 * El laboratorio de Puerto Tejada, Nohora, el hospital, las fechas y el ensayo de los 800
 * pinchazos son inventados. Cuentas del ensayo, sobre 200 frascos por grupo: 4 = 2 %,
 * 6 = 3 %, 24 = 12 % y 70 = 35 %.
 */
import { Q9, TRS981, HRUSKA, HECKER, WANI, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: el ciclo de la QRM',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Aquí empieza la segunda unidad, la del proceso. Ya conoces las palabras y las guías. Ahora vas a ver cómo se mueven juntas, desde que alguien nota algo raro hasta que se comprueba que la solución sirvió. Hoy damos la vuelta completa, rápido y con un solo caso. En las cinco clases que siguen nos detenemos en cada parada.' },
  objetivo: 'El objetivo de esta clase es que reconozcas las etapas de la gestión de riesgos de calidad, sepas qué debe quedar listo al salir de cada una y entiendas por qué devolverse también es avanzar.',
  gancho: {
    titulo: 'La foto que llegó por el celular',
    texto: 'Es viernes, casi las seis de la tarde. Nohora coordina la calidad de un laboratorio de inyectables en Puerto Tejada y ya tiene el bolso en la mano. Le entra una foto de un hospital cliente: una jeringa con un líquido transparente y, flotando cerca de la punta, un punto negro. «Es el tercero en dos semanas», dice el mensaje. El jefe de producción mira la pantalla y contesta sin dudar: «Eso lo hace la aguja. Pasa en todas partes». Tiene parte de razón, y por eso mismo es peligroso dejarlo así.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco personas de distintas áreas miran juntas la pantalla de una tableta.',
      pie: 'Un riesgo se entiende mejor cuando lo miran varias personas que saben cosas distintas.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/fragmento-de-tapon-en-la-jeringa.webp', ancho: 750, alto: 601,
      alt: 'Una jeringa con un líquido blanco y un punto negro adentro, señalado con una flecha. Al lado, el tapón de un frasco con un agujero.',
      pie: 'Esta foto es de un caso real, en Estados Unidos. A la izquierda, el pedacito de caucho dentro de la jeringa. A la derecha, el hueco que dejó en el tapón. El líquido blanco es propofol, un anestésico, y el punto oscuro resalta por eso. Lo vieron a tiempo y botaron la jeringa: aquí nadie salió lastimado [2].',
      credito: { fuente: 'Hruska JL, Saasouh W, Alhamda MS. Cureus. 2022;14(9):e29750, figura 1', url: 'https://doi.org/10.7759/cureus.29750', licencia: 'CC BY 3.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/particulas-de-caucho-al-microscopio.webp', ancho: 740, alto: 496,
      alt: 'Seis fotos de microscopio con partículas de caucho de formas irregulares, cada una con una escala de cincuenta micras.',
      pie: 'Seis partículas de caucho que salieron de frascos con agua salada, vistas al microscopio. La rayita de cada foto mide cincuenta micras, más o menos el grosor de un cabello fino. En ochocientos frascos, nadie vio ni una sola a simple vista [3]. El estudio midió cuántas aparecen, no qué le hacen al paciente.',
      credito: { fuente: 'Hecker A, Di Maro A, Liechti EF, et al. Osteoarthr Cartil Open. 2021;3(2):100164, figura 1', url: 'https://doi.org/10.1016/j.ocarto.2021.100164', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '«Eso lo hace la aguja». ¿Qué pregunta queda sin responder con esa frase?',
      respuesta: 'Por qué ahora. Si las agujas siempre han hecho lo mismo, algo tuvo que cambiar para que haya tres avisos en dos semanas.',
    },
    {
      pregunta: 'Piensa en el último problema que se resolvió en tu trabajo. ¿Alguien volvió a mirar, meses después, si la solución funcionó?',
      respuesta: 'Si la respuesta es no, ya sabes cuál es la etapa que más se pierde. Se llama revisión, y hoy verás dónde encaja.',
    },
  ],
  objetivos: [
    'Nombrar las etapas de la gestión de riesgos y lo que cada una debe dejar listo.',
    'Reconocer en qué etapa está una situación real y qué falta para pasar a la siguiente.',
    'Decidir cuándo conviene avanzar, devolverse a buscar datos o cerrar el proceso.',
    'Explicar por qué la comunicación acompaña todo el ciclo y no se deja para el final.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'Ciclo de gestión de riesgos', definicion: 'El orden de trabajo que propone ICH Q9: iniciar, evaluar, controlar y revisar, con la comunicación andando al lado [1]. En los documentos aparece como QRM, por sus siglas en inglés.' },
    { icono: 'Search', termino: 'Evaluación del riesgo', definicion: 'Identificar qué puede salir mal, analizar qué tan probable y qué tan grave es, y compararlo con lo que se considera aceptable [1].' },
    { icono: 'ShieldCheck', termino: 'Control del riesgo', definicion: 'Lo que se decide hacer: bajar el riesgo, aceptarlo o las dos cosas, porque casi siempre queda un resto [1].' },
    { icono: 'Split', termino: 'Punto de decisión', definicion: 'El momento en que el equipo escoge entre seguir, volver al paso anterior por más información, ajustar el método o terminar [1].' },
    { icono: 'Syringe', termino: 'Fragmentación del tapón', definicion: 'Pasa cuando la aguja corta un pedacito del caucho al atravesarlo. En inglés se llama coring, como sacarle el corazón a una manzana [2].' },
  ],
  mapa: {
    centro: 'Una vuelta al ciclo',
    ramas: [
      { titulo: 'Iniciar', icono: 'Flag', nodos: ['La pregunta', 'El equipo', 'El plazo'] },
      { titulo: 'Evaluar', icono: 'Search', nodos: ['Qué puede salir mal', 'Qué tan probable y grave', 'Comparar con el criterio'] },
      { titulo: 'Controlar', icono: 'ShieldCheck', nodos: ['Reducir', 'Aceptar lo que queda'] },
      { titulo: 'Comunicar', icono: 'Users', nodos: ['Desde el primer día', 'Con quien decide', 'Con quien usa el producto'] },
      { titulo: 'Revisar', icono: 'RefreshCw', nodos: ['¿Funcionó?', '¿Qué cambió?', 'Volver a empezar si hace falta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un pedacito de caucho',
      parrafos: [
        'Empecemos por el punto negro. Los frascos inyectables tienen un tapón de caucho. Cuando la aguja lo atraviesa, a veces corta un trocito, y ese trocito puede irse con el medicamento a la jeringa.',
        'Ocurrió en un hospital de Estados Unidos. Un hombre de 65 años necesitaba una endoscopia de urgencia. Al sacar el anestésico del frasco, alguien vio una mota negra y desechó la jeringa [2]. Tuvo suerte de que el líquido fuera blanco y el pedazo, grande.',
        'Otras veces no se ve. En Suiza pincharon ochocientos frascos y no encontraron nada a simple vista. Con el microscopio sí: con agujas comunes aparecieron partículas en diez a treinta y tres de cada cien frascos, según la aguja [3].',
        '¿Hace daño? Se teme por la persona que lo recibe, y con razón, pero estos estudios no miden cuántas se enferman. Apunta esa frase, porque así se ve un riesgo cuando uno empieza: **algo que puede salir mal, una frecuencia incierta y una consecuencia que todavía hay que averiguar**.',
        'Entonces el jefe de producción acertó en una cosa. La aguja corta el caucho. Lo que no explicó es por qué antes nadie llamaba. Para eso hace falta un orden.',
      ],
    },
    {
      titulo: 'Cuatro paradas y una conversación',
      parrafos: [
        'La guía ICH Q9 propone un recorrido, y es más sencillo de lo que parece en los diagramas [1]. Imagina una ruta de bus con cuatro paradas.',
        'La primera es **iniciar**. Se escribe la pregunta, se reúne lo que ya se sabe, se escoge quién dirige y se pone un plazo. La segunda es **evaluar**: qué puede salir mal, qué tan probable es, qué tan grave sería, y cómo se compara eso con lo que la empresa considera aceptable.',
        'La tercera es **controlar**. Se decide qué hacer para bajar el riesgo y quién acepta lo que quede. La cuarta es **revisar**: pasado un tiempo, alguien vuelve y pregunta si funcionó y si algo cambió.',
        '¿Y la comunicación? No es una parada. Es la conversación que va dentro del bus todo el camino. La guía dice que la información se puede compartir en cualquier etapa [1]. Si guardas la noticia para el final, le quitas a la gente la oportunidad de darte el dato que te faltaba.',
        'La Organización Mundial de la Salud describe un recorrido muy parecido y agrega un matiz: es un proceso que se repite durante toda la vida del producto [4]. Ninguna de las dos guías es ley en Colombia. Son **recomendaciones** que la industria usa como lenguaje común. ICH Q9 reconoce incluso que se pueden usar otros modelos [1]. Lo que no se negocia es que las preguntas queden contestadas.',
      ],
    },
    {
      titulo: 'La vuelta de Nohora, primera parte',
      parrafos: [
        'Nohora dejó el bolso. No abrió un formato de diez páginas. Escribió una pregunta en una hoja: «¿Por qué nuestros frascos están soltando caucho desde este mes, y qué puede pasarle a quien reciba la inyección?». Llamó a tres personas y puso una fecha: el jueves siguiente. Eso es **iniciar**.',
        'El sábado apareció una pista en los registros. En marzo habían cambiado el tapón. El proveedor de siempre dejó de fabricarlo y compraron otro, del mismo tamaño y del mismo color. La mesa se calló un momento. Ya tenían al culpable, o eso creyeron.',
        'Pasaron a **evaluar**. Tomaron el tapón viejo y el nuevo, los pincharon doscientas veces cada uno con agujas afiladas y contaron pedacitos. Con el viejo salieron en dos de cada cien. Con el nuevo, en tres. Casi igual.',
        'Aquí mucha gente cierra la carpeta. «El tapón está bien, es la aguja». Fíjate en lo que acababa de pasar: el resultado no explicaba los tres avisos. La evaluación decía «bajo» y el hospital seguía mandando fotos. Cuando el papel y la realidad no coinciden, el que está incompleto es el papel.',
        'ICH Q9 lo tiene previsto. En cualquier momento puede haber un **punto de decisión**, y una de las salidas válidas es volver al paso anterior a buscar más información [1]. Nohora se devolvió.',
      ],
    },
    {
      titulo: 'Devolverse también es avanzar',
      parrafos: [
        'Esta vez no miró la planta. Llamó al hospital y habló con Elkin, el auxiliar de enfermería que había tomado la foto. Le preguntó qué aguja usaba. «Las nuevas, las que no tienen filo», contestó. «Nos las pusieron en mayo para que no nos chuzáramos».',
        'Esas agujas romas protegen al personal, y es una buena idea. Pero entran al caucho empujando, sin un corte limpio. Un estudio comparó las dos sobre frascos de verdad. Con aguja roma se cortó el tapón en 102 de 250 frascos. Con aguja afilada, en 9 de 215 [5]. Son unos cuarenta de cada cien, frente a cuatro.',
        'Nohora repitió su ensayo con agujas romas. El tapón viejo soltó caucho en doce de cada cien frascos. El nuevo, en treinta y cinco. **Ninguno de los dos cambios explicaba el problema por separado. Juntos, sí.** Uno había ocurrido en la planta y el otro en el hospital, y nadie los había puesto en la misma mesa.',
        'Este es el corazón del ciclo. Si Nohora hubiera tratado las etapas como una lista de chequeo, habría entregado a tiempo una evaluación equivocada. Volver atrás le costó dos días.',
        'También hay que saber parar. Un punto de decisión puede servir para cerrar, si lo que se encontró muestra que no hay nada más que hacer [1]. Cerrar bien significa dejar escrito qué se supo y por qué se detuvo. Desaparecer del tema no es cerrarlo.',
      ],
    },
    {
      titulo: 'Decidir, contar y volver a mirar',
      parrafos: [
        'Con la causa clara, el **control** salió casi solo. Pidieron un tapón más resistente al corte. Mientras llegaba, avisaron a los hospitales: aguja afilada o aguja con filtro para sacar el medicamento, y mirar la jeringa antes de aplicar. En el estudio suizo, las agujas con filtro no dejaron pasar ninguna partícula [3].',
        'Quedaba un resto. Ni el mejor tapón baja a cero. La directora técnica leyó los números, preguntó por lo que no se sabía y firmó que aceptaba ese resto, con una condición: volver a mirar en noventa días. Eso es aceptar un riesgo. Se parece muy poco a olvidarlo.',
        'Hasta aquí, el orden viene de una recomendación. Pero debajo hay **obligaciones**. La Resolución 1160 de 2016 exige a quien fabrica en Colombia que las desviaciones se reporten, se investiguen y queden registradas, y que exista un sistema para aprobar los cambios [6]. El cambio de tapón tenía su formato firmado. Nadie había escrito en él la pregunta que importaba: ¿con qué agujas lo van a pinchar?',
        'A los noventa días Nohora abrió la hoja otra vez. Cero avisos. Y un dato que no esperaba: otro hospital estaba por pasarse a las agujas romas. Llamó antes de que lo hicieran. El ciclo dio otra vuelta, ahora sin foto y sin viernes por la tarde.',
        'Ya tienes el mapa. En la clase que viene nos bajamos en la primera parada, la que más se salta: escribir bien la pregunta. Después vendrán la evaluación, el control, la comunicación con la revisión y, al final, qué hacer cuando dos personas sensatas ven riesgos distintos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Qué debe quedar listo al salir de cada etapa',
      alt: 'Cada etapa contesta una pregunta y deja algo escrito: iniciar deja la pregunta y el equipo; evaluar, el riesgo descrito; controlar, la decisión; revisar, la fecha y el resultado.',
      columnas: ['Etapa', 'Qué pregunta contesta', 'Qué deja escrito'],
      filas: [
        ['Iniciar', '¿Qué queremos saber y para decidir qué?', 'La pregunta, el equipo, quien dirige y el plazo'],
        ['Evaluar', '¿Qué puede salir mal, qué tan probable y qué tan grave es?', 'Los riesgos, los datos que los apoyan y lo que no se sabe'],
        ['Controlar', '¿Qué hacemos y qué aceptamos?', 'Las acciones, los responsables y la firma de quien acepta'],
        ['Revisar', '¿Funcionó? ¿Cambió algo?', 'El resultado y la decisión de seguir igual o empezar otra vuelta'],
        ['Comunicar, en todas', '¿Quién tiene que saberlo y quién puede ayudarnos?', 'A quién se le contó y qué respondió'],
      ],
      nota: 'La última columna es una forma práctica de comprobarlo. La guía describe las etapas, no estos renglones.',
      fuente: 'elaboración propia a partir de ICH Q9 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'El problema estaba en la combinación',
      alt: 'Ensayo de ejemplo: con aguja afilada, el tapón viejo soltó caucho en 2 de cada 100 frascos y el nuevo en 3. Con aguja roma, el viejo en 12 y el nuevo en 35.',
      eje: 'Frascos con fragmentos, de cada cien',
      barras: [
        { etiqueta: 'Tapón viejo, aguja afilada', valor: 2, rotulo: '2', tono: 'bien' },
        { etiqueta: 'Tapón nuevo, aguja afilada', valor: 3, rotulo: '3', tono: 'bien' },
        { etiqueta: 'Tapón viejo, aguja roma', valor: 12, rotulo: '12', tono: 'alerta' },
        { etiqueta: 'Tapón nuevo, aguja roma', valor: 35, rotulo: '35', tono: 'alto' },
      ],
      nota: 'Números inventados para esta clase, sobre 200 frascos por grupo: 4, 6, 24 y 70. El estudio real que compara agujas es el de Wani y colaboradores [5].',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Sigo, me devuelvo o cierro?',
      alt: 'Tres preguntas: si la evaluación explica lo que está pasando, si el riesgo está por encima de lo aceptable y si ya se comprobó que el control funciona.',
      preguntas: [
        { pregunta: '¿Lo que encontramos explica lo que está pasando?', respuestas: [
          { cuando: 'No', hacer: 'Devuélvete. Busca el dato que falta, muchas veces fuera de tu área.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Sigue.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El riesgo pasa de lo que consideramos aceptable?', respuestas: [
          { cuando: 'No', hacer: 'Deja escrito por qué, quién lo acepta y cuándo se vuelve a mirar.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Pon un control y sigue.', tono: 'alto', sigue: true },
        ] },
        { pregunta: '¿Comprobamos que el control funciona?', respuestas: [
          { cuando: 'No', hacer: 'Todavía no cierres. Fija una fecha y un dato que lo demuestre.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Cierra la vuelta y deja anotado qué cambio la abriría otra vez.', tono: 'bien' },
        ] },
      ],
      nota: 'Resumen nuestro. ICH Q9 no dibuja los puntos de decisión porque pueden aparecer en cualquier momento [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Si el papel dice «bajo» y el teléfono sigue sonando',
      texto: 'Créele al teléfono. Una evaluación que no explica lo que está ocurriendo no está terminada, aunque tenga todas las firmas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un equipo ya escribió los riesgos, sus datos y lo que no sabe. ¿Qué etapa acaba de terminar?',
      opciones: [
        { texto: 'Controlar, porque ya decidió qué hacer con cada riesgo.', correcta: false, retro: 'Todavía no ha decidido nada. Solo describió los riesgos.' },
        { texto: 'Evaluar, porque ya describió los riesgos y su apoyo.', correcta: true, retro: 'Así es. Ahora toca comparar con el criterio y decidir. Lo que no se sabe también va en el papel.' },
        { texto: 'Revisar, porque ya comprobó que la solución funciona.', correcta: false, retro: 'La revisión viene después de actuar. Aquí aún no hay una solución que comprobar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'La evaluación sale «riesgo bajo», pero esta semana llegaron dos quejas más. ¿Qué haces?',
      opciones: [
        { texto: 'Volver a la evaluación y buscar qué dato se nos quedó por fuera.', correcta: true, retro: 'Es un punto de decisión. Las quejas son información nueva, y devolverse está previsto en la guía [1].' },
        { texto: 'Cerrar el proceso, porque la evaluación ya tiene las firmas.', correcta: false, retro: 'Las firmas no cambian los hechos. Quedaría cerrada una evaluación que no explica el problema.' },
        { texto: 'Subir el puntaje a «alto» para que las dos cosas coincidan.', correcta: false, retro: 'Ajustar el número tapa la pregunta. Hay que saber por qué llegan las quejas antes de puntuar.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué habría pasado si Nohora hubiera dejado la comunicación con el hospital para el final?',
      opciones: [
        { texto: 'Nada distinto, porque el hospital solo tenía que recibir el resultado.', correcta: false, retro: 'El hospital tenía la mitad de la respuesta: el cambio de agujas.' },
        { texto: 'Se habría ahorrado tiempo, porque hay menos personas opinando.', correcta: false, retro: 'Habría entregado antes una conclusión equivocada. Ese tiempo se paga después.' },
        { texto: 'Habría cerrado el caso sin enterarse del cambio de agujas.', correcta: true, retro: 'Exacto. Comunicar también es preguntar. Por eso acompaña todo el ciclo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Lo que pasó en Puerto Tejada empezó como una desviación', texto: 'Este artículo te muestra cómo se registra y se investiga una desviación. Es el lugar donde muchos ciclos de riesgo empiezan.', boton: 'Leer sobre desviaciones', ruta: '/articulos/gestionar-no-conformidad' },
    { titulo: 'Comprueba con qué base entras a esta unidad', texto: 'Resuelve el examen de calidad farmacéutica y anota las preguntas que te hicieron dudar. Te servirán de guía en las próximas clases.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El mismo ciclo, en una sola hoja',
    enunciado: 'Un laboratorio recibe seis quejas en un mes: las tabletas de un frasco llegan quebradas. El equipo tiene una hoja y una tarde para dar la primera vuelta. Los datos son un ejemplo.',
    pasos: [
      { titulo: 'Iniciar', accion: 'Escriben: «¿Por qué se quiebran las tabletas del frasco de cien desde agosto, y qué le pasa a quien las toma?». Dirige una persona de calidad. Plazo: ocho días.', porque: 'La pregunta nombra el producto, la fecha y al paciente. Con eso ya se sabe a quién invitar.' },
      { titulo: 'Evaluar', accion: 'Anotan que alguien podría tomar una dosis incompleta. Todas las quejas vienen de una misma ciudad.', porque: 'El dato repetido apunta al transporte más que a la fabricación.' },
      { titulo: 'Punto de decisión', accion: 'Antes de culpar al camión, piden cinco frascos de esa ruta y cinco de otra. En los de esa ruta falta el algodón que llena el espacio vacío.', porque: 'Se devolvieron a buscar un dato y el sospechoso cambió: era una bolsa de algodón que se acabó en la línea.' },
      { titulo: 'Controlar', accion: 'Ponen un sensor que detiene la línea si falta el algodón. Aceptan que alguna tableta se rompa por un golpe.', porque: 'Un aparato no se cansa. Y el resto que queda es pequeño y está escrito.' },
      { titulo: 'Comunicar y revisar', accion: 'Le cuentan a la distribuidora qué lotes revisar. Dejan fecha: contar las quejas en sesenta días.', porque: 'La distribuidora puede retirar los frascos flojos antes de que lleguen a la gente.' },
    ],
    conclusion: 'Una hoja, cinco renglones y una fecha. El ciclo completo cabe ahí cuando el problema es pequeño. Cuando es grande, crecen los renglones, no el número de etapas.',
  },
  practica: {
    titulo: 'Ponle nombre a cada momento', objetivo: [1, 2],
    enunciado: 'En una central de mezclas de un hospital ocurre esto, en desorden. A: la jefa firma que acepta seguir con el equipo viejo tres meses más. B: una técnica avisa que la balanza marca distinto por las mañanas. C: el grupo compara veinte pesadas de la mañana con veinte de la tarde. D: a los tres meses nadie ha vuelto a abrir el caso. E: se decide encender la balanza una hora antes de usarla.',
    preguntas: [
      'Ordena los cinco momentos y dile a cada uno su etapa.',
      '¿Qué falta en B para que de verdad haya un inicio?',
      '¿Qué etapa se perdió y cómo la recuperas?',
    ],
    pistas: [
      'Aceptar y reducir son partes de la misma etapa.',
      'Un aviso cuenta un hecho. Un inicio necesita una pregunta, alguien que dirija y una fecha.',
      'Mira el momento D. ¿Qué debía pasar ahí?',
    ],
    solucion: [
      '**Orden:** B, C, E, A y D.',
      '**B** es el aviso que da origen al inicio. **C** es evaluación. **E** es control, porque reduce el riesgo. **A** también es control, porque acepta lo que queda. **D** debía ser la revisión.',
      '**A B le falta** la pregunta, quién dirige y el plazo. Por ejemplo: «¿Cuánto cambia el peso por la mañana y qué dosis podría salir mal?».',
      '**Se perdió la revisión.** Se recupera repitiendo las veinte pesadas de la mañana con la balanza ya caliente. Si el error sigue, se vuelve a evaluar.',
      'Si pusiste A antes que E, piensa en qué se está aceptando. Primero se reduce y después se acepta el resto.',
    ],
  },
  caso: {
    titulo: 'El cierre que quería la gerencia', objetivo: [2, 3],
    contexto: 'Vuelve al jueves en Puerto Tejada, antes de la llamada al hospital. El ensayo con agujas afiladas ya está listo y muestra una diferencia mínima entre los dos tapones. La gerente le dice a Nohora: «Perfecto, el tapón nuevo está bien. Cierra el caso hoy y respóndele al hospital que revise su técnica».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que sí, porque el ensayo comparó los tapones y no encontró diferencia.', correcta: false, retro: 'El ensayo contestó una parte. Los tres avisos siguen sin explicación.' },
      { texto: 'Que mejor se devuelve el tapón viejo y así se evita la discusión.', correcta: false, retro: 'El tapón viejo ya no se fabrica. Además, se estaría actuando sin saber la causa.' },
      { texto: 'Que se abra un formato nuevo por cada aviso que mande el hospital.', correcta: false, retro: 'Tres formatos separados esconden que se trata del mismo problema.' },
      { texto: 'Que falta un dato: con qué pinchan allá. Se pregunta y se decide.', correcta: true, retro: 'Eso es usar bien un punto de decisión. Nohora dice qué falta, a quién se lo va a pedir y para cuándo. No pide más tiempo porque sí.' },
    ],
  },
  errores: [
    { error: 'Tratar el ciclo como una fila de casillas que solo va hacia adelante.', correccion: 'En cada etapa pregunta si lo que tienes explica lo que pasa. Si no, vuelve atrás y dilo por escrito.' },
    { error: 'Quedarse con la primera causa que aparece.', correccion: 'Comprueba si esa causa explica el problema completo. En el caso hicieron falta dos cambios para que apareciera.' },
    { error: 'Dejar la comunicación para el informe final.', correccion: 'Habla desde el primer día con quien usa el producto. Suele tener el dato que falta.' },
    { error: 'Dar por cerrado un riesgo el día en que se aprueba la solución.', correccion: 'Deja una fecha y un dato que demuestren que funcionó. Sin revisión, solo hay una buena intención.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las cuatro etapas y qué va con ellas todo el camino?', respuesta: 'Iniciar, evaluar, controlar y revisar. La comunicación las acompaña de principio a fin.' },
    { objetivo: 1, pregunta: '¿Qué debe quedar listo al salir del inicio?', respuesta: 'La pregunta, el equipo, la persona que dirige y el plazo.' },
    { objetivo: 3, pregunta: '¿Qué puede decidir un equipo en un punto de decisión?', respuesta: 'Seguir, volver al paso anterior por más información, ajustar el método o terminar.' },
    { objetivo: 2, pregunta: 'La directora firma que acepta el riesgo que queda. ¿En qué etapa está?', respuesta: 'En control. Reducir y aceptar son las dos partes de esa etapa.' },
    { objetivo: 4, pregunta: '¿Por qué la llamada al hospital fue parte de la evaluación y también comunicación?', respuesta: 'Porque preguntar trajo el dato de las agujas romas. Comunicar no es solo entregar un resultado.' },
  ],
  resumen: [
    'El ciclo tiene cuatro etapas: **iniciar, evaluar, controlar y revisar**. La comunicación va con todas [1].',
    'Cada etapa **deja algo escrito**. Si no lo dejó, no terminó.',
    'Volver atrás por un dato es **parte del proceso** y está previsto en la guía [1].',
    'El caucho en la jeringa salió de **dos cambios juntos**: el tapón y la aguja.',
    'Investigar desviaciones y aprobar cambios es **obligación** en Colombia. El orden de ICH Q9 es una recomendación que ayuda a cumplirla [1,6].',
  ],
  referencias: [
    Q9('Secciones 4, 4.1 a 4.6, y sección 7, definiciones'),
    HRUSKA,
    HECKER,
    TRS981('Numerales 1.2 y 3.1'),
    WANI,
    R1160('Anexo 1, numeral 1.2, literales j y k, y numerales 4.4 y siguientes'),
  ],
  keywords: [
    'ciclo de gestión de riesgos', 'QRM farmacéutica', 'ICH Q9 etapas', 'evaluación y control del riesgo',
    'fragmentos de tapón en inyectables', 'coring de viales', 'revisión del riesgo', 'control de cambios de envase',
  ],
};
