/**
 * El caso de Morelo es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 (Reddel 2026), recomendaciones
 *     de GOLD 2026 para atención primaria (Agustí 2026), consenso
 *     latinoamericano de vacunación en adultos mayores (Parodi 2025) y CorVacc
 *     (Wyss 2025).
 * Solo resumen: Kopsaftis 2018, Walters 2017, Bonten 2015 (CAPiTA), Vasileiou
 *   2017, Papi 2023, Ison 2025, Lassen 2026, van Eerd 2016, Lindson 2023 y 2024,
 *   Anthenelli 2016 (EAGLES), Anthonisen 2005 y Montes de Oca 2023.
 * De Ke 2018, Yadav 2018 y Aftab 2019 se usan las figuras, sus leyendas y el
 *   relato del caso.
 *
 * No se pudo abrir el esquema de vacunación vigente en Colombia ni la cobertura
 * de cada vacuna o medicamento: la clase lo dice y remite a consultarlo.
 *
 * Diferencias entre fuentes:
 *   · Cigarrillo electrónico: Cochrane (Lindson 2024) encontró que ayuda a dejar
 *     de fumar más que los parches; Montes de Oca 2023 no lo recomienda en EPOC
 *     porque falta seguridad a largo plazo. Se cuentan las dos posturas.
 *   · Virus sincitial: GOLD lo recomienda en EPOC; el consenso regional, a todos
 *     desde los 75 y de 60 a 74 con riesgo aumentado.
 *
 * Cálculos propios: 7 y 40 casos entre 12.467 y 12.499 personas = unas 6 y 32
 * por cada 10.000; 1 de cada 21 es el número del propio estudio (NNT 21);
 * 21,7 % y 5,4 % = 22 y 5 de cada 100. Paquetes-año de Morelo: 10 cigarrillos
 * al día ÷ 20 × 50 años = 25.
 */
import { DELPHI_LATAM, PAPI_VSR, GINA, GOLD_AP, KOPSAFTIS, VASILEIOU, WALTERS, CAPITA, ISON, LASSEN, CORVACC, ANTHONISEN, VAN_EERD, LINDSON, EAGLES, VAPEO, MONTES } from './fuentes.mjs';

export default {
  titulo: 'Vacunación y prevención en asma y EPOC: influenza, neumococo, VSR y cesación tabáquica',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'La mejor crisis es la que no ocurrió. Nadie la agradece, porque nadie la vio. Te damos la bienvenida a la clase de prevención del Curso de Farmacoterapia del Asma y la EPOC. Hoy vas a hablar de vacunas sin prometer milagros, y de cigarrillo sin dar sermones. Son dos conversaciones que caben en un mostrador y que pueden evitar más que un inhalador nuevo.' },
  objetivo: 'El objetivo de esta clase es que sepas qué vacunas se recomiendan en asma y EPOC y qué tan firmes son las pruebas de cada una, que puedas ayudar a alguien a dejar de fumar con apoyo y medicamentos, y que digas con honestidad lo que todavía no se sabe.',
  gancho: {
    titulo: 'El techo se arregla en verano',
    texto: 'Morelo ha techado con palma medio San Bernardo del Viento. A los sesenta y ocho ya no sube, pero dirige desde el suelo. Tiene EPOC y dos crisis en el año, las dos con lluvia. Llega en enero, con sol, por su inhalador. Ves en el sistema que no hay ninguna vacuna registrada. «¿Vacuna ahora?», se burla. «Si estoy bien. Cuando me enferme, vengo». En el bolsillo de la camisa se le marca la cajetilla.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija miran juntas una tableta en la casa.',
      pie: 'Muchas veces quien lleva a un mayor a vacunarse es alguien de la casa. Vale la pena hablarles a los dos.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/virus-sincitial-respiratorio-en-filamentos.webp', ancho: 730, alto: 489,
      alt: 'Seis imágenes grises de microscopio con estructuras alargadas, rectas o dobladas, parecidas a palitos.',
      pie: 'El virus sincitial respiratorio visto con un microscopio electrónico, congelado. Tiene forma de palito. La rayita negra de cada cuadro mide doscientos nanómetros: habría que poner cinco mil en fila para llegar a un milímetro. Es una muestra de laboratorio y no permite saber si alguien está enfermo.',
      credito: { fuente: 'Ke Z, Dillard RS, Chirkova T, et al. Viruses. 2018;10(8):446, figura 3', url: 'https://doi.org/10.3390/v10080446', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/neumococo-en-microscopio-electronico.webp', ancho: 819, alto: 307,
      alt: 'Dos imágenes grises de microscopio con bolitas agrupadas en racimos que cubren una superficie.',
      pie: 'Neumococos en el microscopio electrónico. Cada bolita es una bacteria; el cuadro de la derecha está más de cerca. Aquí crecieron pegadas a una superficie durante dieciocho horas, formando una capa. Es una bacteria que muchas personas llevan en la garganta sin enfermarse.',
      credito: { fuente: 'Yadav MK, Vidal JE, Go YY, et al. Front Cell Infect Microbiol. 2018;8:138, figura 3', url: 'https://doi.org/10.3389/fcimb.2018.00138', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles B y C, ampliados.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/pulmon-lesionado-por-vapear.webp', ancho: 800, alto: 507,
      alt: 'Corte de tomografía del tórax con manchas blancas repartidas en los dos pulmones, que deberían verse oscuros.',
      pie: 'Tomografía de una mujer de cuarenta y seis años con asma, que llegó ahogada y necesitó un ventilador. Las manchas claras son zonas del pulmón sin aire. Al comienzo dijo que no vapeaba. Fue su mamá quien contó que llevaba un mes haciéndolo. Se recuperó. Un caso no dice qué tan frecuente es, y sí enseña a preguntar por el vapeador.',
      credito: { fuente: 'Aftab G, Ahmad M, Frenia D. Cureus. 2019;11(11):e6216, figura 1', url: 'https://doi.org/10.7759/cureus.6216', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué te han dicho las personas que no se quieren vacunar? Escribe la razón que más se repite.',
      respuesta: 'Suele ser una de estas: «estoy bien», «me va a dar la gripa», «a mí nadie me la ofreció». La tercera es la más fácil de resolver, y depende de ti.',
    },
    {
      pregunta: 'Si alguien con EPOC deja de fumar a los sesenta y ocho, ¿ya es tarde?',
      respuesta: 'Dejarlo sigue siendo el tratamiento que más le conviene. En la lectura verás un estudio que siguió a la gente más de catorce años.',
    },
  ],
  objetivos: [
    'Nombrar las vacunas recomendadas en EPOC y en asma, y para quién.',
    'Explicar qué tan firmes son las pruebas de cada vacuna.',
    'Ofrecer ayuda breve y medicamentos para dejar de fumar.',
    'Responder con honestidad sobre el cigarrillo electrónico.',
  ],
  conceptos: [
    { icono: 'Syringe', termino: 'Influenza', definicion: 'El virus de la gripa fuerte. Cambia cada año, y por eso la vacuna se repite cada año.' },
    { icono: 'Bug', termino: 'Neumococo', definicion: 'Una bacteria que causa neumonía. Las vacunas conjugadas se nombran por cuántos tipos cubren, como la de quince o la de veinte [1].' },
    { icono: 'Waves', termino: 'Virus sincitial respiratorio', definicion: 'Se conoce por enfermar bebés. En los mayores también causa infecciones graves del pulmón [2]. En las tablas aparece como VSR.' },
    { icono: 'Users', termino: 'Consejería breve', definicion: 'Preguntar si fuma, aconsejar dejarlo, ofrecer ayuda y poner una fecha. Toma pocos minutos.' },
    { icono: 'Pill', termino: 'Reemplazo de nicotina', definicion: 'Nicotina sin humo, en parche, chicle o tableta. Calma las ganas mientras se rompe la costumbre.' },
  ],
  mapa: {
    centro: 'Tapar las goteras a tiempo',
    ramas: [
      { titulo: 'Influenza', icono: 'Syringe', nodos: ['Cada año', 'EPOC: menos crisis, datos escasos'] },
      { titulo: 'Neumococo', icono: 'Bug', nodos: ['Menos neumonía', 'No cambió las muertes'] },
      { titulo: 'VSR', icono: 'Waves', nodos: ['Una dosis', 'No es anual'] },
      { titulo: 'Cigarrillo', icono: 'Flame', nodos: ['Apoyo y medicamento, juntos', 'Una fecha', 'Volver a intentarlo'] },
      { titulo: 'Lo que no se sabe', icono: 'Search', nodos: ['Vapeador en EPOC', 'Cuándo repetir la de VSR'] },
    ],
  },
  secciones: [
    {
      titulo: 'Nadie sube con aguacero',
      parrafos: [
        'No le discutes. Le preguntas por el oficio. «Si a una casa le entra agua, ¿usted cuándo sube a arreglar la palma?». Se ríe de lo obvia que es. «En verano. Con aguacero no se sube nadie. Ese día uno pone ollas».',
        'Las ollas son la prednisolona, el antibiótico y las noches en urgencias. **La vacuna es subir en verano.** Se pone cuando la persona está bien, porque el cuerpo necesita unas semanas para prepararse.',
        '¿Y por qué tanta insistencia con el pulmón enfermo? Porque los virus respiratorios son lo que más crisis de asma desata [3]. En la EPOC, las infecciones están entre las causas principales. GOLD recomienda allí una lista larga: influenza, neumococo, virus sincitial respiratorio, covid y herpes zóster. Además, tosferina para quien no la recibió en la adolescencia. Y agrega que vacunar baja también el riesgo de un problema grave del corazón después de una crisis [4].',
        'Una lista larga puede asustar. Vamos por goteras, de una en una, diciendo qué se sabe de cada una.',
      ],
    },
    {
      titulo: 'Tres goteras, y qué tan bien se tapan',
      parrafos: [
        '**La influenza.** En la EPOC, la vacuna redujo las crisis, sobre todo las que llegan semanas después. Pero los ensayos que lo midieron suman ciento ochenta personas [5]. Es poca gente para una recomendación mundial. En el asma, protegió contra el virus a algo menos de la mitad, con pruebas que los autores califican de muy bajas [6]. Se recomienda igual, porque el daño es leve y pasajero y la enfermedad no lo es.',
        '**El neumococo.** Aquí las pruebas son mejores. En doce ensayos con personas con EPOC, la vacuna evitó una neumonía por cada veintiún vacunados. También bajó las crisis. Y no cambió cuánta gente murió [7]. Las dos cosas son ciertas y se cuentan juntas. Un ensayo enorme, con más de ochenta y cuatro mil mayores, aclara el porqué. La vacuna casi parte en dos las neumonías causadas por los tipos que contiene, y no evita las demás [8].',
        '**El virus sincitial.** Es la gotera nueva, o mejor, la que acabamos de ver. En casi veinticinco mil mayores de sesenta años hubo siete infecciones del pulmón entre los vacunados y cuarenta entre los otros [2]. La protección se va gastando, pero duró tres temporadas. Repetir la dosis al año no agregó nada [9]. En Dinamarca vacunaron a la mitad de ciento treinta y un mil personas. Se hospitalizaron por ese virus tres de un lado y dieciocho del otro [10].',
        'Fíjate en esos últimos números. La vacuna protege mucho, y el riesgo de cada persona sana es pequeño. Donde más rinde es en quien ya tiene el pulmón averiado. Alguien como Morelo.',
      ],
    },
    {
      titulo: 'A quién, cuál y cada cuánto',
      parrafos: [
        'Treinta y cinco especialistas de América Latina se pusieron de acuerdo sobre los mayores. **Influenza cada año desde los sesenta y cinco.** Neumococo desde los sesenta y cinco si nunca se ha recibido una vacuna conjugada, y antes si hay más riesgo. Virus sincitial, **una sola dosis**: a todos desde los setenta y cinco, y entre sesenta y setenta y cuatro a quienes tienen más riesgo de enfermarse grave. Tosferina, cada diez años [1].',
        'Las de influenza, covid y virus sincitial se pueden poner el mismo día, en sitios distintos del cuerpo [1]. Para alguien que vive a una hora del puesto de salud, eso vale oro.',
        'En nuestra región la influenza no sigue un invierno. En el trópico puede circular casi todo el año. Por eso se vacuna antes del pico local o cuando llega la jornada [1].',
        'Hay algo que esta clase no te puede dar: el esquema gratuito vigente en Colombia. Cambia, y no lo pudimos abrir para comprobarlo. **Consúltalo en el Ministerio de Salud o en el puesto de vacunación antes de prometer que es gratis.** Una promesa falsa se paga con la confianza del siguiente año.',
        'Y no supongas que alguien más ya la ofreció. En una encuesta de diecinueve países, con más de veintiún mil respuestas, los andinos se vacunaban menos contra la influenza que los del sur. Y quienes tenían EPOC recibían menos la del neumococo, justo los que más la necesitan [11].',
      ],
    },
    {
      titulo: 'El hueco que no tapa ninguna vacuna',
      parrafos: [
        'Morelo se toca el bolsillo sin darse cuenta. Lo dices suave. «Don Morelo, ¿le puedo hablar del cigarrillo?». Pedir permiso no es un adorno. Cambia lo que viene después.',
        'Fuma diez al día desde los dieciocho. Lo ha dejado cuatro veces. «A mí ya para qué», dice. Le contestas con un estudio, no con miedo.',
        'En Estados Unidos y Canadá, casi seis mil personas con el bronquio obstruido se repartieron en dos grupos. A uno le ofrecieron un programa intenso para dejar de fumar. A los cinco años lo habían logrado veintidós de cada cien, contra cinco del otro grupo. Parece poco. Sin embargo, catorce años después **había muerto menos gente en el grupo al que se le ofreció ayuda**, contando también a los que nunca lo dejaron [12].',
        '¿Con qué se ayuda? Con dos cosas a la vez: acompañamiento y un medicamento. En la EPOC, sumar el medicamento al acompañamiento intenso multiplicó por dos y medio los que lo lograban. No hay pruebas de que una forma de apoyo sea claramente mejor que otra [13].',
        'Entre los medicamentos, los que más ayudan en la población general son la vareniclina, la citisina y la combinación de un parche con otra nicotina rápida [14]. Con la vareniclina hubo temor por el ánimo y el comportamiento. En un ensayo con más de ocho mil fumadores, la mitad con una enfermedad mental, no aumentaron de forma clara esos problemas. Lo que sí dio fue náusea, a una de cada cuatro personas [15].',
        'Tú no lo formulas en el mostrador si requiere fórmula. Preguntas, ofreces, remites, y sobre todo vuelves a preguntar. Averigua antes qué se consigue y qué cubre su EPS.',
      ],
    },
    {
      titulo: '«Mi nieto dice que con el vapeador»',
      parrafos: [
        'La pregunta llega sola. El nieto dejó el cigarrillo con uno de esos aparatos y le regaló otro. ¿Le sirve?',
        'Las fuentes serias no dicen lo mismo, y él merece saberlo. Una revisión Cochrane encontró que el cigarrillo electrónico con nicotina ayuda a dejar de fumar algo más que los parches: unas cuatro personas más por cada cien. No detectó daños graves, pero el seguimiento más largo fue de dos años [16]. Una revisión dedicada a la EPOC llega a otra conclusión. Falta saber qué le hace a un pulmón ya enfermo durante años, y por eso **no lo recomienda** [17].',
        'Una mira si la gente deja el cigarrillo. La otra, qué pasa después con un pulmón dañado. Pueden tener razón las dos. GINA habla de dejar las dos cosas, el humo y el vapeo [3].',
        'Una respuesta honesta suena así. «Hay medicamentos que sirven igual o mejor y que conocemos de más tiempo. Empecemos por esos. Si ya lo está usando, no vuelva al cigarrillo por mi culpa: cuénteme, y hacemos un plan para salir de los dos».',
        'Y pregunta siempre por el vapeador, con todas las letras. Si solo preguntas «¿fuma?», muchos te dirán que no.',
      ],
    },
    {
      titulo: 'Enero, con sol',
      parrafos: [
        'Morelo mira la calle. Hay un cielo limpio, sin una nube. «O sea que estoy en verano», dice despacio.',
        'Le propones empezar por lo que se puede hoy. Verificar con el puesto de salud qué vacunas hay para él y cuáles ya le pusieron sin quedar escritas. Tiene EPOC y sesenta y ocho años, así que entra en las recomendaciones de influenza, neumococo y virus sincitial [1,4]. Le preguntas si alguna vez tuvo una alergia grave a una vacuna. No. Le anotas en un papel los tres nombres, para que no salga con uno solo.',
        'Con el cigarrillo no le pides una promesa. Le pides **una fecha**. Escoge el día en que terminan el techo de la escuela, dentro de tres semanas. Mientras tanto verá al médico para hablar del medicamento, y tú lo vas a llamar la víspera y tres días después. Las recaídas anteriores no cuentan como fracasos. Son cuatro ensayos.',
        'La vacuna no tapa el cigarrillo, y el inhalador tampoco. Pero nadie arregla un techo entero en una mañana. Se empieza por donde entra más agua.',
        'En abril cae el primer aguacero serio. Morelo pasa por la farmacia escurriendo, sin cajetilla en el bolsillo, y señala con la boca el cielo negro. «Que llueva», dice. «Esta vez no puse ollas».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Las vacunas, sin exagerar',
      alt: 'Tabla de cuatro vacunas: influenza, neumococo, virus sincitial y tosferina, con a quién se le recomienda, cada cuánto y qué muestran los estudios.',
      columnas: ['Vacuna', 'A quién', 'Cada cuánto', 'Qué se ha visto'],
      filas: [
        ['Influenza', 'EPOC; desde los 65 años. En asma, se recomienda', 'Cada año', 'Menos crisis en EPOC, con pocos datos'],
        ['Neumococo', 'EPOC; desde los 65 si nunca recibió una conjugada', 'Según la vacuna y lo ya recibido', 'Una neumonía menos por cada 21 vacunados con EPOC; iguales muertes'],
        ['Virus sincitial', 'EPOC; todos desde los 75; de 60 a 74 con más riesgo', 'Una dosis; no es anual', '83 % menos infección del pulmón en la primera temporada'],
        ['Tosferina, con tétanos y difteria', 'EPOC sin dosis en la adolescencia; refuerzo en mayores', 'Cada 10 años', 'Recomendación de expertos'],
      ],
      nota: 'GOLD incluye además covid y herpes zóster. Las edades vienen de un consenso regional y pueden no coincidir con el esquema gratuito de Colombia. Confírmalo antes.',
      fuente: 'GOLD 2026 [4], consenso latinoamericano [1], Walters [7], Kopsaftis [5] y Papi [2].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Virus sincitial: vacunados y no vacunados',
      alt: 'Gráfico de barras: 7 infecciones del pulmón entre unas 12.500 personas vacunadas y 40 entre unas 12.500 sin vacuna.',
      eje: 'Infecciones del pulmón por el virus, en cada grupo de unas 12.500 personas',
      barras: [
        { etiqueta: 'Con la vacuna', valor: 7, rotulo: '7', tono: 'bien' },
        { etiqueta: 'Con placebo', valor: 40, rotulo: '40', tono: 'alto' },
      ],
      nota: 'Mayores de 60 años, seguidos unos siete meses. La protección bajó en las temporadas siguientes. El ensayo lo pagó el fabricante.',
      fuente: 'Papi et al., 2023 [2].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'Dejar de fumar con una fecha',
      alt: 'Línea de tiempo con cinco momentos para acompañar a alguien que va a dejar de fumar, desde la pregunta hasta el seguimiento a los meses.',
      hitos: [
        { cuando: 'Hoy', titulo: 'Preguntar y ofrecer', texto: 'Con permiso. Cuánto fuma, cuándo fue la última vez que lo dejó, qué lo hizo volver. También el vapeador.', tono: 'normal' },
        { cuando: 'Esta semana', titulo: 'Conseguir la ayuda', texto: 'Acompañamiento y medicamento, juntos [13]. Remitir a quien lo formula.', tono: 'normal' },
        { cuando: 'El día escogido', titulo: 'Primer día sin cigarrillo', texto: 'La fecha la pone la persona. Una llamada la víspera.', tono: 'bien' },
        { cuando: 'Los primeros días', titulo: 'Los más duros', texto: 'Ganas fuertes, mal genio, poco sueño. Llamar. Preguntar por náusea si usa vareniclina.', tono: 'alerta' },
        { cuando: 'Cada mes', titulo: 'Volver a preguntar', texto: 'Si recayó, se pregunta qué pasó y se escoge otra fecha.', tono: 'normal' },
      ],
      nota: 'Los plazos de las llamadas son una propuesta práctica de esta clase.',
      fuente: 'Elaborada con las referencias [13] y [15].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Recomendada no quiere decir gratuita',
      texto: 'Una guía internacional dice qué conviene. El esquema del país dice qué se pone sin costo y a quién. En esta clase no se pudo abrir el esquema colombiano vigente. Antes de recomendar, confirma con el puesto de vacunación qué hay para la persona que tienes enfrente.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Alguien con EPOC pregunta si la vacuna del neumococo «evita morirse de neumonía». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que sí: por cada veintiún vacunados se salva una vida', correcta: false, retro: 'El veintiuno es para evitar una neumonía, no una muerte. Se confunde con facilidad.' },
        { texto: 'Que evita neumonías y crisis, y en las muertes no se vio cambio', correcta: true, retro: 'Correcto. Son dos frases y ninguna exagera. Con eso casi todos deciden vacunarse.' },
        { texto: 'Que no vale mucho la pena, porque no redujo las muertes', correcta: false, retro: 'Evitar una neumonía a quien tiene EPOC ya es bastante. Y también bajó las crisis.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Una mujer de 63 años con EPOC se puso la vacuna del virus sincitial el año pasado. ¿La repite este año?',
      opciones: [
        { texto: 'No: es una dosis, y repetirla al año no mostró ventaja', correcta: true, retro: 'Correcto. Cuándo repetirla, si hace falta, todavía se está estudiando.' },
        { texto: 'Sí, cada año, igual que se hace con la de la influenza', correcta: false, retro: 'La de influenza se repite porque el virus cambia. Esta no es anual.' },
        { texto: 'Sí, porque antes de los setenta y cinco la dosis no cuenta', correcta: false, retro: 'Entre los sesenta y los setenta y cuatro se recomienda si hay más riesgo, y cuenta igual.' },
      ],
    },
    {
      despuesDe: 5, objetivo: [3, 4],
      pregunta: 'Un hombre con EPOC cambió el cigarrillo por el vapeador hace un mes. ¿Qué haces?',
      opciones: [
        { texto: 'Le pides que lo suelte hoy mismo, aunque vuelva a fumar por un tiempo', correcta: false, retro: 'Volver al cigarrillo es lo que más daño le hace. El plan es salir de los dos, sin devolverse.' },
        { texto: 'Lo felicitas y cierras el tema, porque ya dejó de fumar', correcta: false, retro: 'Hay motivo para felicitarlo, pero falta la segunda parte. En EPOC no se conoce su seguridad a largo plazo.' },
        { texto: 'Reconoces el avance y acuerdan cómo dejar también el vapeador', correcta: true, retro: 'Eso es. Con acompañamiento y con medicamentos mejor conocidos.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'Mira la gotera por dentro',
      texto: 'Entra al caso de neumonía adquirida en la comunidad y busca qué se habría podido prevenir unos meses antes.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/neumonia-adquirida-en-la-comunidad',
    },
    {
      titulo: 'Antes de aconsejar para dejar de fumar',
      texto: 'El bupropión también viene combinado con naltrexona, para otra indicación. Abre la ficha y revisa las precauciones del bupropión.',
      boton: 'Ver la ficha', ruta: '/vademecum/naltrexona-bupropion',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una lista para la abuela',
    enunciado: 'Una mujer de 77 años tiene asma desde joven y vive con dos nietos en guardería. No fuma, pero su esposo fuma en la sala. Recibió la vacuna de influenza hace catorce meses y una conjugada de neumococo hace tres años. No recuerda ninguna otra. Hoy está bien.',
    pasos: [
      { titulo: 'Comprueba el momento', accion: 'Está estable, sin crisis ni fiebre. Es buen día para planear.', porque: 'La vacuna se adelanta a la enfermedad. No trata una crisis en curso.' },
      { titulo: 'Influenza', accion: 'Pasaron catorce meses: le toca de nuevo.', porque: 'En los mayores de 65 años se recomienda cada año [1].' },
      { titulo: 'Neumococo', accion: 'Ya tiene una conjugada. Buscas en el carné cuál fue y preguntas si necesita completarla.', porque: 'Si fue la de quince, el consenso pide otra distinta un año después [1]. Repetir sin mirar no ayuda.' },
      { titulo: 'Virus sincitial', accion: 'Tiene más de 75 años y nunca la recibió: se le recomienda una dosis.', porque: 'A esa edad se recomienda a todos, tengan o no una enfermedad del pulmón [1].' },
      { titulo: 'El humo de la sala', accion: 'Le ofreces ayuda al esposo, y mientras tanto acuerdan que fume afuera.', porque: 'GINA pide buscar los factores que empeoran el asma y se pueden corregir [3]. Este vive en su casa.' },
    ],
    conclusion: 'Tres vacunas revisadas, una pendiente de averiguar y un cigarrillo ajeno. Nadie le había preguntado por el último.',
  },
  practica: {
    titulo: 'La brigada del sábado', objetivo: [1, 2, 3],
    enunciado: 'Vas a una brigada en una vereda. Llegan tres personas. Eulogio, 66 años, EPOC, fuma quince al día, sin ninguna vacuna. Nidia, 34 años, asma controlada, sin vacuna de influenza este año, cree que «la vacuna da gripa». Crisanto, 72 años, sano, que oyó de «la vacuna nueva del pulmón».',
    preguntas: [
      '¿Qué vacunas revisarías con cada uno?',
      '¿Cómo le contestas a Nidia?',
      '¿Qué le ofreces a Eulogio además de las vacunas?',
    ],
    pistas: [
      'La edad y el diagnóstico deciden juntos.',
      'Las vacunas inyectadas de influenza que se estudiaron en EPOC llevan virus inactivado.',
      'Con Eulogio, una fecha vale más que un folleto.',
    ],
    solucion: [
      'Eulogio: influenza, neumococo y virus sincitial, por la EPOC, y revisar covid y las demás. Nidia: influenza. Crisanto: influenza y neumococo por la edad; la del virus sincitial, solo si tiene más riesgo, porque aún no cumple setenta y cinco.',
      'A Nidia: «La vacuna inyectada trae el virus inactivado. Puede doler el brazo o darle malestar uno o dos días. Si le da gripa esa semana, ya venía en camino».',
      'A Eulogio le preguntas si quiere hablar del cigarrillo. Si dice que sí, escogen una fecha y lo remites por acompañamiento y medicamento. Si dice que no, le dejas la puerta abierta y le preguntas la próxima vez.',
      'Antes de prometer, confirmas qué vacunas lleva la brigada y para quién.',
    ],
  },
  caso: {
    titulo: 'Las tres el mismo día', objetivo: 1,
    contexto: 'Un pescador de 70 años con EPOC vive a tres horas en lancha. Hoy está bien. En el puesto de salud hay vacuna de influenza, de covid y de virus sincitial, y no tiene ninguna de este año. La auxiliar propone ponerle una y darle cita para las otras.',
    pregunta: '¿Qué sugieres?',
    opciones: [
      { texto: 'Una hoy y dos en citas separadas, para saber cuál causa molestias', correcta: false, retro: 'A tres horas en lancha, esas citas quizá no lleguen. Esperar lo deja descubierto sin una razón de seguridad.' },
      { texto: 'Las tres hoy, en sitios distintos, avisándole de las molestias', correcta: true, retro: 'Correcto. El consenso regional acepta ponerlas en la misma visita. Se registran las tres y se le explica qué puede sentir.' },
      { texto: 'Ninguna hasta que el neumólogo lo autorice por escrito', correcta: false, retro: 'Están recomendadas en la EPOC. Pedir un papel más es otra forma de no vacunarlo.' },
    ],
  },
  errores: [
    { error: 'Esperar a que la persona pida la vacuna.', correccion: 'Se le ofrece y se le explica. En una encuesta regional, quienes tenían EPOC recibían menos la del neumococo [11].' },
    { error: 'Prometer que la vacuna evita todas las neumonías.', correccion: 'Protege contra los tipos que contiene. Las otras neumonías siguen ocurriendo [8].' },
    { error: 'Entregar un parche y desear buena suerte.', correccion: 'El medicamento rinde cuando va con acompañamiento [13]. Alguien tiene que llamar.' },
    { error: 'Preguntar solo «¿fuma?».', correccion: 'También se pregunta por el vapeador, y por el humo de los demás en la casa.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué vacunas nombra GOLD para la EPOC?', respuesta: 'Influenza, neumococo, virus sincitial respiratorio, covid, herpes zóster y tosferina si no se recibió en la adolescencia.' },
    { objetivo: 1, pregunta: '¿Cuáles de estas se repiten cada año: influenza, virus sincitial?', respuesta: 'Solo la de influenza. La del virus sincitial es una dosis.' },
    { objetivo: 2, pregunta: '¿Qué logró la vacuna del neumococo en la EPOC, y qué no?', respuesta: 'Menos neumonías y menos crisis. No cambió cuántas personas murieron.' },
    { objetivo: 3, pregunta: '¿Qué dos ayudas van juntas para dejar de fumar?', respuesta: 'Acompañamiento y medicamento.' },
    { objetivo: 3, pregunta: '¿Qué pasó en el programa seguido durante catorce años?', respuesta: 'Dejaron de fumar pocos más, y aun así murió menos gente en el grupo que recibió la ayuda.' },
    { objetivo: 4, pregunta: '¿Por qué dos revisiones serias dicen cosas distintas del cigarrillo electrónico?', respuesta: 'Porque una mide si ayuda a dejar de fumar, y la otra pregunta por la seguridad a largo plazo en la EPOC, que no se conoce.' },
  ],
  resumen: [
    'La vacuna se pone cuando la persona está bien. Influenza, neumococo y virus sincitial están entre las recomendadas en la EPOC.',
    'Las pruebas no pesan igual: buenas para el neumococo, fuertes para el virus sincitial, escasas para la influenza en EPOC.',
    'Dejar de fumar funciona mejor con acompañamiento y medicamento, y una fecha escogida por la persona.',
    'El cigarrillo electrónico ayuda a algunos a dejar el cigarrillo. En la EPOC no se conoce su seguridad a largo plazo.',
    'Confirma siempre qué cubre hoy el esquema de Colombia.',
  ],
  referencias: [DELPHI_LATAM, PAPI_VSR, GINA, GOLD_AP, KOPSAFTIS, VASILEIOU, WALTERS, CAPITA, ISON, LASSEN, CORVACC, ANTHONISEN, VAN_EERD, LINDSON, EAGLES, VAPEO, MONTES],
  keywords: ['vacunas en EPOC', 'vacuna de influenza', 'vacuna de neumococo', 'vacuna VSR', 'virus sincitial respiratorio en adultos', 'cesación tabáquica', 'vareniclina', 'cigarrillo electrónico en EPOC'],
};
