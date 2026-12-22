/**
 * Fuentes abiertas en PubMed y PubMed Central el 22-dic-2026.
 *   Texto completo: consenso de Medio Oriente (2025), que adopta los enunciados
 *     de Maastricht VI/Florencia salvo donde encontró evidencia nueva, V Consenso
 *     Brasileño (2026) y registro europeo Hp-EuReg de cuádruple con bismuto (2024).
 *   Solo resumen: Maastricht VI/Florencia (2022), guía del ACG (2024), V Consenso
 *     Mexicano (2026), VI Conferencia Española (2026), revisión latinoamericana
 *     (2024) y ensayo colombiano de terapia dual (2022).
 *   El texto completo de Maastricht VI no está abierto: su contenido se cita a
 *     través del consenso de Medio Oriente, y la clase lo dice.
 *   No se encontró en PubMed una guía colombiana posterior a Maastricht VI.
 *
 * Cálculos propios:
 *   Ejemplo: 4 × 14 = 56 tabletas de tetraciclina y 56 de metronidazol;
 *     2 × 14 = 28 cápsulas de IBP; bismuto 240 mg = 2 tabletas de 120 mg,
 *     2 × 2 × 14 = 56. Total: 196 unidades. 10 días: 40 + 40 + 20 + 40 = 140.
 *   Práctica: Berenice empieza el 3 de marzo; 14 días terminan el 16 de marzo;
 *     28 días después es el 13 de abril; 14 días antes es el 30 de marzo.
 * Nazario, Edilsa, Berenice y Onofre son personajes ficticios.
 */
import { BRASIL5, MAASTRICHT6, MEDIO_ORIENTE, HPEUREG, DUAL_COL, ACG_PYLORI, MEXICO5, ESPANA6, LATAM_REVISION } from './fuentes.mjs';

export default {
  titulo: 'Maastricht VI/Florencia: esquemas actuales de erradicación',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Dos primos, la misma bacteria, diez años de distancia. A ella le dieron tres medicinas por una semana. A él, cuatro por dos semanas. ¿Quién se equivocó? Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy vas a ver que nadie se equivocó: cambió la bacteria, y las guías tuvieron que alcanzarla. Contaremos ese cambio desde un mostrador a la orilla del Amazonas.' },
  objetivo: 'Hoy buscamos que puedas leer una fórmula contra H. pylori y saber si es un esquema actual, por qué lleva esas piezas y cuántos días dura. También que sepas en qué coinciden y en qué no las guías que salieron después de Maastricht VI.',
  gancho: {
    titulo: 'La fórmula de mi prima',
    texto: 'Nazario maneja una lancha entre Leticia y los caseríos de río arriba. Tiene 52 años y una úlcera en el duodeno recién descubierta. Llega con dos papeles. Uno es de hoy. El otro está doblado en cuatro, amarillo, con una mancha de humedad. «Este es el de mi prima Edilsa», explica. «A ella le encontraron lo mismo hace diez años. Le dieron tres cosas por siete días, y santo remedio». Pone el suyo al lado y cuenta con el dedo: cuatro medicinas, catorce días. «Yo paso la mitad del mes en el río. Dígame la verdad: ¿me puede vender la de ella?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre de bata blanca muestra un frasco a cinco compañeros con uniforme, reunidos a su alrededor.',
      pie: 'Un esquema nuevo no llega solo a la vitrina. Alguien tiene que contarle al equipo qué cambió y por qué.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/linfoma-gastrico-antes-de-erradicar.webp', ancho: 735, alto: 315,
      alt: 'Dos vistas de endoscopia del estómago. La superficie rosada tiene zonas blanquecinas, irregulares y algo hundidas.',
      pie: 'El estómago de una mujer de 62 años con un linfoma que nace de la inflamación por H. pylori. Las zonas blanquecinas son las lesiones. Todavía no ha recibido tratamiento. Guarda esta imagen: la siguiente es de la misma persona.',
      credito: { fuente: 'Iwamuro M, Tanaka T, Nishida K, et al. Case Rep Gastrointest Med. 2018;2018:8054284, figura 1', url: 'https://doi.org/10.1155/2018/8054284', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/linfoma-gastrico-despues-de-erradicar.webp', ancho: 735, alto: 325,
      alt: 'Dos vistas de endoscopia del mismo estómago. La superficie se ve rosada y pareja, sin las zonas blanquecinas.',
      pie: 'La misma mujer, tres meses después de eliminar la bacteria. Las manchas ya no están, y la biopsia confirmó que el linfoma había cedido. No recibió quimioterapia antes de esta foto: recibió antibióticos. Es un solo caso y no predice qué pasará en otra persona.',
      credito: { fuente: 'Iwamuro M, Tanaka T, Nishida K, et al. Case Rep Gastrointest Med. 2018;2018:8054284, figura 5', url: 'https://doi.org/10.1155/2018/8054284', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
  ],
  activacion: [
    {
      pregunta: 'La fórmula de Edilsa funcionó. ¿Eso prueba que le sirve a Nazario?',
      respuesta: 'No. Prueba que le sirvió a ella, con su bacteria, hace diez años. La pregunta útil es a cuántas personas les funciona hoy.',
    },
    {
      pregunta: '¿Cuáles crees que eran las tres medicinas de Edilsa?',
      respuesta: 'Omeprazol, claritromicina y amoxicilina. Es la triple clásica, y seguirá apareciendo en la clase.',
    },
  ],
  objetivos: [
    'Explicar por qué la triple con claritromicina dejó de ser la opción automática.',
    'Reconocer las piezas, las dosis y los días de la cuádruple con bismuto.',
    'Escoger entre los esquemas actuales según alergia, resistencia y disponibilidad.',
    'Comparar Maastricht VI con las guías que salieron después.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Triple con claritromicina', definicion: 'Un inhibidor de la bomba de protones, o IBP, con claritromicina y amoxicilina. Fue la fórmula de casi todo el mundo durante años.' },
    { icono: 'Boxes', termino: 'Cuádruple con bismuto', definicion: 'Un IBP con bismuto, tetraciclina y metronidazol. No lleva claritromicina, y por eso la resistencia a ella no la afecta.' },
    { icono: 'Package', termino: 'Concomitante', definicion: 'Cuádruple sin bismuto: IBP, amoxicilina, claritromicina y metronidazol, todos a la vez.' },
    { icono: 'Split', termino: 'Dual de dosis alta', definicion: 'Solo dos piezas: amoxicilina repartida en tres o cuatro tomas al día y un supresor de ácido potente.' },
    { icono: 'Zap', termino: 'P-CAB', definicion: 'Bloqueadores de ácido que compiten con el potasio, como el vonoprazán. Actúan más rápido y por más tiempo que un IBP [1].' },
  ],
  mapa: {
    centro: 'La fórmula de Nazario',
    ramas: [
      { titulo: 'Qué cambió', icono: 'RefreshCw', nodos: ['Subió la resistencia', 'La triple cura menos', 'La meta es 90 de cada 100'] },
      { titulo: 'Qué se usa', icono: 'Boxes', nodos: ['Cuádruple con bismuto', 'Concomitante', 'Dual de dosis alta'] },
      { titulo: 'Qué preguntas', icono: 'ClipboardList', nodos: ['Antibióticos de antes', 'Alergia a penicilina', 'Qué hay en la vitrina'] },
      { titulo: 'Cómo cierra', icono: 'CheckCircle2', nodos: ['Días completos', 'Prueba a las 4 semanas'] },
    ],
  },
  secciones: [
    {
      titulo: 'A quién se trata: a todos, en principio',
      parrafos: [
        'Antes de comparar fórmulas hay que saber de dónde salen. Maastricht no es un medicamento ni un médico. Es una ciudad de Holanda. Allí se reunió por primera vez un grupo de expertos para ponerse de acuerdo sobre H. pylori, y el nombre quedó. La sexta edición se trabajó con Florencia. Participaron cuarenta y una personas de veintinueve países [2].',
        'Su primer mensaje cambia la conversación. La gastritis por H. pylori se considera una **enfermedad infecciosa**, aunque la persona no sienta nada. Y si es una infección, en principio toda persona infectada debería recibir tratamiento [2].',
        'Hay situaciones en que esto se vuelve urgente de entender. Una úlcera, como la de Nazario. Una anemia por falta de hierro que nadie explica. Y una que sorprende: un tipo de linfoma del estómago, llamado **MALT**, que crece alimentado por la inflamación. Cuando está localizado y es de bajo grado, el primer tratamiento es eliminar la bacteria [3]. Antibióticos contra un tumor. Conviene recordarlo cuando alguien diga que «eso es solo una gastritis».',
      ],
    },
    {
      titulo: 'Por qué la fórmula de Edilsa envejeció',
      parrafos: [
        'La triple tenía todo para gustar. Tres medicinas, dos tomas al día, poco malestar. Su fuerza estaba en la **claritromicina**. Y ahí estaba también su punto débil.',
        'La claritromicina se usa además para la garganta, los pulmones y los oídos. Con los años, muchas bacterias aprendieron a resistirla, y H. pylori fue una de ellas. Cuando la cepa es resistente, de las tres piezas de la fórmula solo queda trabajando la amoxicilina.',
        'Un ensayo de Estados Unidos y Europa lo mostró con números. Con la triple de siempre se curó cerca de **siete de cada diez** personas. Entre quienes tenían una cepa resistente, solo **una de cada tres** [1]. Hoy se espera que un esquema cure al menos a nueve de cada diez.',
        'Por eso las guías pusieron una frontera. Si en una región la resistencia a la claritromicina pasa del **15 %**, o si nadie la conoce, la triple no se da a ciegas [3]. Lee otra vez la segunda parte: o si nadie la conoce. ¿Cuánta resistencia hay en Leticia? No encontramos un solo estudio que lo diga. Para Nazario, eso ya responde media pregunta.',
        'Y si alguna vez la triple sí corresponde, dura **catorce días**. No siete [3].',
      ],
    },
    {
      titulo: 'Cuatro piezas que no dependen de esa llave',
      parrafos: [
        'Si una llave ya no abre, puedes hacer más fuerza o puedes cambiar de llave. La **cuádruple con bismuto** cambia de llave. No lleva claritromicina. Lleva un IBP, bismuto, tetraciclina y metronidazol.',
        'Aquí alguien del equipo levanta la mano. «Pero la resistencia al metronidazol es altísima». Es cierto, y es lo más curioso de este esquema. En el laboratorio la bacteria resiste. En la persona, con **dosis altas y suficientes días**, esa resistencia se vence casi siempre [1]. El bismuto ayuda, y hasta ahora no se le conoce resistencia [3].',
        '¿Y funciona fuera de los ensayos? El registro europeo siguió a más de quince mil personas tratadas con cuádruple. En primera línea, con la cápsula que trae todo junto por diez días, o con las piezas separadas por catorce, se curaron **más de nueve de cada diez** [4].',
        'Por eso verás dos duraciones y las dos están bien. Con la cápsula única, diez días. Con las cajas separadas, que es lo usual cuando esa cápsula no se consigue, lo prudente son catorce [3]. Un consenso reciente admite de diez a catorce, porque los estudios no han encontrado una gran diferencia [1]. Lo que no admite nadie es siete.',
        'Queda una sustitución que tienta mucho: poner **doxiciclina** donde dice tetraciclina. Son parientes, y la doxiciclina se toma menos veces. Pero en primera línea curó cerca de siete de cada diez, contra más de ocho con tetraciclina. El consenso brasileño no la recomienda como reemplazo [1]. Si no hay tetraciclina, se llama a quien formuló. No se cambia en el mostrador.',
      ],
    },
    {
      titulo: 'Cuando falta una pieza',
      parrafos: [
        'Leticia no tiene carretera hacia el resto del país. Todo llega en avión o por el río. ¿Qué pasa si un mes no llega el bismuto?',
        'La primera salida es la **concomitante**: IBP, amoxicilina, claritromicina y metronidazol juntos, catorce días. Se apoya en una apuesta: que la bacteria no sea resistente a los dos últimos al mismo tiempo. Cuando lo es, la curación baja a menos de ocho de cada diez [3].',
        'La segunda es la **dual**. Solo amoxicilina, de tres a cuatro gramos al día repartidos en varias tomas, con un supresor de ácido potente. Suena demasiado simple para funcionar. Pero un ensayo colombiano la comparó, como primer tratamiento, con una cuádruple de bismuto, amoxicilina y levofloxacino. Con la dual se curaron casi nueve de cada diez personas; con la otra, algo más de ocho. La diferencia pudo ser del azar, pero la dual dio la mitad de los malestares [5]. ¿Por qué en varias tomas? Porque la amoxicilina actúa mientras está presente, y se va pronto. Y claro: no sirve para quien es alérgico a la penicilina.',
        'La tercera pieza nueva son los **P-CAB**. Apagan el ácido más que un IBP y no hay que tomarlos antes de comer. En el ensayo que vimos, cambiar el IBP por vonoprazán duplicó las curaciones entre las cepas resistentes. Aun así, se quedó en unas dos de cada tres [1]. Ayuda, pero no hace milagros. Antes de contar con uno, confirma si está registrado y disponible en tu país.',
      ],
    },
    {
      titulo: 'Lo que dijeron las guías que vinieron después',
      parrafos: [
        'Maastricht VI se publicó en 2022, y las guías no se quedaron quietas. La norteamericana, en 2024, prefiere la cuádruple con bismuto por catorce días cuando no se conoce la sensibilidad. Y es tajante con la claritromicina y el levofloxacino en los rescates: solo si se demostró que la bacteria es sensible [6].',
        'México recomendó las cuádruples por encima de la triple, y aceptó los P-CAB [7]. Brasil puso la cuádruple de primera y dejó un lugar para la claritromicina, siempre reforzada con bismuto o con un P-CAB [1]. España se decidió por la cápsula única de diez días, y pidió que ningún esquema se use a ciegas si no cura a nueve de cada diez [8].',
        '¿Y Colombia? Buscamos una guía nacional posterior a Maastricht VI y **no la encontramos** en las bases que consultamos. Eso no quiere decir que no exista, ni que cada quien haga lo que quiera. Un grupo latinoamericano con autores colombianos propuso la cuádruple con bismuto o la dual como tratamiento habitual [9]. Y tu institución puede tener su propio protocolo. Pregunta por él, y mira de qué año es.',
        'Si pones todas las guías en fila, discuten por los días, por la cápsula y por el supresor de ácido. En lo grande no discuten: **la cuádruple con bismuto es la opción más respaldada cuando no conoces la resistencia**.',
      ],
    },
    {
      titulo: 'Catorce días sobre el río',
      parrafos: [
        'Vuelves con Nazario. Pones las dos fórmulas juntas. «La de su prima era buena para su época», le dices. «Pero la bacteria aprendió a defenderse de esta», y señalas la claritromicina. «Con la suya le damos por otro lado». Él mira el papel amarillo un momento. «O sea que ella ganó la rifa». Más o menos.',
        'Después viene lo que de verdad le preocupa: el río. Le preguntas a qué horas amanece, almuerza y come cuando está en la lancha. Arman cuatro momentos: despertar, almuerzo, comida y antes de dormir. El IBP va media hora antes del desayuno y de la comida [1]. Todo cabe en una caja de anzuelos vacía, con catorce compartimientos hechos con cartón. La idea es de él.',
        'Le avisas que las heces y la lengua se le pueden poner oscuras por el bismuto, y que no es sangre. Que **no pare el día seis porque ya se siente bien**. Y anotan una cita: una prueba de aliento, mínimo cuatro semanas después de la última pastilla. Los últimos catorce días antes de esa prueba, sin IBP [3].',
        'Nazario regresa dos meses después, con la caja de anzuelos llena otra vez de anzuelos. La prueba salió negativa. Trae a un compañero de la lancha, que tiene «la misma ardedera». Y el compañero, por supuesto, pregunta si le puedes vender la fórmula de Nazario.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Las cuatro piezas y el trabajo de cada una',
      alt: 'IBP dos veces al día, bismuto 240 mg dos veces, tetraciclina 500 mg cuatro veces y metronidazol 400 a 500 mg cuatro veces, de diez a catorce días.',
      origen: 'Cuádruple con bismuto, 10 a 14 días',
      nodos: [
        { icono: 'Gauge', titulo: 'IBP', efecto: 'Dos veces al día', texto: 'Baja el ácido. La bacteria se multiplica y los antibióticos la alcanzan mejor [1].', tono: 'normal' },
        { icono: 'ShieldCheck', titulo: 'Bismuto', efecto: '240 mg dos veces al día', texto: 'Ataca a la bacteria por varias vías. Oscurece las heces y la lengua [1].', tono: 'normal' },
        { icono: 'Pill', titulo: 'Tetraciclina', efecto: '500 mg cuatro veces al día', texto: 'La resistencia sigue siendo baja. La doxiciclina no la reemplaza bien [1].', tono: 'bien' },
        { icono: 'Target', titulo: 'Metronidazol', efecto: '400 a 500 mg cuatro veces al día', texto: 'La dosis alta es la que vence la resistencia [1].', tono: 'alerta' },
      ],
      resultado: 'El bismuto de esta dosis es el subcitrato. Otras sales se dosifican distinto: revisa siempre cuál dice la fórmula.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Cuántas personas se curaron en el mismo ensayo',
      alt: 'Triple con vonoprazán 80,8 %, dual con vonoprazán 77,2 % y triple con lansoprazol 68,5 %. Con cepa resistente, la triple con lansoprazol baja a 32 %.',
      eje: 'Porcentaje de personas que eliminaron la bacteria.',
      barras: [
        { etiqueta: 'Triple con vonoprazán', valor: 80.8, rotulo: '80,8 %', tono: 'normal' },
        { etiqueta: 'Dual con vonoprazán', valor: 77.2, rotulo: '77,2 %', tono: 'normal' },
        { etiqueta: 'Triple con lansoprazol', valor: 68.5, rotulo: '68,5 %', tono: 'alerta' },
        { etiqueta: 'Triple con lansoprazol, cepa resistente a claritromicina', valor: 32, rotulo: '32 %', tono: 'alto' },
      ],
      referencia: { valor: 90, texto: 'meta: 90 %' },
      nota: 'Ensayo de catorce días en Estados Unidos y Europa, contado por el consenso brasileño. Ninguno de los tres esquemas llegó a la meta.',
      fuente: 'elaborado con la referencia 1.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Primer tratamiento: tres preguntas antes de leer la fórmula',
      alt: 'Con alergia a penicilina, cuádruple con bismuto. Sin alergia y sin resistencia conocida, también. Si falta el bismuto, concomitante o dual de dosis alta.',
      preguntas: [
        { pregunta: '¿Tiene una alergia real a la penicilina?', respuestas: [
          { cuando: 'Sí', hacer: 'Cuádruple con bismuto. La dual y la concomitante llevan amoxicilina y quedan por fuera.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Se sabe que la bacteria, o la región, es sensible a la claritromicina?', respuestas: [
          { cuando: 'Sí, y no la ha tomado antes', hacer: 'La triple por 14 días es posible. La cuádruple también.', tono: 'normal' },
          { cuando: 'No, o nadie lo sabe', hacer: 'Pasa a la siguiente pregunta.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Hay bismuto y tetraciclina?', respuestas: [
          { cuando: 'Sí', hacer: 'Cuádruple con bismuto, de 10 a 14 días.', tono: 'bien' },
          { cuando: 'No', hacer: 'Habla con quien formuló: concomitante o dual de dosis alta, 14 días.', tono: 'alerta' },
        ] },
      ],
      nota: 'Sirve para revisar una fórmula y conversar con el médico. No sirve para formular en el mostrador.',
      fuente: 'elaborado con las referencias 1 y 3.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué prefiere cada guía como primer tratamiento',
      alt: 'Medio Oriente, Norteamérica, México, Brasil y España prefieren la cuádruple. Cambian los días, la cápsula única y el lugar que dejan a otros esquemas.',
      columnas: ['Guía', 'Primera opción', 'Días', 'Lo que la distingue'],
      filas: [
        ['Medio Oriente 2025, que parte de Maastricht VI', 'Cuádruple con bismuto si la resistencia pasa del 15 % o no se conoce', '10 con cápsula única; 14 con piezas separadas', 'Concomitante si no hay bismuto [3]'],
        ['Norteamérica 2024', 'Cuádruple con bismuto si no se conoce la sensibilidad', '14', 'Rifabutina o dual con P-CAB como alternativas [6]'],
        ['México 2025', 'Cuádruple, con o sin bismuto', 'El resumen no lo dice', 'P-CAB como alternativa al IBP en dosis alta [7]'],
        ['Brasil 2026', 'Cuádruple con bismuto', '10 a 14', 'Triple solo reforzada con bismuto o P-CAB [1]'],
        ['España 2026', 'Cuádruple con bismuto en cápsula única', '10', 'Exige 90 % de curación [8]'],
      ],
      nota: 'De Norteamérica, México y España solo pudimos leer el resumen. El documento completo puede tener matices que aquí no están.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'No saber también es una respuesta',
      texto: 'Si nadie ha medido la resistencia en tu región, se trata como si fuera alta. La falta de datos no autoriza la triple: la desaconseja [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En tu ciudad no hay estudios de resistencia a la claritromicina. Un colega propone la triple «hasta que se demuestre lo contrario». ¿Qué respondes?',
      opciones: [
        { texto: 'Que tiene razón, porque sin datos se usa lo conocido.', correcta: false, retro: 'Es la intuición de muchos, pero las guías dicen lo opuesto. Sin datos, se actúa como si la resistencia fuera alta [3].' },
        { texto: 'Que sin datos se prefiere la cuádruple con bismuto.', correcta: true, retro: 'Una resistencia desconocida se maneja igual que una mayor del 15 % [3]. Así no se le apuesta todo a una sola pieza.' },
        { texto: 'Que la triple sirve si se alarga hasta los 21 días.', correcta: false, retro: 'Más días no vencen una cepa que resiste la claritromicina. La triple, cuando corresponde, dura 14.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una fórmula de cuádruple trae metronidazol de 500 mg dos veces al día. ¿Qué te llama la atención?',
      opciones: [
        { texto: 'Nada, porque el metronidazol se toma cada doce horas.', correcta: false, retro: 'Así va en otras infecciones. Aquí la dosis es más alta a propósito.' },
        { texto: 'Que sobra, porque la bacteria casi siempre lo resiste.', correcta: false, retro: 'Lo resiste en el laboratorio. En la persona, con dosis alta y bismuto, suele funcionar [1].' },
        { texto: 'Que la dosis queda corta para vencer la resistencia.', correcta: true, retro: 'En este esquema se usa cuatro veces al día [1]. Vale la pena una llamada antes de entregar.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'No hay bismuto. El médico pregunta por la dual. ¿Cuál dato necesitas antes de responder?',
      opciones: [
        { texto: 'Si la persona es alérgica a la penicilina.', correcta: true, retro: 'La dual es amoxicilina en dosis alta. Con una alergia verdadera, queda descartada.' },
        { texto: 'Si la persona tomó claritromicina el año pasado.', correcta: false, retro: 'Importa para otros esquemas. La dual no lleva claritromicina.' },
        { texto: 'Si la persona come a la misma hora todos los días.', correcta: false, retro: 'Ayuda a organizar las tomas, pero no decide si el esquema se puede usar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira de cerca la llave que se gastó', texto: 'Repasa para qué otras infecciones se usa la claritromicina y con qué medicamentos choca.', boton: 'Ver la claritromicina', ruta: '/vademecum/claritromicina' },
    { titulo: 'Los antibióticos, a prueba', texto: 'Comprueba qué recuerdas de los cuatro antibióticos que aparecieron en esta clase.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-antibioticos' },
  ],
  ejemploResuelto: {
    titulo: 'Que no se acabe en medio del río',
    enunciado: 'La fórmula de Nazario dice: esomeprazol de 40 mg dos veces al día, subcitrato de bismuto 240 mg dos veces al día, tetraciclina 500 mg cuatro veces al día y metronidazol 500 mg cuatro veces al día, por 14 días. En esta farmacia el bismuto viene en tabletas de 120 mg. Antes de embarcarse necesita todo contado. ¿La fórmula es correcta y cuánto debe llevar?',
    pasos: [
      { titulo: 'Revisa las piezas', accion: 'Están las cuatro: supresor de ácido, bismuto, tetraciclina y metronidazol.', porque: 'Es una cuádruple con bismuto completa. Si faltara una, dejaría de ser el esquema estudiado.' },
      { titulo: 'Revisa dosis y días', accion: 'Coinciden con las del consenso brasileño, y 14 días es lo prudente con piezas separadas [1,3].', porque: 'Una dosis baja de metronidazol o una semana recortada son los errores más comunes de copiar una fórmula vieja.' },
      { titulo: 'Cuenta las cajas', accion: 'Tetraciclina: 4 × 14 = 56. Metronidazol: 4 × 14 = 56. Esomeprazol: 2 × 14 = 28. Bismuto: 2 tabletas por toma, 2 tomas, 14 días = 56.', porque: 'Si la caja trae menos, el tratamiento se corta el día que se acaba, y allá no hay farmacia.' },
      { titulo: 'Súmalo en voz alta', accion: '56 + 56 + 28 + 56 = 196 unidades. Son 14 al día.', porque: 'Decir la cifra completa evita la sorpresa. Quien sabe que son catorce al día se organiza; quien lo descubre solo, abandona.' },
    ],
    conclusion: 'La fórmula está bien y Nazario sale con 196 unidades contadas. Lo más valioso no fue la multiplicación. Fue hacerla antes de que zarpara.',
  },
  practica: {
    titulo: 'Berenice y las ronchas', objetivo: [2, 3],
    enunciado: 'Berenice, de 39 años, trae una fórmula para su primer tratamiento: amoxicilina 1 g tres veces al día con esomeprazol 40 mg tres veces al día, por 14 días. Mientras la lees, comenta: «Ojalá no me pase lo de la otra vez». A los 25 años tomó amoxicilina y a la media hora se llenó de ronchas y se le hincharon los labios. El médico no lo sabía. Quiere empezar el 3 de marzo.',
    preguntas: [
      '¿Qué esquema es, y por qué no se lo entregas?',
      '¿Qué alternativa le propones al médico?',
      'Si empieza la alternativa el 3 de marzo y dura 14 días, ¿desde qué fecha se puede hacer la prueba y cuándo suspende el IBP?',
    ],
    pistas: [
      'Cuenta los antibióticos de la fórmula y mira a qué familia pertenecen.',
      'Busca el único esquema de esta clase que no lleva ni amoxicilina ni claritromicina.',
      'Cuenta el 3 de marzo como el primer día. Marzo tiene 31.',
    ],
    solucion: [
      '**Es una dual de dosis alta.** Todo el peso está en la amoxicilina. Ronchas e hinchazón de labios a la media hora apuntan a una alergia verdadera, así que no se entrega.',
      '**Cuádruple con bismuto.** Es la primera opción cuando hay alergia comprobada a la penicilina [3]. Llamas, cuentas la reacción con sus palabras y dejas que el médico decida.',
      '**La prueba, desde el 13 de abril.** El último día de tratamiento es el 16 de marzo, y cuatro semanas son 28 días. El IBP se suspende 14 días antes: el 30 de marzo.',
      'Sugiere además que se estudie esa alergia. Muchas personas que se creen alérgicas a la penicilina no lo son, pero su relato merece respeto hasta que alguien lo compruebe.',
    ],
  },
  caso: {
    titulo: 'Tres cajas de cuatro', objetivo: [3, 4],
    contexto: 'Onofre, de 47 años, llega con una cuádruple con bismuto bien formulada. Es su primer tratamiento, no tiene alergias y su gastritis no lo tiene mal. En la bodega hay IBP, tetraciclina y metronidazol. El bismuto está agotado y el proveedor promete surtirlo en diez días. Un auxiliar sugiere entregarle lo que hay, «para que no pierda el viaje».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregar las tres cajas y el bismuto cuando llegue.', correcta: false, retro: 'Sin bismuto ya no es el esquema estudiado. Se expone la bacteria a los antibióticos con menos posibilidades de curar.' },
      { texto: 'Cambiar el bismuto por claritromicina, que sí hay.', correcta: false, retro: 'Eso inventa un esquema nuevo. Cambiar una pieza es una decisión del médico, y no se improvisa.' },
      { texto: 'Llamar al médico: esperar completo o cambiar de esquema.', correcta: true, retro: 'No es una urgencia, así que esperar diez días es razonable. Si prefieren empezar ya, la concomitante o la dual tienen respaldo [1,3].' },
      { texto: 'Entregar la triple de siete días que todos conocen.', correcta: false, retro: 'Es la fórmula de hace diez años. Ni la duración ni el esquema corresponden a lo que hoy se recomienda.' },
    ],
  },
  errores: [
    { error: 'Entregar una triple de siete días porque «siempre se hizo así».', correccion: 'Cuando la triple corresponde, dura catorce [3]. Una de siete merece una llamada.' },
    { error: 'Quitar el metronidazol porque la bacteria lo resiste.', correccion: 'En la cuádruple, la dosis alta y el bismuto compensan esa resistencia [1]. Quitarlo rompe el esquema.' },
    { error: 'Cambiar la tetraciclina por doxiciclina sin avisar.', correccion: 'La doxiciclina curó menos en las comparaciones disponibles [1]. El cambio lo decide quien formula.' },
    { error: 'Presentar Maastricht como una norma colombiana.', correccion: 'Es un consenso internacional. Orienta, pero cada país revisa su resistencia, sus registros y lo que tiene en la vitrina.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pasa con la triple cuando la cepa resiste la claritromicina?', respuesta: 'De los dos antibióticos queda trabajando uno. En un ensayo grande se curó solo una de cada tres personas.' },
    { objetivo: 1, pregunta: '¿Cuál es la frontera de resistencia que usan las guías?', respuesta: 'El 15 %. Si se pasa, o si nadie la conoce, no se da la triple a ciegas.' },
    { objetivo: 2, pregunta: 'Di las cuatro piezas de la cuádruple con bismuto y sus días.', respuesta: 'IBP, bismuto, tetraciclina y metronidazol. Diez días con la cápsula única; catorce es lo prudente con las piezas separadas.' },
    { objetivo: 3, pregunta: '¿Qué esquema queda para quien es alérgico a la penicilina?', respuesta: 'La cuádruple con bismuto. La dual, la concomitante y la triple clásica llevan amoxicilina.' },
    { objetivo: 4, pregunta: '¿En qué coinciden las guías posteriores a Maastricht VI?', respuesta: 'En preferir la cuádruple con bismuto cuando no se conoce la sensibilidad, y en confirmar que la bacteria se fue.' },
    { objetivo: 4, pregunta: '¿Y en qué se diferencian?', respuesta: 'En los días, en si piden la cápsula única y en cuánto espacio dejan a los P-CAB, a la dual y a la triple reforzada.' },
  ],
  resumen: [
    'H. pylori es una **infección**. En principio se trata a toda persona infectada.',
    'La triple perdió fuerza porque dependía de la **claritromicina**. Si la resistencia pasa del 15 % o no se conoce, no va a ciegas.',
    'La **cuádruple con bismuto** es la opción más respaldada: de diez a catorce días, con metronidazol en dosis alta.',
    'Si falta el bismuto, quedan la **concomitante** y la **dual**. El cambio lo decide quien formula.',
    'Ningún tratamiento termina con la última pastilla. Termina con la **prueba de control**.',
  ],
  referencias: [BRASIL5, MAASTRICHT6, MEDIO_ORIENTE, HPEUREG, DUAL_COL, ACG_PYLORI, MEXICO5, ESPANA6, LATAM_REVISION],
  keywords: ['maastricht vi esquemas de erradicación', 'cuádruple con bismuto dosis', 'triple terapia 14 días', 'terapia dual amoxicilina dosis alta', 'terapia concomitante', 'vonoprazán h pylori'],
};
