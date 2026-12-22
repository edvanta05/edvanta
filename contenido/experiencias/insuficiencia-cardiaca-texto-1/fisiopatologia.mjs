/**
 * El caso de Wilfrido es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed Central:
 *   leídas en sus partes clave: Crowley 2026 (sección 3, fisiopatología),
 *     Craciun 2026 (secciones de fisiopatología, congestión y betabloqueadores),
 *     Fortea 2020 (síntomas, imagen y microscopía del hígado congestivo) y
 *     Ghionzoli 2022 (sistema simpático, péptidos y betabloqueadores).
 * Solo resumen: McMurray 2013, el diseño de PARADIGM-HF (péptidos y neprilisina).
 * De Baumeier 2021 y Ramah 2025 se usan las figuras y los datos de sus pies.
 *
 * La guía ESC de 2026 no está abierta: lo que se dice de ella sale de Craciun.
 * La comparación con un préstamo «gota a gota» y la de la vasija son propias:
 * sirven para recordar, no describen el mecanismo molecular.
 */
import { CROWLEY, CRACIUN, PARADIGM_D, FORTEA, GHIONZOLI } from './fuentes.mjs';

export default {
  titulo: 'Fisiopatología de la insuficiencia cardíaca: activación neurohormonal, remodelado y congestión',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy vas a entender algo que suena al revés: por qué a un corazón cansado se le formula una pastilla que lo frena. Nos va a ayudar un alfarero que sabe de barro, de paredes delgadas y de deudas. No hay que memorizar rutas. Basta con seguir una historia de préstamos que se cobran caros.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar, con palabras de todos los días, por qué el cuerpo empeora un corazón débil cuando intenta ayudarlo, y qué hace cada medicamento en esa pelea.',
  gancho: {
    titulo: 'Una pastilla que frena',
    texto: 'Wilfrido hace materas en Ráquira desde los catorce años. Tiene sesenta y uno, y hace dos tuvo un infarto. Hoy viene por el carvedilol que le formularon hace diez días y que apenas llegó. Camina con los zapatos desamarrados, porque ya no le cierran. Lee la hoja que le imprimió su hija y te la voltea: «Aquí dice que esto baja los latidos. Mi corazón quedó débil. Si uno tiene un burro cansado, ¿para qué le pone freno?». Es una buena pregunta. Y hay algo en sus zapatos que conviene mirar antes de entregarle la caja.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional de bata blanca muestra una lámina con dibujos a cuatro personas sentadas alrededor de una mesa.',
      pie: 'Explicar cómo se enferma el corazón no es un lujo. Quien entiende para qué sirve una tableta tiene un motivo para no dejarla.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/fibrosis-del-musculo-cardiaco-al-microscopio.webp', ancho: 503, alto: 294,
      alt: 'Seis muestras de músculo cardíaco al microscopio. En la fila superior, el músculo se ve rojo y el tejido de cicatriz, azul; en la inferior, unas células teñidas de marrón.',
      pie: 'Músculo del corazón de tres personas con miocardiopatía dilatada, visto al microscopio. En la fila superior, lo rojo es músculo y lo azul es tejido fibroso. La muestra del centro es la que más azul tiene. La fila inferior señala en marrón las células que fabrican esa fibra. Son muestras escogidas para comparar: no dicen cuánta fibra tiene cualquier paciente.',
      credito: { fuente: 'Baumeier C, Escher F, Aleshcheva G, et al. Basic Res Cardiol. 2021;116(1):1, figura 2', url: 'https://doi.org/10.1007/s00395-020-00840-w', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y C.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tabiques-del-pulmon-engrosados-por-liquido.webp', ancho: 750, alto: 565,
      alt: 'Tomografía de los pulmones vista de frente. Flechas azules señalan líneas blancas finas que cruzan el pulmón.',
      pie: 'Tomografía de un hombre de cincuenta y tres años con hinchazón y ahogo. Las flechas señalan los tabiques del pulmón, que normalmente casi no se ven. Aquí están gruesos porque tienen líquido. Es la congestión vista por dentro. La imagen dice que hay agua donde no debe, pero no dice por qué.',
      credito: { fuente: 'Ramah U, Herminie V, Cox C, et al. Cureus. 2025;17(10):e95007, figura 1', url: 'https://doi.org/10.7759/cureus.95007', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/higado-congestivo-en-nuez-moscada.webp', ancho: 750, alto: 482,
      alt: 'Corte de un hígado con zonas oscuras y claras alternadas, junto a dos vistas al microscopio con sangre acumulada en el centro de los lobulillos.',
      pie: 'Un hígado que pasó mucho tiempo con sangre represada, estudiado después de la muerte. Las manchas oscuras son zonas llenas de sangre; las claras, tejido con menos daño. Se le dice hígado «en nuez moscada», porque se parece a esa semilla cortada. A la derecha, las mismas zonas al microscopio. En vida, esta congestión puede no dar ningún síntoma.',
      credito: { fuente: 'Fortea JI, Puente Á, Cuadrado A, et al. Int J Mol Sci. 2020;21(24):9420, figura 5', url: 'https://doi.org/10.3390/ijms21249420', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si a una casa le llega poca agua por el tubo, ¿qué harías para que salga con más presión? ¿Y qué le pasa al tubo si lo dejas así por años?',
      respuesta: 'Uno aprieta la salida o mete más agua. Sirve un rato. Con los años, el tubo sufre. El cuerpo hace las dos cosas cuando el corazón bombea poco, y también paga las consecuencias.',
    },
    {
      pregunta: '¿Por qué una persona con el corazón débil se hincha de los pies, que están tan lejos del corazón?',
      respuesta: 'Porque la sangre que no avanza se represa hacia atrás, y porque el riñón guarda sal y agua creyendo que faltan. Lo verás con calma en la cuarta parte.',
    },
  ],
  objetivos: [
    'Explicar por qué el cuerpo activa hormonas cuando el corazón bombea poco y por qué esa ayuda termina haciendo daño.',
    'Describir el remodelado: qué le pasa a la pared, a la forma y al ritmo del corazón.',
    'Relacionar la congestión con el pulmón, el hígado, el riñón y los pies, y decir por qué el peso no siempre avisa.',
    'Conectar cada familia de medicamentos con el mecanismo que frena.',
  ],
  conceptos: [
    { icono: 'Network', termino: 'Activación neurohormonal', definicion: 'La respuesta de nervios y hormonas que sostiene la presión cuando el corazón bombea poco. Si se mantiene, empeora la enfermedad [1].' },
    { icono: 'Zap', termino: 'Sistema simpático', definicion: 'La red de nervios que acelera el corazón y aprieta los vasos con adrenalina y sustancias parecidas [1].' },
    { icono: 'Filter', termino: 'Sistema renina angiotensina aldosterona', definicion: 'Una cadena que empieza en el riñón. La angiotensina II aprieta los vasos y la aldosterona hace guardar sodio y agua [1].' },
    { icono: 'Hammer', termino: 'Remodelado', definicion: 'El cambio de forma, tamaño y tejido del corazón: células que crecen o mueren, fibra que se acumula y una cavidad que se agranda [2].' },
    { icono: 'Waves', termino: 'Congestión', definicion: 'Sodio y presión mal repartidos, que empujan líquido hacia el pulmón, el hígado o las piernas. No es solo «mucha agua» [2].' },
    { icono: 'Droplet', termino: 'Péptidos natriuréticos', definicion: 'Hormonas que suelta el corazón cuando lo estiran. Abren los vasos y hacen eliminar sodio, pero en esta enfermedad les cuesta hacerse oír [1].' },
  ],
  mapa: {
    centro: 'Un corazón que bombea poco',
    ramas: [
      { titulo: 'Pide ayuda', icono: 'Zap', nodos: ['Sistema simpático', 'Renina, angiotensina, aldosterona', 'Vasopresina y endotelina'] },
      { titulo: 'Paga intereses', icono: 'AlertTriangle', nodos: ['Vasos apretados', 'Sodio guardado', 'Arritmias'] },
      { titulo: 'Cambia de forma', icono: 'Hammer', nodos: ['Pared gruesa y luego dilatada', 'Fibra entre las células'] },
      { titulo: 'Se represa', icono: 'Waves', nodos: ['Pulmón: ahogo', 'Hígado e intestino: llenura', 'Piernas: hinchazón'] },
      { titulo: 'Se puede frenar', icono: 'ShieldCheck', nodos: ['Betabloqueador', 'IECA, ARA-II o ARNI', 'Antagonista de la aldosterona'] },
    ],
  },
  secciones: [
    {
      titulo: 'El primer préstamo',
      parrafos: [
        'Le pides a Wilfrido que se siente y le haces otra pregunta. «Cuando se le dañó el horno, ¿de dónde sacó la plata?». Se ríe. «Del gota a gota. Me salvó el mes y casi me quita el taller». Perfecto. Vamos a usar eso.',
        'Después del infarto, una parte de su corazón dejó de apretar. Sale menos sangre en cada latido. En las arterias grandes hay unos sensores que miden cuánta llega, y lo que sienten es que falta sangre [1]. No saben que el problema es la bomba. Reaccionan como si hubiera una hemorragia.',
        'Entonces piden prestado. El primer prestamista es el sistema simpático, el de la adrenalina. Acelera el corazón, lo hace apretar más fuerte y cierra los vasos [1]. Y funciona. La presión se sostiene, el cerebro recibe lo suyo y la persona sigue de pie. Wilfrido volvió al torno a los dos meses, convencido de que ya había pasado todo.',
        'Pero **ese préstamo se cobra todos los días**. Un corazón que late más rápido gasta más oxígeno. Unos vasos apretados obligan a empujar contra más resistencia. Y con el tiempo el propio músculo se vuelve sordo: tiene menos receptores para la adrenalina, y responde menos aunque le griten más [1].',
      ],
    },
    {
      titulo: 'La cuenta llega al riñón',
      parrafos: [
        'El segundo prestamista vive en el riñón. Como recibe poca sangre, y además los nervios lo están empujando, suelta una sustancia que se llama renina. La renina pone en marcha una cadena que termina en dos cobradores: la angiotensina, que aprieta los vasos, y la aldosterona, que ordena guardar sodio y agua [1].',
        'Otra vez, la intención es buena. Si falta sangre, guardar líquido la repone. El error es que a Wilfrido no le falta sangre. Le falta fuerza. Más líquido, en una bomba que no da abasto, es más carga.',
        'El corazón intenta defenderse. Cuando lo estiran, suelta los péptidos natriuréticos, que hacen justo lo contrario: abren los vasos, eliminan sodio y frenan el crecimiento anormal [3]. Es el pariente sensato que dice «no pida más». El problema es que en esta enfermedad casi no se le oye. El cuerpo se vuelve resistente a ellos [1], y una enzima, la neprilisina, los destruye [3].',
        'Esto tiene nombre: la hipótesis neurohormonal. La planteó un médico en 1992, y dice algo que cambió el tratamiento. Los números de la presión y del bombeo explican los síntomas. Lo que hace avanzar la enfermedad son **las hormonas que se quedan prendidas** [1].',
      ],
    },
    {
      titulo: 'Lo que un alfarero ya sabe del corazón',
      parrafos: [
        '«Cuando usted abre mucho una matera en el torno, ¿qué le pasa a la pared?», le preguntas. «Se adelgaza, y se cae», contesta sin pensarlo. Al corazón le pasa algo muy parecido.',
        'Al comienzo, la pared se pone gruesa. Es una defensa: así cada pedacito de músculo soporta menos tensión. Pero si la sobrecarga sigue, la cavidad termina por agrandarse y aprieta peor [1]. A ese cambio de forma se le llama remodelado.',
        'No es solo tamaño. Donde mueren células, el cuerpo rellena con fibra, como quien tapa una grieta con cemento. Esa fibra no aprieta. Además estorba el paso de la corriente eléctrica, y de ahí salen arritmias [1]. Las mismas hormonas de los préstamos empujan este daño [2].',
        'Hay una buena noticia. A diferencia del barro cocido, el corazón puede volver en parte a su forma con el tratamiento, y quien lo logra tiene mejor pronóstico. Pero **la reparación puede quedar incompleta por dentro, aunque la imagen se vea normal** [2]. Guarda esa frase, porque la vas a necesitar cuando alguien pregunte si ya puede dejar las tabletas.',
      ],
    },
    {
      titulo: 'Por qué no le cierran los zapatos',
      parrafos: [
        'Sigamos la sangre hacia atrás. El lado izquierdo del corazón recibe la que viene de los pulmones. Si no la saca, se represa allá, y el líquido se filtra al pulmón. Por eso Wilfrido duerme con tres almohadas: sentado, respira mejor.',
        'Los dos lados del corazón trabajan en fila, uno detrás del otro. Así que la presión del izquierdo termina llegando al derecho, y de ahí a todas las venas del cuerpo [1]. Se hinchan los tobillos. El hígado se llena de sangre, y aparecen llenura, náuseas o un dolor sordo al lado derecho del abdomen, a veces sin nada de hinchazón en las piernas [4].',
        'El riñón también se congestiona. Trabaja peor, y el diurético rinde menos [2]. Es el tercer cobrador, y llega cuando los otros dos ya están en la puerta.',
        'Aquí hay una sorpresa. Muchas personas creen que, si el peso no sube, no hay congestión. No siempre es así. Las venas del abdomen guardan bastante sangre, y pueden enviarla de golpe hacia el tórax. **El pulmón se llena sin que la báscula se entere** [2]. Por eso se preguntan las dos cosas: cuánto pesas y cómo dormiste.',
      ],
    },
    {
      titulo: 'Cuando aprieta bien, pero no se afloja',
      parrafos: [
        'Hasta aquí hablamos de un corazón que aprieta poco. Existe otra forma, y es engañosa. El corazón expulsa una buena parte de la sangre, pero está rígido y le cuesta aflojarse para recibir la siguiente [2].',
        'Piensa en una bota de cuero viejo frente a una nueva. Las dos vacían igual si las aprietas. La vieja, tiesa, casi no se deja llenar. En reposo la persona se siente bien. Al subir una escalera, el corazón necesita llenarse rápido, no puede, y la presión se devuelve al pulmón.',
        'La obesidad, la fibrilación auricular y unos vasos rígidos empeoran las cosas [2]. No es una versión leve de la enfermedad: es otra manera de llegar al mismo ahogo. En la clase 4 le pondremos nombre y número, y la unidad 4 trata cómo se maneja.',
      ],
    },
    {
      titulo: 'Por qué se frena a un burro cansado',
      parrafos: [
        'Ya puedes responderle. El carvedilol no le quita fuerza al corazón de Wilfrido. Le quita de encima al prestamista que lo tiene corriendo sin descanso. Con menos adrenalina, el músculo gasta menos oxígeno y deja de recibir ese maltrato diario. Al principio también a los médicos les daba miedo, por la misma razón que a él. Los estudios mostraron que servía, y hoy es parte central del tratamiento [5].',
        'Los otros medicamentos frenan a los otros cobradores. El enalapril y el losartán, a la angiotensina. La espironolactona, a la aldosterona. El sacubitrilo con valsartán hace dos cosas: frena la angiotensina y protege a los péptidos, el pariente sensato [5]. La unidad 2 los presenta uno por uno.',
        'La furosemida es distinta. Saca el agua que ya entró, y eso alivia. Pero no toca a ninguno de los que prestan [2].',
        'Falta mirar los zapatos. Hace diez días, en la consulta, le cerraban. Hoy no, y anoche necesitó tres almohadas. **Un betabloqueador se empieza cuando la persona está estable y sin congestión importante** [2]. Así que no se lo entregas con un «tómelo desde hoy». Llamas a su médico, le cuentas lo que cambió, y él lo cita para esa misma tarde.',
        'Le ajustaron la furosemida, y el carvedilol esperó. Diecisiete días después, Wilfrido vuelve con los zapatos amarrados y permiso para empezar. «Ya entendí», dice. «No es que me frenen el burro. Es que me quitan al cobrador de encima».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Los préstamos del cuerpo y quién los cobra',
      alt: 'Esquema: con poco bombeo se activan el sistema simpático, la angiotensina y la aldosterona, que sostienen la presión y luego hacen daño; los péptidos natriuréticos intentan frenarlos.',
      origen: 'El corazón bombea poco y los sensores creen que falta sangre',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Sistema simpático', efecto: 'Acelera y aprieta', texto: 'Sostiene la presión hoy. Mañana gasta oxígeno y favorece arritmias.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Renina y angiotensina', efecto: 'Cierran los vasos', texto: 'El corazón tiene que empujar contra más resistencia.', tono: 'alto' },
        { dibujo: 'vaso', titulo: 'Aldosterona', efecto: 'Guarda sodio y agua', texto: 'Llena una bomba que ya no da abasto.', tono: 'alto' },
        { dibujo: 'corazon', titulo: 'Péptidos natriuréticos', efecto: 'Abren vasos y sacan sodio', texto: 'Van en sentido contrario, pero su efecto se queda corto.', tono: 'bien' },
      ],
      resultado: 'La presión se sostiene, pero el corazón se deforma y el líquido se represa.',
      fuente: 'Elaborado con las referencias 1 y 2.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3, titulo: 'Del infarto a los zapatos desamarrados',
      alt: 'Línea de tiempo de cinco momentos: infarto, compensación, remodelado silencioso, congestión y tratamiento que frena.',
      hitos: [
        { cuando: 'El día del infarto', titulo: 'Se pierde músculo', texto: 'Una parte de la pared deja de apretar.', tono: 'alto' },
        { cuando: 'Horas y días', titulo: 'El cuerpo compensa', texto: 'Adrenalina y renina sostienen la presión. La persona se siente bien.', tono: 'normal' },
        { cuando: 'Meses', titulo: 'Remodelado', texto: 'La cavidad se agranda y aparece fibra. Puede no haber síntomas.', tono: 'alerta' },
        { cuando: 'Cuando ya no alcanza', titulo: 'Congestión', texto: 'Ahogo al acostarse, hinchazón, llenura.', tono: 'alto' },
        { cuando: 'Con tratamiento', titulo: 'Se frenan las hormonas', texto: 'El corazón puede recuperar parte de su forma.', tono: 'bien' },
      ],
      nota: 'Los tiempos son aproximados y cambian mucho de una persona a otra.',
      fuente: 'Elaborado con las referencias 1 y 2.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Dónde se represa y qué cuenta la persona',
      alt: 'Tabla de congestión por órgano: pulmón con ahogo, hígado con llenura, riñón con menos respuesta al diurético y piernas con hinchazón.',
      columnas: ['Dónde', 'Qué pasa', 'Cómo lo cuenta la persona'],
      filas: [
        ['Pulmón', 'El líquido se filtra a los tabiques y los alvéolos', '«Me ahogo acostado», «duermo casi sentada»'],
        ['Hígado', 'Se llena de sangre y se estira su cápsula [4]', '«Como dos cucharadas y quedo llena», «me duele al lado derecho»'],
        ['Riñón', 'Le sube la presión en las venas y filtra peor [2]', '«Me tomo la pastilla y ya no orino igual»'],
        ['Piernas', 'Se acumula sodio y agua en el tejido', '«Se me marca la media», «no me cierran los zapatos»'],
      ],
      nota: 'Ninguna de estas frases es exclusiva del corazón. Sirven para sospechar y preguntar más.',
      fuente: 'Elaborado con las referencias 1, 2 y 4.',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Qué frena cada medicamento',
      alt: 'Tabla que une cada familia con su blanco: betabloqueador y adrenalina, IECA o ARA-II y angiotensina, espironolactona y aldosterona, ARNI y dos blancos; la furosemida solo saca líquido.',
      columnas: ['Medicamento', 'A quién frena', 'Qué se gana'],
      filas: [
        ['Betabloqueador', 'Al sistema simpático', 'Menos gasto de oxígeno y menos daño por adrenalina [5]'],
        ['IECA o ARA-II', 'A la angiotensina II', 'Vasos menos apretados y menos aldosterona [5]'],
        ['Antagonista de la aldosterona', 'A la aldosterona', 'Menos sodio guardado y menos fibra'],
        ['Sacubitrilo con valsartán', 'A la angiotensina II y a la neprilisina', 'Frena una hormona dañina y protege a los péptidos [3,5]'],
        ['Furosemida', 'A ninguna de estas hormonas', 'Alivia la congestión [2]'],
      ],
      nota: 'Los inhibidores de SGLT2 también son terapia fundamental. Su mecanismo no cabe en esta historia y se explica en la unidad 2.',
      fuente: 'Elaborado con las referencias 2, 3 y 5.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'El peso ayuda, pero no lo ve todo',
      texto: 'Un aumento rápido de peso es una señal de alarma. Que el peso siga igual no descarta la congestión, porque la sangre puede pasar del abdomen al tórax sin que cambie la báscula [2]. Pregunta siempre cuántas almohadas usa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Por qué el riñón de Wilfrido guarda sodio y agua, si a él le sobra líquido?',
      opciones: [
        { texto: 'Porque el infarto también le dañó el riñón y ya no sabe eliminar el sodio', correcta: false, retro: 'El riñón puede enfermarse más adelante, pero aquí obedece una orden. Las hormonas le dicen que guarde.' },
        { texto: 'Porque recibe poca sangre y responde como si le faltara volumen', correcta: true, retro: 'Eso es. El riñón no distingue entre poca sangre y una bomba débil. Activa la renina, y la aldosterona hace guardar sodio y agua.' },
        { texto: 'Porque los péptidos natriuréticos le ordenan que guarde sodio', correcta: false, retro: 'Es lo contrario. Los péptidos hacen eliminar sodio, pero en esta enfermedad su efecto se queda corto.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer con insuficiencia cardíaca pesa lo mismo que hace una semana, pero desde ayer duerme sentada. ¿Qué piensas?',
      opciones: [
        { texto: 'Que el corazón está bien, porque sin aumento de peso no hay congestión', correcta: false, retro: 'El peso puede quedarse igual mientras la sangre se mueve del abdomen al tórax.' },
        { texto: 'Que es ansiedad, y conviene que tome una infusión y observe unos días', correcta: false, retro: 'No poder acostarse por ahogo es una señal nueva y seria. Darle otro nombre la demora.' },
        { texto: 'Que puede tener congestión en el pulmón y necesita valoración pronto', correcta: true, retro: 'Así es. El ahogo al acostarse pesa más que la báscula. Si además se ahoga en reposo, va a urgencias.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: 'Un señor quiere dejar la espironolactona y quedarse con la furosemida «porque las dos son para orinar». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que la espironolactona frena a la aldosterona, y la furosemida no', correcta: true, retro: 'Correcto. La furosemida saca el líquido que ya entró. La espironolactona frena una de las hormonas que hacen avanzar la enfermedad.' },
        { texto: 'Que tiene razón, y que puede escoger la que le caiga mejor', correcta: false, retro: 'No son intercambiables. Se perdería el freno a la aldosterona, y esa decisión además es de quien formula.' },
        { texto: 'Que la espironolactona es más potente para sacar líquido', correcta: false, retro: 'Para sacar líquido rinde más la furosemida. La espironolactona está ahí por otra razón.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 6, titulo: 'Mira de cerca el carvedilol',
      texto: 'Revisa con qué dosis se empieza, qué se vigila y por qué no se suspende de golpe.',
      boton: 'Ver carvedilol', ruta: '/vademecum/carvedilol',
    },
    {
      titulo: 'Pon a prueba los mecanismos',
      texto: 'Resuelve el examen de farmacología cardiovascular y, en cada pregunta, di primero qué hormona está en juego.',
      boton: 'Empezar el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular',
    },
  ],
  ejemploResuelto: {
    titulo: 'Seguir la cadena desde un antiinflamatorio',
    enunciado: 'Una mujer con insuficiencia cardíaca estable empieza a tomar un antiinflamatorio que hace que el riñón retenga sodio. A la semana tiene los tobillos hinchados y se cansa más. Vamos a explicar qué pasó, eslabón por eslabón.',
    pasos: [
      { titulo: 'Ubica el primer eslabón', accion: 'El medicamento actúa en el riñón: se elimina menos sodio.', porque: 'La congestión empieza por el sodio. El agua va detrás de él.' },
      { titulo: 'Pregunta qué le llega al corazón', accion: 'Más volumen para una bomba que ya trabajaba al límite.', porque: 'Un corazón sano aumenta su fuerza cuando se llena más. Uno débil casi no puede.' },
      { titulo: 'Sigue la presión hacia atrás', accion: 'Se represa en el pulmón y luego en las venas de todo el cuerpo.', porque: 'Los dos lados del corazón van en fila: la presión de uno llega al otro.' },
      { titulo: 'Une el mecanismo con lo que se ve', accion: 'Los tobillos hinchados son la presión en las venas. El cansancio, el bombeo que no alcanza.', porque: 'Si la explicación no llega hasta el síntoma, la persona no la puede usar.' },
      { titulo: 'Busca dónde se corta la cadena', accion: 'En el primer eslabón: avisar a quien formula para retirar el antiinflamatorio y valorarla.', porque: 'Subir el diurético sin quitar la causa es achicar una canoa que sigue rota.' },
    ],
    conclusion: 'Explicar un mecanismo sirve cuando muestra en qué punto se puede actuar. Aquí no faltaba un medicamento: sobraba uno.',
  },
  practica: {
    titulo: 'La cadena de don Evelio', objetivo: [1, 2, 4],
    enunciado: 'Don Evelio tiene 70 años y veinte de presión alta mal controlada. Nunca ha tenido un infarto. En el ecocardiograma, la pared de su corazón está gruesa. No tiene síntomas. Toma losartán cuando «siente alta la presión». Te pregunta para qué tomarlo todos los días si está bien.',
    preguntas: [
      '¿Por qué se le engrosó la pared?',
      '¿Qué puede pasar si la sobrecarga sigue?',
      '¿Cómo le explicas para qué sirve el losartán a diario?',
    ],
    pistas: [
      'Compara su corazón con el músculo de alguien que carga peso todos los días.',
      'Recuerda qué venía después de la pared gruesa en la historia de la matera.',
      'El losartán no frena un síntoma. Frena a uno de los cobradores.',
    ],
    solucion: [
      'Por la presión. El corazón empuja contra una resistencia alta, y engrosar la pared reparte la tensión. Es una defensa.',
      'La cavidad puede terminar agrandándose y apretar peor, y entre las células se acumula fibra. Mucho de eso ocurre sin síntomas.',
      'Le puedes decir: «El losartán frena una sustancia que le aprieta los vasos y le endurece el corazón todos los días, no solo cuando usted la siente». La presión alta casi nunca se siente.',
      'Además le tomas la presión, anotas el valor y, si está alta o sigue sin control, lo remites con ese dato.',
    ],
  },
  caso: {
    titulo: 'Un corazón rápido y una idea peligrosa', objetivo: [1, 4],
    contexto: 'Una mujer con fracción de eyección reducida tiene el pulso en 96 y se queja de cansancio. Su sobrino, que estudia deporte, le recomendó una bebida energizante «para darle fuerza al corazón». Te pregunta si la puede tomar con su carvedilol.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Que sí, porque el estimulante compensa la fuerza que le quita el carvedilol', correcta: false, retro: 'Ese es el error que esta clase quiere deshacer. El carvedilol no le quita fuerza: la protege de una estimulación que ya está de más.' },
      { texto: 'Que no la tome, y que su médico revise ese pulso y ese cansancio', correcta: true, retro: 'Correcto. Un estimulante empuja en la misma dirección que el sistema simpático. Y un pulso rápido con cansancio merece revisión: puede faltar ajuste, o puede haber congestión o una arritmia.' },
      { texto: 'Que la tome solo los días en que no se tome el carvedilol', correcta: false, retro: 'Serían dos problemas juntos: un estimulante y un tratamiento interrumpido.' },
    ],
  },
  errores: [
    { error: 'Decir que el betabloqueador «debilita» el corazón.', correccion: 'Lo protege de una estimulación que no se apaga. Se empieza con dosis bajas y sin congestión importante [2].' },
    { error: 'Pensar que la hinchazón es solo exceso de agua.', correccion: 'También es sodio guardado y presión mal repartida. Por eso puede haber piernas hinchadas y, a la vez, poca sangre útil en las arterias [2].' },
    { error: 'Creer que, si la persona se siente bien, el corazón no está cambiando.', correccion: 'El remodelado avanza en silencio. Los síntomas llegan cuando la compensación ya no alcanza.' },
    { error: 'Confiar solo en la báscula.', correccion: 'Se pregunta también por el sueño, las almohadas y el ahogo. El peso puede no cambiar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué «creen» los sensores de las arterias cuando el corazón bombea poco?', respuesta: 'Que falta sangre. Por eso activan el sistema simpático y la renina, como si hubiera una hemorragia.' },
    { objetivo: 1, pregunta: '¿Qué hacen los péptidos natriuréticos y por qué no alcanzan?', respuesta: 'Abren los vasos y hacen eliminar sodio. No alcanzan porque el cuerpo se vuelve resistente a ellos y la neprilisina los destruye.' },
    { objetivo: 2, pregunta: '¿Por qué la fibra en el corazón favorece las arritmias?', respuesta: 'Porque estorba el paso de la corriente eléctrica entre las células.' },
    { objetivo: 3, pregunta: '¿Por qué una falla del lado izquierdo termina hinchando los pies?', respuesta: 'Porque los dos lados están conectados en fila. La presión pasa al pulmón, luego al lado derecho y de ahí a las venas.' },
    { objetivo: 4, pregunta: '¿Qué dos cosas hace el sacubitrilo con valsartán?', respuesta: 'Frena la angiotensina II y evita que la neprilisina destruya los péptidos natriuréticos.' },
  ],
  resumen: [
    'Cuando el corazón bombea poco, el cuerpo responde con adrenalina, angiotensina y aldosterona. Ayudan hoy y dañan con el tiempo.',
    'El remodelado cambia la pared, la forma y el tejido del corazón, muchas veces sin síntomas.',
    'La congestión es sodio y presión mal repartidos. Puede llegar al pulmón sin que suba el peso.',
    'Los medicamentos de base frenan hormonas; la furosemida saca líquido. Hacen falta por razones distintas.',
    'El betabloqueador no le quita fuerza al corazón, pero se empieza cuando no hay congestión importante.',
  ],
  referencias: [CROWLEY, CRACIUN, PARADIGM_D, FORTEA, GHIONZOLI],
  keywords: ['fisiopatología de la insuficiencia cardíaca', 'activación neurohormonal', 'remodelado cardíaco', 'congestión', 'péptidos natriuréticos', 'sistema renina angiotensina aldosterona', 'betabloqueador en insuficiencia cardíaca', 'hígado congestivo'],
};
