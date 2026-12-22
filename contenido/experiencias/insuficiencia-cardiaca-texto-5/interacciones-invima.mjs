/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Stolfo 2025, Craciun 2026, Abdin 2025,
 *     Lomeli-Silva 2024 (farmacovigilancia en América, incluida Colombia), Martinez
 *     Brash 2023 y los casos de Williams 2025 y Elnour 2026 (imágenes).
 *   Solo el resumen: Antoniou 2010 y 2015, Fralick 2014, Gomes 2009, Bahar 2018,
 *     Lapi 2013. Martínez 2023 (Montería) está abierto y de ahí sale el nombre del
 *     formato FORAM.
 *
 * NO se pudo abrir el sitio del INVIMA. Por eso no se dan plazos ni números de
 * norma: la clase explica qué dato no puede faltar y dónde preguntar. Lomeli sí describe plazos, pero son los de los titulares de
 * registro sanitario, no los de un servicio farmacéutico.
 *
 * Griselda, su médico y sus exámenes son ficticios.
 */
import { ABDIN, ANTONIOU_ESP, ANTONIOU_IECA, BAHAR, CRACIUN, ELNOUR, FRALICK, GOMES, LAPI, LOMELI, MARTINEZ_BRASH, MARTINEZ_MONTERIA, STOLFO, WILLIAMS } from './fuentes.mjs';

export default {
  titulo: 'Interacciones clínicamente relevantes en IC y notificación de eventos adversos al INVIMA',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Dos medicamentos correctos pueden formar una pareja peligrosa. Hoy vas a conocer las que de verdad mandan a alguien al hospital, que son menos de las que dice un programa de computador. Y vas a aprender a contar lo que pasó, para que le sirva a quien no conoces.' },
  objetivo: 'El objetivo de esta clase es que reconozcas las interacciones que más daño hacen en insuficiencia cardíaca, sepas qué hacer con cada una antes de entregar, y puedas escribir un reporte de evento adverso que alguien más logre entender.',
  gancho: {
    titulo: 'Siete días de antibiótico',
    texto: 'Griselda vende pescado en el mercado de Lorica, de pie, desde las cuatro de la mañana. Tiene setenta años. Hoy es jueves y no viene por nada del corazón. «Deme algo para las piernas», pide. «Desde ayer las siento como de trapo. Casi suelto un bagre». En su historia hay enalapril, espironolactona, bisoprolol y furosemida. Nada nuevo desde hace meses. Estás a punto de preguntarle si durmió bien. Entonces abre el bolso para pagar, y ves un blíster a medio usar. «¿Y ese?», preguntas. «Ah, eso es de la orina. Me lo mandaron el lunes, en el puesto de salud».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Un equipo del servicio farmacéutico recibe cajas de medicamentos y las registra con una tableta y un lector.',
      pie: 'Todo lo que entra queda registrado. Lo que la persona recibió en otro lugar, no.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/ondas-t-altas-con-digoxina-en-rango.webp', ancho: 1400, alto: 786,
      credito: { fuente: 'Elnour A, Sohail W, Khan S, et al. Cureus. 2026;18(9):e116978, figura 1', url: 'https://doi.org/10.7759/cureus.116978', licencia: 'CC BY 4.0' },
      alt: 'Electrocardiograma con latidos muy separados y ondas en punta, encerradas en círculos rojos.',
      pie: 'Un hombre de ochenta y dos años con insuficiencia cardíaca y una neumonía. Su potasio era de 7,2 y su pulso, menor de cuarenta. Los círculos rojos señalan las ondas en punta que deja el potasio alto. Tomaba digoxina, y su nivel en sangre estaba en el rango esperado. Murió ese mismo día [7].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/pulso-de-treinta-por-digoxina-y-rinon.webp', ancho: 750, alto: 399,
      credito: { fuente: 'Williams JM, Reddy P. Cureus. 2025;17(11):e96841, figura 3', url: 'https://doi.org/10.7759/cureus.96841', licencia: 'CC BY 4.0' },
      alt: 'Electrocardiograma con pocos latidos, muy separados entre sí.',
      pie: 'Una mujer de setenta y tres años, con enfermedad renal, tomó por error tres tabletas de digoxina: creyó que eran para el dolor. El pulso le bajó a treinta. El riñón y el potasio también se habían descompuesto [13].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/ritmo-normal-tras-tratar-la-digoxina.webp', ancho: 750, alto: 398,
      credito: { fuente: 'Williams JM, Reddy P. Cureus. 2025;17(11):e96841, figura 4', url: 'https://doi.org/10.7759/cureus.96841', licencia: 'CC BY 4.0' },
      alt: 'Electrocardiograma de la misma persona, con latidos regulares y más juntos.',
      pie: 'La misma mujer después del antídoto, la diálisis y el recambio de plasma: setenta y un latidos, con ritmo normal. Se fue a casa con una explicación de para qué servía cada tableta [13].',
    },
  ],
  activacion: [
    { pregunta: 'Griselda dice que no toma nada nuevo «del corazón». ¿Qué parte de esa respuesta te debe preocupar?', respuesta: 'El final. Ella ya decidió que el antibiótico no tenía que ver. La pregunta útil es qué ha tomado en las últimas semanas, sin importar para qué.' },
    { pregunta: 'Un programa muestra catorce alertas para una sola fórmula. ¿Cómo decides cuál atender primero?', respuesta: 'Por el daño que puede hacer, qué tan pronto y si esa persona tiene con qué defenderse. La lista no viene ordenada así.' },
  ],
  objetivos: [
    'Ordenar las interacciones según el daño: potasio, pulso, riñón y presión.',
    'Explicar por qué un antibiótico corto puede ser el cambio más peligroso del mes.',
    'Proponer una salida para cada pareja: cambiar, vigilar o separar.',
    'Escribir un reporte de evento adverso con los datos que no pueden faltar.',
  ],
  conceptos: [
    { icono: 'Split', termino: 'Interacción farmacodinámica', definicion: 'Dos medicamentos empujan hacia el mismo lado, o uno contra el otro. Sus niveles en sangre no cambian. Lo que cambia es el efecto.' },
    { icono: 'FlaskConical', termino: 'Interacción farmacocinética', definicion: 'Un medicamento hace que el otro se absorba, se transforme o se elimine distinto. El nivel sube o baja.' },
    { icono: 'Activity', termino: 'Síndrome BRASH', definicion: 'Bradicardia, falla del riñón, bloqueo del nodo que conduce el latido, choque y potasio alto, cada uno empeorando al otro [1].' },
    { icono: 'AlertTriangle', termino: 'Sospecha de reacción adversa', definicion: 'Un daño que pudo causar un medicamento. Para reportarlo basta con sospecharlo: no tienes que probarlo.' },
    { icono: 'Globe', termino: 'VigiFlow', definicion: 'El sistema que usa la autoridad colombiana para reunir los reportes. De ahí pasan a la base mundial [2].' },
  ],
  mapa: {
    centro: 'Parejas que hacen daño',
    ramas: [
      { titulo: 'Suben el potasio', icono: 'Zap', nodos: ['Trimetoprim', 'Sal de potasio', 'Dos bloqueadores del sistema renina'] },
      { titulo: 'Bajan el pulso', icono: 'Activity', nodos: ['Digoxina y claritromicina', 'Metoprolol y paroxetina', 'Betabloqueador y verapamilo'] },
      { titulo: 'Dañan el riñón', icono: 'Filter', nodos: ['Diurético, IECA y AINE'] },
      { titulo: 'Tumban la presión', icono: 'Gauge', nodos: ['Nitratos y sildenafil'] },
      { titulo: 'Se reporta', icono: 'FileText', nodos: ['Quién', 'Qué producto', 'Qué pasó', 'Quién lo cuenta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que había en el blíster',
      parrafos: [
        'Trimetoprim con sulfametoxazol. Una tableta cada doce horas, siete días. Griselda va en la séptima tableta.',
        'La infección era real. La dosis está bien escrita. Es un antibiótico viejo, barato y útil, y quien lo formuló no tenía a la vista los medicamentos del corazón. **Nadie hizo algo absurdo. Por eso es tan fácil que pase.**',
        'Lo que faltó fue una pregunta. En el riñón, el trimetoprim le estorba la salida al potasio. El enalapril ya la había reducido, y la espironolactona también. Imagina el caño que desagua un barrio cuando el río Sinú está alto. Dos palos atravesados todavía dejan pasar el agua. El tercero hace que se devuelva.',
        'Y el potasio alto casi no avisa. A veces da debilidad en las piernas. A veces no da nada, hasta que el corazón pierde el paso. Con la espironolactona, además, ella tiene menos margen que otra persona de su edad [3].',
      ],
    },
    {
      titulo: 'Catorce días cuentan',
      parrafos: [
        'Se ha medido, y con mucha gente. En Ontario, Canadá, siguieron a personas mayores de sesenta y cinco años que tomaban un IECA o un ARA-II y recibieron un antibiótico. Con trimetoprim y sulfametoxazol, el riesgo de terminar en el hospital por potasio alto en las dos semanas siguientes fue **casi siete veces mayor** que con amoxicilina [4].',
        'Después miraron algo más duro: la muerte súbita. En quienes tomaban espironolactona, el riesgo fue más del doble que con amoxicilina [5]. En quienes tomaban un IECA o un ARA-II, los autores calcularon unas tres muertes súbitas por cada mil fórmulas [6].',
        'Son estudios de observación, y hay que leerlos así. Quien recibe un antibiótico u otro no es igual. Pero el mecanismo se conoce, el tiempo coincide y el resultado se repite. Eso alcanza para actuar.',
        'Cuando el potasio sube, el pulso baja. Si además hay un betabloqueador y el riñón se está cerrando, cada cosa empuja a la otra. Ese círculo se llama síndrome BRASH. Lo que asusta es que puede ocurrir **con todos los medicamentos en su dosis de siempre**.',
        'No se lo dices así a Griselda. Le dices que ese antibiótico, con lo que ella toma, puede subirle el potasio. Llamas al puesto de salud y acuerdan que no tome la de esta noche. Y que hoy mismo, no mañana, necesita un examen y un electrocardiograma.',
      ],
    },
    {
      titulo: 'Las que de verdad importan',
      parrafos: [
        'Entre más medicamentos, más parejas posibles. Con dos, la probabilidad de una interacción ronda el trece por ciento. Con siete o más, pasa de ochenta [8]. Si cada una te mereciera una llamada, no harías otra cosa. Así que ordénalas por el daño.',
        '**Primero, el potasio.** Antibióticos con trimetoprim, suplementos, sal de dieta hecha con potasio y dos bloqueadores del sistema renina al mismo tiempo. Son días, no meses [3].',
        '**Segundo, el pulso.** Verapamilo o diltiazem con un betabloqueador. También hay parejas menos famosas. La fluoxetina y la paroxetina frenan la enzima que elimina el metoprolol, y el pulso puede bajar sin que nadie haya cambiado la dosis. Se formulan juntos a menudo. Una revisión encontró que la paroxetina sube entre tres y cinco veces la exposición al metoprolol, aunque los estudios en la vida real no coinciden sobre el daño [9].',
        '**Tercero, el riñón.** Un diurético y un IECA conviven bien. Llega un antiinflamatorio, y son tres. En casi medio millón de personas con tratamiento para la presión, la pareja con antiinflamatorio no mostró más daño renal. El trío sí. **El mayor riesgo estuvo en los primeros treinta días** [10].',
        'Y cuarto, la presión. Un nitrato con sildenafil o sus parientes puede tumbarla de golpe, y por eso no se juntan [11]. Aquí el problema no es de farmacología. Es de confianza: esa pregunta hay que hacerla en voz baja y sin público.',
      ],
    },
    {
      titulo: 'Una digoxina y una tos',
      parrafos: [
        'La digoxina trabaja con un margen angosto. Entre la cantidad que sirve y la que intoxica hay poca distancia. Por eso cualquier cosa que cambie su salida se nota.',
        'La claritromicina la cambia. Bloquea una bomba que ayuda a sacarla del cuerpo, y el nivel sube. En un estudio de quince años, haberla tomado hacía poco se asoció con **casi quince veces más hospitalizaciones por intoxicación con digoxina**. Con azitromicina el aumento fue mucho menor. Con cefuroxima no hubo [12].',
        'Imagina entonces la fórmula de un hombre con tos y fiebre, que toma digoxina hace años. No tienes que saberte ese número. Tienes que saber detenerte. «Doctora, él toma digoxina. ¿Le sirve otro antibiótico para esto?». Con esa frase se cambia una hospitalización por una llamada.',
        '¿Y si no hay alternativa? Entonces se vigila. Se define quién mide el nivel, el potasio y la creatinina, y cuándo. Se le explican al paciente cuatro señales: náusea, falta de apetito, visión rara y pulso lento. **Vigilar no es una palabra. Es una fecha y un nombre.**',
        'Y recuerda que el nivel en sangre no lo dice todo. Con el riñón cerrado y el potasio alto, un nivel normal no descarta un problema.',
      ],
    },
    {
      titulo: 'Contarlo bien',
      parrafos: [
        'Griselda se fue a urgencias con una hoja tuya en la mano. Falta algo que no la va a curar a ella: el reporte. Ayuda a la siguiente persona.',
        'En Colombia, los reportes llegan a la autoridad sanitaria, el INVIMA, que los reúne en un sistema llamado VigiFlow. De ahí alimentan una base mundial [2]. Un hospital o una farmacia ve un caso. Juntando miles, se ven patrones que nadie notaría solo.',
        'Hay cuatro datos sin los cuales un reporte no existe. **Un paciente que se pueda identificar**, aunque sea con iniciales, edad o sexo. **Alguien que reporta**, por si hay preguntas. **Un producto sospechoso. Y una reacción** [2]. Con eso ya es válido. Con más, es útil.',
        'Más significa fechas, dosis, todo lo que tomaba, qué se hizo y cómo terminó. En Montería, un equipo analizó quinientos ochenta y seis reportes de sus instituciones de salud. A casi quince de cada cien les faltaba información [14]. Un reporte sin fechas es una historia sin orden. No permite pensar si una cosa causó la otra.',
        'No hace falta estar seguro. **Se reporta la sospecha.** Y se reporta aunque la interacción aparezca en todos los libros, porque los libros no dicen cuántas veces pasa en Lorica.',
        'El formato para profesionales se conoce como FORAM [14]. Los plazos y el canal dependen de tu institución y de la gravedad del caso. No te los aprendas de una clase. Pregúntale a quien lidera el programa de farmacovigilancia, y confírmalo en la sección de farmacovigilancia del sitio del INVIMA. Un evento grave se avisa por dentro el mismo día, aunque falten datos.',
      ],
    },
    {
      titulo: 'Lo que cambió en el mercado',
      parrafos: [
        'El potasio de Griselda estaba en 6,3. La dejaron en observación y le suspendieron el antibiótico y la espironolactona. A los dos días iba en 4,9. El cultivo mostró una bacteria que respondía a otro medicamento.',
        'La espironolactona volvió después, en dosis baja y con examen a la semana. Eso también había que cuidarlo. Un susto con el potasio suele terminar en que alguien pierde para siempre un medicamento que le hacía bien [3].',
        'Tú llamas al puesto de salud. No para reclamar. Le cuentas a la médica lo que pasó y le propones algo sencillo: preguntar por el corazón antes de formular ese antibiótico. Ella te pide la lista de las parejas más peligrosas, para pegarla junto al computador.',
        'Un sábado, Griselda te muestra su mesa. Tiene el hielo a un lado y la sal al otro, y entre los dos, una tabla. «Es que si se juntan antes de tiempo se me daña todo», explica. «Yo eso ya lo sabía con el pescado».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'De una fórmula sencilla a una urgencia',
      alt: 'El lunes empezó el antibiótico, el miércoles apareció debilidad y el jueves se midió un potasio de 6,3.',
      hitos: [
        { cuando: 'Hace tres semanas', titulo: 'Último control', texto: 'Potasio de 4,8 y riñón estable.', tono: 'bien' },
        { cuando: 'Lunes', titulo: 'Empieza el antibiótico', texto: 'Nadie pregunta por los medicamentos del corazón.', tono: 'alerta' },
        { cuando: 'Miércoles', titulo: 'Piernas de trapo', texto: 'Va en la quinta tableta.', tono: 'alerta' },
        { cuando: 'Jueves', titulo: 'Entra a la farmacia', texto: 'Remisión el mismo día. Potasio de 6,3.', tono: 'alto' },
        { cuando: 'Sábado', titulo: 'Potasio de 4,9', texto: 'Sin el antibiótico y sin espironolactona, por ahora.', tono: 'normal' },
      ],
      nota: 'Tres días bastaron. Por eso «es un tratamiento corto» no tranquiliza.',
      fuente: 'elaboración propia para este caso.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La lista para pegar junto al computador',
      alt: 'Tabla con las parejas de medicamentos más peligrosas en insuficiencia cardíaca, el daño y qué proponer.',
      columnas: ['Pareja', 'Qué puede pasar', 'Qué se propone'],
      filas: [
        ['IECA, ARA-II o espironolactona con trimetoprim', 'Potasio alto en días', 'Otro antibiótico. Si no hay, medir potasio pronto [4,5]'],
        ['IECA, ARA-II o espironolactona con sal de potasio', 'Potasio alto', 'Retirar la sal de potasio [3]'],
        ['IECA con sacubitrilo/valsartán', 'Angioedema', 'No juntar. Esperar 36 horas [3]'],
        ['Digoxina con claritromicina', 'Intoxicación por digoxina', 'Otro antibiótico [12]'],
        ['Digoxina o betabloqueador con amiodarona', 'Pulso lento', 'Vigilar pulso y nivel de digoxina [11]'],
        ['Betabloqueador con verapamilo o diltiazem', 'Pulso lento, menos fuerza', 'Llamar antes de entregar [8]'],
        ['Metoprolol con paroxetina o fluoxetina', 'Pulso lento, presión baja', 'Vigilar pulso o proponer otro antidepresivo [9]'],
        ['Diurético e IECA o ARA-II con AINE', 'Daño renal', 'Evitar el AINE [10]'],
        ['Eplerenona con itraconazol', 'Eplerenona muy alta', 'Contraindicado [8]'],
        ['Nitrato con sildenafil o tadalafilo', 'Presión muy baja', 'No juntar [11]'],
      ],
      nota: 'La lista no está completa. Están las que más daño hacen o las que más se escapan.',
      fuente: 'elaboración propia con las referencias señaladas en cada fila.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Digoxina con un antibiótico reciente',
      alt: 'La claritromicina se asoció con 14,8 veces más riesgo de intoxicación por digoxina; eritromicina y azitromicina, con 3,7 veces cada una.',
      eje: 'Veces que aumenta el riesgo de hospitalización por intoxicación con digoxina',
      barras: [
        { etiqueta: 'Claritromicina', valor: 14.8, rotulo: '14,8 veces', tono: 'alto' },
        { etiqueta: 'Eritromicina', valor: 3.7, rotulo: '3,7 veces', tono: 'alerta' },
        { etiqueta: 'Azitromicina', valor: 3.7, rotulo: '3,7 veces', tono: 'alerta' },
        { etiqueta: 'Cefuroxima', valor: 0.8, rotulo: 'sin aumento', tono: 'bien' },
      ],
      nota: 'Estudio de casos y controles en Ontario. Muestra una asociación. El margen de error de la claritromicina va de 7,9 a 27,9.',
      fuente: 'referencia 12.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'De la sospecha a la base mundial',
      alt: 'La sospecha pasa por el programa de farmacovigilancia de la institución, llega al INVIMA y de ahí a la base mundial.',
      origen: 'Alguien sospecha que un medicamento hizo daño',
      nodos: [
        { icono: 'ClipboardList', titulo: 'Tú escribes', efecto: 'Los cuatro datos y las fechas', texto: 'Paciente, producto, reacción y quién reporta.', tono: 'normal' },
        { icono: 'Users', titulo: 'Tu institución', efecto: 'Analiza y completa', texto: 'El programa de farmacovigilancia revisa causa, gravedad y si era evitable.', tono: 'normal' },
        { icono: 'Landmark', titulo: 'INVIMA', efecto: 'Recibe y reúne', texto: 'Usa VigiFlow para juntar los reportes del país.', tono: 'normal' },
        { icono: 'Globe', titulo: 'Base mundial', efecto: 'Busca patrones', texto: 'Con miles de casos aparecen señales que una persona sola no ve.', tono: 'bien' },
      ],
      resultado: 'Una alerta que protege a quien todavía no ha tomado el medicamento.',
      nota: 'Elaborado con la referencia 2. El canal exacto de tu institución se pregunta adentro.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'La pregunta que faltó',
      texto: 'Antes de entregar trimetoprim con sulfametoxazol, pregunta si la persona toma algo para el corazón, la presión o el riñón. Si la respuesta es sí, llama.',
      dato: '«¿Toma algo para el corazón?»',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato',
      titulo: 'Los cuatro datos mínimos',
      texto: 'Paciente identificable, persona que reporta, producto sospechoso y reacción. Si falta uno, el reporte no se puede usar. Las fechas lo vuelven útil.',
      dato: '4 datos',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con valsartán y espironolactona trae una fórmula de trimetoprim con sulfametoxazol por solo tres días. ¿Qué haces?',
      opciones: [
        { texto: 'Lo entregas con agua abundante, porque en tres días no alcanza a subir el potasio.', correcta: false, retro: 'Sí alcanza. En el caso de Griselda bastaron tres días, y los estudios hallaron el riesgo dentro de las primeras dos semanas.' },
        { texto: 'Llamas a quien formuló, cuentas los dos medicamentos y propones otro antibiótico.', correcta: true, retro: 'Correcto. Casi siempre hay otra opción para una infección urinaria sencilla. Si no la hay, se acuerda cuándo medir el potasio [4,5].' },
        { texto: 'Le pides que suspenda la espironolactona mientras termina con el antibiótico.', correcta: false, retro: 'Esa decisión no es de la farmacia. Además queda el valsartán, que también retiene potasio.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Alguien toma furosemida y losartán desde hace dos años, sin problemas. Hoy compra naproxeno. ¿Cuándo es mayor el riesgo para su riñón?',
      opciones: [
        { texto: 'En el primer mes, cuando recién se juntan los tres medicamentos.', correcta: true, retro: 'Así es. En el estudio, el primer mes fue el de mayor riesgo [10]. Llevar dos años bien con los otros dos no protege.' },
        { texto: 'Después de un año, porque el daño se va sumando muy despacio.', correcta: false, retro: 'El uso largo tampoco conviene, pero el mayor riesgo se vio al comienzo.' },
        { texto: 'Nunca, porque los otros dos ya demostraron que le sentaban bien.', correcta: false, retro: 'Le sentaban bien sin el naproxeno. El problema es el trío.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira la ficha del antibiótico', texto: 'Busca en trimetoprim con sulfametoxazol qué dice sobre el potasio.', boton: 'Ver la ficha', ruta: '/vademecum/trimetoprim-sulfametoxazol' },
    { titulo: 'Practica farmacovigilancia', texto: 'Responde el examen y comprueba qué tan claro tienes el camino de un reporte.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'El reporte de Griselda, paso a paso',
    enunciado: 'Ya sabes el potasio, la fecha en que empezó el antibiótico y todo lo demás que tomaba. Es jueves en la tarde y vas a escribir el reporte para el programa de tu institución.',
    pasos: [
      { titulo: 'El paciente', accion: '«G. M., mujer, setenta años, insuficiencia cardíaca».', porque: 'Iniciales, edad y sexo permiten distinguirla sin exponerla.' },
      { titulo: 'El producto sospechoso', accion: '«Trimetoprim con sulfametoxazol, 160 y 800 mg cada doce horas, desde el lunes, por cistitis».', porque: 'Dosis, fecha y motivo. Si tienes la caja, agrega laboratorio y lote.' },
      { titulo: 'Lo demás que tomaba', accion: '«Enalapril y espironolactona, sin cambios desde hace cinco meses. Bisoprolol y furosemida».', porque: 'Aquí está la interacción. Sin esta línea, el reporte culpa solo al antibiótico.' },
      { titulo: 'La reacción', accion: '«Debilidad en las piernas desde el miércoles. Potasio de 6,3 el jueves; tres semanas antes era de 4,8».', porque: 'Un síntoma, un número y un número anterior. Se ve el cambio.' },
      { titulo: 'Qué se hizo y cómo va', accion: '«Se suspendió. Remisión a urgencias. En observación al momento del reporte».', porque: 'El desenlace se completa después. Que falte no es motivo para esperar.' },
    ],
    conclusion: 'El sábado agregas: «Potasio de 4,9, sin síntomas». Que mejorara al retirarlo apoya la sospecha. Todo cabe en media página.',
  },
  practica: {
    titulo: 'Tres fórmulas en el mostrador',
    objetivo: [1, 3],
    enunciado: 'Es viernes y hay fila. La primera persona toma enalapril y le formularon sacubitrilo con valsartán para empezar esta noche. La segunda toma metoprolol, y hace tres semanas empezó paroxetina; dice que anda «como sin pilas». La tercera toma digoxina y trae claritromicina para una neumonía leve.',
    preguntas: ['¿Cuál es el riesgo de cada pareja?', '¿Cuál puede irse con su medicamento hoy, y con cuál tienes que llamar?', '¿Qué le mides a la segunda persona?'],
    pistas: ['Una de las tres parejas no se junta nunca, y tiene un tiempo de espera.', 'Sin pilas es una manera de describir varias cosas. Una de ellas se cuenta con un reloj.', 'En dos de las tres existe una alternativa que evita el problema.'],
    solucion: [
      'La primera: angioedema. Hay que esperar treinta y seis horas desde la última dosis de enalapril. Llamas, acuerdan la fecha, y la persona se va con el día y la hora por escrito.',
      'La segunda: pulso lento, porque la paroxetina frena la eliminación del metoprolol. Mides pulso y presión hoy. Si está lenta o mareada, se resuelve hoy mismo con quien formuló. No se suspende ninguno de golpe por cuenta propia.',
      'La tercera: intoxicación por digoxina. Llamas antes de entregar y preguntas por otro antibiótico que sirva para esa neumonía. Si no hay otro, se acuerda quién vigila nivel, potasio y riñón, y qué día.',
    ],
  },
  caso: {
    titulo: 'Reportar o no reportar',
    objetivo: 4,
    contexto: 'Un hombre de sesenta y ocho años tuvo un pulso de treinta y ocho después de tomar juntos diltiazem y carvedilol. Ya está bien. Un compañero dice que no vale la pena reportarlo: la interacción es conocida, nadie sabe el lote y no se puede probar cuál de los dos fue.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que tiene razón, porque los reportes son para reacciones que no están en los libros.', correcta: false, retro: 'También sirven las conocidas. Muestran cuántas veces pasan aquí y qué tan graves son.' },
      { texto: 'Que se reporta la sospecha, con los dos productos y lo que se tenga.', correcta: true, retro: 'Correcto. Hay paciente, productos, reacción y quien reporta. El lote ayuda, pero su ausencia no invalida el reporte. Y nadie te pide probar la causa.' },
      { texto: 'Que se espere a conseguir el lote, porque sin ese dato el reporte se devuelve.', correcta: false, retro: 'El lote no está entre los cuatro datos mínimos. Reporta hoy y complétalo si aparece.' },
      { texto: 'Que se reporte solo el diltiazem, porque fue el último medicamento que empezó.', correcta: false, retro: 'Si omites el carvedilol, desaparece la interacción. Quien lea el reporte no entenderá qué pasó.' },
    ],
  },
  errores: [
    { error: 'Preguntar solo por los medicamentos del corazón.', correccion: 'El antibiótico, el antidepresivo y la crema del vecino también cuentan. Pregunta por las últimas semanas.' },
    { error: 'Tratar todas las alertas del programa como iguales.', correccion: 'Empieza por potasio, pulso y riñón. Son las que llevan a urgencias en días.' },
    { error: 'Creer que un nivel normal de digoxina descarta un problema.', correccion: 'Con potasio alto y riñón cerrado puede haber bradicardia grave aunque el nivel esté en rango [7].' },
    { error: 'Dejar la vigilancia sin dueño.', correccion: 'Escribe qué se mide, quién lo mide y qué día.' },
    { error: 'No reportar por no tener certeza.', correccion: 'Se reporta la sospecha. La certeza se construye con muchos reportes [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué orden revisas las interacciones?', respuesta: 'Primero las que suben el potasio, luego las que bajan el pulso, después las que dañan el riñón y las que tumban la presión.' },
    { objetivo: 2, pregunta: '¿Por qué el trimetoprim es peligroso con espironolactona?', respuesta: 'Porque los dos dificultan la salida del potasio por el riñón. Si además hay un IECA o un ARA-II, son tres. Puede subir en pocos días.' },
    { objetivo: 3, pregunta: '¿Qué propones ante digoxina con claritromicina?', respuesta: 'Otro antibiótico que sirva para esa infección. Si no existe, una vigilancia con fecha y responsable.' },
    { objetivo: 4, pregunta: '¿Cuáles son los cuatro datos que no pueden faltar en un reporte?', respuesta: 'Paciente identificable, persona que reporta, producto sospechoso y reacción.' },
    { objetivo: 4, pregunta: '¿Dónde confirmas el plazo y el canal para reportar?', respuesta: 'Con quien lidera la farmacovigilancia de tu institución y en la sección de farmacovigilancia del sitio del INVIMA.' },
  ],
  resumen: [
    'Un antibiótico de pocos días puede ser el cambio más peligroso del mes.',
    'Potasio, pulso, riñón y presión: ese es el orden para revisar parejas.',
    'Trimetoprim con espironolactona, digoxina con claritromicina y el trío con antiinflamatorio obligan a llamar [5,10,12].',
    'Vigilar significa un examen, una fecha y un responsable.',
    'Se reporta la sospecha, con cuatro datos mínimos y con todas las fechas [2].',
  ],
  referencias: [MARTINEZ_BRASH, LOMELI, CRACIUN, ANTONIOU_IECA, ANTONIOU_ESP, FRALICK, ELNOUR, ABDIN, BAHAR, LAPI, STOLFO, GOMES, WILLIAMS, MARTINEZ_MONTERIA],
  keywords: ['interacciones en insuficiencia cardíaca', 'trimetoprim y espironolactona', 'digoxina y claritromicina', 'hiperpotasemia', 'síndrome BRASH', 'farmacovigilancia', 'INVIMA', 'VigiFlow', 'reporte de eventos adversos'],
};
