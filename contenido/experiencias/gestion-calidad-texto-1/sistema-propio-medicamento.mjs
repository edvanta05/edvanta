/**
 * Fuentes abiertas el 22 y 23-dic-2026.
 *
 * Texto completo de las partes citadas: Resolución 1160 de 2016 (Anexo 1, numerales 1.2, 1.3, 2.1,
 * 8.9, 9.6, 14.8, 14.9, 14.11, 14.12, 14.14, 17.14, 17.15 y 17.17), OMS TRS 986 Anexo 2 (1.1), ICH Q9(R1) (sección 7),
 * ICH Q8(R2) (sección 2 y glosario), alerta de la OMS del 23-ene-2023 y Khuluza 2016.
 * Soleman 2024: resumen y discusión. Solo el resumen: Wax 1995 y Prawira 2025.
 * Ajmal 2020: resumen y pie de la figura.
 *
 * La Resolución 1160 rige a quien fabrica medicamentos. Por eso el caso es un laboratorio y no un
 * servicio que hace preparaciones magistrales, que tiene otras reglas (Unidad 2).
 *
 * La cifra de la OMS es la de enero de 2023: más de 300 muertes en tres países. Wax cuenta 105
 * muertes por el elixir de 1937; la clase anterior del curso decía «más de cien».
 *
 * Cálculo rehecho: probabilidad de ver al menos una unidad defectuosa con 1 % de defectos,
 * 1 − 0,99^n: n = 20, 18,2 %; 60, 45,3 %; 150, 77,9 %; 300, 95,1 %. Supone unidades al azar e
 * independientes. No vale para una contaminación repartida por todo el lote: esa se ve con una
 * sola muestra, si se busca. La clase separa las dos situaciones.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Calidad del medicamento: por qué la industria farmacéutica requiere un sistema propio',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Si compras unos zapatos y salen malos, los devuelves. Con un jarabe no funciona así, y en esa diferencia está la clase de hoy. Vamos a entrar a un laboratorio pequeño de Santa Marta el día en que le ofrecen una materia prima más barata, con papeles en regla y aspecto impecable. De lo que decidan depende gente que nunca va a saber que hubo una decisión.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué un medicamento necesita controles que otros productos no tienen, y que uses esas razones para aceptar o rechazar un material.',
  gancho: {
    titulo: 'Un líquido sin color',
    texto: 'Laboratorio de jarabes, Santa Marta. Jaime, de compras, trae una buena noticia: un distribuidor nuevo vende el propilenglicol, el disolvente que usan en casi todo, un treinta por ciento más barato. Viene en tambores nuevos, bien sellados, con certificado de análisis. El líquido es transparente y espeso, como debe ser. Viviana, jefe de control de calidad, lee el certificado dos veces. Trae pureza, densidad y contenido de agua. Hay algo que no trae, y se da cuenta por lo que falta: nadie dice si buscaron dietilenglicol. Jaime pregunta qué es eso. Producción pregunta a qué hora puede empezar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Persona de bata blanca lee con atención el empaque de un medicamento frente a un estante iluminado.',
      pie: 'Se puede leer la caja, revisar el sello y mirar el color. Lo que hay dentro de la fórmula se le cree a quien la fabricó.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/cristales-de-oxalato-en-un-rinon.webp', ancho: 800, alto: 600,
      alt: 'Tejido de riñón al microscopio con luz polarizada, casi negro. Sobre él brillan varios puntos blancos de formas irregulares.',
      pie: 'Un pedazo de riñón visto con una luz especial que hace brillar los cristales. Los puntos blancos son oxalato de calcio. Es de un hombre de 49 años que tomaba a diario un remedio tradicional. Los autores sospecharon que tenía etilenglicol o dietilenglicol como disolvente, pero no lo analizaron. No es un caso de los jarabes contaminados: muestra el tipo de huella que pueden dejar estos disolventes [8].',
      credito: { fuente: 'Ajmal MS, Awosika-Olumo A, Raghavan R. Cureus. 2020;12(2):e6950, figura 3', url: 'https://doi.org/10.7759/cureus.6950', licencia: 'CC BY 3.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tabletas-falsificadas-junto-a-las-originales.webp', ancho: 710, alto: 425,
      alt: 'A la izquierda, una tira original de tres tabletas y dos tabletas con el nombre de la marca grabado. A la derecha, una tira casi igual, con otras fechas, y dos tipos distintos de tabletas: unas grabadas con UCL y otras lisas.',
      pie: 'A la izquierda, un antimalárico auténtico de Malaui. A la derecha, el falsificado que apareció en la misma caja. La tira se parece mucho, pero trae otras fechas. Al abrirla había dos clases de tabletas, unas grabadas con las letras UCL y otras lisas. Se compró a un vendedor ilegal de la calle. Fue una de 28 muestras, así que no dice qué tan común es en otro lugar [10].',
      credito: { fuente: 'Khuluza F, Kigera S, Jähnke RWO, et al. Malar J. 2016;15:215, figura 1', url: 'https://doi.org/10.1186/s12936-016-1259-9', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/placas-que-revelan-otro-principio-activo.webp', ancho: 710, alto: 268,
      alt: 'Cuatro placas de cromatografía, dos verdes y dos amarillas, con filas de manchas oscuras. Las manchas de las columnas X e Y quedan a una altura distinta de las del medicamento original.',
      pie: 'Las mismas tabletas, analizadas con cromatografía en capa delgada. Cada sustancia sube hasta una altura propia y deja una mancha. Si X e Y fueran el medicamento que decía la caja, sus manchas estarían a la altura de N, el original. No lo están. Una resultó ser paracetamol y la otra, trimetoprim con sulfametoxazol. Un equipo sencillo lo mostró, y otro más preciso lo confirmó [10].',
      credito: { fuente: 'Khuluza F, Kigera S, Jähnke RWO, et al. Malar J. 2016;15:215, figura 2', url: 'https://doi.org/10.1186/s12936-016-1259-9', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en lo último que compraste. ¿Qué revisaste antes de pagar? ¿Podrías hacer lo mismo con una tableta?',
      respuesta: 'Con ropa o fruta tocas, hueles, pruebas y comparas. Con una tableta solo puedes leer la caja. No sabes si tiene la dosis, si es la sustancia correcta ni si se va a disolver.',
    },
    {
      pregunta: '¿Te bastaría un certificado de análisis para usar un material en un medicamento?',
      respuesta: 'Depende de quién lo firma, de si se comprobó que sus resultados son confiables y de qué analizó. El de Santa Marta es verdadero, y aun así deja por fuera la pregunta más peligrosa.',
    },
  ],
  objetivos: [
    'Explicar qué hace distinto a un medicamento frente a otros productos de consumo.',
    'Describir cómo un excipiente contaminado llega a un paciente y en qué puntos se puede detener.',
    'Reconocer por qué analizar muestras del producto terminado no garantiza la calidad del lote.',
    'Decidir si un material se recibe, se retiene o se rechaza con las exigencias de la norma colombiana.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Protección del paciente', definicion: 'El punto de partida de todo el sistema. La guía ICH Q9 la considera de importancia primordial entre todos los que tienen algo que ver con un medicamento [1].' },
    { icono: 'Beaker', termino: 'Excipiente', definicion: 'Lo que acompaña al principio activo en la fórmula: disolventes, espesantes, colorantes, rellenos. No se escoge por su efecto, pero la persona también se lo toma.' },
    { icono: 'FileCheck', termino: 'Certificado de análisis', definicion: 'Documento con los resultados de un lote. En Colombia, un fabricante puede aceptar el del proveedor en vez de repetir las pruebas si comprobó que es confiable. La prueba de identidad se sigue exigiendo [2].' },
    { icono: 'Search', termino: 'Prueba de identidad', definicion: 'La que responde si el contenido es lo que dice la etiqueta. Es distinta de la pureza: un material puede ser muy puro y ser otra cosa.' },
    { icono: 'Route', termino: 'Trazabilidad', definicion: 'Poder reconstruir la historia completa de un lote con sus registros, desde la materia prima hasta quién lo recibió [2].' },
  ],
  mapa: {
    centro: 'Por qué un sistema propio',
    ramas: [
      { titulo: 'Quien lo usa no puede juzgarlo', icono: 'Eye', nodos: ['No se ve la dosis', 'No se ve el error', 'Suele estar enfermo'] },
      { titulo: 'El daño no se devuelve', icono: 'AlertTriangle', nodos: ['1937: sulfanilamida', '2022: jarabes contaminados'] },
      { titulo: 'La muestra no alcanza', icono: 'TestTube', nodos: ['Destruye lo que analiza', 'Solo halla lo que busca', 'Se le escapa lo poco frecuente'] },
      { titulo: 'Lo que agrega el sistema', icono: 'ShieldCheck', nodos: ['Proveedor aprobado', 'Identidad comprobada', 'Liberación por lote', 'Retiro del mercado'] },
      { titulo: 'También después de vender', icono: 'Truck', nodos: ['Cadena de distribución', 'Falsificados', 'Quejas'] },
    ],
  },
  secciones: [
    {
      titulo: 'La persona que no puede revisar',
      parrafos: [
        'Un niño con fiebre recibe una cucharada de jarabe. Su mamá miró la fecha, el sello y el dibujo de la caja. No tiene cómo saber si adentro está la cantidad correcta de medicamento, ni qué disolvente usaron. Si algo está mal, tampoco lo va a notar enseguida. Va a pensar que la fiebre no cede.',
        'Esa es la primera diferencia. En casi todos los productos, quien compra es también el último control. En un medicamento, ese control no existe. Y quien lo toma suele estar enfermo, ser muy pequeño, tener mucha edad o estar embarazada.',
        'Por eso la carga se pone del otro lado. En Colombia, el fabricante asume la responsabilidad de que el medicamento sirva para su uso, cumpla su registro sanitario y no ponga a nadie en riesgo por fallas de seguridad, calidad o eficacia [2]. La OMS lo plantea casi con las mismas palabras [3]. Fíjate en que son tres condiciones a la vez. Un producto que cumple el papel y daña a la persona no pasó.',
      ],
    },
    {
      titulo: 'Un error que ya se repitió demasiado',
      parrafos: [
        'Viviana conoce la historia y por eso leyó el certificado dos veces. El dietilenglicol se usa en anticongelantes y líquidos de frenos. Es transparente, espeso y dulce, parecido al propilenglicol y a la glicerina, y más barato. En el cuerpo se transforma en sustancias que dañan el riñón [4].',
        'En 1937 mató a ciento cinco personas que tomaron un elixir de sulfanilamida [5]. Uno creería que con eso bastó. Una revisión de los casos en niños encontró episodios en Haití, Bangladés, Nigeria e India, muchos con jarabes de paracetamol [4]. En agosto de 2022, Indonesia vio llegar a sus hospitales a muchos niños con el riñón dañado. Los jarabes estaban contaminados [6].',
        'En enero de 2023, la Organización Mundial de la Salud hizo un llamado urgente. En cuatro meses, al menos siete países habían reportado jarabes contaminados o sospechosos. En tres de ellos se contaban más de trescientas muertes, casi todas de niños menores de cinco años [7].',
        'Lo que más enseña es el camino. El contaminante no suele entrar por el principio activo, que todo el mundo vigila. Entra por el disolvente, ese material de fondo que nadie discute. El laboratorio que lo compra puede no saber lo que tiene. Entre el fabricante y el jarabe puede haber dos o tres intermediarios, y en cada paso se cambia la etiqueta o se pierde un papel. Por eso la OMS les pidió a los fabricantes dos cosas concretas: comprar excipientes de grado farmacéutico a proveedores calificados y analizarlos al recibirlos, antes de usarlos [8].',
      ],
    },
    {
      titulo: 'Lo que una muestra no te puede decir',
      parrafos: [
        'Jaime propone algo razonable: comprar el propilenglicol, fabricar el jarabe y analizarlo al final. Si algo está mal, se bota. Suena bien y tiene dos huecos.',
        'El primero es que un análisis solo encuentra lo que busca. Si la prueba mide la pureza y nadie pide dietilenglicol, el resultado no dirá «ojo con esto». Dirá que cumple, porque eso le preguntaron.',
        'El segundo aparece con los defectos poco frecuentes, como un frasco mal tapado. Para analizar una unidad casi siempre hay que abrirla o destruirla, así que se toman pocas. Supón que uno de cada cien frascos de un lote está mal. Si revisas veinte al azar, en ocho de cada diez intentos no verás ninguno malo. No porque trabajes mal, sino porque la cuenta es así.',
        'La guía ICH Q8, sobre el desarrollo de medicamentos, lo resume en una idea que vas a usar toda la vida: la calidad no se le pone al producto analizándolo. Se construye desde el diseño [9]. El análisis final es necesario, pero confirma. No repara. Si el disolvente entró contaminado, ningún resultado posterior lo va a limpiar.',
      ],
    },
    {
      titulo: 'Qué tiene este sistema que otros no',
      parrafos: [
        'Una fábrica de zapatos también puede tener un buen sistema de calidad. Las ideas generales, como organizar procesos o escuchar al cliente, sirven para las dos. Lo que cambia es que en los medicamentos hay controles que no dependen de que la empresa los considere convenientes. Los exige la norma.',
        'Mira algunos de la Resolución 1160 desde el puerto donde descargan los tambores. Las materias primas se compran solo a fabricantes aprobados, y aprobar a un proveedor pide revisar su historia y la naturaleza de lo que vende. A lo que llega se le asegura la identidad, tambor por tambor. Y ningún material se libera hasta que control de calidad comprueba que cumple [2].',
        'Adentro sigue igual. Quien dirige producción no puede ser quien dirige control de calidad: son dos cargos independientes, para que el afán de uno no decida por el otro. Una persona autorizada certifica cada lote antes de que se venda. Los registros permiten reconstruir su historia. Y si algo sale mal, tiene que existir la manera de retirarlo del mercado [2].',
        'Ninguna de esas reglas es burocracia suelta. Cada una tapa un agujero por el que alguna vez se coló algo. Cuando una te parezca exagerada, prueba a preguntarte qué pasó para que la escribieran.',
      ],
    },
    {
      titulo: 'El sistema no termina en la puerta',
      parrafos: [
        'El medicamento sale del laboratorio y pasa por bodegas, camiones, droguerías y servicios farmacéuticos. Ahí aparece otro riesgo que los zapatos también tienen, pero con consecuencias muy distintas: la falsificación. Un bolso falso engaña. Un antimalárico falso deja a una persona con malaria.',
        'En Malaui, un equipo recogió veintiocho muestras de un mismo tratamiento. En una de ellas, las tabletas no tenían nada de lo que decía la caja: eran paracetamol y un antibiótico [10]. La tira de papel se parecía a la original. La diferencia estaba en las fechas y en lo que traían grabado las tabletas.',
        'Por eso la norma pide el compromiso de proveedores y distribuidores, no solo el de la planta [2]. Y por eso tu servicio, por pequeño que sea, es parte de este sistema. Comprar a quien está autorizado, comparar lote y fecha con la factura, separar lo que no cuadra y reportarlo son controles de calidad del medicamento, aunque los hagas en un mostrador.',
      ],
    },
    {
      titulo: 'La respuesta de Viviana',
      parrafos: [
        'Viviana no aceptó los tambores, y tampoco acusó a nadie. Le escribió al distribuidor tres preguntas: quién fabricó el propilenglicol, en qué lote, y con qué método descartó el dietilenglicol y el etilenglicol. Mientras tanto, los tambores quedaron en cuarentena, separados y marcados.',
        'El distribuidor tardó seis días. Contestó que le compraba a otro intermediario y que no conocía al fabricante. Con esa respuesta terminó la conversación. La norma pide evaluar al proveedor antes de incluirlo en la lista de los aprobados [2], y no se puede evaluar a alguien que nadie sabe quién es. Los tambores se devolvieron cerrados.',
        'Jaime perdió su ahorro del treinta por ciento. Nunca vamos a saber si ese propilenglicol estaba contaminado, y eso es lo raro de este trabajo. Cuando sale bien no pasa nada, y nadie da las gracias. En Santa Marta, esa semana, muchos niños tomaron su jarabe y se les bajó la fiebre.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Probabilidad de ver al menos un frasco malo cuando hay uno de cada cien',
      alt: 'Revisando 20 frascos la probabilidad de ver uno malo es del 18 %; con 60, del 45 %; con 150, del 78 %, y con 300, del 95 %.',
      eje: 'Porcentaje de veces en que la muestra incluye al menos una unidad defectuosa.',
      barras: [
        { etiqueta: '20 frascos', valor: 18.2, rotulo: '18 %', tono: 'alto' },
        { etiqueta: '60 frascos', valor: 45.3, rotulo: '45 %', tono: 'alerta' },
        { etiqueta: '150 frascos', valor: 77.9, rotulo: '78 %', tono: 'alerta' },
        { etiqueta: '300 frascos', valor: 95.1, rotulo: '95 %', tono: 'bien' },
      ],
      nota: 'Vale para defectos sueltos, como una tapa floja. Un disolvente contaminado está repartido en todo el tambor: basta una muestra, pero hay que pedir la prueba que lo busca.',
      fuente: 'cálculo nuestro: 1 − 0,99 elevado al número de frascos, con frascos tomados al azar.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'De la diferencia al control',
      alt: 'Cada rasgo propio del medicamento explica una exigencia: proveedor aprobado, identidad, independencia, certificación del lote, trazabilidad y retiro.',
      columnas: ['Lo que pasa con un medicamento', 'Lo que exige la norma colombiana', 'En Santa Marta'],
      filas: [
        ['El material puede no ser lo que dice', 'Proveedor aprobado e identidad del contenido de cada contenedor [2]', 'Preguntar quién fabricó y comprobar qué hay en el tambor'],
        ['El certificado puede callar algo', 'Aceptarlo solo si se comprobó que el proveedor es confiable [2]', 'Leer qué se analizó y qué no'],
        ['El afán puede ganarle al criterio', 'Producción y control de calidad con jefes independientes [2]', 'Producción espera. Decide Viviana'],
        ['La persona no puede juzgar el lote', 'Alguien autorizado certifica cada lote antes de venderlo [2]', 'Ningún jarabe sale sin esa firma'],
        ['El daño puede descubrirse tarde', 'Trazabilidad y retiro del mercado [2]', 'Saber qué lotes usaron cada tambor'],
      ],
      nota: 'Son algunos ejemplos de la norma, no la lista completa. La Unidad 2 la recorre en detalle.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Llega un tambor de propilenglicol',
      alt: 'Se comprueba que el fabricante esté aprobado, que el sello y la etiqueta coincidan, que el certificado incluya dietilenglicol y etilenglicol, y que la identidad sea conforme; si algo falla, se retiene o se rechaza.',
      preguntas: [
        { pregunta: '¿Se sabe quién lo fabricó y está aprobado?', respuestas: [
          { cuando: 'No', hacer: 'No se recibe para uso. Cuarentena y devolución.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Revisar sello, etiqueta, lote y pedido.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El sello está intacto y todo coincide?', respuestas: [
          { cuando: 'No', hacer: 'Registrar, avisar a control de calidad e investigar.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Leer el certificado completo.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay un resultado para dietilenglicol y etilenglicol?', respuestas: [
          { cuando: 'No', hacer: 'Pedirlo y analizarlo antes de liberar.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Hacer la prueba de identidad.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La identidad y lo demás son conformes?', respuestas: [
          { cuando: 'No', hacer: 'Rechazar y avisar al proveedor.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Control de calidad lo libera.', tono: 'bien' },
        ] },
      ],
      nota: 'Ejemplo nuestro. Sigue la Resolución 1160 [2] y el llamado de la OMS a comprar excipientes de grado farmacéutico a proveedores calificados y a probarlos al recibirlos [7].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Lee también lo que el certificado no dice',
      texto: 'Un certificado puede ser auténtico y estar incompleto. Antes de firmar, compara la lista de pruebas con los peligros conocidos de ese material. En los disolventes de los jarabes, el dietilenglicol y el etilenglicol van en la lista [7].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un laboratorio analiza con mucho cuidado el paracetamol de su jarabe y todo sale conforme. ¿Puede estar tranquilo con el riesgo de dietilenglicol?',
      opciones: [
        { texto: 'Sí, porque el principio activo es la parte que hace efecto.', correcta: false, retro: 'El efecto viene de ahí, pero la persona se toma todo el frasco. El contaminante suele llegar en el disolvente [4].' },
        { texto: 'No, porque el contaminante suele entrar por el disolvente.', correcta: true, retro: 'La glicerina y el propilenglicol son la puerta de entrada más conocida. Hay que analizarlos a ellos [4,7].' },
        { texto: 'Sí, siempre que el jarabe tenga el color y el olor de siempre.', correcta: false, retro: 'El dietilenglicol es transparente y no tiene olor. No se nota mirando ni oliendo [4].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Se revisan veinte frascos de un lote y los veinte están bien tapados. ¿Qué puedes afirmar?',
      opciones: [
        { texto: 'Que el lote no tiene frascos mal tapados.', correcta: false, retro: 'Con uno malo de cada cien, una muestra de veinte sale limpia en ocho de cada diez intentos.' },
        { texto: 'Que la muestra no sirve y hay que revisar el lote entero.', correcta: false, retro: 'Sirve, pero con un límite. Descarta un problema muy frecuente, no uno raro.' },
        { texto: 'Que no hay un problema masivo, pero puede haber defectos sueltos.', correcta: true, retro: 'Es lo que el dato permite decir. Lo demás tiene que venir de un proceso de tapado controlado.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 1,
      pregunta: 'Un amigo dice: «Todas las industrias tienen control de calidad. Ustedes exageran». ¿Cuál es tu mejor argumento?',
      opciones: [
        { texto: 'Que quien toma el medicamento no puede notar el error a tiempo.', correcta: true, retro: 'Ese es el centro. Como la persona no puede juzgar, los controles tienen que ocurrir antes, y por eso los exige la norma.' },
        { texto: 'Que los medicamentos son más costosos que otros productos.', correcta: false, retro: 'Hay medicamentos muy baratos y necesitan los mismos controles. No es cuestión de precio.' },
        { texto: 'Que los medicamentos se hacen con equipos más complicados.', correcta: false, retro: 'Un avión también. La razón no es la tecnología, es quién carga con el riesgo sin poder verlo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Comprueba la parte regulatoria', texto: 'Registro sanitario, responsabilidades y vigilancia. Un examen con explicación para ver qué tienes claro.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Conoce el registro sanitario por dentro', texto: 'El registro es el primer requisito que un medicamento tiene que cumplir. Aquí ves cómo se tramita ante el INVIMA.', boton: 'Ver el curso', ruta: '/curso-de-registro-sanitario-de-medicamentos-ante-el-invima' },
  ],
  ejemploResuelto: {
    titulo: 'Evaluar la oferta en una mañana',
    enunciado: 'La gerencia le pide a Viviana un concepto antes del mediodía. Tiene la cotización, el certificado de análisis y una foto de la etiqueta. El certificado trae pureza de 99,8 %, densidad y agua, con firma y número de lote. No nombra al fabricante, solo al distribuidor. ¿Cómo llega a su respuesta?',
    pasos: [
      { titulo: 'Pregunta quién lo hizo', accion: 'Encuentra que el papel identifica a quien vende, no a quien fabrica.', porque: 'La norma pide comprar a fabricantes aprobados y evaluar al proveedor antes de incluirlo en la lista [2]. Sin fabricante no hay a quién evaluar.' },
      { titulo: 'Lee el certificado contra los peligros', accion: 'Anota que no hay resultado para dietilenglicol ni etilenglicol.', porque: 'Una pureza de 99,8 % tranquiliza, pero depende del método. Si no puede distinguirlos, el número no responde esa pregunta.' },
      { titulo: 'Separa lo que falta de lo que está mal', accion: 'Escribe: «No hay prueba de contaminación. Hay falta de información sobre un peligro conocido».', porque: 'Acusar sin datos cierra la puerta. Decir qué falta permite que el distribuidor conteste.' },
      { titulo: 'Pesa las dos equivocaciones', accion: 'Si rechaza un material bueno, se pierde un ahorro. Si acepta uno malo, puede morir alguien.', porque: 'Los dos errores no cuestan lo mismo. La protección del paciente va primero [1].' },
      { titulo: 'Decide y pon condición', accion: 'Recomienda no recibir para uso y mantener al proveedor actual. Reabre el tema si llegan el fabricante, el certificado completo y la evaluación.', porque: 'Es una respuesta que se puede sostener frente a gerencia y deja claro qué la haría cambiar.' },
    ],
    conclusion: 'El concepto cabe en cinco líneas. No dice «no me gusta». Dice qué falta, por qué importa y qué tendría que pasar para aceptar.',
  },
  practica: {
    titulo: 'Tres tambores en el muelle', objetivo: [2, 4],
    enunciado: 'Una semana después llegan al mismo laboratorio tres tambores de glicerina de un fabricante aprobado hace años. El tambor A viene sellado, con el lote del certificado. El B viene sellado, pero su etiqueta tiene otro número de lote. El C tiene el sello roto y el lote correcto. El certificado, uno solo, incluye dietilenglicol y etilenglicol: conformes. Bodega propone tomar una muestra del A y liberar los tres.',
    preguntas: [
      '¿Qué haces con cada tambor?',
      '¿A cuáles cubre el certificado que llegó?',
      '¿Qué está suponiendo bodega sin darse cuenta?',
    ],
    pistas: [
      'El certificado tiene un número de lote. Compáralo con cada etiqueta.',
      'Un sello roto no prueba que cambiaron el contenido. Pero ¿puedes probar que no lo cambiaron?',
      'La norma pide asegurar la identidad de cada contenedor, no de cada pedido.',
    ],
    solucion: [
      '**Tambor A.** Queda en cuarentena, se muestrea y se le hacen las pruebas que correspondan. Si cumple, control de calidad lo libera.',
      '**Tambor B.** Es otro lote. Se trata por separado para muestreo, análisis y liberación, y necesita su propio certificado [2]. Mientras tanto, espera.',
      '**Tambor C.** El sello roto se registra, se avisa a control de calidad y se investiga [2]. El certificado describe lo que salió del fabricante, no lo que pudo pasar en el camino. Sin una explicación convincente, lo prudente es rechazarlo.',
      '**Lo que supone bodega.** Que tres tambores juntos son lo mismo. Así entra un contaminante: escondido detrás de un vecino que sí cumplía.',
    ],
  },
  caso: {
    titulo: 'El hospital llama', objetivo: [1, 4],
    contexto: 'Hay un pico de fiebre en la ciudad y el hospital infantil de Santa Marta pide jarabe con urgencia. Al laboratorio se le acabó el propilenglicol de siempre. Llegó uno del proveedor aprobado, pero el resultado de identidad y de dietilenglicol sale en tres días. El gerente propone fabricar ya: «Si el análisis sale mal, no vendemos el lote. ¿Cuál es el riesgo?».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que se fabrique y se venda, porque el proveedor está aprobado y los niños no pueden esperar tres días.', correcta: false, retro: 'La urgencia es real, y también lo era en los países donde los jarabes contaminados llegaron a los niños. Un proveedor aprobado no reemplaza la prueba de identidad [2].' },
      { texto: 'Que se espere el resultado para usarlo, y que hoy se busque con el hospital otra presentación o proveedor.', correcta: true, retro: 'La norma pide liberar el material antes de usarlo [2]. Y hay otra forma de responder a la urgencia: resolverla con un medicamento ya liberado, no con uno sin comprobar.' },
      { texto: 'Que se fabrique ahora y se guarde, porque un lote en bodega no le hace daño a nadie mientras se espera.', correcta: false, retro: 'Parece inofensivo. Pero mete un material sin liberar a la planta, a los equipos y a los registros, justo cuando hay más presión para dejarlo salir.' },
      { texto: 'Que se rechace el pedido del hospital y no se vuelva a fabricar jarabe hasta que pase el pico de fiebre.', correcta: false, retro: 'Tres días de espera no justifican retirarse. Un desabastecimiento también le hace daño a la gente.' },
    ],
  },
  errores: [
    { error: 'Vigilar el principio activo y dar por buenos los excipientes.', correccion: 'La persona se toma la fórmula completa. En los casos de dietilenglicol, el problema llegó con el disolvente [4,7].' },
    { error: 'Leer en un certificado solo si dice «cumple».', correccion: 'Lee qué se analizó, con qué lote y quién lo firma. Después pregúntate qué falta.' },
    { error: 'Creer que una pureza alta prueba la identidad.', correccion: 'Son dos preguntas distintas. La identidad de lo que llega se comprueba aparte [2].' },
    { error: 'Responder a la desconfianza con más análisis del producto final.', correccion: 'La muestra final confirma. La calidad se construye antes: en el diseño, en los materiales y en el proceso [9].' },
    { error: 'Pensar que el sistema termina cuando el camión sale.', correccion: 'Sigue en la bodega, en la droguería y en tu servicio. Separar y reportar lo sospechoso también es parte.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Di en una frase por qué un medicamento no puede depender de que el comprador lo revise.', respuesta: 'Porque quien lo toma no puede ver la dosis, la identidad ni la pureza, y cuando nota el error puede ser tarde.' },
    { objetivo: 2, pregunta: '¿Por qué el dietilenglicol termina en jarabes y no tanto en tabletas?', respuesta: 'Porque los jarabes usan disolventes como glicerina y propilenglicol, que se le parecen y son más costosos. Ahí ocurre la confusión o el fraude.' },
    { objetivo: 3, pregunta: 'Con un defecto en uno de cada cien frascos, ¿cuántos habría que revisar para verlo casi siempre?', respuesta: 'Unos trescientos, y aun así fallarías en uno de cada veinte intentos. Por eso no se confía solo en la muestra.' },
    { objetivo: 4, pregunta: 'Llega un material con certificado correcto y sello roto. ¿Qué haces?', respuesta: 'Lo retienes, lo registras, avisas a control de calidad e investigas. El certificado no cubre lo que pasó en el camino.' },
    { objetivo: 4, pregunta: '¿Un proveedor aprobado te libra de comprobar la identidad?', respuesta: 'No. La aprobación permite apoyarse en su certificado para otras pruebas si es confiable. La identidad se sigue comprobando.' },
  ],
  resumen: [
    'Quien usa un medicamento no puede juzgarlo. Por eso los controles van antes y los exige la norma.',
    'Los jarabes con dietilenglicol han matado desde 1937. El contaminante suele llegar con el disolvente.',
    'Un análisis encuentra lo que busca, y una muestra pequeña deja pasar lo poco frecuente. La calidad se construye desde el diseño.',
    'Proveedor aprobado, identidad, independencia, certificación de cada lote, trazabilidad y retiro: cada regla tapa un agujero conocido.',
    'Tu servicio farmacéutico es parte del mismo sistema.',
  ],
  referencias: [
    F.q9('Sección 1, introducción, y sección 7, definiciones'),
    F.res1160('Anexo 1, numerales 1.2, 1.3, 2.1, 8.9, 9.6, 14.8, 14.9, 14.11, 14.12, 14.14, 17.14, 17.15 y 17.17'),
    F.trs986('Numeral 1.1'),
    F.soleman,
    F.wax,
    F.prawira,
    F.oms2023,
    F.ajmal,
    F.q8('Sección 2'),
    F.khuluza,
  ],
  keywords: [
    'calidad del medicamento', 'sistema de calidad farmacéutico', 'dietilenglicol en jarabes', 'propilenglicol certificado de análisis',
    'prueba de identidad materia prima', 'aprobación de proveedores BPM', 'medicamentos falsificados', 'liberación de lote',
  ],
};
