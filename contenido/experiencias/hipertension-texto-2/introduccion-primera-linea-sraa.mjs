/**
 * El caso de Nemesio y los de la práctica son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes clave: Sparks 2014 (sistema renina-angiotensina),
 *     Kanbay 2026 y Zeniodi 2026 (comparan las guías), Stefanska 2016 y Nanba 2024
 *     (imágenes).
 *   Solo el resumen: Wald 2009, ALLHAT 2002, ONTARGET 2008.
 *
 * NO se pudieron abrir la guía ESC 2024 ni la AHA/ACC 2025. Lo que aquí se dice de
 * ellas viene de Kanbay y de Zeniodi, que las leyeron y las comparan.
 *
 * Diferencias entre fuentes: la guía europea de la ESH, de 2023, cuenta a los
 * betabloqueadores en la primera línea; la ESC de 2024 no (Zeniodi). Kanbay dice
 * que en Estados Unidos una sola tableta es una opción en el estadio 1.
 *
 * Cálculos propios con Wald: un IECA solo, 6,8 mm Hg; combinado, 13,9; diferencia,
 * 7,1. Duplicar la dosis da 0,22 de ese efecto adicional: 7,1 × 0,22 = 1,6.
 */
import { AHA, ALLHAT, ESC, KANBAY, NANBA, ONTARGET, SPARKS, STEFANSKA, WALD, ZENIODI } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: los fármacos de primera línea y el sistema renina-angiotensina-aldosterona',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la segunda unidad del Curso de Farmacoterapia de la Hipertensión Arterial. Ya sabes medir la presión y decidir a quién tratar. Ahora viene la pregunta del mostrador: ¿con qué? Vamos a recorrer una cadena de mensajes que empieza en el riñón y termina en la fórmula que tienes en la mano.' },
  objetivo: 'El objetivo de esta clase es que entiendas cómo el riñón sube la presión, dónde actúa cada familia de medicamentos y por qué hoy muchas personas empiezan con dos fármacos en una sola tableta.',
  gancho: {
    titulo: 'El fontanero que sabía de presión',
    texto: 'Nemesio lleva veinte años cuidando el acueducto de una vereda de Curití, en Santander. De presión sabe, pero de la del agua. La suya la descubrió hace un mes: 162 sobre 98, confirmada en su casa. Hoy trae su primera fórmula. Es una sola tableta al día, con dos medicamentos adentro. «Yo apenas voy empezando», reclama. «A mi compadre le dieron uno solo. ¿O es que lo mío es muy grave?». Se guarda la caja en el bolsillo y baja la voz. «Yo creo que me voy a tomar la mitad».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un farmacéutico muestra un frasco a cinco colegas reunidos alrededor de una mesa de la farmacia.',
      pie: 'Una fórmula nueva para la presión abre preguntas que casi nadie alcanza a hacer en la consulta. En la farmacia todavía hay tiempo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/renina-en-la-arteriola-del-rinon.webp', ancho: 509, alto: 243,
      credito: { fuente: 'Stefanska A, Kenyon C, Christian HC, et al. Kidney Int. 2016;90(6):1251–61, figura 5', url: 'https://doi.org/10.1016/j.kint.2016.07.035', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles e y e′.' },
      alt: 'Corte de riñón humano al microscopio: un anillo café oscuro rodea una arteria diminuta, pegada al filtro del riñón.',
      pie: 'Riñón humano adulto. A la izquierda, la bola clara es un glomérulo, uno de los filtros de la sangre. Lo café es renina, guardada en la pared de la arteria que le lleva sangre. A la derecha, la misma zona más cerca: PC señala las células que la guardan y EC, el interior del vaso. Es una muestra teñida; no dice cómo estaba la presión de esa persona [3].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/glandula-suprarrenal-que-produce-aldosterona.webp', ancho: 348, alto: 256,
      credito: { fuente: 'Nanba K, Blinder AR, Udager AM, et al. Front Endocrinol (Lausanne). 2024;15:1286297, figura 3', url: 'https://doi.org/10.3389/fendo.2024.1286297', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A, B, E y F.' },
      alt: 'Bolita redonda dentro de una glándula suprarrenal: teñida de café por completo con una tinción y casi sin color con la otra.',
      pie: 'Glándula suprarrenal de una mujer de cuarenta y seis años con presión alta y potasio bajo. Lo café de los paneles A y B es la enzima que fabrica aldosterona, y llena la bolita de dos centímetros. En E y F se busca otra enzima, y la bolita casi no la tiene. Al retirarla se curó. No es lo común, pero muestra lo que puede hacer esta hormona sola [4].',
    },
  ],
  activacion: [
    { pregunta: 'Si se rompe un tubo y el tanque se vacía, ¿qué haría un buen fontanero para que el agua siga llegando?', respuesta: 'Cerraría un poco los tubos y guardaría toda el agua que pueda. El riñón hace lo mismo cuando siente que falta presión: aprieta las arterias y retiene sodio y agua.' },
    { pregunta: '¿Qué baja más la presión: el doble de un medicamento o la dosis normal de dos distintos?', respuesta: 'Dos distintos, y por bastante. Es una de las razones para combinar desde el comienzo. En la clase vas a ver cuánto.' },
  ],
  objetivos: [
    'Seguir la cadena renina, angiotensina II y aldosterona, y decir qué hace cada una con la presión.',
    'Ubicar en qué punto de esa cadena actúa cada familia de medicamentos y cuáles actúan por fuera.',
    'Explicar por qué las guías de Europa y de Estados Unidos suelen empezar con dos fármacos, y cuándo basta uno.',
    'Hacer las preguntas de seguridad antes de entregar un bloqueador de este sistema.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Renina', definicion: 'Enzima que guarda el riñón. La suelta cuando siente poca presión o poca sal. Es la que decide qué tanto arranca la cadena [1].' },
    { icono: 'Zap', termino: 'Angiotensina II', definicion: 'El mensajero fuerte de la cadena. Cierra las arterias y manda a producir aldosterona [1].' },
    { icono: 'Lock', termino: 'Receptor AT1', definicion: 'El sitio de la célula donde la angiotensina II entrega casi todas sus órdenes [1].' },
    { icono: 'Flag', termino: 'Primera línea', definicion: 'Las familias con las que se suele empezar: IECA o ARA-II, calcioantagonistas de acción larga y diuréticos tipo tiazida [2].' },
    { icono: 'Package', termino: 'Combinación en dosis fija', definicion: 'Dos o más medicamentos en una misma tableta. Se toma una vez y es más fácil no olvidarla.' },
  ],
  mapa: {
    centro: 'Bajar la presión',
    ramas: [
      { titulo: 'La cadena', icono: 'Route', nodos: ['Renina', 'Angiotensina II', 'Aldosterona'] },
      { titulo: 'Frenan la cadena', icono: 'Lock', nodos: ['IECA', 'ARA-II'] },
      { titulo: 'Van por otro lado', icono: 'Split', nodos: ['Calcioantagonistas', 'Tiazidas'] },
      { titulo: 'Cómo se empieza', icono: 'Package', nodos: ['Dos en una tableta', 'Uno si hay fragilidad'] },
      { titulo: 'Antes de entregar', icono: 'ClipboardCheck', nodos: ['Embarazo', 'Angioedema previo', 'Potasio y creatinina'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un riñón que se cree vacío',
      parrafos: [
        'En el acueducto de Nemesio hay un flotador dentro del tanque. Cuando el agua baja, el flotador cae y suena una alarma en su casa. Él sale corriendo. Cierra una llave aquí, abre la de reserva allá, y las casas siguen con agua.',
        'El riñón también tiene su flotador. Está en la pared de una arteria diminuta, justo antes del filtro. Si siente poca presión, o si por el filtro pasa poca sal, suelta una enzima llamada **renina** [1].',
        'La renina no aprieta nada. Lo que hace es encender la cadena. Toma una proteína que fabrica el hígado y la corta. De ahí sale la angiotensina I, que casi no actúa. Luego otra enzima, la **convertidora**, le da un segundo corte. Y ahora sí aparece el mensajero fuerte: la angiotensina II.',
        'El sistema nos salva cuando hay una hemorragia o una deshidratación. El problema es cuando sigue encendido sin que falte nada. Es una alarma pegada. No pasa igual en todas las personas con hipertensión, y todavía no hay un examen sencillo que le diga a cada quien cuál familia le va a servir más.',
        'Hay un detalle que explica muchas cosas después. La cadena tiene freno propio: cuando hay bastante angiotensina II, el riñón deja de soltar renina [1]. Si un medicamento tapa el mensaje, ese freno se afloja. El riñón cree que nadie lo oyó y suelta más renina. Por eso el cuerpo responde a un tratamiento, y por eso a veces hace falta cerrar otra puerta.',
      ],
    },
    {
      titulo: 'Dos órdenes: cerrar y guardar',
      parrafos: [
        '¿Qué hace la angiotensina II? Da dos órdenes. La primera va a las arterias: **ciérrense**. Los vasos se angostan y la presión sube en minutos. La segunda va a una glándula que descansa encima del riñón, la suprarrenal. Le pide que suelte aldosterona. Y la aldosterona le dice al riñón: **guarda sodio** [1]. Con el sodio se queda el agua.',
        'Menos espacio y más líquido. Cualquier fontanero sabe cómo termina eso.',
        'Hay algo más. Mientras guarda sodio, el riñón bota potasio. Por eso, cuando frenas esta cadena, pasa lo contrario: el potasio se queda. Anótalo, porque vuelve en todas las clases de la unidad.',
        'Ahora mira dónde se puede cortar. Los IECA, como el enalapril, frenan el segundo corte, el de la enzima convertidora. Los ARA-II, como el losartán, dejan que se forme el mensajero pero le tapan el receptor. La espironolactona bloquea el último paso, la aldosterona. **Tres puntos distintos de la misma cadena.**',
      ],
    },
    {
      titulo: 'Las familias que van por otro lado',
      parrafos: [
        'La presión se puede bajar sin tocar esa cadena. Los calcioantagonistas, como el amlodipino, relajan directamente el músculo de la arteria. Los diuréticos tipo tiazida ayudan a sacar sodio. De ellos se encarga la próxima unidad.',
        'Con eso ya tienes las familias de primera línea: un IECA o un ARA-II, un calcioantagonista de acción larga y un diurético tipo tiazida. En eso coinciden la guía europea de 2024 y la de Estados Unidos de 2025 [5,6]. Una aclaración honesta: esas guías no las pudimos abrir completas. Lo que te contamos viene de dos artículos que las leyeron y las compararon [2,7]. ¿Y los betabloqueadores? La guía europea los deja para quien tiene otra razón, como una angina o un infarto, porque previenen menos los derrames cerebrales [7].',
        '¿Hay una familia mejor que las otras? Un ensayo con más de treinta y tres mil personas comparó un diurético, amlodipino y un IECA para empezar. A los seis años, los infartos y las muertes coronarias fueron prácticamente iguales, cerca de once de cada cien [8]. Hubo diferencias en otras cosas. Con amlodipino aparecieron más casos de insuficiencia cardíaca. Con el IECA, algunos más de derrame.',
        'La lección que dejó es práctica. **Importa más bajar la presión y sostenerla que acertar con la familia perfecta.** Lo que inclina la balanza es la persona: su riñón, su corazón, su azúcar, si puede quedar en embarazo. Un ejemplo: con diabetes tipo 2 o enfermedad del riñón, la guía de Estados Unidos pide que uno de los medicamentos sea un IECA o un ARA-II [2].',
      ],
    },
    {
      titulo: 'Por qué dos y no el doble',
      parrafos: [
        'Aquí está la duda de Nemesio. Si una dosis baja la presión, ¿por qué no dar más de lo mismo?',
        'Porque el cuerpo tiene más de una llave. Cuando frenas una, compensa con otra. Un análisis de cuarenta y dos ensayos lo midió. Sumar un medicamento de otra familia bajó la presión unas **cinco veces más** que duplicar la dosis del primero [9]. Dos dosis moderadas suman casi completas. La segunda mitad de una dosis doble, en cambio, aporta poquito. Y con la dosis alta suelen crecer las molestias.',
        'Por eso las dos guías recomiendan empezar con una combinación en una sola tableta diaria para la mayoría [2]. Dicen «la mayoría», no «todos». En Europa se empieza con uno solo si la persona es frágil, si se marea al pararse o si su presión está apenas elevada [7]. En Estados Unidos, uno solo también es una opción con presión sistólica entre 130 y 139 y control cercano [2].',
        '¿Y si con dos no alcanza? Se agrega el tercero, de la familia que falta, antes de llevar los otros a la dosis máxima. Así lo ordenan la guía europea de 2024 y la de Estados Unidos [2]. ¿A qué hora se toman? La europea lo resume bien: a la hora que a la persona le quede más fácil cumplir [7].',
        'Hay una pareja que no se arma: **un IECA con un ARA-II**. Los dos frenan la misma cadena. En un ensayo grande, juntarlos no evitó más infartos ni más muertes. Sí trajo más mareo, más desmayos y más daño del riñón [10].',
      ],
    },
    {
      titulo: 'La mitad que no se debe tomar',
      parrafos: [
        'Volvamos al mostrador. Nemesio tiene la caja en el bolsillo y la decisión casi tomada. ¿Está más grave que su compadre? No por tener dos medicamentos. Le preguntas cuánto tenía el compadre. «Como 134», dice. Ahí está la respuesta. Con 134 puede bastar uno. Con 162, las dos guías le habrían formulado dos.',
        'Se lo explicas en su idioma. «Usted no arregla una fuga abriendo el doble una sola llave. Mueve dos, un poquito cada una». Se ríe. Entendió.',
        'Antes de que se vaya, faltan las preguntas de seguridad. Si alguna vez se le hincharon los labios o la lengua. Si le han revisado el potasio y la creatinina, y cuándo se los repiten. Si se marea al levantarse. A una mujer que pueda quedar en embarazo le preguntas también eso, porque los medicamentos que frenan esta cadena **pueden dañar al bebé** [2].',
        'Y la mitad de la tableta, ¿por qué no? Porque tomaría la mitad de los dos. Además, no todas se pueden partir. Si algo le preocupa o le cae mal, llama, y el médico ajusta.',
        'Tres semanas después, Nemesio volvió con un cuaderno de cuentas del acueducto. En la última hoja había anotado su presión, mañana y noche. El promedio iba en 134 sobre 82. Encima, con letra grande, había escrito el título: «Tanque dos».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'La cadena y dónde se corta',
      alt: 'El riñón suelta renina, se forma angiotensina II, las arterias se cierran y la aldosterona guarda sodio; cada familia corta en un punto distinto.',
      origen: 'El riñón siente poca presión o poca sal y suelta renina',
      nodos: [
        { dibujo: 'vaso', titulo: 'En la sangre', efecto: 'Nace la angiotensina II', texto: 'La enzima convertidora da el segundo corte. Ahí actúan los IECA.', tono: 'alerta' },
        { dibujo: 'vaso', titulo: 'En las arterias', efecto: 'Se cierran', texto: 'La orden entra por el receptor AT1. Ahí actúan los ARA-II.', tono: 'alto' },
        { dibujo: 'rinon', titulo: 'En el riñón', efecto: 'Guarda sodio y agua', texto: 'Lo ordena la aldosterona. Ahí actúa la espironolactona.', tono: 'alto' },
      ],
      resultado: 'Arterias más cerradas y más líquido adentro: la presión sube.',
      fuente: 'referencia 1.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Las familias de primera línea',
      alt: 'Cada familia baja la presión por un camino distinto y tiene una molestia que vale la pena preguntar.',
      columnas: ['Familia', 'Ejemplo', 'Qué hace', 'Pregunta por'],
      filas: [
        ['IECA', 'Enalapril', 'Frena la enzima convertidora', 'Tos seca, hinchazón de labios'],
        ['ARA-II', 'Losartán', 'Tapa el receptor AT1', 'Mareo, potasio'],
        ['Calcioantagonista', 'Amlodipino', 'Relaja la arteria', 'Hinchazón de tobillos'],
        ['Tipo tiazida', 'Hidroclorotiazida', 'Saca sodio por la orina', 'Calambres, sodio y potasio bajos'],
      ],
      nota: 'IECA y ARA-II son alternativas entre sí. No se suman.',
      fuente: 'referencias 1, 2 y 10.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Una familia o dos',
      alt: 'Un IECA o un calcioantagonista solo baja la presión entre siete y ocho puntos; combinado con otra familia, cerca de catorce.',
      eje: 'Puntos que baja la presión sistólica, después de restar el placebo',
      barras: [
        { etiqueta: 'IECA solo', valor: 6.8, rotulo: '6,8', tono: 'normal' },
        { etiqueta: 'IECA con otra familia', valor: 13.9, rotulo: '13,9', tono: 'bien' },
        { etiqueta: 'Calcioantagonista solo', valor: 8.4, rotulo: '8,4', tono: 'normal' },
        { etiqueta: 'Calcioantagonista con otra familia', valor: 14.3, rotulo: '14,3', tono: 'bien' },
      ],
      nota: 'Promedios de 42 ensayos y casi 11.000 personas. A cada quien puede bajarle más o menos.',
      fuente: 'Wald DS, et al. Am J Med. 2009;122(3):290-300.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Embarazo: se pregunta siempre',
      texto: 'Los IECA, los ARA-II y la espironolactona pueden dañar al bebé. Pregunta por embarazo o planes de embarazo antes de entregar. Si la respuesta es sí, no lo suspendas por tu cuenta ni lo entregues sin más: llama al médico ese mismo día para cambiarlo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1,2],
      pregunta: 'Una persona empieza enalapril y el médico le pide potasio en sangre. ¿Por qué ese examen?',
      opciones: [
        { texto: 'Porque el enalapril es un diurético y hace perder potasio por la orina.', correcta: false, retro: 'El enalapril no es un diurético. Hace lo contrario: al frenar la cadena, el potasio tiende a quedarse.' },
        { texto: 'Porque al haber menos aldosterona el riñón guarda más potasio.', correcta: true, retro: 'Así es. La aldosterona guarda sodio y bota potasio. Con menos aldosterona, el potasio se queda y hay que vigilarlo.' },
        { texto: 'Porque el potasio dice qué tan rápido se absorbe la tableta.', correcta: false, retro: 'No tiene relación con la absorción. El potasio se mide por seguridad, porque puede subir sin dar síntomas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer toma amlodipino 5 mg y su presión sigue en 152 sobre 94. Te pregunta si no sería más fácil duplicarlo. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que duplicar siempre es mejor, porque así toma un solo medicamento.', correcta: false, retro: 'Duplicar aporta poco: cerca de la quinta parte de lo que suma otra familia [9]. Y con más dosis se hinchan más los tobillos.' },
        { texto: 'Que ya no se puede hacer nada más y debe acostumbrarse a esa cifra.', correcta: false, retro: 'Hay mucho por hacer. Falta sumar otra familia, revisar si lo toma y cómo se mide.' },
        { texto: 'Que sumar otra familia suele bajar más, y que lo hable con su médico.', correcta: true, retro: 'Correcto. Y tú puedes adelantar el trabajo: revisar que lo tome bien y escribirle al médico con las cifras.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con casos de presión alta', texto: 'Escoge un caso y di en voz alta en qué punto de la cadena actúa cada medicamento de la fórmula.', boton: 'Resolver casos', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Mide qué tanto quedó', texto: 'Un examen corto de farmacología cardiovascular te dice qué familia conviene repasar antes de seguir.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: '¿Duplicar o sumar?',
    enunciado: 'Un hombre de cincuenta y seis años toma un IECA en dosis usual desde hace dos meses. No falla una sola toma. Su presión en casa promedia 151 sobre 93 y la meta es menos de 130. ¿Cuánto se puede esperar de duplicar la dosis, y cuánto de sumar otra familia?',
    pasos: [
      { titulo: 'Mira qué falta', accion: '151 menos 130 son 21 puntos por bajar.', porque: 'Saber la distancia evita proponer un cambio que se queda corto.' },
      { titulo: 'Calcula lo de duplicar', accion: 'Una segunda familia suma en promedio 7,1 puntos. Duplicar suma la quinta parte de eso: 7,1 por 0,22 da 1,6 puntos.', porque: 'La curva se aplana: la segunda mitad de la dosis aporta mucho menos que la primera [9].' },
      { titulo: 'Calcula lo de sumar', accion: 'Un IECA solo baja 6,8 en promedio. Con otra familia llega a 13,9. La diferencia son 7,1 puntos.', porque: 'Los efectos de dos familias casi se suman completos [9].' },
      { titulo: 'Compara con lo que falta', accion: 'Ni 1,6 ni 7,1 alcanzan los 21. Sumar acerca más, y aún puede faltar.', porque: 'Son promedios de grupos. Sirven para escoger el camino, no para adivinar la cifra de esta persona.' },
      { titulo: 'Escribe la propuesta', accion: 'Le envías al médico el promedio de casa, la buena adherencia y la sugerencia de sumar un calcioantagonista o una tiazida.', porque: 'La decisión es suya. Con esos tres datos puede tomarla el mismo día.' },
    ],
    conclusion: 'Sumar otra familia rinde unas cinco veces más que duplicar. Y conviene avisar desde ya que quizá haga falta un tercer medicamento.',
  },
  practica: {
    titulo: 'Tres personas, dos guías',
    objetivo: 3,
    enunciado: 'Llegan tres fórmulas nuevas. Custodia, de cincuenta y ocho años, tiene diabetes tipo 2 y sigue en 134 sobre 84 después de tres meses de cambiar la comida y caminar. Telésforo, de cincuenta, tiene 156 sobre 94 y ninguna otra enfermedad. Eudocia, de ochenta y cuatro, es frágil, se marea al pararse y tiene 150 sobre 78.',
    preguntas: ['¿Quién empezaría con dos medicamentos según las dos guías?', '¿Quién empezaría con uno solo, y por qué?', '¿Qué familia esperarías en la fórmula de Custodia?'],
    pistas: ['Europa llama hipertensión a 140 sobre 90 o más. Estados Unidos, a 130 sobre 80 o más.', 'La fragilidad y el mareo al pararse cambian el punto de partida.', 'Con diabetes tipo 2, la guía de Estados Unidos tiene una preferencia.'],
    solucion: [
      'Telésforo. Con 156 sobre 94 las dos guías sugieren dos medicamentos en una sola tableta.',
      'Eudocia empieza con uno y en dosis baja, por la fragilidad y el mareo. En eso coinciden las guías [2].',
      'Custodia puede empezar con uno. En Europa su presión se llama elevada, y se trata porque la diabetes la pone en alto riesgo y los hábitos no bastaron [2,7]. En Estados Unidos es estadio 1, donde uno solo es una opción.',
      'Para Custodia esperas un IECA o un ARA-II, que es lo que la guía de Estados Unidos recomienda con diabetes tipo 2 [2].',
    ],
  },
  caso: {
    titulo: 'Dos fórmulas de dos médicos',
    objetivo: [2,4],
    contexto: 'Una mujer de treinta y cuatro años toma enalapril hace un año. Ayer, en otra consulta, le formularon losartán con hidroclorotiazida porque su presión seguía alta. Nadie le dijo que dejara el enalapril. Cuenta de paso que hace dos meses dejó de planificar.',
    pregunta: '¿Qué haces primero?',
    opciones: [
      { texto: 'Llamas al médico hoy: hay duplicidad de bloqueo y posibilidad de embarazo.', correcta: true, retro: 'Correcto. Son dos problemas y los dos cambian la fórmula. El enalapril con el losartán no se suman [10], y ninguno de los dos sirve si busca un embarazo o ya está embarazada.' },
      { texto: 'Le entregas la nueva y le dices que deje el enalapril para no repetir.', correcta: false, retro: 'Resuelves la duplicidad y te queda el problema grande. El losartán también puede dañar al bebé [2].' },
      { texto: 'Le entregas las dos, una en la mañana y otra en la noche, para repartirlas.', correcta: false, retro: 'Separar las horas no cambia nada: las dos frenan la misma cadena todo el día. Más riesgo, sin más beneficio.' },
      { texto: 'Le sugieres suspender todo hasta que se haga una prueba de embarazo.', correcta: false, retro: 'La dejas sin tratamiento con la presión alta. Hay medicamentos que sí se usan en el embarazo, y eso se resuelve con el médico el mismo día.' },
    ],
  },
  errores: [
    { error: 'Pensar que quien recibe dos medicamentos está más grave.', correccion: 'Es el comienzo recomendado para la mayoría. Dos dosis moderadas bajan más y suelen molestar menos que una dosis doble.' },
    { error: 'Sumar un IECA y un ARA-II «para reforzar».', correccion: 'Es la misma cadena frenada dos veces. Trae más mareo y más daño del riñón, sin evitar más infartos [10].' },
    { error: 'Partir la tableta combinada para «empezar suave».', correccion: 'Se parten los dos medicamentos a la vez, y algunas no se pueden partir. Si preocupa la dosis, se llama a quien formuló.' },
    { error: 'Entregar un bloqueador de esta cadena sin preguntar por embarazo.', correccion: 'Es una pregunta de diez segundos y evita un daño que no se puede devolver.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos órdenes da la angiotensina II?', respuesta: 'Cerrar las arterias y producir aldosterona. La aldosterona hace que el riñón guarde sodio y agua, y que bote potasio.' },
    { objetivo: 2, pregunta: '¿Dónde actúan el enalapril y el losartán?', respuesta: 'El enalapril frena la enzima convertidora, así que se forma menos angiotensina II. El losartán deja que se forme, pero le tapa el receptor AT1.' },
    { objetivo: 3, pregunta: '¿Cuándo se empieza con un solo medicamento?', respuesta: 'En Europa, con fragilidad, mareo al pararse o presión apenas elevada. En Estados Unidos, además, es una opción con sistólica de 130 a 139 y control cercano.' },
    { objetivo: 3, pregunta: '¿Por qué sumar suele ser mejor que duplicar?', respuesta: 'Porque los efectos de dos familias casi se suman completos. Duplicar la misma dosis aporta cerca de la quinta parte de eso.' },
    { objetivo: 4, pregunta: '¿Qué preguntas antes de entregar un IECA o un ARA-II?', respuesta: 'Embarazo o planes de embarazo, hinchazón previa de labios o lengua, potasio y creatinina, mareo al pararse, y si en casa ya hay otro medicamento de la misma cadena.' },
  ],
  resumen: [
    'La renina del riñón enciende una cadena que cierra las arterias y guarda sodio.',
    'Los IECA frenan la enzima, los ARA-II tapan el receptor. Se usa uno u otro, nunca los dos.',
    'Los calcioantagonistas y las tiazidas bajan la presión por otros caminos, y por eso combinan bien.',
    'La mayoría empieza con dos medicamentos en una tableta. Suma más que duplicar uno.',
    'Embarazo, angioedema, potasio y creatinina se preguntan antes de entregar.',
  ],
  referencias: [SPARKS, KANBAY, STEFANSKA, NANBA, ESC, AHA, ZENIODI, ALLHAT, WALD, ONTARGET],
  keywords: ['sistema renina-angiotensina-aldosterona', 'antihipertensivos de primera línea', 'IECA', 'ARA-II', 'calcioantagonistas', 'combinación en dosis fija', 'ESC 2024', 'AHA ACC 2025', 'renina', 'aldosterona'],
};
