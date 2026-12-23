/**
 * Unidad 1, clase 1. Introducción al curso: la droguería, el consejo y la
 * venta en Colombia.
 *
 * Decreto 2200 de 2005, artículos 3, 4, 6, 11, 19 y 20, leídos en la
 * compilación jurídica del INVIMA. Resolución 1896 de 2023, artículo 7.
 * OMS 1998, WHO/DAP/98.13, páginas 3, 6 y 11 del documento escaneado en IRIS.
 * Leídos en el texto completo de PMC: Hindi y otros, 2018, con su figura 2;
 * Aziz y otros, 2018, con su figura 2. Leído en el resumen de PubMed: Vacca y
 * otros, 2011.
 *
 * Gómez y su droguería son ficticios.
 */
import { DEC2200SF, RES1896, OMSAUTO, VACCA, AZIZ, HINDI } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: la droguería, el consejo y la venta en Colombia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Marketing en Droguerías y Farmacias. Aquí vas a estudiar el lugar donde casi todos los medicamentos llegan a la persona: el mostrador. En esta primera clase vas a ver qué es una droguería según la norma colombiana, qué le pide y qué le prohíbe la ley a quien atiende, y por qué vender y aconsejar a la vez genera tensiones. El resto del curso parte de aquí.',
  },
  objetivo: 'Al terminar vas a poder describir la droguería colombiana como establecimiento de salud y como negocio, y las tensiones entre ambos papeles.',
  gancho: {
    titulo: 'La primera semana de Gómez',
    texto: 'Gómez acaba de abrir una droguería en un barrio de Cali. El lunes, un cliente pide amoxicilina para la garganta y no trae fórmula. El miércoles, un visitador le ofrece una bonificación por cada caja que venda de un antigripal. El viernes, una señora le pregunta qué le recomienda para el dolor de rodilla de su esposo. Gómez quiere que el negocio crezca. ¿En cuál de los tres casos puede vender sin pensarlo dos veces?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica con bata explica un pastillero a un grupo de adultos mayores sentados alrededor de una mesa.',
      pie: 'Promover estilos de vida saludables y el uso adecuado de los medicamentos es uno de los objetivos que la norma le asigna al servicio farmacéutico [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/medicamentos-vendidos-sin-formula-en-farmacias-de-punjab.webp', ancho: 684, alto: 384,
      credito: { fuente: 'Aziz MM, Masood I, Yousaf M, et al. PLoS One. 2018;13(3):e0194240, figura 2', url: 'https://doi.org/10.1371/journal.pone.0194240', licencia: 'CC BY 4.0' },
      alt: 'Gráfico circular de los medicamentos vendidos sin fórmula en farmacias de Punjab. Analgésicos 39,3 %, antibióticos 15,2 %, antiinflamatorios 10,9 % y antidiarreicos 9,2 % son las porciones más grandes.',
      pie: 'Medicamentos comprados sin fórmula para automedicarse en farmacias de Punjab, Pakistán. El 15,2 % de lo vendido eran antibióticos [5].',
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/como-ven-pacientes-y-publico-la-farmacia-comunitaria.webp', ancho: 709, alto: 301,
      credito: { fuente: 'Hindi AMK, Schafheutle EI, Jacobs S. Health Expect. 2017;21(2):409–28, figura 2', url: 'https://doi.org/10.1111/hex.12639', licencia: 'CC BY 4.0' },
      alt: 'Mapa de temas con dos ejes: lo que el público sabe de la farmacia, con la percepción del farmacéutico y la supremacía del médico, y sus actitudes hacia los servicios, con facilitadores y barreras.',
      pie: 'Lo que pacientes y público del Reino Unido piensan de la farmacia comunitaria se agrupó en dos grandes temas: lo que saben de ella y su actitud hacia sus servicios [6].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuándo fue la última vez que pediste consejo en una droguería en vez de ir al médico?', respuesta: 'A muchas personas les pasa con frecuencia. Por eso lo que se dice en el mostrador pesa tanto en la salud de la gente.' },
    { pregunta: '¿Crees que quien atiende una droguería puede recomendarte cualquier medicamento?', respuesta: 'No. La norma colombiana le prohíbe recomendar el uso de medicamentos y le pide dar pautas de uso adecuado.' },
  ],
  objetivos: [
    'Describir qué es una droguería según la norma colombiana y quién puede dirigirla.',
    'Distinguir lo que el dispensador debe hacer de lo que tiene prohibido.',
    'Explicar con datos la tensión entre el papel sanitario y el comercial.',
    'Proponer prácticas comerciales que respeten el papel sanitario de la droguería.',
  ],
  conceptos: [
    { icono: 'Building2', termino: 'Establecimiento farmacéutico minorista', definicion: 'Categoría que la norma colombiana reserva para las farmacias-droguerías y las droguerías [1].' },
    { icono: 'ShieldCheck', termino: 'Servicio farmacéutico', definicion: 'Servicio de atención en salud responsable de las actividades técnicas, científicas y administrativas relacionadas con medicamentos y dispositivos médicos [1].' },
    { icono: 'Hand', termino: 'Dispensación', definicion: 'Entrega de medicamentos a un paciente junto con la información sobre su uso adecuado [1].' },
    { icono: 'Tag', termino: 'Venta bajo fórmula médica', definicion: 'Leyenda de la etiqueta que obliga al dispensador a exigir la prescripción [1].' },
  ],
  mapa: {
    centro: 'La droguería en Colombia',
    ramas: [
      { titulo: 'Qué es', icono: 'Building2', nodos: ['Establecimiento minorista', 'Dirección técnica', 'Recepción y dispensación'] },
      { titulo: 'Lo que debe hacer', icono: 'CheckCircle2', nodos: ['Exigir la fórmula', 'Informar el uso', 'Pautas en venta libre'] },
      { titulo: 'Lo que no puede hacer', icono: 'XCircle', nodos: ['Recomendar medicamentos', 'Tener muestras', 'Inducir sustituciones'] },
      { titulo: 'El negocio', icono: 'Percent', nodos: ['Ventas', 'Incentivos prohibidos', 'Necesidad del paciente'] },
      { titulo: 'La realidad', icono: 'AlertTriangle', nodos: ['Antibióticos sin fórmula', 'Pocas preguntas', 'Desconfianza del público'] },
    ],
  },
  secciones: [
    {
      titulo: 'La droguería es un establecimiento de salud',
      parrafos: [
        'Para la norma colombiana, el servicio farmacéutico es un servicio de atención en salud [1]. Se ocupa de los medicamentos y los dispositivos médicos que se usan para promover la salud, prevenir, diagnosticar, tratar y rehabilitar [1].',
        'Cuando ese servicio se presta a través de un establecimiento farmacéutico, se llama independiente [1]. Las farmacias-droguerías y las droguerías son los establecimientos minoristas [1]. Los laboratorios, las agencias de especialidades farmacéuticas y los depósitos de drogas son los mayoristas [1].',
        'La norma también fija objetivos. El servicio debe promover estilos de vida saludables y prevenir los riesgos del uso inadecuado de medicamentos [1]. Debe suministrar los medicamentos e informar a los pacientes sobre su uso adecuado [1]. Vender es parte del trabajo, pero no es el único objetivo que la ley le asigna.',
      ],
    },
    {
      titulo: 'Quién dirige y qué procesos hace',
      parrafos: [
        'La droguería hace dos procesos: recepción y almacenamiento, y dispensación [1]. Su dirección puede estar a cargo de un químico farmacéutico, un tecnólogo en regencia de farmacia, un director de droguería, un farmacéutico licenciado o un expendedor de drogas [1].',
        'La farmacia-droguería suma un tercer proceso: las preparaciones magistrales [1]. Por eso su dirección técnica está a cargo del químico farmacéutico. El tecnólogo en regencia puede dirigirla cuando solo se preparan productos no estériles de uso tópico, como cremas o pomadas [1].',
        'La formación de quien dirige cambia lo que puede decir. Si la dirección de la droguería no está a cargo de un químico farmacéutico ni de un tecnólogo en regencia, la información al paciente se limita a cinco temas [1]. Son el almacenamiento, la reconstitución de medicamentos orales, la medición de la dosis, los cuidados al administrarlos y la importancia de la adherencia [1].',
        'Hay un servicio más que la norma reserva al químico farmacéutico: la atención farmacéutica. Es el seguimiento del tratamiento de un paciente para ayudar al médico a lograr los resultados esperados [1]. Exige contacto directo con el paciente, una entrevista y un perfil farmacoterapéutico [1]. Una droguería que la ofrece tiene algo que vender distinto de un producto.',
      ],
    },
    {
      titulo: 'Lo que la ley le pide al dispensador',
      parrafos: [
        'Dispensar no es solo entregar. La norma define la dispensación como la entrega de medicamentos y la información sobre su uso adecuado [1].',
        'El dispensador debe exigir la prescripción cuando la etiqueta dice «Venta bajo fórmula médica» [1]. Debe verificar que lo que entrega corresponda a lo prescrito y, si ve posibles errores en la fórmula, no dispensar y consultar al prescriptor [1].',
        'También debe informar lo indispensable para que el medicamento funcione. Eso incluye cómo almacenarlo, cómo medir la dosis, las interacciones, los efectos adversos, las contraindicaciones y la importancia de la adherencia [1]. Y debe dar pautas sobre el uso adecuado de los medicamentos de venta libre [1].',
        'Por último, debe recibir la capacitación que ofrecen las entidades oficiales y otros actores del sector, y formarse de manera continua para aumentar sus competencias [1]. Para el dueño de una droguería, formar al equipo no es un gasto opcional. Es una obligación de quien dispensa y es la base del consejo que el público valora.',
      ],
    },
    {
      titulo: 'Lo que la ley le prohíbe',
      parrafos: [
        'La lista de prohibiciones es corta y decisiva para el marketing. El dispensador no puede recomendar a los usuarios la utilización de medicamentos [1]. Tampoco puede tener muestras médicas [1].',
        'No puede inducir al paciente a comprar un medicamento que reemplace o sustituya al prescrito o al solicitado [1]. Y no puede cambiar el principio activo, la concentración, la forma farmacéutica, la frecuencia ni la dosis prescrita [1]. Tampoco puede adulterar la fórmula, dispensar medicamentos alterados o fraudulentos ni violar la reserva que le impone su función [1].',
        'La norma de publicidad agrega un límite. Las promociones de productos de venta libre no pueden consistir en incentivos en dinero o en especie para el consumidor ni para el personal que vende el producto [2]. La bonificación por caja que le ofrecieron a Gómez cae justo ahí.',
      ],
    },
    {
      titulo: 'Vender y aconsejar: la tensión de fondo',
      parrafos: [
        'La Organización Mundial de la Salud lo dijo sin rodeos en 1998. Los farmacéuticos sobreviven comercialmente gracias a la venta de productos, pero esa venta nunca debería ser su foco principal [3]. La selección del producto debe responder a la necesidad del paciente y, cuando haga falta, hay que remitirlo al médico [3].',
        'El mismo documento describe lo que se espera de quien atiende. Debe iniciar el diálogo con el paciente para conocer qué medicamentos usa y hacerle las preguntas clave [3]. Debe dar información objetiva, ayudarle a automedicarse de forma responsable o remitirlo, y guardar la confidencialidad [3]. También debe comprar a proveedores confiables, almacenar bien los productos y supervisar al personal no farmacéutico [3].',
        'En la práctica, la tensión se nota. En Bogotá, un estudio con compradores simulados visitó 263 droguerías. El 80,3 % no cumplió la norma que prohíbe vender antibióticos sin fórmula [4]. Solo el 20,1 % preguntó la edad o los síntomas, y lo hizo para ofrecer otros medicamentos o cambiar el antibiótico [4]. Nadie preguntó por alergias a antibióticos [4]. El incumplimiento fue mayor en las zonas con más necesidades básicas insatisfechas [4]. Cuando había intención de vender, lo más ofrecido fue el genérico, y algunos dispensadores hicieron recomendaciones inadecuadas [4]. Cinco años después de expedida la norma, el cumplimiento seguía siendo mínimo [4].',
        'El fenómeno no es solo colombiano. En Punjab, Pakistán, un estudio observó las ventas de 272 farmacias seleccionadas al azar, y participó el 65,3 % [5]. Cada farmacia vendía en promedio 7,9 medicamentos al día sin fórmula [5]. Los analgésicos y antipiréticos fueron el 39,4 % y los antibióticos, el 15,2 % [5]. Casi la mitad de los compradores pensaba que su enfermedad era demasiado leve para ir al médico, y su fuente de información más común era la publicidad [5].',
      ],
    },
    {
      titulo: 'Cómo ve el público a la farmacia',
      parrafos: [
        'Una revisión sistemática reunió 34 estudios del Reino Unido sobre lo que piensan pacientes y público de la farmacia comunitaria [6]. La farmacia aparecía sobre todo como el lugar donde se entregan y se compran medicamentos [6]. Muchos desconocían los servicios que ofrecía. En una encuesta, solo el 18,2 % conocía la revisión de medicamentos con el farmacéutico y el 8,6 %, el servicio para medicamentos nuevos [6].',
        'La comparación con el médico también pesaba. En la mayoría de las encuestas, el público prefería al médico sin importar el servicio [6]. Pero en una de ellas, el 69 % prefería al farmacéutico para recibir consejo sobre medicamentos, frente al 25 % que prefería al médico [6]. El terreno donde el público reconoce a la farmacia es el consejo sobre el uso de los medicamentos.',
        'En uno de esos estudios, el 48,3 % dijo que su principal motivo para ir era reclamar medicamentos formulados. El 22 % iba a comprar medicamentos y el 17,7 %, otros productos [6]. Solo el 1 % eligió la confianza en el farmacéutico como motivo [6].',
        'Tres estudios mostraron desconfianza hacia los vínculos comerciales y los motivos financieros del farmacéutico [6]. Y el ambiente de tienda no se consideraba ideal para una consulta privada de salud [6]. Esa es la oportunidad del curso: una droguería que aconseja bien se diferencia de la que solo vende.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Los dos establecimientos minoristas',
      alt: 'Tabla que compara la farmacia-droguería y la droguería en quién las dirige y qué procesos hacen.',
      columnas: ['Aspecto', 'Farmacia-droguería', 'Droguería'],
      filas: [
        ['Dirección', 'Químico farmacéutico; tecnólogo en regencia si solo hay preparaciones tópicas no estériles', 'Químico farmacéutico, tecnólogo en regencia, director de droguería, farmacéutico licenciado o expendedor de drogas'],
        ['Procesos', 'Recepción y almacenamiento, dispensación y preparaciones magistrales', 'Recepción y almacenamiento, y dispensación'],
        ['Información al paciente', 'Completa, a cargo de profesionales', 'Limitada a cinco temas si quien dirige no es químico farmacéutico ni tecnólogo en regencia'],
      ],
      fuente: 'Decreto 2200 de 2005, artículos 3 y 11 [1].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Los dos papeles de la droguería',
      alt: 'Esquema con cuatro bloques: establecimiento de salud, negocio, la tensión entre ambos y el límite que fija la ley.',
      nodos: [
        { icono: 'ShieldCheck', titulo: 'Establecimiento de salud', efecto: 'Dispensa e informa', texto: 'Entrega con información sobre el uso adecuado [1].', tono: 'bien' },
        { icono: 'Percent', titulo: 'Negocio', efecto: 'Necesita vender', texto: 'Vive de la venta de productos [3].', tono: 'normal' },
        { icono: 'AlertTriangle', titulo: 'Tensión', efecto: 'Vender más o aconsejar mejor', texto: 'Aparece cuando la venta se vuelve el foco [3].', tono: 'alerta' },
        { icono: 'Gavel', titulo: 'Límite legal', efecto: 'Prohibiciones claras', texto: 'No recomendar, no inducir sustituciones, sin incentivos [1,2].', tono: 'alto' },
      ],
      resultado: 'La droguería que crece de forma sostenible es la que vende lo que la persona necesita.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Tres cosas que el mostrador no puede hacer',
      texto: 'Recomendar el uso de medicamentos, tener muestras médicas e inducir al paciente a cambiar lo que le formularon o lo que pidió. Ningún plan comercial de una droguería puede apoyarse en ellas.',
    },
    {
      tipo: 'grafico', despuesDe: 6, titulo: 'Para qué va el público a la farmacia',
      alt: 'Tres barras de un estudio del Reino Unido. Reclamar medicamentos formulados 48,3 %; comprar medicamentos 22 %; comprar otros productos 17,7 %.',
      eje: 'Porcentaje que lo eligió como motivo principal',
      barras: [
        { etiqueta: 'Reclamar medicamentos formulados', valor: 48.3, rotulo: '48,3 %', tono: 'normal' },
        { etiqueta: 'Comprar medicamentos', valor: 22, rotulo: '22 %', tono: 'normal' },
        { etiqueta: 'Comprar otros productos', valor: 17.7, rotulo: '17,7 %', tono: 'normal' },
      ],
      nota: 'Datos de uno de los estudios incluidos en la revisión. Solo el 1 % eligió la confianza en el farmacéutico como motivo.',
      fuente: 'Hindi y otros, 2018 [6].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Qué procesos hace una droguería según la norma colombiana?',
      opciones: [
        { texto: 'Recepción y almacenamiento, y dispensación.', correcta: true, retro: 'Correcto. Las preparaciones magistrales son de la farmacia-droguería.' },
        { texto: 'Dispensación y preparaciones magistrales estériles de todo tipo.', correcta: false, retro: 'Las preparaciones magistrales corresponden a la farmacia-droguería, no a la droguería.' },
        { texto: 'Solo la venta, sin ningún proceso de salud asociado.', correcta: false, retro: 'La dispensación es un proceso de salud: entrega con información.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Cuál de estas acciones le prohíbe la norma al dispensador?',
      opciones: [
        { texto: 'Dar pautas sobre el uso adecuado de un producto de venta libre.', correcta: false, retro: 'Al contrario: es una de sus obligaciones.' },
        { texto: 'Inducir al cliente a cambiar el medicamento que pidió.', correcta: true, retro: 'Exacto. Inducir una sustitución está prohibido.' },
        { texto: 'Exigir la fórmula de un medicamento de venta bajo fórmula médica.', correcta: false, retro: 'Exigir la fórmula es una obligación, no una prohibición.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué encontró el estudio de compradores simulados en droguerías de Bogotá?',
      opciones: [
        { texto: 'Que ocho de cada diez vendieron antibióticos sin fórmula.', correcta: true, retro: 'Correcto. El 80,3 % no cumplió la norma.' },
        { texto: 'Que casi todas preguntaron por alergias antes de vender un antibiótico.', correcta: false, retro: 'Ninguna droguería preguntó por alergias a antibióticos.' },
        { texto: 'Que el incumplimiento fue igual en todas las zonas de la ciudad.', correcta: false, retro: 'Fue mayor en las zonas con más necesidades básicas insatisfechas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa el uso de antibióticos', texto: 'El antibiótico sin fórmula es la tentación más común del mostrador. Ponte a prueba con el examen de antibióticos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-antibioticos' },
    { titulo: 'Practica con un caso real', texto: 'Revisa el caso clínico de faringoamigdalitis y anota qué preguntas haría un buen dispensador antes de entregar cualquier producto.', boton: 'Ver el caso', ruta: '/casos-clinicos/faringoamigdalitis' },
  ],
  ejemploResuelto: {
    titulo: 'Gómez resuelve su primera semana',
    enunciado: 'Gómez revisa los tres casos con la norma en la mano y decide cómo actuar en cada uno.',
    pasos: [
      { titulo: 'La amoxicilina sin fórmula', accion: 'No la vende. Le explica al cliente que es un medicamento de venta bajo fórmula médica y le sugiere consultar.', porque: 'El dispensador debe exigir la prescripción cuando la etiqueta lo indica [1].' },
      { titulo: 'La bonificación por caja', accion: 'La rechaza y le pide al visitador solo información técnica del producto.', porque: 'La norma prohíbe incentivos en dinero o en especie al personal que vende productos de venta libre [2].' },
      { titulo: 'El dolor de rodilla', accion: 'No recomienda un medicamento. Pregunta desde cuándo duele, si hubo golpe y qué toma el esposo, y le sugiere una valoración médica.', porque: 'El dispensador no puede recomendar el uso de medicamentos, y la OMS pide remitir al médico cuando haga falta [1,3].' },
      { titulo: 'Lo que sí puede ofrecer', accion: 'Ofrece información de uso adecuado de los productos de venta libre que el cliente ya eligió.', porque: 'Dar pautas sobre el uso adecuado de la venta libre es una obligación del dispensador [1].' },
    ],
    conclusion: 'Gómez vende menos esa semana, pero construye la confianza que la mayoría del público no siente hacia las farmacias.',
  },
  practica: {
    titulo: 'El plan del nuevo administrador',
    objetivo: [2, 4],
    enunciado: 'Un administrador propone tres ideas para subir las ventas de una droguería: pagar al personal un bono por cada antigripal vendido, recibir muestras médicas para regalar a los clientes frecuentes y capacitar al equipo en preguntas básicas antes de entregar productos de venta libre.',
    preguntas: [
      '¿Cuál de las tres ideas puede aplicarse sin problemas?',
      '¿Por qué no puede aplicarse la idea del bono?',
      '¿Qué norma impide la idea de las muestras médicas?',
    ],
    pistas: [
      'Piensa en las obligaciones del dispensador.',
      'Revisa lo que dice la norma de publicidad sobre incentivos.',
      'Repasa la lista de prohibiciones del dispensador.',
    ],
    solucion: [
      'La capacitación, porque ayuda a cumplir la obligación de dar pautas sobre el uso adecuado de la venta libre [1].',
      'Porque la norma prohíbe incentivos en dinero o en especie para el personal que vende productos de venta libre [2].',
      'El decreto del servicio farmacéutico, que prohíbe al dispensador tener muestras médicas [1].',
    ],
  },
  caso: {
    titulo: 'La señora que pide lo de siempre',
    objetivo: [3, 4],
    contexto: 'Una cliente frecuente pide un antigripal que usa cada vez que se resfría. El laboratorio de otra marca paga a la droguería por ubicar su producto en la vitrina y el auxiliar quiere ofrecérselo en su lugar.',
    pregunta: '¿Qué debería hacer el auxiliar?',
    opciones: [
      { texto: 'Insistir en la otra marca porque deja más margen a la droguería.', correcta: false, retro: 'Inducir a cambiar lo solicitado está prohibido, aunque deje más margen.' },
      { texto: 'Entregarle lo que pidió y darle pautas de uso adecuado.', correcta: true, retro: 'Correcto. Respeta lo solicitado y cumple la obligación de informar.' },
      { texto: 'Decirle que su producto está agotado para vender el otro.', correcta: false, retro: 'Además de inducir una sustitución, engaña a la cliente.' },
    ],
  },
  errores: [
    { error: 'Pensar que la droguería es solo un comercio.', correccion: 'La norma la trata como un establecimiento que presta un servicio de atención en salud [1].' },
    { error: 'Creer que recomendar productos es parte normal de la atención.', correccion: 'El dispensador no puede recomendar el uso de medicamentos; sí debe dar pautas de uso adecuado [1].' },
    { error: 'Aceptar bonificaciones por unidad vendida.', correccion: 'La norma prohíbe incentivos en dinero o en especie al personal que vende productos de venta libre [2].' },
    { error: 'Vender un antibiótico sin fórmula para no perder al cliente.', correccion: 'Es una práctica frecuente, pero la norma obliga a exigir la prescripción [1,4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los dos establecimientos farmacéuticos minoristas?', respuesta: 'La farmacia-droguería y la droguería.' },
    { objetivo: 1, pregunta: '¿Qué proceso hace la farmacia-droguería y no la droguería?', respuesta: 'Las preparaciones magistrales.' },
    { objetivo: 2, pregunta: '¿Qué debe hacer el dispensador si la etiqueta dice venta bajo fórmula médica?', respuesta: 'Exigir la prescripción.' },
    { objetivo: 2, pregunta: 'Nombra dos prohibiciones del dispensador.', respuesta: 'Recomendar el uso de medicamentos y tener muestras médicas. También inducir sustituciones o cambiar lo prescrito.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje de droguerías de Bogotá vendió antibióticos sin fórmula en el estudio de Vacca?', respuesta: 'El 80,3 %.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje del público británico eligió la confianza en el farmacéutico como motivo para ir a la farmacia?', respuesta: 'Solo el 1 %, en uno de los estudios de la revisión.' },
  ],
  resumen: [
    'La droguería es un establecimiento farmacéutico minorista que presta un servicio de atención en salud [1].',
    'El dispensador debe exigir la fórmula, informar el uso adecuado y dar pautas en la venta libre; no puede recomendar medicamentos ni inducir sustituciones [1].',
    'La venta sostiene el negocio, pero no debe ser el foco: la selección del producto responde a la necesidad del paciente [3].',
    'La venta sin fórmula es frecuente y el público desconfía de los motivos comerciales de la farmacia [4,6].',
  ],
  referencias: [DEC2200SF, RES1896, OMSAUTO, VACCA, AZIZ, HINDI],
  keywords: ['droguería en Colombia', 'servicio farmacéutico', 'Decreto 2200 de 2005', 'dispensación', 'prohibiciones del dispensador', 'marketing en droguerías'],
};
