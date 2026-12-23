/**
 * Unidad 2, clase 2. Surtido, rotación e inventario.
 *
 * Fuentes leídas en esta tarea: Resolución 1403 de 2007, manual de
 * condiciones esenciales, numerales de adquisición, almacenamiento, control
 * de existencias, inventarios y fechas de vencimiento, en la compilación del
 * INVIMA; Jelić y otros, 2026, modelo de doble matriz para el inventario de
 * farmacias comunitarias, con su figura 1 y su tabla 7; Karlsson y otros,
 * 2021, dispensación y ventas de venta libre en Suecia en 2020, con su figura
 * 3, panel A; Hayden y otros, 2024, prevalencia de desabastecimientos en
 * farmacias comunitarias.
 *
 * Montoya y su droguería son ficticios.
 */
import { KARLSSON, JELIC, RES1403, HAYDEN } from './fuentes.mjs';

export default {
  titulo: 'Surtido, rotación e inventario',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 2 del Curso de Marketing en Droguerías y Farmacias. Ya sabes organizar una categoría. Ahora toca la pregunta que define si una droguería funciona: cuánto tener de cada producto. Poco significa clientes sin medicamento; mucho significa dinero quieto y productos que se vencen.',
  },
  objetivo: 'Al terminar vas a poder clasificar el surtido de una droguería por valor y movimiento, calcular su rotación y aplicar las reglas de existencias y vencimientos de la norma colombiana.',
  gancho: {
    titulo: 'Estantes llenos, caja vacía',
    texto: 'Montoya es regente de una droguería en Ibagué. Al cierre del año, el inventario vale casi el doble que hace dos años, pero las ventas no crecieron. Hay cremas que nadie pide desde hace meses y, al mismo tiempo, los clientes se quejan de que falta el antihipertensivo que compran cada mes. ¿Dónde está el problema?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/ventas-semanales-de-venta-libre-en-suecia.webp', ancho: 656, alto: 484,
      credito: { fuente: 'Karlsson P, Nakitanda AO, Löfling L, et al. PLoS One. 2021;16(8):e0253944, figura 3A', url: 'https://doi.org/10.1371/journal.pone.0253944', licencia: 'CC BY 4.0', cambios: 'Se muestra solo el panel A.' },
      alt: 'Gráfico de líneas en inglés con las dosis diarias de medicamentos de venta libre vendidas por semana en Suecia, una línea por año de 2015 a 2020, con un pico en marzo de 2020.',
      pie: 'Cada línea es un año, de 2015 a 2020; la negra es 2020. El eje vertical son las dosis diarias definidas vendidas por cada 1000 habitantes por semana, o defined daily doses. Los años anteriores siguen un patrón parecido. En la segunda semana de marzo de 2020, las ventas casi se duplicaron frente a lo esperado, y luego cayeron [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pasos-para-clasificar-productos-por-margen.webp', ancho: 789, alto: 631,
      credito: { fuente: 'Jelić AG, Vučenović VT, Vučenović S, et al. Explor Res Clin Soc Pharm. 2026;22:100727, figura 1', url: 'https://doi.org/10.1016/j.rcsop.2026.100727', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés con siete pasos para clasificar los productos de una farmacia en clases de margen alto, medio y bajo.',
      pie: 'Los pasos, de arriba abajo: contar los productos, calcular el margen bruto, o gross profit, de cada uno, multiplicarlo por la cantidad vendida en el periodo, ordenar de mayor a menor, calcular los porcentajes acumulados y agrupar en clases H, M y L: alta, media y baja. Es la misma lógica de la clasificación ABC [2].',
    },
  ],
  activacion: [
    { pregunta: 'En una farmacia con miles de productos, ¿qué porcentaje crees que concentra la mayor parte de las compras?', respuesta: 'En seis farmacias comunitarias, cerca del 10 % de los productos concentró el 70 % del gasto en compras.' },
  ],
  objetivos: [
    'Explicar cómo se programan las necesidades de una droguería según la norma.',
    'Clasificar productos por valor y por frecuencia de dispensación.',
    'Calcular e interpretar la rotación del inventario y los días de inventario.',
    'Aplicar las reglas de existencias mínimas, reposición y control de vencimientos.',
  ],
  conceptos: [
    { icono: 'BarChart3', termino: 'Clasificación ABC', definicion: 'Ordena los productos por su valor de compra: pocos productos de clase A concentran la mayor parte del gasto [2].' },
    { icono: 'Timer', termino: 'Clasificación por movimiento', definicion: 'Separa los productos de movimiento rápido, lento o nulo según cuántas veces se dispensan al día [2].' },
    { icono: 'RefreshCw', termino: 'Rotación del inventario', definicion: 'Cuántas veces se renueva el inventario en un año: valor anual comprado dividido por el inventario promedio [2].' },
    { icono: 'CalendarClock', termino: 'Primero en expirar, primero en salir', definicion: 'Regla que obliga a dispensar primero los productos con fecha de vencimiento más próxima, en toda la cadena del medicamento [3].' },
  ],
  mapa: {
    centro: 'Surtido e inventario',
    ramas: [
      { titulo: 'Programar', icono: 'ClipboardList', nodos: ['Perfil de la población', 'Consumo histórico', 'Mínimos y máximos'] },
      { titulo: 'Clasificar', icono: 'BarChart3', nodos: ['ABC por valor', 'Movimiento rápido o lento', 'Margen alto o bajo'] },
      { titulo: 'Rotar', icono: 'RefreshCw', nodos: ['Rotación anual', 'Días de inventario', 'Producto quieto'] },
      { titulo: 'Anticipar', icono: 'LineChart', nodos: ['Temporadas', 'Picos de compra', 'Desabastecimientos'] },
      { titulo: 'Controlar', icono: 'CalendarClock', nodos: ['Fechas de vencimiento', 'Primero en expirar', 'Conteo físico'] },
    ],
  },
  secciones: [
    {
      titulo: 'El surtido empieza por las necesidades',
      parrafos: [
        'La norma colombiana no deja la compra al instinto. El establecimiento farmacéutico determina la cantidad de medicamentos que necesita para un periodo según la población usuaria, el perfil epidemiológico y el consumo histórico [3].',
        'La programación sigue pasos concretos [3]. Definir el periodo de análisis. Cuantificar y priorizar las necesidades. Confrontar los cálculos con los consumos históricos. Analizar las causas de los cambios notables. Y ajustar las cantidades con el punto de reposición, los consumos promedio, los niveles mínimos y el tiempo de reposición [3].',
        'Además, el establecimiento debe fijar niveles mínimo y máximo de existencias y un punto de reposición o de pedido [3]. El objetivo es cumplir con la prestación oportuna del servicio [3].',
        'En la droguería de Montoya, nadie revisaba esos niveles. Se compraba lo que ofrecía el proveedor del día. Así se acumulaban productos sin salida mientras faltaban los de uso diario.',
      ],
    },
    {
      titulo: 'No todos los productos pesan igual',
      parrafos: [
        'Un estudio analizó los 10.541 productos que manejaron seis farmacias comunitarias de Bosnia y Herzegovina durante 2022 [2]. El 76,4 % no eran productos médicos, sino cosméticos, alimentos y otros [2].',
        'El patrón fue claro. Cerca del 10 % de los productos concentró el 70 % del gasto en compras y el 70 % del margen bruto [2]. Y solo el 3,2 % de los productos se dispensaba al menos una vez al día [2]. La mayoría del surtido se mueve poco.',
        'Los autores propusieron dos matrices. Los productos médicos se clasificaron por valor de compra y por frecuencia de dispensación [2]. Los no médicos, por valor de compra y por margen bruto [2]. Cada matriz se resumió en tres niveles de control: estricto, moderado y mínimo [2]. Para el movimiento usaron umbrales sencillos: más de cuatro dispensaciones al día es rápido, de una a cuatro es lento y menos de una es sin movimiento [2]. Un panel de cinco farmacéuticos con experiencia en farmacia comunitaria validó esos umbrales [2].',
        'La separación tiene una razón de salud. El modelo busca priorizar la disponibilidad de los productos médicos críticos para el paciente, sin descuidar la sostenibilidad económica [2]. El antihipertensivo que falta en la droguería de Montoya merece control estricto, aunque su margen sea bajo. Los autores reconocen que los productos de margen bajo pueden ser necesarios para atender a los pacientes o para mantener una oferta completa [2].',
      ],
    },
    {
      titulo: 'Rotación: qué tan rápido se renueva el inventario',
      parrafos: [
        'La rotación indica cuántas veces, en promedio, se repone el inventario durante un año [2]. Se calcula dividiendo el valor anual comprado por el inventario promedio [2]. De ahí salen los días de inventario: cuánto tiempo, en promedio, permanece un producto en el estante.',
        'En las seis farmacias, la rotación general fue de 4,6 y el inventario se mantuvo en promedio 78,6 días [2]. Pero el promedio escondía grandes diferencias. Los productos de clase A rotaron 11,2 veces al año y estuvieron 32,5 días en inventario [2].',
        'Los de clase C, que eran el 72 % de los productos, rotaron solo 2,7 veces y permanecieron 134,7 días [2]. Ahí está buena parte del dinero quieto.',
        'Para los productos sin movimiento, el estudio sugiere control mínimo y considerar su sustitución, reducción o eliminación [2]. Los autores aclaran que los umbrales se pueden adaptar a la demanda local y a las obligaciones legales y clínicas [2]. Las cremas que nadie pide son candidatas a salir del surtido. Al aplicar el modelo, solo 149 productos médicos quedaron en control estricto [2]. Entre los no médicos, 580 quedaron en control estricto y 6218 en control mínimo [2]. Concentrar la atención en pocos productos hace posible el control.',
      ],
    },
    {
      titulo: 'La demanda cambia: temporadas y picos',
      parrafos: [
        'El consumo histórico sirve porque la demanda suele repetirse. En Suecia, las ventas semanales de venta libre de 2015 a 2019 siguieron un patrón parecido cada año [1]. Pero un evento puede romperlo. El 26 de febrero de 2020, las autoridades suecas emitieron una alerta alta por los primeros casos de covid-19 [1].',
        'En la segunda semana de marzo de 2020, al inicio de la pandemia, las ventas de venta libre fueron un 96 % más altas de lo esperado [1]. Subieron sobre todo vitaminas, antipiréticos, analgésicos y productos para nariz, garganta, tos y resfriado [1]. Las dispensaciones con fórmula aumentaron un 46 % [1].',
        'Según un informe citado por los autores, dos tercios del aumento de venta libre se debieron al acetaminofén y al ibuprofeno [1]. Las ventas cayeron rápido tras las recomendaciones de las autoridades [1]. En Noruega se observó algo parecido: las ventas de acetaminofén e ibuprofeno de venta libre subieron entre 6 % y 7 % en el primer semestre de 2020 frente al de 2019, con el mayor aumento en marzo [1]. Los autores concluyen que el patrón sugiere acumulación de medicamentos más que un aumento de usuarios nuevos [1].',
        'Para la droguería, la lección es doble. Hay que prever las temporadas con el histórico. Y ante un pico de compra por pánico, no conviene inflar los pedidos sin criterio, porque después la demanda cae y queda el inventario.',
      ],
    },
    {
      titulo: 'Cuando el producto falta',
      parrafos: [
        'El otro extremo es el desabastecimiento. Cuatro farmacias comunitarias de Irlanda registraron un día al mes, durante tres meses, cada solicitud que no pudieron atender por falta del medicamento [4]. Dos eran urbanas y dos rurales [4]. No contaron como desabastecimiento el cambio a otra marca con el mismo principio activo, ni los retrasos logísticos [4].',
        'De 3734 solicitudes con fórmula, 76 correspondieron a medicamentos desabastecidos, un 2 % [4]. Las dos farmacias urbanas tuvieron tasas más altas [4]. Y 61 de esos 76 casos, el 80 %, se asociaron con un retraso en el tratamiento del paciente [4].',
        'Los autores concluyen que los desabastecimientos retrasan tratamientos y aumentan la carga de trabajo del personal [4]. Muchos dependen del fabricante y no de la droguería, y los autores mencionan iniciativas regulatorias dirigidas a ese nivel [4]. Pero una parte sí se puede prevenir con buenos niveles mínimos y un punto de reposición bien calculado.',
      ],
    },
    {
      titulo: 'Vencimientos, conteos y la regla de salida',
      parrafos: [
        'El inventario también se controla con el calendario. La droguería debe verificar continuamente las fechas de vencimiento [3]. Así los productos se dispensan dentro de su vigencia o se pide con la debida antelación su cambio o devolución al proveedor [3].',
        'La regla de salida es obligatoria en toda la cadena del medicamento: primero en expirar, primero en salir [3]. También aplica a los productos que se devuelven al inventario [3]. En cambio, los medicamentos que devuelven los pacientes no vuelven al inventario: deben destruirse o desnaturalizarse [3]. En la práctica, el producto con fecha más próxima va adelante en el estante y en la bodega.',
        'El control de inventarios se hace evaluando la rotación y comparando el conteo físico con el registro de existencias [3]. La norma menciona el inventario general, las pruebas selectivas o inventario rotativo y el inventario permanente [3].',
        'Algunos productos exigen más cuidado. Los fotosensibles deben protegerse de la luz [3]. Los termolábiles necesitan temperaturas adecuadas, y para los biológicos se recomienda refrigeración entre 2 y 8 grados [3]. Un inventario mal conservado también es una pérdida, aunque el producto no se haya vencido.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Rotación por clase ABC en seis farmacias comunitarias',
      alt: 'Tabla con el porcentaje de productos, el porcentaje del valor comprado, la rotación y los días de inventario de las clases A, B y C.',
      columnas: ['Clase', '% de productos', '% del valor comprado', 'Rotación anual', 'Días de inventario'],
      filas: [
        ['A', '10 %', '70 %', '11,2', '32,5'],
        ['B', '18 %', '20 %', '9,3', '39,3'],
        ['C', '72 %', '10 %', '2,7', '134,7'],
        ['Total', '100 %', '100 %', '4,6', '78,6'],
      ],
      fuente: 'Jelić y otros, 2026, tabla 7 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Ventas esperadas y observadas en marzo de 2020',
      alt: 'Barras con las dosis diarias por 1000 habitantes en la segunda semana de marzo de 2020 en Suecia: venta libre esperada 1277 y observada 2504.',
      eje: 'Dosis diarias definidas por 1000 habitantes en la semana',
      barras: [
        { etiqueta: 'Venta libre esperada', valor: 1277, rotulo: '1277', tono: 'normal' },
        { etiqueta: 'Venta libre observada', valor: 2504, rotulo: '2504, un 96 % más', tono: 'alerta' },
      ],
      nota: 'Lo esperado se calculó con las ventas de 2015 a 2019.',
      fuente: 'Karlsson y otros, 2021 [1].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato',
      titulo: 'Diez por ciento, setenta por ciento',
      texto: 'En seis farmacias comunitarias, cerca del 10 % de los productos concentró el 70 % del gasto en compras. Ese pequeño grupo merece el control más estricto.',
    },
    {
      tipo: 'esquema', despuesDe: 6, titulo: 'El ciclo del inventario en la droguería',
      alt: 'Cuatro etapas del ciclo del inventario: programar, clasificar, reponer y controlar.',
      nodos: [
        { icono: 'ClipboardList', titulo: 'Programar', efecto: 'Cantidades con sentido', texto: 'Según población, perfil epidemiológico y consumo histórico [3].', tono: 'normal' },
        { icono: 'BarChart3', titulo: 'Clasificar', efecto: 'Prioridades claras', texto: 'Por valor, movimiento y margen, con control estricto en lo crítico [2].', tono: 'normal' },
        { icono: 'RefreshCw', titulo: 'Reponer', efecto: 'Sin faltantes', texto: 'Con mínimos, máximos y punto de pedido [3].', tono: 'bien' },
        { icono: 'CalendarClock', titulo: 'Controlar', efecto: 'Sin vencidos', texto: 'Primero en expirar, primero en salir, y conteo físico [3].', tono: 'bien' },
      ],
      resultado: 'El inventario deja de ser dinero quieto y se convierte en disponibilidad para el paciente.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué debe tener en cuenta una droguería para programar sus necesidades?',
      opciones: [
        { texto: 'La población usuaria, el perfil epidemiológico y el consumo histórico.', correcta: true, retro: 'Correcto. Así lo establece la Resolución 1403 de 2007 [3].' },
        { texto: 'Solo lo que ofrece el proveedor ese día con el mejor descuento.', correcta: false, retro: 'Comprar por oferta acumula productos sin salida.' },
        { texto: 'El espacio libre que quede en los estantes al final del mes.', correcta: false, retro: 'El espacio no refleja la necesidad de los usuarios.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Si un producto rota 2,7 veces al año, ¿qué significa?',
      opciones: [
        { texto: 'Que se vende 2,7 veces cada día en la droguería.', correcta: false, retro: 'La rotación es anual, no diaria.' },
        { texto: 'Que su inventario se renueva pocas veces y dura meses.', correcta: true, retro: 'Exacto. En el estudio, esos productos duraban unos 135 días [2].' },
        { texto: 'Que es el producto más rentable de toda la droguería.', correcta: false, retro: 'La rotación baja suele indicar dinero quieto.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: '¿Qué producto debe ir adelante en el estante?',
      opciones: [
        { texto: 'El que llegó más recientemente del proveedor.', correcta: false, retro: 'Eso aumenta el riesgo de vencimientos.' },
        { texto: 'El que tiene la fecha de vencimiento más próxima.', correcta: true, retro: 'Correcto: primero en expirar, primero en salir [3].' },
        { texto: 'El que tiene el empaque más grande y llamativo.', correcta: false, retro: 'El orden de salida lo define el vencimiento.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira un producto de alta demanda', texto: 'Revisa la ficha del ibuprofeno, uno de los productos cuya venta se disparó en 2020, y piensa cómo fijarías su nivel mínimo.', boton: 'Ver la ficha', ruta: '/vademecum/ibuprofeno' },
    { titulo: 'Repasa la atención farmacéutica', texto: 'El examen de atención farmacéutica te ayuda a conectar la disponibilidad de medicamentos con el cuidado del paciente.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Montoya calcula la rotación de dos productos',
    enunciado: 'Montoya compró en el año 12 millones de pesos del antihipertensivo, con un inventario promedio de 1 millón. De una crema compró 1,5 millones, con un inventario promedio de 1 millón.',
    pasos: [
      { titulo: 'Fórmula', accion: 'Divide el valor anual comprado por el inventario promedio.', porque: 'Así se calcula la rotación del inventario [2].' },
      { titulo: 'Antihipertensivo', accion: '12 entre 1 da una rotación de 12: el inventario se renueva cada mes.', porque: 'Es un producto de alto valor y movimiento constante.' },
      { titulo: 'Crema', accion: '1,5 entre 1 da una rotación de 1,5: el inventario dura unos ocho meses.', porque: 'Los productos de rotación baja inmovilizan dinero [2].' },
      { titulo: 'Decisión', accion: 'Fija un nivel mínimo y un punto de pedido para el antihipertensivo y reduce el pedido de la crema.', porque: 'La norma pide mínimos, máximos y punto de reposición [3].' },
    ],
    conclusion: 'Con dos divisiones, Montoya sabe dónde está el dinero quieto y qué producto no puede faltar.',
  },
  practica: {
    titulo: 'El pedido de la temporada de lluvias',
    objetivo: [2, 4],
    enunciado: 'Llega la temporada de lluvias. El proveedor ofrece un descuento por comprar el triple de antigripales. En la bodega hay cajas del año pasado que vencen en dos meses, detrás de las nuevas.',
    preguntas: [
      '¿Qué datos revisarías antes de aceptar el descuento?',
      '¿Qué harías con las cajas que vencen pronto?',
      '¿Qué riesgo tiene comprar el triple?',
    ],
    pistas: [
      'Piensa en el consumo histórico de la temporada.',
      'Recuerda la regla de salida.',
      'Piensa en la rotación y en los días de inventario.',
    ],
    solucion: [
      'El consumo histórico de esa temporada y los niveles máximos definidos [3].',
      'Ponerlas adelante para que salgan primero o pedir su cambio al proveedor con antelación [3].',
      'Bajar la rotación y dejar producto quieto por meses, como ocurre con los productos de clase C [2].',
    ],
  },
  caso: {
    titulo: 'La compra por pánico',
    objetivo: [4],
    contexto: 'Una noticia alarma al barrio y todos piden acetaminofén. El dueño quiere comprar diez veces lo habitual para el próximo mes.',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Comprar diez veces lo habitual, porque la demanda seguirá así.', correcta: false, retro: 'Tras un pico de pánico, la demanda suele caer rápido.' },
      { texto: 'Reponer con criterio, porque la demanda suele caer tras el pico.', correcta: true, retro: 'Correcto. En Suecia, las ventas cayeron tras el pico [1].' },
      { texto: 'Dejar de vender acetaminofén hasta que pase la noticia.', correcta: false, retro: 'Eso deja sin medicamento a quien sí lo necesita.' },
    ],
  },
  errores: [
    { error: 'Comprar según la oferta del proveedor.', correccion: 'Las necesidades se programan con la población, el perfil epidemiológico y el consumo histórico [3].' },
    { error: 'Controlar todos los productos con la misma intensidad.', correccion: 'Cerca del 10 % de los productos concentra el 70 % del gasto y merece control estricto [2].' },
    { error: 'Mirar solo la rotación promedio.', correccion: 'Los productos de clase C pueden durar más de 130 días en inventario aunque el promedio parezca razonable [2].' },
    { error: 'Inflar pedidos durante un pico de compra.', correccion: 'Tras el pico de 2020, las ventas cayeron rápido [1].' },
    { error: 'Poner adelante el producto recién llegado.', correccion: 'La regla obligatoria es primero en expirar, primero en salir [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué niveles debe fijar una droguería para sus existencias?', respuesta: 'Mínimo, máximo y punto de reposición o de pedido.' },
    { objetivo: 2, pregunta: '¿Qué proporción de productos se dispensaba al menos una vez al día en el estudio de seis farmacias?', respuesta: 'El 3,2 %.' },
    { objetivo: 3, pregunta: '¿Cómo se calcula la rotación del inventario?', respuesta: 'Valor anual comprado dividido por el inventario promedio.' },
    { objetivo: 4, pregunta: '¿Qué proporción de los desabastecimientos retrasó el tratamiento en las farmacias irlandesas?', respuesta: 'El 80 %, 61 de 76.' },
  ],
  resumen: [
    'Las necesidades se programan con la población, el perfil epidemiológico y el consumo histórico, con mínimos, máximos y punto de pedido [3].',
    'Pocos productos concentran la mayor parte del gasto, y los productos médicos críticos merecen control estricto [2].',
    'La rotación muestra el dinero quieto: los productos de clase C pueden durar meses en inventario [2].',
    'La demanda tiene temporadas y picos, y los faltantes retrasan tratamientos [1,4].',
  ],
  referencias: [KARLSSON, JELIC, RES1403, HAYDEN],
  keywords: ['inventario', 'rotación', 'clasificación ABC', 'surtido', 'droguería', 'desabastecimiento'],
};
