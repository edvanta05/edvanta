/**
 * Fuentes abiertas el 22-dic-2026, todas en PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Galicia-Garcia 2020 (secciones 2 a 5),
 * Harreiter y Roden 2026 (guía austriaca, en alemán, entera), Holt 2021 (consenso ADA-EASD
 * de diabetes tipo 1 en adultos, sección de diagnóstico), DeFronzo 2009 (historia natural y
 * octeto), Kaser 2026 (guía austriaca de otros tipos, en alemán), Morgan 2018 (insulitis),
 * Sivasubramanian 2024 (caso de tipo 3c) y Davies 2027 (consenso ADA-EASD de 2026).
 *
 * NO se pudieron abrir y por eso no se citan: los Standards of Care de la ADA 2026 y 2027,
 * sección 2. La guía austriaca toma su clasificación de la edición anterior de la ADA.
 *
 * Donde las fuentes no dicen lo mismo:
 * - La cifra de 80 % de función beta perdida es de un grupo (DeFronzo), medida con su índice.
 * - MODY: cerca de 2 % en la guía austriaca; 4 % entre diagnosticados antes de los 30 en Holt.
 * - Tipo 3c: 5 a 10 % «en países occidentales», según la guía austriaca. No hay dato de Colombia.
 *
 * Cálculos: ninguno propio. Los casos son inventados, menos el de la tomografía.
 */
export default {
  titulo: 'Fisiopatología y clasificación de la diabetes: tipo 1, tipo 2 y otros tipos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. ¿Sabías que «diabetes» no es una sola enfermedad? Es el nombre de lo que se ve al final: azúcar alta en la sangre. Los caminos para llegar ahí son varios, y el tratamiento que salva a una persona puede poner en peligro a otra. Hoy recorremos esos caminos. No te pediré nombres raros de memoria. Te pediré que aprendas a sospechar.' },
  objetivo: 'El objetivo de esta clase es que entiendas qué se daña en cada tipo de diabetes y reconozcas cuándo un diagnóstico de tipo 2 merece una segunda mirada.',
  gancho: {
    titulo: 'Tres personas, la misma fórmula',
    texto: 'Lunes, sala de espera. Camila tiene 29 años, es delgada y bajó ocho kilos en un mes sin proponérselo. Álvaro tiene 63, trabaja sentado y su papá también tuvo diabetes. Néstor tiene 47, bebió mucho durante años y le ha dado pancreatitis tres veces. Los tres tienen la glucosa por encima de 280. Los tres salen con el mismo diagnóstico, diabetes tipo 2, y con la misma fórmula: metformina. A uno le va a servir. A otro se le va a quedar corta. Y a uno lo puede llevar a urgencias en pocos días. ¿Quién es quién?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Equipo de profesionales de la salud revisa información en una tableta.',
      pie: 'El mismo resultado de glucosa puede venir de enfermedades distintas. La historia de cada persona es la que las separa.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/islote-sano-con-tres-hormonas.webp', ancho: 794, alto: 595,
      alt: 'Islote de páncreas humano sobre fondo oscuro. La mayoría de las células brillan en azul claro, y entre ellas hay grupos rojos y verdes.',
      pie: 'Un islote del páncreas de una persona sana. Cada color es una hormona: azul claro, la insulina; rojo, el glucagón; verde, la somatostatina. El azul oscuro son los núcleos de las células. Mira cuánto azul claro hay. Eso es lo que se pierde en la diabetes, por un camino o por otro.',
      credito: { fuente: 'Morgan NG, Richardson SJ. Diabetologia. 2018;61(12):2499–506, figura 3', url: 'https://doi.org/10.1007/s00125-018-4731-y', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/islote-inflamado-en-diabetes-tipo-1.webp', ancho: 794, alto: 598,
      alt: 'Islote de páncreas humano teñido de azul, con una hilera de células marrones agrupadas en su borde superior.',
      pie: 'El islote es la isla clara del centro. Los puntos marrones de su borde son glóbulos blancos que llegaron a atacarlo. Es el páncreas de un niño recién diagnosticado con diabetes tipo 1. Hay muy pocas muestras así en el mundo, y todavía no se sabe con certeza cómo destruyen la célula beta.',
      credito: { fuente: 'Morgan NG, Richardson SJ. Diabetologia. 2018;61(12):2499–506, figura 4', url: 'https://doi.org/10.1007/s00125-018-4731-y', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/pancreas-calcificado-en-tomografia.webp', ancho: 750, alto: 652,
      alt: 'Tomografía del abdomen. Una flecha amarilla señala el páncreas, lleno de manchas blancas brillantes.',
      pie: 'Una tomografía del abdomen. La flecha amarilla señala el páncreas, lleno de piedritas de calcio que se ven blancas. Es de un hombre de 46 años que llevaba ocho años tratado como tipo 2, con metformina. Llegó a urgencias con cetoacidosis. Tenía otra enfermedad: diabetes por daño del páncreas.',
      credito: { fuente: 'Sivasubramanian D, Prasaanth S, Mani A. Cureus. 2024;16(12):e74960, figura 1', url: 'https://doi.org/10.7759/cureus.74960', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de seguir, apuesta: ¿a cuál de los tres le puede salir muy mal la metformina sola?',
      respuesta: 'A Camila. Joven, delgada y perdiendo peso sin querer: parece que casi no le queda insulina. La metformina no la reemplaza. Al avanzar la clase verás por qué esa combinación de pistas es una alarma.',
    },
    {
      pregunta: 'Si una persona con diabetes usa insulina, ¿eso quiere decir que es tipo 1?',
      respuesta: 'No. Usar insulina describe un tratamiento, no un tipo. Muchas personas con diabetes tipo 2 la necesitan con los años, y también la usan otros tipos.',
    },
  ],
  objetivos: [
    'Explicar qué hace la insulina en el hígado, el músculo y la grasa, y qué pasa cuando falta o no funciona.',
    'Diferenciar la diabetes tipo 1 de la tipo 2 por su origen, su inicio y lo que necesitan.',
    'Relacionar cada órgano alterado en la diabetes tipo 2 con los medicamentos que actúan sobre él.',
    'Reconocer las pistas de otros tipos, incluidos los causados por medicamentos y por daño del páncreas.',
    'Decidir cuándo un diagnóstico dudoso se consulta y cuándo es una urgencia.',
  ],
  conceptos: [
    { icono: 'Droplet', termino: 'Célula beta', definicion: 'Célula del páncreas que fabrica la insulina y la libera cuando sube la glucosa [1].' },
    { icono: 'Lock', termino: 'Resistencia a la insulina', definicion: 'La insulina está, pero los tejidos le responden poco. El hígado sigue soltando glucosa y el músculo recoge menos [1].' },
    { icono: 'Fingerprint', termino: 'Autoanticuerpos', definicion: 'Señales en la sangre de que las defensas están atacando la célula beta. El más pedido es el anti-GAD. Apoyan el diagnóstico de tipo 1 [2,3].' },
    { icono: 'Gauge', termino: 'Péptido C', definicion: 'Pedacito que se libera junto con la insulina propia. Si es muy bajo, el páncreas casi no produce. Sirve sobre todo en quien ya se aplica insulina [3].' },
    { icono: 'Flame', termino: 'Cetoacidosis', definicion: 'Emergencia por falta grave de insulina: el cuerpo quema grasa, se acumulan ácidos y la persona se deshidrata. Es típica del tipo 1, pero también puede ocurrir en el tipo 2 [3].' },
  ],
  mapa: {
    centro: 'Azúcar alta en la sangre',
    ramas: [
      { titulo: 'Tipo 1', icono: 'ShieldCheck', nodos: ['Las defensas atacan', 'Falta insulina', 'Insulina siempre'] },
      { titulo: 'Tipo 2', icono: 'Lock', nodos: ['La insulina rinde menos', 'La célula beta se agota', 'Varios órganos a la vez'] },
      { titulo: 'Páncreas dañado', icono: 'AlertTriangle', nodos: ['Pancreatitis', 'Cirugía o tumor', 'Falta también glucagón'] },
      { titulo: 'Medicamentos', icono: 'Pill', nodos: ['Glucocorticoides', 'Algunos anticancerosos', 'Antipsicóticos'] },
      { titulo: 'Una sola mutación', icono: 'GitBranch', nodos: ['MODY', 'Familia y juventud', 'Sin anticuerpos'] },
      { titulo: 'Embarazo', icono: 'Users', nodos: ['Diabetes gestacional', 'Otros cortes'] },
    ],
  },
  secciones: [
    {
      titulo: 'El trabajo de la insulina, contado en un almuerzo',
      parrafos: [
        'Imagina un plato de arroz con pollo. Media hora después hay más glucosa en la sangre. En el páncreas, unas células llamadas **beta** la detectan y sueltan insulina [1].',
        'La insulina reparte tres órdenes. Al músculo le dice: abre la puerta y guarda. Al hígado: deja de fabricar glucosa, que ya llegó comida. Y a la grasa: guarda, no sueltes ácidos grasos. Si las tres órdenes se cumplen, la glucosa vuelve a su sitio en un par de horas.',
        'Entonces la diabetes solo puede venir de dos fallas. O **no hay quien dé la orden**, porque falta insulina. O la orden se da y **nadie obedece**, que es la resistencia. En la vida real, muchas personas tienen una mezcla de las dos.',
        'Con esa idea ya puedes leer a los tres de la sala de espera. La pregunta para cada uno es la misma: ¿le falta insulina, o no le responde el cuerpo?',
      ],
    },
    {
      titulo: 'Tipo 1: las defensas se equivocan de enemigo',
      parrafos: [
        'En la diabetes tipo 1, el sistema de defensa ataca a las células beta. No es por comer dulce ni por el peso. Es una enfermedad autoinmune, como algunas de la tiroides. Son entre 5 y 10 de cada 100 personas con diabetes [2].',
        'Lo interesante es que no empieza el día de los síntomas. Tiene **tres estadios**. En el primero ya hay autoanticuerpos, y la glucosa está normal. En el segundo, la glucosa empieza a moverse. En el tercero llegan la sed, la orina abundante y la pérdida de peso [2]. Para entonces queda poca reserva.',
        'Y aquí viene un error muy común: creer que es cosa de niños. Puede aparecer a cualquier edad. Entre quienes la desarrollan después de los 30, **más de 4 de cada 10** reciben al principio tratamiento de tipo 2 [3]. No porque el médico sea descuidado, sino porque en un adulto puede avanzar despacio y parecerse mucho.',
        'Piensa en Camila. Tiene menos de 35 años, es delgada, bajó de peso sin querer y su glucosa está muy alta. Ninguno de esos datos confirma nada por separado. Pero juntos son las pistas que más ayudan a sospechar el tipo 1 [3]. Si es así, la metformina no la va a proteger. Necesita **insulina, y pronto**.',
      ],
    },
    {
      titulo: 'Tipo 2: ocho músicos desafinados',
      parrafos: [
        'Pasemos a Álvaro. Su páncreas sí produce insulina. Al principio, incluso de más. El problema es que el músculo y el hígado le hacen poco caso. La célula beta trabaja horas extra para compensar, y un día no puede más. Ahí sube la glucosa. Más de 9 de cada 10 personas con diabetes tienen este tipo [1].',
        '¿Cuánto daño hay cuando se descubre? Un investigador, Ralph DeFronzo, midió la función de la célula beta en personas que **todavía no tenían diabetes**, solo una glucosa alterada. Las más alteradas ya habían perdido cerca del 80 % [4]. Es la medición de un solo grupo, así que no la tomes como un número exacto. Pero explica por qué esperar sale caro.',
        'El mismo autor amplió la lista de culpables. Antes se hablaba de tres: músculo, hígado y célula beta. Él sumó cinco. La grasa suelta ácidos grasos sin parar. El intestino pierde parte de su señal hormonal. Las células alfa liberan demasiado glucagón. El riñón recupera azúcar que debería dejar ir. Y el cerebro regula mal el apetito [4]. Ocho en total. Lo llamó **el octeto siniestro**.',
        'No te aprendas el nombre por el nombre. Quédate con lo que implica. Si hay ocho fallas, es lógico que un solo medicamento no las corrija todas. Y también es lógico que existan familias tan distintas: cada una toca a unos músicos y deja a otros igual. Por eso se combinan.',
      ],
    },
    {
      titulo: 'Cuando la causa está en otra parte',
      parrafos: [
        'Néstor no encaja del todo. Tuvo pancreatitis tres veces. Cada episodio deja cicatriz, y la cicatriz no fabrica insulina. Tampoco fabrica **glucagón**, la hormona que nos rescata cuando el azúcar baja. Eso se conoce como diabetes tipo 3c, o por daño del páncreas [5].',
        'Fíjate en el enredo. Le falta insulina, así que la glucosa sube. Y le falta glucagón, así que, si un medicamento la baja de más, no tiene cómo defenderse. Por eso la guía austriaca no aconseja sulfonilureas ni inhibidores de SGLT2 en ellos, y suele preferir la insulina [5]. La metformina puede ayudar si además hay resistencia, pero a menudo no la toleran bien.',
        'Otras veces el origen es **un medicamento**, y aquí nadie está mejor ubicado que tú. Los glucocorticoides son los más conocidos. También algunos inmunosupresores, como el tacrolimus, y antipsicóticos como la olanzapina. Con la inmunoterapia para el cáncer, como el pembrolizumab, pasa algo poco frecuente y muy serio: puede destruir la célula beta en semanas. Muchas veces se estrena con una cetoacidosis [5].',
        'Está además la herencia de **una sola mutación**, que llaman MODY. Es rara. Sospéchala en una persona joven, de peso normal, con diabetes en varias generaciones y sin autoanticuerpos [5]. Vale la pena encontrarla: algunas formas responden muy bien a dosis bajas de sulfonilurea, y otras no necesitan medicamento.',
        'Y no olvidemos la **diabetes gestacional**, la que aparece en el embarazo. Tiene sus propios cortes para el diagnóstico [2], y la veremos en la clase que sigue.',
      ],
    },
    {
      titulo: 'Sospechar bien: tu parte del diagnóstico',
      parrafos: [
        'Nadie espera que clasifiques la diabetes desde el mostrador. Al momento del diagnóstico, a veces ni el especialista puede hacerlo de una vez [2]. Lo tuyo es notar lo que no cuadra y decirlo a tiempo.',
        '¿Qué no cuadra? Que alguien pierda peso sin intentarlo. Que tenga menos de 35 años y sea delgado. Que haya tenido pancreatitis. Que la glucosa se disparara después de empezar un medicamento. O que el tratamiento falle una y otra vez, aunque lo tome bien. En ese último caso, el consenso pide **volver a preguntarse qué tipo de diabetes es** [6].',
        'El examen que suele resolver la duda entre tipo 1 y tipo 2 en un adulto son los autoanticuerpos, empezando por el anti-GAD. Eso sí: entre 5 y 10 de cada 100 personas con tipo 1 los tienen negativos [3]. Un resultado negativo no siempre cierra la discusión.',
        '¿Y cómo se lo dices a la persona? Sin asustar y sin diagnosticar. Algo así: «Lo que me cuenta no es lo más común en la diabetes tipo 2. Quiero que su médico lo revise, y le voy a escribir por qué». Es verdad, es respetuoso y la persona sale con un papel en la mano.',
        'Hay un límite que no se negocia. Si además de la glucosa alta hay **vómito, respiración agitada, dolor de barriga o mucho sueño**, no es tema de carta al médico. Es urgencias. Ahí puede haber una cetoacidosis.',
        'Cerremos la sala de espera. Álvaro probablemente tiene tipo 2, y la metformina es un comienzo razonable mientras se mira qué más necesita. Néstor necesita que alguien junte su pancreatitis con su glucosa. Y Camila no debería irse a la casa sin que un médico la vea hoy. La fórmula era la misma. **Las enfermedades, tres**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Las tres órdenes de la insulina después de comer',
      alt: 'Después de comer, la insulina hace que el músculo guarde glucosa, que el hígado deje de fabricarla y que la grasa no suelte ácidos grasos.',
      origen: 'Insulina',
      nodos: [
        { dibujo: 'musculo', titulo: 'Músculo', efecto: 'Recoge y guarda', texto: 'Abre la entrada a la glucosa y la almacena [1].', tono: 'bien' },
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Deja de fabricar', texto: 'Guarda glucosa y frena la producción nueva [1].', tono: 'bien' },
        { dibujo: 'grasa', titulo: 'Grasa', efecto: 'No suelta', texto: 'Guarda energía y frena la salida de ácidos grasos [1].', tono: 'bien' },
      ],
      resultado: 'Si falta insulina o los tejidos no responden, las tres órdenes fallan y la glucosa se queda en la sangre.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'La diabetes tipo 1 empieza antes de los síntomas',
      alt: 'La diabetes tipo 1 pasa por tres estadios: primero anticuerpos con glucosa normal, luego glucosa alterada y por último síntomas.',
      hitos: [
        { cuando: 'Estadio 1', titulo: 'Anticuerpos, glucosa normal', texto: 'Dos o más autoanticuerpos. En ayunas, menos de 100 mg/dL. La persona no siente nada.', tono: 'normal' },
        { cuando: 'Estadio 2', titulo: 'La glucosa se mueve', texto: 'En ayunas, entre 100 y 125 mg/dL. Sigue sin síntomas.', tono: 'alerta' },
        { cuando: 'Estadio 3', titulo: 'Diabetes con síntomas', texto: 'En ayunas, 126 mg/dL o más. Sed, mucha orina, pérdida de peso. Necesita insulina.', tono: 'alto' },
      ],
      nota: 'En los tres estadios hay anticuerpos. El paso de uno a otro puede tardar meses o años, y no es igual en todas las personas [2].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Los ocho que fallan en la diabetes tipo 2 y quién actúa sobre cada uno',
      alt: 'Cada órgano alterado en la diabetes tipo 2 tiene medicamentos que actúan sobre él, y ninguna familia los cubre todos.',
      columnas: ['Quién falla', 'Qué hace mal', 'Familias que actúan ahí'],
      filas: [
        ['Célula beta', 'Libera cada vez menos insulina', 'Sulfonilureas, incretinas'],
        ['Hígado', 'Fabrica glucosa aunque sobre', 'Metformina'],
        ['Músculo', 'Recoge poca glucosa', 'Pioglitazona, ejercicio'],
        ['Grasa', 'Suelta ácidos grasos todo el día', 'Pioglitazona'],
        ['Intestino', 'Avisa mal al páncreas', 'Basados en GLP-1, inhibidores de la DPP-4'],
        ['Célula alfa', 'Libera demasiado glucagón', 'Basados en GLP-1, inhibidores de la DPP-4'],
        ['Riñón', 'Devuelve a la sangre glucosa que podría salir', 'Inhibidores de SGLT2'],
        ['Cerebro', 'No frena bien el apetito', 'Basados en GLP-1'],
      ],
      nota: 'Es un mapa para entender, no una guía para formular. La elección depende también del corazón, el riñón, el peso y los riesgos.',
      fuente: 'DeFronzo [4]. Los medicamentos se estudian en las unidades 2 y 3.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cuatro caminos hacia el azúcar alta',
      alt: 'El tipo 1 y el daño del páncreas pueden necesitar insulina desde el comienzo; el tipo 2 suele empezar lento y con sobrepeso.',
      columnas: ['Rasgo', 'Tipo 1', 'Tipo 2', 'Por daño del páncreas', 'MODY'],
      filas: [
        ['Qué pasa', 'Las defensas destruyen la célula beta', 'Resistencia y agotamiento de la célula beta', 'La inflamación o la cirugía destruyen el tejido', 'Una sola mutación heredada'],
        ['Pista', 'Joven, delgado, pierde peso', 'Sobrepeso, presión alta, familia con diabetes', 'Pancreatitis, alcohol, cirugía, materia grasosa', 'Varias generaciones, peso normal'],
        ['Cómo empieza', 'Días a semanas; en adultos, a veces lento', 'Lento, a menudo sin síntomas', 'Variable', 'Lento, antes de los 35'],
        ['Autoanticuerpos', '**Sí**, en la mayoría', 'No', 'No', 'No'],
        ['Tratamiento de base', 'Insulina', 'Hábitos y medicamentos; insulina si hace falta', 'Insulina en la mayoría', 'Según la mutación'],
      ],
      nota: 'Son retratos típicos. Las personas reales se mezclan: hay tipo 1 con sobrepeso y tipo 2 en gente joven.',
      fuente: 'guías austriacas de 2026 [2,5] y consenso de diabetes tipo 1 en adultos [3].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Adulto que adelgaza sin querer y orina mucho',
      texto: 'No lo despaches con una metformina y una cita en tres meses. Si es tipo 1, puede llegar a una cetoacidosis en días. Pide que lo valore un médico hoy.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Y si no fuera tipo 2?',
      alt: 'Los signos de cetoacidosis van a urgencias; la pérdida de peso, la pancreatitis o un medicamento nuevo se avisan al médico.',
      preguntas: [
        { pregunta: '¿Tiene vómito, respiración agitada, dolor de barriga, mucho sueño o cetonas positivas?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora. Puede ser una cetoacidosis.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mirar la edad, el peso y la velocidad.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Pierde peso sin querer, o tiene menos de 35 años y es delgado?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica el mismo día. Proponer autoanticuerpos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar por el páncreas y por los medicamentos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tuvo pancreatitis o cirugía del páncreas, o empezó hace poco un medicamento que sube la glucosa?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar al médico con la fecha y el nombre del medicamento.', tono: 'alerta' },
          { cuando: 'No', hacer: 'El tipo 2 es lo más probable. Volver a dudar si el tratamiento no funciona.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las referencias 2, 3, 5 y 6.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un profesor de 41 años, delgado, lleva seis meses con diagnóstico de tipo 2. Toma metformina y glimepirida sin falta, y su glucosa sigue subiendo. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que no está haciendo la dieta y hay que insistirle con firmeza.', correcta: false, retro: 'Es la explicación más fácil y la que más retrasa el diagnóstico. Dice que cumple y es delgado: hay que mirar más allá.' },
        { texto: 'Que podría ser una diabetes tipo 1 de avance lento, y lo consultas.', correcta: true, retro: 'Más de 4 de cada 10 adultos con tipo 1 empiezan tratados como tipo 2. Los autoanticuerpos ayudan a salir de la duda.' },
        { texto: 'Que a los 41 años ya no aparece la tipo 1, así que falta dosis.', correcta: false, retro: 'Puede aparecer a cualquier edad. Subir dosis sin mirar el tipo puede dejarlo sin la insulina que necesita.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué tiene sentido combinar metformina con un inhibidor de SGLT2?',
      opciones: [
        { texto: 'Porque los dos obligan al páncreas a liberar más insulina.', correcta: false, retro: 'Ninguno de los dos lo hace. Quienes empujan a la célula beta son las sulfonilureas y, a su manera, las incretinas.' },
        { texto: 'Porque el segundo evita los efectos del primero en el estómago.', correcta: false, retro: 'No los evita. El malestar de la metformina se maneja empezando con poco, dándola con comida o cambiando la presentación.' },
        { texto: 'Porque uno actúa en el hígado y el otro en el riñón.', correcta: true, retro: 'Tocan a dos de los ocho que fallan, por caminos distintos. Esa es la lógica de las combinaciones.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Néstor, el de las pancreatitis, consigue una fórmula de glibenclamida. ¿Cuál es la mayor preocupación?',
      opciones: [
        { texto: 'Que le baje el azúcar de más y su cuerpo no pueda corregirlo.', correcta: true, retro: 'Le falta glucagón, la hormona de rescate. Con una sulfonilurea, la hipoglucemia puede ser grave y prolongada.' },
        { texto: 'Que le inflame otra vez el páncreas, como hacen todas las sulfonilureas.', correcta: false, retro: 'Ese no es el problema principal de esta familia. El riesgo que cambia la conducta es la hipoglucemia sin defensa.' },
        { texto: 'Que se le acumule, porque la glibenclamida se elimina por el páncreas.', correcta: false, retro: 'No se elimina por el páncreas. Lo que preocupa es que falte el glucagón cuando la glucosa baje.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Practica con un caso de diabetes tipo 1', texto: 'Mira cómo se presenta, qué se pide y cómo se razona el tratamiento, paso a paso.', boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-1' },
    { titulo: 'Reconoce una cetoacidosis a tiempo', texto: 'Un caso para entrenar el ojo: qué signos la anuncian, qué la dispara y qué no puede esperar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/cetoacidosis-diabetica' },
  ],
  ejemploResuelto: {
    titulo: 'El azúcar de doña Mercedes solo sube por la tarde',
    enunciado: 'Doña Mercedes tiene 60 años y artritis. Hace tres semanas empezó prednisona de 20 mg cada mañana. Nunca tuvo diabetes. Trae un glucómetro prestado y unas notas: 98 y 103 en ayunas; 241 y 268 a las cinco de la tarde. En el puesto de salud vieron solo la de ayunas y le dijeron que estaba bien. ¿Quién tiene razón?',
    pasos: [
      { titulo: 'Compara las horas', accion: 'Separas las mediciones de la mañana y las de la tarde. Las de la mañana son casi normales. Las de la tarde, muy altas.', porque: 'Un promedio las habría escondido. En este caso el patrón dice más que cualquier número suelto.' },
      { titulo: 'Busca qué cambió', accion: 'Lo nuevo es la prednisona, tomada en la mañana.', porque: 'Los glucocorticoides suben la glucosa sobre todo horas después de la dosis. En ayunas puede verse normal [5].' },
      { titulo: 'Descarta la urgencia', accion: 'Preguntas por sed, orina, vómito, sueño y peso. Tiene algo de sed. Lo demás, no.', porque: 'Si estuviera deshidratada o vomitando, no se manda una nota: se remite.' },
      { titulo: 'Avisa con el patrón, no con un número', accion: 'Le escribes al médico las cuatro mediciones con su hora, la dosis de prednisona y la fecha de inicio. Propones confirmar con laboratorio.', porque: 'Un glucómetro prestado sirve para sospechar. El diagnóstico se hace en el laboratorio [2].' },
      { titulo: 'Protege el tratamiento de base', accion: 'Le explicas que no suspenda la prednisona por su cuenta.', porque: 'Cortarla de golpe después de semanas puede ser peligroso. La dosis la ajusta quien la formuló.' },
    ],
    conclusion: 'Los dos tenían una parte de razón: en ayunas estaba bien, y por la tarde no. El médico confirmó la hiperglucemia por glucocorticoide y planeó cómo bajar la dosis. La clave fue preguntar a qué hora se medía.',
  },
  practica: {
    titulo: 'Tres generaciones con azúcar alta', objetivo: [2, 4, 5],
    enunciado: 'Julián tiene 24 años, juega fútbol y pesa lo que debe pesar. En un examen de ingreso al trabajo le salió la glucosa en ayunas en 131 mg/dL, y se repitió: 129. No tiene síntomas ni ha bajado de peso. Su mamá tiene diabetes desde los 26. Su abuelo, desde los 30, «y nunca se puso insulina». Le dijeron que es tipo 2 por herencia y que baje de peso.',
    preguntas: [
      '¿Qué dato no encaja con una diabetes tipo 2 típica?',
      '¿Qué otro tipo sospechas y por qué?',
      '¿Es una urgencia? ¿Qué propones?',
    ],
    pistas: [
      'Mira su peso y el consejo que le dieron.',
      'Cuenta las generaciones y la edad a la que empezó cada una.',
      'Busca signos de falta grave de insulina: pérdida de peso, vómito, respiración agitada. Compáralo con Camila.',
    ],
    solucion: [
      '**Lo que no encaja.** Tiene 24 años, hace deporte y su peso es normal. Decirle que adelgace no solo no ayuda: muestra que se usó un libreto que no era para él.',
      '**La sospecha.** Tres generaciones seguidas con inicio antes de los 35, peso normal y ninguna urgencia. Eso apunta a una forma heredada por una sola mutación, la MODY [5]. Como es joven y delgado, antes hay que descartar el tipo 1.',
      '**La conducta.** No es urgencia: no tiene síntomas ni pérdida de peso. Propones autoanticuerpos. Si son negativos y conserva producción de insulina, el médico puede pedir la prueba genética [3].',
      'Vale la pena insistir, porque el resultado cambia el tratamiento. Algunas formas responden a dosis bajas de sulfonilurea y otras casi no necesitan medicamentos. Y su mamá podría estar recibiendo algo que no necesita.',
    ],
  },
  caso: {
    titulo: 'Sed en medio de la inmunoterapia', objetivo: [4, 5],
    contexto: 'Don Rogelio, de 68 años, recibe pembrolizumab por un cáncer de pulmón. Va por la tercera dosis. Nunca ha tenido diabetes. Su hija llama a la farmacia: desde hace cinco días toma agua sin parar y orina mucho. Hoy está vomitando y «respira raro». Pregunta qué le puede dar para el vómito.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que le dé suero y ondansetrón, y que cuente lo ocurrido en la próxima cita.', correcta: false, retro: 'Trata el vómito y pierde la causa. Sed, mucha orina, vómito y respiración extraña pueden ser una cetoacidosis: esperar puede costarle la vida.' },
      { texto: 'Que lo lleve a urgencias ya y diga que recibe pembrolizumab.', correcta: true, retro: 'La inmunoterapia puede destruir la célula beta en semanas y estrenarse con cetoacidosis [5]. Nombrar el medicamento ayuda a que lo piensen al llegar.' },
      { texto: 'Que pida una hemoglobina glicosilada mañana, a ver si tiene diabetes.', correcta: false, retro: 'Como empezó hace días, la glicosilada puede salir casi normal y dar una falsa calma [5]. Y no hay tiempo para esperar un resultado.' },
      { texto: 'Que es un efecto esperado del tratamiento del cáncer y pasará en unos días.', correcta: false, retro: 'Es un efecto conocido, sí, pero grave. Si falta insulina, no se resuelve solo.' },
    ],
  },
  errores: [
    { error: 'Pensar que la diabetes tipo 1 es solo de niños.', correccion: 'Puede empezar a cualquier edad. En adultos avanza a veces despacio y se confunde con tipo 2 [3].' },
    { error: 'Clasificar por el tratamiento: «usa insulina, entonces es tipo 1».', correccion: 'El tipo lo define la causa, no el medicamento [2].' },
    { error: 'Culpar a la persona cuando el tratamiento no funciona.', correccion: 'Antes de insistir con la dieta, pregunta si el diagnóstico es correcto. Pueden faltar anticuerpos, o sobrar un medicamento.' },
    { error: 'Medir solo en ayunas a quien toma un glucocorticoide en la mañana.', correccion: 'En ayunas puede salir normal. Sirve más medir después de comer, por la tarde [5].' },
    { error: 'Suspender la estatina porque «da diabetes».', correccion: 'Sube muy poco la glicosilada, y su protección del corazón pesa más [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres órdenes de la insulina después de comer?', respuesta: 'Al músculo, que recoja glucosa. Al hígado, que deje de fabricarla. A la grasa, que no suelte ácidos grasos.' },
    { objetivo: 1, pregunta: '¿En qué se diferencia que falte insulina de que haya resistencia?', respuesta: 'Si falta, no hay quien dé la orden. Si hay resistencia, la orden se da y los tejidos no responden.' },
    { objetivo: 2, pregunta: 'Adulto joven, delgado, que pierde peso y tiene la glucosa muy alta. ¿Qué tipo sospechas?', respuesta: 'Tipo 1. Ninguna pista lo confirma sola, pero juntas obligan a una valoración médica pronta.' },
    { objetivo: 3, pregunta: '¿Qué órgano del octeto es el blanco de los inhibidores de SGLT2?', respuesta: 'El riñón, que devuelve a la sangre una glucosa que podría salir por la orina.' },
    { objetivo: 3, pregunta: '¿Por qué un solo medicamento casi nunca alcanza en la diabetes tipo 2?', respuesta: 'Porque fallan varios órganos a la vez y cada familia actúa solo sobre algunos.' },
    { objetivo: 4, pregunta: '¿Qué hormona, además de la insulina, falta en la diabetes por daño del páncreas?', respuesta: 'El glucagón. Por eso las hipoglucemias son más peligrosas.' },
    { objetivo: 5, pregunta: '¿Qué signos convierten una glucosa alta en una urgencia?', respuesta: 'Vómito, respiración agitada, dolor de barriga, mucho sueño o cetonas positivas.' },
  ],
  resumen: [
    'La glucosa sube porque **falta insulina** o porque **el cuerpo no le responde**. Muchas veces, por las dos cosas.',
    'La **tipo 1** es autoinmune y necesita insulina. En adultos se confunde con frecuencia con la tipo 2.',
    'En la **tipo 2** fallan ocho puntos a la vez. Por eso se combinan familias que actúan en lugares distintos.',
    'Pancreatitis, glucocorticoides, inmunoterapia y una historia de varias generaciones **apuntan a otros tipos**.',
    'Pérdida de peso sin querer: valoración ese día. Vómito, respiración agitada o mucho sueño: **urgencias**.',
  ],
  referencias: [
    { cita: 'Galicia-Garcia U, Benito-Vicente A, Jebari S, Larrea-Sebal A, Siddiqi H, Uribe KB, et al. Pathophysiology of type 2 diabetes mellitus. Int J Mol Sci. 2020;21(17):6275.', url: 'https://doi.org/10.3390/ijms21176275' },
    { cita: 'Harreiter J, Roden M. Diabetes mellitus—Definition, Klassifikation, Diagnose, Screening und Prävention (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):76-86.', url: 'https://doi.org/10.1007/s00508-025-02627-2' },
    { cita: 'Holt RIG, DeVries JH, Hess-Fischl A, Hirsch IB, Kirkman MS, Klupa T, et al. The management of type 1 diabetes in adults. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2021;64(12):2609-52.', url: 'https://doi.org/10.1007/s00125-021-05568-3' },
    { cita: 'DeFronzo RA. From the triumvirate to the ominous octet: a new paradigm for the treatment of type 2 diabetes mellitus. Diabetes. 2009;58(4):773-95.', url: 'https://doi.org/10.2337/db09-9028' },
    { cita: 'Kaser S, Hofer SE, Kazemi-Shirazi L, Stulnig T, Winhofer-Stöckl Y, Resl M, et al. Genetische, endokrine, medikamentöse und pankreoprive Diabetesformen und exokrine Pankreasinsuffizienz (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):272-88.', url: 'https://doi.org/10.1007/s00508-025-02653-0' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
  ],
  keywords: [
    'fisiopatología de la diabetes', 'diabetes tipo 1 en adultos', 'octeto ominoso', 'diabetes tipo 3c', 'MODY',
    'diabetes por corticoides', 'pembrolizumab y diabetes', 'clasificación de la diabetes',
  ],
};
