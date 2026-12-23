/**
 * Clase 20. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en texto completo: Lloyd 2015 (Túnez, 43 neveras). Las alarmas por mes son las de su
 *   figura 2: 114 y 221 antes; 53, 63, 72 y 11 después. Los autores no comparan los mismos
 *   meses del año (invierno contra primavera) y siguieron el proyecto solo seis meses: se dice.
 * Leído el resumen: Ivers 2026, la edición vigente de la revisión Cochrane (reemplaza a la
 *   pub4 de 2025; las cifras son las mismas). Estudia sobre todo médicos, no plantas ni depósitos.
 * Normas: Resolución 1160, Anexo 1, 8.1, 8.5 y 8.6; Resolución 1403, manual, 3.2 y 3.6.1.
 *
 * Inventado: Everardo, el depósito de Pitalito, el informe y todas las lecturas de la nevera 2.
 *   Cuentas del ejemplo: 7 días × 24 horas × 4 lecturas = 672; 47 de 672 = 7,0 %; 2 de 672 = 0,3 %.
 */
import { R1160, R1403, Q10, ISO19011, IVERS, LLOYD, revista } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: de la evidencia a la mejora',
  estiloCitas: 'vancouver',
  duracion: 21,
  bienvenida: { texto: 'Te damos la bienvenida a la cuarta unidad del Curso de Auditoría de Calidad Farmacéutica. Ya sabes preparar una visita, preguntar y mirar. Falta lo que ocurre cuando cierras la libreta. En siete clases vamos a escribir hallazgos, medir su gravedad, contarlos en una reunión, dejarlos en un informe y volver a comprobar que algo cambió. Hoy recorremos el camino completo, de punta a punta, con una nevera.' },
  objetivo: 'El objetivo de esta clase es que veas el camino que va de una evidencia a una mejora comprobada, y que puedas decir en qué punto se rompió cuando un problema vuelve.',
  gancho: {
    titulo: 'Dos palabras en una carpeta',
    texto: 'Everardo acaba de llegar a dirigir un depósito de medicamentos en Pitalito. En el escritorio encuentra el informe de la auditoría del año pasado. En la línea de la nevera 2 hay dos palabras: «Control deficiente». Al lado, una firma y la palabra «cerrado». Everardo abre la nevera. Zumba igual que todas y el termómetro de la puerta marca 4 grados. Pregunta a la auxiliar qué era lo deficiente. Ella se encoge de hombros. «Eso mismo preguntamos nosotros», le dice.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan unas cajas con un lector y una tableta, mientras otra acomoda medicamentos en un estante.',
      pie: 'Un informe sirve si estas personas saben qué hacer con él al día siguiente.',
    },
    revista('vigilancia-de-frio-en-tres-niveles', 3,
      'Esquema con tres edificios de arriba hacia abajo: almacén regional, almacén distrital y centro de salud. Flechas en círculo unen registros, un gráfico y una lupa sobre papeles.',
      'Así se organizó la vigilancia en Túnez. El 1 y el 2 son los registros de temperatura en neveras y viajes. El 4 lleva los datos a un solo sitio, donde alguien los mira. El 5 los devuelve en un informe mensual que se usa en la siguiente visita [3]. Sigue esa flecha de regreso: es la que más se olvida.',
      'Recorte: sin las explicaciones inferiores.'),
    revista('alarmas-de-congelacion-antes-y-despues', 3,
      'Gráfico de barras con las alarmas de congelación por mes. Enero 114 y febrero 221, en azul oscuro. Marzo 53, abril 63, mayo 72 y junio 11, en azul claro.',
      'Alarmas de congelación por mes. En oscuro, enero y febrero, antes de los cambios. En claro, de marzo a junio, después [3]. Mira mayo: subió. Una mejora real casi nunca baja en línea recta.',
      'Recorte: solo el panel izquierdo.'),
  ],
  activacion: [
    {
      pregunta: 'Si te entregaran un hallazgo que dice «Control deficiente», ¿qué harías mañana a primera hora?',
      respuesta: 'Seguramente llamar a quien lo escribió. Ahí está la falla: un hallazgo útil se entiende sin su autor al lado.',
    },
    {
      pregunta: 'El termómetro de la nevera marca 4 grados dos veces al día. ¿Basta para saber que nunca se congeló?',
      respuesta: 'No. Dos lecturas cuentan dos momentos. De la madrugada no dicen nada, y en la clase verás cómo lo descubrieron en Túnez.',
    },
  ],
  objetivos: [
    'Ordenar los pasos que van de una evidencia a una mejora comprobada.',
    'Diferenciar lo que una norma colombiana exige de lo que una guía recomienda después de auditar.',
    'Reconocer en qué paso se rompió el camino cuando un problema vuelve a aparecer.',
    'Elegir qué medir antes y después de un cambio para saber si sirvió.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Evidencia', definicion: 'Lo que viste, leíste o te contaron y otra persona puede comprobar.' },
    { icono: 'Flag', termino: 'Hallazgo', definicion: 'El resultado de comparar esa evidencia con una regla. Puede decir que se cumple, que no se cumple o que hay algo por mejorar.' },
    { icono: 'Wrench', termino: 'Acción correctiva', definicion: 'Lo que se hace para que el problema no vuelva. Limpiar el charco no lo es. Arreglar el tubo, sí.' },
    { icono: 'RefreshCw', termino: 'Verificación de eficacia', definicion: 'Volver a medir para saber si la acción sirvió. Una guía internacional recomienda evaluar así las acciones correctivas [1].' },
  ],
  mapa: {
    centro: 'De la evidencia a la mejora',
    ramas: [
      { titulo: 'Decir bien', icono: 'FileText', nodos: ['Redactar el hallazgo', 'Medir su gravedad'] },
      { titulo: 'Entregar bien', icono: 'Users', nodos: ['Reunión de cierre', 'Informe'] },
      { titulo: 'Cambiar algo', icono: 'Wrench', nodos: ['Buscar la causa', 'Actuar', 'Volver a medir'] },
      { titulo: 'Aprender', icono: 'Repeat', nodos: ['Mirar el programa', 'Ajustar el siguiente'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que «deficiente» no contó',
      parrafos: [
        'Everardo no se enoja con quien escribió el informe. Quizá esa persona vio algo serio y tenía prisa. El problema es que lo que vio se quedó en su cabeza. Al papel solo pasó su opinión.',
        'Así que empieza de nuevo. Busca la hoja de temperaturas de la nevera 2. Hay dos lecturas al día, una a las ocho y otra a las cinco. Todas dicen 4 o 5 grados. La hoja está completa, firmada y limpia. Si auditara solo papeles, se iría tranquilo.',
        'Pero la auxiliar le cuenta algo más. En marzo encontró una caja de insulina con hielo en una esquina. La cambió de estante y siguió. No lo escribió porque en la hoja no hay dónde.',
        'Ahí Everardo decide **mirar las horas que nadie mira**. Pide prestado un registrador, un aparato pequeño que anota la temperatura cada quince minutos, y lo deja siete días adentro. El resultado llega un lunes. De madrugada, la nevera baja de 2 grados casi todos los días.',
        'La norma de los servicios farmacéuticos recomienda guardar los productos biológicos entre 2 y 8 grados. También pide mecanismos que registren la temperatura [2]. Ahora sí hay una regla, un hecho y una distancia entre los dos. Eso es un hallazgo. Y todavía no ha mejorado nada.',
      ],
    },
    {
      titulo: 'Escribirlo no enfría ni calienta',
      parrafos: [
        'Piensa en un examen de sangre. Te dice que tienes anemia. El papel no te sube el hierro. Alguien tiene que leerlo, buscar la causa, tratarte y repetir el examen. Con la auditoría pasa igual, y el paso que más se olvida es el último.',
        'Everardo dibuja el camino en una hoja. Primero, **lo que vio**. Luego, **qué regla toca**. Después, qué tan grave es, a quién se lo cuenta y cómo lo deja escrito. Siguen la causa, el arreglo y la segunda medición. Al final, una pregunta para el año siguiente: ¿qué vamos a revisar distinto?',
        'La segunda medición no es un capricho suyo. Una guía internacional para la industria farmacéutica propone lo mismo: comprobar que la acción correctiva funcionó [1]. A Everardo la guía no lo obliga, porque su depósito no fabrica. Pero la idea sirve en cualquier lugar donde haya algo que arreglar.',
        'Con esa hoja vuelve a leer el informe viejo. Alguien miró, y eso estuvo bien. El tropiezo vino enseguida, al escribir. Como nadie entendió la frase, nadie buscó una causa. Y como había que responder, alguien puso «cerrado». La carpeta quedó en paz y la nevera siguió igual.',
        'Fíjate en que ninguna persona hizo algo terrible. Hubo una palabra vaga, una respuesta de compromiso y una firma. **Los problemas vuelven por esas grietas pequeñas**, y casi siempre hay varias.',
      ],
    },
    {
      titulo: 'Túnez y las neveras que se congelaban de noche',
      parrafos: [
        'Lo que descubrió Everardo ya le había pasado a otra gente, al otro lado del mar. En Túnez, unos equipos de salud revisaron 43 neveras donde se guardaban vacunas. Por rutina, alguien leía el termómetro dos veces al día. Las hojas no mostraban nada extraño [3].',
        'Entonces pusieron registradores automáticos. En dos meses saltaron 335 alarmas de congelación. Muchas vacunas pierden fuerza si se congelan, y nadie lo sospechaba. Las lecturas de las hojas podían ser ciertas. Solo que el frío llegaba a otras horas [3].',
        'Lo que hicieron después es lo que nos interesa. Cada mes, los datos se convertían en un informe corto. El supervisor lo llevaba a su visita y lo miraba con quien cuidaba la nevera. Unas veces bastaba con mover el termostato o dejar espacio para que circulara el aire. Otras, la persona ya conocía el problema y **no había logrado que su jefe actuara** [3].',
        'Esas dos razones se ven igual desde afuera: una nevera que se congela. Pero piden respuestas distintas. A quien no sabe se le enseña. A quien ya avisó y no fue escuchado, otra capacitación solo lo cansa. Por eso buscar la causa tendrá su propia clase.',
        'Con los cambios, las alarmas bajaron. De 3,9 al mes por nevera pasaron a 1,2 [3]. ¿Fue todo mérito del proyecto? Los propios autores piden cautela. La primera medición se hizo en invierno y la segunda en primavera. Guarda esa duda: **comparar dos momentos parecidos** es parte del oficio.',
      ],
    },
    {
      titulo: '¿Auditar mejora algo?',
      parrafos: [
        'Es una pregunta incómoda y conviene hacérsela. Un grupo internacional reunió 292 estudios donde se medía el trabajo de profesionales de la salud y luego se les contaba el resultado. En promedio, la práctica correcta subió 6,2 puntos de cada cien [4].',
        'No es un milagro. Tampoco es cero. Lo valioso está en las diferencias, porque en unos lugares cambió mucho y en otros nada. El efecto fue mayor cuando la persona recibía **sus propios datos** y se comparaba con una meta. También cuando había conversación además de papel, y cuando salía un plan de acción [4].',
        'Con una advertencia. La mayoría de esos estudios se hizo con médicos, sobre recetas y exámenes. No midieron depósitos ni plantas. Aun así, la idea ayuda a pensar esta unidad: **el hallazgo solo pesa poco, y acompañado pesa más**.',
        'Piensa en lo que recibió el depósito de Pitalito el año pasado: dos palabras, sin datos, sin meta y sin nadie que se sentara a conversar. Ahora imagina la otra versión. Alguien llega con la gráfica de las madrugadas, la mira junto a la auxiliar y le pregunta qué necesita para arreglarlo. El problema es el mismo. **La probabilidad de que cambie, no**.',
      ],
    },
    {
      titulo: 'Lo que te exigen y lo que te aconsejan',
      parrafos: [
        'Everardo quiere saber si todo esto es obligatorio. La respuesta depende de quién pregunta. A quien **fabrica medicamentos**, la Resolución 1160 de 2016 se lo exige. La autoinspección termina en un reporte con resultados, conclusiones y acciones correctivas. Después viene un seguimiento efectivo, y las directivas evalúan las dos cosas [5].',
        'Everardo no fabrica. Su depósito se rige por la Resolución 1403 de 2007. Esa norma le pide cuidar el frío y registrarlo, pero no trae una lista así para el final de una auditoría. Él decide usar la de la 1160 como modelo. Es una buena práctica, y en su procedimiento la escribe como lo que es: **una decisión de su empresa**.',
        'Queda la guía internacional de auditoría, la ISO 19011. Su cuarta edición salió en mayo de 2026. Es una guía de recomendaciones para auditar sistemas de gestión, no una ley [6]. El texto completo se compra, así que en esta unidad solo diremos de ella lo que muestran sus páginas públicas.',
        'Volvamos a la nevera. Había cajas pegadas a la placa del fondo y el termostato estaba al máximo desde un arreglo viejo. Everardo separó la insulina, la marcó para que nadie la entregara y le preguntó al fabricante qué hacer. Después corrió las cajas, bajó el termostato y dejó otros siete días el registrador.',
        'La segunda semana casi no hubo madrugadas frías. Entonces tomó el informe del año pasado, tachó «cerrado» con una línea, puso la fecha y escribió al lado: «Reabierto. Ver mediciones de la nevera 2». La auxiliar lo leyó por encima de su hombro. «Ahora sí se entiende», dijo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'El camino de la unidad, con la nevera 2',
      alt: 'Línea de seis pasos: escribir el hallazgo, medir su gravedad, contarlo en la reunión de cierre, dejarlo en el informe, buscar causa y comprobar, y mirar el programa.',
      hitos: [
        { cuando: 'Clase 21', titulo: 'Escribir el hallazgo', texto: 'De «control deficiente» a «7 % de las lecturas bajo 2 grados, de madrugada».', tono: 'normal' },
        { cuando: 'Clase 22', titulo: 'Medir la gravedad', texto: '¿Qué puede pasarle a quien reciba esa insulina?', tono: 'alto' },
        { cuando: 'Clase 23', titulo: 'Contarlo en la reunión de cierre', texto: 'Sin sorpresas y escuchando a quien abre la nevera.', tono: 'normal' },
        { cuando: 'Clase 24', titulo: 'Dejarlo en el informe', texto: 'Para que alguien lo entienda dentro de un año.', tono: 'normal' },
        { cuando: 'Clase 25', titulo: 'Buscar la causa, actuar y comprobar', texto: 'El mismo registrador, otros siete días.', tono: 'alerta' },
        { cuando: 'Clase 26', titulo: 'Mirar el programa', texto: '¿Cuántas otras neveras tienen el mismo punto ciego?', tono: 'bien' },
      ],
      nota: 'El orden es una ayuda para estudiar. En la vida real a veces se corrige algo urgente antes de escribir la primera línea.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: '¿Exigencia o consejo?',
      alt: 'Tabla que muestra cuatro documentos, a quién se dirigen y si exigen o recomiendan lo que sigue después de una auditoría.',
      columnas: ['Documento', 'A quién le habla', 'Qué dice de lo que sigue', 'Fuerza'],
      filas: [
        ['Resolución 1160 de 2016', 'A quien fabrica medicamentos', 'Reporte, acciones, seguimiento y evaluación de las directivas [5]', 'Obligatorio'],
        ['Resolución 1403 de 2007', 'A servicios y establecimientos farmacéuticos', 'Conservar y registrar la temperatura. No detalla el cierre de una auditoría [2]', 'Obligatorio en lo que pide'],
        ['ICH Q10', 'A la industria farmacéutica', 'Evaluar si las acciones correctivas funcionaron [1]', 'Recomendación'],
        ['ISO 19011', 'A quien audita sistemas de gestión', 'Orienta sobre programas y auditorías [6]', 'Recomendación'],
      ],
      nota: 'Una recomendación se vuelve obligación para ti cuando tu empresa la adopta en un procedimiento o en un contrato.',
      fuente: 'textos oficiales de cada documento. De la ISO, solo su ficha pública.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', dato: '6,2 puntos',
      titulo: 'Lo que sube, en promedio, al medir y contar',
      texto: 'Si antes 50 de cada 100 actos se hacían bien, un cambio así llevaría a unos 56 [4]. Es un promedio con mucha variación. La forma de contar el resultado y el plan que lo acompaña hacen parte de la diferencia.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 3,
      pregunta: 'Un hallazgo claro llegó al área. Respondieron «se capacitó al personal» y se cerró. A los seis meses volvió. ¿Qué paso faltó con seguridad?',
      opciones: [
        { texto: 'Escribir el hallazgo con más detalle.', correcta: false, retro: 'El enunciado dice que era claro. El tropiezo vino después.' },
        { texto: 'Comprobar si la acción había servido.', correcta: true, retro: 'Se dio por bueno el arreglo sin mirar. Quizá tampoco se buscó la causa, pero eso no lo sabemos.' },
        { texto: 'Entregar el informe a tiempo.', correcta: false, retro: 'Llegó, porque respondieron. Lo que nadie hizo fue volver a mirar.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 4,
      pregunta: 'Quieres saber si el arreglo de una nevera funcionó. ¿Qué comparación te dice más?',
      opciones: [
        { texto: 'Una semana con registrador antes y otra igual después, con clima parecido.', correcta: true, retro: 'Mismo aparato, mismo tiempo y clima similar. Lo que cambie tiene más opciones de deberse al arreglo.' },
        { texto: 'La hoja manual de antes contra el registrador de después, para tener más datos.', correcta: false, retro: 'Son dos formas distintas de mirar. La hoja nunca vio la madrugada, así que no puedes compararlas.' },
        { texto: 'La opinión de quien usa la nevera cada día.', correcta: false, retro: 'Vale mucho para entender. Para saber si bajó de 2 grados a las tres de la mañana, no alcanza.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿Y si quisieras repasar qué es una auditoría?', texto: 'Este artículo resume las etapas en lenguaje sencillo. Sirve para volver a ubicarte antes de seguir.', boton: 'Leer el resumen', ruta: '/articulos/que-es-una-auditoria-y-como-se-realiza' },
    { titulo: 'Mira cuánto recuerdas', texto: 'El examen de calidad farmacéutica trae casos de hallazgos, causas y seguimiento. Puedes repetirlo al final de la unidad y comparar.', boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Las cuentas de Everardo',
    enunciado: 'El registrador anotó una temperatura cada quince minutos durante siete días. La primera semana hubo 47 lecturas por debajo de 2 grados. La segunda, después del arreglo, hubo 2. Los números son inventados. ¿Cómo se convierten en algo que se pueda contar?',
    pasos: [
      { titulo: 'Contar todas las lecturas', accion: 'Cuatro por hora, 24 horas, siete días: 4 × 24 × 7 = 672 lecturas cada semana.', porque: 'Un número suelto engaña. 47 parece poco o mucho según de cuántas salió.' },
      { titulo: 'Sacar la proporción de antes', accion: '47 ÷ 672 = 0,07. Es decir, 7 de cada 100 lecturas.', porque: 'La proporción permite comparar semanas aunque un día falte el aparato.' },
      { titulo: 'Sacar la de después', accion: '2 ÷ 672 = 0,003. Son 3 de cada 1.000.', porque: 'Se usa el mismo aparato, el mismo estante y el mismo número de días.' },
      { titulo: 'Mirar las dos que quedan', accion: 'Busca la hora. Ocurrieron un domingo, justo después de llenar la nevera con un pedido.', porque: 'Un resultado bueno también se interroga. Esas dos lecturas cuentan algo que el porcentaje esconde.' },
    ],
    conclusion: 'El arreglo ayudó, pero una semana es poco. Everardo decide dejar el registrador fijo y revisar los datos cada mes. Además agrega a la hoja una casilla para anotar lo raro.',
  },
  practica: {
    titulo: 'Encuentra la grieta', objetivo: [1, 3],
    enunciado: 'En una droguería se audita el registro de temperatura del ambiente. El hallazgo dice: «Entre el 1 y el 20 de mayo faltan 9 registros de la tarde». La respuesta fue: «Se recordó al personal la importancia de registrar». En julio faltan 11 de 20. El termómetro está detrás de una vitrina que a esa hora queda con llave.',
    preguntas: [
      '¿El hallazgo estaba bien escrito? ¿Por qué?',
      '¿En qué paso se rompió el camino?',
      'Propón una acción distinta y di cómo comprobarías que sirvió.',
    ],
    pistas: [
      'Pregúntate si otra persona podría encontrar esos 9 registros.',
      'Imagina que eres quien trabaja en la tarde. ¿Qué te impide anotar?',
      'Usa la misma cuenta antes y después: faltantes entre los que debían estar.',
    ],
    solucion: [
      'Sí. Dice **qué falta, cuántos y en qué fechas**. Cualquiera puede ir a contarlos.',
      'Se rompió al buscar la causa. Nadie preguntó por qué faltaban los de la tarde y no los de la mañana.',
      'Una acción posible es **mover el termómetro** a un lugar abierto. Otra, dejar una llave a mano.',
      'Para comprobarlo, se cuentan otra vez los faltantes en 20 tardes. En mayo fueron 9 de 20, el 45 %. En julio, 11 de 20, el 55 %. Si después del cambio quedan 1 o 2, vas bien.',
    ],
  },
  caso: {
    titulo: 'El informe perfecto', objetivo: [2, 3],
    contexto: 'Everardo visita un laboratorio que fabrica jarabes y le vende al depósito. Le muestran con orgullo la autoinspección del año. Tiene resultados, conclusiones y seis acciones correctivas con fecha. Pregunta quién de la dirección la evaluó y cómo va el seguimiento. El jefe de calidad responde: «Está archivada. La norma pide hacer el informe, y lo hicimos».',
    pregunta: '¿Qué le responderías?',
    opciones: [
      { texto: 'Que tiene razón, porque la norma se cumple cuando existe el informe con sus tres partes.', correcta: false, retro: 'Es la mitad. El manual sigue: pide un seguimiento efectivo y que las directivas evalúen el reporte y las acciones [5].' },
      { texto: 'Que como fabricante también debe hacer seguimiento y llevarlo a las directivas.', correcta: true, retro: 'Eso exige el manual de la Resolución 1160 a quien fabrica [5]. Un buen informe guardado se parece mucho a la nevera de Pitalito.' },
      { texto: 'Que el seguimiento es una recomendación de la ISO 19011 y queda a su criterio.', correcta: false, retro: 'Para un fabricante, el seguimiento está en una norma colombiana obligatoria. No depende de la ISO.' },
    ],
  },
  errores: [
    { error: 'Creer que la auditoría termina cuando se entrega el informe.', correccion: 'Ese día empieza la parte que cambia algo. Falta la causa, la acción y volver a medir.' },
    { error: 'Escribir una opinión en lugar de un hecho.', correccion: '«Deficiente» y «regular» no se pueden comprobar ni corregir. Di qué viste, cuánto y cuándo.' },
    { error: 'Mirar solo a la hora en que hay gente.', correccion: 'En Túnez las hojas estaban en orden y las vacunas se congelaban a otras horas [3]. Pregunta siempre qué momentos no se están viendo.' },
    { error: 'Decir que una guía internacional obliga.', correccion: 'La ISO 19011 y las guías de ICH recomiendan. En Colombia obligan las normas, y también lo que tu empresa prometió en sus procedimientos y contratos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Pon en orden: verificar, evidencia, acción, hallazgo, causa.', respuesta: 'Evidencia, hallazgo, causa, acción y verificar. Si te saltas uno, los que siguen quedan en el aire.' },
    { objetivo: 1, pregunta: '¿Qué diferencia una evidencia de un hallazgo?', respuesta: 'La evidencia es lo que se comprobó. El hallazgo aparece al compararla con una regla.' },
    { objetivo: 2, pregunta: '¿Un fabricante puede hacer la autoinspección y no llevarla a sus directivas?', respuesta: 'No. La Resolución 1160 pide que las directivas evalúen el reporte y las acciones correctivas.' },
    { objetivo: 3, pregunta: 'El mismo problema aparece tres años seguidos, siempre «cerrado». ¿Qué preguntas primero?', respuesta: 'Qué causa se encontró y qué se midió antes de cerrarlo. Lo usual es que falte una de las dos cosas.' },
    { objetivo: 4, pregunta: '¿Por qué no comparar enero con mayo sin más?', respuesta: 'Porque cambia el clima además del arreglo. Si no puedes evitarlo, dilo al presentar el resultado.' },
  ],
  resumen: [
    'La **evidencia** se vuelve hallazgo al compararla con una regla. El hallazgo se vuelve mejora solo si alguien busca la causa, actúa y vuelve a medir.',
    'Medir y contar el resultado mejora la práctica **un poco**, en promedio. Ayuda más si la persona recibe sus datos, conversa y sale con un plan [4].',
    'A quien fabrica, la norma colombiana le **exige** reporte, seguimiento y evaluación de las directivas [5].',
    'Cuando un problema vuelve, busca **la grieta**: ¿se escribió mal, no se halló la causa o nadie comprobó?',
  ],
  referencias: [
    Q10('Numeral 3.2.2 y tabla II'),
    R1403('Manual, recepción y almacenamiento, numerales 3.2, literales i y k, y 3.6.1, literal b'),
    LLOYD,
    IVERS,
    R1160('Anexo 1, numerales 8.1, 8.5 y 8.6'),
    ISO19011('Ficha y vista previa públicas: edición, fecha, alcance y términos'),
  ],
  keywords: [
    'hallazgos de auditoría', 'seguimiento de auditoría', 'acción correctiva', 'verificación de eficacia',
    'autoinspección Resolución 1160', 'cadena de frío', 'ISO 19011 2026', 'mejora continua farmacia',
  ],
};
