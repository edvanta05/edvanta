/**
 * Caso ficticio, construido para estudiar. No es una persona real.
 *
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central (ver fuentes.mjs).
 * Texto completo: deLemos 2016, Danan 2015, Fontana 2023, Björnsson 2026, McIntyre 2026,
 * Philips 2023 y Pérez Pérez 2026 (Medellín). Las dos imágenes son de casos reales ajenos.
 *
 * Producto herbal: ashwagandha, por tener series de casos, revisión y un caso colombiano.
 *
 * Diferencia con una fuente: en el caso de Medellín los autores dieron 2 puntos a la
 * hepatotoxicidad previa de la planta porque estaba publicada. En la tabla de RUCAM lo
 * publicado y no rotulado vale 1. Aquí se usa 1. El caso seguiría siendo probable (6).
 *
 * La ficha de amoxicilina con ácido clavulánico no se abrió. En el caso se dice que la ficha
 * consultada menciona la ictericia, y qué pasaría si no.
 *
 * Cálculos propios, rehechos aparte.
 *   Leovigildo: ALT 246/41 = 6; fosfatasa 520/130 = 4; R = 1,5.
 *     Antibiótico: día 1 a 10. Rasquiña el día 29. Ashwagandha desde 11 días antes: 40 días.
 *     Fosfatasa a los 45 días: 300; baja 220 de 390 = 56 %.
 *     RUCAM antibiótico 2+2+1-2+2+2+0 = 7. Ashwagandha 2+2+1-2+2+1+0 = 6.
 *   Nohemí: 360/40 = 9; 180/120 = 1,5; R = 6. Día 4. A los 25 días 150: 210 de 320 = 66 %.
 *     RUCAM 1+2+0+0+1+2+0 = 6.
 *   Teodolinda: 615/41 = 15; 150/120 = 1,25; R = 12. Bilirrubina 3,1: cumple la ley de Hy.
 *   Imagen de Appiah: (311/33)/(156/130) = 9,42/1,2 = 7,9.
 */
import { AASLD, DELEMOS, RUCAM, MCINTYRE, MEDELLIN, BJORNSSON, PHILIPS } from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: ictericia colestásica tras amoxicilina-clavulánico y un producto herbal',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy no hay tema nuevo. Hay un señor con las manos amarillas, una caja de antibiótico que ya botó y un frasco del que le da pena hablar. Es un caso construido para estudiar, no una persona real, y se resuelve con lo que aprendiste en las dos clases anteriores.' },
  objetivo: 'El objetivo de esta clase es que resuelvas un caso con dos sospechosos: ordenar los tiempos, leer el patrón, puntuar cada producto por separado y tomar decisiones aunque el resultado no sea contundente.',
  gancho: {
    titulo: 'No era el barniz',
    texto: 'Leovigildo hace tiples y bandolas en Ginebra, en el Valle. Tiene 61 años. Hace cuatro días notó las palmas amarillas y no le dio importancia: a un lutier siempre se le pega el barniz. Se las restregó con aguarrás. Siguieron amarillas. Después empezó la rasquiña, sobre todo de noche, y la orina se le puso como té. Hoy entra a la farmacia y pide «algo para la alergia». Es mediodía, está parado junto a la ventana, y tú le ves los ojos. ¿Le vendes el antialérgico?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales estudian un caso frente a un computador portátil y un cuaderno.',
      pie: 'Ten papel a la mano: vas a llenar dos hojas, una por cada sospechoso.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/higado-normal-en-resonancia.webp', ancho: 750, alto: 604,
      alt: 'Corte de resonancia del abdomen. El hígado ocupa el lado izquierdo de la imagen, parejo y sin conductos dilatados.',
      pie: 'Un hígado enfermo puede verse normal. Es la resonancia de una mujer de 22 años con ictericia tras tomar amoxicilina con ácido clavulánico. Los médicos no vieron alteraciones, y la biopsia mostró hepatitis. Con sus exámenes, el índice R da 7,9: el mismo antibiótico, pero con patrón hepatocelular. Tomaba también anticonceptivos, que le suspendieron por precaución.',
      credito: { fuente: 'Appiah J, Prasad A, Shah V, et al. Cureus. 2023;15(1):e33445, figura 1', url: 'https://doi.org/10.7759/cureus.33445', licencia: 'CC BY 3.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/colestasis-tras-ashwagandha.webp', ancho: 567, alto: 232,
      alt: 'Dos vistas al microscopio de la misma biopsia de hígado: a la izquierda el cilindro completo y a la derecha las células de cerca.',
      pie: 'Biopsia de una mujer de 27 años atendida en Medellín, con ictericia y rasquiña después de tomar ashwagandha. A la izquierda, la muestra completa; a la derecha, las células de cerca. Los autores describen bilis detenida y poca inflamación. Sus exámenes, en cambio, eran de patrón hepatocelular. Laboratorio y microscopio no siempre cuentan la misma historia.',
      credito: { fuente: 'Pérez Pérez S, Zumaqué-Valverde E, Saavedra Chacón MF, et al. Case Reports Hepatol. 2026;2026:8417352, figura 1', url: 'https://doi.org/10.1155/crhe/8417352', licencia: 'CC BY 4.0', cambios: 'Recorte de los paneles A y B.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Rasquiña, ojos amarillos y orina oscura. ¿Qué patrón esperas antes de ver un solo examen?',
      respuesta: 'Colestásico: la bilis no está saliendo. Es una hipótesis. La confirmas con el índice R y con una ecografía.',
    },
    {
      pregunta: 'Si hay dos productos sospechosos, ¿cuántas hojas de RUCAM llenas?',
      respuesta: 'Dos, una por producto. En cada hoja, el otro aparece como acompañante y resta puntos.',
    },
  ],
  objetivos: [
    'Reconocer en el mostrador una ictericia que no admite automedicación.',
    'Reconstruir la exposición a medicamentos y plantas con fechas.',
    'Calcular el índice R y puntuar RUCAM para cada sospechoso.',
    'Decidir qué se suspende, qué se vigila y qué se le deja escrito a la persona.',
  ],
  conceptos: [
    { icono: 'Leaf', termino: 'Ashwagandha', definicion: 'Raíz de Withania somnifera. Se vende en cápsulas y polvos para el estrés, el sueño o la energía. Se ha asociado con lesión hepática, casi siempre colestásica o mixta [1].' },
    { icono: 'Pill', termino: 'Amoxicilina con ácido clavulánico', definicion: 'Antibiótico muy usado en infecciones de garganta, muelas y piel. En varios registros es la primera causa de lesión hepática por medicamentos [1].' },
    { icono: 'CalendarClock', termino: 'Latencia', definicion: 'Tiempo entre la primera dosis y el primer síntoma. Cada producto tiene una latencia típica que ayuda a reconocerlo.' },
    { icono: 'Users', termino: 'Fármaco acompañante', definicion: 'En RUCAM, otro producto tomado en un tiempo compatible. Si además es hepatotóxico conocido, resta 2 puntos [2].' },
  ],
  mapa: {
    centro: 'Leovigildo',
    ramas: [
      { titulo: 'Lo que muestra', icono: 'Eye', nodos: ['Ojos amarillos', 'Rasquiña', 'Orina oscura'] },
      { titulo: 'Lo que tomó', icono: 'CalendarClock', nodos: ['Antibiótico por diez días', 'Ashwagandha para dormir'] },
      { titulo: 'Lo que dice el laboratorio', icono: 'TestTube', nodos: ['R de 1,5', 'INR normal', 'Virus negativos'] },
      { titulo: 'Lo que se decide', icono: 'ClipboardCheck', nodos: ['Suspender', 'Remitir', 'Dos tarjetas', 'Seguir hasta la normalidad'] },
    ],
  },
  secciones: [
    {
      titulo: 'Antes de vender el antialérgico',
      parrafos: [
        'Lo llevas a la luz y le pides que levante la mirada. El blanco del ojo está amarillo. El barniz no llega hasta allá. Eso cambia la conversación: ya no es una venta, es una remisión.',
        'Buscas lo que no da tiempo. ¿Está confundido? No, te corrige el nombre de una canción. ¿Le sangran las encías, tiene morados? No. ¿Fiebre con escalofríos, dolor fuerte del lado derecho? Tampoco. La confusión o el sangrado pueden anunciar una falla aguda, y esas personas necesitan un centro que haga trasplantes [1]. La fiebre con dolor haría pensar en una infección de los conductos. Con cualquiera de esas respuestas saldría para urgencias en ese instante. Sin ellas, también va hoy al hospital, pero alcanzas a hacer algo valioso: la historia.',
        'Le explicas por qué no le vendes nada: «Esto no es alergia. Es la bilis que se está quedando en la sangre. Si le doy algo para la rasquiña, se le calma un poco y perdemos el día». Él se mira las palmas. «Y yo echándome aguarrás».',
      ],
    },
    {
      titulo: 'La pregunta que necesitó una silla',
      parrafos: [
        'Al principio dice que no toma nada. Le acercas una silla y cambias la pregunta: ¿qué ha tomado en los últimos seis meses, aunque ya lo haya dejado? Se acuerda de la muela. El odontólogo le mandó **amoxicilina con ácido clavulánico**, diez días. Terminó hace unas tres semanas. «Pero eso me cayó bien», aclara.',
        '¿Y algo natural? Baja la voz. Desde que enviudó duerme mal. Un cliente le regaló un frasco de **ashwagandha**, y se toma dos cápsulas cada noche. No lo había dicho porque le da pena: «Van a pensar que ando en brujerías». Le agradeces que lo cuente. Si te burlas, la próxima persona se calla.',
        'Con el celular en la mano, buscan las fechas. El frasco se lo dieron el día del concurso de bandolas. Once días después empezó el antibiótico. La rasquiña llegó a los veintinueve días de la primera tableta de antibiótico, y a los cuarenta de la primera cápsula. Le pides una foto del frasco por los cuatro lados y que lo lleve al hospital. Lo que diga la etiqueta importa. Lo que **no** diga, también: estos productos suelen tener la etiqueta equivocada [1].',
      ],
    },
    {
      titulo: 'Un laboratorio que se lee en dos divisiones',
      parrafos: [
        'La médica de urgencias te llama en la tarde con los resultados. ALT: 246, con límite de 41. Fosfatasa alcalina: 520, con límite de 130. Bilirrubina: 7,2 mg/dL. INR: 1,1.',
        'Haces las cuentas con ella en el teléfono. 246 entre 41 es 6. 520 entre 130 es 4. 6 entre 4 da **1,5**: colestásico. El INR normal dice que el hígado sigue fabricando lo suyo. La ley de Hy no se aplica, porque la fosfatasa está cuatro veces por encima.',
        'Con ese patrón, el primer sospechoso no es una pastilla. Es una piedra. En una serie de 117 casos por este antibiótico, a casi uno de cada cuatro le hicieron un estudio de los conductos biliares para descartar una obstrucción [3]. La ecografía de Leovigildo muestra conductos normales y ningún cálculo. Las hepatitis virales salen negativas. Los anticuerpos, también. El campo se va despejando, y quedan dos nombres en la hoja.',
      ],
    },
    {
      titulo: 'Dos sospechosos que se parecen demasiado',
      parrafos: [
        'Lo fácil sería culpar a la planta, porque no la formuló nadie. O al antibiótico, porque es el más famoso. Mira primero qué tan bien le queda el traje a cada uno.',
        'El **antibiótico** encaja casi a la medida. Los síntomas suelen aparecer a los 29 días de la primera dosis, y el daño prefiere a los hombres mayores: la edad promedio fue de 60 años. La ictericia y la rasquiña estuvieron en más del 80 % [3]. Que se haya sentido bien con él no lo salva.',
        'La **ashwagandha** tampoco se ve inocente. Una revisión reunió 25 personas con daño hepático por esta planta. El patrón más frecuente fue el colestásico, y la mayoría se recuperó en uno a cinco meses [4]. Hay un caso publicado en Medellín, y sus autores también llegaron a «probable» con RUCAM [5]. Dinamarca prohibió su venta [6]. En una serie de la India, las tres personas que murieron tenían ya una enfermedad crónica del hígado [7].',
        'Colestásica una, colestásico el otro. A tiempo los dos. Aquí el ojo no alcanza y hay que puntuar.',
      ],
    },
    {
      titulo: 'Siete contra seis',
      parrafos: [
        'Suspendida la planta, esperan. A los 45 días la fosfatasa bajó de 520 a 300. Recorrió 220 de los 390 que la separaban del límite: un 56 %. Ya puedes llenar las dos hojas colestásicas.',
        'Comparten casi todo: tiempo, 2; evolución, 2; edad, 1; otras causas descartadas, 2. Y en las dos el otro producto resta 2, porque es un hepatotóxico conocido tomado en el momento justo [2]. La única diferencia está en los antecedentes. La ficha del antibiótico menciona la ictericia: 2 puntos. La planta no tiene ficha, solo publicaciones: 1.',
        'Resultado: **antibiótico 7, ashwagandha 6**. Las dos caen en «probable». La regla dice que el caso se atribuye al puntaje más alto [2]. Pero sé honesto con lo que tienes: un solo punto, y ese punto depende de una ficha técnica. Si la quitaras, quedarían empatados.',
        '¿Fracasó la escala? No. Te está diciendo la verdad: con estos datos no se puede escoger con seguridad. Además fue hecha para fármacos, y con las plantas pierde pie, porque nadie sabe bien qué trae el frasco [1]. Un resultado incierto también permite decidir. Solo hay que tratar a los **dos** como culpables.',
      ],
    },
    {
      titulo: 'Las palmas limpias',
      parrafos: [
        'En el hospital decidieron lo mismo. Ninguno de los dos vuelve a entrar en su casa. Para la rasquiña, el médico le formuló colestiramina, como hicieron con la paciente de Medellín [5]. La toma lejos de las demás medicinas para que no las atrape. Nada de sedantes ni de remedios para limpiar el hígado.',
        'Le adviertes que esto va despacio. Con este antibiótico, la bilirrubina baja a la mitad en unos 18 días, pero la fosfatasa tarda casi cuatro meses en llegar a lo normal. En 11 de cada 100 personas el daño se vuelve crónico [3]. Por eso los controles siguen aunque se le vaya el amarillo. «Como el barniz», dice él, «parece seco antes de estarlo».',
        'Le entregas dos tarjetas para la billetera, una por sospechoso, y le pides que se las muestre al odontólogo. Si algún día necesita un antibiótico parecido, lo decide un especialista. Reportan el caso a farmacovigilancia con los dos productos, las dos hojas y las fotos del frasco. Los productos naturales también se reportan.',
        'Y queda lo que empezó todo: no duerme. Eso no se resuelve con otro frasco. Lo conectas con la consulta donde pueden hablar del sueño y del duelo.',
        'Vuelve al quinto mes, con los exámenes normales y un tiple en la espalda. Pone las palmas sobre el mostrador, bajo la luz. Están limpias. «Barniz sí tengo», aclara, y te muestra una uña.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Dos relojes para un síntoma',
      alt: 'La ashwagandha empezó 11 días antes que el antibiótico. La rasquiña llegó el día 29 del antibiótico y el 40 de la planta.',
      hitos: [
        { cuando: '11 días antes', titulo: 'Empieza la ashwagandha', texto: 'Dos cápsulas cada noche. No la suspende.', tono: 'alerta' },
        { cuando: 'Día 1', titulo: 'Empieza el antibiótico', texto: 'Amoxicilina con ácido clavulánico por una infección de muela.', tono: 'normal' },
        { cuando: 'Día 10', titulo: 'Última tableta', texto: 'Se siente bien. Bota la caja.', tono: 'normal' },
        { cuando: 'Día 29', titulo: 'Rasquiña y palmas amarillas', texto: 'Van 29 días del antibiótico y 40 de la planta.', tono: 'alto' },
        { cuando: 'Día 33', titulo: 'Llega a la farmacia', texto: 'Se suspende la ashwagandha. R de 1,5.', tono: 'alto' },
        { cuando: 'Día 78', titulo: 'Fosfatasa de 300', texto: 'Recorrió el 56 % del camino.', tono: 'bien' },
      ],
      fuente: 'Caso ficticio de esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Las dos hojas, lado a lado',
      alt: 'RUCAM colestásico: el antibiótico suma 7 y la ashwagandha 6. Solo difieren en el renglón de daño ya conocido.',
      columnas: ['Criterio', 'Amoxicilina con clavulánico', 'Ashwagandha'],
      filas: [
        ['Tiempo desde la primera dosis', '29 días: 2', '40 días: 2'],
        ['Caída de la fosfatasa', '56 % antes de 180 días: 2', '56 % antes de 180 días: 2'],
        ['Edad de 55 años o más', '1', '1'],
        ['Producto acompañante', 'Ashwagandha: menos 2', 'Antibiótico: menos 2'],
        ['Otras causas descartadas', '2', '2'],
        ['Daño ya conocido', 'En la ficha técnica: 2', 'Solo publicado: 1'],
        ['Reexposición', '0', '0'],
        ['Total', '7, probable', '6, probable'],
      ],
      nota: 'Los dos dejaron de tomarse antes de la mejoría, así que comparten la evolución. Eso explica buena parte del parecido.',
      fuente: 'Caso ficticio puntuado con Danan y Teschke 2015, tabla 3 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'Cuánto tarda en irse',
      alt: 'Tras amoxicilina con clavulánico, la bilirrubina baja a la mitad a los 18 días y la fosfatasa alcalina se normaliza a los 114.',
      eje: 'Días en promedio',
      barras: [
        { etiqueta: 'Bilirrubina a la mitad', valor: 18, rotulo: '18', tono: 'bien' },
        { etiqueta: 'Fosfatasa a la mitad', valor: 43, rotulo: '43', tono: 'normal' },
        { etiqueta: 'Bilirrubina de menos de 2,5', valor: 55, rotulo: '55', tono: 'normal' },
        { etiqueta: 'Fosfatasa normal', valor: 114, rotulo: '114', tono: 'alerta' },
      ],
      nota: 'Las mitades se cuentan desde el pico de cada examen. Son promedios de casos por el antibiótico solo; con dos productos no hay datos.',
      fuente: 'deLemos y colaboradores 2016 [3].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'consejo',
      titulo: 'Cómo preguntar por lo natural sin que se cierre la puerta',
      texto: 'Prueba con: «Mucha gente toma algo para dormir, para la energía o para bajar de peso. ¿Usted qué ha probado?». Da por normal la respuesta. Pide ver el frasco, no el nombre. Y agradece el dato antes de opinar.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una vecina te pide un antialérgico para la rasquiña de su papá. «Está como amarillito, pero ya le pasa». ¿Qué haces?',
      opciones: [
        { texto: 'Se lo vendo para dos días y le pido que me cuente.', correcta: false, retro: 'Dos días pueden esconder una piedra en el conducto o una falla que avanza. El antialérgico solo quita la señal.' },
        { texto: 'Le explico que eso se estudia hoy y pregunto por alarmas.', correcta: true, retro: 'Piel amarilla con rasquiña es ictericia hasta que se demuestre lo contrario. Confusión, sangrado o fiebre la vuelven una urgencia inmediata.' },
        { texto: 'Le recomiendo una dieta sin grasa y mucha agua primero.', correcta: false, retro: 'La dieta no destapa la bilis ni detiene un daño por fármacos. Retrasa la consulta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Leovigildo dice que el antibiótico «me cayó bien, así que no fue». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón: el daño se nota mientras se toma.', correcta: false, retro: 'Con este antibiótico pasa lo contrario muy a menudo: los síntomas llegan cuando ya se terminó.' },
        { texto: 'Que solo quedaría descartado si pasaran más de siete días.', correcta: false, retro: 'Siete días es demasiado poco. En la serie, casi todos los casos aparecieron dentro de las 12 semanas de la primera dosis [3].' },
        { texto: 'Que este daño suele aparecer semanas después de terminar.', correcta: true, retro: 'La mitad de las personas tuvo síntomas a los 29 días o antes, y un tratamiento común dura menos que eso [3].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Por qué cada producto resta 2 puntos en la hoja del otro?',
      opciones: [
        { texto: 'Porque los dos son dañinos conocidos y coinciden en el tiempo.', correcta: true, retro: 'Mientras haya otro culpable posible, ninguno queda demostrado. RUCAM lo convierte en puntos [2].' },
        { texto: 'Porque juntos se anulan y el riesgo total es menor.', correcta: false, retro: 'Restar puntos no significa menos daño. Significa menos certeza sobre cuál fue.' },
        { texto: 'Porque RUCAM no permite evaluar productos naturales.', correcta: false, retro: 'Sí los evalúa, y se usa para plantas. La resta se aplica igual a un fármaco.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Relee un antibiótico conocido', texto: 'Busca en la monografía qué dice de la ictericia y de quién tuvo daño hepático antes.', boton: 'Ver amoxicilina con clavulánico', ruta: '/vademecum/amoxicilina-acido-clavulanico' },
    { titulo: 'Compara con una hepatitis viral', texto: 'Otra ictericia, otra causa. Practica cómo se descarta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/hepatitis-c' },
  ],
  ejemploResuelto: {
    titulo: 'Nohemí: el mismo antibiótico, otra cara',
    enunciado: 'Nohemí, de 26 años, es árbitra de fútbol en Quibdó. Al cuarto día de amoxicilina con ácido clavulánico tuvo náuseas y lo suspendió. ALT 360, con límite de 40. Fosfatasa 180, con límite de 120. Bilirrubina 1,4 mg/dL. No toma nada más ni bebe. A los 25 días la ALT está en 150. Se descartaron las siete causas principales, pero no los otros virus. La ficha menciona el daño. ¿Cuánto suma?',
    pasos: [
      { titulo: 'Índice R', accion: '9 entre 1,5 da **6**: hepatocelular.', porque: 'En la serie, una de cada cuatro personas tuvo este patrón [3]. Colestásico es lo habitual, no lo obligatorio.' },
      { titulo: 'Tiempo', accion: 'Cuatro días: **1 punto**.', porque: 'Menos de cinco días es posible, pero menos típico [2].' },
      { titulo: 'Evolución', accion: 'Bajó 210 de 320, un 66 %, antes de 30 días: **2**.', porque: 'En la hoja hepatocelular se sigue la ALT y el plazo es corto.' },
      { titulo: 'Lo demás', accion: 'Riesgo 0, acompañantes 0, otras causas **1**, ficha **2**.', porque: 'Las siete principales valen 1. Para 2 faltan los otros virus.' },
      { titulo: 'Total', accion: '1, 2, 1 y 2 suman **6**: probable.', porque: 'El mismo nivel de Leovigildo, con una historia muy distinta.' },
    ],
    conclusion: 'No descartas un fármaco porque el patrón o la edad no sean los de siempre. Lo típico orienta; no manda. Nohemí recibe su tarjeta y la indicación de avisar antes de cualquier antibiótico.',
  },
  practica: {
    titulo: 'La bolsa de Teodolinda', objetivo: [2, 3, 4],
    enunciado: 'Teodolinda, de 52 años, borda en Cartago. Lleva una semana sin apetito y con la orina oscura. Trae atorvastatina, que toma hace seis años, y cápsulas de cúrcuma para las rodillas, que empezó hace 50 días. ALT 615, con límite de 41. Fosfatasa 150, con límite de 120. Bilirrubina 3,1 mg/dL. «La cúrcuma no es, porque es natural. Debe ser la del colesterol».',
    preguntas: [
      '¿Cuál es el índice R y se cumple la ley de Hy?',
      '¿Cuál de los dos productos encaja mejor y por qué?',
      '¿Qué haces hoy y qué datos anotas para la remisión?',
    ],
    pistas: [
      'Calcula las veces de cada enzima. Luego revisa las tres condiciones de la ley.',
      'Compara la latencia de cada uno.',
      'Piensa en qué necesita saber quien la reciba en urgencias.',
    ],
    solucion: [
      '**Índice R.** 615 entre 41 es 15. 150 entre 120 es 1,25. 15 entre 1,25 da **12**: hepatocelular.',
      '**Ley de Hy.** Se cumple: ALT de 15 veces, bilirrubina de más de 2,5 y fosfatasa por debajo de dos veces. No puede esperar.',
      '**El que encaja.** La cúrcuma: 50 días frente a seis años. En los casos publicados, su lesión es casi siempre hepatocelular [6]. La atorvastatina no queda libre, porque también se ha asociado con daño, pero su tiempo es mucho menos típico.',
      '**Hoy.** No toma más cúrcuma y va al hospital. El médico decide sobre la atorvastatina mientras se aclara la causa. Escribes productos, dosis, fechas de inicio, exámenes con sus límites, y mandas el frasco.',
      '«Natural» describe de dónde viene algo, no lo que hace en el hígado.',
    ],
  },
  caso: {
    titulo: 'El regalo de la cuñada', objetivo: 4,
    contexto: 'Dos semanas después de la remisión, la cuñada de Leovigildo le trae un «limpiador hepático»: extracto de té verde, cúrcuma y cardo. Él mejora, pero la rasquiña no lo deja dormir. Te pregunta por teléfono si puede empezar esta noche, «ya que no es ninguno de los dos prohibidos».',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Que lo tome, porque el cardo protege el hígado.', correcta: false, retro: 'La mezcla trae dos ingredientes con daño hepático documentado. Un componente con buena fama no compensa a los otros.' },
      { texto: 'Que espere a que la bilirrubina baje a la mitad.', correcta: false, retro: 'No hay un momento bueno para sumar un producto que puede dañar. Tampoco tiene un beneficio demostrado que lo justifique.' },
      { texto: 'Que tome media dosis y repita los exámenes en un mes.', correcta: false, retro: 'Este daño no depende mucho de la dosis. Y si los exámenes empeoran, ya nadie sabrá por cuál producto.' },
      { texto: 'Que no lo tome y consulte al médico por la rasquiña.', correcta: true, retro: 'El té verde puede causar una lesión grave: en una serie, cerca de un tercio de los casos lo fue [6]. La rasquiña tiene tratamiento médico, y no dormir es un motivo válido para adelantar la cita.' },
    ],
  },
  errores: [
    { error: 'Tratar la rasquiña como alergia sin mirar los ojos.', correccion: 'Mira el blanco del ojo con luz natural y pregunta por la orina. Son diez segundos.' },
    { error: 'Culpar a la planta porque no fue formulada, o absolverla por ser natural.', correccion: 'Los dos son prejuicios. Se comparan tiempos y se puntúa cada producto [2].' },
    { error: 'Dar por ganador al que tiene un punto más.', correccion: 'Un punto no es una prueba. Con dos productos en «probable», se evitan los dos.' },
    { error: 'Suspender los controles cuando se va el color amarillo.', correccion: 'La fosfatasa puede tardar casi cuatro meses, y 11 de cada 100 personas quedan con un daño crónico [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Dónde miras para distinguir una ictericia de una mancha en la piel?', respuesta: 'En el blanco de los ojos, con luz natural.' },
    { objetivo: 2, pregunta: '¿Cuál es la latencia típica de la amoxicilina con ácido clavulánico?', respuesta: 'Cerca de un mes desde la primera dosis, muchas veces cuando el tratamiento ya terminó.' },
    { objetivo: 3, pregunta: 'ALT 164 con límite de 41 y fosfatasa 390 con límite de 130. ¿Cuál es el índice R?', respuesta: '164 entre 41 es 4. 390 entre 130 es 3. 4 entre 3 da 1,3: colestásico.' },
    { objetivo: 3, pregunta: '¿Qué renglón separó las dos hojas de Leovigildo?', respuesta: 'El del daño ya conocido: el antibiótico lo tiene en la ficha técnica y la planta solo en publicaciones.' },
    { objetivo: 4, pregunta: '¿Por qué se reportan los dos productos y no solo el de mayor puntaje?', respuesta: 'Porque los dos quedaron en probable. Quien analice muchos reportes necesita ver la combinación completa.' },
  ],
  resumen: [
    'Rasquiña con ojos amarillos y orina oscura **no es una alergia**: se remite el mismo día.',
    'La amoxicilina con ácido clavulánico da síntomas cerca del **día 29**, muchas veces cuando ya se terminó [3].',
    'La **ashwagandha** también causa lesión colestásica [4]. Pregunta por lo natural sin juzgar y pide el frasco.',
    '**Una hoja por producto.** Si los dos quedan en «probable», se evitan los dos.',
    'Los controles siguen hasta que la fosfatasa sea normal, aunque la piel ya no esté amarilla.',
  ],
  referencias: [AASLD, RUCAM, DELEMOS, MCINTYRE, MEDELLIN, BJORNSSON, PHILIPS],
  keywords: [
    'amoxicilina clavulánico hígado', 'ictericia por amoxicilina', 'ashwagandha hígado', 'ashwagandha efectos adversos', 'hepatitis colestásica', 'caso clínico DILI',
    'lesión hepática por plantas', 'RUCAM caso clínico', 'índice R colestásico', 'rasquiña e ictericia', 'cúrcuma hígado', 'té verde hígado',
    'farmacovigilancia productos naturales', 'farmacología gastrointestinal',
  ],
};
