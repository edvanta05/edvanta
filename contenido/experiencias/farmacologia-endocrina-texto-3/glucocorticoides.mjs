/**
 * El caso de Teotiste es ficticio, construido para estudiar. También los de la práctica, el ejemplo y el caso corto.
 *
 * Fuentes abiertas el 22-dic-2026.
 * Texto completo: guía conjunta ESE/ES de 2024 y Lightman 2020. Liu 2013, leída en las partes de mecanismo,
 *   equivalencias, hueso, glucosa, ojos, piel, estómago, ánimo, infección y vacunas.
 * Solo resumen: Waljee 2017.
 *
 * Tabla de equivalencias: una sola, la de la guía de 2024 (tabla 1). Es la que usan el texto, la figura, el ejemplo, la
 *   práctica y la clase 23. Liu 2013 coincide en todo menos en dexametasona (0,75 mg) y betametasona (0,6 mg); las
 *   fichas técnicas que cita el vademécum del sitio dan 7,5 veces la prednisona para la dexametasona (0,67 mg) y
 *   0,75 mg para la betametasona. La clase muestra la diferencia. La potencia relativa del deflazacort de la guía (1,0)
 *   no cuadra con su propia dosis (7,5 mg), así que no se cita.
 *
 * Cálculos propios (comprobados con un script):
 *   4 mg de dexametasona ÷ 0,5 × 5 = 40 mg de prednisona; con 0,75: 26,7 mg; con 7,5 veces: 30 mg.
 *   Hidrocortisona a prednisona: ÷ 4. Tramos de Liu: 40, 80 y 120 mg de hidrocortisona = 10, 20 y 30 mg de prednisona.
 *   Práctica: hidrocortisona 100 mg = 25; metilprednisolona 16 mg = 20; deflazacort 30 mg = 20; dexametasona 8 mg = 80.
 *   Ejemplo: metilprednisolona 8 mg = 10; betametasona 0,5 × 4 = 2 mg = 20.
 *
 * Coherencia: el curso de Asma y EPOC dice que con cinco días no hace falta bajar la dosis poco a poco. Aquí se
 *   sostiene lo mismo, con la guía de 2024, y se remite a la clase siguiente.
 */
import { liu13, guia24, lightman, waljee } from './fuentes.mjs';

export default {
  titulo: 'Glucocorticoides: mecanismo, equivalencias y efectos adversos',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy vamos a pesar. En una compra de café saben que cuatro arrobas no son cuatro libras, aunque el número sea el mismo. Con los corticoides pasa igual, y ahí empieza esta historia.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué los glucocorticoides ayudan y dañan con el mismo mecanismo, convertir la dosis de uno en la de otro con una sola tabla, y reconocer sus efectos adversos según el momento en que aparecen.',
  gancho: {
    titulo: 'Un poquito menos',
    texto: 'Teotiste tiene sesenta y un años y recibe café en una cooperativa de Chaparral, en el Tolima. Desde hace ocho meses toma prednisona de 5 miligramos por una artritis reumatoide. El lunes se le acabó y no había en el pueblo. Alguien le ofreció una salida: «Llévese dexametasona de 4. Es de la misma familia y es hasta un poquito menos». Sonaba prudente. Hoy es domingo. Lleva seis noches casi sin dormir, se levanta a orinar a cada rato y tiene una sed que no se le quita. «Eso sí», te dice, «las manos no me duelen nada». Ese «no me duelen nada» también es una pista.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional de bata blanca muestra una cartilla ilustrada a cuatro personas sentadas alrededor de una mesa redonda.',
      pie: 'Explicar una equivalencia no es repetir un número. Es lograr que quien se la lleva entienda cuánto está tomando de verdad.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cadera-con-necrosis-por-corticoide.webp', ancho: 750, alto: 555, credito: { fuente: 'Karadeniz OC, Afacan MY, Özmen E, et al. Cureus. 2025;17(11):e96317, figura 1', url: 'https://doi.org/10.7759/cureus.96317', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
      alt: 'Dos resonancias de las caderas vistas de frente. En la cabeza de los dos fémures hay zonas de señal distinta, con borde irregular.',
      pie: 'Osteonecrosis: una parte de la cabeza del fémur se quedó sin riego y murió. Se ve en las dos caderas de un hombre de 59 años que había tomado metilprednisolona unos cuarenta días. El dolor empezó cuatro meses después.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/catarata-en-los-dos-ojos-por-gotas-de-corticoide.webp', ancho: 669, alto: 239, credito: { fuente: 'Peng X, Xu X, Li W. BMC Ophthalmol. 2026;26:285, figura 7', url: 'https://doi.org/10.1186/s12886-026-04829-2', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Los dos ojos de una persona vistos de cerca con una luz en franja. En el centro de cada pupila se ve una zona blanquecina.',
      pie: 'Catarata en la parte de atrás del cristalino, en los dos ojos de un joven de 18 años. Usó gotas con corticoide después de una cirugía, y solo en un ojo. También le subió la presión de los dos. Las gotas cuentan cuando preguntas por corticoides.',
    },
  ],
  activacion: [
    {
      pregunta: 'De la primera clase: ¿qué hace el cerebro cuando ve glucocorticoide de sobra?',
      respuesta: 'Deja de pedir. Bajan la CRH y la ACTH, y la corteza suprarrenal se queda sin trabajo.',
    },
    {
      pregunta: 'Sin calcular: ¿4 mg de dexametasona son más, menos o lo mismo que 5 mg de prednisona?',
      respuesta: 'Mucho más. Guarda tu respuesta y compárala con la cuenta que hacemos en la tercera sección.',
    },
  ],
  objetivos: [
    'Explicar el mecanismo de los glucocorticoides y por qué traen efectos buenos y malos.',
    'Convertir la dosis de un glucocorticoide en la de otro con la tabla de la guía de 2024.',
    'Reconocer los efectos adversos según aparezcan en días, semanas o meses.',
    'Orientar a quien toma un glucocorticoide sin que lo suspenda de golpe.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Glucocorticoide', definicion: 'Medicamento que imita al cortisol. Calma la inflamación y frena las defensas [1].' },
    { icono: 'Scale', termino: 'Equivalencia', definicion: 'La dosis de cada uno que hace más o menos el mismo efecto. Es una guía, no una medida exacta [2].' },
    { icono: 'Timer', termino: 'Duración del efecto', definicion: 'Cuánto sigue actuando en los tejidos. Va de 8 horas con la hidrocortisona a 72 con la dexametasona [2].' },
    { icono: 'Droplets', termino: 'Efecto mineralocorticoide', definicion: 'Retener sal y perder potasio. La hidrocortisona lo tiene; la dexametasona, casi nada [1].' },
    { icono: 'Users', termino: 'Síndrome de Cushing', definicion: 'El aspecto que deja el exceso: cara redonda, grasa en el abdomen, piel fina y moretones [2].' },
  ],
  mapa: {
    centro: 'Glucocorticoides',
    ramas: [
      { titulo: 'Cómo actúan', icono: 'FileText', nodos: ['Entran a la célula', 'Cambian qué genes trabajan', 'Inflamación y todo lo demás'] },
      { titulo: 'Equivalen a 5 de prednisona', icono: 'Scale', nodos: ['Hidrocortisona 20', 'Metilprednisolona 4', 'Dexametasona 0,5'] },
      { titulo: 'En días', icono: 'Clock', nodos: ['Azúcar alta', 'Insomnio, ánimo'] },
      { titulo: 'En meses', icono: 'CalendarClock', nodos: ['Hueso, ojos, piel', 'Eje apagado'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una orden que llega a toda la casa',
      parrafos: [
        '¿Por qué a Teotiste le dejaron de doler las manos y, al mismo tiempo, se le quitó el sueño? Porque es la **misma acción**, vista en dos lugares.',
        'El glucocorticoide atraviesa la pared de la célula y se une a un receptor que espera adentro. Juntos llegan al núcleo, donde están los genes. Allí hacen dos cosas. Encienden algunos que calman la inflamación. Y silencian otros que la producen [1].',
        'Eso explica dos cosas que verás a diario. La primera: aunque algo se note en horas, el efecto completo toma tiempo, porque hay que fabricar proteínas nuevas. La segunda: casi todas las células tienen ese receptor. La orden no va solo a la articulación. Le llega también al hígado, al hueso, al ojo y al cerebro. Por eso hay alivio en las manos y desvelo en la cama.',
        'En el hígado, esa orden dice «suelta azúcar». En una emergencia salva. Durante seis días de más, enferma.',
      ],
    },
    {
      titulo: 'Arrobas y libras',
      parrafos: [
        'Le preguntas a Teotiste cuánto café entra en un día bueno. «Cuarenta arrobas», dice, sin dudar. «¿Y si yo le anoto cuarenta libras?». Se ríe. «Lo echo de la bodega».',
        'Los corticoides son una familia donde cada miembro se pesa en su propia medida. Todos hacen algo parecido. Lo que cambia es **cuánto hace falta**. Por eso se comparan contra una referencia, que suele ser la prednisona de 5 miligramos.',
        'La guía conjunta de Europa y Estados Unidos, de 2024, da estas cifras. Cinco miligramos de prednisona, o de prednisolona, equivalen a **veinte** de hidrocortisona. A **cuatro** de metilprednisolona. A siete y medio de deflazacort. Y a **medio miligramo** de dexametasona o de betametasona [2].',
        'La misma guía aclara que son aproximaciones. Cambian con la persona y con la vía [2]. Y no todas las tablas coinciden. Una revisión canadiense pone la dexametasona en 0,75 y la betametasona en 0,6 [1]. En esta clase y en la que sigue usamos una sola, la de la guía, para que las cuentas cuadren.',
        'Hay una segunda diferencia: **cuánto dura**. La hidrocortisona actúa unas ocho a doce horas. La prednisona, entre doce y treinta y seis. La dexametasona puede llegar a setenta y dos [2]. Es un huésped que se queda tres días. Por eso apaga más el eje, y por eso no suele ser la opción para meses de tratamiento.',
        'Y una tercera, que se nota en los tobillos. Algunos también le ordenan al riñón guardar sal y agua. La hidrocortisona lo hace. La prednisona, un poco menos. La dexametasona, casi nada [1]. La tabla de equivalencias no cuenta eso: solo compara el efecto sobre la inflamación.',
      ],
    },
    {
      titulo: 'La cuenta de Teotiste',
      parrafos: [
        'Hagámosla juntos. Medio miligramo de dexametasona equivale a cinco de prednisona. ¿Cuántas veces cabe medio en cuatro? Ocho. Ocho por cinco, **cuarenta**.',
        'Pasó de 5 miligramos de prednisona a unos 40. Ocho veces más, durante seis días. Si usas la tabla canadiense, la cuenta da cerca de veintisiete. También es más de cinco veces su dosis. Con cualquiera de las dos, lo que le vendieron como «un poquito menos» era muchísimo más.',
        'Ahora sus síntomas dejan de ser un misterio. Le mides el azúcar: **268**. En una población de más de once mil personas, el riesgo de azúcar alta subía por escalones con la dosis. En el escalón más alto era unas diez veces mayor [1]. Con cuarenta miligramos de prednisona, ella está en ese escalón.',
        '¿Y el sueño? El cortisol del cuerpo baja en la noche [3]. El de ella no bajaba nunca. Además tomaba la tableta a las ocho de la noche, «para que no se me olvidara».',
      ],
    },
    {
      titulo: 'Lo que aparece en días y lo que espera meses',
      parrafos: [
        'Ordenar los efectos adversos por fecha ayuda a buscarlos cuando toca. **En los primeros días** cambian el azúcar, el sueño y el ánimo. Hay quien se siente eufórico y quien se vuelve irritable [1]. Si alguien habla de hacerse daño, oye voces o deja de ser quien es, eso va a urgencias.',
        '**En las semanas** aparece el riesgo de infección. Y con una dificultad añadida: el corticoide apaga la fiebre y el dolor que suelen avisar [1]. Ni siquiera un ciclo corto es inocente. En un estudio con más de un millón y medio de adultos en Estados Unidos, el mes siguiente a un ciclo corto hubo más infecciones graves, más trombos y más fracturas [4]. Siguen siendo raros. Pero es una razón para no usarlos por cualquier dolor.',
        '**En los meses** se resiente el hueso. Con 5 miligramos al día de prednisolona, la densidad baja y las fracturas aumentan entre el tercer y el sexto mes [1]. Teotiste llevaba ocho con esa dosis, y nadie le había hablado de sus huesos. La cadera puede además quedarse sin riego y doler. Un dolor nuevo en la ingle, en quien ha tomado corticoides, se estudia.',
        'También cambian los ojos. Puede formarse una catarata, y puede subir la presión del ojo **sin doler** [1]. Y cambia el espejo: cara redonda, moretones, piel de papel. En quienes toman menos de 5 miligramos le pasa a cuatro de cada cien. Por encima de siete y medio, a una de cada cuatro [1].',
        'Una pregunta ayuda a encontrar lo que nadie te cuenta: «¿Usa alguna crema, gota, inhalador o le han puesto inyecciones en las articulaciones?». Muchas personas solo llaman corticoide a la tableta. El cuerpo los suma todos, y las inyecciones en una articulación apagan el eje tanto como las tabletas [2].',
        'Nada de esto quiere decir que el corticoide sea un enemigo. A Teotiste le permite cerrar la mano. Quiere decir que se usa **la dosis más baja, durante el tiempo más corto** que sirva. Y que alguien lleva la cuenta.',
      ],
    },
    {
      titulo: 'Qué no hacer un domingo',
      parrafos: [
        'La tentación es quitarle todo y mandarla a dormir. No puedes. Lleva ocho meses con corticoide. Su eje puede estar dormido, y suspender de golpe es peligroso [2]. De eso trata la clase que viene.',
        'Llamas a su médico con tres datos: la dosis de antes, la de ahora traducida a prednisona y el azúcar. Él decide que vuelva a su prednisona de 5, que tú sí tienes. Pide que le midan el azúcar esos días y la cita para el martes.',
        'A ella le explicas qué no espera al martes. Si vomita, si respira rápido, si se confunde o si el azúcar sigue subiendo, va a **urgencias**. Y lo mismo si aparece fiebre.',
        'Le cambias la hora: con el desayuno, no de noche. Le recuerdas que no la mezcle por su cuenta con naproxeno o ibuprofeno. Juntos, el riesgo de daño en el estómago se multiplica **casi por cuatro** [1].',
        'El jueves regresó. Había dormido. El azúcar iba bajando. El médico le pidió una densitometría, la primera de su vida. Sacó de la cartera una hoja con dos columnas, escrita con letra de bodega. Una decía «prednisona» y la otra, «dexametasona». Al pie: «Arrobas y libras. No mezclar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'La misma orden, en varios sitios',
      alt: 'Esquema del mecanismo de los glucocorticoides: entran a la célula, se unen al receptor, llegan al núcleo y cambian la actividad de los genes, con efectos en articulación, hígado, hueso y cerebro.',
      origen: 'El glucocorticoide entra a la célula y se une a su receptor',
      nodos: [
        { dibujo: 'celula', titulo: 'Núcleo', efecto: 'Enciende y silencia genes', texto: 'Menos señales de inflamación.', tono: 'bien' },
        { icono: 'Hand', titulo: 'Articulación', efecto: 'Baja la inflamación', texto: 'El efecto que se busca.', tono: 'bien' },
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Sale más azúcar', texto: 'Se nota en horas o días.', tono: 'alerta' },
        { icono: 'Layers', titulo: 'Hueso', efecto: 'Se forma menos', texto: 'Se nota en meses.', tono: 'alto' },
        { dibujo: 'cerebro', titulo: 'Cerebro', efecto: 'Sueño, ánimo y eje', texto: 'Deja de pedir cortisol.', tono: 'alerta' },
      ],
      resultado: 'No hay un glucocorticoide que haga solo la parte buena. Se maneja con dosis y tiempo.',
      fuente: 'Liu et al., 2013 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Equivalencias de los glucocorticoides',
      alt: 'Tabla de equivalencias: hidrocortisona 20 mg, cortisona 25, deflazacort 7,5, prednisona y prednisolona 5, metilprednisolona y triamcinolona 4, dexametasona y betametasona 0,5, con la duración de cada una.',
      columnas: ['Glucocorticoide', 'Dosis equivalente', 'Duración del efecto'],
      filas: [
        ['Hidrocortisona', '20 mg', '8 a 12 horas'],
        ['Cortisona', '25 mg', '8 a 12 horas'],
        ['Deflazacort', '7,5 mg', 'No definida'],
        ['Prednisona o prednisolona', '5 mg', '12 a 36 horas'],
        ['Metilprednisolona', '4 mg', '12 a 36 horas'],
        ['Triamcinolona', '4 mg', '12 a 36 horas'],
        ['Dexametasona', '0,5 mg', '36 a 72 horas'],
        ['Betametasona', '0,5 mg', '36 a 72 horas'],
      ],
      nota: 'Valen por vía oral o por la vena y no cuentan el efecto sobre la sal. Otras fuentes dan 0,75 mg para la dexametasona y entre 0,6 y 0,75 para la betametasona. La tabla sirve para entender y para avisar. El cambio de uno por otro lo decide el médico.',
      fuente: 'Guía conjunta ESE/ES, 2024, tabla 1 [2]; diferencias: Liu et al., 2013 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'A más dosis, más riesgo de azúcar alta',
      alt: 'Gráfico de barras con la razón de posibilidades de azúcar alta según la dosis diaria en equivalente de prednisona: 1,8 con menos de 10 mg; 3,0 de 10 a menos de 20; 5,8 de 20 a menos de 30; 10,3 con 30 o más.',
      eje: 'Cuánto aumenta la posibilidad de azúcar alta (1 = sin corticoide)',
      barras: [
        { etiqueta: 'Menos de 10 mg al día', valor: 1.77, rotulo: '1,8', tono: 'normal' },
        { etiqueta: 'De 10 a menos de 20 mg', valor: 3.02, rotulo: '3,0', tono: 'alerta' },
        { etiqueta: 'De 20 a menos de 30 mg', valor: 5.82, rotulo: '5,8', tono: 'alto' },
        { etiqueta: '30 mg o más', valor: 10.34, rotulo: '10,3', tono: 'alto' },
      ],
      nota: 'Las dosis están en prednisona. El estudio las da en hidrocortisona (1 a 39, 40 a 79, 80 a 119 y 120 mg o más); se dividieron por cuatro, según la tabla de equivalencias. Teotiste recibía el equivalente a 40 mg.',
      fuente: 'Estudio de más de 11.000 personas, citado por Liu et al., 2013 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'Qué vigilar y cuándo',
      alt: 'Línea de tiempo de los efectos adversos: horas y días, azúcar, sueño y ánimo; semanas, infección y eje; de tres a seis meses, hueso y aspecto; un año o más, ojos.',
      hitos: [
        { cuando: 'Horas y días', titulo: 'Azúcar, sueño y ánimo', texto: 'Medir glucosa si hay diabetes o riesgo. Tomarlo en la mañana.', tono: 'alerta' },
        { cuando: 'Semanas', titulo: 'Infecciones y eje', texto: 'Fiebre que casi no se siente. No suspender de golpe después de 3 o 4 semanas.', tono: 'alto' },
        { cuando: '3 a 6 meses', titulo: 'Hueso y aspecto', texto: 'Sube el riesgo de fractura. Preguntar por densitometría.', tono: 'alto' },
        { cuando: 'Un año o más', titulo: 'Ojos', texto: 'Catarata y glaucoma. Control con oftalmología.', tono: 'alerta' },
      ],
      nota: 'Son los momentos en que suelen aparecer. Con dosis altas algunos se adelantan.',
      fuente: 'Liu et al., 2013 [1]; guía conjunta ESE/ES, 2024 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '4 mg = 40 mg', titulo: 'De dexametasona a prednisona',
      texto: 'Cuatro miligramos de dexametasona equivalen a unos cuarenta de prednisona según la guía de 2024. El número pequeño engaña.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Ni cambiarlo ni quitarlo por cuenta propia',
      texto: 'Quien lleva semanas con un corticoide no lo reemplaza por otro ni lo suspende sin hablar con su médico. Las dos cosas pueden terminar en urgencias.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una fórmula dice metilprednisolona 16 mg al día. Quieres saber si es mucho. ¿A cuánta prednisona equivale?',
      opciones: [
        { texto: '16 mg, porque son de la misma familia', correcta: false, retro: 'Comparten familia, no medida. Cuatro de metilprednisolona valen por cinco de prednisona.' },
        { texto: '20 mg, porque cuatro equivalen a cinco', correcta: true, retro: 'Correcto. En 16 hay cuatro veces cuatro, y cuatro por cinco son veinte.' },
        { texto: '64 mg, porque es cuatro veces más fuerte', correcta: false, retro: 'Ese número compara mal. La diferencia con la prednisona es pequeña: cuatro contra cinco.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre toma 20 mg de prednisona desde hace dos meses. Tiene tos y se siente «raro», pero sin fiebre. ¿Qué te preocupa?',
      opciones: [
        { texto: 'Nada por ahora: sin fiebre, una infección es improbable', correcta: false, retro: 'El corticoide puede apagar la fiebre. Su ausencia no tranquiliza.' },
        { texto: 'Que sea alergia al medicamento y deba dejarlo hoy mismo', correcta: false, retro: 'Tos y malestar no apuntan a eso, y dejarlo de golpe a los dos meses es peligroso.' },
        { texto: 'Una infección escondida, porque el corticoide tapa las señales', correcta: true, retro: 'Eso es. Lo ve un médico hoy, sin suspender el corticoide. Con ahogo o confusión, urgencias.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'Compara dos fuentes',
      texto: 'La monografía del sitio usa la cifra de una ficha técnica, un poco distinta a la de la guía. Búscala y calcula cuánto cambia la cuenta de Teotiste.',
      boton: 'Abrir dexametasona', ruta: '/vademecum/dexametasona',
    },
    {
      titulo: 'El hueso, en un caso',
      texto: 'Aquí se decide cómo cuidar un esqueleto en riesgo. Mira qué preguntas le harías a Teotiste.',
      boton: 'Resolver el caso de osteoporosis', ruta: '/casos-clinicos/osteoporosis',
    },
  ],
  ejemploResuelto: {
    titulo: 'Sumar lo que nadie ha sumado',
    enunciado: 'Un hombre de 55 años con diabetes toma metilprednisolona de 8 mg al día por una enfermedad del pulmón. Otro médico, que no lo sabía, le formula betametasona de 0,5 mg, cuatro tabletas al día, por un brote. El azúcar le subió de 140 a 290. Trae las dos cajas.',
    pasos: [
      { titulo: 'Traduce la primera', accion: 'Metilprednisolona: 8 ÷ 4 = 2; 2 × 5 = 10 mg de prednisona.', porque: 'Cuatro miligramos valen por cinco de prednisona.' },
      { titulo: 'Traduce la segunda', accion: 'Betametasona: 0,5 × 4 = 2 mg al día; 2 ÷ 0,5 = 4; 4 × 5 = 20 mg de prednisona.', porque: 'Medio miligramo vale por cinco.' },
      { titulo: 'Suma', accion: '10 + 20 = 30 mg de prednisona al día.', porque: 'Son de la misma familia: los efectos se acumulan.' },
      { titulo: 'Une con el síntoma', accion: 'Pasó del equivalente de 10 a 30 mg. En el gráfico, dos escalones más arriba.', porque: 'El azúcar de 290 tiene una explicación, y no es un descuido suyo con la comida.' },
      { titulo: 'Decide con quién hablar', accion: 'Llamas a los dos médicos hoy, con la suma escrita. Él no suspende la metilprednisolona.', porque: 'Es un tratamiento largo: quitarlo de golpe tiene su propio peligro.' },
      { titulo: 'Deja la alarma', accion: 'Vómito, respiración rápida, mucho sueño o confusión: urgencias.', porque: 'Con diabetes y el azúcar en 290, la espera tiene límite.' },
    ],
    conclusion: 'Cada fórmula, sola, parecía razonable. El problema estaba en la suma, y la farmacia era el único lugar donde se juntaban las dos cajas.',
  },
  practica: {
    titulo: 'La báscula de los corticoides', objetivo: [2, 4],
    enunciado: 'Con la tabla de equivalencias a la mano, revisa cuatro fórmulas del día. A: hidrocortisona 100 mg al día. B: metilprednisolona 16 mg al día. C: deflazacort 30 mg al día. D: dexametasona 8 mg al día.',
    preguntas: [
      'Traduce cada una a prednisona.',
      'Ordénalas de menor a mayor. ¿Cuál engaña más por su número?',
      'La persona de la fórmula C lleva dos meses y quiere cambiarla por dexametasona de 4 mg «porque es más barata». ¿Qué le dices?',
    ],
    pistas: [
      'Divide la dosis por su equivalente y multiplica por cinco.',
      'Para la C: ¿cuántas veces cabe 7,5 en 30?',
    ],
    solucion: [
      'A: 100 ÷ 20 × 5 = 25 mg. B: 16 ÷ 4 × 5 = 20 mg. C: 30 ÷ 7,5 × 5 = 20 mg. D: 8 ÷ 0,5 × 5 = 80 mg.',
      'B y C empatan con 20, sigue A con 25 y D con 80. Engaña la D: tiene el número más pequeño y es la más alta.',
      'Que no. Cuatro miligramos de dexametasona equivalen a unos 40 de prednisona: el doble de lo que toma. Además dura mucho más y apaga más el eje.',
      'Si el problema es el costo, se habla con el médico para buscar otra opción. No se suspende mientras tanto.',
    ],
  },
  caso: {
    titulo: 'La rodilla y las dos cajas', objetivo: [4, 3],
    contexto: 'Una mujer de 67 años toma prednisona de 10 mg desde hace tres meses por una polimialgia. Le duele la rodilla y pide naproxeno. Tuvo una úlcera hace años. Hoy no tiene dolor de estómago ni ha visto sangre.',
    pregunta: '¿Qué es lo más prudente?',
    opciones: [
      { texto: 'Vendérselo por pocos días, junto con un antiácido', correcta: false, retro: 'Con corticoide y una úlcera previa, el riesgo digestivo sube mucho. El antiácido no lo resuelve.' },
      { texto: 'No vendérselo, y llamar a su médico por otra opción', correcta: true, retro: 'Correcto. La combinación casi cuadruplica el riesgo. Si viera heces negras o vomitara sangre, iría a urgencias.' },
      { texto: 'Vendérselo, y que deje la prednisona esos días', correcta: false, retro: 'Lleva tres meses: suspenderla de golpe es peligroso. Cambias un riesgo por otro peor.' },
    ],
  },
  errores: [
    { error: 'Comparar corticoides por los miligramos de la caja.', correccion: 'Cada uno tiene su medida. Se traducen a prednisona con la tabla [2].' },
    { error: 'Sumar dos corticoides sin darse cuenta.', correccion: 'Traduce los dos a prednisona y suma. Pregunta también por inyecciones, inhaladores y cremas [2].' },
    { error: 'Tranquilizarse porque no hay fiebre.', correccion: 'El corticoide puede tapar la fiebre y el dolor de una infección [1].' },
    { error: 'Tomarlo en la noche.', correccion: 'En la mañana se parece más al ritmo del cuerpo y molesta menos el sueño [1].' },
    { error: 'Pensar que un ciclo corto no tiene riesgo.', correccion: 'En el mes siguiente hubo más infecciones graves, trombos y fracturas, aunque fueron raros [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué un mismo corticoide quita el dolor y sube el azúcar?', respuesta: 'Porque da la misma orden en muchas células: en la articulación calma la inflamación y en el hígado hace salir azúcar.' },
    { objetivo: 2, pregunta: '¿A cuánta prednisona equivalen 2 mg de dexametasona según la guía de 2024?', respuesta: 'A 20 mg. Medio miligramo vale por cinco, y en dos hay cuatro medios.' },
    { objetivo: 3, pregunta: '¿Qué efectos esperas en días y cuáles en meses?', respuesta: 'En días, azúcar alta, insomnio y cambios de ánimo. En meses, daño del hueso, de los ojos y de la piel.' },
    { objetivo: 4, pregunta: 'Lleva ocho meses con prednisona y se siente mal. ¿Por qué no le dices que la deje hoy?', respuesta: 'Porque su eje puede estar dormido y quedarse sin corticoide de golpe es peligroso. Se llama al médico.' },
  ],
  resumen: [
    'El glucocorticoide cambia qué genes trabajan en casi todas las células. Lo bueno y lo malo vienen juntos.',
    'Cinco de prednisona equivalen a 20 de hidrocortisona, 4 de metilprednisolona y 0,5 de dexametasona.',
    'En días: azúcar, sueño y ánimo. En meses: hueso, ojos y piel. La infección puede llegar sin fiebre.',
    'La dosis más baja, el tiempo más corto y en la mañana.',
    'Nadie que lleve semanas con un corticoide lo cambia o lo deja por su cuenta.',
  ],
  referencias: [liu13, guia24, lightman, waljee],
  keywords: ['glucocorticoides', 'equivalencias de corticoides', 'dexametasona a prednisona', 'prednisona', 'metilprednisolona', 'efectos adversos de los corticoides', 'azúcar alta por corticoides', 'osteoporosis por corticoides'],
};
