/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Wu 2023 (estructura de la barrera hematoencefálica, vías de paso y
 * bombas de expulsión). Fichas técnicas en CIMA: Propofol Fresenius 10 mg/ml y Trangorex. La
 * imagen del esquema es de ese mismo artículo.
 *
 * NO se abrieron: textos de farmacocinética clínica; los ejemplos de medicamentos que entran
 * o no al cerebro se apoyan en las fichas citadas o se presentan como conocimiento general.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Barrera hematoencefálica y farmacocinética en el SNC',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Antes de hablar de medicamentos conviene entender por qué el cerebro es tan difícil de alcanzar. Hoy vas a ver qué es la barrera hematoencefálica, qué la cruza y qué no, y por qué un mismo medicamento puede ser un gran antialérgico y un pésimo somnífero. Es la clase que explica muchas decisiones del resto del curso.' },
  objetivo: 'El objetivo de esta clase es que expliques cómo funciona la barrera hematoencefálica y qué determina que un medicamento llegue al cerebro.',
  gancho: {
    titulo: 'Dos antialérgicos y un conductor',
    texto: 'Don Isaías tiene 54 años y maneja un camión entre Neiva y Bogotá. Viene por algo para la alergia. Hay dos opciones en el estante: una vieja y barata, que todo el mundo conoce, y otra más nueva y un poco más cara. Él quiere la barata. Las dos bloquean el mismo receptor, en la misma cantidad. Pero una lo va a dormir al volante y la otra no. La diferencia no está en el receptor: está en si el medicamento entra al cerebro o se queda afuera.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/barrera-del-cerebro-esquema.webp', ancho: 789, alto: 250,
      alt: 'Esquema de un capilar del cerebro con siete vías numeradas de paso hacia el tejido y, al lado, un corte del vaso rodeado de astrocitos y pericitos.',
      pie: 'A la izquierda, las siete formas de cruzar hacia el cerebro, desde los transportadores hasta el paso entre células. La número 5, en verde, es una bomba que devuelve el medicamento a la sangre. A la derecha, el vaso en corte: endotelio, uniones estrechas, pericitos y los pies de los astrocitos que lo abrazan.',
      credito: { fuente: 'Wu D, Chen Q, Chen X, et al. Signal Transduct Target Ther. 2023;8:217, 1', url: 'https://doi.org/10.1038/s41392-023-01481-w', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/orina-verde-por-propofol.webp', ancho: 750, alto: 512,
      alt: 'Dos fotografías de una bolsa de orina conectada a una sonda; el líquido es de color verde intenso.',
      pie: 'Orina verde de un paciente de 15 años sedado con propofol tras un accidente. Apareció a las 48 horas y desapareció sola en 12. Es inofensiva y se debe a los productos en que se transforma el medicamento. La traemos aquí porque recuerda algo central: lo que hace el cuerpo con un medicamento, y no solo lo que el medicamento hace en el cuerpo.',
      credito: { fuente: 'El Farh R, Moueqqit O, Bouayed Z, et al. Cureus. 2024;16(3):e56588, figura 3', url: 'https://doi.org/10.7759/cureus.56588', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si un medicamento circula por la sangre y el cerebro recibe muchísima sangre, ¿por qué no llega al cerebro?', respuesta: 'Porque los vasos del cerebro están sellados. Lo que decide no es cuánta sangre llega, sino si el medicamento puede atravesar esa pared.' },
    { pregunta: '¿Por qué un medicamento que da sueño a una persona mayor puede no afectar a alguien joven?', respuesta: 'Porque con los años cambian la grasa corporal, la eliminación y la sensibilidad del cerebro. La misma dosis deja más medicamento y durante más tiempo.' },
  ],
  objetivos: [
    'Describir la estructura de la barrera hematoencefálica y las vías por las que algo la cruza.',
    'Explicar qué hacen las bombas de expulsión y por qué importan.',
    'Relacionar las propiedades de un medicamento con su llegada al cerebro.',
    'Aplicar esa idea a decisiones del mostrador y a poblaciones con más riesgo.',
  ],
  conceptos: [
    { icono: 'Shield', termino: 'Barrera hematoencefálica', definicion: 'Pared que separa la sangre del tejido del cerebro y filtra lo que entra [1].' },
    { icono: 'Link', termino: 'Uniones estrechas', definicion: 'Sellos entre las células del vaso que impiden el paso libre entre ellas [1].' },
    { icono: 'Filter', termino: 'Bomba de expulsión', definicion: 'Transportador que devuelve a la sangre lo que logró entrar. La más conocida es la glicoproteína P [1].' },
    { icono: 'Droplet', termino: 'Liposolubilidad', definicion: 'Qué tanto se disuelve un medicamento en grasa. Cuanto más liposoluble, más fácil cruza membranas [1].' },
    { icono: 'Users', termino: 'Unión a proteínas', definicion: 'Parte del medicamento que viaja pegada a proteínas de la sangre. Solo la parte libre puede cruzar.' },
  ],
  mapa: {
    centro: 'Llegar al cerebro',
    ramas: [
      { titulo: 'Qué lo frena', icono: 'Shield', nodos: ['Uniones estrechas', 'Bombas de expulsión', 'Enzimas de la pared'] },
      { titulo: 'Qué ayuda a cruzar', icono: 'Droplet', nodos: ['Ser liposoluble', 'Molécula pequeña', 'Sin carga eléctrica', 'Tener transportador'] },
      { titulo: 'Qué lo cambia', icono: 'Activity', nodos: ['Inflamación', 'Edad', 'Otros medicamentos'] },
      { titulo: 'Qué significa en la práctica', icono: 'UserCheck', nodos: ['Sueño o no sueño', 'Dosis distintas', 'Efectos que nadie esperaba'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un vaso sanguíneo que no deja pasar',
      parrafos: [
        'En casi todo el cuerpo, los vasos pequeños tienen rendijas. El agua, las sales y muchos medicamentos pasan entre las células hacia los tejidos. En el cerebro, no.',
        'Allí las células del vaso están **selladas entre sí** por uniones estrechas [1]. Imagina un muro de ladrillos sin mortero en el resto del cuerpo, y en el cerebro el mismo muro con el mortero puesto.',
        'Pero no es solo el sello. Alrededor del vaso hay **pericitos**, que lo envuelven, y los **astrocitos**, unas células del cerebro que apoyan en él unos pies anchos [1]. Entre todos forman lo que se llama la unidad neurovascular. Míralo en el esquema: el vaso casi no se ve, de tan rodeado que está.',
        'Esta barrera protege. Mantiene al cerebro lejos de toxinas y de los vaivenes químicos de la sangre. Y al mismo tiempo complica enormemente tratarlo: la mayoría de los medicamentos y casi todos los biológicos no entran [1].',
        'Por eso, en neurofarmacología, la primera pregunta no es qué hace el medicamento, sino **si llega**.',
        'Vale la pena saber que la barrera no es la única frontera. Hay otra entre la sangre y el líquido que baña el cerebro, y hay zonas pequeñas del cerebro que sí están abiertas a la sangre, porque necesitan medirla. Una de ellas es la que desencadena el vómito, y eso explica que haya medicamentos que provocan náuseas sin entrar al resto del cerebro.',
      ],
    },
    {
      titulo: 'Siete maneras de cruzar',
      parrafos: [
        'Mira otra vez el esquema de la izquierda: tiene siete caminos numerados [1]. Vale la pena quedarse con cuatro.',
        'El primero es el **paso por la grasa**. Una molécula pequeña, sin carga y liposoluble puede atravesar la membrana de la célula y salir del otro lado [1]. Así entran los anestésicos, muchos sedantes y el alcohol.',
        'El segundo son los **transportadores**: puertas específicas para lo que el cerebro necesita, como la glucosa o ciertos aminoácidos [1]. Algunos medicamentos se disfrazan de esas moléculas y usan la misma puerta. La levodopa es el ejemplo clásico.',
        'El tercero son las **vesículas**: la célula envuelve la sustancia, la transporta y la suelta del otro lado. Puede ocurrir porque un receptor la reconoce o porque la molécula tiene carga positiva y se pega a la superficie [1].',
        'El cuarto no es una entrada: es una **salida**. Las bombas de expulsión, como la glicoproteína P, agarran lo que entró y lo devuelven a la sangre [1]. Es la vía número cinco del esquema, dibujada en verde.',
        'Hay una quinta pieza que suele olvidarse: la propia pared tiene **enzimas** que transforman algunas sustancias antes de que alcancen el tejido [1]. Es una barrera química, no solo física.',
        'Esa bomba explica muchas sorpresas. Un medicamento puede ser liposoluble, entrar perfectamente y aun así no hacer efecto en el cerebro, porque lo sacan tan rápido como entra.',
      ],
    },
    {
      titulo: 'Qué decide que un medicamento entre',
      parrafos: [
        'Juntemos todo en cuatro propiedades que puedes preguntarte de cualquier medicamento.',
        '**Tamaño.** Las moléculas grandes no pasan. Por eso los anticuerpos, que son enormes, prácticamente no entran [1].',
        '**Grasa.** Cuanto más liposoluble, más fácil cruza. Los anestésicos generales son el extremo: entran en segundos.',
        '**Carga eléctrica.** Una molécula con carga permanente queda afuera. Por eso ciertos antialérgicos nuevos, que tienen carga, no dan sueño.',
        '**Unión a proteínas.** Lo que viaja pegado a la albúmina no cruza. Solo la fracción libre cuenta, y esa fracción cambia si la albúmina está baja, por ejemplo en desnutrición o en enfermedad del hígado.',
        'Un detalle que ayuda a recordar todo esto: casi todos los medicamentos que dan sueño cumplen las tres primeras condiciones, y casi todos los que no lo dan fallan en alguna. No es casualidad ni mala suerte del paciente.',
        'A eso se suma la bomba de expulsión. Con esos criterios se responde la pregunta de don Isaías. El antialérgico viejo es pequeño y liposoluble: entra y da sueño. El nuevo tiene carga y la bomba lo saca, así que actúa en el cuerpo y deja el cerebro en paz.',
      ],
    },
    {
      titulo: 'Lo que hace el cuerpo con el medicamento',
      parrafos: [
        'Entrar es la mitad. La otra mitad es qué tanto hay en la sangre y por cuánto tiempo, y eso depende del cuerpo.',
        'Dos ejemplos de los medicamentos que verás en esta unidad. El **propofol** es tan liposoluble que duerme en un brazo-cerebro, es decir, en el tiempo que la sangre tarda en ir del brazo a la cabeza. Y se va casi igual de rápido, porque se redistribuye a otros tejidos.',
        'La **amiodarona**, que no es del sistema nervioso pero sirve de contraste, hace lo contrario: se guarda en la grasa y tarda semanas o meses en salir. Su ficha lo dice sin rodeos [2].',
        'La imagen de la orina verde viene de ahí. El propofol se transforma en el hígado en compuestos que pueden teñir la orina; en el caso publicado, el color apareció a las 48 horas de sedación y se fue solo en 12 [3]. No es daño ni toxicidad: es el cuerpo trabajando. Pero asusta a quien no lo sabe, y alguien va a preguntar.',
        'Hay un efecto adverso del propofol que sí importa y que conviene conocer desde ahora: con dosis altas y prolongadas, su ficha advierte sobre un cuadro grave de acidosis, daño muscular y falla del corazón, sobre todo por encima de 4 miligramos por kilo y hora durante más de 48 horas [4]. De eso trata la clase de anestésicos generales.',
      ],
    },
    {
      titulo: 'La barrera no siempre está igual',
      parrafos: [
        'Un último punto, y es el que más cambia decisiones: la barrera **no es una pared fija**.',
        'Se abre con la inflamación. En una meningitis, por ejemplo, entran antibióticos que en condiciones normales no entrarían, y eso tiene una consecuencia práctica: algunas dosis se bajan cuando la inflamación cede.',
        'Cambia con la edad. En el recién nacido todavía está madurando. En el adulto mayor, el cerebro es más sensible y la eliminación más lenta, así que la misma dosis de un sedante puede dejar a una persona confundida durante días.',
        'También se altera en enfermedades crónicas. En la diabetes de larga evolución, en la hipertensión mal controlada y en varias enfermedades neurológicas se describe una barrera más permeable [1]. Eso no siempre es bueno: una barrera que deja pasar medicamentos también deja pasar lo que debería quedarse afuera.',
        'Y cambia con otros medicamentos. Si algo frena la bomba de expulsión, lo que antes se quedaba afuera empieza a entrar. Es la misma lógica de las interacciones que ya conoces, aplicada a una puerta distinta.',
        'Volvamos a don Isaías. Le explicas que las dos tabletas sirven para la alergia, pero que una entra al cerebro y la otra casi no. Que si maneja de noche entre Neiva y Bogotá, la vieja es un riesgo real. Él pregunta: «¿Y si la tomo solo al acostarme?». Buena pregunta: le dices que en algunas personas el sueño dura hasta la mañana siguiente, y que si va a manejar temprano, no vale la pena el ahorro.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cómo se cruza la barrera',
      alt: 'Se cruza por la grasa, por transportadores o dentro de vesículas, y las bombas de expulsión devuelven el medicamento a la sangre.',
      columnas: ['Vía', 'Qué la usa', 'Qué la limita'],
      filas: [
        ['Por la grasa de la membrana', 'Anestésicos, sedantes, alcohol', 'Carga eléctrica, tamaño grande'],
        ['Por transportadores', 'Glucosa, aminoácidos, levodopa', 'Competencia con otras moléculas'],
        ['Dentro de vesículas', 'Insulina y algunas proteínas', 'Es lenta y poco eficiente'],
        ['**Bombas de expulsión**', 'Sacan lo que ya entró [1]', 'Pueden inhibirse con otros medicamentos'],
        ['Entre las células', 'Casi nada en el cerebro sano', 'Las uniones estrechas lo impiden [1]'],
      ],
      fuente: 'revisión de la barrera hematoencefálica publicada en 2023 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Sedación en el adulto mayor',
      texto: 'Un medicamento que da sueño actúa más y por más tiempo en una persona mayor. La confusión que aparece tras empezar un antialérgico viejo, un relajante o un somnífero casi nunca es «la edad»: es el medicamento.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Las cuatro preguntas de cualquier medicamento del SNC',
      alt: 'Tamaño, liposolubilidad, carga eléctrica y unión a proteínas deciden si un medicamento llega al cerebro.',
      columnas: ['Pregunta', 'Si la respuesta es sí', 'Si la respuesta es no'],
      filas: [
        ['¿Es pequeño?', 'Puede cruzar', 'Los anticuerpos quedan afuera [1]'],
        ['¿Es liposoluble?', 'Cruza con facilidad', 'Necesita un transportador'],
        ['¿Tiene carga permanente?', 'Se queda afuera', 'Puede entrar'],
        ['¿Viaja muy unido a proteínas?', 'Solo cruza la fracción libre', 'Hay más disponible para entrar'],
      ],
      nota: 'Y una quinta, que no es del medicamento: ¿hay algo que frene la bomba de expulsión?',
      fuente: 'elaborado con la revisión de 2023 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Alguien pide algo que da sueño',
      alt: 'Se pregunta si maneja o trabaja en alturas, si es mayor y qué más toma antes de entregar un medicamento sedante.',
      preguntas: [
        { pregunta: '¿Maneja, trabaja en alturas o con máquinas?', respuestas: [
          { cuando: 'Sí', hacer: 'Ofrecer la opción que no entra al cerebro y explicarle por qué.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Seguir con la edad y los otros medicamentos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene más de 65 años o vive solo?', respuestas: [
          { cuando: 'Sí', hacer: 'Evitar sedantes de larga duración; advertir sobre caídas y confusión.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Revisar qué más toma.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma otros medicamentos que den sueño o que frenen su eliminación?', respuestas: [
          { cuando: 'Sí', hacer: 'Consultar antes de entregar: los efectos se suman.', tono: 'alto' },
          { cuando: 'No', hacer: 'Entregar y explicar cuándo no debe manejar.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado para la clase.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un medicamento es pequeño y muy liposoluble, pero no hace efecto en el cerebro. ¿Qué explicación encaja mejor?',
      opciones: [
        { texto: 'Que una bomba de expulsión lo devuelve a la sangre.', correcta: true, retro: 'Es la vía número cinco del esquema: la glicoproteína P y otras bombas sacan lo que logró entrar [1].' },
        { texto: 'Que el cerebro no recibe suficiente sangre.', correcta: false, retro: 'El cerebro recibe muchísima sangre. El problema nunca es el flujo.' },
        { texto: 'Que se destruye por completo en el estómago.', correcta: false, retro: 'Podría ocurrir con algunos, pero entonces tampoco tendría efecto en el resto del cuerpo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer de 80 años quedó confundida tres días después de empezar un antialérgico viejo para la rinitis. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que es el inicio de una demencia y hay que estudiarla.', correcta: false, retro: 'Puede ser, pero lo primero es descartar la causa que apareció esta semana.' },
        { texto: 'Que el medicamento entra al cerebro y en ella actúa más tiempo.', correcta: true, retro: 'Con la edad cambian la sensibilidad y la eliminación. Suspenderlo con su médico suele resolverlo.' },
        { texto: 'Que necesita una dosis mayor para estabilizarse.', correcta: false, retro: 'Subir la dosis empeoraría exactamente el problema que tiene.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira un sedante por dentro', texto: 'Cómo actúa, cuánto dura y qué vigilar en un medicamento que entra rápido al cerebro.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas sobre los medicamentos del sistema nervioso, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Dos antialérgicos en el mostrador',
    enunciado: 'Don Isaías quiere el antialérgico más barato. Maneja de noche. Tienes que explicarle la diferencia en menos de dos minutos, sin tecnicismos y sin que sienta que le estás vendiendo lo caro.',
    pasos: [
      { titulo: 'Empieza por lo que comparten', accion: 'Le dices que los dos sirven para la alergia y actúan en el mismo lugar del cuerpo.', porque: 'Reconocer que la opción barata funciona evita que piense que le estás vendiendo.' },
      { titulo: 'Explica la diferencia con una imagen', accion: 'Le cuentas que el cerebro tiene una pared que filtra lo que entra, y que uno la cruza y el otro no.', porque: 'Es exactamente lo que muestra el esquema de esta clase [1].' },
      { titulo: 'Traduce al riesgo real', accion: 'Le preguntas a qué hora sale a la carretera.', porque: 'El riesgo no es abstracto: es un camión en la vía a las tres de la mañana.' },
      { titulo: 'Deja la decisión con él', accion: 'Le explicas la diferencia de precio y le dices que la elección es suya.', porque: 'Informar no es decidir por la persona.' },
      { titulo: 'Da una instrucción concreta', accion: 'Si elige el viejo, le dices que no maneje hasta saber cómo le cae, y nunca el mismo día que lo toma de noche.', porque: 'El efecto puede durar hasta la mañana siguiente.' },
    ],
    conclusion: 'No hubo que hablar de receptores. Bastó una pared, una puerta y una pregunta sobre su trabajo.',
  },
  practica: {
    titulo: 'La abuela que amaneció confundida', objetivo: [4,3],
    enunciado: 'Doña Práxedes tiene 83 años. Hace cuatro días empezó un medicamento para dormir que le recomendó una vecina. Hoy su hija dice que está desorientada, se cayó en la noche y no reconoce bien la casa. Toma además un antialérgico para la rinitis.',
    preguntas: ['¿Qué dos características del medicamento explican lo que pasa?', '¿Por qué le afecta más a ella que a su hija?', '¿Qué haces?'],
    pistas: ['Piensa en cómo cruza y en cuánto dura.', 'Hay tres cosas que cambian con la edad.', 'Hay dos medicamentos en juego, no uno.'],
    solucion: [
      '**Entra al cerebro y dura mucho.** Es liposoluble, cruza la barrera con facilidad y su efecto se prolonga.',
      '**Por la edad.** El cerebro es más sensible, la eliminación es más lenta y la grasa corporal guarda más medicamento. La misma tableta deja más efecto y por más tiempo.',
      '**La remites hoy**, por la caída y la confusión. Señalas que hay dos medicamentos sedantes a la vez, incluido el antialérgico, y que ninguno fue formulado. Le explicas a la hija que esto no es «que la abuela ya está mayor» y que conviene revisar toda la lista.',
    ],
  },
  caso: {
    titulo: 'Un medicamento que no entra', objetivo: [1,4],
    contexto: 'Un estudiante te pregunta por qué a un paciente con una infección del cerebro le ponen antibiótico en la vena y en dosis mucho más altas que para una infección de la piel, si es la misma bacteria.',
    pregunta: '¿Qué le explicas?',
    opciones: [
      { texto: 'Que la infección del cerebro siempre la causan bacterias mucho más resistentes.', correcta: false, retro: 'Puede ser la misma bacteria. Lo que cambia es llegar hasta ella.' },
      { texto: 'Que la barrera limita el paso del antibiótico hacia el cerebro.', correcta: true, retro: 'Es el mismo problema que complica tratar el cerebro: la mayoría de los medicamentos entra poco o nada [1].' },
      { texto: 'Que el cerebro destruye los antibióticos más rápido.', correcta: false, retro: 'No es que los destruya: es que le cuesta recibirlos.' },
      { texto: 'Que la vía intravenosa siempre exige dosis mayores.', correcta: false, retro: 'No es cierto como regla; muchas veces es al contrario.' },
    ],
  },
  errores: [
    { error: 'Creer que todo lo que está en la sangre llega al cerebro.', correccion: 'En el cerebro los vasos están sellados y hay bombas que devuelven lo que entra [1].' },
    { error: 'Pensar que dos medicamentos del mismo grupo dan los mismos efectos centrales.', correccion: 'Si uno entra y el otro no, el sueño y la confusión cambian por completo.' },
    { error: 'Explicar la somnolencia como algo inevitable.', correccion: 'Muchas veces hay una alternativa que no cruza la barrera.' },
    { error: 'Usar la misma dosis sedante en todas las edades.', correccion: 'En el adulto mayor el efecto es mayor y más prolongado.' },
    { error: 'Olvidar que la barrera se abre con la inflamación.', correccion: 'En una meningitis entran medicamentos que normalmente no entrarían, y eso cambia las dosis.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué sella los vasos del cerebro?', respuesta: 'Las uniones estrechas entre las células del vaso, acompañadas de pericitos y astrocitos.' },
    { objetivo: 1, pregunta: 'Menciona dos vías de entrada al cerebro.', respuesta: 'Por la grasa de la membrana y por transportadores específicos. También dentro de vesículas.' },
    { objetivo: 2, pregunta: '¿Qué hace la glicoproteína P en la barrera?', respuesta: 'Devuelve a la sangre medicamentos que ya habían entrado.' },
    { objetivo: 3, pregunta: 'Nombra cuatro propiedades que deciden si un medicamento entra.', respuesta: 'Tamaño, liposolubilidad, carga eléctrica y unión a proteínas.' },
    { objetivo: 3, pregunta: '¿Por qué los anticuerpos casi no entran al cerebro?', respuesta: 'Porque son moléculas muy grandes.' },
    { objetivo: 4, pregunta: '¿Qué situaciones cambian la barrera?', respuesta: 'La inflamación, la edad y los medicamentos que frenan las bombas de expulsión.' },
  ],
  resumen: [
    'Los vasos del cerebro están **sellados**: casi nada pasa entre las células.',
    'Se cruza por la **grasa**, por **transportadores** o en vesículas; y hay **bombas** que devuelven lo que entró.',
    'Tamaño, liposolubilidad, carga y unión a proteínas deciden si un medicamento llega.',
    'La barrera **cambia**: se abre con la inflamación y funciona distinto según la edad.',
    'En el mostrador esto se traduce en una pregunta: ¿esta persona puede permitirse quedarse dormida?',
  ],
  referencias: [
{ cita: 'Wu D, Chen Q, Chen X, Han F, Chen Z, Wang Y. The blood-brain barrier: structure, regulation, and drug delivery. Signal Transduct Target Ther. 2023;8:217.', url: 'https://doi.org/10.1038/s41392-023-01481-w' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Trangorex 200 mg comprimidos [Internet]. Madrid: AEMPS; 2022 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html', url: 'https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html' },
    { cita: 'El Farh R, Moueqqit O, Bouayed Z, El Kadiri Boutchich I, Alaoui Mhammedi O, El Fergui W, et al. Charting the Unknown: Green Urine After Propofol in Pediatric Trauma. Cureus. 2024;16(3):e56588.', url: 'https://doi.org/10.7759/cureus.56588' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Propofol Fresenius 10 mg/ml emulsión inyectable y para perfusión [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/62134/FT_62134.html', url: 'https://cima.aemps.es/cima/dochtml/ft/62134/FT_62134.html' },
  ],
  keywords: ['barrera hematoencefálica', 'farmacocinética en el sistema nervioso central', 'glicoproteína P', 'liposolubilidad', 'antihistamínicos y somnolencia', 'uniones estrechas', 'paso de medicamentos al cerebro'],
};
