/**
 * Clase 21. Euclides y las demás personas son ficticias.
 *
 * Texto completo: Faconti 2025 (posición de la sociedad británica e irlandesa), Skalidis 2026 (denervación renal), Brown 2026 y Giacona 2026
 *   (qué pide AHA/ACC 2025) y Zeniodi 2026 (qué piden ESC y ESH).
 * Solo resumen: de la Sierra 2011, Durand 2017, Brown 2020 (aldosteronismo), PATHWAY-2, PRECISION, BaxHTN y Launch-HTN.
 * No se comprobó si la denervación o los fármacos nuevos están disponibles en Colombia, y la clase lo dice así.
 */
import { faconti, zeniodi, delasierra, durand, giacona, aldosteronismo, pathway2, brown, denervacion, baxhtn, launch, precision } from './fuentes.mjs';

export default {
  titulo: 'HTA resistente: pseudorresistencia, causas secundarias, espironolactona y denervación renal',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hay presiones que no ceden ni con tres medicamentos. Hoy vas a tratarlas como un cerrajero trata una puerta trabada: primero mira la llave, después la cerradura, y solo al final piensa en tumbarla.' },
  objetivo: 'El objetivo de esta clase es que, cuando tres medicamentos no alcancen, sepas qué revisar primero, qué pistas llevar a la consulta y qué lugar tienen la espironolactona, los fármacos nuevos y la denervación renal.',
  gancho: {
    titulo: 'La puerta que no abre',
    texto: 'Euclides es cerrajero en Aracataca. Tiene cincuenta y seis años y abre cualquier puerta en diez minutos, menos la suya. Toma losartán de 100, amlodipino de 10 e hidroclorotiazida de 25, y hoy le midieron 162 sobre 96. «Tres llaves y nada», dice. Trae una fórmula nueva con un cuarto medicamento y una hoja que imprimió su hija sobre una operación en las arterias del riñón. «¿Me tomo la cuarta o me opero de una vez?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Una pareja mide la presión en la mesa de su casa. Él tiene el brazalete puesto y ella anota el resultado.',
      pie: 'Antes de sumar un cuarto medicamento hay que saber cuánto marca la presión en la casa, durante varios días y bien medida.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/arterias-renales-en-collar-de-cuentas.webp', ancho: 750, alto: 453, credito: { fuente: 'Governa J, Marquês B, Agostinho P, et al. Cureus. 2025;17(12):e99860, figura 5', url: 'https://doi.org/10.7759/cureus.99860', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Tomografía de dos arterias del riñón. El borde de las arterias sube y baja, como un collar de cuentas.',
      pie: 'Arterias renales de una persona con displasia fibromuscular, en tomografía. En lugar de un tubo liso se ven ensanches y estrecheces seguidos. El riñón recibe menos sangre y pide más presión. Es una causa poco común que un fármaco más no arregla.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/suprarrenal-extirpada-con-nodulo.webp', ancho: 750, alto: 1019, credito: { fuente: 'Kecaj I, Nelaj E, Gjermeni I, et al. Cureus. 2025;17(7):e88168, figura 2', url: 'https://doi.org/10.7759/cureus.88168', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Pieza de cirugía sobre una tela verde, abierta por la mitad. En el centro hay un nódulo redondo de color café.',
      pie: 'Glándula suprarrenal extirpada con un tumor que fabricaba aldosterona. Este tipo de tumor es raro; lo más frecuente es un nódulo pequeño o una producción alta en las dos glándulas. Sirve para ver de dónde puede salir la orden de retener sal.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/cateter-de-denervacion-en-arteria-renal.webp', ancho: 578, alto: 430, credito: { fuente: 'Wang P, Wan J, Hou J, et al. BMC Cardiovasc Disord. 2021;21:388, figura 1', url: 'https://doi.org/10.1186/s12872-021-02199-9', licencia: 'CC BY 4.0', cambios: 'Recorte: panel E. Se convirtió a formato web.' },
      alt: 'Imagen de rayos X de una arteria del riñón muy curvada, con un catéter fino por dentro que tiene varios puntos oscuros.',
      pie: 'Catéter de denervación dentro de una arteria renal con muchas curvas. Los puntos oscuros son los electrodos que calientan la pared para apagar los nervios que la rodean. No hay que abrir el abdomen para llegar hasta ahí.',
    },
  ],
  activacion: [
    {
      pregunta: 'Una llave que siempre abrió hoy no gira. ¿Qué revisas antes de cambiar la cerradura?',
      respuesta: 'Que sea la llave correcta, que haya entrado completa y que nadie esté empujando del otro lado. Es el mismo orden que vas a usar con la presión.',
    },
    {
      pregunta: 'De cada diez personas con «presión resistente» en el consultorio, ¿cuántas crees que la tienen alta también en su casa?',
      respuesta: 'Unas seis. En las otras cuatro, lo que sube es la presión del consultorio. En un momento verás el estudio.',
    },
  ],
  objetivos: [
    'Diferenciar la resistencia verdadera de la aparente.',
    'Revisar en orden la medida, la toma, las dosis y las sustancias que suben la presión.',
    'Reconocer las pistas de una causa secundaria y remitir a tiempo.',
    'Decir cuándo cabe la espironolactona y cuándo no.',
    'Explicar con honestidad qué ofrecen la denervación y los fármacos nuevos.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Hipertensión resistente', definicion: 'Presión de 140/90 o más en la consulta, y alta también fuera de ella, con tres fármacos en la mejor dosis tolerada, uno de ellos diurético [1,2].' },
    { icono: 'Search', termino: 'Pseudorresistencia', definicion: 'Parece resistente y no lo es: la medida estuvo mal, sube solo en el consultorio o el tratamiento no se está tomando [1].' },
    { icono: 'Microscope', termino: 'Hipertensión secundaria', definicion: 'La que tiene una causa identificable, como una enfermedad del riñón, de sus arterias o de una glándula.' },
    { icono: 'Droplets', termino: 'Aldosteronismo primario', definicion: 'Las glándulas suprarrenales fabrican aldosterona sin que nadie la pida. Se retiene sal y muchas veces se pierde potasio.' },
    { icono: 'Activity', termino: 'Denervación renal', definicion: 'Procedimiento con catéter que apaga parte de los nervios que rodean las arterias del riñón.' },
  ],
  mapa: {
    centro: 'Tres y no baja',
    ramas: [
      { titulo: '¿Es verdad?', icono: 'Gauge', nodos: ['Brazalete correcto', 'Siete días en casa', '¿La toma?'] },
      { titulo: '¿Qué la empuja?', icono: 'AlertTriangle', nodos: ['Antiinflamatorios', 'Descongestivos', 'Sal y alcohol'] },
      { titulo: '¿Hay una causa?', icono: 'Microscope', nodos: ['Potasio bajo', 'Ronquido y sueño', 'Riñón y arterias'] },
      { titulo: '¿Qué sigue?', icono: 'Route', nodos: ['Espironolactona', 'Especialista', 'Denervación'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, la llave',
      parrafos: [
        'Euclides llega con la camisa gruesa del taller y el brazo como un tronco. Le quitas la manga, buscas el brazalete grande y lo dejas sentado cinco minutos. Da 154 sobre 94. Ocho puntos menos sin tocar la fórmula. Con un brazalete pequeño, o puesto encima de la ropa, la presión sale más alta de lo que es [1].',
        'Falta lo que pasa en la casa. En España revisaron a 68.000 personas en tratamiento. De las que parecían resistentes en el consultorio, casi cuatro de cada diez tenían la presión normal al medirla durante 24 horas [3]. Por eso nadie es resistente hasta que la presión sale alta **también fuera del consultorio**.',
        'Le prestas un tensiómetro del centro y una hoja para siete días. Dos medidas en la mañana y dos en la noche. Es una semana de espera que puede ahorrar años de un medicamento de más. Le dejas una condición clara: si marca muy alto y aparece dolor de pecho, ahogo o debilidad de un lado, no espera la semana, va a urgencias.',
      ],
    },
    {
      titulo: 'La llave completa y quien empuja del otro lado',
      parrafos: [
        'La pregunta incómoda va ahora: ¿de verdad se las toma? Cuando se juntaron los estudios de personas con presión aparentemente resistente, cerca de una de cada tres no tomaba el tratamiento como debía. El rango fue enorme, de 3 a 86 %, y dependió mucho de cómo se midió [4]. Al buscar el medicamento en sangre u orina aparece más de lo que la gente cuenta: cerca de la mitad [1].',
        'No se pregunta con dedo acusador. Prueba así: «A casi todos se nos pasa alguna. ¿Cuál se le queda a usted?». Euclides piensa. «La de la mañana, si salgo de afán a abrir un carro. Una por semana, tal vez». El registro de la farmacia dice lo mismo: reclama cada mes, sin huecos.',
        'Queda ver la calidad de las tres llaves. ¿Están en la dosis máxima que tolera? ¿Hay un diurético, y es el mejor para su riñón? A veces alcanza con cambiar la hidroclorotiazida por **clortalidona** o indapamida, que acompañan mejor las 24 horas [1]. Ese cambio lo propone quien formula. Tú pones la idea y el dato del riñón.',
        'Una puerta sana tampoco abre si alguien hace fuerza por dentro. Pídele que ponga sobre el mostrador todo lo que toma, incluidos los sobres, las gotas y los tés. Antiinflamatorios, descongestivos para la gripa, corticoides, anticonceptivos con estrógeno, algunos antidepresivos, antiácidos con sodio y el regaliz **suben la presión** [1]. También la cocaína y los estimulantes, que se preguntan sin cara de juez.',
        'La sal y el alcohol hacen lo mismo, y más de una vez se comen el trabajo del diurético. Si en su casa cocinan con cubos de caldo todos los días, eso también es parte de la fórmula.',
        'Euclides no toma nada de eso. Pero su esposa, que vino con él, levanta la mano. «Ronca como una motobomba y se queda dormido esperando al cliente». Anótalo. Acaba de aparecer la primera pista.',
      ],
    },
    {
      titulo: 'Las pistas de una causa secundaria',
      parrafos: [
        'Detrás de una de cada tres resistencias aparentes hay una causa que se puede nombrar. Las más comunes son la enfermedad del riñón y el **aldosteronismo primario** [1]. Tú no las diagnosticas. Lo que haces es reconocer la pista y mandarla escrita.',
        'El ronquido con sueño de día apunta a apnea. El dolor de cabeza en crisis, con palpitaciones y sudor, apunta a un tumor que libera adrenalina. Una creatinina que salta después de empezar un inhibidor de la enzima o un ARA-II hace pensar en las arterias del riñón.',
        'Y está el potasio. La aldosterona le ordena al riñón guardar sal y botar potasio. Si una glándula da esa orden todo el día, la presión sube por más pastillas que se tomen. El de Euclides, en el papel de hace dos meses, es de 3,3. Nadie lo había subrayado. Un potasio bajo, solo o por una tiazida, es la pista clásica del aldosteronismo. Pero no la esperes siempre: la mayoría de las personas con esa causa tiene el **potasio normal** [1].',
        'Por eso cambió la recomendación. La guía estadounidense de 2025 pide buscarlo en toda hipertensión resistente, sin importar el potasio [5]. La ESC sugiere buscarlo en todos los adultos con hipertensión, y la Sociedad Europea de Hipertensión, solo si hay sospecha [2]. En un estudio de cuatro hospitales, lo tenía el 22 % de las personas con resistencia [6]. Se mira con dos exámenes de sangre, aldosterona y renina.',
      ],
    },
    {
      titulo: 'La cuarta llave, y cuándo no usarla',
      parrafos: [
        'La fórmula que trae Euclides dice **espironolactona de 25**. Es buena elección. En un estudio con personas resistentes ganó frente al placebo y frente a otras dos opciones, y tiene sentido si muchas de ellas retienen sal por aldosterona [7]. Las guías europeas y la estadounidense la ponen en el cuarto lugar [2,5].',
        'Entonces, ¿por qué no se la entregas ya? Por el orden. Si hay que medir aldosterona y renina, la espironolactona estorba, y para que el examen sea confiable habría que suspenderla al menos cuatro semanas [8]. Es mucho mejor tomar la muestra **antes** de la primera tableta. Una llamada de tres minutos evita un mes de dudas. Si la persona ya la viene tomando, no se la quites para el examen: eso lo resuelve quien la trata.',
        'También hay puertas donde esta llave no va. Se necesita una filtración de 30 o más. Con la filtración por debajo de 45 o el potasio de 4,5 en adelante hay que ir con mucho cuidado [2]. Si no se puede usar, quedan la amilorida, la doxazosina o un betabloqueador, y ahí conviene un especialista [1].',
      ],
    },
    {
      titulo: '¿Y la operación que vio su hija?',
      parrafos: [
        'No es una operación abierta. Es un catéter que entra por una arteria, llega a las del riñón y apaga con calor los nervios que las rodean. Funciona, con modestia. En trece estudios con procedimiento simulado, que sumaron cerca de 2.500 personas, la presión de 24 horas bajó unos **4 puntos** más que con el simulacro. Las complicaciones en la arteria fueron cinco de cada mil. Hasta tres de cada diez personas ganaron poco o nada [9].',
        'Las guías la dejan como opción para casos escogidos, después de confirmar la resistencia, buscar causas y conversarlo con calma [2,5]. No reemplaza las pastillas. Además hay requisitos: arterias de buen calibre, sin estrecheces, y un riñón que todavía filtre bien. La ESC pide una filtración de 40 o más [9]. Tampoco hay todavía un estudio que muestre menos infartos o derrames [9].',
        'En camino vienen también fármacos nuevos. Unos frenan la fábrica de aldosterona: el baxdrostat y el lorundrostat. Otro, el aprocitentán, bloquea la endotelina. Bajan la presión, pero sus estudios duraron semanas o meses y no contaron infartos. Si alguien te pregunta si ya se consiguen aquí, no lo supongas: consúltalo ese día en el registro sanitario.',
      ],
    },
    {
      titulo: 'Quién sostenía la puerta',
      parrafos: [
        'Los siete días de Euclides promediaron 148 sobre 92. La resistencia era real. La médica pidió aldosterona y renina antes de la cuarta tableta. La aldosterona salió alta y la renina, casi apagada. Alguien empujaba desde adentro, desde una glándula más chica que un pulgar.',
        'Lo remitieron. Mientras lo estudiaban, y con la muestra ya tomada, empezó la espironolactona con control de potasio y creatinina. También le pidieron un estudio de sueño. En dos meses estaba en 132 sobre 82 y con el potasio en 4,4. El plan de fondo lo decide el especialista: si la culpa es de una sola glándula, a veces se retira. Buscar la causa vale la pena por eso. Muchas de ellas se pueden curar, y con la causa se va también la presión alta [2].',
        'Pasó por la farmacia a devolver el tensiómetro. «Mire usted», dijo, «treinta años diciéndole a la gente que no fuerce la puerta». La hoja de la operación la usó su hija para envolver una llave.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'Antes de decir «resistente»',
      alt: 'Flujo de cuatro preguntas para una persona con la presión alta a pesar de tres medicamentos: medida, casa, toma y dosis.',
      preguntas: [
        { pregunta: '¿Se midió con el brazalete correcto, sin ropa y en reposo?', respuestas: [
          { cuando: 'No', hacer: 'Repite la medida bien hecha.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿En casa promedia 135/85 o más?', respuestas: [
          { cuando: 'No', hacer: 'Es efecto del consultorio. No sumes.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Toma los tres todos los días?', respuestas: [
          { cuando: 'No', hacer: 'Trabaja la razón antes que la dosis.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Dosis plenas, con diurético y sin sustancias que la suban?', respuestas: [
          { cuando: 'No', hacer: 'Corrige eso con quien formula.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Resistencia real: busca la causa.', tono: 'alto' },
        ] },
      ],
      nota: 'El valor de 135/85 en casa es el de la posición británica e irlandesa.',
      fuente: 'Adaptado de la referencia [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Pistas que vale la pena escribir en la remisión',
      alt: 'Tabla con lo que la persona cuenta o muestra, la causa que sugiere y el primer estudio que suele pedirse.',
      columnas: ['Lo que ves u oyes', 'Hace pensar en', 'Suele pedirse'],
      filas: [
        ['Potasio bajo, solo o con tiazida', 'Aldosteronismo primario', 'Aldosterona y renina'],
        ['Ronca y se duerme de día', 'Apnea del sueño', 'Cuestionario y estudio de sueño'],
        ['Crisis de cabeza, palpitaciones y sudor', 'Feocromocitoma', 'Metanefrinas'],
        ['Creatinina alta u orina con espuma', 'Enfermedad del riñón', 'Creatinina, orina y ecografía'],
        ['La filtración cae al iniciar IECA o ARA-II', 'Arterias renales estrechas', 'Imagen de las arterias'],
        ['Grasa en el tronco, estrías, azúcar alta', 'Síndrome de Cushing', 'Prueba con dexametasona'],
      ],
      nota: 'El aldosteronismo muchas veces no deja pistas y el potasio sale normal.',
      fuente: 'Elaborada con la referencia [1].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Aldosteronismo primario según la presión',
      alt: 'Gráfico de barras con la proporción de aldosteronismo primario: 11,3 por ciento con presión normal, 15,7 en etapa 1, 21,6 en etapa 2 y 22,0 en hipertensión resistente.',
      eje: 'Porcentaje de personas que lo tenían',
      barras: [
        { etiqueta: 'Presión normal', valor: 11.3, rotulo: '11,3 %', tono: 'normal' },
        { etiqueta: 'Etapa 1', valor: 15.7, rotulo: '15,7 %', tono: 'normal' },
        { etiqueta: 'Etapa 2', valor: 21.6, rotulo: '21,6 %', tono: 'alerta' },
        { etiqueta: 'Resistente', valor: 22, rotulo: '22,0 %', tono: 'alto' },
      ],
      nota: '1.015 personas de cuatro centros de Estados Unidos. Las cifras dependen del corte que se use para definirlo.',
      fuente: 'Referencia [6].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Lo nuevo: qué se probó y qué falta',
      alt: 'Tabla con denervación renal, baxdrostat, lorundrostat y aprocitentán: personas estudiadas, puntos que bajó frente a placebo y precauciones.',
      columnas: ['Opción', 'Personas', 'Baja frente a placebo o simulacro', 'Lo que preocupa'],
      filas: [
        ['Denervación renal', '2.478', '6,6 en consulta', 'Hasta 30 % responde poco'],
        ['Baxdrostat', '796', '8,7 a 9,8 en 12 semanas', 'Potasio de más de 6: 2 a 3 %'],
        ['Lorundrostat', '1.083', '9,1 en 6 semanas', 'Potasio, sodio y riñón'],
        ['Aprocitentán', '730', '3,7 a 3,8 en 4 semanas', 'Hinchazón: 9 a 18 %'],
      ],
      nota: 'Puntos de presión sistólica en consulta. De ninguna se sabe todavía si evita infartos o derrames. No se comprobó su disponibilidad en Colombia.',
      fuente: 'Datos de las referencias [9,10,11,12].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'La muestra antes que la tableta',
      texto: 'Si se va a buscar aldosteronismo, la sangre se toma antes de empezar la espironolactona. Pregunta por ese examen antes de entregar la primera caja.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer toma tres antihipertensivos bien. En la consulta tiene 156 sobre 92; en su casa promedia 126 sobre 76 en siete días. ¿Qué piensas?',
      opciones: [
        { texto: 'Que la presión sube en la consulta y no hace falta un cuarto fármaco', correcta: true, retro: 'Eso es. Fuera del consultorio está controlada. Sumar otro la dejaría mareada en su casa.' },
        { texto: 'Que tiene hipertensión resistente y conviene agregar el cuarto', correcta: false, retro: 'Para llamarla resistente tiene que estar alta también en su casa, y no lo está.' },
        { texto: 'Que el tensiómetro de la casa no sirve y hay que ignorarlo', correcta: false, retro: 'Se comprueba el aparato antes de descartarlo. Siete días de medidas valen más que una.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre con tres fármacos en dosis plenas pasó de 132 a 154 en un mes. Toma todo. ¿Qué pregunta te acerca más a la respuesta?',
      opciones: [
        { texto: '«¿Le gustaría que le pusieran un cuarto medicamento?»', correcta: false, retro: 'Sumar sin saber qué cambió esconde la causa. Algo pasó en ese mes.' },
        { texto: '«¿Su papá o su mamá también sufrieron de la presión?»', correcta: false, retro: 'Es un buen dato de fondo, pero no explica un salto en cuatro semanas.' },
        { texto: '«¿Qué ha tomado este mes para el dolor o la gripa?»', correcta: true, retro: 'Muy bien. Un antiinflamatorio o un descongestivo explica muchos saltos así, y se arregla quitándolo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Llega una fórmula de espironolactona para una mujer resistente con filtración de 28 y potasio de 4,9. ¿Qué haces?',
      opciones: [
        { texto: 'La entregas y le pides potasio dentro de tres meses', correcta: false, retro: 'Tres meses es mucho, y con esos dos números el potasio podría subir en pocos días.' },
        { texto: 'La retienes un momento y llamas con los dos valores', correcta: true, retro: 'Correcto. Filtración por debajo de 30 y potasio alto: hay que buscar otra opción con quien formula.' },
        { texto: 'Le sugieres tomarla día de por medio para que suba menos', correcta: false, retro: 'Cambiar la pauta por tu cuenta no quita el riesgo. La decisión se toma con quien formuló.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Sigue la pista del ronquido',
      texto: 'Abre el caso de apnea del sueño y busca qué datos te harían remitir a una persona con la presión difícil.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/apnea-del-sueno',
    },
    {
      titulo: 'Ten a mano la cuarta llave',
      texto: 'Repasa en la monografía cuándo se controla el potasio al empezar espironolactona y con qué valor se frena.',
      boton: 'Ver espironolactona', ruta: '/vademecum/espironolactona',
    },
  ],
  ejemploResuelto: {
    titulo: 'La panela y el jarabe',
    enunciado: 'Adalgiza, de 61 años, muele caña en Útica. Toma enalapril de 20 mg dos veces al día, amlodipino de 10 e indapamida de 1,5. Tiene 158 sobre 94 con el brazalete correcto. En su casa, 150 sobre 90 en siete días. Reclama completo. Su filtración es de 78 y el potasio, de 4,1. En la bolsa trae un jarabe para la congestión con fenilefrina, que toma tres veces al día desde hace dos meses, y diclofenaco «para la cintura».',
    pasos: [
      { titulo: 'Pregunta si es real', accion: 'Medida correcta y alta en casa.', porque: 'La puerta sí está trabada. No es solo el consultorio.' },
      { titulo: 'Mira si toma y qué dosis lleva', accion: 'Reclama completo, tres familias, un diurético y dosis plenas.', porque: 'La llave es buena y entra hasta el fondo.' },
      { titulo: 'Busca quién empuja', accion: 'Fenilefrina y diclofenaco a diario, desde hace dos meses.', porque: 'El primero cierra los vasos. El segundo retiene sal y le quita fuerza al tratamiento.' },
      { titulo: 'Propón retirar antes que sumar', accion: 'Suspender el jarabe y cambiar el manejo del dolor, de acuerdo con quien la trata.', porque: 'Un cuarto fármaco taparía el problema y le sumaría riesgo al riñón.' },
      { titulo: 'Ponle fecha', accion: 'Siete días de medidas en casa, dos semanas después.', porque: 'Si baja, no era resistente. Si sigue alta, ya se puede buscar una causa sin ruido.' },
    ],
    conclusion: 'Era una resistencia aparente. Lo que más bajó la presión de Adalgiza fue lo que salió de su bolsa.',
  },
  practica: {
    titulo: 'La remisión del vaquero', objetivo: [2, 3],
    enunciado: 'Anacleto, de 48 años, es vaquero en Paz de Ariporo. Toma valsartán de 320 mg, amlodipino de 10 y clortalidona de 25, y no falla. En casa promedia 150 sobre 96. No usa antiinflamatorios ni descongestivos. Su potasio es de 3,2, incluso con dos bananos al día. Su padre tuvo un derrame a los 38 años. La filtración es de 90. Le formularon espironolactona de 25 mg para empezar mañana.',
    preguntas: [
      '¿Qué tipo de resistencia tiene y en qué te basas?',
      'Señala dos pistas de una causa secundaria.',
      'Escribe en tres renglones lo que le dirías a su médico.',
    ],
    pistas: [
      'Repasa las cuatro preguntas del comienzo.',
      'Una pista está en la sangre y la otra, en la familia.',
      'Piensa qué se debe hacer antes de la primera tableta.',
    ],
    solucion: [
      'Es verdadera: está alta en casa, toma tres familias en dosis plenas con un diurético y no hay sustancias que la suban.',
      'El potasio de 3,2 y el derrame del padre antes de los 40 años. Las dos figuran entre las razones para buscar aldosteronismo primario [5].',
      'Uno: resistencia confirmada en casa, 150 sobre 96, con buena toma y dosis plenas. Dos: potasio de 3,2 y padre con derrame a los 38. Tres: ¿tomamos aldosterona y renina antes de empezar la espironolactona, y le corregimos el potasio?',
    ],
  },
  caso: {
    titulo: 'La hija que ya averiguó', objetivo: [5, 1],
    contexto: 'La hija de Iluminada, de 64 años, quiere que a su mamá le hagan la denervación «porque así deja las pastillas». Iluminada tiene 158 sobre 90 en la consulta. Nunca se la ha medido en la casa. Toma dos medicamentos y reconoce que descansa de ellos los fines de semana.',
    pregunta: '¿Qué le respondes a la hija?',
    opciones: [
      { texto: 'Que es buena idea, porque con el procedimiento ya no necesitará tomarlas', correcta: false, retro: 'El procedimiento baja unos pocos puntos y se suma al tratamiento. No lo reemplaza.' },
      { texto: 'Que todavía no: falta medir en casa, tomarlas a diario y ver si le falta un fármaco', correcta: true, retro: 'Eso es. Aún no se sabe si es resistente. Con dos fármacos tomados a medias, la puerta ni siquiera se ha probado.' },
      { texto: 'Que nunca, porque la denervación es peligrosa y no ha mostrado ningún efecto', correcta: false, retro: 'Sí baja la presión y las complicaciones son pocas. Lo que falta es saber si evita infartos, y si ella es candidata.' },
    ],
  },
  errores: [
    { error: 'Agregar el cuarto fármaco con una sola medida del consultorio.', correccion: 'Casi cuatro de cada diez «resistentes» tienen la presión normal al medirla durante 24 horas [3].' },
    { error: 'Descartar el aldosteronismo porque el potasio está normal.', correccion: 'La mayoría de quienes lo tienen muestran un potasio normal [1].' },
    { error: 'Empezar espironolactona y pedir la aldosterona después.', correccion: 'El fármaco altera el examen, y suspenderlo toma al menos cuatro semanas [8]. Primero la muestra.' },
    { error: 'Ofrecer la denervación como una forma de dejar las pastillas.', correccion: 'Baja la presión unos puntos y se suma al tratamiento [9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos lugares tienen que mostrar la presión alta para hablar de resistencia?', respuesta: 'El consultorio y la vida diaria: la casa o un registro de 24 horas.' },
    { objetivo: 2, pregunta: 'Di en orden las cuatro cosas que revisas antes de pensar en un cuarto fármaco.', respuesta: 'Que la medida esté bien hecha, que esté alta en casa, que tome el tratamiento, y que las dosis sean plenas sin sustancias que suban la presión.' },
    { objetivo: 3, pregunta: 'Alguien resistente ronca y se duerme en el bus. ¿Qué escribes en la remisión?', respuesta: 'Que hay sospecha de apnea del sueño, con los dos síntomas, y que la resistencia está confirmada en casa.' },
    { objetivo: 4, pregunta: '¿Qué dos números miras antes de entregar espironolactona?', respuesta: 'La filtración, que debe ser de 30 o más, y el potasio, con mucho cuidado desde 4,5.' },
    { objetivo: 5, pregunta: '¿Qué tienen en común la denervación y los fármacos nuevos en lo que todavía no se sabe?', respuesta: 'Todos bajan la presión, pero ningún estudio ha mostrado aún que eviten infartos o derrames.' },
  ],
  resumen: [
    'Antes de decir «resistente», comprueba la medida, la casa, la toma y las dosis.',
    'Antiinflamatorios, descongestivos, sal y alcohol pueden sostener la presión alta.',
    'El aldosteronismo es frecuente y la mayoría de las veces viene con potasio normal. Se busca antes de la espironolactona.',
    'La espironolactona es la cuarta llave, si el riñón y el potasio lo permiten.',
    'La denervación y los fármacos nuevos bajan la presión. Falta saber si evitan infartos.',
  ],
  referencias: [faconti, zeniodi, delasierra, durand, giacona, aldosteronismo, pathway2, brown, denervacion, baxhtn, launch, precision],
  keywords: ['hipertensión resistente', 'pseudorresistencia', 'aldosteronismo primario', 'espironolactona cuarto fármaco', 'denervación renal', 'baxdrostat', 'aprocitentán', 'hipertensión secundaria'],
};
