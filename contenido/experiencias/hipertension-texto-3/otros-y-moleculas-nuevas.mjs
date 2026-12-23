/**
 * El caso de Trinidad es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Fuentes abiertas el 22 y 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Brie 2026 (qué dice ESC 2024), Cao 2022, Rabie 2025, Akinleye 2023, Ali 2026, Rodrigues 2026, Jackson 2026,
 *   Chatzitomaris 2019 (foto).
 * Solo resumen: ReHOT, BaxHTN, Bax24, Launch-HTN, PRECISION, KARDIA-1, KARDIA-2, Corrêa 2026 (resultado de KARDIA-3) y Tavethia 2026.
 * No se abrió la guía ESC 2024 ni una ficha técnica: la red del entorno bloquea esos sitios.
 *
 * Aprobaciones: las de Estados Unidos (aprocitentán 2024, baxdrostat 15-may-2026) salen de artículos, no de la página de la FDA.
 *   No se comprobó si alguno tiene registro en Colombia. La clase no lo afirma y enseña a consultarlo.
 *
 * Cada cifra de las moléculas nuevas es la diferencia frente a placebo de su propio ensayo. No se comparan entre sí.
 */
import { ali, brie, cao, rehot, rabie, akinleye, rodrigues, baxhtn, bax24, launch, precision, jackson, kardia1, kardia2, correa, tavethia } from './fuentes.mjs';

export default {
  titulo: 'Otros antihipertensivos y nuevas moléculas para HTA resistente',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy abrimos dos cajones. En el primero están los antihipertensivos viejos, los que casi nadie explica porque se usan poco. En el segundo, los que salen en las noticias. Y todo empieza un martes, después de un puente demasiado largo.' },
  objetivo: 'El objetivo de esta clase es que puedas reconocer para qué sirven la clonidina, la doxazosina, la hidralazina y el minoxidil, y qué peligro trae cada uno, y que sepas leer una noticia sobre un medicamento nuevo sin creerle todo ni descartarlo.',
  gancho: {
    titulo: 'Cuatro días sin una pastillita',
    texto: 'En Támesis, Antioquia, Trinidad arregla radios viejos. Tiene sesenta y ocho años y cinco medicamentos para la presión. El viernes se le acabó uno, la clonidina. «Era la más chiquita, así que pensé que era la menos importante». El lunes fue festivo. Hoy es martes y entra con la mano en la nuca. Suda, está inquieto, no durmió. Le tomas la presión dos veces: 206 sobre 114, y el pulso en 112. Detrás viene su sobrino con el celular en alto. «Tío, mire, ya salió una pastilla que arregla la presión rebelde. ¿La tienen aquí?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Una pareja se toma la presión en la mesa de la casa y anota el resultado.',
      pie: 'Trinidad anotaba su presión todos los días. El sábado y el domingo no la tomó porque estaba de paseo.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/derrame-pericardico-con-minoxidil.webp', ancho: 750, alto: 527, credito: { fuente: 'Akinleye A, Jamil Y, Dogbey P. Cureus. 2023;15(10):e46416, figura 3', url: 'https://doi.org/10.7759/cureus.46416', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Ecografía del corazón en tonos grises. Entre el corazón y su envoltura hay unas franjas negras anchas, que son líquido. Debajo corre un trazo verde del ritmo.',
      pie: 'Hombre de 56 años en diálisis que llevaba siete años con minoxidil, dos veces al día. Las franjas negras son líquido alrededor del corazón. Lo estaba apretando y hubo que drenarlo. La diálisis también puede causarlo. Los autores señalan al minoxidil como el principal sospechoso.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/enzima-que-fabrica-aldosterona.webp', ancho: 709, alto: 449, credito: { fuente: 'Chatzitomaris A, Eisenhofer G, Williams TA, et al. Front Endocrinol (Lausanne). 2019;10:597, figura 2', url: 'https://doi.org/10.3389/fendo.2019.00597', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos imágenes de microscopio del mismo tejido. A la izquierda se ve en tonos rosados y morados. A la derecha, un marrón intenso cubre casi todo el tejido.',
      pie: 'Tumor benigno de la glándula suprarrenal de una mujer de 53 años. A la derecha, el color marrón marca la enzima que fabrica la aldosterona. Aquí está por todas partes. Los medicamentos más nuevos le apuntan justo a esa enzima.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si una pieza vieja de un radio todavía sirve, ¿por qué ya no viene en los radios nuevos?',
      respuesta: 'Porque salieron piezas con menos problemas. A la clonidina o a la hidralazina les pasó algo así: bajan la presión, pero su lista de molestias es larga.',
    },
    {
      pregunta: 'Lees «aprobado para la hipertensión». ¿Qué te falta saber?',
      respuesta: 'En qué país, contra qué se comparó, por cuánto tiempo y si evitó infartos o derrames. Bajar un número es el primer paso, no el último.',
    },
  ],
  objetivos: [
    'Describir cómo bajan la presión clonidina, doxazosina, hidralazina y minoxidil.',
    'Reconocer el rebote por suspender la clonidina y actuar.',
    'Anticipar el efecto adverso más importante de cada fármaco de este grupo.',
    'Explicar qué hacen los medicamentos nuevos y qué falta por demostrar.',
    'Responder con honestidad a quien pregunta por una novedad.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Acción central', definicion: 'Bajar la presión desde el cerebro, enviando menos orden de apretar los vasos. Así trabaja la clonidina.' },
    { icono: 'Route', termino: 'Bloqueador alfa', definicion: 'Impide que la adrenalina apriete las arterias. La doxazosina es el más usado en hipertensión.' },
    { icono: 'Activity', termino: 'Vasodilatador directo', definicion: 'Afloja la pared de la arteria sin pasar por hormonas ni nervios. Son la hidralazina y el minoxidil.' },
    { icono: 'Microscope', termino: 'Inhibidor de la aldosterona sintasa', definicion: 'Frena la enzima que fabrica la aldosterona [1]. El primero es el baxdrostat.' },
    { icono: 'Target', termino: 'Desenlace clínico', definicion: 'Lo que le importa a una persona: vivir más y no tener infarto, derrame ni diálisis. La presión es solo un aviso de eso.' },
  ],
  mapa: {
    centro: 'Después de los cuatro',
    ramas: [
      { titulo: 'Central', icono: 'Gauge', nodos: ['Clonidina', 'Sueño, boca seca, rebote'] },
      { titulo: 'Alfa', icono: 'Route', nodos: ['Doxazosina', 'Mareo al pararse'] },
      { titulo: 'Directos', icono: 'Activity', nodos: ['Hidralazina', 'Minoxidil', 'Hinchazón y pulso rápido'] },
      { titulo: 'Nuevos', icono: 'Microscope', nodos: ['Baxdrostat y lorundrostat', 'Aprocitentán', 'Zilebesirán'] },
      { titulo: 'Lo que falta', icono: 'Search', nodos: ['¿Evitan infartos?', '¿Superan a la espironolactona?'] },
    ],
  },
  secciones: [
    {
      titulo: 'El cajón de los repuestos',
      parrafos: [
        'En el taller de Trinidad hay un cajón con piezas que ya nadie pide. Las guarda porque un día llega un radio que no arranca con nada más. En la farmacología de la presión también hay un cajón así.',
        'Se abre tarde. Antes van los tres de base y, si no alcanzan, la espironolactona. Si no se puede o no basta, la guía europea de 2024 pasa a un betabloqueador, a un bloqueador alfa, a los de acción central o a la amilorida [2].',
        'Cada pieza afloja la presión desde un lugar distinto. La **clonidina** actúa en el cerebro y le baja el volumen a la orden de apretar. La **doxazosina** se para en la arteria y no deja que la adrenalina la cierre. La **hidralazina** y el **minoxidil** aflojan el músculo de la arteria sin pedirle permiso a nadie.',
        'Todas bajan el número. Ninguna mostró, en personas con hipertensión resistente, que evite más infartos o derrames que las demás. Por eso se escogen por lo que cada persona tolera y por lo que además tiene.',
      ],
    },
    {
      titulo: 'La más chiquita',
      parrafos: [
        'La clonidina es un botón de volumen. Mientras está, el cerebro manda menos noradrenalina. Los nervios se quedan con ella guardada, como quien llena una represa. Si la clonidina se corta, **la represa se abre de golpe** [3].',
        'Aparecen presión muy alta, corazón acelerado, inquietud, sudor, insomnio y dolor de cabeza. En niños se ha descrito que empieza en los tres primeros días [3]. Es la foto exacta de Trinidad.',
        '¿Sirve? Sí. En Brasil la compararon con la espironolactona como cuarto medicamento, en ciento ochenta y siete personas. Con las dos, cerca de **una de cada cinco** llegó a la meta. La espironolactona bajó un poco más el promedio de veinticuatro horas y se toma menos veces al día [4]. Por eso va primero.',
        'La clonidina, además, da sueño y boca seca [2]. Son dos razones para saltarse dosis. Y saltarse dosis, con este medicamento, es justo lo peligroso. Una mala combinación: el que más castiga el olvido es el que más invita a olvidarlo.',
      ],
    },
    {
      titulo: 'Tres piezas con su letra pequeña',
      parrafos: [
        'La **doxazosina** relaja también la salida de la vejiga. Un hombre con hipertensión y próstata grande puede ganar por los dos lados. La letra pequeña: marea al pararse, sobre todo con la primera dosis. Y en un ensayo enorme, el grupo que la recibió se detuvo antes de tiempo porque hubo más **insuficiencia cardíaca** [2]. No es para empezar.',
        'La **hidralazina** lleva décadas en el embarazo y en algunas urgencias. Usada por largo tiempo, entre cinco y diez de cada cien personas desarrollan un cuadro parecido al **lupus** [5]. Dolor de articulaciones, fiebre, manchas en la piel. Si alguien que la toma hace años se queja de las coyunturas, no le vendas otro antiinflamatorio. Pregunta desde cuándo.',
        'El **minoxidil** es el más fuerte de los tres. El cuerpo se defiende: acelera el corazón y retiene líquido. Por eso casi nunca va solo. Se acompaña de un betabloqueador y de un diurético [6]. También hace crecer el pelo, y de ahí salió la loción. En unas tres de cada cien personas se junta líquido alrededor del corazón [6].',
        'Una pregunta que evita sustos: «¿El minoxidil es para la presión o para el cabello?». Hoy muchas personas lo toman en dosis bajas para el pelo, y a veces no lo cuentan.',
      ],
    },
    {
      titulo: 'Las piezas recién llegadas',
      parrafos: [
        'La espironolactona impide leer la orden de la aldosterona. Los nuevos van a la imprenta: frenan la **enzima que la fabrica**. Como no se cuelgan de los receptores de otras hormonas, no se espera que crezca la mama [7].',
        'El **baxdrostat** es el que va adelante. En setecientas noventa y seis personas con la presión mal controlada, bajó la sistólica unos **nueve puntos** más que el placebo en doce semanas [8]. En otro estudio, con hipertensión resistente, bajó catorce en el promedio de veinticuatro horas [9]. Un estudio anterior no había visto diferencia [7], y vale la pena decirlo. El **lorundrostat** bajó unos nueve en más de mil personas [10].',
        'El precio ya lo conoces: el potasio. Pasó de seis en dos o tres de cada cien con baxdrostat, contra menos de una con placebo [8]. Quien lo tome necesita los mismos exámenes que con la espironolactona.',
        'El **aprocitentán** va por otra ruta. Bloquea la endotelina, la señal más potente que tiene el cuerpo para cerrar una arteria. En setecientas treinta personas con hipertensión resistente bajó cerca de cuatro puntos más que el placebo [11]. Hincha las piernas y no puede usarse en el embarazo [12].',
        'Y el **zilebesirán** es una inyección que apaga por meses la fábrica del angiotensinógeno, la materia prima de todo el sistema. Los primeros estudios bajaron la presión [13,14]. El siguiente, en personas de alto riesgo, no alcanzó su meta estadística [15]. Sigue en investigación. Queda una duda práctica: si la persona se deshidrata, una inyección de meses no se puede suspender [15].',
      ],
    },
    {
      titulo: 'Lo que la noticia no dice',
      parrafos: [
        'Vuelve al celular del sobrino. ¿Es mentira la noticia? No. En Estados Unidos aprobaron el aprocitentán en 2024 [12] y el baxdrostat en mayo de 2026 [1]. Lo que falta es la letra pequeña.',
        'Falta saber si **evitan infartos, derrames o muertes**. Ninguno lo ha demostrado todavía [16]. Los ensayos duraron semanas o meses.',
        'Falta una pelea justa. Se compararon con placebo, no con la espironolactona, que es barata y conocida [7]. Nadie sabe hoy si son mejores que ella.',
        'Y faltan personas parecidas a las que más los necesitarían. Los estudios del baxdrostat dejaron por fuera a quienes tenían la filtración por debajo de cuarenta y cinco o el potasio en cinco o más [7].',
        'Sobre Colombia, la respuesta honesta es corta: «Voy a mirar». Una aprobación en otro país no significa que aquí haya registro. Eso se consulta en la página del **INVIMA** el mismo día en que preguntan, porque cambia. Y se advierte de lo que venden por redes sin registro.',
      ],
    },
    {
      titulo: 'Primero, el tío',
      parrafos: [
        'La noticia puede esperar diez minutos. Trinidad no. Con 206 sobre 114, sudoroso y acelerado, haces las preguntas que importan. ¿Dolor en el pecho? ¿Ahogo? ¿Se le duerme un lado, ve borroso, habla raro? A todo dice que no. Solo la cabeza.',
        'Aun así, va hoy a urgencias. Tú no le das una clonidina suelta para que «se nivele». La presión puede caer demasiado, y alguien tiene que vigilarla. Llamas para avisar que va en camino y escribes en una hoja lo más valioso que tienes: **«Clonidina, última dosis el viernes. Se le acabó»**. Sin ese renglón, en urgencias verían una hipertensión sin explicación.',
        'Allá la reiniciaron bajo vigilancia [3]. Dos semanas después volvió con un plan nuevo: bajarla despacio, por escalones, y empezar espironolactona con sus exámenes.',
        'Al sobrino le contestaste ese mismo día. «Existe, y no es cuento. Todavía no sabemos si es mejor que lo que su tío puede tomar». Se quedó pensando. A Trinidad le pusieron una fecha en el calendario, diez días antes de que se acabe cada caja. Él la pegó en la tapa de un radio de los años sesenta. «Este arranca con cualquier cosa», dijo. «Yo ya vi que no».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Cada uno afloja desde un lugar',
      alt: 'Esquema de los lugares donde actúan los antihipertensivos de reserva: la clonidina en el cerebro, la doxazosina en el receptor de la arteria, y la hidralazina y el minoxidil en el músculo de la arteria.',
      origen: 'El cuerpo ordena apretar las arterias',
      nodos: [
        { icono: 'Gauge', titulo: 'En el cerebro', efecto: 'Clonidina', texto: 'Sale menos orden de apretar.', tono: 'normal' },
        { icono: 'Route', titulo: 'En el receptor', efecto: 'Doxazosina', texto: 'La orden llega y no encuentra dónde entrar.', tono: 'normal' },
        { icono: 'Activity', titulo: 'En el músculo', efecto: 'Hidralazina y minoxidil', texto: 'La arteria se afloja sola. El corazón acelera para compensar.', tono: 'alerta' },
      ],
      resultado: 'Los tres caminos bajan la presión. La diferencia está en lo que el cuerpo hace después para defenderse.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'La letra pequeña de cada uno',
      alt: 'Tabla con clonidina, doxazosina, hidralazina y minoxidil: qué vigilar en cada uno y la frase que conviene decir en el mostrador.',
      columnas: ['Fármaco', 'Vigila', 'Lo que se le dice a la persona'],
      filas: [
        ['Clonidina', 'Rebote, sueño, boca seca', '«Esta no se puede acabar ni un día»'],
        ['Doxazosina', 'Mareo, falla del corazón', '«Tómela al acostarse y párese despacio»'],
        ['Hidralazina', 'Dolor articular, fiebre, piel', '«Si le duelen las coyunturas, cuénteme»'],
        ['Minoxidil', 'Hinchazón, pulso rápido, ahogo', '«Pésese y avise si sube en pocos días»'],
      ],
      fuente: 'Elaborada con las referencias [2,3,5,6].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Los nuevos, sin titulares',
      alt: 'Tabla con baxdrostat, lorundrostat, aprocitentán y zilebesirán: qué apaga cada uno, en cuántas personas se probó, cuánto bajó la presión frente a placebo y su problema principal.',
      columnas: ['Fármaco', 'Personas y tiempo', 'Bajó más que placebo', 'Problema'],
      filas: [
        ['Baxdrostat', '796, 12 semanas', '8,7 a 9,8', 'Potasio alto'],
        ['Lorundrostat', '1.083, 6 semanas', '9,1', 'Potasio alto'],
        ['Aprocitentán', '730, 4 semanas', '3,7 a 3,8', 'Hinchazón; prohibido en embarazo'],
        ['Zilebesirán', '663, 3 meses', '4,5 a 12,1', 'Dura meses; en investigación'],
      ],
      nota: 'Cada fila es un ensayo distinto, con personas y mediciones distintas. No sirve para decir cuál es el mejor. El zilebesirán se midió con monitor de 24 horas; los otros, en el consultorio.',
      fuente: 'Elaborada con las referencias [8,10,11,12,14].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Hinchazón con aprocitentán',
      alt: 'Gráfico de barras con las personas que tuvieron hinchazón o retención de líquido en cuatro semanas: 2 de cada 100 con placebo, 9 con 12,5 miligramos y 18 con 25 miligramos.',
      eje: 'De cada 100 personas, en cuatro semanas',
      barras: [
        { etiqueta: 'Placebo', valor: 2, rotulo: '2', tono: 'bien' },
        { etiqueta: '12,5 mg', valor: 9, rotulo: '9', tono: 'alerta' },
        { etiqueta: '25 mg', valor: 18, rotulo: '18', tono: 'alto' },
      ],
      nota: 'La dosis doble hinchó el doble y casi no bajó más la presión medida en el consultorio.',
      fuente: 'PRECISION [11].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Cuatro preguntas a una noticia',
      alt: 'Flujo para leer una noticia sobre un medicamento nuevo: dónde está aprobado, contra qué se comparó, qué midió y si la persona se parece a las del estudio.',
      preguntas: [
        { pregunta: '¿Tiene registro vigente en Colombia?', respuestas: [
          { cuando: 'No, o no lo sé', hacer: 'Consulta el INVIMA antes de responder.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Sigue.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Se comparó con lo que ya usamos?', respuestas: [
          { cuando: 'Solo con placebo', hacer: 'Funciona, pero no sabes si es mejor.', sigue: true, tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mira por cuánto ganó.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Evitó infartos, derrames o muertes?', respuestas: [
          { cuando: 'No se midió', hacer: 'Dilo así: «todavía no se sabe».', sigue: true, tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Es una noticia grande.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Esta persona se parece a las del estudio?', respuestas: [
          { cuando: 'No', hacer: 'Los resultados pueden no servirle.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Es una conversación con su médico.', tono: 'normal' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'La clonidina no se acaba',
      texto: 'Si alguien la usa, anota la fecha en que termina la caja y llama antes de un puente. Si lleva días sin tomarla y está acelerado, piensa en rebote y remite hoy.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer toma clonidina y se va cinco días al campo. Se da cuenta de que solo le quedan dos tabletas. ¿Qué le aconsejas?',
      opciones: [
        { texto: 'Que las parta en cuartos para que le alcancen los cinco días', correcta: false, retro: 'Estaría bajando la dosis de golpe y sin vigilancia. Es la misma suspensión, con otro nombre.' },
        { texto: 'Que no viaje sin la caja completa, y resuelven hoy cómo conseguirla', correcta: true, retro: 'Eso es. Aquí el riesgo se corta antes de que exista. Ayúdale con la renovación hoy mismo.' },
        { texto: 'Que descanse esos días, porque en el campo la presión baja sola', correcta: false, retro: 'El descanso no reemplaza el botón de volumen. El rebote puede llegar en los tres primeros días.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre toma hidralazina hace seis años. Pide «algo fuerte» para un dolor en las manos y las rodillas que ya lleva un mes. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que el dolor es de la edad y le sirve un antiinflamatorio', correcta: false, retro: 'Además de tapar la señal, el antiinflamatorio le sube la presión y castiga el riñón.' },
        { texto: 'Que le falta potasio por la hidralazina y necesita banano', correcta: false, retro: 'La hidralazina no baja el potasio. Esa historia es de las tiazidas.' },
        { texto: 'Que puede ser un cuadro parecido al lupus y hay que remitirlo', correcta: true, retro: 'Bien pensado. Pasa en cinco a diez de cada cien personas. Pregunta por fiebre y manchas, y avisa a quien formula.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un titular dice: «Nueva pastilla supera todo lo conocido para la presión rebelde». El estudio la comparó con placebo durante doce semanas. ¿Qué puedes afirmar?',
      opciones: [
        { texto: 'Que baja la presión más que no agregar nada, por ahora', correcta: true, retro: 'Exacto. Es lo único que ese diseño permite decir. No es poco, y tampoco es «todo lo conocido».' },
        { texto: 'Que es mejor que la espironolactona en este tipo de personas', correcta: false, retro: 'No compitió contra ella. Nadie puede saber eso con un placebo al lado.' },
        { texto: 'Que evita los infartos, porque bajó mucho el número', correcta: false, retro: 'Es una esperanza razonable, no un resultado. Doce semanas no alcanzan para verlo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: '¿Es urgencia o emergencia?',
      texto: 'Resuelve el caso de crisis hipertensiva y busca qué preguntas separan a quien puede esperar unas horas de quien no.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/crisis-hipertensiva',
    },
    {
      titulo: 'Lo conocido primero',
      texto: 'Compara lo que acabas de leer sobre los nuevos con la monografía de la espironolactona. Fíjate en qué exámenes tendrían en común.',
      boton: 'Ver la espironolactona', ruta: '/vademecum/espironolactona',
    },
  ],
  ejemploResuelto: {
    titulo: 'El kilo que subió cada día',
    enunciado: 'Un hombre de 59 años con enfermedad renal toma losartán, amlodipino y carvedilol. Hace dos semanas le sumaron minoxidil de 5 mg. La presión bajó de 178 a 142. Pero subió cuatro kilos, los zapatos no le entran y anoche durmió sentado. Pulso de 96. Su furosemida se le acabó hace diez días.',
    pasos: [
      { titulo: 'No celebres el número', accion: 'La presión mejoró y la persona empeoró.', porque: 'Cuatro kilos en dos semanas no son grasa. Son líquido.' },
      { titulo: 'Busca la pieza que falta', accion: 'El minoxidil retiene agua y él se quedó sin furosemida.', porque: 'Este medicamento necesita un diurético al lado. Sin él, el líquido se acumula.' },
      { titulo: 'Lee la alarma', accion: 'Dormir sentado significa que se ahoga acostado.', porque: 'El líquido puede estar en el pulmón o alrededor del corazón. Las dos cosas se ven hoy.' },
      { titulo: 'Remite con datos', accion: 'Envías peso de antes y de ahora, fecha de inicio del minoxidil y fecha en que se acabó la furosemida.', porque: 'Con esos tres datos, en urgencias saben qué buscar.' },
    ],
    conclusion: 'Con los vasodilatadores fuertes, la báscula avisa antes que el tensiómetro.',
  },
  practica: {
    titulo: 'Un frasco comprado por internet', objetivo: [4, 5],
    enunciado: 'Herminia, de 63 años, tiene hipertensión resistente. Le compró a un vendedor de redes un frasco rotulado «baxdrostat 2 mg», sin registro ni fecha de vencimiento. Quiere dejar la espironolactona y empezar con él mañana. Su último potasio fue de 5,2 y su filtración, de 41.',
    preguntas: [
      '¿Qué es lo primero que haces con ese frasco?',
      'Aunque fuera auténtico, ¿por qué los estudios no la representan?',
      '¿Cómo se lo explicas sin que se sienta regañada?',
    ],
    pistas: [
      'Piensa en lo que no puedes saber de un producto sin registro.',
      'Compara su potasio y su filtración con los límites de los ensayos.',
      'Empieza por lo que ella está buscando.',
    ],
    solucion: [
      'Le pides que no lo tome. No hay forma de saber qué contiene. Se reporta como producto sin registro y se le ayuda a guardarlo aparte, por si la autoridad lo pide.',
      'Los ensayos del baxdrostat no incluyeron a personas con filtración por debajo de 45 ni con potasio de 5,0 o más. Ella está fuera por los dos lados, y el riesgo que más preocupa es el potasio.',
      'Algo así: «Usted quiere que por fin le baje la presión, y tiene razón. Con este frasco no sabemos qué se tomaría. Llamemos a su médico y le contamos lo que está buscando».',
      'Hay un pendiente aparte: un potasio de 5,2 con espironolactona necesita control. Se informa en la misma llamada.',
    ],
  },
  caso: {
    titulo: 'Se levantó y se fue al piso', objetivo: [3, 1],
    contexto: 'Un hombre de 71 años empezó anoche doxazosina para la presión y la próstata. A las tres de la mañana se paró al baño, se mareó y cayó sentado. No se golpeó la cabeza. Hoy marca 138 sobre 80 sentado y 112 sobre 66 de pie. «¿La sigo tomando?», pregunta.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Explicas que es normal en la primera dosis y que siga igual', correcta: false, retro: 'Es esperable, pero ya hubo una caída. La próxima puede terminar en fractura.' },
      { texto: 'Avisas hoy a quien la formuló, antes de que tome la otra dosis', correcta: true, retro: 'Correcto. La presión le cae 26 puntos al pararse. Quien formula decide si baja la dosis o la cambia. Mientras tanto, que se levante por pasos y con luz.' },
      { texto: 'Le recomiendas tomarla en la mañana, para que no lo maree', correcta: false, retro: 'Se marearía de día, tal vez en la calle. Mover la hora no resuelve la caída de la presión.' },
    ],
  },
  errores: [
    { error: 'Dejar que la clonidina se acabe porque «es solo una de cinco».', correccion: 'Es la que más castiga una suspensión. El rebote puede aparecer en los tres primeros días [3].' },
    { error: 'Ver minoxidil en la fórmula y no buscar qué lo acompaña.', correccion: 'Necesita un betabloqueador y un diurético [6]. Si falta uno, se pregunta.' },
    { error: 'Decir que un medicamento nuevo es mejor porque bajó más puntos en su estudio.', correccion: 'Los ensayos son distintos y se compararon con placebo. Contra la espironolactona no hay comparación directa [7].' },
    { error: 'Responder «eso no existe» a quien trae una noticia.', correccion: 'Existe, y puede estar aprobado en otro país. Se consulta el registro y se dice qué falta por saber.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Clonidina, doxazosina y minoxidil: ¿dónde actúa cada uno?', respuesta: 'La clonidina en el cerebro, la doxazosina en el receptor de la arteria y el minoxidil en el músculo de la arteria.' },
    { objetivo: 2, pregunta: 'Presión de 200, pulso de 115, sudor e inquietud, y toma clonidina. ¿Qué preguntas?', respuesta: 'Cuándo se tomó la última dosis. Si fue hace uno o varios días, se sospecha rebote y se remite hoy con ese dato escrito.' },
    { objetivo: 3, pregunta: '¿Cuál de los cuatro puede causar un cuadro parecido al lupus?', respuesta: 'La hidralazina, sobre todo con uso largo.' },
    { objetivo: 4, pregunta: '¿En qué se diferencian el baxdrostat y la espironolactona?', respuesta: 'El baxdrostat frena la fabricación de la aldosterona. La espironolactona bloquea el lugar donde actúa. Los dos pueden subir el potasio.' },
    { objetivo: 5, pregunta: 'Te preguntan si un medicamento nuevo ya se vende aquí y no lo sabes. ¿Qué respondes?', respuesta: 'Que lo vas a consultar en el INVIMA y le avisas. Una aprobación en otro país no alcanza para decir que sí.' },
  ],
  resumen: [
    'Clonidina, doxazosina, hidralazina y minoxidil son de reserva. Cada uno tiene un peligro propio.',
    'La clonidina no se suspende de golpe: puede haber un rebote grave en pocos días.',
    'El minoxidil va con betabloqueador y diurético. La hidralazina larga puede parecer lupus.',
    'Los nuevos bajan la presión más que un placebo. No se sabe si evitan infartos ni si superan a la espironolactona.',
    'Ante una noticia: registro, comparación, desenlaces y parecido con la persona.',
  ],
  referencias: [ali, brie, cao, rehot, rabie, akinleye, rodrigues, baxhtn, bax24, launch, precision, jackson, kardia1, kardia2, correa, tavethia],
  keywords: ['clonidina', 'doxazosina', 'hidralazina', 'minoxidil', 'baxdrostat', 'lorundrostat', 'aprocitentán', 'zilebesirán', 'hipertensión resistente', 'rebote'],
};
