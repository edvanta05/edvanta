/**
 * Fuentes abiertas en PubMed y PubMed Central el 22-dic-2026.
 *   Texto completo: Primer de Nature Reviews sobre H. pylori (2023), V consenso
 *     brasileño (2026), consenso de Medio Oriente (2025), que adopta los
 *     enunciados de Maastricht VI y dice cuáles cambia, y estudio de
 *     dispensación en Colombia (Valladales-Restrepo, 2022).
 *   Solo resumen: Maastricht VI, Hope Hp-GC, Muñoz (APMIS), Roldán (Medellín),
 *     Figueroa (Tumaco), Mannion (Túquerres y Tumaco), Bravo y Quijano
 *     (modelo de Correa), Muñoz-Rossi (metaanálisis) y Kavitt (úlcera).
 *   No se pudo abrir: la guía colombiana de 2015; no aparece en PubMed.
 *
 * El resumen de Hope Hp-GC da 69 % y también 895/1.250, que es 71,6 %. Por eso
 * la clase dice «cerca de siete de cada diez» y el gráfico usa el 69 % escrito.
 *
 * Cálculos propios: 70 % de 100 personas = 70; el 10 % de 70 = 7; 70 − 7 = 63.
 * Práctica: 24 ÷ 60 = 40 %; 10 % de 24 = 2,4.
 * Jacinto y Zoraida son personajes ficticios.
 */
import { PRIMER, KAVITT, BRASIL5, CORREA, ANDES_COSTA, GENOMAS_BOGOTA, HOPE, MEDELLIN, TUMACO, MEDIO_ORIENTE, DISPENSACION, MAASTRICHT6 } from './fuentes.mjs';

export default {
  titulo: 'Introducción: enfermedad ácido-péptica y H. pylori en Colombia',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. En la unidad anterior estudiaste los medicamentos que apagan el ácido. Desde hoy vas a usarlos con personas de verdad: gente con ardor, con úlceras y con una bacteria que vive en el estómago desde la infancia. Esta clase es la puerta de entrada. No traes nada que repasar. Solo ten a mano una pregunta: cuando alguien te dice «tengo gastritis», ¿de qué te está hablando?' },
  objetivo: 'El objetivo de hoy es que entiendas por qué la misma bacteria no le hace nada a una persona, le abre una úlcera a otra y le deja un cáncer a una tercera. Y que sepas a quién le vendes algo para el ardor y a quién no debes dejar ir sin remitir.',
  gancho: {
    titulo: 'El cinturón de Jacinto',
    texto: 'Jacinto es carpintero en Túquerres, en el sur de Nariño. Tiene 52 años. Entra a tu farmacia con las manos llenas de aserrín y pide omeprazol. «Y también algo para matar la bacteria», dice. «La misma que tiene mi prima Zoraida, allá en Tumaco». Mientras busca la billetera, se acomoda el pantalón. El cinturón tiene un hueco nuevo, hecho con un punzón. «Es que ya no me da hambre», explica. Y agrega, casi de paso, que a su hermano mayor se lo llevó el estómago. Te pidió dos medicamentos. Pero en menos de un minuto te contó tres cosas mucho más importantes.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de bata blanca le muestra un organizador de pastillas a un hombre de gafas y camisa de cuadros, sentados a la mesa.',
      pie: 'Sentarse dos minutos y preguntar cambia lo que haces con una compra de omeprazol.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/helicobacter-en-microscopio-electronico.webp', ancho: 800, alto: 285,
      alt: 'Dos imágenes en blanco y negro, marcadas A y B, con cientos de bacterias alargadas y curvas que cubren toda la superficie.',
      pie: 'Dos cepas de H. pylori vistas con un microscopio electrónico. Fíjate en la forma: bastones cortos y algo curvos, muy juntos, que forman una capa. Crecieron en un laboratorio, sobre una superficie, y son las muestras sin tratar de un estudio. En el estómago de una persona no se ven así de ordenadas.',
      credito: { fuente: 'Parra-Sepúlveda C, Sánchez-Alonzo K, Becerra J, et al. Int J Mol Sci. 2026;27(14):6295, figura 4', url: 'https://doi.org/10.3390/ijms27146295', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/helicobacter-tenido-sobre-el-estomago.webp', ancho: 750, alto: 422,
      alt: 'Corte de estómago al microscopio, en tonos claros. En el borde superior, una franja de manchas oscuras; debajo, el tejido con muchos puntos azules.',
      pie: 'Un pedacito del estómago de una mujer de 54 años que consultó por ardor y dolor en la boca del estómago. Las manchas oscuras del borde son H. pylori, teñidas con anticuerpos. Mira dónde están: encima del tejido, en el moco, no adentro. Su endoscopia mostró enrojecimiento sin erosiones. Tener la bacteria no es lo mismo que tener una úlcera.',
      credito: { fuente: 'Kiran N, Kashi M, Khan S. Cureus. 2023;15(7):e42172, figura 4', url: 'https://doi.org/10.7759/cureus.42172', licencia: 'CC BY 3.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si casi todos los vecinos de Jacinto tienen la bacteria, ¿basta con saber que él también la tiene para explicar lo que siente?',
      respuesta: 'No. Una bacteria muy común aparece también en quien no tiene nada. Encontrarla abre una pregunta; no explica por sí sola el dolor ni la pérdida de peso.',
    },
    {
      pregunta: '¿Qué frase de Jacinto te preocuparía más: «quiero omeprazol», «me arde» o «ya no me da hambre»?',
      respuesta: 'La tercera, y más con el cinturón encogido. Perder peso sin querer es una señal de alarma: pide una endoscopia, no una venta.',
    },
  ],
  objetivos: [
    'Explicar por qué la misma infección puede terminar en nada, en úlcera o en cáncer.',
    'Leer un dato colombiano de infección preguntando a quién se le midió y con qué prueba.',
    'Reconocer las señales de alarma que obligan a remitir antes de vender.',
    'Distinguir a quién se le busca la bacteria sin endoscopia y a quién se le pide el examen.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Enfermedad ácido-péptica', definicion: 'Nombre que reúne los daños del esófago, el estómago y el duodeno en los que participa el ácido: el reflujo, la gastritis y la úlcera.' },
    { icono: 'Bug', termino: 'Helicobacter pylori', definicion: 'Bacteria que coloniza el estómago. Se adquiere casi siempre en la infancia y dura toda la vida si no se trata. Causa gastritis crónica [1].' },
    { icono: 'Target', termino: 'Úlcera péptica', definicion: 'Herida abierta en la pared del estómago o del duodeno. Las dos causas principales son H. pylori y los antiinflamatorios no esteroideos [2].' },
    { icono: 'Search', termino: 'Dispepsia', definicion: 'Dolor o ardor en la boca del estómago, llenura que llega muy pronto o que dura demasiado. Es un síntoma, no un diagnóstico.' },
    { icono: 'AlertTriangle', termino: 'Señal de alarma', definicion: 'Dato que obliga a estudiar antes de tratar. Entre ellas: pérdida de peso, anemia por falta de hierro, sangrado, masa palpable y dificultad para tragar [3].' },
  ],
  mapa: {
    centro: 'Una bacteria, varios destinos',
    ramas: [
      { titulo: 'Llega temprano', icono: 'Users', nodos: ['Se adquiere en la infancia', 'Circula en la familia', 'Dura toda la vida'] },
      { titulo: 'Se queda en un sitio', icono: 'MapPin', nodos: ['Antro: más ácido, úlcera', 'Cuerpo: menos ácido, atrofia'] },
      { titulo: 'Cambia con el lugar', icono: 'Globe', nodos: ['Costa y Andes', 'Edad y síntomas', 'Prueba usada'] },
      { titulo: 'Tu trabajo', icono: 'Flag', nodos: ['Buscar alarmas', 'Preguntar por AINE', 'Remitir o enseñar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un inquilino que llega en la infancia',
      parrafos: [
        'Durante décadas se creyó que nada podía vivir en el estómago. Demasiado ácido, se decía. En 1982 dos investigadores, Warren y Marshall, encontraron una bacteria viviendo justo ahí, y la relacionaron con la gastritis [1]. Se llama Helicobacter pylori, y desde aquí la vamos a llamar **H. pylori**.',
        'Casi siempre llega antes de los diez años. Y llega por la familia: por la mamá, por los hermanos, por la casa donde faltan agua limpia y espacio [3]. Una vez instalada, no se va sola. Si nadie la trata, acompaña a la persona toda la vida [1].',
        'Guarda ese detalle, porque responde una pregunta que te van a hacer mucho: «¿con qué comida me infecté?». Lo más probable es que Jacinto la tenga desde que era niño. No fue el almuerzo del jueves.',
        'Ahora, tenerla no es estar condenado. La bacteria causa gastritis, es decir, inflamación, en todo el que la lleva. Pero la mayoría no siente nada. A lo largo de la vida, **una de cada diez personas infectadas** tendrá una úlcera [1]. Las otras nueve, no. Entonces la pregunta interesante es otra. ¿Por qué esa una?',
      ],
    },
    {
      titulo: 'Dos caminos que salen del mismo estómago',
      parrafos: [
        'La respuesta está en el lugar donde la inflamación pega más fuerte. Imagina el estómago como una bolsa. La salida se llama antro. La parte grande se llama cuerpo, y allí están las células que fabrican el ácido.',
        'Primer camino. La inflamación se concentra en la salida, y el cuerpo queda casi intacto. ¿Qué pasa? El estómago fabrica ácido de más. Ese ácido cae al duodeno y lo quema. Es el camino de la **úlcera del duodeno** [1].',
        'Segundo camino. La inflamación avanza hacia la parte grande. Con los años, las células que fabrican ácido se van perdiendo. Eso se llama atrofia. Queda un estómago con poco ácido, inflamado, que cambia por dentro. Es el camino que puede llevar al **cáncer** [1].',
        'Ese segundo camino tiene un orden, y lo describió un patólogo colombiano, Pelayo Correa, a partir de lo que observó en este país. Primero gastritis crónica. Después atrofia. Luego metaplasia, que es cuando el tejido del estómago empieza a parecerse al del intestino. Después displasia, y al final carcinoma. No es una caída por una escalera: a veces se detiene y a veces retrocede. En un ensayo hecho en Nariño, eliminar la bacteria aceleró esa mejoría [4].',
        'Fíjate en lo raro que es todo esto. Una misma infección puede subir el ácido en una persona y bajarlo en otra. Por eso «gastritis» es una palabra tan pobre. Dice que hay inflamación, pero no dice dónde, ni por qué, ni hacia dónde va.',
      ],
    },
    {
      titulo: 'Tumaco y Túquerres: la misma bacteria, distinta suerte',
      parrafos: [
        'Aquí la historia de Jacinto y su prima se vuelve famosa. Tumaco está en la costa del Pacífico. Túquerres está en lo alto de los Andes. Las dos quedan en Nariño, a unas horas por carretera. Las dos tienen muchísima infección. Pero la investigación clasifica a Túquerres como población de **alto riesgo** de cáncer gástrico, y a Tumaco como población de **bajo riesgo** [5].',
        '¿Cómo es posible? Una explicación que ha ganado fuerza habla de parejas que no encajan. La bacteria y los seres humanos llevan miles de años viajando juntos. Cuando la cepa y la persona vienen de linajes distintos, la convivencia parece ser más dañina [4]. No es la única pieza, y nadie puede mirar a una persona y decirle cuál le tocó. Pero sí enseña algo práctico: el sitio de donde viene alguien también es un dato clínico.',
        '¿Y cuánta infección hay en Colombia? Vas a encontrar muchas veces la cifra de cerca del 80 % [6]. Está publicada, pero ten cuidado con repetirla para todo el mundo. En un programa reciente se examinó a adultos sin síntomas en cuatro regiones del país. Entre los de treinta a treinta y nueve años la tenían cerca de siete de cada diez [7]. En una unidad de endoscopia de Medellín, en cambio, fueron menos de la mitad [8].',
        'Los datos no se pelean entre ellos. Cada uno midió a personas distintas, con pruebas distintas y en años distintos. Acostúmbrate a hacer dos preguntas antes de creer un porcentaje: **a quién se lo midieron y con qué**. En la clase sobre resistencia, esas dos preguntas te van a salvar.',
      ],
    },
    {
      titulo: 'La otra sospechosa está en el bolsillo',
      parrafos: [
        'H. pylori no trabaja sola. La otra gran causa de úlcera son los antiinflamatorios no esteroideos, los que la gente compra para la rodilla, la espalda o el dolor de cabeza: ibuprofeno, naproxeno, diclofenaco. Los vamos a llamar **AINE**. La mayoría de las úlceras se explica por la bacteria, por los AINE o por las dos cosas juntas [2].',
        'Y hay un detalle incómodo. Alrededor de dos de cada tres personas con úlcera no sienten nada [2]. Es decir, la ausencia de dolor no protege. Una persona puede sangrar por una úlcera que nunca le ardió.',
        'Por eso, delante de Jacinto, hay una pregunta que no puede faltar: «¿Qué toma para los dolores del trabajo?». No preguntes si toma antiinflamatorios, porque te dirá que no. Pregunta qué hace cuando le duele la espalda. Él se ríe y saca del bolsillo un sobre arrugado con dos tabletas. Diclofenaco, casi todos los días.',
      ],
    },
    {
      titulo: 'Probar, tratar o mirar adentro',
      parrafos: [
        'Llega la decisión. Las guías ofrecen dos caminos para alguien con dispepsia. El primero se llama probar y tratar. Se busca la bacteria con una prueba de aliento o de materia fecal, sin endoscopia, y si aparece se elimina [10]. Es útil, es cómodo y evita muchos exámenes.',
        'El segundo camino es mirar por dentro con una endoscopia. Se escoge cuando hay **señales de alarma**: pérdida de peso, anemia por falta de hierro, sangrado, una masa o dificultad para tragar. También cuando hay un familiar cercano con cáncer gástrico [3]. Una prueba de aliento positiva le daría a Jacinto un culpable, y le quitaría un tiempo que tal vez no tiene.',
        '¿Y la edad? Ahí las guías no coinciden. El consenso de Medio Oriente, que adopta los enunciados de Maastricht, acepta probar y tratar en menores de sesenta años [10]. El brasileño baja esa edad a los cuarenta y cinco [3]. La diferencia tiene lógica. Donde el cáncer gástrico es más frecuente, se mira adentro más temprano. En PubMed no aparece una guía colombiana reciente que fije la edad para el país. Lo decide el médico, con la persona y con el lugar.',
        'Hay algo más que solo tú puedes detectar. El omeprazol esconde la bacteria. Las pruebas pueden salir negativas en alguien que sí la tiene. Por eso se pide suspenderlo dos semanas antes, y esperar cuatro después de cualquier antibiótico [3]. Si a Jacinto le vendes la caja hoy y no se lo adviertes, puedes borrar la pista que el médico va a buscar.',
      ],
    },
    {
      titulo: 'Lo que se está entregando, y lo que haces tú',
      parrafos: [
        '¿Y si le das «algo para matar la bacteria»? Miremos qué pasa en el país. Un estudio revisó más de doce mil tratamientos entregados en Colombia entre 2015 y 2020. **Más de cuatro de cada diez no cumplían lo que piden las guías**. El error más común era sencillo: un protector gástrico con un solo antibiótico, casi siempre amoxicilina [11].',
        'Eso no cura, y además entrena a la bacteria. H. pylori se trata con varios medicamentos a la vez, completos y durante el tiempo indicado. El consenso de Maastricht la considera una enfermedad infecciosa por derecho propio, y propone tratar a quien se le encuentre [12]. Tratar, sí. Pero con diagnóstico y con un esquema entero. De eso hablan las clases que siguen.',
        'Volvamos al mostrador. Jacinto tiene 52 años, perdió peso, perdió el hambre, su hermano murió del estómago y toma diclofenaco sin que nadie lo sepa. No le vendes el antibiótico. Le explicas, con calma, que lo suyo no se resuelve con una pastilla y que necesita una endoscopia pronto. Le escribes en una hoja lo que encontraste, para que se la muestre al médico. Y le pides dejar quieto el diclofenaco mientras lo ven.',
        'Tres semanas después vuelve con el resultado. Tenía una úlcera en el estómago, con la bacteria presente. Las biopsias no mostraron cáncer, y el médico ya programó otra endoscopia para ver que cierre. Jacinto pregunta por su prima. Le cuentas que ella, con treinta y cuatro años y sin señales de alarma, puede empezar por una prueba de aliento. Una sola bacteria, dos caminos. Y los dos empezaron con alguien que preguntó.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Dos caminos de la misma infección',
      alt: 'Si la inflamación se queda en el antro sube el ácido y puede aparecer una úlcera del duodeno; si avanza al cuerpo baja el ácido y puede llegar la atrofia y, en pocos casos, el cáncer.',
      origen: 'Infección por H. pylori desde la infancia',
      nodos: [
        { icono: 'CheckCircle2', titulo: 'Gastritis sin síntomas', efecto: 'Lo más frecuente', texto: 'Hay inflamación, pero la persona no siente nada ni llega a tener una úlcera.', tono: 'normal' },
        { icono: 'Flame', titulo: 'Inflamación en la salida', efecto: 'Más ácido', texto: 'El cuerpo del estómago se conserva y produce ácido de sobra. El riesgo es la úlcera del duodeno [1].', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: 'Inflamación en el cuerpo', efecto: 'Menos ácido', texto: 'Se pierden las células que producen ácido. Con los años pueden venir atrofia, metaplasia y cáncer [1,4].', tono: 'alto' },
      ],
      resultado: 'El lugar de la inflamación explica el destino mejor que la sola presencia de la bacteria.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Personas con H. pylori en cuatro mediciones colombianas',
      alt: 'La infección va de 44 % en una unidad de endoscopia de Medellín a 88,7 % en personas con gastritis crónica de Tumaco: cambian las personas y la prueba.',
      eje: 'Porcentaje de personas con la bacteria.',
      barras: [
        { etiqueta: 'Medellín, dispepsia, 2016-2017 [8]', valor: 44.2, rotulo: '44,2 %', tono: 'normal' },
        { etiqueta: 'Cuatro regiones, sin síntomas, 30 a 39 años, 2025 [7]', valor: 69, rotulo: '69 %', tono: 'normal' },
        { etiqueta: 'Tumaco, gastritis crónica, por cultivo [9]', valor: 84.7, rotulo: '84,7 %', tono: 'alerta' },
        { etiqueta: 'Tumaco, gastritis crónica, por biopsia [9]', valor: 88.7, rotulo: '88,7 %', tono: 'alerta' },
      ],
      nota: 'No se pueden promediar: son personas, pruebas y años distintos. En Tumaco se midió a gente que ya tenía gastritis [9].',
      fuente: 'elaborado con las referencias 7, 8 y 9.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Tres preguntas ante «algo para la gastritis»',
      alt: 'Primero se buscan señales de alarma o un familiar con cáncer gástrico; luego antiinflamatorios; y si no hay nada de eso, se orienta a buscar la bacteria sin endoscopia.',
      preguntas: [
        { pregunta: '¿Hay pérdida de peso, anemia, sangrado, dificultad para tragar o un familiar cercano con cáncer gástrico?', respuestas: [
          { cuando: 'Vómito con sangre o heces negras', hacer: 'Urgencias, hoy mismo.', tono: 'alto' },
          { cuando: 'Cualquier otra de ellas', hacer: 'Remitir por escrito para valoración y endoscopia.', tono: 'alerta' },
          { cuando: 'Ninguna', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma AINE o aspirina, aunque sea por su cuenta?', respuestas: [
          { cuando: 'Sí', hacer: 'Anotar cuál, cuánto y desde cuándo. Consultar con el médico: puede ser la causa.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Los síntomas llevan semanas o vuelven al suspender el tratamiento?', respuestas: [
          { cuando: 'Sí', hacer: 'Orientar a consulta para buscar H. pylori con prueba de aliento o de materia fecal.', tono: 'normal' },
          { cuando: 'No', hacer: 'Alivio corto, medidas sencillas y una fecha para volver si no mejora.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con las referencias 2, 3 y 10. La aspirina en dosis baja no se suspende sin hablar con quien la formuló.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Lo que recogiste de Jacinto en dos minutos',
      alt: 'De los cinco datos que contó Jacinto, tres son motivo de endoscopia y uno, el diclofenaco, puede causar una úlcera por sí solo.',
      columnas: ['Lo que dijo o viste', 'Qué significa', 'Qué haces'],
      filas: [
        ['Un hueco nuevo en el cinturón', 'Pérdida de peso sin buscarla', 'Remitir'],
        ['«Ya no me da hambre»', 'Acompaña a la pérdida de peso y la hace más preocupante', 'Escribirlo en la remisión'],
        ['«A mi hermano se lo llevó el estómago»', 'Familiar cercano con posible cáncer gástrico', 'Remitir y preguntar el diagnóstico'],
        ['Diclofenaco en el bolsillo', 'Segunda causa posible de úlcera', 'Pedirle que no lo tome mientras lo valoran'],
        ['«Algo para matar la bacteria»', 'Pide un tratamiento sin diagnóstico', 'No entregar antibióticos y explicar por qué'],
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Una prueba negativa puede estar mintiendo',
      texto: 'Si la persona toma omeprazol u otro inhibidor de la bomba de protones, un IBP, o recibió un antibiótico hace poco, la prueba puede no ver la bacteria. Antes de una prueba de aliento o de materia fecal: **14 días sin IBP y 4 semanas sin antibióticos ni bismuto** [3]. El IBP se suspende con el visto bueno del médico, sobre todo si hubo sangrado.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una compañera pregunta cómo puede ser que la misma bacteria suba el ácido en una persona y lo baje en otra. ¿Qué le dices?',
      opciones: [
        { texto: 'Que depende de cuánta comida ácida consume cada una de las dos.', correcta: false, retro: 'La comida cambia los síntomas, pero no explica esto. Lo que decide es dónde se inflama el estómago.' },
        { texto: 'Que depende de si se inflama la salida o la parte grande.', correcta: true, retro: 'En la salida, el cuerpo se conserva y produce ácido de más. En la parte grande se pierden las células que lo fabrican.' },
        { texto: 'Que son dos bacterias distintas aunque lleven el mismo nombre.', correcta: false, retro: 'Hay cepas diferentes, y eso influye. Pero la dirección del ácido se explica por el lugar de la inflamación.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En una charla dicen: «En Tumaco el 88 % de la gente tiene H. pylori». ¿Qué le falta a esa frase?',
      opciones: [
        { texto: 'Decir que se midió en personas que ya tenían gastritis crónica.', correcta: true, retro: 'El dato viene de 203 personas con gastritis crónica [9]. En la población general podría ser otro.' },
        { texto: 'Redondear la cifra a 90 %, porque así se recuerda mucho mejor.', correcta: false, retro: 'Redondear no arregla el problema. Lo que falta es saber a quién se le midió.' },
        { texto: 'Promediarla con la de Medellín para tener un dato de todo el país.', correcta: false, retro: 'Promediar dos grupos tan distintos da un número que no describe a nadie.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Zoraida tiene 34 años, dos meses de llenura después de comer y ninguna señal de alarma. ¿Por dónde conviene empezar?',
      opciones: [
        { texto: 'Por una endoscopia, porque su primo la necesitó.', correcta: false, retro: 'Él tenía señales de alarma y un hermano con cáncer. Ella no tiene ninguna de esas razones, y un primo no cuenta como familiar de primer grado.' },
        { texto: 'Por amoxicilina con omeprazol durante una semana.', correcta: false, retro: 'Es el error más frecuente en el país: tratar sin diagnóstico y con un solo antibiótico.' },
        { texto: 'Por una prueba de aliento o de materia fecal.', correcta: true, retro: 'Es la estrategia de probar y tratar: busca la bacteria sin endoscopia en personas jóvenes y sin alarmas [3,10].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira de cerca al sospechoso del bolsillo', texto: 'Revisa a quién no le conviene el diclofenaco y qué preguntar antes de entregarlo.', boton: 'Ver la monografía', ruta: '/vademecum/diclofenaco' },
    { titulo: 'Practica con una persona infectada', texto: 'Un caso con preguntas sobre úlcera del duodeno, H. pylori y elección del tratamiento.', boton: 'Resolver el caso', ruta: '/casos-clinicos/helicobacter-pylori' },
  ],
  ejemploResuelto: {
    titulo: 'Cien vecinos de Jacinto',
    enunciado: 'Un vecino te dice: «Si la bacteria da úlcera, y aquí casi todos la tenemos, casi todos vamos a tener úlcera». Vamos a revisarlo con cien personas imaginarias. Supón que 70 tienen la infección, parecido a lo que se midió en adultos jóvenes de cuatro regiones [7]. Y usa el riesgo de úlcera a lo largo de la vida: cerca del 10 % de los infectados [1].',
    pasos: [
      { titulo: 'Separa a los infectados', accion: 'De 100 personas, 70 tienen la bacteria y 30 no.', porque: 'El riesgo del 10 % se aplica solo a quienes están infectados, no a las cien.' },
      { titulo: 'Aplica el riesgo', accion: '10 % de 70 = 7 personas con úlcera en algún momento de la vida.', porque: 'Pensar en personas es más claro que multiplicar porcentajes.' },
      { titulo: 'Cuenta a los demás', accion: '70 − 7 = 63 personas infectadas que nunca tendrán una úlcera.', porque: 'Este es el número que el vecino no estaba viendo.' },
      { titulo: 'Dale la vuelta', accion: 'Si llega alguien con úlcera del duodeno, es muy probable que tenga la bacteria: cerca del 90 % la tiene [1].', porque: 'Ir de la úlcera a la bacteria no es lo mismo que ir de la bacteria a la úlcera. Confundir las dos direcciones es el error de la frase.' },
    ],
    conclusion: 'De cada cien vecinos, unos siete tendrían una úlcera a lo largo de su vida, no casi todos. La bacteria importa y se trata cuando se diagnostica. Pero encontrarla no explica cualquier dolor.',
  },
  practica: {
    titulo: 'El informe de la brigada', objetivo: [2, 3],
    enunciado: 'En una brigada de salud en un municipio de Boyacá se hizo prueba de aliento a 60 personas que llegaron por ardor. Salieron positivas 24. La alcaldía escribe en el boletín: «El 40 % del municipio tiene H. pylori». Al revisar las planillas encuentras dos cosas. Quince personas estaban tomando omeprazol el día de la prueba. Y una de las negativas, de 61 años, anotó que se atora con la carne desde hace un mes.',
    preguntas: [
      '¿El cálculo del 40 % está bien hecho? ¿Y la conclusión del boletín?',
      '¿Qué efecto pudo tener el omeprazol en el resultado?',
      '¿Qué haces con la persona de 61 años que salió negativa?',
    ],
    pistas: [
      'Repasa las dos preguntas para leer un porcentaje: a quién se lo midieron y con qué.',
      'El omeprazol esconde la bacteria. ¿Hacia qué lado se mueve el número de positivos?',
      'Atorarse con la comida no depende de que la prueba sea positiva o negativa.',
    ],
    solucion: [
      '**El cálculo está bien; la conclusión, no.** 24 ÷ 60 = 0,40, es decir, 40 %. Pero se midió a quienes llegaron con ardor, no a todo el municipio. Lo correcto es: «de 60 personas con síntomas, 24 fueron positivas».',
      '**El omeprazol pudo ocultar casos.** Hay que suspenderlo 14 días antes [3]. En esas quince personas un resultado negativo no vale. La cifra real de ese grupo podría ser mayor, y no sabemos cuánto.',
      '**La persona de 61 años se remite pronto.** Tiene dificultad para tragar, que es una señal de alarma. Necesita endoscopia aunque la prueba haya salido negativa.',
      'Si te quedaste solo con el porcentaje, vuelve a la tercera pregunta: el dato más urgente de esa planilla no era un número.',
    ],
  },
  caso: {
    titulo: 'Diez de la noche, última venta', objetivo: [3],
    contexto: 'Vas a cerrar. Entra Wilson, de 38 años, cotero de la central de abastos. Pide un sobre de antiácido. Está pálido y se apoya en la vitrina. Cuenta que la materia fecal le salió negra y pegajosa ayer y hoy. No le duele nada. Toma naproxeno dos veces al día desde hace un mes, por la espalda. No toma hierro ni bismuto.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le entrego el antiácido y le pido que consulte si mañana sigue igual.', correcta: false, retro: 'Heces negras con palidez y debilidad hacen pensar en un sangrado activo. Mañana puede ser tarde.' },
      { texto: 'Le vendo omeprazol y le explico que suspenda el naproxeno desde hoy.', correcta: false, retro: 'Suspender el naproxeno es correcto, pero el sangrado se trata en un hospital. El omeprazol daría una falsa tranquilidad.' },
      { texto: 'Le oriento a una prueba de aliento, porque la bacteria es muy común.', correcta: false, retro: 'La prueba podrá venir después. Ahora lo urgente es la hemorragia, no la causa.' },
      { texto: 'Lo envío a urgencias ya, acompañado, con una nota sobre el naproxeno.', correcta: true, retro: 'Es un probable sangrado digestivo. No tener dolor no lo descarta: muchas úlceras no duelen [2]. La nota le ahorra tiempo a quien lo recibe.' },
    ],
  },
  errores: [
    { error: 'Decir «tiene la bacteria, por eso le duele».', correccion: 'La bacteria es muy común y casi siempre silenciosa. Encontrarla obliga a tratarla, pero no explica cualquier síntoma.' },
    { error: 'Vender un IBP con amoxicilina «para ir adelantando».', correccion: 'Un solo antibiótico no erradica. Es la forma más frecuente de tratamiento inadecuado que se encontró en Colombia [11].' },
    { error: 'Repetir «el 80 % de los colombianos» delante de cualquier persona.', correccion: 'La cifra está publicada, pero los datos cambian según la edad, la región, los síntomas y la prueba. Dila con su apellido.' },
    { error: 'Dejar que alguien se haga la prueba de aliento mientras toma omeprazol.', correccion: 'Puede salir falsamente negativa. Necesita 14 días sin IBP y 4 semanas sin antibióticos ni bismuto [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué camino lleva a la úlcera del duodeno y cuál al cáncer?', respuesta: 'La inflamación en la salida sube el ácido y favorece la úlcera. La que avanza al cuerpo destruye las células que lo producen y puede llegar, con los años, al cáncer.' },
    { objetivo: 1, pregunta: 'De cada diez personas infectadas, ¿cuántas tendrán una úlcera en su vida?', respuesta: 'Cerca de una. Las otras nueve pueden tener gastritis sin sentir nada.' },
    { objetivo: 2, pregunta: '¿Qué dos preguntas le haces a un porcentaje de infección?', respuesta: 'A quién se lo midieron y con qué prueba. Conviene agregar en qué año.' },
    { objetivo: 3, pregunta: 'Nombra cuatro señales de alarma.', respuesta: 'Pérdida de peso, anemia por falta de hierro, sangrado y dificultad para tragar. También una masa palpable. El cáncer gástrico en un familiar cercano también lleva a la endoscopia.' },
    { objetivo: 4, pregunta: '¿Qué significa probar y tratar?', respuesta: 'Buscar la bacteria con prueba de aliento o de materia fecal, sin endoscopia, y tratarla si aparece. Es para personas jóvenes y sin alarmas.' },
    { objetivo: 4, pregunta: '¿Por qué la edad para pedir endoscopia cambia entre guías?', respuesta: 'Porque depende de cuánto cáncer gástrico hay en cada región. Donde es más frecuente, se mira adentro más temprano.' },
  ],
  resumen: [
    'H. pylori llega en la **infancia**, se queda para siempre si no se trata y casi nunca da síntomas.',
    'El **lugar** de la inflamación decide: en la salida, más ácido y úlcera; en el cuerpo, menos ácido y riesgo de cáncer.',
    'Las otras culpables son las tabletas para el dolor. **Pregunta siempre por los AINE**, aunque nadie los mencione.',
    'Peso perdido, anemia, sangrado, dificultad para tragar o un familiar cercano con cáncer gástrico: **remite, no vendas**.',
    'En Colombia, más de cuatro de cada diez tratamientos entregados no seguían las guías. **Ahí empieza tu trabajo**.',
  ],
  referencias: [PRIMER, KAVITT, BRASIL5, CORREA, ANDES_COSTA, GENOMAS_BOGOTA, HOPE, MEDELLIN, TUMACO, MEDIO_ORIENTE, DISPENSACION, MAASTRICHT6],
  keywords: ['h. pylori en colombia', 'gastritis por helicobacter', 'señales de alarma dispepsia', 'cáncer gástrico nariño', 'prueba de aliento omeprazol', 'enfermedad ácido péptica'],
};
