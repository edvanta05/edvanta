/**
 * Clase 27. Fuentes leídas: ICH Q10 completa (numerales 2.6, 3.2.4 y 4); OMS, Serie de
 * Informes Técnicos 986, Anexo 2, numeral 1.6; Resolución 1160 de 2016, Anexo 1,
 * numerales 1.3 y 8.6; Fellows 2022. Bassuk 2014 solo aporta imágenes.
 *
 * ISO 9001:2026: la norma es de pago y no se leyó. El índice público confirma que el
 * apartado 9.3 existe y cómo se divide. El contenido se explica con la estructura
 * común que ISO publica para todas sus normas de gestión, y así se dice.
 *
 * En la Resolución 1160 no se encontró la expresión «revisión por la dirección»; se
 * citan las obligaciones que sí trae.
 *
 * El caso de Sincelejo es inventado. Cálculos rehechos aparte:
 *   84 láminas en 120 minutos = 1,43 minutos por lámina.
 *   Práctica: liberación de 9 a 17 días = 8 más (89 %); 5 de 40 lotes = 12,5 %.
 */
import { Q10, OMS, R1160, ISO_ESTRUCTURA, ISO_INDICE, ISO_AUDITORES, FELLOWS, revista } from './fuentes.mjs';

export default {
  titulo: 'Revisión por la dirección: entradas, salidas y requisitos (ISO 9001 9.3 e ICH Q10)',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy entramos a una sala de juntas. Una vez al año, o más, la dirección se sienta a mirar si el sistema de calidad está sirviendo. Se llama revisión por la dirección. Puede ser la reunión más útil del año o la más larga. La diferencia no está en las láminas. Está en lo que queda decidido cuando todos se levantan.' },
  objetivo: 'Al terminar vas a saber qué información llevar a esa reunión, qué debe salir de ella y cómo escribir una decisión que alguien pueda cumplir y otra persona pueda verificar.',
  gancho: {
    titulo: 'Ochenta y cuatro láminas',
    texto: 'Un laboratorio de cremas en Sincelejo hace su revisión anual. Ludivia, que dirige calidad, lleva 84 láminas. Hay dos horas. En la lámina 71 dice que falta una persona en el laboratorio de análisis y que los lotes están saliendo tarde. Para entonces, Samir, el gerente, ya miró el reloj dos veces. «Muy completo», dice al final, y felicita al equipo. El acta tiene una línea: «Se presentó el informe y la gerencia quedó enterada». De regreso en su oficina, Ludivia abre el acta del año anterior. Dice lo mismo. La persona que falta también estaba en aquellas láminas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Una persona de pie señala unas gráficas en una pantalla mientras un grupo la escucha alrededor de una mesa.',
      pie: 'Presentar los datos es la mitad de la reunión. La otra mitad es decidir.',
    },
    revista('linea-continua-de-compresion-directa', 2,
      'Una línea de producción de tabletas en acero, con tolvas y tubos, dentro de un cuarto blanco. Dos partes están encerradas en recuadros, uno rojo y otro azul.',
      'Una línea que mezcla y comprime sin parar, en una planta en Alemania. ¿Qué hace esto en una clase sobre reuniones? Comprar, cambiar o cerrar un equipo así lo decide la dirección. Por eso ICH Q10 incluye las innovaciones y los cambios del negocio entre lo que conviene vigilar. Los recuadros de color son de los autores y señalan partes del equipo.',
      'Recorte: se conserva la parte inferior de la fotografía original.'),
    revista('tablero-lleno-de-cuentas', 4,
      'Un tablero blanco escrito a mano, repleto de números, flechas, operaciones y totales en azul, negro y rojo.',
      'Un tablero de trabajo de un instituto de investigación, en Estados Unidos. Todo lo que hay es correcto y alguien lo necesitó. Ahora intenta decir, en cinco segundos, si el grupo va bien o va mal. Así se sintió Samir en la lámina 71.'),
    revista('tablero-de-imanes-de-colores', 4,
      'Un tablero con una cuadrícula por salas y días. En muchas casillas hay imanes verdes o rojos; un marco punteado encierra varias salas.',
      'Otro tablero del mismo instituto. Verde: hecho. Rojo: pendiente. Negro: necesito ayuda. En el borde está cada sala, y arriba, cada día. No hace falta saber inglés para ver dónde hay que ir. No es una revisión por la dirección, sino un tablero de trabajo diario. La idea sirve igual: que la decisión salte a la vista.',
      'Recorte: se conserva la parte superior del tablero principal y se quita la leyenda.'),
  ],
  activacion: [
    { pregunta: 'Piensa en la última reunión larga a la que fuiste. ¿Qué se decidió?', respuesta: 'Si no lo recuerdas, quizá no se decidió nada. Un acta buena contesta esa pregunta en un minuto.' },
    { pregunta: '¿Quién puede aprobar una contratación o cambiar un presupuesto en tu empresa?', respuesta: 'Esa persona tiene que estar en la revisión. Sin ella, solo se pueden hacer recomendaciones.' },
  ],
  objetivos: [
    'Explicar para qué existe la revisión por la dirección y quién la debe hacer.',
    'Reunir las entradas que piden ICH Q10 y la estructura común de ISO.',
    'Distinguir una decisión de un comentario y escribirla completa.',
    'Decidir cada cuánto hacerla y qué no puede esperar a la reunión.',
  ],
  conceptos: [
    { icono: 'Landmark', termino: 'Alta dirección', definicion: 'Quienes dirigen la empresa al más alto nivel y pueden mover recursos.' },
    { icono: 'ClipboardCheck', termino: 'Revisión por la dirección', definicion: 'Evaluación formal y periódica de si el sistema de calidad sigue siendo adecuado y eficaz [1].' },
    { icono: 'DoorOpen', termino: 'Entradas', definicion: 'La información que se pone sobre la mesa para poder decidir.' },
    { icono: 'Stamp', termino: 'Salidas', definicion: 'Las decisiones: qué se cambia, con qué recursos y quién responde.' },
    { icono: 'Zap', termino: 'Escalamiento', definicion: 'Llevar a tiempo un problema al nivel que puede resolverlo, sin esperar la próxima reunión.' },
  ],
  mapa: {
    centro: 'Revisión por la dirección',
    ramas: [
      { titulo: 'Antes', icono: 'CalendarClock', nodos: ['Acciones anteriores', 'Datos con tendencia', 'Lo que cambió afuera', 'Decisiones por tomar'] },
      { titulo: 'Durante', icono: 'Users', nodos: ['Quien tiene autoridad', 'Empezar por lo que duele', 'Decidir'] },
      { titulo: 'Después', icono: 'Stamp', nodos: ['Acta con responsables', 'Contarlo a la gente', 'Verificar'] },
      { titulo: 'No espera', icono: 'Zap', nodos: ['Riesgo para un paciente', 'Posible retiro', 'Datos falsos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Para qué sirve esta reunión',
      parrafos: [
        'Hay problemas que un área resuelve sola. Y hay otros que necesitan dinero, gente o permiso. Los segundos se quedan dando vueltas hasta que llegan a alguien que pueda firmar. La revisión por la dirección es **el lugar donde llegan**.',
        'ICH Q10 pone a la dirección como responsable final de que exista un sistema de calidad eficaz. Y le pide revisarlo, para saber si sigue siendo adecuado y si funciona [1]. No dice «recibir un informe». Dice revisar.',
        'En Colombia, la Resolución 1160 también pone esa responsabilidad en la cabeza. Pide que la alta dirección se asegure de que haya un sistema de calidad con recursos suficientes y que su eficiencia se vigile. Además, las directivas deben evaluar el informe de la autoinspección y las acciones correctivas que se tomen [2]. En ese texto **no encontramos una reunión con el nombre de «revisión por la dirección»**. Encontramos las obligaciones que esa reunión ayuda a cumplir.',
        'Por eso Ludivia no puede hacerla sola. Prepara, presenta y propone. La revisión la hace Samir con quienes dirigen. Si el gerente manda un delegado sin poder para decidir, el resultado será otra línea en un acta.',
      ],
    },
    {
      titulo: 'Las entradas: qué llevar',
      parrafos: [
        'La primera entrada es la que casi siempre se olvida: **qué pasó con lo que decidimos la vez pasada**. Si en Sincelejo hubieran empezado por ahí, la persona que falta habría aparecido en el minuto uno.',
        'Después viene cómo va el sistema. ICH Q10 pide mirar si se cumplieron los objetivos y qué dicen los indicadores: quejas, desviaciones, acciones correctivas, cambios. También lo que hacen los contratistas, las autoinspecciones y lo que encontraron las inspecciones y los clientes [1]. Lleva la tendencia y no la foto de un mes.',
        'La tercera es lo que se mueve afuera. Una norma nueva. Un proveedor que cierra. Una tecnología que valdría la pena. Un producto que se compra o se vende [1]. Son cosas que nadie en la planta controla, y que en un año pueden cambiarlo todo.',
        '¿Y los lotes? Q10 describe otra revisión, más pegada al producto: la del desempeño del proceso y la calidad. Se puede hacer por niveles, unas muy seguidas en la planta y otras con la gerencia. **Sus conclusiones son una entrada de esta** [1]. No repitas las cincuenta gráficas. Lleva lo que aprendiste de ellas.',
      ],
    },
    {
      titulo: 'Qué pide ISO en su apartado 9.3',
      parrafos: [
        'Muchas empresas hacen esta reunión porque están certificadas en ISO 9001. Aquí conviene ser claros. La norma de 2026 se compra, y **no la hemos leído completa**. Lo que se puede consultar en público es su índice. Confirma que el apartado 9.3 se llama revisión por la dirección y tiene tres partes: generalidades, entradas y resultados [3].',
        'ISO sí publica la estructura que comparten todas sus normas de gestión. Ahí se lee lo esencial. La alta dirección revisa el sistema **a intervalos planificados**. Llega con el estado de las acciones anteriores y con los cambios de adentro y de afuera. También, con lo que ahora necesitan clientes y autoridades, el desempeño con sus tendencias y las oportunidades de mejora. Sale con decisiones, y queda evidencia escrita [4].',
        'Compáralo con Q10 y verás que se parecen mucho. Una misma reunión puede atender las dos. ISO 9001 agrega a esa base puntos propios de calidad. Para conocerlos, consulta la norma vigente. No te quedes con un resumen, tampoco con este.',
        'Un detalle que alivia. Los expertos que orientan a los auditores de ISO recuerdan que la evidencia puede tener varias formas. El acta es la más común, **no la única** [5]. Y la revisión puede ir dentro de otra reunión de gerencia, si trata lo que tiene que tratar.',
      ],
    },
    {
      titulo: 'De ochenta y cuatro láminas a seis',
      parrafos: [
        'Haz la división: 84 láminas en dos horas da menos de minuto y medio por lámina. Nadie decide nada en minuto y medio.',
        'Al año siguiente, Ludivia hizo tres cambios. Mandó los datos **una semana antes**, para que llegaran leídos. Abrió la reunión con las decisiones que necesitaba, y no con la historia del departamento. Y por cada tema llevó una sola hoja, con cuatro frases: qué está pasando, qué riesgo trae, qué opciones hay y qué propone.',
        'La hoja de la persona que falta decía así: «La liberación pasó de 9 a 17 días. En tres meses, dos hospitales se quedaron sin una crema. Se puede contratar un analista, enviar una parte de los análisis a un laboratorio externo o fabricar menos. **Propongo contratar**». Samir hizo cuatro preguntas. En la lámina 71 nunca había hecho ninguna.',
        '¿Es más trabajo? Al principio, sí. Pero fíjate en lo que cambió. El tema era el mismo. Antes era un dato y ahora era una pregunta con respuesta posible. Un estudio con más de doscientas plantas encontró que las de sistema de calidad más maduro cumplían mejor sus entregas [6]. No prueba que una cosa cause la otra. Sí invita a dejar de ver la calidad como **el departamento que pide**.',
      ],
    },
    {
      titulo: 'Las salidas: cómo se escribe una decisión',
      parrafos: [
        '«Mejorar los tiempos de liberación». Suena bien y no obliga a nadie. Una decisión completa contesta cinco preguntas: **qué, quién, cuándo, con qué y cómo sabremos que funcionó**.',
        'La de Sincelejo quedó así. Qué: contratar un analista. Quién: la gerencia administrativa. Cuándo: antes del 30 de marzo. Con qué: el rubro aprobado ese día. Cómo sabremos: liberación en diez días o menos, medida en julio. Cabe en dos renglones. Y en julio alguien va a preguntar.',
        'ICH Q10 agrupa lo que puede salir de aquí: mejoras al sistema, recursos y capacitación, cambios en la política o los objetivos, y **contarlo a tiempo a quien corresponda** [1]. Esa última se descuida. La planta casi nunca se entera de lo que se decidió, y después nos extraña que no crea en los indicadores.',
        'También es una decisión decir que no. «No se aprueba el equipo este año; se acepta el riesgo hasta enero, con un control adicional cada semana». Es incómodo y es honesto. Queda escrito quién lo decidió y por qué. Lo que no puede quedar es el silencio.',
      ],
    },
    {
      titulo: 'Cada cuánto, y lo que no espera',
      parrafos: [
        'Las fuentes no dicen lo mismo, y vale la pena saberlo. La OMS recomienda por lo menos **una vez al año**, salvo que se justifique otra cosa [7]. ICH Q10 dice que sea periódica, sin número [1]. La estructura de ISO habla de intervalos planificados [4]. Una vez al año es el piso razonable. Muchas empresas hacen una corta cada trimestre y una completa al cierre, y así ningún problema cumple doce meses esperando turno.',
        'Ahora, la excepción. Hay cosas que **no se guardan para la reunión**: un riesgo para un paciente, un posible retiro del mercado, un dato falsificado. Esas suben el mismo día. Q10 pide que los asuntos serios lleguen a tiempo a la alta dirección [1]. Deja escrito cuáles son, quién llama y a quién, antes de necesitarlo.',
        'En julio, la liberación en Sincelejo iba en diez días. Ludivia abrió la siguiente revisión con esa cifra. El acta tenía dos páginas y siete decisiones. Samir llegó con la hoja leída y una pregunta anotada al margen. Eso, más que cualquier lámina, fue lo que cambió.',
        'Nos falta verla completa, de principio a fin. En la próxima clase cierras la unidad en Rionegro, con los datos de todo un año, una decisión difícil y el acta que tú vas a ayudar a escribir.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Lo que entra a la reunión, según cada fuente',
      alt: 'ICH Q10 y la estructura común de ISO coinciden en acciones previas, desempeño y cambios; la Resolución 1160 exige evaluar la autoinspección.',
      columnas: ['Entrada', 'ICH Q10', 'Estructura común de ISO', 'Para llevar'],
      filas: [
        ['Acciones anteriores', 'Seguimiento, en la revisión de producto', 'Sí, es la primera', 'Lista con fecha y estado: hecha, atrasada, sin efecto'],
        ['Objetivos e indicadores', 'Sí', 'Sí, con tendencias', 'Meta, resultado y los últimos períodos'],
        ['Quejas, desviaciones y CAPA', 'Sí, por nombre', 'No conformidades y acciones correctivas', 'Lo que se repite y lo que no funcionó'],
        ['Auditorías e inspecciones', 'Sí, internas y externas', 'Resultados de auditoría', 'Hallazgos abiertos. La Resolución 1160 exige evaluar la autoinspección'],
        ['Contratistas', 'Sí', 'No lo nombra aparte', 'Quién falló y qué se hizo'],
        ['Cambios de afuera', 'Normas, negocio, innovación, compra o venta de productos', 'Cambios del entorno y de las partes interesadas', 'Qué cambió y qué exige de nosotros'],
        ['Oportunidades de mejora', 'Es una de las salidas', 'Sí', 'Dos o tres, con costo'],
      ],
      nota: 'La columna de ISO describe la base común de sus normas de gestión, no el texto de ISO 9001:2026. Esa norma agrega puntos propios que hay que consultar en el original.',
      fuente: 'elaboración nuestra con las referencias 1, 2 y 4.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'La misma decisión, mal y bien escrita',
      alt: 'Una decisión completa dice qué se hará, quién responde, cuándo, con qué recurso y cómo se verificará.',
      columnas: ['Pregunta', 'Acta de antes', 'Acta nueva'],
      filas: [
        ['Qué', '«Revisar el tema de personal»', 'Contratar un analista para el laboratorio'],
        ['Quién', '—', 'Gerencia administrativa'],
        ['Cuándo', '—', 'Antes del 30 de marzo'],
        ['Con qué', '—', 'Rubro aprobado en esta reunión'],
        ['Cómo se verifica', '—', 'Liberación en 10 días o menos, medida en julio'],
      ],
      fuente: 'ejemplo nuestro, hecho para la clase.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'El ciclo de una revisión que sirve',
      alt: 'La revisión empieza un mes antes con los datos, se reúne para decidir y termina meses después al verificar las acciones.',
      hitos: [
        { cuando: '4 semanas antes', titulo: 'Reunir', texto: 'Cada área entrega sus datos y lo que aprendió de ellos.', tono: 'normal' },
        { cuando: '1 semana antes', titulo: 'Enviar', texto: 'Una hoja por tema: qué pasa, riesgo, opciones y propuesta.', tono: 'normal' },
        { cuando: 'El día', titulo: 'Decidir', texto: 'Primero las acciones pendientes. Después, lo que necesita una firma.', tono: 'bien' },
        { cuando: '1 semana después', titulo: 'Contar', texto: 'Acta aprobada, y un resumen para la planta.', tono: 'normal' },
        { cuando: 'Cada mes', titulo: 'Seguir', texto: 'Se mira si las acciones avanzan. Lo atrasado sube.', tono: 'alerta' },
        { cuando: 'En la fecha acordada', titulo: 'Verificar', texto: '¿Funcionó? La respuesta abre la próxima revisión.', tono: 'bien' },
      ],
      fuente: 'propuesta nuestra. Los plazos se ajustan a cada empresa.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: '¿Va para la reunión o sube hoy?',
      alt: 'Un asunto sube de inmediato si puede dañar a un paciente; si no, se resuelve en el área o espera la revisión si pide recursos.',
      preguntas: [
        { pregunta: '¿Puede dañar a un paciente o terminar en un retiro?', respuestas: [
          { cuando: 'Sí', hacer: 'Sube hoy. No espera agenda.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira quién puede resolverlo.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿El área puede resolverlo con lo que tiene?', respuestas: [
          { cuando: 'Sí', hacer: 'Lo resuelve, lo registra y lo resume en la revisión.', tono: 'bien' },
          { cuando: 'No, necesita recursos o permiso', hacer: 'Mira cuánto puede esperar.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Aguanta hasta la próxima revisión sin crecer?', respuestas: [
          { cuando: 'Sí', hacer: 'Va a la agenda, con opciones y propuesta.', tono: 'normal' },
          { cuando: 'No', hacer: 'Pide una reunión corta esta semana.', tono: 'alerta' },
        ] },
      ],
      fuente: 'elaboración nuestra.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: '«La gerencia quedó enterada» no es una decisión',
      texto: 'Demuestra que alguien escuchó. No dice qué cambió. Si tu acta solo tiene frases así, la revisión todavía no ha ocurrido.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El gerente no puede ir a la revisión y manda a un asistente que tomará nota. ¿Qué propones?',
      opciones: [
        { texto: 'Hacerla igual, porque la fecha está en el cronograma aprobado.', correcta: false, retro: 'Se cumple la fecha y se pierde el sentido. Sin quien decida, solo saldrán recomendaciones.' },
        { texto: 'Mover la fecha o pedir que asista alguien con autoridad.', correcta: true, retro: 'La revisión la hace la dirección. Quien asista tiene que poder aprobar recursos y cambios.' },
        { texto: 'Enviarle el informe para que lo firme cuando lo haya leído.', correcta: false, retro: 'La firma muestra que lo recibió. Las preguntas y las decisiones salen de la conversación.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Tienes quince minutos con la dirección. ¿Con qué empiezas?',
      opciones: [
        { texto: 'Con lo que se acordó la vez pasada y no se ha cumplido.', correcta: true, retro: 'Muestra si las decisiones anteriores sirvieron. Y evita aprobar otra vez lo mismo.' },
        { texto: 'Con los logros del área, para crear un buen ambiente.', correcta: false, retro: 'Se pueden mencionar. Si gastas ahí el tiempo, la decisión que necesitas quedará para el final, como en la lámina 71.' },
        { texto: 'Con todos los indicadores, para dar una visión general.', correcta: false, retro: 'Eso se envía antes. En la mesa van los que se movieron y piden una decisión.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Cuál de estas frases es una decisión completa?',
      opciones: [
        { texto: '«Calidad y producción trabajarán juntas para reducir las quejas del año».', correcta: false, retro: 'Suena a compromiso, pero no hay acción, ni responsable, ni fecha. En un año nadie podrá decir si se cumplió.' },
        { texto: '«Se solicita a compras evaluar proveedores de envase lo antes posible».', correcta: false, retro: 'Hay un área y una tarea. Falta la fecha: «lo antes posible» es un día que no llega. Tampoco dice cómo se verificará.' },
        { texto: '«Compras califica otro proveedor de envase antes de junio; se verifica con tres lotes».', correcta: true, retro: 'Dice qué, quién, cuándo y cómo se sabrá si funcionó. Solo faltaría confirmar el recurso.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Qué cambió en ISO 9001', texto: 'Si tu empresa está certificada, mira en este artículo las diferencias entre las ediciones de 2015 y 2026.', boton: 'Comparar las ediciones', ruta: '/articulos/iso-9001-2015-vs-2026' },
    { titulo: 'Repasa antes del caso final', texto: 'La próxima clase reúne toda la unidad. El examen de calidad farmacéutica te ayuda a encontrar lo que conviene repasar.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Una hoja que sí se puede decidir',
    enunciado: 'La lámina 71 decía: «Laboratorio de análisis: se requiere personal. Indicador de liberación: 17 días». Conviértela en una hoja que Samir pueda decidir.',
    pasos: [
      { titulo: 'Di qué está pasando, con tendencia', accion: '«La liberación pasó de 9 a 17 días en un año. Los lotes son los mismos».', porque: '17 no significa nada solo. 9 a 17 muestra que algo cambió.' },
      { titulo: 'Di a quién le duele', accion: '«En tres meses, dos hospitales se quedaron sin la crema para quemaduras».', porque: 'Le pone cara al problema. La demora deja de ser un asunto interno.' },
      { titulo: 'Explica la causa que encontraste', accion: '«Se retiró un analista en febrero. Desde ese mes comenzó la demora».', porque: 'Sin causa, la dirección puede pensar que solo hace falta más esfuerzo.' },
      { titulo: 'Pon opciones con su costo y su riesgo', accion: '«Contratar. Enviar parte de los análisis afuera. Fabricar menos».', porque: 'Si llevas una sola opción, solo pueden decirte sí o no. Con tres, discuten el problema.' },
      { titulo: 'Propón y di cómo se sabrá', accion: '«Propongo contratar antes de abril. En julio la liberación debe estar en 10 días o menos».', porque: 'Tú conoces el tema mejor que nadie en la sala. Y la fecha te compromete también a ti.' },
    ],
    conclusion: 'La hoja tiene cinco frases y pide una firma. La información ya estaba en la lámina 71. Lo que faltaba era la pregunta.',
  },
  practica: {
    titulo: 'Tres renglones del acta', objetivo: [2, 3, 4],
    enunciado: 'Otra empresa te muestra el acta de su última revisión. Dice: «1) Se informa que 5 de 40 lotes de jarabe tuvieron problemas de tapa. Se recomienda mejorar. 2) Una clínica reportó ayer partículas en un inyectable. Se revisará en la próxima reunión, dentro de seis meses. 3) El contratista de empaque tuvo algunas demoras. Se toma nota».',
    preguntas: [
      '¿Cuál de los tres no debió esperar esta reunión? ¿Por qué?',
      'Reescribe el primero como una decisión completa.',
      '¿Qué le falta al tercero para que la dirección pueda decidir?',
    ],
    pistas: [
      'Busca el que puede hacerle daño a alguien hoy.',
      'Usa las cinco preguntas: qué, quién, cuándo, con qué y cómo se verifica.',
      '«Algunas» y «demoras» no son datos. ¿Cuántas, de cuánto y con qué efecto?',
    ],
    solucion: [
      '**El segundo.** Unas partículas en un inyectable pueden dañar a un paciente y tal vez lleven a un retiro. Sube el mismo día, se investiga y se revisa si hay otros lotes afectados.',
      '**El primero.** 5 de 40 es el 12,5 %. Una versión: «Mantenimiento ajusta la tapadora y cambia los cabezales antes del 15 de mayo, con el rubro de repuestos. Calidad verifica con los siguientes 10 lotes: ninguno con problema de tapa».',
      '**El tercero.** Cuántas entregas, cuántos días y qué lotes se afectaron. Y una propuesta: exigir un plan al contratista, buscar otro o aceptar el riesgo por un tiempo. Contratar una actividad no quita la responsabilidad por ella [1].',
      'Si dejaste el primero con «cambiar la tapadora», piensa si ya conoces la causa. A veces la decisión correcta es investigar, también con responsable y fecha.',
    ],
  },
  caso: {
    titulo: 'La norma que nadie llevó', objetivo: [2, 4],
    contexto: 'Faltan tres días para la revisión en Sincelejo. Ludivia se entera de que salió a consulta pública un proyecto de norma que cambiaría los requisitos del área donde se llenan las cremas. Todavía no es obligatorio. Los datos ya se enviaron. Samir pide «no complicar la agenda con cosas que aún no existen».',
    pregunta: '¿Qué hace Ludivia?',
    opciones: [
      { texto: 'Lo deja fuera, porque un proyecto de norma no obliga a la empresa todavía.', correcta: false, retro: 'Es cierto que no obliga. Aun así, los cambios que se ven venir son una entrada de la revisión, porque dan tiempo de prepararse.' },
      { texto: 'Cancela la reunión y la reprograma para cuando la norma sea definitiva.', correcta: false, retro: 'Los demás temas necesitan decisión ahora. Un proyecto puede tardar meses o no aprobarse.' },
      { texto: 'Lleva una hoja con el posible efecto y pide un responsable para seguirlo.', correcta: true, retro: 'Cinco minutos. La dirección queda avisada, alguien estudia el proyecto y no se gasta dinero antes de tiempo.' },
      { texto: 'Pide de una vez el presupuesto para adecuar el área de llenado completa.', correcta: false, retro: 'Es pronto: el texto puede cambiar. Primero se estudia el efecto y luego se presupuesta.' },
    ],
  },
  errores: [
    { error: 'Hacer la revisión sin alguien que pueda aprobar recursos.', correccion: 'Si esa persona no puede ir, se mueve la fecha.' },
    { error: 'Llevar todos los datos y ninguna propuesta.', correccion: 'Una hoja por tema: qué pasa, riesgo, opciones y qué propones.' },
    { error: 'Escribir «se recomienda» o «se toma nota».', correccion: 'Escribe qué, quién, cuándo, con qué y cómo se verifica. O escribe que no se aprueba y por qué.' },
    { error: 'Guardar un problema grave para la reunión.', correccion: 'Si puede dañar a un paciente, sube hoy.' },
    { error: 'Copiar los requisitos de ISO 9001 de una página de internet.', correccion: 'Consulta la norma vigente. Lo que se encuentra gratis suele ser un resumen o la edición anterior.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Quién hace la revisión por la dirección?', respuesta: 'La alta dirección. El área de calidad la prepara y propone, y no puede reemplazarla.' },
    { objetivo: 1, pregunta: '¿Qué dos preguntas intenta contestar la reunión?', respuesta: 'Si el sistema de calidad sigue siendo adecuado para la empresa y si está funcionando.' },
    { objetivo: 2, pregunta: '¿Qué entrada conviene poner primero y por qué?', respuesta: 'El estado de las acciones anteriores. Dice si las decisiones de esta mesa se cumplen.' },
    { objetivo: 3, pregunta: '¿Qué cinco preguntas contesta una decisión bien escrita?', respuesta: 'Qué, quién, cuándo, con qué recurso y cómo se verificará.' },
    { objetivo: 4, pregunta: '¿Cada cuánto se hace?', respuesta: 'Como mínimo una vez al año, según la recomendación de la OMS. ICH Q10 e ISO piden que sea periódica o planificada, sin fijar un número.' },
    { objetivo: 4, pregunta: '¿Qué asuntos no esperan la reunión?', respuesta: 'Los que pueden dañar a un paciente, llevar a un retiro o mostrar datos falsos. Suben el mismo día.' },
  ],
  resumen: [
    'La revisión la hace **la dirección**. Calidad la prepara y propone.',
    'Entra lo que pasó con las **decisiones anteriores**, el desempeño con su tendencia y lo que cambió afuera.',
    'Sale una lista de **decisiones completas**: qué, quién, cuándo, con qué y cómo se verifica.',
    'Al menos **una vez al año**. Lo que puede dañar a un paciente **sube hoy**.',
    'Lo que dice aquí sobre ISO viene de textos públicos. Los requisitos completos están en **la norma vigente**.',
  ],
  referencias: [
    Q10('Numerales 2.1, 2.6, 2.7, 3.2.4 y 4.1 a 4.3'),
    R1160('Anexo 1, numerales 1.3 y 8.6'),
    ISO_INDICE,
    ISO_ESTRUCTURA,
    ISO_AUDITORES,
    FELLOWS,
    OMS('Anexo 2, numeral 1.6'),
  ],
  keywords: ['revisión por la dirección', 'entradas y salidas de la revisión', 'ISO 9001 apartado 9.3', 'ICH Q10', 'acta de revisión por la dirección', 'alta dirección', 'sistema de calidad farmacéutico'],
};
