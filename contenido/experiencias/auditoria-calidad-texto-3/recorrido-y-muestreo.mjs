/**
 * Clase 17. Recorrido de planta y técnicas de muestreo.
 *
 * Fuentes leídas: Resolución 1160 de 2016, Anexo 1, numerales 14.4, 14.5, 14.13, 15.1, 15.45,
 * 15.47, 16.26, 16.27 y 16.29; Anexo 3, numerales 14.3, 14.4, 15.12, 15.55, 16.37 y 16.39.
 * Thielmann 2019 y Newton 2009, completos. Shammout 2026, por apartados.
 * La Resolución 1160 no fija el tamaño de la muestra de una auditoría: se dice así.
 * Probabilidades (muestra al azar sin reposición, fórmula hipergeométrica), calculadas otra vez:
 *   60 lotes con 5 fallas: 5 -> 36,3 %; 10 -> 61,2 %; 15 -> 77,6 %; 20 -> 88,0 %; 30 -> 97,4 %.
 *   60 lotes con 1 falla: 15 -> 25,0 %.
 *   200 estibas con 10 malas: 10 -> 40,9 %; 20 -> 66,0 %; 30 -> 81,1 %.
 *   24 lotes con 4 fallas: 3 -> 43,7 %; 6 -> 71,2 %; 12 -> 95,3 %.
 * Práctica propia: el orden del recorrido, la mezcla de juicio y azar y los tiempos.
 * El caso de Puerto Colombia es inventado.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Recorrido de planta y técnicas de muestreo',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. En una plaza de mercado, quien vende te ofrece el mango más bonito, el de encima. Quien sabe comprar mete la mano hasta el fondo del canasto. Hoy vas a caminar una planta con esos ojos y a escoger tu propia muestra, con una cuenta sencilla que explica por qué vale la pena.' },
  objetivo: 'El objetivo de esta clase es que recorras una planta siguiendo el camino del producto y escojas una muestra de la que puedas decir cómo salió, qué tanto muestra y qué no alcanza a mostrar.',
  gancho: {
    titulo: 'Cinco carpetas con moño',
    texto: 'Josefa es microbióloga y audita una planta de óvulos y supositorios en Puerto Colombia. Hay brisa, el tinto está servido y sobre la mesa la esperan cinco carpetas azules. «Le adelanté trabajo», dice la jefa de producción. «Son cinco lotes de este año, completicos». Josefa abre la primera. Está impecable. La segunda también. Las firmas, las horas, las gráficas de temperatura del cuarto frío. En dos horas podría revisar las cinco y escribir que todo cumple. Mira por la ventana, cierra la carpeta y hace una pregunta sencilla: «¿Cuántos lotes hicieron este año?». «Sesenta», contesta la jefa.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Varias personas con bata reciben cajas junto a un estante y leen sus códigos con un lector.',
      pie: 'La recepción es un buen lugar para comenzar: allí el material todavía no tiene historia dentro de la casa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/registrador-de-temperatura-en-una-canasta.webp', ancho: 755, alto: 504,
      alt: 'Un aparato rectangular con pantalla apagada y un botón que dice «Go», dentro de una canasta plástica blanca.',
      pie: 'El registrador que se usó para seguir 75 neveras de vacunas en Alemania. «Go» quiere decir «iniciar». Estuvo una semana entera en cada nevera, anotando lo que pasaba de día y de noche [2]. Un termómetro que se mira una vez cuenta un segundo de esa historia.',
      credito: { fuente: 'Thielmann A, Puth MT, Kersting C, et al. PLoS One. 2019;14(11):e0224972, figura 1', url: 'https://doi.org/10.1371/journal.pone.0224972', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tabletas-marcadas-con-codigo-qr.webp', ancho: 779, alto: 372,
      alt: 'Dos grupos de tabletas de colores con un código cuadrado grabado en la superficie de cada una.',
      pie: 'Tabletas de ibuprofeno con un código grabado con láser. Es un experimento de laboratorio. Los autores proponen que cada tableta lleve su propia identidad, como complemento del código de la caja [4]. Lo que hoy rastreas por lote, algún día quizá se rastree por unidad.',
      credito: { fuente: 'Shammout H, Hopp B, Smausz T, et al. Pharmaceutics. 2026;18(1):73, figura 6', url: 'https://doi.org/10.3390/pharmaceutics18010073', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'La jefa de producción escogió esas cinco carpetas. ¿Crees que quería esconder algo?',
      respuesta: 'Lo más probable es que quisiera ayudar. Aun así, escogió las más completas. El resultado es el mismo que si lo hubiera hecho a propósito: las otras cincuenta y cinco no hablan.',
    },
    {
      pregunta: 'De sesenta lotes, supón que cinco tienen un problema. Si revisas cinco al azar, ¿qué tan probable es que veas alguno?',
      respuesta: 'Escribe tu número antes de seguir. La mayoría dice «casi seguro». La respuesta está en la cuarta sección.',
    },
  ],
  objetivos: [
    'Recorrer una planta en el orden en que avanza el producto y saber qué mirar en cada parada.',
    'Distinguir una muestra escogida con criterio de una escogida al azar, y decir para qué sirve cada una.',
    'Interpretar qué tan probable es que una muestra deje ver un problema.',
    'Seguir el hilo de un lote hacia atrás y hacia adelante.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Recorrido', definicion: 'La caminata por las áreas, en un orden pensado. Lo más útil suele ser seguir al producto desde que llega hasta que sale.' },
    { icono: 'Boxes', termino: 'Muestra', definicion: 'La parte que revisas para opinar sobre el todo. En auditoría pueden ser lotes, registros, rótulos o días.' },
    { icono: 'Search', termino: 'Muestreo por juicio', definicion: 'Escoges tú, con una razón: el lote después de un daño, el turno nuevo, el producto con quejas.' },
    { icono: 'Shuffle', termino: 'Muestreo al azar', definicion: 'Escoge la suerte. Todos los lotes tienen la misma oportunidad de salir, y así nadie los acomoda. Tampoco tú.' },
    { icono: 'GitBranch', termino: 'Trazabilidad', definicion: 'Poder reconstruir la historia de un lote: de qué se hizo, quién, cuándo, en qué equipo y a dónde fue.' },
  ],
  mapa: {
    centro: 'Caminar y escoger',
    ramas: [
      { titulo: 'Caminar', icono: 'Route', nodos: ['De la recepción al despacho', 'Parar donde algo cambia', 'Abrir puertas y neveras'] },
      { titulo: 'Escoger', icono: 'Shuffle', nodos: ['Pedir la lista completa', 'Unos con criterio', 'Otros al azar'] },
      { titulo: 'Seguir el hilo', icono: 'GitBranch', nodos: ['Hacia atrás: materias primas', 'Hacia adelante: clientes'] },
      { titulo: 'Contarlo', icono: 'FileText', nodos: ['Cuántos había', 'Cuántos se vieron', 'Cómo se escogieron'] },
    ],
  },
  secciones: [
    {
      titulo: 'Camina como camina el producto',
      parrafos: [
        'Hay dos formas de recorrer una planta. En la primera te llevan. Entras por lo recién pintado, saludas y sales por la puerta de visitantes. En la segunda sigues a un tambor. Entras por donde entra, te detienes donde se detiene y sales con la caja sellada. Escoge la segunda. **Los problemas suelen vivir en los cambios de manos**, y ese camino pasa por todos.',
        'En la recepción, busca lo que llegó hoy. La norma pide que los materiales queden en cuarentena apenas se reciben y hasta que alguien los libere [1]. La cuarentena no tiene que ser un cuarto. Puede ser un estado en el sistema o una cinta. Lo que importa es que quien va a usar ese tambor no pueda confundirse.',
        'En fabricación, mira qué producto y qué lote dice cada línea. En empaque, el despeje y la impresión. En el almacén, las condiciones que pidió el fabricante [1]. Y párate un momento en los sitios de los que nadie habla: la esclusa, el cuarto de devoluciones, el rincón de los repuestos. No tienes que revisarlo todo. Tienes que ver por dónde pasa todo.',
      ],
    },
    {
      titulo: 'Una nevera cuenta más de noche',
      parrafos: [
        'En Alemania, un grupo de investigación puso registradores en 75 neveras de vacunas durante una semana. Las vacunas debían estar entre dos y ocho grados. Solo una de cada tres neveras se mantuvo ahí todo el tiempo. Una de cada siete llegó a cero o menos en algún momento, y congelar muchas vacunas las daña [2].',
        '¿Cuántas de esas neveras habrían pasado la prueba si alguien abre la puerta un martes a las diez y mira el termómetro? No lo sabemos, pero seguramente muchas más. El dato de las diez es verdadero. Lo que pasa es que es **uno solo**.',
        'Aplícalo a todo lo que cambia con las horas: temperatura, humedad, presión, cansancio. Mira el valor de ahora y pide la serie. Después escoge tú los días. El domingo por la noche es un buen comienzo. También el puente festivo y el día en que se fue la luz.',
      ],
    },
    {
      titulo: '¿Quién escogió esas carpetas?',
      parrafos: [
        'Esta es la pregunta que Josefa se hizo con la mano sobre la carpeta azul. Cinco lotes perfectos no dicen nada malo de la planta. Tampoco dicen gran cosa buena, porque los escogió alguien que sabía cuáles estaban perfectos.',
        'La salida empieza por una hoja: **la lista completa**. Pide todos los lotes del periodo, con fecha. Sin esa lista no sabes de qué es muestra tu muestra. Comprueba, de paso, que no falten números. La norma pide un registro del uso de equipos y áreas, en orden cronológico [1]. Si ese libro muestra un lote que la lista no tiene, ya encontraste algo.',
        'Luego escoge de dos maneras. Unos lotes, **por juicio**: el primero después de reparar una máquina, el que tuvo una queja, el que se hizo un festivo. Otros, **al azar**: numeras la lista y dejas que el teléfono saque los números. Los primeros buscan donde duele. Los segundos te cuidan de tus propias ideas.',
        'La Resolución 1160 no dice cuántos lotes debe mirar una auditoría. No la cites para defender un número. Di cómo escogiste y por qué, y escribe esa explicación en el informe.',
      ],
    },
    {
      titulo: 'La cuenta que casi nadie hace',
      parrafos: [
        'Volvamos a la apuesta. Hay sesenta lotes y cinco tienen un problema. Tú no lo sabes. Sacas cinco al azar. La probabilidad de que aparezca al menos uno malo es de **36 por ciento**. O sea que casi dos de cada tres veces te irías a casa diciendo que todo está bien.',
        'Con quince lotes, la probabilidad sube a 78 por ciento. Con treinta, a 97. No necesitas saber la fórmula para usar la idea. Imagina una bolsa con sesenta fichas, cinco de ellas rojas. Cuantas más sacas, más difícil es que todas las rojas se queden adentro.',
        'Ahora mira el otro lado. Si el problema está en **un solo** lote de los sesenta, quince al azar te lo muestran apenas una de cada cuatro veces. Un caso aislado se escapa fácil. Una auditoría sirve para encontrar lo que se repite. Para el caso único están los controles de cada día.',
        'La misma discusión existe entre quienes compran medicamentos en la calle para saber si son buenos. Un grupo de especialistas advirtió que escoger lo que queda a la mano sesga el resultado. Sirve para dar una primera alarma. Pero si dice que todo está bien, puede ser un falso alivio [3].',
        'De aquí sale una frase para tu informe. No escribas «los registros cumplen». Escribe «**se revisaron quince de sesenta lotes, escogidos al azar, y no se encontraron diferencias**». Es más larga, y es verdad.',
      ],
    },
    {
      titulo: 'Tira del hilo en los dos sentidos',
      parrafos: [
        'Toma uno de tus lotes y tira hacia atrás. ¿Qué materias primas llevó? ¿Quién las aprobó y cuándo? ¿En qué equipo se hizo y qué se había hecho antes ahí? Después tira hacia adelante. ¿A quién se despachó? ¿Cuántas cajas? La norma quiere que las actividades importantes se puedan rastrear, y pide registros de distribución de cada lote para poder recogerlo si hace falta [1].',
        'Haz la prueba con reloj. Pide todos los clientes que recibieron ese lote y mide cuánto se demoran en decirte. No hay un tiempo mágico. Pero piensa en la situación real: si mañana ese lote hiciera daño, cada hora de búsqueda sería una hora con el producto en la calle.',
        'Un hilo que se rompe es un hallazgo con dirección. Te dice en qué puerta se perdió la historia.',
      ],
    },
    {
      titulo: 'El lote cuarenta y uno',
      parrafos: [
        'Josefa le agradeció las carpetas a la jefa y le contó, sin misterio, lo que iba a hacer. Numeró los sesenta lotes y sacó quince con el teléfono. Añadió tres por juicio. Uno era el lote cuarenta y uno, el primero después de cambiar una pieza del cuarto frío.',
        'En los quince del azar aparecieron dos con lo mismo, y el cuarenta y uno hizo tres. La gráfica de temperatura se cortaba el sábado a las seis de la tarde y volvía el lunes a las siete. Nadie lo había anotado. Cuando se acaba la batería del registrador, la línea simplemente se detiene.',
        'Volvieron a la lista. De los sesenta lotes, once habían pasado un fin de semana en el cuarto frío. En las cinco carpetas azules no había ninguno. La jefa se puso colorada. «Yo le escogí los que estaban completos, para no hacerla perder tiempo». Era verdad, y ahí estaba toda la lección.',
        '¿Se calentó el producto? No se sabe, y eso fue lo que quedó escrito. Los lotes que aún estaban en la planta se separaron mientras calidad los evaluaba. La norma pide almacenar en las condiciones que fijó el fabricante [1], y sin datos no hay cómo demostrarlo. Josefa guardó su lista numerada con el informe. Con ella, cualquiera puede repetir el sorteo de los lotes y llegar a las mismas tres gráficas.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Seis paradas y una cosa para mirar en cada una',
      alt: 'Seis áreas de una planta con lo que conviene mirar y el numeral del manual o de la guía de inspección.',
      columnas: ['Parada', 'Mira esto', 'De dónde sale'],
      filas: [
        ['Recepción', 'El último material que llegó: ¿cómo se nota que no se puede usar?', 'Manual 14.4; guía 14.3'],
        ['Almacén', 'Tres rótulos al azar y las condiciones que pide el fabricante', 'Manual 14.5 y 14.13; guía 14.4'],
        ['Fabricación', 'El libro de uso del equipo, en orden de fechas', 'Manual 15.47'],
        ['Línea de empaque', 'Producto y lote a la vista; nada del trabajo anterior', 'Manual 16.26 y 16.27; guía 16.37 y 16.39'],
        ['Impresión', 'Lote y vencimiento contra la orden', 'Manual 16.29; guía 16.41'],
        ['Despacho', 'A quién se envió el último lote', 'Manual 15.45'],
      ],
      nota: 'Es un punto de partida. Tu objetivo decide dónde te quedas más tiempo.',
      fuente: 'Resolución 1160 de 2016, Anexos 1 y 3 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: '¿Qué tan probable es ver el problema?',
      alt: 'Barras con la probabilidad de encontrar al menos un lote con falla según el tamaño de la muestra: 36, 61, 78, 88 y 97 por ciento.',
      eje: 'Probabilidad de encontrar al menos un lote con falla, en porcentaje',
      barras: [
        { etiqueta: 'Revisas 5', valor: 36.3, rotulo: '36 %', tono: 'alerta' },
        { etiqueta: 'Revisas 10', valor: 61.2, rotulo: '61 %', tono: 'normal' },
        { etiqueta: 'Revisas 15', valor: 77.6, rotulo: '78 %', tono: 'normal' },
        { etiqueta: 'Revisas 20', valor: 88.0, rotulo: '88 %', tono: 'bien' },
        { etiqueta: 'Revisas 30', valor: 97.4, rotulo: '97 %', tono: 'bien' },
      ],
      nota: 'Ejemplo calculado para 60 lotes, de los cuales 5 tienen la falla, sacados al azar y sin repetir. Supone que, si revisas un lote con falla, la notas. No es una exigencia de ninguna norma.',
      fuente: 'Cálculo propio para esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Juicio y azar no compiten',
      alt: 'Comparación entre muestreo por juicio y muestreo al azar.',
      columnas: ['Pregunta', 'Por juicio', 'Al azar'],
      filas: [
        ['Quién escoge', 'Tú, con una razón', 'La suerte'],
        ['Para qué sirve', 'Buscar donde sospechas', 'Hacerse una idea del conjunto'],
        ['Qué no puedes decir', '«Así son todos los lotes»', '«Miré los más delicados»'],
        ['Qué anotas', 'La razón de cada uno', 'La lista completa y los números que salieron'],
      ],
      nota: 'Si mezclas las dos, repórtalas por separado. La cuenta de probabilidades solo vale para los que salieron al azar.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Un lote y su historia completa',
      alt: 'Desde un lote se sigue el hilo hacia las materias primas, el equipo, las personas y los clientes.',
      origen: 'Un lote escogido por ti',
      nodos: [
        { icono: 'Boxes', titulo: 'Hacia atrás: materiales', efecto: '¿De qué se hizo?', texto: 'Lote de cada materia prima, quién la aprobó y con qué análisis.', tono: 'normal' },
        { icono: 'Factory', titulo: 'En el medio: equipos', efecto: '¿Dónde y después de qué?', texto: 'Máquina, limpieza anterior y producto que pasó antes.', tono: 'normal' },
        { icono: 'Truck', titulo: 'Hacia adelante: clientes', efecto: '¿A dónde fue?', texto: 'Destinatarios, cantidades y lo que queda en bodega.', tono: 'normal' },
      ],
      resultado: 'Si el hilo se corta, anota en qué punto. Allí empieza la siguiente pregunta.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'dato', dato: '0 de 5',
      titulo: 'Lo que no mostraron las carpetas azules',
      texto: 'Once de los sesenta lotes pasaron un fin de semana en el cuarto frío. En los cinco escogidos por la jefa no había ninguno. Con quince al azar aparecieron dos.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El termómetro del cuarto frío marca 5 grados y el límite es de 2 a 8. ¿Qué haces ahora?',
      opciones: [
        { texto: 'Anoto que cumple y paso a la siguiente parada.', correcta: false, retro: 'Cumple en este minuto. Un cuarto frío trabaja también de noche, los domingos y cuando se va la luz.' },
        { texto: 'Pido la gráfica y escojo un fin de semana.', correcta: true, retro: 'Pasas de un dato a una serie, y los días los escoges tú. Ahí se ve si se mantiene.' },
        { texto: 'Pido que calibren el termómetro antes de seguir.', correcta: false, retro: 'La calibración importa y puedes pedir el certificado. Pero calibrado o no, te seguiría dando un solo instante.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [2, 3],
      pregunta: 'Revisaste 5 lotes de 60, al azar, y todos están bien. ¿Qué puedes afirmar?',
      opciones: [
        { texto: 'Que los sesenta lotes del año están bien.', correcta: false, retro: 'Si hubiera cinco con fallas, una muestra así las dejaría pasar casi dos de cada tres veces.' },
        { texto: 'Que en los cinco revisados no hubo diferencias.', correcta: true, retro: 'Eso fue lo que viste. Si quieres decir más del conjunto, necesitas una muestra más grande.' },
        { texto: 'Que hay un 36 por ciento de lotes con fallas.', correcta: false, retro: 'Ese número es la probabilidad de ver alguna falla en el ejemplo. No es la proporción de lotes malos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Lleva los números a tu informe', texto: 'Contar cuántos viste y cuántos había es el comienzo de un buen indicador. Este artículo explica cómo armarlos en calidad.', boton: 'Leer sobre indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Entra al laboratorio que respalda esos lotes', texto: 'Detrás de cada lote aprobado hay análisis. El Curso de Control de Calidad de Medicamentos te muestra de dónde salen esos resultados.', boton: 'Ver el curso', ruta: '/curso-de-control-de-calidad-de-medicamentos' },
  ],
  ejemploResuelto: {
    titulo: 'Doscientas estibas y una hora',
    enunciado: 'A Josefa le piden revisar los rótulos del almacén de la misma planta. Hay doscientas estibas. Tiene una hora, y leer bien un rótulo y compararlo con el sistema le toma dos minutos. ¿Cuántas mira y cuáles?',
    pasos: [
      { titulo: 'Ver qué cabe', accion: 'Sesenta minutos entre dos da treinta estibas. Reserva diez minutos para lo que aparezca y se queda con veinticinco.', porque: 'Una muestra que no se alcanza a revisar bien es peor que una pequeña.' },
      { titulo: 'Separar las de juicio', accion: 'Escoge cinco con razón: dos de productos con nombre parecido, dos recién movidas y la que no tiene rótulo a la vista.', porque: 'Ahí sospecha un problema. No las mezcla con las demás.' },
      { titulo: 'Sortear las otras', accion: 'Pide el listado de ubicaciones, lo numera y saca veinte al azar.', porque: 'Si camina y escoge «cualquiera», escogerá las que están a la altura de los ojos.' },
      { titulo: 'Saber qué puede decir', accion: 'Si diez de las doscientas estuvieran mal rotuladas, con veinte al azar vería al menos una cerca de dos de cada tres veces.', porque: 'La cuenta da 66 por ciento. Es útil, y está lejos de ser una garantía.' },
      { titulo: 'Escribirlo completo', accion: '«Veinte de doscientas estibas, al azar, y cinco por criterio. Se encontró un rótulo sin fecha de vencimiento, en el grupo de criterio».', porque: 'Quien lea sabrá de dónde salió y no pensará que una de cada veinticinco está mal.' },
    ],
    conclusion: 'El rótulo sin fecha se corrigió en el momento. Para saber si se repite, Josefa sugirió que el almacén revisara las recién movidas durante un mes.',
  },
  practica: {
    titulo: 'Escoge tu muestra', objetivo: [2, 3],
    enunciado: 'Una planta hizo 24 lotes de un jarabe este año. En mayo cambió de proveedor de frascos. En agosto llegó una queja por un frasco que goteaba. Puedes revisar 8 carpetas en la visita.',
    preguntas: [
      '¿Cuáles escogerías por juicio y por qué?',
      '¿Cómo sacarías el resto?',
      'Si revisas 6 al azar y 4 de los 24 tuvieran una falla, la probabilidad de ver al menos una es de 71 por ciento. ¿Cómo se lo explicarías a la gerente, sin fórmulas?',
    ],
    pistas: [
      'Mira qué cambió y qué se quejó.',
      '¿Qué lista necesitas primero?',
      'Prueba con «de cada diez visitas como esta…».',
    ],
    solucion: [
      '**Por juicio, dos:** el primer lote con los frascos nuevos y el lote de la queja. En los dos hay una razón que puedes escribir.',
      '**Al azar, seis:** pides la lista de los 24, quitas los dos que ya escogiste, numeras los demás y sorteas. Guarda los números que salieron.',
      '**Para la gerente:** «Si cuatro lotes estuvieran mal, en siete de cada diez visitas como esta los descubriríamos. En las otras tres pasarían de largo. Por eso digo qué revisé y no que todo está bien».',
      'Un detalle fino: al quitar los dos del juicio quedan 22 y la cuenta cambia un poco. Para conversar con la gerente, la idea es la misma.',
    ],
  },
  caso: {
    titulo: 'El lote que está «en la otra sede»', objetivo: [2, 4],
    contexto: 'Al sortear salió el lote 17. La auxiliar de archivo vuelve sin la carpeta: «Esa está en la otra sede. Le traje la 18, que es del mismo producto y de la misma semana». Son las tres de la tarde y la auditoría termina a las cinco.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Acepto la 18, porque es del mismo producto y semana.', correcta: false, retro: 'Se parece, pero ya no la escogió la suerte. La escogió la dificultad de conseguir la 17, y eso puede ser justo lo que importa.' },
      { texto: 'Anoto que el lote 17 no tiene registro de fabricación.', correcta: false, retro: 'Todavía no lo sabes. Te dijeron dónde está. Primero hay que pedirlo.' },
      { texto: 'Pido la 17 escaneada hoy y anoto cuánto tarda en llegar.', correcta: true, retro: 'Conservas la muestra y, de paso, pruebas si el registro se puede recuperar. Si no llega, escribes exactamente eso.' },
      { texto: 'Repito el sorteo hasta que salga una que sí esté aquí.', correcta: false, retro: 'Con eso revisarías solo lo que es fácil de encontrar. Volverías a las carpetas azules por otro camino.' },
    ],
  },
  errores: [
    { error: 'Aceptar la muestra que ya está sobre la mesa.', correccion: 'Agradece, pide la lista completa y escoge tú. Explica por qué lo haces.' },
    { error: 'Escribir «todo cumple» después de ver cinco lotes.', correccion: 'Escribe cuántos había, cuántos viste, cómo los escogiste y qué encontraste.' },
    { error: 'Llamar «al azar» a lo primero que se encuentra.', correccion: 'El azar necesita una lista numerada y un sorteo. Escoger caminando favorece lo que está a la vista.' },
    { error: 'Mirar la temperatura del momento y seguir.', correccion: 'Pide la serie completa y busca noches, fines de semana y cortes de luz.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué conviene recorrer la planta en el orden del producto?', respuesta: 'Porque ese camino pasa por todos los cambios de manos, donde suelen aparecer los problemas.' },
    { objetivo: 2, pregunta: '¿Qué necesitas antes de cualquier sorteo?', respuesta: 'La lista completa de lo que hay. Sin ella no sabes de qué es muestra tu muestra.' },
    { objetivo: 3, pregunta: 'Si solo un lote de sesenta tiene una falla, ¿qué tan fácil es verlo con quince al azar?', respuesta: 'Poco: una de cada cuatro veces. La auditoría encuentra mejor lo que se repite.' },
    { objetivo: 3, pregunta: '¿Qué número de lotes exige revisar la Resolución 1160?', respuesta: 'Ninguno. Por eso debes explicar cómo escogiste y cuántos fueron.' },
    { objetivo: 4, pregunta: '¿Para qué se sigue un lote hacia adelante?', respuesta: 'Para saber a quién se despachó y poder recogerlo si hace falta.' },
  ],
  resumen: [
    'Recorre la planta **como la recorre el producto** y párate donde cambia de manos.',
    'Un valor es un instante. **Pide la serie** y escoge tú los días.',
    'Usa **juicio y azar**, y di cuáles salieron de cada uno.',
    'Con cinco lotes de sesenta, un problema que está en cinco se escapa casi dos de cada tres veces.',
    'Escribe siempre **cuántos había, cuántos viste y cómo los escogiste**.',
  ],
  referencias: [
    F.R1160('Anexo 1, numerales 14.4, 14.5, 14.13, 15.1, 15.45, 15.47, 16.26, 16.27 y 16.29; Anexo 3, numerales 14.3, 14.4, 15.12, 16.37, 16.39 y 16.41'),
    F.THIELMANN,
    F.NEWTON,
    F.SHAMMOUT,
  ],
  keywords: [
    'muestreo en auditoría', 'recorrido de planta auditoría', 'muestreo aleatorio y por juicio', 'cuántos lotes revisar en una auditoría',
    'trazabilidad de lote farmacéutico', 'auditoría de bodega de medicamentos', 'cuarentena materias primas', 'tamaño de muestra auditoría interna',
  ],
};
