/**
 * Quintín y las personas de la práctica y del caso son ficticios, construidos para estudiar.
 *
 * Texto completo: Florentin 2022 (dosis, semividas y desarme), Tasanen 2019 (penfigoide), consenso ADA/EASD 2026.
 * Solo resumen: Golightly 2012, Nabeno 2013, Scheen 2015, Silverii 2020, Cassano 2021, Lajthia 2019, TECOS, SAVOR, CARMELINA, CAROLINA.
 * No se abrieron completas las fichas técnicas europeas.
 *
 * Diferencias entre fuentes:
 *   Corte de filtración para reducir la sitagliptina: 45 en la ficha europea que recoge el vademécum del sitio y 50 en Florentin.
 *   Se escribe el rango, sin escoger.
 *   Las semividas van de unas 3 a más de 200 horas y casi todas se dan una vez al día: Golightly lo explica por la unión a la enzima.
 *   Nabeno sostiene que los contactos adicionales con la enzima pesan más que el enlace covalente. Por eso la lectura no dice que las
 *   covalentes sean más potentes.
 */
import { golightly, tasanen, florentin, nabeno, consenso, lajthia, tecos, carmelina, scheen, savor, silverii, cassano } from './fuentes.mjs';

export default {
  titulo: 'Inhibidores de la DPP-4',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy vamos a un taller de guitarras, porque un hombre que pega madera hizo una pregunta que pocos libros responden bien: si una pastilla se va de la sangre en pocas horas, ¿por qué sigue trabajando todo el día? La respuesta te va a servir para entender a todos los inhibidores de la DPP-4.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar cómo estos medicamentos se agarran a su enzima, por qué unos salen por la orina y otros por la bilis, qué tan lejos llega su efecto, y qué señal de la piel no debes dejar pasar.',
  gancho: {
    titulo: 'La cola seca y la prensa',
    texto: 'Quintín hace guitarras en Pácora. Tiene sesenta y ocho años y toma vildagliptina, una pastilla en la mañana y otra en la noche. En el inserto leyó que el medicamento sale rápido del cuerpo. No le cuadró. «Si a las dos o tres horas ya se va la mitad», te pregunta, «¿quién me cuida el azúcar a mediodía?». Es una pregunta magnífica. Y mientras la hace, se rasca el antebrazo. Lleva dos meses así. «Es el barniz», aclara sin que le preguntes. «Uno se vuelve alérgico al oficio».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional le explica el pastillero a un hombre, sentados a la misma mesa.',
      pie: 'Las buenas preguntas de farmacología también llegan de quien toma el medicamento.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/ampollas-tensas-con-linagliptina.webp', ancho: 750, alto: 677,
      credito: { fuente: 'Almutairi S, Alajmi FM, Albthali SM, et al. Cureus. 2025;17(11):e98011, figura 1', url: 'https://doi.org/10.7759/cureus.98011', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Antebrazo y muñeca con ampollas grandes, llenas de líquido y de paredes firmes.',
      pie: 'Ampollas de un penfigoide en el antebrazo de una persona que tomaba linagliptina. Mira las paredes: son firmes y no se rompen con facilidad. Antes de llegar aquí puede haber semanas de picazón, sin una sola ampolla. Una foto no confirma la causa. Eso lo hacen la biopsia y la historia de los medicamentos.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/penfigoide-al-microscopio-y-con-fluorescencia.webp', ancho: 649, alto: 260,
      credito: { fuente: 'Mai Y, Nishie W, Sato K, et al. Front Immunol. 2018;9:542, figura 1', url: 'https://doi.org/10.3389/fimmu.2018.00542', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran las partes C y D. Se convirtió a formato web.' },
      alt: 'Dos imágenes de piel al microscopio. En la primera, la capa de arriba está despegada de la de abajo. En la segunda, una línea brillante marca el lugar donde se depositaron los anticuerpos.',
      pie: 'La misma enfermedad, por dentro. A la izquierda, la capa superior de la piel se despegó y dejó un espacio: eso es la ampolla. A la derecha, la línea que brilla son anticuerpos pegados justo en esa unión. La persona tomaba un inhibidor de la DPP-4 y las lesiones salieron sobre una quemadura.',
    },
  ],
  activacion: [
    {
      pregunta: '¿Un medicamento deja de actuar cuando desaparece de la sangre?',
      respuesta: 'No siempre. Lo que cuenta es cuánto tiempo sigue pegado a su diana. Hay moléculas que se van de la sangre y siguen trabajando.',
    },
    {
      pregunta: 'Antes de leer: ¿qué pensarías de una picazón de dos meses en alguien que trabaja con barniz?',
      respuesta: 'Lo más a la mano es la alergia al barniz. Puede ser. Pero antes de cerrar el caso, mira qué medicamentos toma.',
    },
  ],
  objetivos: [
    'Explicar por qué la duración del efecto no depende solo de la semivida.',
    'Comparar la absorción, el desarme y la salida de los distintos inhibidores de la DPP-4.',
    'Justificar por qué su efecto en la glucosa y en el peso tiene un techo.',
    'Escoger qué revisar según el riñón, el hígado y el corazón.',
    'Reconocer las reacciones raras que obligan a consultar.',
  ],
  conceptos: [
    { icono: 'Wrench', termino: 'DPP-4', definicion: 'Una enzima que corta hormonas pequeñas, como el GLP-1 y el GIP, y las deja sin efecto.' },
    { icono: 'Lock', termino: 'Ocupación', definicion: 'La parte de las enzimas que tienen un medicamento pegado. Mientras sea alta, hay efecto.' },
    { icono: 'Timer', termino: 'Semivida', definicion: 'El tiempo que tarda la sangre en quedar con la mitad del medicamento. En este grupo va de unas 3 a más de 200 horas [1].' },
    { icono: 'Layers', termino: 'Volumen de distribución', definicion: 'Una idea de cuánto medicamento se va a los tejidos. Si es muy grande, en la sangre queda poco.' },
    { icono: 'Hand', termino: 'Penfigoide ampolloso', definicion: 'Una enfermedad en la que las defensas atacan la unión entre las capas de la piel. Empieza a menudo con picazón [2].' },
  ],
  mapa: {
    centro: 'Inhibir la DPP-4',
    ramas: [
      { titulo: 'Agarre', icono: 'Lock', nodos: ['Enlace fuerte', 'Muchos contactos', 'Dura más que la sangre'] },
      { titulo: 'Techo', icono: 'Gauge', nodos: ['Hormona propia', 'Glucosa: efecto medio', 'Peso: no cambia'] },
      { titulo: 'Salida', icono: 'Route', nodos: ['Orina: ajustar', 'Bilis: linagliptina'] },
      { titulo: 'Señales', icono: 'AlertTriangle', nodos: ['Picazón y ampollas', 'Hinchazón de cara', 'Dolor de abdomen', 'Corazón débil'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un mensaje que se borra solo',
      parrafos: [
        'Imagina un aviso escrito con el dedo en un vidrio empañado. Dura un momento. Así es el **GLP-1**, una hormona que el intestino suelta cuando comes. Le dice al páncreas que libere insulina, y al rato ya no está.',
        'La borra una enzima llamada **DPP-4**. Está en la superficie de muchas células y también suelta en la sangre. Corta los dos primeros eslabones de la cadena, y la hormona deja de encajar en su receptor.',
        'El medicamento de Quintín bloquea esa enzima. El aviso no se escribe más grande. Solo tarda más en borrarse. El nivel de hormona activa aumenta al doble, más o menos [3].',
        'Hasta aquí, nada raro. Lo interesante es cómo se agarra.',
      ],
    },
    {
      titulo: 'La respuesta para el que pega madera',
      parrafos: [
        'Quintín sabe algo que te ayuda a explicarlo. Cuando pega dos tapas de una guitarra, unta la cola, aprieta la prensa y se va. **Lo que sostiene la madera no es su mano, es la unión.**',
        'Con estos medicamentos pasa igual. La vildagliptina y la saxagliptina forman un enlace químico con un punto exacto de la enzima. Las otras no forman ese enlace, pero la tocan por muchos lados a la vez. Y esos contactos extra pueden sostenerla incluso mejor [4].',
        'Por eso la semivida engaña. En este grupo va desde unas tres horas hasta más de doscientas. Es una diferencia enorme. Y sin embargo, casi todas se toman **una vez al día** [1]. Si el efecto dependiera solo de lo que queda en la sangre, eso sería imposible.',
        'La vildagliptina es la excepción: suele ir en dos tomas. Su unión también dura más que su paso por la sangre, pero no lo suficiente para que una sola toma cubra el día completo con tranquilidad.',
        'Así que la respuesta para él es esta: a mediodía la pastilla ya se está yendo de la sangre, pero la prensa sigue puesta. La de la noche la vuelve a apretar.',
        'De ahí sale un consejo práctico. Si alguien olvida una toma, no hace falta correr ni doblar la siguiente. Se continúa con el horario de siempre.',
      ],
    },
    {
      titulo: 'El techo: por qué no hace adelgazar',
      parrafos: [
        'Vamos con algo que la gente pregunta mucho. Si la semaglutida y la gliptina trabajan con la misma hormona, ¿por qué una hace perder peso y la otra no?',
        'Por la cantidad. La gliptina cuida la hormona **propia**. Y del propio hay lo que hay. Si el intestino suelta un poco, conservas un poco. En cambio, un agonista inyectado llega en una cantidad que el intestino nunca produce, y no se deja cortar por la enzima.',
        'Ese techo se nota en los resultados. El consenso le da al grupo una eficacia **intermedia**, sin cambio de peso y con bajo riesgo de hipoglucemia cuando va solo [5].',
        'También explica por qué no tiene sentido usarlos juntos. Si ya hay un agonista que la enzima no puede cortar, bloquear la enzima agrega casi nada. En una serie de dieciocho personas que recibieron los dos, el resultado fue parecido al de uno solo [6]. Son dos pagos por un mismo trabajo.',
        '¿Y el corazón? Con la sitagliptina y la linagliptina, los grandes ensayos mostraron que no hacen daño, y que tampoco protegen [7,8]. Eso no las vuelve malas. Las vuelve una herramienta con un oficio concreto: bajar la glucosa sin sustos.',
      ],
    },
    {
      titulo: 'Cinco parientes, distintas puertas',
      parrafos: [
        'Se parecen por fuera. Por dentro, cada una viaja a su manera. Y ahí está lo que tú revisas.',
        'La **sitagliptina** sale casi entera por la orina. La vildagliptina, la saxagliptina y la alogliptina también dependen del riñón. Cuando la filtración baja, su nivel sube, y por eso se ajusta la dosis [9]. Con la sitagliptina, la dosis va a la mitad cuando la filtración baja de 45 o de 50, según la fuente. Con menos de 30, va a la cuarta parte [3].',
        'La **linagliptina** es la rara. Del comprimido se absorbe apenas un tercio. Lo poco que entra se pega a su enzima en los tejidos, por todo el cuerpo [1]. Y sale por la bilis. Por eso el riñón casi no cuenta, y no se ajusta [9].',
        'La **saxagliptina** es la única del grupo que depende mucho del hígado. La transforma la enzima CYP3A4 en un pedazo que también trabaja. Ese pedazo ayuda a que una sola toma alcance para el día. Si otro medicamento frena la enzima, la dosis se baja [3].',
        'Y tiene otra historia. En un ensayo con más de dieciséis mil personas, las hospitalizaciones por insuficiencia cardíaca pasaron de casi tres a tres y media de cada cien [10]. Parece poco. Pero en alguien con el corazón débil, hay opciones que no tienen esa señal.',
        'La vildagliptina pide mirar el hígado. No se recomienda si hay enfermedad hepática, o si las transaminasas pasan de tres veces el límite normal [3].',
      ],
    },
    {
      titulo: 'Una enzima que hace más cosas',
      parrafos: [
        'La DPP-4 no nació para molestar a las hormonas del azúcar. Corta otras sustancias, y participa en las defensas. Si la bloqueas, puede haber efectos lejos del páncreas. Son raros. Vale la pena conocerlos.',
        'El primero es en la **piel**. El penfigoide ampolloso es una enfermedad en la que las defensas despegan las capas de la piel. Al juntar ciento treinta y ocho ensayos, quienes tomaban un inhibidor de la DPP-4 tuvieron unas cuatro veces más probabilidad de presentarlo. Aun así fueron pocos casos: diecisiete entre más de sesenta mil personas [11].',
        'Lo traicionero es el comienzo. Puede empezar con **meses de picazón**, sin ampollas, y mucho después de iniciar el medicamento [2]. La persona culpa al jabón, al calor o al oficio.',
        'El segundo es la **hinchazón de la cara o la lengua**. La DPP-4 ayuda a destruir unas sustancias que hinchan los tejidos. Otra enzima hace lo mismo: la que bloquean el enalapril y sus parientes. Si se frenan las dos a la vez, el riesgo sube. Con la gliptina sola, los datos no muestran un aumento claro [12].',
        'Y hay un tercero: un **dolor fuerte de abdomen** que no cede puede ser una pancreatitis. Si se sospecha, el medicamento se suspende y se busca atención [5].',
      ],
    },
    {
      titulo: 'No era el barniz',
      parrafos: [
        'Quintín ya entendió lo de la prensa. Está feliz. Pero tú sigues mirando su brazo.',
        'Le pides que te muestre. No hay ampollas. Hay marcas de rascado y unas ronchas rojas. Le preguntas cuándo empezó. Hace dos meses. ¿Y la vildagliptina? Hace ocho. ¿El barniz? «Toda la vida». Ahí se queda callado. Lleva cuarenta años con el mismo barniz, y nunca le había picado así.',
        'No le dices que es el medicamento, porque no lo sabes. Le dices algo más útil: una picazón de dos meses, en alguien que toma esta pastilla, merece que la vea un médico **antes de que haya ampollas**. Le pides que no la suspenda sin hablar con quien la formula, y que consulte esta semana. Si salen ampollas o heridas en la boca, va ese mismo día. Escribes las dos fechas en una hoja.',
        'La dermatóloga le tomó una biopsia. Era un penfigoide en su comienzo. El médico le cambió la gliptina por un medicamento de otro grupo, y empezó el tratamiento de la piel. Tú hiciste el reporte de la reacción adversa.',
        'En los ensayos, esto le pasó a muy poca gente [11]. Justo por eso cuesta sospecharlo. Tres meses después te invita al taller. Hay una guitarra recién pegada, con la prensa puesta. «Mire», te dice, «yo ya me fui y ella sigue trabajando».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'Un día de Quintín, visto desde la enzima',
      alt: 'Línea de tiempo de un día con vildagliptina en dos tomas. La sangre se vacía en pocas horas, pero la enzima sigue bloqueada un rato más. La toma de la noche renueva el bloqueo.',
      hitos: [
        { cuando: 'Mañana', titulo: 'Primera toma', texto: 'Se absorbe y encuentra la enzima.', tono: 'bien' },
        { cuando: 'Dos o tres horas después', titulo: 'La sangre se vacía', texto: 'Queda cerca de la mitad del medicamento circulando.', tono: 'normal' },
        { cuando: 'Mediodía', titulo: 'La unión sigue', texto: 'Hay poco en la sangre, pero la enzima continúa ocupada.', tono: 'bien' },
        { cuando: 'Noche', titulo: 'Segunda toma', texto: 'Vuelve a ocupar las enzimas que se fueron soltando.', tono: 'bien' },
      ],
      nota: 'Es un dibujo de la idea, no una medición. Las horas exactas cambian con cada medicamento.',
      fuente: 'Elaborado con las referencias [1,4].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Cinco inhibidores, cinco viajes',
      alt: 'Tabla de cinco inhibidores de la DPP-4. Solo la linagliptina sale por la bilis y no se ajusta. Las demás dependen del riñón. La saxagliptina además depende de una enzima del hígado y tiene la señal de insuficiencia cardíaca.',
      columnas: ['Medicamento', '¿Cómo se agarra?', 'Salida', 'Qué revisar'],
      filas: [
        ['Sitagliptina', 'Muchos contactos', 'Orina', 'Mitad con filtración menor de 45 a 50; cuarta parte con menos de 30'],
        ['Vildagliptina', 'Enlace covalente', 'Se desarma y sale por la orina', 'Hígado sano y filtración; dos tomas al día'],
        ['Saxagliptina', 'Enlace covalente', 'Hígado y orina', 'Corazón débil, frenos de la CYP3A4, filtración'],
        ['Alogliptina', 'Muchos contactos', 'Orina', 'Filtración'],
        ['Linagliptina', 'Muchos contactos', 'Bilis', 'No se ajusta por el riñón'],
      ],
      nota: 'Las dosis exactas están en el inserto de cada producto.',
      fuente: 'Elaborada con las referencias [1,3,4,9,10].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Toma una gliptina y algo no está bien',
      alt: 'Diagrama para decidir. Hinchazón de cara o lengua, o dolor fuerte de abdomen: urgencias. Ampollas: valoración el mismo día. Picazón de semanas sin causa clara: cita médica esta semana, con la lista de medicamentos.',
      preguntas: [
        { pregunta: '¿Se le hincha la cara, los labios o la lengua, o tiene un dolor de abdomen fuerte que no cede?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias, con la lista de medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira la piel.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hay ampollas o heridas en la boca?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica el mismo día.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pregunta por la picazón.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Lleva semanas con picazón que no tiene una causa clara?', respuestas: [
          { cuando: 'Sí', hacer: 'Cita esta semana. No suspende sin hablar con quien la formula.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue igual y ya sabe qué señales vigilar.', tono: 'bien' },
        ] },
      ],
      nota: 'Orienta la conversación en la farmacia. No reemplaza el diagnóstico.',
      fuente: 'Elaborado con las referencias [2,5,12].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'Cuida lo propio, no agrega',
      texto: 'Un inhibidor de la DPP-4 alarga la vida del GLP-1 que la persona produce. Con un agonista de GLP-1 al lado, ya no tiene trabajo: no se usan juntos.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un medicamento tiene una semivida de dos horas y su efecto dura mucho más. ¿Cuál es la mejor explicación?',
      opciones: [
        { texto: 'Que el inserto trae mal la semivida del medicamento', correcta: false, retro: 'El dato puede ser perfecto. La semivida mide la sangre, no la diana.' },
        { texto: 'Que el intestino lo sigue absorbiendo durante la noche', correcta: false, retro: 'Eso pasa con algunas formas de liberación prolongada. No es lo que explica a este grupo.' },
        { texto: 'Que sigue unido a su enzima cuando ya salió de la sangre', correcta: true, retro: 'Exacto. Es la prensa que sigue apretando aunque la mano se haya ido.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer con insuficiencia cardíaca y filtración de 25 necesita un inhibidor de la DPP-4. ¿Cuál revisión cuadra mejor?',
      opciones: [
        { texto: 'Linagliptina: no se ajusta y no mostró daño en el corazón', correcta: true, retro: 'Correcto. Sale por la bilis, y su gran ensayo no mostró aumento de eventos. La decisión es de quien formula.' },
        { texto: 'Saxagliptina: el hígado la transforma y el riñón no cuenta', correcta: false, retro: 'El riñón sí cuenta, y es la que tiene la señal de insuficiencia cardíaca.' },
        { texto: 'Sitagliptina: a dosis completa, porque es la más estudiada', correcta: false, retro: 'Se podría usar, pero con una filtración de 25 va a la cuarta parte de la dosis.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: '¿Por qué la pareja de una gliptina con enalapril merece una pregunta sobre hinchazón?',
      opciones: [
        { texto: 'Porque el enalapril acelera la salida de la gliptina', correcta: false, retro: 'No es un problema de cantidad en la sangre. Es de dos enzimas que hacen un trabajo parecido.' },
        { texto: 'Porque entre los dos frenan la limpieza de lo que hincha', correcta: true, retro: 'Eso es. Cada uno bloquea una enzima que destruye esas sustancias.' },
        { texto: 'Porque los dos suben el azúcar y retienen líquido', correcta: false, retro: 'Ninguno de los dos hace eso. La hinchazón de la cara tiene otro origen.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Verifica la dosis de la sitagliptina',
      texto: 'Busca en la monografía los cortes de filtración y compáralos con lo que acabas de leer.',
      boton: 'Consultar la sitagliptina', ruta: '/vademecum/sitagliptina',
    },
    {
      titulo: 'Practica cómo se reporta una sospecha',
      texto: 'Responde el examen de farmacovigilancia y comprueba qué datos harían útil el reporte de Quintín.',
      boton: 'Ir al examen de farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Tres cambios en una sola fórmula',
    enunciado: 'Un hombre de 73 años toma sitagliptina 100 mg. Su filtración bajó de 58 a 41. Le acaban de agregar enalapril, y su hija pregunta si «esa pastillita del azúcar» también le ayuda a bajar la barriga.',
    pasos: [
      { titulo: 'Riñón', accion: 'Comparas 41 con el corte, que está entre 45 y 50.', porque: 'La sitagliptina sale por la orina. Con esa filtración, la dosis baja a la mitad: 50 mg [3].' },
      { titulo: 'Compañía', accion: 'Le explicas qué es la hinchazón de labios o lengua y que obliga a ir a urgencias.', porque: 'La pareja con enalapril aumenta un riesgo raro [12]. No hay que quitar ninguno de los dos por adelantado.' },
      { titulo: 'Expectativa', accion: 'Le dices a la hija que no cambia el peso.', porque: 'Conserva la hormona propia, y esa cantidad no alcanza para quitar el hambre como un agonista.' },
      { titulo: 'Llamada', accion: 'Informas a quien formula: filtración de 41, dosis actual de 100 mg.', porque: 'El ajuste es un dato objetivo. Se comunica con el número y la fecha.' },
    ],
    conclusion: 'Una sola pastilla «suavecita» tenía tres conversaciones pendientes. Ninguna era urgente y todas valían la pena.',
  },
  practica: {
    titulo: 'Adivina cuál es', objetivo: [2, 4],
    enunciado: 'Te describen tres inhibidores de la DPP-4 sin decir el nombre. Uno: se absorbe cerca de un tercio, se reparte por los tejidos y sale por la bilis. Dos: forma un enlace con la enzima, lo transforma la CYP3A4 y se le pregunta a la persona por su corazón. Tres: forma un enlace con la enzima y va dos veces al día.',
    preguntas: [
      '¿Cuáles son?',
      'La persona del número dos empieza un antifúngico que frena la CYP3A4. ¿Qué haces?',
      '¿Cuál no se recomienda si la persona tiene una enfermedad del hígado?',
    ],
    pistas: [
      'Solo una del grupo sale por la bilis.',
      'Si se frena el desarme, el nivel sube.',
      'Piensa en la de Quintín.',
    ],
    solucion: [
      'Linagliptina, saxagliptina y vildagliptina, en ese orden.',
      'Avisas a quien formula: con un freno de la CYP3A4, la dosis de saxagliptina se reduce.',
      'La vildagliptina. Tampoco si las transaminasas pasan de tres veces el límite normal.',
    ],
  },
  caso: {
    titulo: 'La misma hormona, dos veces', objetivo: [3, 5],
    contexto: 'Una mujer toma linagliptina hace un año. Hoy trae una fórmula de dulaglutida semanal. La fórmula no dice qué hacer con la linagliptina. «Mejor las dos, así baja más rápido», dice.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le entregas las dos, porque la fórmula nueva no la prohíbe', correcta: false, retro: 'Que falte la indicación no significa que esté bien. Es una duda que se aclara antes.' },
      { texto: 'Llamas a quien formula, porque juntas casi no suman', correcta: true, retro: 'Correcto. La dulaglutida no se deja cortar por la enzima. La gliptina queda sin trabajo y sigue teniendo riesgos.' },
      { texto: 'Le dices que deje la inyección y conserve la que ya tolera', correcta: false, retro: 'Eso cambia el plan sin consultar. La duda es sobre la linagliptina, y la resuelve quien formula.' },
    ],
  },
  errores: [
    { error: 'Creer que una semivida corta significa un efecto corto.', correccion: 'Con estos medicamentos, el tiempo que siguen unidos a la enzima pesa más que el tiempo en la sangre [1].' },
    { error: 'Usar la dosis completa de sitagliptina porque «es muy segura», sin mirar la filtración.', correccion: 'Con una filtración de 41 va a la mitad. Con menos de 30, a la cuarta parte [3].' },
    { error: 'Atribuir una picazón de meses al jabón o al trabajo sin revisar la lista de medicamentos.', correccion: 'El penfigoide puede empezar solo con picazón [2]. Una pregunta a tiempo evita ampollas.' },
    { error: 'Decir que «no protegen el corazón» como si fueran malas.', correccion: 'En sus ensayos, la sitagliptina y la linagliptina fueron seguras [7,8]. Tienen un lugar cuando importa no causar bajones.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Explica con la prensa de Quintín por qué una toma dura más que su paso por la sangre.', respuesta: 'La mano se va y la prensa sigue apretando. El medicamento sale de la sangre, pero sigue pegado a la enzima.' },
    { objetivo: 2, pregunta: '¿Qué tiene de raro la linagliptina?', respuesta: 'Se absorbe cerca de un tercio, se reparte mucho por los tejidos, sale por la bilis y no se ajusta por el riñón.' },
    { objetivo: 3, pregunta: '¿Por qué una gliptina no baja de peso?', respuesta: 'Porque conserva la hormona propia, que es poca. Un agonista llega en una cantidad mucho mayor.' },
    { objetivo: 4, pregunta: '¿Cuál inhibidor evitarías proponer en una persona con insuficiencia cardíaca, y por qué?', respuesta: 'La saxagliptina, porque en su ensayo hubo más hospitalizaciones por insuficiencia cardíaca.' },
    { objetivo: 5, pregunta: '¿Qué dato hizo dudar del barniz?', respuesta: 'Las fechas: cuarenta años de barniz sin picazón, ocho meses de vildagliptina y dos meses de picazón.' },
  ],
  resumen: [
    'La DPP-4 borra el GLP-1. Al bloquearla, la hormona propia dura más.',
    'El efecto dura lo que dura la unión, no lo que dura en la sangre.',
    'La glucosa baja de forma intermedia, sin cambio de peso y con pocos bajones si va sola.',
    'Casi todas dependen del riñón. La linagliptina sale por la bilis.',
    'Picazón de semanas, ampollas, hinchazón de cara o dolor fuerte de abdomen: se consulta.',
  ],
  keywords: ['inhibidores de la DPP-4', 'sitagliptina', 'linagliptina', 'vildagliptina', 'saxagliptina', 'penfigoide ampolloso', 'enlace covalente', 'semivida', 'incretinas', 'angioedema'],
  referencias: [golightly, tasanen, florentin, nabeno, consenso, lajthia, tecos, carmelina, scheen, savor, silverii, cassano],
};
