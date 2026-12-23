/**
 * Clase 13. Fuentes leídas en su texto oficial el 22-dic-2026: Resolución 1403 de 2007
 * (artículos 3 a 9, 17 a 19, 22 y 26; Manual, Título I, Capítulo II, numeral 1.1, y Título II,
 * Capítulo II, numerales 3.2, 3.3 y 3.6); Resolución 2955 de 2007 completa; Decreto 780 de 2016
 * (artículos 2.5.3.10.11 y .12); Concepto jurídico de Minsalud de 2016. De Harrabi 2024 y Takase
 * 2022, texto completo.
 *
 * La 1403 nombra los Decretos 2200 de 2005 y 1011 de 2006 y la Resolución 1043 de 2006. El
 * primero se lee hoy en el 780. No se comprobó artículo por artículo el paso de los otros dos,
 * y la clase no lo afirma. La 2955 cambió numerales del manual, no los del sistema de calidad.
 *
 * Cálculos con Takase: 324 / 158.548 = 0,204 % (unos 20 errores detectados por 10.000 fórmulas)
 * y 50 / 114.111 = 0,044 % (unos 4 por 10.000).
 * El caso de Emilse, sus temperaturas y sus formatos son inventados y se dice en cada figura.
 */
import { res1403, res2955, dec780, concepto, harrabi, takase } from './fuentes.mjs';

export default {
  titulo: 'Resolución 1403 de 2007: sistema de gestión de calidad del servicio farmacéutico',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Con esta clase cerramos la unidad de normas, y la dejamos en el lugar más cotidiano: una droguería con una nevera y un cuaderno. La Resolución 1403 pide identificar ocho cosas en un sistema de calidad. Suena a lista de tareas. Vista desde el mostrador, es la forma de descubrir qué no estás viendo.' },
  objetivo: 'El objetivo de esta clase es que conviertas las ocho exigencias de la Resolución 1403 en preguntas útiles para tu servicio, y que sepas si un registro está mostrando la realidad o la está tapando.',
  gancho: {
    titulo: 'La nevera que siempre marcaba cinco',
    texto: 'Emilse es regente y acaba de recibir la dirección de una droguería en Quibdó. Le entregan un manual de calidad de noventa páginas, empastado, y una carpeta con los registros. Abre la de la nevera. Lunes, 5,0. Martes, 5,0. Miércoles, 5,0. Tres meses de cincos, uno por día, con la misma letra. Entonces recuerda algo. El jueves pasado hubo un corte de luz de siete horas en todo el barrio. Busca ese jueves en la hoja. Dice 5,0. En la nevera hay insulina. ¿Qué te dice ese registro? ¿Y qué harías con las insulinas antes de abrir mañana?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Varias personas de un servicio farmacéutico escanean y reciben cajas sobre un mesón.',
      pie: 'La recepción es el primer punto donde un problema se puede detener.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/registrador-de-temperatura-sobre-la-nevera.webp', ancho: 531, alto: 357,
      alt: 'Un aparato negro con una luz roja encendida, puesto sobre un refrigerador blanco y conectado con cables.',
      pie: 'Un registrador de temperatura sobre un refrigerador de vacunas. Es el prototipo de un estudio: mide sin pausa y avisa cuando algo se aparta de lo normal [3]. No necesitas ese aparato para cumplir. Lo que sí muestra es la diferencia entre mirar una vez al día y no dejar de mirar. La norma pide un mecanismo que registre la temperatura; no dice de qué marca.',
      credito: { fuente: 'Harrabi M, Hamdi A, Ouni B, et al. Front Artif Intell. 2024;7:1429602, figura 10', url: 'https://doi.org/10.3389/frai.2024.1429602', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/equipos-automaticos-de-dispensacion.webp', ancho: 708, alto: 658,
      alt: 'Tres equipos: un armario blanco lleno de cajones con dos pantallas, un gabinete negro para polvos y un lector que escanea el código de un cajón.',
      pie: 'Equipos de dispensación de un hospital japonés. En a, el robot que guarda y entrega los medicamentos. En b, el que dosifica polvos. En c, un lector que compara el código del cajón con la fórmula. Antes de instalarlos se detectaban unos veinte errores por cada diez mil fórmulas. Después, unos cuatro [4]. Lo valioso para ti no es el robot. Es que contaban sus errores antes y después.',
      credito: { fuente: 'Takase T, Masumoto N, Shibatani N, et al. J Pharm Health Care Sci. 2022;8:24, figura 1', url: 'https://doi.org/10.1186/s40780-022-00255-w', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: 'Si un registro no tiene un solo dato fuera de lo normal en tres meses, ¿es una buena noticia?', respuesta: 'Quizá. También puede significar que nadie está midiendo, o que nadie se atreve a escribir lo que ve.' },
    { pregunta: '¿Se puede comprar un sistema de gestión de la calidad?', respuesta: 'Se puede comprar un manual. El sistema es lo que tu equipo hace, y la resolución dice que se desarrolla de manera individual en cada servicio.' },
  ],
  objetivos: [
    'Convertir las ocho exigencias del artículo 17 en preguntas para un servicio concreto.',
    'Reconocer un registro que no describe la realidad y actuar sobre el producto.',
    'Elegir un punto de control según el riesgo y decidir qué se mide ahí.',
    'Cerrar una mejora comprobando si funcionó y contándolo a los usuarios.',
  ],
  conceptos: [
    { icono: 'Settings', termino: 'Sistema de gestión de la calidad', definicion: 'En la Resolución 1403, la herramienta que permite dirigir y evaluar el servicio farmacéutico según su calidad y la satisfacción de la gente que atiende [1].' },
    { icono: 'Target', termino: 'Proceso crítico', definicion: 'El que resulta determinante para la calidad del servicio. Si falla, lo demás no alcanza a compensarlo [1].' },
    { icono: 'Eye', termino: 'Punto de control', definicion: 'Lugar del proceso donde se vigila un riesgo muy probable o de gran impacto, con un responsable conocido [1].' },
    { icono: 'Snowflake', termino: 'Cadena de frío', definicion: 'Todo lo que mantiene refrigerado un medicamento, desde que sale de la fábrica hasta que se usa. Se rompe por un solo eslabón.' },
    { icono: 'RefreshCw', termino: 'Mecanismo de ajuste', definicion: 'La forma en que tu servicio corrige los problemas de sus procesos. La norma deja que cada uno escoja su método [1].' },
  ],
  mapa: {
    centro: 'Las ocho cosas del artículo 17',
    ramas: [
      { titulo: 'La gente', icono: 'Users', nodos: ['Quiénes somos', 'A quién servimos', 'Quién nos vende'] },
      { titulo: 'El trabajo', icono: 'Workflow', nodos: ['Procesos propios', 'Cuáles son críticos'] },
      { titulo: 'La vigilancia', icono: 'Eye', nodos: ['Cómo sé que funciona', 'Dónde puede fallar'] },
      { titulo: 'El movimiento', icono: 'RefreshCw', nodos: ['Qué acción tomo', '¿Sirvió?'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un manual perfecto y un registro imposible',
      parrafos: [
        'Una nevera de verdad no marca siempre lo mismo. La abren, la llenan, hace calor. Sube un poco, baja otro poco. Noventa días iguales no describen una nevera buena. Describen una hoja que se llena sin mirar.',
        'Emilse abre entonces el manual. Es impecable y habla de un «comité de farmacovigilancia» que aquí nunca existió. Tiene el nombre de la droguería en la portada y el de otra en la página cuarenta. Alguien lo compró hecho.',
        'La Resolución 1403 describe otra cosa. Para ella, el **sistema de gestión de la calidad** es una herramienta para dirigir y evaluar el desempeño del servicio [1]. Pide que se construya desde los procesos que ese servicio ofrece y desde lo que esperan sus usuarios. Que quede escrito de forma clara, completa y **operativa**. Y que sea **individual** y obligatorio para todos los que trabajan ahí [1].',
        'Operativo quiere decir que alguien puede seguirlo un martes a las tres de la tarde, con cinco personas esperando. Con esa medida, el manual de noventa páginas todavía no es un sistema. Es papel.',
      ],
    },
    {
      titulo: 'Primero, la gente',
      parrafos: [
        'La norma pide identificar, como mínimo, ocho cosas [1]. Emilse las copia en una hoja y las convierte en preguntas. Las tres primeras son sobre personas.',
        '**Uno: ¿quiénes somos y qué hace cada quien?** Son cuatro: ella, dos auxiliares y un mensajero. Pregunta quién registra la nevera. Los dos auxiliares se señalan entre sí. Ahí aparece la primera falla, y no estaba en la nevera.',
        '**Dos: ¿a quién le servimos y cómo se siente con nosotros?** La resolución no se conforma con la lista de usuarios. Pide conocer su nivel de **satisfacción** [1]. En la droguería hay muchos pacientes con diabetes que vienen cada mes por su insulina, y varios llegan en lancha desde otros municipios.',
        '**Tres: ¿quién nos vende?** Los proveedores también hacen parte del sistema. Si uno entrega la insulina en una caja tibia, la mejor nevera del mundo guarda un medicamento que ya venía dañado.',
        'Mira lo que cambió con tres preguntas. La nevera dejó de ser un aparato. Ahora es la insulina de una señora que viaja tres horas y no puede volver mañana.',
      ],
    },
    {
      titulo: 'Después, lo que no puede fallar',
      parrafos: [
        '**Cuatro: ¿cuáles son nuestros procesos?** Para una droguería, el Decreto 780 los nombra: recepción y almacenamiento, y dispensación [2]. La 1403 pide que se hagan según procedimientos escritos, con seguimiento, análisis y medición [1]. No se necesitan treinta procedimientos. Se necesitan los que se usan.',
        '**Cinco: ¿cuáles son críticos?** Son los determinantes para la calidad del servicio [1]. Aquí conviene ser honestos, porque marcar todo como crítico es no marcar nada. Emilse escoge dos. Comparar el medicamento con la fórmula antes de entregar, y **conservar el frío**.',
        '¿Por qué el frío y no, por ejemplo, el orden de la vitrina? Porque una caja en el estante equivocado se ve y se arregla en un minuto. Una insulina que se calentó puede verse igual. Se entrega, la persona se la aplica, el azúcar no baja y nadie piensa en la nevera.',
        'Esa es una buena regla para escoger. Lo más crítico suele ser lo que **falla sin avisar**.',
      ],
    },
    {
      titulo: 'Cómo saber si funciona',
      parrafos: [
        '**Seis: ¿con qué criterio y qué método lo aseguro?** El manual de la resolución ya trae parte de la respuesta. Los biológicos se recomiendan entre dos y ocho grados. Hace falta un mecanismo que registre la temperatura. Y debe existir un **plan de emergencia** para cuando se vaya la luz [1]. La droguería tenía lo primero en un letrero. Lo tercero, no.',
        '**Siete: ¿dónde pongo el punto de control?** La norma dice que sobre los riesgos más probables o de mayor impacto, y agrega algo que se pasa por alto: con la **participación** de quienes hacen cada actividad [1]. Así que Emilse se sentó con los auxiliares y preguntó, sin regañar, por qué siempre cinco.',
        'La respuesta tenía sentido. El formato era una casilla pequeña que decía «temperatura». El termómetro no guardaba la máxima ni la mínima. A la hora de anotar había fila. Y una vez, años atrás, a alguien le llamaron la atención por escribir nueve. Desde entonces, cinco.',
        'Nadie había querido engañar. El sistema les había enseñado que el número correcto era más importante que el número verdadero. Un registro así es peor que no tener ninguno, porque **da tranquilidad**.',
      ],
    },
    {
      titulo: 'El último punto es moverse',
      parrafos: [
        '**Ocho: ¿qué hago con lo que encontré?** La resolución pide las acciones necesarias para alcanzar los resultados y mejorar de forma continua [1]. En otro artículo aclara que cada servicio escoge el método que mejor se ajuste a sus condiciones [1]. No te obliga a usar una herramienta con nombre en inglés.',
        'Emilse empezó por el producto. Las insulinas quedaron separadas y marcadas como «no dispensar». Buscó también a quienes se habían llevado insulina desde el jueves, para avisarles y cambiársela. Y llamó al fabricante con los datos que tenía: siete horas sin luz y ninguna medición confiable. La respuesta no la decide ella, ni el aspecto del frasco. Mientras tanto consiguió insulina nueva para quienes venían esa semana.',
        'Después cambió el proceso. Un termómetro que guarda la máxima y la mínima. Un formato que pide **los dos números** y qué se hizo si alguno se sale. Un responsable por turno, con nombre. Y una nevera de respaldo acordada con el centro de salud, a dos cuadras.',
        'Faltaba medir si sirve. La norma pide evaluar tres aspectos: eficiencia, eficacia y efectividad. También pide que los resultados estén **a disposición de los usuarios** [1]. Un hospital japonés contó sus errores antes y después de automatizar, y por eso puede decir cuánto mejoró [4]. Una droguería puede hacer lo mismo con una hoja: cuántos días estuvo la nevera en rango y qué pasó en los otros.',
      ],
    },
    {
      titulo: 'La visita y lo que sigue vigente',
      parrafos: [
        'Seis semanas después llegó la secretaría de salud. En el registro había un lunes con nueve grados. Uno de los auxiliares quiso esconder la hoja. Emilse la puso encima.',
        'Al lado del nueve decía: puerta mal cerrada, cuarenta minutos, producto separado, respuesta del fabricante, se cambió el empaque de la puerta. La visitadora leyó la línea completa y pasó a otra cosa. Un nueve explicado muestra que hay sistema. Noventa cincos solo muestran tinta.',
        'Antes de cerrar la unidad, una nota sobre la vigencia. La 1403 es de 2007 y nombra decretos que ya no se citan igual. El 2200, por ejemplo, hoy se lee en el Decreto 780. Eso no la tumbó: el Ministerio confirmó en 2016 que **conserva plenos efectos** [5]. Ese mismo 2007 la Resolución 2955 le cambió algunos numerales al manual [6]. Lee las dos juntas. El artículo del sistema de calidad quedó igual.',
        'El manual empastado todavía está en la droguería. Emilse lo usa para que no se cierre la puerta de la bodega. El sistema de verdad cabe en ocho hojas, una por pregunta, y tiene manchas de café. Es la mejor señal de que alguien lo abre.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Las ocho exigencias, en la droguería de Emilse',
      alt: 'Cada una de las ocho exigencias del artículo 17 se convierte en una pregunta con la respuesta concreta de la droguería.',
      columnas: ['Lo que pide el artículo 17 [1]', 'La pregunta', 'Lo que respondió Emilse'],
      filas: [
        ['1. Estructura y funciones', '¿Quién hace qué?', 'Un responsable de la nevera por turno'],
        ['2. Usuarios y satisfacción', '¿A quién le servimos? ¿Cómo le va?', 'Personas con diabetes que viajan; una pregunta corta al entregar'],
        ['3. Proveedores', '¿De quién dependemos?', 'Tres; solo dos demuestran el frío en el transporte'],
        ['4. Procesos documentados', '¿Qué hacemos?', 'Recibir y almacenar; dispensar'],
        ['5. Procesos críticos', '¿Qué no puede fallar?', 'Conservar el frío y comparar con la fórmula'],
        ['6. Criterios y métodos', '¿Cómo sé que está bien?', 'De 2 a 8 °C, con máxima y mínima'],
        ['7. Puntos de control', '¿Dónde miro?', 'Al recibir, al abrir y al cerrar'],
        ['8. Acciones y mejora', '¿Qué hago con lo que veo?', 'Separar, preguntar, corregir y revisar al mes'],
      ],
      nota: 'La primera columna es la obligación. Las otras dos son un ejemplo nuestro: tus respuestas serán distintas.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'La misma semana, con un termómetro que guarda la máxima',
      alt: 'El dato de la mañana está cerca de 5 grados todos los días, pero la máxima del jueves llegó a 11,4 por un corte de luz.',
      eje: 'Temperatura de la nevera, en °C. El punto es el dato de las 8 a. m.; la barra va de la mínima a la máxima del día',
      barras: [
        { etiqueta: 'Lunes', valor: 4.8, min: 3.4, max: 6.3, rotulo: '3,4 a 6,3', tono: 'bien' },
        { etiqueta: 'Martes', valor: 5.1, min: 3.6, max: 6.9, rotulo: '3,6 a 6,9', tono: 'bien' },
        { etiqueta: 'Miércoles', valor: 4.6, min: 3.2, max: 6.1, rotulo: '3,2 a 6,1', tono: 'bien' },
        { etiqueta: 'Jueves', valor: 5.0, min: 3.5, max: 11.4, rotulo: '3,5 a 11,4', tono: 'alto' },
        { etiqueta: 'Viernes', valor: 4.9, min: 3.3, max: 6.5, rotulo: '3,3 a 6,5', tono: 'bien' },
      ],
      referencia: { valor: 8, texto: 'Límite superior: 8 °C' },
      nota: 'A las ocho de la mañana del jueves la nevera estaba bien. El corte fue después. Con un solo dato al día, el daño no aparece. Son datos inventados: la droguería de Emilse nunca los tuvo.',
      fuente: 'elaboración nuestra. El intervalo de 2 a 8 °C es el que recomienda el manual para biológicos [1].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'El formato de antes y el de después',
      alt: 'El formato nuevo pide máxima y mínima, hora real, responsable y acción, mientras que el anterior solo pedía un número.',
      columnas: ['Qué cambia', 'Antes', 'Después'],
      filas: [
        ['El dato', '«Temperatura»', 'Mínima, máxima y la del momento'],
        ['Quién', 'Una firma ilegible', 'Nombre del responsable del turno'],
        ['Si se sale del rango', 'No había dónde escribirlo', 'Qué pasó, cuánto duró, qué se separó y a quién se llamó'],
        ['Quién lo revisa', 'Nadie', 'La dirección, cada viernes, en cinco minutos'],
      ],
      nota: 'Es un ejemplo nuestro. La norma pide el registro, no este formato.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Primero el producto, después el papel',
      texto: 'Si descubres que un registro no es confiable, no lo corrijas hacia atrás. Separa lo que pudo dañarse, pregunta al fabricante con los datos que tengas y empieza a registrar bien desde hoy. La hoja vieja se conserva como está, con una nota fechada.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'La nevera se salió del rango',
      alt: 'Se separa el producto, se reúnen los datos de tiempo y temperatura, el fabricante o el titular orienta y luego se busca la causa.',
      preguntas: [
        { pregunta: '¿Hay medicamentos que pudieron afectarse?', respuestas: [
          { cuando: 'Sí, o no lo sé', hacer: 'Sepáralos en frío, con un aviso de «no dispensar».', tono: 'alto', sigue: true },
          { cuando: 'No, la nevera estaba vacía', hacer: 'Busca la causa antes de volver a usarla.', tono: 'bien' },
        ] },
        { pregunta: '¿Sabes hasta cuánto subió y por cuánto tiempo?', respuestas: [
          { cuando: 'Sí', hacer: 'Envía esos datos y el lote al fabricante. Pide la respuesta por escrito.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Dilo así, con las horas del corte. No inventes un número.', tono: 'alto', sigue: true },
        ] },
        { pregunta: '¿El fabricante confirma que se puede usar?', respuestas: [
          { cuando: 'Sí, por escrito', hacer: 'Regresa al inventario, con la respuesta archivada.', tono: 'bien' },
          { cuando: 'No, o no responde', hacer: 'No se entrega. Se gestiona su devolución o destrucción según el procedimiento.', tono: 'alto' },
        ] },
      ],
      fuente: 'elaboración nuestra, con el manual de la Resolución 1403, numerales 3.2 y 3.6 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una cadena les envía el mismo manual de calidad a sus veinte droguerías. ¿Cumple con lo que pide la resolución?',
      opciones: [
        { texto: 'Sí, porque así todas trabajan igual y es más fácil supervisarlas.', correcta: false, retro: 'Tener una base común ayuda. Pero una vende muchos biológicos y otra casi ninguno: sus riesgos no son iguales.' },
        { texto: 'Solo si cada una lo ajusta a sus procesos, riesgos y usuarios.', correcta: true, retro: 'La norma pide que el sistema parta de los procesos y de los usuarios de cada servicio, y que sea individual [1].' },
        { texto: 'No, porque cada droguería debe escribir su manual desde cero.', correcta: false, retro: 'No hace falta empezar de cero. Lo que no se puede es dejarlo como llegó.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En un servicio que no maneja refrigerados pero dispensa muchas ampollas de nombres parecidos, ¿dónde pondrías el primer punto de control?',
      opciones: [
        { texto: 'En la temperatura del área, porque la norma exige registrarla.', correcta: false, retro: 'Hay que registrarla, claro. Pero la pregunta era por el riesgo más probable o más grave de este servicio.' },
        { texto: 'En la satisfacción, porque el artículo la menciona de segunda.', correcta: false, retro: 'El orden de la lista no es un orden de riesgo. Y la satisfacción no detecta una ampolla cambiada.' },
        { texto: 'Al entregar, comparando nombre y concentración con la fórmula.', correcta: true, retro: 'Ahí el error todavía se puede detener. Además falla sin avisar: la ampolla equivocada no se ve distinta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Encuentras que ayer nadie anotó la temperatura. Un compañero propone escribir 5,1, «que es lo que casi siempre marca». ¿Qué haces?',
      opciones: [
        { texto: 'Dejas el espacio vacío, con una nota de hoy, y lees la máxima guardada.', correcta: true, retro: 'El hueco es un dato verdadero: ayer no se midió. Si el termómetro guarda la máxima y la mínima, todavía puedes saber qué pasó.' },
        { texto: 'Anotas 5,1 y pones un asterisco para indicar que es aproximado.', correcta: false, retro: 'Sigue siendo un número que nadie leyó. El asterisco se olvida; el 5,1 queda.' },
        { texto: 'Arrancas la hoja y empiezas una nueva, para que quede ordenada.', correcta: false, retro: 'Se pierden también los días que sí se midieron. Y una hoja arrancada pone en duda toda la carpeta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Conoce a quien está del otro lado del mostrador', texto: 'Resuelve el caso de una mujer con diabetes tipo 2 y decide su tratamiento paso a paso.', boton: 'Abrir el caso clínico', ruta: '/casos-clinicos/diabetes-tipo-2' },
    { titulo: 'Cierra la unidad con preguntas', texto: 'Normas, registros, puntos de control y decisiones de servicio, con explicación en cada respuesta.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La caja llegó tibia',
    enunciado: 'A una droguería de Pasto llega un pedido de insulina. Venía en una nevera de icopor con geles. Al abrirla, los geles están líquidos y el termómetro que trae adentro marca catorce grados. El transportador tiene prisa: «Meta eso rápido a la nevera y me firma». Son diez cajas y tres pacientes esperan. ¿Cómo se recibe?',
    pasos: [
      { titulo: 'No firmes todavía', accion: 'Le pides cinco minutos. Fotografías los geles y el termómetro, y anotas la hora.', porque: 'Después de la firma, la caja tibia parecerá un problema de tu nevera.' },
      { titulo: 'Haz la inspección completa', accion: 'Revisas cantidad, lote, vencimiento, registro, fabricante y **condiciones del transporte** [1].', porque: 'El manual incluye el transporte en la inspección. No es una exageración tuya.' },
      { titulo: 'Escríbelo en el acta', accion: 'En el acta de recepción queda «14 °C al abrir, geles líquidos», con las dos firmas [1].', porque: 'El acta la firman quien entrega y quien recibe. Por eso vale.' },
      { titulo: 'Protege sin aceptar', accion: 'Las cajas van a la nevera, aparte, con el aviso «no dispensar».', porque: 'Dejarlas afuera empeora el daño. Mezclarlas con las demás lo esconde.' },
      { titulo: 'Avisa', accion: 'Reportas al proveedor y pides el concepto del fabricante. También se comunica a la autoridad sanitaria que el producto no cumplió al recibirlo [1].', porque: 'Ese paso casi nadie lo hace, y está en el manual. Si el transportador falla con todos, alguien tiene que verlo completo.' },
      { titulo: 'Resuelve a los tres pacientes', accion: 'Consigues insulina en otra droguería o contactas a quien los atiende.', porque: 'Decir «hoy no hay» y cerrar la ventanilla no es una decisión de calidad.' },
    ],
    conclusion: 'El proveedor cambió las diez cajas dos días después. Y el sistema aprendió: en la hoja de proveedores, ese transportador quedó con una condición. La próxima vez se abre la nevera antes de descargar.',
  },
  practica: {
    titulo: 'Ocho preguntas en una tarde', objetivo: [1, 3, 4],
    enunciado: 'Una droguería de Montería te pide ayuda. Son tres personas. Reciben pedidos los martes y venden muchos antihipertensivos. En el último mes tuvieron dos entregas equivocadas: losartán de 50 en lugar de 100 miligramos. Las dos cajas son casi iguales y están una al lado de la otra. La dueña ya decidió la solución: «Voy a comprar un manual de calidad».',
    preguntas: ['¿Cuál de las ocho preguntas harías primero, y por qué?', '¿Dónde pondrías el punto de control y qué se haría ahí?', '¿Cómo sabrás en dos meses si funcionó?'],
    pistas: ['Las dos entregas equivocadas ya señalan un proceso. ¿Cuál?', 'Hay dos lugares posibles: el estante y el momento de entregar. Uno previene y el otro detecta.', 'Necesitas saber cuántas veces pasa hoy. Piensa también en los errores que se detienen a tiempo.'],
    solucion: [
      '**La quinta:** ¿qué no puede fallar? Ya hay evidencia. La dispensación es el proceso crítico, y dentro de ella, la concentración. Con esa respuesta, las otras siete salen más fácil.',
      '**Dos barreras.** En el estante, separar las dos concentraciones y marcarlas en grande. Al entregar, leer en voz alta nombre y concentración, y comparar con la fórmula. La primera hace más difícil equivocarse. La segunda detiene lo que pase.',
      '**Se cuenta.** Cada vez que alguien agarra la caja equivocada y la devuelve a tiempo, hace una marca. No es para culpar. En dos meses debería haber menos marcas y ninguna entrega equivocada. Si las marcas siguen, el estante no funcionó.',
      '**A la dueña** le muestras una hoja con ocho respuestas suyas. Es menos elegante que el manual y ya es un sistema. Falta algo urgente: llamar a los dos pacientes que recibieron la concentración que no era.',
    ],
  },
  caso: {
    titulo: 'Una llamada para retirar un lote', objetivo: [1, 2, 4],
    contexto: 'Diriges un servicio farmacéutico en Bogotá. A las once de la mañana, un proveedor avisa que el titular ordenó retirar un lote de un jarabe pediátrico. Buscas en el sistema: recibieron cuarenta frascos. En el estante hay doce. Los otros veintiocho se entregaron en tres semanas. El auxiliar pregunta si espera el correo oficial para hacer algo.',
    pregunta: '¿Por dónde empiezas?',
    opciones: [
      { texto: 'Por esperar el correo oficial, y mientras tanto no recibir más de ese lote.', correcta: false, retro: 'Si la llamada es cierta, en esa espera se entregan más frascos. Separar no hace daño, y se puede deshacer si fue un error.' },
      { texto: 'Por separar los doce ya, confirmar el aviso y buscar a quién se entregó.', correcta: true, retro: 'La norma pide separarlos de inmediato y ponerlos en un área segura [1]. Lo demás depende de que tu registro permita encontrar los veintiocho.' },
      { texto: 'Por devolver los doce al proveedor hoy mismo, para que no se confundan.', correcta: false, retro: 'Quedan guardados hasta que se decida su destino. Si salen sin registro, nadie podrá cuadrar cuántos se recuperaron.' },
      { texto: 'Por publicar un aviso en la entrada para quienes compraron el jarabe.', correcta: false, retro: 'Puede ser parte de la respuesta, pero no lo primero. Los doce siguen en el estante, al alcance del próximo cliente.' },
    ],
  },
  errores: [
    { error: 'Confundir el sistema de calidad con el manual.', correccion: 'El manual describe. El sistema es lo que pasa cuando nadie está mirando. Compara los dos una vez al mes.' },
    { error: 'Premiar los registros sin novedades.', correccion: 'Premia al que escribe un nueve y cuenta qué hizo. Si castigas el dato, tendrás noventa cincos.' },
    { error: 'Medir la temperatura una vez y a la misma hora.', correccion: 'Usa la máxima y la mínima. El problema casi nunca ocurre a las ocho de la mañana.' },
    { error: 'Marcar todos los procesos como críticos.', correccion: 'Escoge los determinantes, según la probabilidad y el impacto [1]. Con dos bien vigilados ya empezaste.' },
    { error: 'Guardar los resultados en una carpeta de la oficina.', correccion: 'La norma pide publicarlos, de preferencia en la página web si la hay [1]. Si no la hay, nuestra sugerencia es una cartelera a la vista.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'De las ocho exigencias, ¿cuáles tres hablan de personas y no de procesos?', respuesta: 'La estructura y las funciones, los usuarios con su satisfacción, y los proveedores.' },
    { objetivo: 1, pregunta: '¿Qué significa que el sistema esté documentado de forma operativa?', respuesta: 'Que quien trabaja ahí puede seguirlo en un día normal. No que se vea completo en un estante.' },
    { objetivo: 2, pregunta: '¿Por qué un registro con noventa datos idénticos es una señal de alarma?', respuesta: 'Porque una nevera real varía. Tanta igualdad sugiere que el número se escribe sin leerlo.' },
    { objetivo: 2, pregunta: 'Descubres que un registro no era confiable. ¿Qué cuidas primero?', respuesta: 'El producto que pudo dañarse. Se separa y se consulta; la hoja se conserva con una nota fechada.' },
    { objetivo: 3, pregunta: '¿Qué dos características hacen que un riesgo merezca un punto de control?', respuesta: 'Que sea muy probable, o que su impacto sea considerable aunque ocurra poco.' },
    { objetivo: 4, pregunta: '¿Qué te falta para decir que una mejora funcionó?', respuesta: 'El dato de antes y el de después. Sin el primero, solo tienes una buena impresión.' },
  ],
  resumen: [
    'El artículo 17 pide identificar **ocho cosas**. Léelas como preguntas: gente, trabajo, vigilancia y movimiento.',
    'El sistema es **individual y operativo**. Un manual comprado es apenas un punto de partida.',
    'Lo más crítico suele ser lo que **falla sin avisar**.',
    'Un dato fuera de rango con su historia vale más que **noventa cincos**.',
    'La 1403 **sigue vigente**. Se lee junto con la 2955 de 2007 y el Decreto 780.',
  ],
  referencias: [
    res1403('Artículos 17 a 19 y 26; Manual, Título I, Capítulo II, numeral 1.1, y Título II, Capítulo II, numerales 3.2, 3.3 y 3.6'),
    dec780('Artículos 2.5.3.10.11 y 2.5.3.10.12'),
    harrabi,
    takase,
    concepto('Análisis y conclusión'),
    res2955('Artículos 1 y 2'),
  ],
  keywords: ['Resolución 1403 de 2007', 'sistema de gestión de calidad servicio farmacéutico', 'cadena de frío en droguería', 'registro de temperatura nevera medicamentos', 'puntos de control farmacia', 'Resolución 2955 de 2007'],
};
