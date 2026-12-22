/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: Binder 2014, Zubairi 2024, Li 2007
 *     (loperamida en niños), Lazzerini 2016 (cinc), Rawala 2020, Arnold 2019 y
 *     Abdelhakim 2014 (imagen de rotavirus).
 *   solo resumen en PubMed: Liang 2019 (racecadotrilo) y ESPGHAN/ESPID 2014.
 *   ficha de loperamida del vademécum del sitio (resumen de la ficha europea)
 *     para la dosis de personas adultas y las contraindicaciones.
 *
 * Desacuerdos entre fuentes:
 *   - Cloruro de la solución de baja osmolaridad: 65 mmol/L en Binder y 60 en
 *     Zubairi. La clase usa 65: con 75 de sodio, 20 de potasio y 10 de citrato
 *     (que vale por tres), las cargas quedan iguales, y la suma con la glucosa
 *     da 245. Se verificó con esa cuenta. El potasio y el citrato
 *     de la fórmula vieja no vienen en las fuentes abiertas: 20 y 10 son los que
 *     completan 311 con el sodio, la glucosa y el cloruro de Zubairi.
 *   - Racecadotrilo: la guía europea de 2014 lo admite y la revisión Cochrane
 *     de 2019 no lo ve útil de rutina. Se cuentan los dos.
 *   - Máximo diario de loperamida: 16 mg en la ficha europea; 8 mg como dosis
 *     habitual en Rawala. Se dice que depende del país.
 *
 * Sin fuente abierta, y por eso fuera: mililitros de suero por deposición según
 * la edad y dosis de racecadotrilo. No se escribe la receta casera de sal y
 * azúcar por el riesgo de error que la clase explica.
 *
 * Cálculos propios: un sobre de 1 litro en 250 mL queda cuatro veces más
 * concentrado: sodio 75 × 4 = 300 mmol/L y osmolaridad 245 × 4 = 980. En 500 mL,
 * 150 y 490. Loperamida: 4 + 2 × 6 = 16 mg.
 */
import { BINDER, ABDELHAKIM, ZUBAIRI, LAZZERINI, ESPGHAN, LIANG, RAWALA, LI, ARNOLD } from './fuentes.mjs';

export default {
  titulo: 'Antidiarreicos y rehidratación: loperamida, racecadotrilo y SRO',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Esta clase tiene como protagonista a un sobre de polvo blanco que muchas veces se queda al fondo de la estantería. No detiene la diarrea, no sabe rico y casi nadie lo prepara bien. Aun así, ningún otro producto de esta unidad ha evitado tantas muertes. Vas a entender por qué funciona, qué pasa cuando se mezcla mal y qué lugar les queda a los antidiarreicos.' },
  objetivo: 'El objetivo de esta clase es que enseñes a preparar el suero oral sin errores y decidas cuándo un antidiarreico ayuda, cuándo sobra y cuándo pone en peligro a la persona.',
  gancho: {
    titulo: '«Yo le doy el suero y empeora»',
    texto: 'Es sábado y te invitaron a dar un taller en un salón comunal de Quibdó. Llevas las diapositivas listas. A los cinco minutos una mano se levanta en la segunda fila. Es Yurany, que cuida a nueve niños en su casa mientras las mamás trabajan. «Con respeto, a mí el suero no me sirve. A Sofi, la de dos años, se lo doy y hace más deposiciones, y queda con una sed horrible». Varias cabezas asienten. Cierras el computador y le pides que te muestre cómo lo prepara. Yurany saca un sobre, lo abre completo y lo echa en un vaso. «Bien cargadito», dice, «para que le haga».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de la salud muestra un pastillero a un grupo de personas sentadas en un salón.',
      pie: 'Pedir que la persona muestre cómo lo hace enseña más que repetir la instrucción. El error casi siempre está en las manos.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/rotavirus-en-la-superficie-de-una-celula.webp', ancho: 534, alto: 362,
      alt: 'Seis imágenes en gris de microscopio electrónico: partículas redondas pegadas al borde de una célula o entrando en ella.',
      pie: 'Rotavirus, señalados con flechas blancas. En la primera fila están pegados a la célula; en la segunda, la membrana los envuelve para meterlos. Es una célula de riñón de mono cultivada en el laboratorio. En una persona infectan las células que cubren el intestino delgado. El virus no se trata con antibióticos: se repone lo que hace perder [2].',
      credito: { fuente: 'Abdelhakim AH, Salgado EN, Fu X, et al. PLoS Pathog. 2014;10(9):e1004355, figura 7', url: 'https://doi.org/10.1371/journal.ppat.1004355', licencia: 'CC BY 4.0', cambios: 'Recorte: micrografías de los paneles A y B.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/electrocardiograma-por-sobredosis-de-loperamida.webp', ancho: 800, alto: 322,
      alt: 'Electrocardiograma de varias derivaciones con ondas anchas y deformes, muy seguidas.',
      pie: 'Así llegó a urgencias un hombre de 35 años que había tomado una sobredosis de loperamida. Las ondas anchas indican que la corriente del corazón viaja con dificultad. Tenía un desfibrilador implantado, que se disparó varias veces en el camino. Estuvo cinco días en el hospital [9].',
      credito: { fuente: 'Arnold C, Martinez Martinez CJ. Cureus. 2019;11(5):e4753, figura 1', url: 'https://doi.org/10.7759/cureus.4753', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'El suero oral trae azúcar. ¿Para qué, si no es para el sabor?',
      respuesta: 'Para abrir una puerta. En el intestino, el sodio entra mejor si entra con glucosa, y el agua los sigue a los dos. Por eso la cantidad de azúcar es exacta.',
    },
    {
      pregunta: '¿Un antidiarreico cura una diarrea por infección?',
      respuesta: 'No. Puede reducir el número de deposiciones. La infección sigue su curso, y en algunas personas frenar el intestino es peligroso.',
    },
  ],
  objetivos: [
    'Explicar por qué el suero oral hidrata aunque la diarrea continúe.',
    'Calcular qué ocurre con la mezcla cuando el sobre se disuelve en menos agua.',
    'Decidir cuándo la loperamida se puede usar en una persona adulta y con qué límites.',
    'Reconocer a quién no se le debe dar un antidiarreico: niños pequeños, sangre, fiebre alta, antibiótico reciente.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Solución de baja osmolaridad', definicion: 'El suero oral que se recomienda hoy. Tiene menos sodio y menos glucosa que el antiguo: 245 miliosmoles por litro en lugar de 311.' },
    { icono: 'Network', termino: 'SGLT1', definicion: 'Transportador del intestino delgado que mete juntos el sodio y la glucosa. El agua entra detrás.' },
    { icono: 'Gauge', termino: 'Osmolaridad', definicion: 'Cuántas partículas hay disueltas en un líquido. Si el intestino recibe algo muy concentrado, el agua sale hacia él.' },
    { icono: 'Pill', termino: 'Loperamida', definicion: 'Opioide que actúa casi solo en el intestino. Frena el movimiento y da más tiempo para absorber agua.' },
    { icono: 'Filter', termino: 'Racecadotrilo', definicion: 'Antidiarreico que reduce la secreción de agua hacia el intestino sin frenar su movimiento.' },
    { icono: 'AlertTriangle', termino: 'Disentería', definicion: 'Diarrea con sangre y, casi siempre, fiebre. Indica que la pared del intestino está lesionada.' },
  ],
  mapa: {
    centro: 'Diarrea aguda: primero agua, después lo demás',
    ramas: [
      { titulo: 'Rehidratar', icono: 'Droplets', nodos: ['Un sobre en el agua exacta que dice el empaque', 'Sorbos después de cada deposición', 'Seguir comiendo'] },
      { titulo: 'Cinc', icono: 'ShieldCheck', nodos: ['Útil desde los seis meses donde hay desnutrición', 'Puede dar vómito'] },
      { titulo: 'Antidiarreicos', icono: 'Pill', nodos: ['Loperamida: personas adultas, dos días', 'Racecadotrilo: beneficio pequeño en niños'] },
      { titulo: 'No frenar', icono: 'XCircle', nodos: ['Sangre o fiebre alta', 'Diarrea después de un antibiótico', 'Niños pequeños'] },
    ],
  },
  secciones: [
    {
      titulo: 'La puerta que la infección no cierra',
      parrafos: [
        'Dejas el sobre de Yurany sobre la mesa y dibujas una puerta en el tablero. Vas a explicarle por qué el suero no es agua con sabor a medicina.',
        'En una diarrea infecciosa el intestino hace dos cosas al tiempo: bota agua con sales y deja de absorber la sal como lo hacía. Con la sal se queda el agua. Si la persona bebe agua sola, buena parte sigue derecho.',
        'Hay una puerta que resiste. Se llama **SGLT1** y solo se abre cuando el sodio llega acompañado de glucosa. La toxina del cólera, que daña casi todo lo demás, no logra cerrarla [1]. Entra la glucosa, entra el sodio y el agua va detrás. **La diarrea continúa y, aun así, la persona se hidrata.**',
        'Aquí hay que ser francos con el salón: el suero no para la diarrea. Quien espera eso lo abandona al segundo vaso. Lo que hace es que la niña no se seque mientras el cuerpo elimina el virus.',
      ],
    },
    {
      titulo: 'Una receta sin espacio para el ojímetro',
      parrafos: [
        'La mezcla que se recomienda tiene setenta y cinco milimoles de sodio y setenta y cinco de glucosa por litro. Uno a uno. Lleva además potasio, cloruro y citrato, y en total suma doscientos cuarenta y cinco miliosmoles [1].',
        'Antes no era así. La fórmula vieja llegaba a trescientos once. Se bajó porque preocupaba que subiera demasiado el sodio en la sangre. Los estudios en niños mostraron que con la nueva la diarrea dura un poco menos y la deposición es menos abundante [3]. Menos concentrado funcionó mejor.',
        'Ahora vuelve al vaso de Yurany. El sobre era para un litro y el vaso es de un cuarto. **La mezcla quedó cuatro veces más fuerte.** Son trescientos milimoles de sodio y casi mil miliosmoles: tres veces la concentración de la sangre. Cuando algo así cae al intestino, el agua no entra al cuerpo. Sale de él. De ahí más deposiciones, y de ahí la sed.',
        'Yurany se tapa la boca. «O sea que yo la estaba secando». Le dices que hizo lo que haría cualquiera a quien nunca le explicaron el número del empaque. Hay sobres de distintos tamaños. **Lo primero que se lee es para cuánta agua es ese sobre**, y se usa toda.',
      ],
    },
    {
      titulo: 'Cinc y racecadotrilo: dos ayudas discutidas',
      parrafos: [
        'Una enfermera pregunta por el cinc. Hace bien. En niños mayores de seis meses acorta la diarrea alrededor de medio día, y en niños con desnutrición cerca de un día entero [4]. En bebés menores de esa edad no se ha visto beneficio. Tampoco parece aportar en niños bien alimentados. Y molesta: más niños vomitan. Si aparece vómito, ya sabes por dónde empezar a preguntar.',
        'Otra persona nombra el **racecadotrilo**. Su idea es elegante. El intestino fabrica unas sustancias propias, las encefalinas, que frenan la secreción de agua. El fármaco evita que se destruyan. Sale menos agua, y el intestino se sigue moviendo.',
        'Con una idea tan buena se esperaría un gran resultado, y no llegó. La guía europea de 2014 lo incluía entre las opciones para niños [5]. Cinco años después, una revisión juntó siete estudios con más de mil cien niños y encontró **poco beneficio, insuficiente para usarlo de rutina** [6].',
        'Entre las dos, pesa más la segunda: es posterior y miró con más rigor. Si alguien trae una fórmula, no le dices que es un error. Le dices que no reemplaza el suero, y que si el dinero alcanza para una sola cosa, compre los sobres.',
      ],
    },
    {
      titulo: 'Loperamida: para quién sí',
      parrafos: [
        'En la última fila está Eladio, que maneja un camión de madera por la vía a Medellín. No vino por los niños. «A mí me coge eso en carretera y no hay dónde parar. ¿Me tomo la pastillita o no?».',
        'La **loperamida** es un opioide que casi no sale del intestino. Frena el movimiento y da tiempo para absorber agua. En una persona adulta con una diarrea que empezó hoy, sin sangre ni fiebre, puede usarse. Dos tabletas al comienzo y una después de cada deposición líquida. No más de dos días.',
        'El tope diario depende de dónde leas. La ficha europea, la que resume nuestro vademécum, llega a dieciséis miligramos. En Estados Unidos la dosis habitual es de ocho [7]. Para Eladio, con venta libre y sin control médico, el número prudente es el menor: **cuatro tabletas al día**. Si no le alcanza, el problema ya no es de tabletas.',
        'Le das tres razones para no tomarla: sangre, fiebre alta o un antibiótico en las últimas semanas. En las tres puede haber una infección que lesiona la pared del colon. Frenarlo la deja encerrada con sus toxinas. Y le vendes también los sobres, porque manejar deshidratado es otra manera de salirse de la vía.',
      ],
    },
    {
      titulo: 'Loperamida: para quién no',
      parrafos: [
        'Yurany hace la pregunta que todos estaban pensando. «¿Y si a los niños les doy la mitad?». La respuesta tiene cifras.',
        'Una revisión reunió los estudios de loperamida en menores de doce años. La diarrea duró casi un día menos. Pero entre quienes la recibieron hubo **ocho casos de letargo, parálisis del intestino o muerte** entre novecientos veintisiete. Con placebo, ninguno. Todos los afectados tenían menos de tres años [8]. Los autores concluyeron que en niños tan pequeños, desnutridos, deshidratados o con sangre, el daño pesa más que la ayuda, incluso con dosis bajas. La ficha europea va más allá: antes de los doce años, no.',
        'Hay un peligro más, y es de personas adultas. En dosis normales la loperamida no llega al cerebro ni al corazón en cantidad importante. En dosis enormes, sí. Hay quien se toma decenas de tabletas para calmar la abstinencia de otros opioides, o por una diarrea que no cede. Una mujer de treinta y tres años se desmayó después de tomar cerca de cien. Su **QT** corregido medía seiscientos cuarenta y siete milisegundos [7].',
        'Para ti eso se traduce en mirar cuánto compra alguien. Una caja para un viaje es normal. Tres cajas por semana son una conversación en privado, sin regaño: esa persona puede tener una adicción o una enfermedad del intestino que nadie ha estudiado.',
      ],
    },
    {
      titulo: 'Un mensaje de voz el martes',
      parrafos: [
        '«Profe, soy Yurany, la del salón». Se oyen niños de fondo. «Le cuento que compré una jarra de litro y le puse una cinta donde va el agua. El domingo se me enfermó Kevin y le hice el suero como usted dijo. Le sabía a lágrimas, así dice él. Pero se lo tomó a sorbos, y no le dio esa sed de Sofi. Hoy ya está comiendo plátano».',
        'En el mensaje hay una buena regla escondida: el suero bien hecho **sabe a lágrima**, no a mar. Si sabe muy salado, se bota y se prepara otra vez.',
        'Al final ella pregunta: «¿Y el que sobró?». Le contestas que se guarda tapado y se bota al día siguiente. Le recuerdas las señales para no esperar en casa: sangre, mucho sueño, ojos hundidos, llanto sin lágrimas, que no reciba el suero. La solución que Yurany dejó de dar cuatro veces más fuerte es la misma que ha reducido las muertes de niños en medio mundo [1]. Solo faltaba el agua.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La fórmula vieja y la que se recomienda',
      alt: 'Tabla que compara sodio, glucosa, cloruro, potasio, citrato y osmolaridad de la solución antigua y la de baja osmolaridad.',
      columnas: ['Componente (mmol/L)', 'Antigua', 'Baja osmolaridad'],
      filas: [
        ['Sodio', '90', '75'],
        ['Glucosa', '111', '75'],
        ['Cloruro', '80', '65'],
        ['Potasio', '20', '20'],
        ['Citrato', '10', '10'],
        ['Total', '311', '245'],
      ],
      nota: 'Una de las fuentes escribe 60 de cloruro en la fórmula nueva. Con 65 la suma da 245 y las cargas quedan en equilibrio.',
      fuente: 'Binder et al., 2014; Zubairi et al., 2024.',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'El mismo sobre de un litro en distinta agua',
      alt: 'Gráfico de barras: en un litro queda en 245 miliosmoles por litro, en medio litro en 490 y en un vaso de 250 mililitros en 980.',
      eje: 'Osmolaridad de la mezcla, mOsm/L',
      barras: [
        { etiqueta: 'En 1 litro', valor: 245, rotulo: '245', tono: 'bien' },
        { etiqueta: 'En medio litro', valor: 490, rotulo: '490', tono: 'alerta' },
        { etiqueta: 'En un vaso de 250 mL', valor: 980, rotulo: '980', tono: 'alto' },
      ],
      nota: 'La sangre tiene cerca de 290. Todo lo que pase de ahí jala agua hacia el intestino.',
      fuente: 'Cálculo propio con la composición de Binder et al., 2014.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Me piden loperamida: ¿qué pregunto?',
      alt: 'Flujo de tres preguntas antes de entregar loperamida: edad, señales de alarma y tiempo de evolución.',
      preguntas: [
        { pregunta: '¿Es para alguien menor de 12 años?', respuestas: [
          { cuando: 'Sí', hacer: 'No se entrega. Suero oral y revisar señales de alarma.', tono: 'alto' },
          { cuando: 'No', hacer: 'Seguir.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Hay sangre, fiebre alta, dolor intenso o un antibiótico reciente?', respuestas: [
          { cuando: 'Sí', hacer: 'No se entrega. Consulta médica hoy.', tono: 'alto' },
          { cuando: 'No', hacer: 'Seguir.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Lleva más de dos días o ya la ha comprado varias veces?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir: hay que buscar la causa.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Se puede usar hasta por dos días, con suero oral.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con el vademécum de Edvanta; Li et al., 2007.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'Si solo alcanza para una cosa',
      texto: 'Que sean los sobres de suero. El antidiarreico cambia cuántas veces se va al baño. El suero cambia si la persona termina hospitalizada.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un papá dice: «Le di suero toda la mañana y sigue con diarrea, entonces no sirve». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que cambie de marca, porque algunas no detienen la diarrea', correcta: false, retro: 'Ninguna la detiene. Ese no es su trabajo.' },
        { texto: 'Que el suero repone lo que pierde, y la diarrea para sola', correcta: true, retro: 'Exacto. Si orina y está despierto, el suero está funcionando.' },
        { texto: 'Que le dé agua pura, que hidrata igual y no sabe mal', correcta: false, retro: 'Sin sodio y glucosa juntos la puerta no se abre, y se pierden sales que el agua no repone.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer de 34 años, sana, tiene diarrea líquida desde esta mañana. No hay sangre ni fiebre y viaja en bus esta tarde. ¿Qué haces?',
      opciones: [
        { texto: 'Loperamida por dos días como máximo, y suero oral', correcta: true, retro: 'Correcto. Es la situación para la que sirve: persona adulta, cuadro reciente y sin alarmas.' },
        { texto: 'Un antibiótico, para que llegue sin diarrea a su destino', correcta: false, retro: 'La mayoría de estos cuadros no lo necesita, y nadie la ha valorado.' },
        { texto: 'Nada de loperamida, porque frena la salida del virus', correcta: false, retro: 'Ese temor aplica a la diarrea con sangre o fiebre. Aquí se puede usar por poco tiempo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Ten a la mano la ficha de la loperamida',
      texto: 'Dosis, edades, interacciones y lo que se ha descrito en el corazón con dosis muy altas.',
      boton: 'Consultar loperamida', ruta: '/vademecum/loperamida',
    },
    {
      titulo: 'Atiende una diarrea en el mostrador',
      texto: 'Pregunta, decide y revisa si tu recomendación protege a la persona o solo le quita el síntoma.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/diarrea-aguda',
    },
  ],
  ejemploResuelto: {
    titulo: 'Corregir una mezcla a medio camino',
    enunciado: 'Una mamá te llama. Echó un sobre para un litro en una botella de 500 mL. El niño aún no ha tomado nada. Quiere saber si la bota.',
    pasos: [
      { titulo: 'Cuánta agua faltó', accion: '1000 − 500 = 500 mL.', porque: 'El sobre trae la cantidad exacta para un litro, ni más ni menos.' },
      { titulo: 'Cómo quedó', accion: '1000 ÷ 500 = 2: está al doble. Sodio 75 × 2 = 150 mmol/L; total 245 × 2 = 490.', porque: 'La misma sal y el mismo azúcar en la mitad del agua.' },
      { titulo: 'Compara', accion: '490 es mucho más que los 290 de la sangre.', porque: 'Esa mezcla sacaría agua hacia el intestino en vez de llevarla al cuerpo.' },
      { titulo: 'Corrige', accion: 'Que pase todo a una jarra y agregue otros 500 mL de agua potable. No agrega nada más.', porque: 'Con el litro completo, vuelve a 75 de sodio y 245 en total.' },
      { titulo: 'Comprueba con ella', accion: 'Le pides que lo pruebe: debe saber a lágrima. Y que te cuente cómo lo hará mañana.', porque: 'Si lo repite con sus palabras, sabes que quedó claro.' },
    ],
    conclusion: 'No había que botar nada. Faltaba medio litro de agua, y nadie le había dicho que ese número era el más importante del sobre.',
  },
  practica: {
    titulo: 'La cuenta de Eladio', objetivo: 3,
    enunciado: 'Eladio te escribe desde un parqueadero en la carretera. Compró loperamida de 2 mg. Se tomó dos tabletas a las seis de la mañana. Desde entonces ha ido al baño cinco veces y se tomó una tableta después de cada una. Son las cuatro de la tarde. No ha visto sangre, pero siente escalofrío. Ha tomado dos gaseosas y un café.',
    preguntas: [
      '¿Cuántos miligramos lleva hoy?',
      '¿Cómo queda frente a los dos límites que conoces?',
      '¿Qué le dices que haga?',
    ],
    pistas: [
      'Suma las dos del comienzo y las cinco siguientes.',
      'Uno es 8 mg y el otro 16 mg.',
      'El escalofrío puede ser fiebre. Mira también lo que ha bebido.',
    ],
    solucion: [
      'Son 2 + 5 = 7 tabletas. 7 × 2 = 14 mg.',
      'Pasó de los 8 mg que se usan sin supervisión y está cerca de los 16 mg de la ficha europea.',
      'Que no tome más loperamida. El escalofrío sugiere fiebre, y con fiebre no se frena el intestino.',
      'Que no siga manejando y que lo valoren hoy. Mientras llega, suero oral a sorbos: ni la gaseosa ni el café reponen sales.',
    ],
  },
  caso: {
    titulo: 'La diarrea que llegó con el antibiótico', objetivo: 4,
    contexto: 'Ninfa, de 69 años, terminó hace una semana diez días de clindamicina por una infección de muela. Desde hace tres días hace diez deposiciones líquidas diarias, con olor muy fuerte. Tiene cólico y 38,6 °C. Su vecina le recomendó loperamida «de la buena» y viene por dos cajas.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Venderle una caja, con el límite de cuatro tabletas al día', correcta: false, retro: 'El límite no la protege. Con fiebre y antibiótico reciente, el riesgo está en frenar el colon, no en la cantidad.' },
      { texto: 'No venderla y remitirla hoy, contando lo del antibiótico', correcta: true, retro: 'Correcto. Puede ser una colitis por Clostridioides difficile. La loperamida está contraindicada en ella, y el diagnóstico cambia el tratamiento.' },
      { texto: 'Cambiarla por racecadotrilo, que no frena el intestino', correcta: false, retro: 'Es un buen razonamiento sobre el mecanismo, y se queda corto. Lo que falta es un diagnóstico, no otro antidiarreico.' },
      { texto: 'Recomendarle suero oral y que espere otros tres días', correcta: false, retro: 'El suero está bien. Esperar no: tiene fiebre, 69 años y diez deposiciones diarias.' },
    ],
  },
  errores: [
    { error: 'Preparar el suero «cargadito» para que haga más efecto.', correccion: 'Con menos agua queda tan concentrado que saca agua del cuerpo. Se usa toda la que dice el empaque.' },
    { error: 'Dar media tableta de loperamida a un niño pequeño.', correccion: 'En menores de tres años hubo letargo, parálisis intestinal y muertes. Se da suero y se vigila.' },
    { error: 'Reemplazar el suero con gaseosa o bebida deportiva.', correccion: 'Tienen otra proporción de azúcar y sal. La puerta del intestino necesita las dos en cantidades parecidas.' },
    { error: 'Vender loperamida sin preguntar por sangre, fiebre o antibióticos.', correccion: 'Son tres preguntas de diez segundos. Con un sí, no se entrega.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el suero oral hidrata aunque siga la diarrea?', respuesta: 'Porque el transportador que mete juntos sodio y glucosa sigue funcionando durante la infección, y el agua entra detrás de ellos.' },
    { objetivo: 2, pregunta: 'Un sobre para un litro se disuelve en 250 mL. ¿Cuántas veces más concentrado queda y qué produce?', respuesta: 'Cuatro veces. El intestino recibe un líquido mucho más concentrado que la sangre y le saca agua al cuerpo: más diarrea y más sed.' },
    { objetivo: 3, pregunta: '¿Cómo toma loperamida una persona adulta y por cuánto tiempo?', respuesta: 'Dos tabletas de 2 mg al comienzo y una después de cada deposición líquida, hasta por dos días. Sin supervisión conviene no pasar de 8 mg diarios.' },
    { objetivo: 4, pregunta: '¿A quién no se le entrega loperamida?', respuesta: 'A menores de doce años, a quien tiene sangre o fiebre alta y a quien usó antibióticos hace poco, porque puede tener una colitis infecciosa.' },
    { objetivo: 4, pregunta: '¿Qué puede haber detrás de alguien que compra varias cajas de loperamida por semana?', respuesta: 'Una diarrea sin diagnóstico o un uso de dosis enormes para calmar la abstinencia de otros opioides, con riesgo de arritmia. Se conversa en privado y se remite.' },
  ],
  resumen: [
    'El suero oral no detiene la diarrea: evita la deshidratación, porque el sodio y la glucosa entran juntos y arrastran agua.',
    'El sobre va en toda el agua que dice el empaque. Con menos, queda tan fuerte que deshidrata.',
    'El cinc sirve sobre todo donde hay desnutrición; el racecadotrilo aporta poco y no reemplaza el suero.',
    'La loperamida es para personas adultas, por dos días, sin sangre, fiebre ni antibiótico reciente.',
    'En niños pequeños la loperamida ha causado letargo, parálisis intestinal y muertes; en dosis enormes, arritmias.',
  ],
  referencias: [BINDER, ABDELHAKIM, ZUBAIRI, LAZZERINI, ESPGHAN, LIANG, RAWALA, LI, ARNOLD],
  keywords: ['suero oral', 'sales de rehidratación oral', 'loperamida', 'racecadotrilo', 'diarrea aguda', 'cinc en la diarrea', 'osmolaridad', 'rotavirus'],
};
