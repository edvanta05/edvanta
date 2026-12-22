/**
 * El caso de Rosaura, el de Roque y el de Venancio son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026:
 *   texto completo: resumen ejecutivo de GINA 2026 (Reddel 2026);
 *   leídas en sus partes clave, en PubMed Central: revisión de GOLD 2026 (Cazzola
 *     2026), Tashkin 2010 (incluida su tabla de broncodilatadores), Usmani 2021 y
 *     Salvi 2020.
 * Solo resumen: SMART (Nelson 2006), Busse 2018, UPLIFT (Tashkin 2008), POET
 *   (Vogelmeier 2011), Kerstjens 2012, TIOSPIR (Wise 2013), FLAME (Wedzicha 2016),
 *   Oba 2026, Stephenson 2011 y Giraldo-Montoya 2024 (Colombia).
 *
 * GINA y GOLD 2026 no se abrieron en su página: se citan por esos artículos.
 *
 * Cálculos propios (FLAME): 0,98 y 1,19 crisis por persona y año → 98 y 119 por
 * cada 100 personas; diferencia 21. Neumonía 4,8 % − 3,2 % = 1,6 por cada 100.
 *
 * Diferencias entre fuentes: GOLD 2026, según Cazzola, prefiere juntar dos
 * broncodilatadores largos antes que broncodilatador con corticoide. La revisión
 * Cochrane de Oba (2026) encontró crisis parecidas con las dos parejas, más
 * neumonía con corticoide y, en personas de alto riesgo, algo menos de muertes con
 * corticoide (certeza moderada). La clase muestra las dos posturas.
 * El inicio del salmeterol cambia con el criterio: aquí se usa el de Tashkin
 * (subir 12 % y 200 mL), cerca de dos horas.
 */

import { TASHKIN, GINA, GOLD, SMART, BUSSE, UPLIFT, POET, TIOSPIR, KERSTJENS, USMANI21, FLAME, OBA, HUMO, SALVI, STEPHENSON } from './fuentes.mjs';

export default {
  titulo: 'LABA y LAMA: formoterol, salmeterol, tiotropio y otros broncodilatadores de mantenimiento',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Hola otra vez, y bienvenida, bienvenido a esta nueva parada del Curso de Farmacoterapia del Asma y la EPOC. En la clase pasada contamos los minutos del salbutamol. Hoy vamos a hablar de los que trabajan callados desde la mañana hasta el otro día: formoterol, salmeterol, tiotropio y sus parientes. Van a acompañarnos una tejedora de Pasto y su telar.' },
  objetivo: 'El objetivo de esta clase es que distingas los broncodilatadores de acción larga, que sepas por qué en el asma uno de ellos nunca va solo, y que entiendas cuándo se juntan los dos en la EPOC.',
  gancho: {
    titulo: 'El inhalador que «no sirvió»',
    texto: 'Rosaura teje ruanas en Pasto. Tiene sesenta y siete años, nunca fumó y cocinó con leña desde los nueve. Ayer le entregaron su primer inhalador de tiotropio. Hoy vuelve con la caja en la mano, molesta. «Esto no sirve», dice, y respira entre palabra y palabra. «Anoche me ahogué y me lo eché cuatro veces seguidas. Nada. Me tocó sentarme en la cama hasta que clareó». Trae el salbutamol casi vacío en el bolsillo del delantal. «Este sí me levanta. ¿Para qué me cambiaron?». Nadie se lo cambió. Nadie le explicó, tampoco, que le habían dado un hilo distinto.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de la salud, con un pastillero semanal en la mano, conversa con un grupo de personas mayores.',
      pie: 'Un medicamento que se usa todos los días necesita una explicación el primer día. Después cuesta el doble.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/gammagrafia-deposito-en-epoc.webp', ancho: 1400, alto: 712,
      alt: 'Dos imágenes del tórax de una persona con EPOC moderada. A la izquierda, el aire que entra; a la derecha, el medicamento inhalado, repartido en los pulmones y con un punto brillante en la garganta.',
      pie: 'Una persona con EPOC moderada. A la izquierda se ve por dónde entra el aire. A la derecha, dónde quedó un inhalador que junta broncodilatadores largos y corticoide. El medicamento va detrás del aire: donde el pulmón ventila mal, llega menos [10].',
      credito: { fuente: 'Usmani O, Roche N, Wahab E, et al. Respir Res. 2021;22:261, figura 4', url: 'https://doi.org/10.1186/s12931-021-01813-w', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel a.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tomografia-epoc-tabaco-y-humo.webp', ancho: 616, alto: 266,
      alt: 'Dos cortes de tomografía de tórax. En el de una persona que fumó hay huecos negros repartidos. En el de una persona que nunca fumó, el pulmón se ve más parejo, con paredes de bronquio gruesas.',
      pie: 'Dos pulmones con EPOC. El primero es de una persona que fumó: los huecos oscuros son enfisema. El segundo es de alguien que nunca fumó: hay menos huecos y las paredes de los bronquios se ven gruesas. Es un estudio de India; en Colombia, el humo de leña deja un patrón parecido [13,14].',
      credito: { fuente: 'Salvi SS, Brashier BB, Londhe J, et al. Respir Res. 2020;21:50, figura 2', url: 'https://doi.org/10.1186/s12931-020-1310-9', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel C.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué pasaría si alguien usa para el ahogo un medicamento pensado para una vez al día?',
      respuesta: 'Lo más probable es lo que le pasó a Rosaura: se aplica varias dosis, no siente alivio, pierde minutos valiosos y suma efectos indeseables.',
    },
  ],
  objetivos: [
    'Comparar los broncodilatadores de acción larga por su inicio, su duración y su mecanismo.',
    'Explicar la diferencia entre un inhalador de mantenimiento y uno de rescate, con palabras del paciente.',
    'Justificar por qué en el asma un LABA nunca se usa sin corticoide inhalado.',
    'Interpretar qué ofrecen un LABA y un LAMA juntos en la EPOC, y qué sigue en discusión.',
    'Vigilar los efectos indeseables y las combinaciones que no convienen.',
  ],
  conceptos: [
    { icono: 'Clock', termino: 'Mantenimiento', definicion: 'Medicamento que se usa todos los días, con síntomas o sin ellos. Los de acción larga duran entre doce y veinticuatro horas [1].' },
    { icono: 'Zap', termino: 'Inicio de acción', definicion: 'El tiempo que tarda en sentirse. El formoterol empieza en menos de cinco minutos; el salmeterol tardó cerca de dos horas en alcanzar un efecto claro en la EPOC [1].' },
    { icono: 'Lock', termino: 'LABA sin corticoide', definicion: 'Lo que GINA pide no hacer nunca en el asma. Aplica también a un LAMA solo, o a los dos juntos sin corticoide [2].' },
    { icono: 'Layers', termino: 'Doble broncodilatación', definicion: 'Un LABA más un LAMA. Para la revisión de GOLD 2026, es el comienzo habitual en la EPOC con muchos síntomas o con crisis [3].' },
  ],
  mapa: {
    centro: 'Broncodilatadores largos',
    ramas: [
      { titulo: 'LABA', icono: 'Zap', nodos: ['Formoterol: rápido y largo', 'Salmeterol: lento y largo', 'Indacaterol y vilanterol: una vez al día'] },
      { titulo: 'LAMA', icono: 'Wind', nodos: ['Tiotropio y parientes', 'Menos crisis en EPOC', 'Boca seca, orina'] },
      { titulo: 'En asma', icono: 'Lock', nodos: ['Nunca sin corticoide', 'LAMA como tercer paso'] },
      { titulo: 'En EPOC', icono: 'Layers', nodos: ['Los dos juntos', 'No frenan la caída del pulmón', 'Alivian y evitan crisis'] },
      { titulo: 'El paciente', icono: 'Users', nodos: ['Todos los días', 'No es para el ahogo', 'Siempre un rescate aparte'] },
    ],
  },
  secciones: [
    {
      titulo: 'El hilo que sostiene y el hilo que remienda',
      parrafos: [
        'En un telar, unos hilos se tensan primero y aguantan todo el tejido. Otros se usan para remendar un roto. Si usas el de remendar para sostener, la ruana se deshace. Si usas el de sostener para tapar un hueco, llegas tarde. Con los inhaladores pasa igual.',
        '**Un broncodilatador de acción larga no se siente como el salbutamol, porque no está hecho para eso.** Está hecho para que el bronquio no se cierre tanto entre la mañana y la noche. La persona no nota un alivio repentino. Nota, después de unos días, que subió la escalera sin parar en el descanso.',
        'Rosaura usó el tiotropio como remiendo. Su efecto es lento, así que las cuatro aplicaciones no la rescataron, y una sola le tocaba en todo el día [1]. Lo único que ganó fue la boca seca y una mala noche. El error no fue de ella. Alguien le entregó dos inhaladores sin decirle cuál era cuál.',
      ],
    },
    {
      titulo: 'La primera familia: formoterol, salmeterol y compañía',
      parrafos: [
        'Los LABA hacen lo mismo que el salbutamol, activar el receptor beta-2, pero se quedan pegados mucho más tiempo. El formoterol y el salmeterol duran unas doce horas, por eso suelen ir dos veces al día. El indacaterol y el vilanterol duran un día completo.',
        'Entre hermanos hay diferencias de carácter. El formoterol arranca en menos de cinco minutos, casi como el salbutamol. El salmeterol es de los que se levantan despacio [1]. Por eso el formoterol combinado con corticoide puede servir de rescate en el asma, y el salmeterol no.',
        '¿Qué molestan? Lo mismo que el salbutamol, con menos ruido: temblor, palpitaciones, dolor de cabeza [1]. Pregunta siempre por gotas para el glaucoma y por pastillas para el corazón. Un betabloqueador, aunque sea en gotas, puede disparar una crisis de asma [2] y quitarle fuerza a estos medicamentos.',
      ],
    },
    {
      titulo: 'La historia que cambió las reglas del asma',
      parrafos: [
        'A principios de este siglo se hizo un ensayo enorme. A más de veintiséis mil personas con asma se les agregó salmeterol o un inhalador sin medicamento. No era obligatorio usar corticoide. El estudio se detuvo antes de tiempo. Hubo trece muertes por asma con salmeterol y tres con el inhalador vacío [4].',
        'Son pocas muertes en tanta gente, pero la razón asusta. Abrir el bronquio sin tratar la inflamación es quitarle el sonido a una alarma. La persona se siente bien, deja el corticoide, y la inflamación crece en silencio. No todo quedó claro: los autores no pudieron separar el efecto del medicamento de otras causas.',
        '¿Y si va con corticoide? Se probó en treinta y seis mil personas. Agregar un LABA al corticoide no aumentó de forma clara los eventos graves, y además hubo menos crisis [5]. Ahí está la regla completa. **El problema no era el LABA; era el LABA solo.**',
        'Por eso GINA lo escribe sin matices en su resumen de 2026: en el asma no se usa un LABA ni un LAMA sin corticoide [2]. En la práctica, lo más seguro es que los dos vengan en el mismo inhalador. Así nadie puede abandonar uno y quedarse con el otro.',
      ],
    },
    {
      titulo: 'La segunda familia: tiotropio y sus parientes',
      parrafos: [
        'Los LAMA van por el otro camino. Bloquean la acetilcolina durante un día entero, o doce horas en algunos casos. El tiotropio es el más estudiado, y con él aprendimos qué se puede esperar y qué no.',
        'En un ensayo de cuatro años con casi seis mil personas con EPOC, el tiotropio mejoró el flujo de aire, la calidad de vida y las crisis. Lo que no logró fue frenar la caída del pulmón con los años [6]. Es una noticia agridulce que conviene decir bien. Sirve para vivir mejor. No devuelve lo que el humo se llevó.',
        '¿LABA o LAMA, si solo se puede uno? En siete mil personas con EPOC y crisis previas, el tiotropio aplazó la siguiente crisis más que el salmeterol: ciento ochenta y siete días contra ciento cuarenta y cinco [7]. Hubo también una duda sobre su versión en niebla fina, y un ensayo con diecisiete mil personas la despejó: las muertes fueron similares con los dos aparatos [8].',
        'En el asma, el tiotropio tiene un puesto más modesto. Puede agregarse cuando la persona ya usa corticoide y LABA y sigue con crisis. En ese grupo redujo el riesgo de crisis graves en una quinta parte [9]. Llega de tercero, nunca de primero.',
      ],
    },
    {
      titulo: 'Urdimbre y trama: los dos juntos en la EPOC',
      parrafos: [
        'En el telar, un solo juego de hilos no hace tela. Hace falta el que va a lo largo y el que cruza. En la EPOC, la revisión de GOLD 2026 propone algo parecido: empezar con un LABA y un LAMA juntos si hay muchos síntomas, o si hubo al menos una crisis en el último año [3]. Cada uno abre por un camino distinto, y sumados abren más.',
        'En un ensayo con más de tres mil personas, la pareja de broncodilatadores se comparó con un LABA más corticoide. Hubo menos crisis y menos neumonías con la pareja sin corticoide [11]. Por eso la misma revisión desaconseja empezar con LABA y corticoide si la persona no tiene asma [3].',
        'Ahora, la discusión que sigue abierta. Una revisión Cochrane de 2026 reunió ochenta y nueve ensayos. Encontró crisis parecidas con las dos parejas y más neumonía con el corticoide. Pero en las personas con mayor riesgo hubo algo más de muertes con los dos broncodilatadores: unas cinco adicionales por cada mil en un año [12]. La certeza es moderada. No cambia lo que haces mañana, pero explica por qué dos especialistas serios pueden responder distinto.',
        'También importa de dónde viene la EPOC. La del humo de leña, que en Colombia conocemos bien, daña más los bronquios y deja menos enfisema que la del tabaco [13]. La mayoría de los ensayos reunió a personas que fumaban o habían fumado. **No sabemos con la misma seguridad cuánto gana Rosaura.** Se trata igual, y se le pregunta más seguido cómo va.',
      ],
    },
    {
      titulo: 'La ruana de Rosaura',
      parrafos: [
        'Le pides que se siente. Pones los dos inhaladores sobre el mostrador, separados. «Doña Rosaura, ¿usted con qué hilo monta el telar?». «Con el fuerte». «¿Y con ese remienda?». «No, para remendar está el delgadito». Señalas el tiotropio. «Este es el fuerte. Una vez al día, siempre a la misma hora, esté bien o esté mal. Y este otro, el salbutamol, es el de remendar».',
        'Ella se queda mirando las cajas. «Entonces anoche quise remendar con la urdimbre». Exacto. Le muestras cómo cargar el aparato, y ella te lo muestra a ti. Luego cuentas: seis salbutamol en el año, ninguna hospitalización, y no llega a la plaza sin parar dos veces.',
        'Ese dato va para el médico. Con tantos síntomas, la revisión de GOLD sugiere dos broncodilatadores largos, no uno [3]. Tú no los agregas. Escribes lo que viste y preguntas si conviene. También anotas que sigue cocinando con leña los domingos, porque ningún inhalador le gana al humo.',
        'Tres semanas después entra con una ruana gris al hombro. Ya usa un solo aparato con los dos medicamentos. «Subí hasta la iglesia», dice. «Paré una vez, pero fue para saludar». Y del bolsillo saca el salbutamol. Todavía le queda más de la mitad.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'Cuándo empieza y cuánto acompaña cada uno',
      alt: 'Línea de tiempo: salbutamol empieza en cinco minutos y dura de cuatro a seis horas; formoterol empieza en menos de cinco minutos y dura doce horas; salmeterol tarda cerca de dos horas y dura doce; indacaterol empieza rápido y dura veinticuatro.',
      hitos: [
        { cuando: '5 minutos', titulo: 'Salbutamol', texto: 'Dura de cuatro a seis horas. Es rescate.', tono: 'normal' },
        { cuando: 'Menos de 5 minutos', titulo: 'Formoterol', texto: 'Dura doce horas o más. Rápido y largo a la vez.', tono: 'bien' },
        { cuando: 'Cerca de 2 horas', titulo: 'Salmeterol', texto: 'Dura doce horas o más. No sirve para el ahogo.', tono: 'alerta' },
        { cuando: 'Rápido, y dura 24 horas', titulo: 'Indacaterol', texto: 'Una vez al día, en la EPOC.', tono: 'bien' },
        { cuando: 'Lento, y dura 24 horas', titulo: 'Tiotropio', texto: 'Una vez al día. Tampoco sirve para el ahogo.', tono: 'alerta' },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Crisis de asma: corticoide solo o corticoide con LABA',
      alt: 'Gráfico de barras: tuvieron al menos una crisis 11,7 % de quienes usaron corticoide solo y 9,8 % de quienes usaron corticoide con LABA.',
      eje: 'Personas con al menos una crisis de asma, en porcentaje',
      barras: [
        { etiqueta: 'Corticoide solo', valor: 11.7, rotulo: '11,7 %', tono: 'normal' },
        { etiqueta: 'Corticoide con LABA', valor: 9.8, rotulo: '9,8 %', tono: 'bien' },
      ],
      nota: '36.010 personas en cuatro ensayos. Los eventos graves fueron 0,60 % con corticoide solo y 0,66 % con la combinación: una diferencia que puede ser azar.',
      fuente: 'Busse WW, et al. N Engl J Med. 2018;378(26):2497-505.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'LABA y LAMA, lado a lado',
      alt: 'Tabla que compara LABA y LAMA: mecanismo, ejemplos, lugar en asma, lugar en EPOC, efectos indeseables y combinaciones que se deben evitar.',
      columnas: ['Qué mirar', 'LABA', 'LAMA'],
      filas: [
        ['Cómo abre', 'Activa el receptor beta-2', 'Bloquea la acetilcolina'],
        ['Ejemplos', 'Formoterol, salmeterol, indacaterol, vilanterol', 'Tiotropio, umeclidinio, glicopirronio, aclidinio'],
        ['En el asma', 'Solo junto a un corticoide inhalado', 'Se agrega si ya hay corticoide y LABA'],
        ['En la EPOC', 'Mejor acompañado de un LAMA', 'Buen primero; mejor con un LABA'],
        ['Efectos', 'Temblor, palpitaciones, dolor de cabeza', 'Boca seca, orina lenta, ojo'],
        ['Evitar', 'Dos LABA a la vez; betabloqueadores sin revisar', 'Dos antimuscarínicos a la vez'],
      ],
      fuente: 'Elaboración propia con datos de Reddel 2026, Cazzola 2026, Tashkin 2010 y Stephenson 2011.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'En el asma, un LABA nunca va solo',
      texto: 'Si ves salmeterol, formoterol o indacaterol en una persona con asma y no encuentras un corticoide inhalado, detente. Llama a quien formula antes de que se lo lleve. Mejor un solo aparato con los dos.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: '¿Cómo le explicas a una persona mayor para qué es su inhalador de una vez al día?',
      opciones: [
        { texto: '«Es más fuerte que el salbutamol: úselo cuando el ahogo sea grande».', correcta: false, retro: 'Así fue como Rosaura pasó la noche sentada. No es más fuerte: es más largo.' },
        { texto: '«Úselo todos los días, aunque se sienta bien. Para el ahogo está el otro».', correcta: true, retro: 'Dos frases y queda claro. Pídele que te las repita con sus palabras.' },
        { texto: '«Úselo hasta que se mejore y después lo guarda para otra ocasión».', correcta: false, retro: 'La EPOC no se acaba en una semana. Es un tratamiento diario.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué un LABA solo puede ser peligroso en el asma?',
      opciones: [
        { texto: 'Porque alivia los síntomas mientras la inflamación sigue creciendo sin aviso.', correcta: true, retro: 'Esa es la explicación más aceptada. La persona se siente bien y deja el corticoide.' },
        { texto: 'Porque dura tantas horas que termina dañando el músculo del bronquio.', correcta: false, retro: 'No es la duración. Con corticoide, el mismo LABA no aumentó de forma clara los eventos graves.' },
        { texto: 'Porque es menos potente que el salbutamol y no alcanza a abrir.', correcta: false, retro: 'Abre bien, y ahí está la trampa: calla el síntoma sin tratar la causa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un señor con EPOC, sin asma, tuvo una crisis el mes pasado y no usa nada diario. ¿Qué propone la revisión de GOLD 2026 para empezar?',
      opciones: [
        { texto: 'Un LABA con corticoide inhalado, porque ya tuvo una crisis.', correcta: false, retro: 'La revisión lo desaconseja como inicio si no hay asma, sobre todo por la neumonía.' },
        { texto: 'Salbutamol a horas fijas y revisar en tres meses.', correcta: false, retro: 'Una crisis en el año ya lo pone en alto riesgo. El rescate solo no alcanza.' },
        { texto: 'Un LABA y un LAMA juntos, y revisar eosinófilos.', correcta: true, retro: 'Así es. Si los eosinófilos son altos, el médico puede considerar también el corticoide desde el comienzo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Aplica la doble broncodilatación', texto: 'Resuelve el caso clínico de EPOC y decide si el paciente tiene uno o dos hilos en su telar.', boton: 'Ir al caso de EPOC', ruta: '/casos-clinicos/epoc' },
    { titulo: 'Sube un escalón', texto: 'El examen avanzado de asma y EPOC trae preguntas donde el LABA aparece sin su corticoide. A ver si las encuentras.', boton: 'Hacer el examen avanzado', ruta: '/examenes/examen-avanzado-de-asma-y-epoc' },
  ],
  ejemploResuelto: {
    titulo: 'Leer una tasa de crisis sin perderse',
    enunciado: 'En un ensayo con personas con EPOC, las crisis moderadas o graves fueron 0,98 por persona y año con dos broncodilatadores largos, y 1,19 con LABA más corticoide. La neumonía fue 3,2 % y 4,8 %. Un colega dice: «Es casi lo mismo, da igual».',
    pasos: [
      { titulo: 'Llévalo a cien personas', accion: '0,98 por 100 son 98 crisis al año. 1,19 por 100 son 119.', porque: 'Nadie tiene 0,98 crisis. En cien personas el número cobra sentido.' },
      { titulo: 'Resta', accion: '119 menos 98 son 21 crisis menos por cada 100 personas en un año.', porque: 'La diferencia absoluta dice cuánto cambia la vida del servicio.' },
      { titulo: 'Haz lo mismo con el daño', accion: '4,8 menos 3,2 son 1,6 neumonías menos por cada 100.', porque: 'Un beneficio solo se entiende al lado de su costo.' },
      { titulo: 'Pregunta a quién se parece tu paciente', accion: 'Todos tenían EPOC y al menos una crisis previa. No se puede trasladar a alguien con asma.', porque: 'En el asma, quitar el corticoide sería un error grave.' },
    ],
    conclusion: 'No da igual. En ese grupo, dos broncodilatadores largos evitaron más crisis y dejaron menos neumonías. Y aun así hay una revisión posterior con dudas sobre la mortalidad: se decide persona por persona.',
  },
  practica: {
    titulo: 'Roque y el inhalador del viaje',
    objetivo: [3, 5],
    enunciado: 'Roque es soldador en Barrancabermeja, tiene cuarenta y un años y asma. Usaba salmeterol con fluticasona. En un viaje se le perdió y le vendieron un inhalador que solo dice «salmeterol». Lleva dos meses con él. «Me siento de maravilla», dice. «Y me salió más barato». Tiene la presión alta y desde hace poco toma propranolol por un temblor.',
    preguntas: [
      '¿Qué cambió entre un inhalador y el otro?',
      '¿Por qué preocupa si se siente bien?',
      '¿Qué hay con el propranolol?',
      '¿Qué haces hoy?',
    ],
    pistas: [
      'Lee los nombres completos, uno por uno.',
      'Recuerda las trece muertes contra tres.',
      'El propranolol bloquea los receptores beta, también los del bronquio.',
    ],
    solucion: [
      'Perdió el corticoide. Quedó con un LABA solo, que GINA no recomienda en el asma.',
      'Porque el broncodilatador tapa los síntomas mientras la inflamación avanza. Sentirse bien no prueba que esté protegido.',
      'Es un betabloqueador no selectivo: puede cerrar el bronquio y restarle efecto al salmeterol y al salbutamol. Y el temblor tal vez venía del mismo broncodilatador.',
      'Llamas hoy a quien formula, con tres datos: LABA sin corticoide desde hace dos meses, propranolol nuevo y temblor. Pides que se restituya la combinación y que se revise el betabloqueador. No le dices que suspenda el propranolol de golpe por su cuenta. Le aseguras un rescate y le explicas las señales de urgencia.',
    ],
  },
  caso: {
    titulo: 'Dos diagnósticos en una fórmula',
    objetivo: [3, 4],
    contexto: 'Venancio, de sesenta y tres años, tuvo asma desde niño y fumó treinta años. Tiene las dos enfermedades. Usaba budesonida con formoterol. Hoy trae una fórmula nueva: indacaterol con glicopirronio, «porque las guías de EPOC ya no quieren corticoide». El anterior queda suspendido.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La entregas: es la pareja que recomienda la guía de EPOC.', correcta: false, retro: 'Esa recomendación es para EPOC sin asma. Con asma, quedar sin corticoide lo expone a una crisis grave.' },
      { texto: 'Llamas para contar el antecedente de asma antes de entregarla.', correcta: true, retro: 'Correcto. Si hay asma, GINA pide que el corticoide siga. El médico puede agregar el LAMA sin quitarlo.' },
      { texto: 'Le entregas la nueva y le dices que siga también con la anterior.', correcta: false, retro: 'Tendría dos LABA a la vez, y habrías cambiado el tratamiento por tu cuenta.' },
    ],
  },
  errores: [
    { error: 'Usar el tiotropio o el salmeterol para el ahogo.', correccion: 'Empiezan tarde. Repetir la dosis no rescata y suma efectos. Siempre debe haber un rescate aparte.' },
    { error: 'Prometer que el tiotropio frena la EPOC.', correccion: 'Mejora el aire, la vida diaria y las crisis. La caída del pulmón siguió igual en cuatro años de estudio [6].' },
    { error: 'Sumar ipratropio diario a quien ya usa un LAMA.', correccion: 'Son la misma familia. Juntos se asociaron con más retención urinaria que uno solo [15].' },
    { error: 'Aplicar la guía de EPOC a quien también tiene asma.', correccion: 'Si hay asma, el corticoide inhalado se queda, aunque también haya EPOC [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué se parecen y en qué se diferencian formoterol y salmeterol?', respuesta: 'Los dos son LABA y duran unas doce horas. El formoterol empieza en menos de cinco minutos; el salmeterol tarda mucho más y no sirve para aliviar un ahogo.' },
    { objetivo: 2, pregunta: 'Explica en una frase qué es un inhalador de mantenimiento.', respuesta: 'Es el que se usa todos los días a la misma hora, con síntomas o sin ellos, y que no reemplaza al de rescate.' },
    { objetivo: 3, pregunta: '¿Qué mostró el ensayo grande de salmeterol y qué pasó cuando se usó con corticoide?', respuesta: 'Hubo trece muertes por asma con salmeterol y tres con el inhalador sin medicamento. Con corticoide, los eventos graves no subieron de forma clara y las crisis bajaron.' },
    { objetivo: 4, pregunta: '¿Qué sigue en discusión sobre la pareja LABA y LAMA?', respuesta: 'Evita crisis tanto como LABA con corticoide y causa menos neumonía, pero una revisión de 2026 halló algo más de muertes en personas de alto riesgo, con certeza moderada.' },
    { objetivo: 5, pregunta: '¿Qué dos preguntas haces antes de entregar un LAMA?', respuesta: 'Si le cuesta orinar o tiene glaucoma, y si ya usa otro antimuscarínico, como el ipratropio.' },
  ],
  resumen: [
    'Los de acción larga sostienen; los de acción corta remiendan. Hacen falta los dos, cada uno en su oficio.',
    'En el asma, ni LABA ni LAMA sin corticoide inhalado.',
    'En la EPOC, juntar LABA y LAMA es el comienzo habitual cuando hay muchos síntomas o una crisis.',
    'El tiotropio mejora la vida y evita crisis. No frena la pérdida del pulmón.',
    'Si la persona tiene asma y EPOC, manda la regla del asma: el corticoide se queda.',
  ],
  referencias: [TASHKIN, GINA, GOLD, SMART, BUSSE, UPLIFT, POET, TIOSPIR, KERSTJENS, USMANI21, FLAME, OBA, HUMO, SALVI, STEPHENSON],
  keywords: ['LABA', 'LAMA', 'formoterol', 'salmeterol', 'tiotropio', 'doble broncodilatación', 'EPOC por humo de leña'],
};
