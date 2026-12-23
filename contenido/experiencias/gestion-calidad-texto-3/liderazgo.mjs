/**
 * Clase 19. Fuentes leídas: ICH Q10, secciones 2.1 a 2.4 y 4.3; Resolución 1160
 * de 2016, Anexo 1 (introducción al numeral 1, 1.3, 8.6 y 10) y Anexo 3
 * (numerales 1.1 a 1.4, 1.6). Solo el resumen: Takahashi 2024 y Boukhaldi 2026.
 *
 * ISO: lo que se dice sale de los extractos que mostró el buscador de la
 * página de presentación, de la ficha de la edición de 2026 y del documento del
 * grupo de prácticas de auditoría (escrito para la edición de 2015). La norma
 * no se leyó y no se citan numerales ni requisitos.
 *
 * Cálculos del ejemplo (datos inventados): 18 de 240 frascos = 7,5 %; meta 3 %
 * = 7 frascos de cada 240 (7,2). Práctica: 12 de 80 fórmulas = 15 %.
 */
import { Q10, R1160, ISO_PAGINA, ISO_FICHA, APG, TAKAHASHI_QC, BOUKHALDI } from './fuentes.mjs';

export default {
  titulo: 'Liderazgo, política y objetivos de calidad',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy vamos a hablar de un cuadro. Ese que cuelga en la recepción de tantas empresas, con la política de calidad, la firma del gerente y un marco bonito. ¿Alguna vez te detuviste a leerlo? ¿Podrías decir qué cambia en tu trabajo por lo que dice ahí? En esta clase vamos a bajarlo de la pared y a ponerlo a trabajar, de la gerencia a la mesa de envasado.' },
  objetivo: 'El objetivo de hoy es que puedas reconocer una política que sirve, escribir un objetivo de calidad que se pueda cumplir y comprobar, y saber qué le corresponde a la dirección y qué no puede delegar.',
  gancho: {
    titulo: 'La pregunta que le hicieron a Leidy',
    texto: 'Leidy envasa gotas en un laboratorio de Cali. Durante una inspección, alguien se le acerca y le pregunta con amabilidad: «¿Cuál es la política de calidad de la empresa?». Ella mira hacia la pared. «Es ese cuadro. Dice algo de satisfacer al cliente con excelencia». «¿Y qué haces tú, aquí, por esa política?». Leidy se queda callada. Lleva seis años cuidando que ningún frasco salga mal cerrado. Lo hace muy bien. Pero nadie le dijo nunca que eso era la política. Fabián, el gerente, estaba a dos metros. ¿Quién de los dos falló en la respuesta?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica.webp', ancho: 1920, alto: 768,
      alt: 'Tres profesionales de pie: dos con bata blanca y una persona con traje de oficina en el centro.',
      pie: 'La calidad se decide en la oficina y se cumple en la planta. La política sirve cuando las dos partes la entienden igual.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/placas-antes-y-despues-de-capacitar.webp', ancho: 552, alto: 425,
      alt: 'Dos placas de laboratorio con manchas oscuras. Antes de capacitar, las manchas quedan a distinta altura; después quedan alineadas.',
      pie: 'El mismo análisis, hecho por el mismo equipo de analistas en Nigeria, antes y después de recibir más capacitación. Cada mancha oscura es un medicamento, la hidroclorotiazida, que sube por la placa. A la izquierda quedaron disparejas, y así es difícil comparar la muestra, S, con la referencia, Ref. A la derecha quedaron alineadas. El equipo quería hacerlo bien desde el principio. Le faltaba un recurso: tiempo para aprender. Eso lo decide la dirección.',
      credito: { fuente: 'Lächele M, Gabel J, Sunny-Abarikwu N, et al. J Pharm Policy Pract. 2024;17(1):2432471, figura 5', url: 'https://doi.org/10.1080/20523211.2024.2432471', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cabina-con-guantes-de-un-aislador.webp', ancho: 688, alto: 457,
      alt: 'Cabina de acero con frente transparente y tres mangas negras que terminan en guantes. Adentro hay equipos blancos de laboratorio.',
      pie: 'Un aislador para preparar terapias celulares. Quien trabaja mete las manos en los guantes y nunca toca el aire de adentro, que se mantiene muy limpio. Un equipo así no aparece porque una política diga «excelencia». Aparece porque alguien con autoridad fijó un objetivo, lo consideró importante y aprobó el dinero. Mira los objetivos de tu empresa y pregúntate lo mismo: ¿cuál tiene presupuesto?',
      credito: { fuente: 'Berisa-Prado S, Vázquez N, Chacón M, et al. Pharmaceutics. 2021;13(8):1282, figura 2', url: 'https://doi.org/10.3390/pharmaceutics13081282', licencia: 'CC BY 4.0', cambios: 'Recorte: se retiró la parte superior.' },
    },
  ],
  activacion: [
    { pregunta: 'Sin buscarla: ¿qué dice la política de calidad del lugar donde trabajas o estudias?', respuesta: 'Si no la recuerdas, no te culpes. Una política que nadie recuerda suele tener un problema de redacción o de difusión, y los dos se arreglan.' },
    { pregunta: '¿Qué le dice más al equipo: lo que la gerencia firma o lo que pregunta los lunes?', respuesta: 'Lo que pregunta. Si solo pregunta cuántas unidades salieron, esa es la política que todos aprenden.' },
  ],
  objetivos: [
    'Distinguir una política que orienta de una que decora.',
    'Decir qué exige la norma colombiana sobre la política y la alta dirección.',
    'Escribir un objetivo de calidad con cifra, fecha, responsable y recursos.',
    'Unir la política con el trabajo de una persona concreta.',
  ],
  conceptos: [
    { icono: 'Flag', termino: 'Política de calidad', definicion: 'Declaración de la alta dirección sobre lo que la empresa busca y promete en calidad [1,2].' },
    { icono: 'Target', termino: 'Objetivo de calidad', definicion: 'Resultado concreto que se quiere alcanzar y que viene de la política [1,3].' },
    { icono: 'Users', termino: 'Alta dirección', definicion: 'Persona o grupo que dirige la empresa al más alto nivel y tiene la autoridad para mover recursos [1].' },
    { icono: 'Gauge', termino: 'Indicador', definicion: 'Dato que muestra si el objetivo se acerca o se aleja.' },
  ],
  mapa: {
    centro: 'De la pared al trabajo',
    ramas: [
      { titulo: 'Política', icono: 'Flag', nodos: ['Clara', 'Propia', 'Firmada por la alta dirección'] },
      { titulo: 'Objetivos', icono: 'Target', nodos: ['Cifra y fecha', 'Responsable', 'Recursos'] },
      { titulo: 'Lo que no se delega', icono: 'Users', nodos: ['Dar el ejemplo', 'Asignar recursos', 'Preguntar por la calidad'] },
      { titulo: 'La prueba', icono: 'CheckCircle2', nodos: ['Alguien de planta la explica', 'Puede decir qué hace por ella'] },
    ],
  },
  secciones: [
    {
      titulo: '¿Quién falló en la respuesta?',
      parrafos: [
        'Leidy contestó con sinceridad. Dijo lo que sabía: que había un cuadro. Si algo falló, fue mucho antes de ese día. Nadie se sentó con ella a unir la frase de la pared con la tapa del frasco.',
        'ICH Q10 pone esa tarea en manos de la alta dirección. Le pide establecer la política, comunicarla y asegurarse de que se **entienda en todos los niveles** de la empresa [1]. Fíjate en el verbo. Entender, no recitar. Una persona puede repetir la política de memoria y no saber qué hacer distinto por ella. Y puede no recordar una sola palabra y cumplirla todos los días.',
        '¿Por qué importa tanto quien dirige? Porque tiene lo que nadie más tiene: decide en qué se gasta, a quién se contrata y qué se aplaza. Quien opera la tapadora puede darse cuenta de que está fallando y avisar. Comprar otra le toca a la gerencia.',
      ],
    },
    {
      titulo: 'Una política que dice algo',
      parrafos: [
        'Lee estas dos. La primera: «Somos una empresa líder comprometida con la excelencia y la satisfacción del cliente». La segunda: «Fabricamos gotas que una familia pueda usar con tranquilidad. Cumplimos la norma sanitaria, detenemos el proceso cuando hay una duda y corregimos la causa, no solo el frasco».',
        'La primera le sirve a un banco, a un hotel o a una ferretería. La segunda **solo le sirve a este laboratorio**. Y le dice algo muy concreto a Leidy: si hay una duda, puedes parar. Escribir así no es un asunto de estilo. Una frase que no permite tomar ninguna decisión no orienta a nadie.',
        '¿Qué debería tener? Según Q10, la intención general de la empresa en calidad, el compromiso de cumplir los requisitos y la disposición a mejorar. También recomienda revisarla cada cierto tiempo, para ver si todavía dice lo correcto [1].',
        'Un consejo de oficio: no la escribas a solas. Junta a alguien de planta, alguien de laboratorio, alguien de ventas, y pregúntales qué les prometemos a los pacientes y qué no haríamos nunca, aunque nos presionen. De esas respuestas sale una política con vida propia. La dirección la firma después, porque es suya. Pero quien ayudó a escribirla ya no necesita que se la expliquen.',
        'La edición de 2026 de ISO 9001 empuja en la misma dirección. Según lo que la ISO publica sobre ella, la política queda atada de forma más clara al **contexto** y al rumbo de la empresa [4]. En palabras sencillas: la política tiene que parecerse a ti. Si la copiaste de otra compañía, se nota.',
      ],
    },
    {
      titulo: 'Lo que aquí es obligatorio',
      parrafos: [
        'Hasta ahora hablamos de recomendaciones. ¿Qué dice la norma colombiana para quien fabrica medicamentos? La Resolución 1160 define la política de calidad como la orientación e intención de la empresa, expresada y autorizada **por la alta dirección** [2]. Y hace responsable a esa dirección de lograr que los productos sirvan para lo que son, cumplan su registro y no pongan en riesgo a los pacientes [2].',
        'La guía de inspección convierte eso en preguntas. ¿La política está definida? ¿Está documentada? ¿Hay registros que muestren que **se difundió**? Este último punto se califica como crítico, el nivel más alto [2]. Un detalle para no confundirse: el registro prueba que hubo difusión, y no prueba que se entendió. Para eso hay que preguntarle a alguien, como le preguntaron a Leidy.',
        'Esa responsabilidad **no se queda en la puerta**. La norma dice que lograr la calidad necesita el compromiso del personal de todos los departamentos y niveles, y también el de los proveedores y distribuidores [2]. Si la transportadora deja las cajas al sol, la política también se incumplió, aunque el camión no sea tuyo.',
        'Hay algo más que la dirección no puede delegar por completo: los recursos. La norma pide personal suficiente y calificado, capacitación, y comprobar en la práctica que esa capacitación sirvió [2]. Un jefe de calidad puede pedir gente. Quien la aprueba es la dirección.',
      ],
    },
    {
      titulo: 'Objetivos que se puedan cumplir',
      parrafos: [
        'La política dice hacia dónde. Los objetivos dicen **cuánto, cuándo y quién**. Q10 pide que se alineen con la política, que se comuniquen, que tengan recursos y capacitación, y que se midan con indicadores que alguien revise y use [1].',
        '«Mejorar la calidad del envasado» es un deseo. «Bajar los frascos mal cerrados del 7,5 al 3 por ciento antes de junio; responsable, la jefatura de envasado; recurso, cambiar los cabezales de la tapadora» es un objetivo. Puedes saber si se cumplió. Y si no se cumple, puedes saber por qué.',
        '¿Todo tiene que ser un porcentaje? No. El grupo de expertos que orienta las auditorías de ISO 9001 aclara que un objetivo debe poder **medirse y comprobarse**, y que eso no siempre significa ponerle una cifra. A veces basta con poder contestar sí o no, con evidencia [3]. «Tener calificado el nuevo almacén en agosto» es un buen ejemplo.',
        'Ese mismo grupo recomienda seguir el hilo: del objetivo grande de la empresa al de cada área, y de ahí a una tarea [3]. Si el hilo se rompe en algún punto, lo que sigue queda flotando. Haz la prueba con un objetivo de tu área: súbelo hasta la política y bájalo hasta la persona que lo cumple.',
        '¿Y si llega junio y vamos en cinco, no en tres? Eso no es un fracaso, es información. Pregunta qué cambió, qué faltó, si la meta estaba bien puesta. Lo que no conviene es correr la fecha en silencio ni buscar a quién culpar. Donde el dato malo se castiga, el próximo dato llega maquillado. Y con datos maquillados nadie puede dirigir.',
        'Y pocos, por favor. Con veinte objetivos nadie sabe cuál va primero. Con tres, todos.',
      ],
    },
    {
      titulo: 'Lo que la dirección hace cuando nadie mira',
      parrafos: [
        'Un estudio sobre fabricantes de medicamentos genéricos en Japón encontró algo incómodo. La filosofía de calidad de la empresa era muy conocida. Pero **no se percibía igual** según el cargo, y muchos consideraban que los recursos no se repartían de forma adecuada [6]. Es decir, el mensaje llegó. El respaldo, no tanto.',
        'En los hospitales pasa algo parecido. Una revisión de estudios sobre ISO 9001 en ese sector encontró dos ayudas que se repiten: el compromiso de la dirección y la participación del personal. Entre las barreras están la falta de dinero y la resistencia al cambio [7].',
        'La ISO también puso ahí el acento en 2026: pide más de la dirección en **cultura de calidad y comportamiento ético** [4,5]. ¿Qué significa eso un martes cualquiera? Que cuando el despacho está atrasado y un lote tiene una duda, el gerente pregunta primero qué encontraron, y después cuándo sale. El equipo aprende la política mirando esa escena. Ningún cuadro le gana.',
        'Fabián lo entendió después de la inspección. No cambió el marco. Empezó a pasar por envasado los lunes con dos preguntas: «¿Qué los hizo parar la semana pasada?» y «¿Qué necesitan de mí?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'El hilo que une la gerencia con la mesa de envasado',
      alt: 'Una frase de la política baja a un objetivo con cifra y fecha, a un recurso aprobado, a la tarea de Leidy y a un indicador semanal.',
      nodos: [
        { icono: 'Flag', titulo: 'Política', efecto: 'Lo que prometemos', texto: '«Gotas que una familia pueda usar con tranquilidad».', tono: 'normal' },
        { icono: 'Target', titulo: 'Objetivo', efecto: 'Cuánto y cuándo', texto: 'Frascos mal cerrados: del 7,5 % al 3 % antes de junio.', tono: 'normal' },
        { icono: 'Wrench', titulo: 'Recurso', efecto: 'Lo que aprueba la dirección', texto: 'Cabezales nuevos y dos horas de capacitación por turno.', tono: 'alerta' },
        { icono: 'Hand', titulo: 'Tarea', efecto: 'Lo que hace Leidy', texto: 'Prueba el cierre cada media hora y detiene la línea si hay duda.', tono: 'normal' },
        { icono: 'LineChart', titulo: 'Indicador', efecto: 'Lo que se mira el lunes', texto: 'Frascos mal cerrados por turno, en el tablero de la línea.', tono: 'bien' },
      ],
      resultado: 'Si falta un eslabón, el objetivo se queda en papel. El que más se olvida es el recurso.',
      fuente: 'ejemplo nuestro, con las recomendaciones de ICH Q10 [1] y del grupo de auditoría de ISO 9001 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Tres documentos hablan de la dirección',
      alt: 'La Resolución 1160 obliga a definir y difundir la política; ICH Q10 recomienda que se entienda y se revise; ISO 9001 es voluntaria.',
      columnas: ['Pregunta', 'Resolución 1160 (obliga a quien fabrica)', 'ICH Q10 (recomienda)', 'ISO 9001:2026 (voluntaria)'],
      filas: [
        ['¿Quién fija la política?', 'La alta dirección la autoriza', 'La alta dirección la establece', 'La alta dirección, unida al rumbo de la empresa'],
        ['¿Hay que comunicarla?', '**Sí**, y dejar registros de su difusión', 'Sí, y que se entienda en todos los niveles', 'Consulta el texto de la norma'],
        ['¿Pide objetivos?', 'Habla de un objetivo de calidad y hace responsable a la dirección', 'Sí, alineados con la política, con recursos e indicadores', 'Tiene que poder comprobarse si se cumplen'],
        ['¿Qué añade?', 'Personal suficiente y capacitación comprobada', 'Revisar la política cada cierto tiempo', 'Más acento en cultura de calidad y ética'],
      ],
      nota: 'La columna de ISO resume lo que la organización publica de forma abierta. No reemplaza el texto de la norma.',
      fuente: 'comparación nuestra [1,2,3,4,5].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Es un objetivo o un deseo?',
      alt: 'Cuatro preguntas seguidas: si se puede comprobar, si tiene fecha y responsable, si tiene recursos y si alguien va a mirar el avance.',
      preguntas: [
        { pregunta: '¿Podrías demostrar que se cumplió?', respuestas: [
          { cuando: 'No', hacer: 'Es un deseo. Cambia «mejorar» por un resultado que se pueda ver.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene fecha y un responsable con nombre?', respuestas: [
          { cuando: 'No', hacer: 'Agrégalos. «Entre todos» suele terminar en nadie.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Vas bien.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene el tiempo, la gente o el dinero que necesita?', respuestas: [
          { cuando: 'No', hacer: 'Llévalo a la dirección antes de anunciarlo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Falta la última.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Alguien va a mirar el avance y decidir con él?', respuestas: [
          { cuando: 'No', hacer: 'Define cuándo se mira y quién decide.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Es un objetivo. Cuéntaselo a quien lo va a cumplir.', tono: 'bien' },
        ] },
      ],
      fuente: 'filtro nuestro, basado en ICH Q10, sección 2.3 [1].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'La prueba del nombre tapado',
      texto: 'Tapa el nombre de la empresa en tu política y muéstrasela a alguien de afuera. Si no puede decir **a qué se dedican**, reescríbela.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: [1, 2],
      pregunta: 'Un laboratorio tiene las firmas de todo el personal en la lista de difusión de la política. ¿Qué demuestra esa lista?',
      opciones: [
        { texto: 'Que la política se entiende, y no hace falta nada más.', correcta: false, retro: 'Una firma muestra que alguien asistió o recibió el documento. Entender es otra cosa.' },
        { texto: 'Que se difundió; falta comprobar que la gente la entiende.', correcta: true, retro: 'Eso es. El registro es obligatorio y necesario [2]. La comprensión se verifica hablando con las personas.' },
        { texto: 'Que no sirve, porque lo que cuenta es solo la práctica.', correcta: false, retro: 'La práctica cuenta mucho, pero la norma pide el registro de difusión y lo califica como crítico [2].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cuál de estos objetivos está listo para firmarse?',
      opciones: [
        { texto: 'Aumentar la conciencia de calidad de todo el personal este año.', correcta: false, retro: '¿Cómo sabrías que se cumplió? Falta un resultado que se pueda comprobar y alguien que responda.' },
        { texto: 'Reducir las devoluciones a cero desde la semana próxima, entre todos.', correcta: false, retro: 'Tiene cifra y fecha, pero nadie responde y no dice con qué recursos. Además, cero en una semana invita a esconder los casos.' },
        { texto: 'Tener calificada la nevera nueva el 30 de mayo, a cargo de mantenimiento.', correcta: true, retro: 'Se puede comprobar con un sí o un no, tiene fecha y responsable. No necesita un porcentaje [3].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Empieza por el principio', texto: 'Si en tu empresa apenas van a organizar la calidad, este artículo te propone un orden para los primeros pasos.', boton: 'Leer cómo empezar', ruta: '/articulos/como-empezar-en-gestion-de-calidad' },
    { titulo: 'Decide como lo haría la dirección', texto: 'En cada pregunta del examen hay una decisión con recursos, tiempo y pacientes de por medio. Mira qué escogerías.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Fabián reescribe un objetivo',
    enunciado: 'El objetivo del año decía: «Garantizar la excelencia en el envasado». En una semana normal se revisan 240 frascos y 18 quedan mal cerrados. La jefa de envasado explica que los cabezales de la tapadora están gastados. Fabián se sienta con ella y con Leidy a escribirlo de nuevo.',
    pasos: [
      { titulo: 'Saber de dónde se parte', accion: 'Divide 18 entre 240: son **7,5 de cada 100 frascos**.', porque: 'Sin punto de partida, cualquier meta se pone a ciegas.' },
      { titulo: 'Escoger una meta posible', accion: 'Leidy recuerda que con los cabezales nuevos de la otra línea fallan unos 7 frascos. Ponen **3 de cada 100**.', porque: 'Quien hace el trabajo sabe qué es alcanzable. Preguntarle también es liderazgo.' },
      { titulo: 'Ponerle nombre, fecha y recurso', accion: 'Responsable: la jefatura de envasado. Fecha: 30 de junio. Recurso: cabezales y capacitación, **aprobados ese mismo día**.', porque: 'La guía pide que la dirección dé los recursos para cumplir lo que fija [1].' },
      { titulo: 'Definir cuándo se mira', accion: 'Los lunes, en la línea, con el dato de la semana. Si sube dos semanas seguidas, se para a buscar la causa.', porque: 'Un indicador que nadie usa para decidir es decoración, como el cuadro.' },
    ],
    conclusion: 'El objetivo quedó en una frase que Leidy puede explicar: «Antes de julio, que solo tres de cada cien frascos queden mal cerrados. Para eso nos cambian los cabezales y revisamos el dato los lunes».',
  },
  practica: {
    titulo: 'De la política a la ventanilla', objetivo: [1, 3, 4],
    enunciado: 'El servicio farmacéutico de una clínica de Cali tiene esta política: «Trabajamos con calidad, calidez y compromiso para superar las expectativas». El mes pasado, de 80 fórmulas revisadas, 12 se entregaron sin explicarle al paciente cómo tomar el medicamento. Quienes atienden la ventanilla dicen que no alcanzan: a la hora pico hay una sola persona.',
    preguntas: [
      'Reescribe la política en dos frases que solo le sirvan a este servicio.',
      'Escribe un objetivo que salga de ella, con cifra, fecha, responsable y recurso.',
      '¿Qué le tocaría hacer a la dirección y qué a quien atiende la ventanilla?',
    ],
    pistas: [
      'Usa el filtro del nombre tapado.',
      'Doce de ochenta es el punto de partida. Calcúlalo.',
      'Mira la queja sobre la hora pico: ahí está el recurso que falta.',
    ],
    solucion: [
      '**Una política posible:** «Entregamos el medicamento correcto y nos aseguramos de que cada persona sepa cómo tomarlo. Si hay una duda en la fórmula, llamamos antes de entregar».',
      '**Un objetivo posible:** hoy el **15 %** sale sin explicación, porque 12 entre 80 es 0,15. «Bajar ese dato al 5 % antes del 30 de septiembre. Responsable: la dirección técnica. Recurso: una segunda persona en la hora pico».',
      '**La dirección** aprueba la persona adicional, pregunta por el dato y no premia solo la velocidad. **Quien atiende** explica, comprueba que se entendió y avisa cuando no alcanza.',
      'Tu versión puede ser distinta. Revisa tres cosas: que la política no le sirva a un hotel, que el objetivo se pueda comprobar y que el recurso esté escrito.',
    ],
  },
  caso: {
    titulo: 'El bono de fin de mes', objetivo: [2, 4],
    contexto: 'La nueva política del laboratorio de Cali dice: «Detenemos el proceso cuando hay una duda». El mismo mes, el área comercial propone un bono para el turno que más frascos envase. A Leidy le parece bien: necesita el dinero. Fabián tiene que aprobarlo.',
    pregunta: '¿Qué debería hacer Fabián?',
    opciones: [
      { texto: 'Aprobarlo, porque la política ya dejó claro que se puede parar.', correcta: false, retro: 'La política dice una cosa y el bono paga por la contraria. Cuando chocan, casi siempre gana lo que se paga.' },
      { texto: 'Rediseñarlo para que parar por una duda no le cueste a nadie.', correcta: true, retro: 'Exacto. El incentivo también comunica. La dirección responde por que los recursos y las señales vayan en la misma dirección que la política [1,2].' },
      { texto: 'Aprobarlo y pedirle a calidad que revise más frascos al final.', correcta: false, retro: 'Revisar más al final no compensa un incentivo para no parar. La dirección le estaría pasando a otro un problema que ella creó.' },
      { texto: 'Rechazarlo y prohibir todos los incentivos en el área de planta.', correcta: false, retro: 'No hace falta ir tan lejos. Reconocer el buen trabajo sirve, si lo que se reconoce es lo que la política pide.' },
    ],
  },
  errores: [
    { error: 'Copiar la política de otra empresa y cambiar el nombre.', correccion: 'Escribe a quién sirves, qué prometes y qué haces ante una duda. Dos o tres frases bastan.' },
    { error: 'Creer que un objetivo sin porcentaje no vale.', correccion: 'Vale si se puede comprobar. «Calificado en agosto» se contesta con un sí o un no.' },
    { error: 'Anunciar metas sin recursos y pedir compromiso.', correccion: 'Primero se aprueba lo que hace falta. Pedir lo imposible enseña a maquillar los datos.' },
    { error: 'Delegar toda la calidad en el jefe de calidad.', correccion: 'Esa persona coordina. La norma hace responsable a la alta dirección, y pide que participen todos los niveles [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo reconoces una política que solo decora?', respuesta: 'Le sirve a cualquier empresa y no ayuda a tomar ninguna decisión.' },
    { objetivo: 2, pregunta: 'Para un fabricante en Colombia, ¿quién autoriza la política y qué registro hace falta?', respuesta: 'La autoriza la alta dirección. Hacen falta registros que muestren que se difundió.' },
    { objetivo: 3, pregunta: '¿Qué cinco cosas tiene un buen objetivo?', respuesta: 'Un resultado comprobable, una fecha, un responsable, los recursos y un momento para revisar el avance.' },
    { objetivo: 3, pregunta: '¿Todo objetivo necesita una cifra?', respuesta: 'No. Tiene que poder comprobarse. A veces la respuesta es un sí o un no con evidencia.' },
    { objetivo: 4, pregunta: '¿Cómo respondería Leidy ahora a la pregunta de la inspección?', respuesta: 'Podría decir: «Que una familia use las gotas tranquila. Yo pruebo el cierre cada media hora y paro la línea si algo no me convence».' },
  ],
  resumen: [
    'Una buena política **se parece a tu empresa** y ayuda a decidir.',
    'En Colombia, quien fabrica necesita una política **autorizada por la alta dirección** y registros de su difusión.',
    'Un objetivo se puede **comprobar** y tiene fecha, responsable y **recursos**.',
    'El equipo aprende la política viendo **qué pregunta, qué paga y qué aplaza** la dirección.',
  ],
  referencias: [
    Q10('Secciones 2.1 a 2.4 y glosario'),
    R1160('Anexo 1, numerales 1, 1.3, 9.2 y 10.1 a 10.2; Anexo 3, numerales 1.1 a 1.4 y criterios de calificación'),
    APG,
    ISO_PAGINA,
    ISO_FICHA,
    TAKAHASHI_QC,
    BOUKHALDI,
  ],
  keywords: ['política de calidad farmacéutica', 'objetivos de calidad', 'liderazgo ISO 9001:2026', 'alta dirección Resolución 1160', 'ejemplos de política de calidad', 'indicadores de calidad', 'cultura de calidad', 'ICH Q10 responsabilidad de la dirección', 'objetivos medibles', 'gestión de calidad laboratorio'],
};
