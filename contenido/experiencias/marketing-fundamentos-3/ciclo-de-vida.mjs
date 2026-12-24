/**
 * Unidad 3, clase 1. Ciclo de vida del medicamento.
 *
 * Fuentes leídas en esta tarea: van der Gronde y otros, 2017, revisión
 * sistemática sobre ciclos de vida, con su figura 2; Dickson y Kent, 2021,
 * competencia genérica y precios, con su figura; Wouters y otros, 2017,
 * mercados de genéricos en Europa y Estados Unidos, el caso del ramipril;
 * Song y Han, 2016, estrategias ante la caída de la patente; Decreto 2085 de
 * 2002, protección de la información de nuevas entidades químicas; Binder y
 * Zeitlinger, 2024, para la duración de la patente.
 *
 * Herrera y su laboratorio son ficticios.
 */
import { GRONDE, DEC2085, SONG, DICKSON, BINDER, WOUTERS } from './fuentes.mjs';

export default {
  titulo: 'Ciclo de vida del medicamento: lanzamiento, madurez y pérdida de exclusividad',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la primera clase de la unidad 3 del Curso de Fundamentos del Marketing Farmacéutico. Un medicamento no se comunica igual el año en que sale que el año en que llegan sus competidores. En esta clase vas a recorrer su vida comercial, desde la patente hasta la llegada de los genéricos.',
  },
  objetivo: 'Al terminar vas a poder ubicar un medicamento en su ciclo de vida y anticipar qué cambia en su comunicación y en su mercado en cada etapa.',
  gancho: {
    titulo: 'Dieciocho meses para la última patente',
    texto: 'Herrera es gerente de producto de un laboratorio en Cartagena. Su antihipertensivo más vendido pierde la patente en dieciocho meses. La gerencia le pide tres cosas: una nueva presentación, una campaña de lealtad a la marca y un plan para el día en que lleguen los genéricos. ¿Qué de eso tiene sentido y qué puede salir mal?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/curva-de-ciclo-de-vida-de-un-medicamento.webp', ancho: 763, alto: 478,
      credito: { fuente: 'van der Gronde T, Uyl-de Groot CA, Pieters T. PLoS One. 2017;12(8):e0182613, figura 2', url: 'https://doi.org/10.1371/journal.pone.0182613', licencia: 'CC BY 4.0' },
      alt: 'Curva en inglés del ciclo de vida de un medicamento innovador: inversión negativa durante la investigación, luego ventas que crecen, llegan a un máximo y caen con la competencia.',
      pie: 'Arriba, las etapas: preclínica, clínica, introducción, crecimiento, madurez y declive. La zona naranja es el gasto, o expenditure; la verde, las ventas, o sales; la línea azul, las ganancias, o earnings. Primero hay años de inversión sin ventas; después del registro las ventas suben, y la competencia las hace caer [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/precio-de-la-marca-segun-competidores-genericos.webp', ancho: 780, alto: 391,
      credito: { fuente: 'Dickson SR, Kent T. JAMA Netw Open. 2021;4(11):e2133451, figura', url: 'https://doi.org/10.1001/jamanetworkopen.2021.33451', licencia: 'CC BY 4.0' },
      alt: 'Gráfico de puntos en inglés con el precio como fracción del precio de la marca, trimestre a trimestre, desde la llegada del primer genérico; los colores indican uno, dos, tres o cuatro fabricantes de genéricos.',
      pie: 'Cada punto es un trimestre desde que llegó el primer genérico, o quarters of generic competition. El eje vertical es el precio como fracción del que tenía la marca antes de la competencia. Con un fabricante el precio baja poco; con cuatro, queda cerca de un cuarto del original [4].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuántos años crees que se usa un medicamento en la práctica médica, contando su vida como marca y como genérico?', respuesta: 'En promedio, entre 20 y 25 años, porque la mayoría de los medicamentos de marca siguen como genéricos cuando vence la patente.' },
  ],
  objetivos: [
    'Describir las etapas del ciclo de vida comercial de un medicamento.',
    'Diferenciar la protección de la patente de la protección de los datos del registro.',
    'Reconocer las estrategias de la etapa de madurez y sus límites.',
    'Anticipar los cambios de precio y de participación cuando llegan los genéricos.',
  ],
  conceptos: [
    { icono: 'LineChart', termino: 'Ciclo de vida', definicion: 'Curva que describe la inversión, el crecimiento de las ventas, la madurez y la caída de un medicamento por la competencia y el fin de la patente [1].' },
    { icono: 'ShieldCheck', termino: 'Protección de datos', definicion: 'Periodo en que la información no divulgada de una nueva entidad química no puede usarse para aprobar otra solicitud sobre la misma entidad [2].' },
    { icono: 'Layers', termino: 'Extensión de línea', definicion: 'Variación de un producto existente, como una nueva formulación, que se apoya en el mismo principio activo [3].' },
    { icono: 'Percent', termino: 'Pérdida de exclusividad', definicion: 'Momento en que la marca empieza a competir con genéricos y su precio y su participación caen [4].' },
  ],
  mapa: {
    centro: 'Ciclo de vida',
    ramas: [
      { titulo: 'Antes', icono: 'FileCheck', nodos: ['Patente', 'Ensayos', 'Registro'] },
      { titulo: 'Lanzamiento', icono: 'Target', nodos: ['Indicación aprobada', 'Expectativas', 'Seguridad en revisión'] },
      { titulo: 'Madurez', icono: 'BarChart3', nodos: ['Ventas altas', 'Extensiones de línea', 'Nuevas indicaciones'] },
      { titulo: 'Exclusividad', icono: 'ShieldCheck', nodos: ['Patente de 20 años', 'Datos protegidos', 'Nueva entidad química'] },
      { titulo: 'Declive', icono: 'Percent', nodos: ['Genéricos', 'Caída de precio', 'Pérdida de participación'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una curva que se repite',
      parrafos: [
        'La vida comercial de casi todos los medicamentos sigue una forma parecida. Una revisión sistemática la describe como una curva en forma de campana [1]. Primero hay años de inversión en desarrollo. Después del registro, las ventas crecen rápido. Al final caen por la competencia y por el vencimiento de la patente [1].',
        'Los autores distinguen cuatro etapas [1]. La primera es la de pruebas y aprobación. La segunda es la expansión del mercado, con expectativas crecientes y nuevas indicaciones. La tercera es la madurez: ventas altas, pero también más críticas sobre la eficacia y los efectos adversos. La cuarta es la contracción del uso [1].',
        'El final comercial de una marca no es el final del medicamento. La mayoría de los medicamentos de marca siguen como genéricos cuando vence la patente [1]. En promedio, un medicamento se usa entre 20 y 25 años en la práctica médica [1]. Los biológicos siguen el mismo patrón, aunque con precios más altos y reglas propias para la competencia de sus copias [1].',
        'Para marketing, la consecuencia es práctica. El mensaje, el presupuesto y el público cambian en cada etapa. Lo que funciona en el lanzamiento puede ser inútil, o incluso riesgoso, en la madurez.',
      ],
    },
    {
      titulo: 'Antes del lanzamiento: patente y datos protegidos',
      parrafos: [
        'La exclusividad tiene dos fuentes distintas. La primera es la patente. Su duración es de 20 años contados desde la fecha de la solicitud [5]. La curva de la revisión ubica la patente al comienzo, antes de los ensayos clínicos [1]. Por eso parte de ese tiempo se consume antes de vender una sola caja.',
        'La segunda es la protección de los datos del registro sanitario. En Colombia, el Decreto 2085 de 2002 la regula para las nuevas entidades químicas [2]. Una nueva entidad química es un principio activo que no estaba incluido en las Normas Farmacológicas del país [2].',
        'Cuando se aprueba su comercialización, la información no divulgada no puede usarse como apoyo para aprobar otra solicitud sobre esa misma entidad química [2]. El plazo es de cinco años contados desde la aprobación de la comercialización en Colombia [2].',
        'La protección tiene límites. No cubre nuevos usos, segundas indicaciones, nuevas combinaciones, formulaciones, formas de dosificación ni nuevas vías de administración [2]. Y se pierde si el producto no se comercializa en el país un año después de obtener el permiso [2]. Tampoco aplica si el propio titular autoriza que otro use su información [2].',
      ],
    },
    {
      titulo: 'Lanzamiento y crecimiento',
      parrafos: [
        'En el lanzamiento, el medicamento llega con la evidencia de sus ensayos y con una indicación aprobada. La comunicación de esta etapa explica para qué sirve, en quién y con qué resultados. Es también la etapa con menos experiencia de uso real.',
        'La revisión lo dice con claridad. El balance entre beneficio y riesgo de un medicamento está en revisión constante [1]. Con el uso diario se documentan experiencias menos favorables y reportes sobre su eficacia y sus reacciones adversas [1]. Con el tiempo, además, alternativas nuevas y en apariencia mejores ganan atención [1]. Los autores lo describen como un proceso de selección y adaptación [1].',
        'Por eso el lanzamiento exige prudencia. Un mensaje que promete más de lo que mostraron los ensayos se desgasta pronto. Y cuando aparecen datos de seguridad nuevos, el laboratorio que exageró pierde credibilidad justo cuando más la necesita.',
      ],
    },
    {
      titulo: 'Madurez: defender el producto sin estirarlo',
      parrafos: [
        'En la madurez, las ventas están en su punto más alto. También aparecen alternativas nuevas y, según la revisión, más críticas sobre la eficacia y los efectos adversos [1]. La empresa busca alargar esta etapa.',
        'Un análisis de estrategias de la industria describe varias opciones de innovación sobre el mismo producto [3]. Las extensiones de línea, la aprobación en nuevas indicaciones, los productos de siguiente generación y el paso de venta con fórmula a venta libre [3].',
        'Un ejemplo es la formulación de liberación controlada de un antihipertensivo ya conocido [3]. Estas reformulaciones usan el mismo principio activo y tienen un camino de aprobación más corto [3].',
        'Hay una práctica más discutida. El término «evergreening» describe la maniobra de extender el monopolio más allá de la vida de la patente con patentes secundarias [3]. En Colombia, esos cambios no crean una nueva entidad química y no reciben una nueva protección de datos [2]. La pregunta útil es si la nueva versión aporta algo al paciente.',
      ],
    },
    {
      titulo: 'Cuando se acaba la exclusividad',
      parrafos: [
        'La caída puede ser abrupta. Las ventas de la atorvastatina de marca de Pfizer, el medicamento con fórmula más vendido de la historia según el análisis, cayeron de forma drástica al terminar su exclusividad en 2012 [3]. En 2009, al acercarse ese vencimiento, la empresa compró otra compañía por 68.000 millones de dólares [3]. Esa caída inmediata de los ingresos tras el fin de la patente se conoce como «patent cliff», el precipicio de la patente [3]. Es un problema mayor para la industria porque los grandes éxitos de ventas, con ingresos globales de más de 1000 millones de dólares al año, suelen pesar mucho en la facturación de una empresa [3].',
        'El precio también cae, y más cuando llegan más competidores. Un estudio analizó medicamentos de administración médica en Medicare entre 2005 y 2021 [4]. Un competidor genérico se asoció con una reducción media del precio del 14,9 % [4].',
        'Con dos competidores, la reducción fue del 32,7 %. Con tres, del 52 %. Con cuatro o más, la caída total llegó al 68,6 % frente al precio de la marca antes de la competencia [4]. En los biológicos la competencia puede ser más lenta. En 2018, el infliximab original aún tenía el 81 % de ese mercado en Medicare, aunque sus dos biosimilares costaban entre 17 % y 23 % menos [4].',
        'Frente a la caída, el análisis de estrategias describe otras salidas [3]. Una es aprovechar la marca con campañas y precios para sostener las ventas a corto plazo. Otra es lanzar una segunda marca a menor precio, una opción muy discutida pero poco usada por su problema de credibilidad [3]. Algunas empresas tienen su propia filial de genéricos [3].',
      ],
    },
    {
      titulo: 'Cada país, una curva distinta',
      parrafos: [
        'La velocidad del cambio depende de las reglas de cada mercado. Un estudio siguió el ramipril, un antihipertensivo, en cuatro países europeos tras perder la patente entre 2002 y 2003 [6]. El primer genérico tardó más de un año en el Reino Unido y en España, dos años en Suecia y tres en Francia [6].',
        'En el Reino Unido, el precio del genérico bajó a cerca de una quinta parte del de la marca en tres meses [6]. La marca mantuvo su precio, y el genérico se quedó con más del 90 % del mercado británico [6].',
        'En España, en cambio, el genérico entró a cerca del 60 % del precio de la marca y ganó participación despacio [6]. Los autores explican que las políticas de precio, prescripción y sustitución influyen en el precio y el uso de los genéricos [6].',
        'Para Herrera, la lección es concreta. No basta saber cuándo vence la patente. Hay que conocer cuántos competidores pueden llegar, a qué precio y con qué reglas de sustitución.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Las etapas del ciclo de vida y lo que cambia en la comunicación',
      alt: 'Tabla con cuatro etapas del ciclo de vida, lo que ocurre en el mercado y el foco de la comunicación en cada una.',
      columnas: ['Etapa', 'Qué ocurre', 'Foco de la comunicación'],
      filas: [
        ['Pruebas y aprobación', 'Inversión sin ventas', 'Preparar la evidencia y la indicación'],
        ['Expansión', 'Ventas y expectativas crecen', 'Indicación aprobada y resultados de los ensayos'],
        ['Madurez', 'Ventas altas y más críticas', 'Datos de uso real y seguridad actualizada'],
        ['Contracción', 'Competencia y vencimiento de la patente', 'Valor frente a las alternativas'],
      ],
      fuente: 'Etapas según van der Gronde y otros, 2017 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Caída del precio según el número de competidores genéricos',
      alt: 'Barras con la reducción media del precio de la marca: 14,9 % con un competidor, 32,7 % con dos, 52 % con tres y 68,6 % con cuatro o más.',
      eje: 'Reducción media del precio frente a la marca antes de la competencia, en %',
      barras: [
        { etiqueta: 'Un competidor', valor: 14.9, rotulo: '14,9 %', tono: 'normal' },
        { etiqueta: 'Dos competidores', valor: 32.7, rotulo: '32,7 %', tono: 'normal' },
        { etiqueta: 'Tres competidores', valor: 52, rotulo: '52 %', tono: 'alerta' },
        { etiqueta: 'Cuatro o más', valor: 68.6, rotulo: '68,6 %', tono: 'alerta' },
      ],
      nota: 'Medicamentos de administración médica en Medicare, Estados Unidos, 2005 a 2021, sin valores atípicos.',
      fuente: 'Dickson y Kent, 2021 [4].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Dos relojes distintos',
      texto: 'La patente dura 20 años desde la solicitud. La protección de datos de una nueva entidad química dura cinco años desde la aprobación en Colombia. Una nueva formulación o indicación no reinicia ese segundo reloj.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿La nueva versión tiene protección de datos?',
      alt: 'Flujo de dos preguntas para saber si un producto recibe protección de datos según el Decreto 2085 de 2002.',
      preguntas: [
        {
          pregunta: '¿El principio activo es nuevo para las Normas Farmacológicas de Colombia?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Es una nueva entidad química. Sigue a la siguiente pregunta [2].', tono: 'bien', sigue: true },
            { cuando: 'No, es una nueva formulación, indicación o vía', hacer: 'No recibe protección de datos; compite por lo que aporta al paciente [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Se comercializa en el país dentro del año siguiente a su aprobación?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Tiene cinco años de protección desde la aprobación [2].', tono: 'bien' },
            { cuando: 'No', hacer: 'Pierde la protección de datos [2].', tono: 'alerta' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué caracteriza la etapa de madurez de un medicamento?',
      opciones: [
        { texto: 'Ventas altas acompañadas de más críticas sobre su eficacia y seguridad.', correcta: true, retro: 'Correcto. Así la describe la revisión de ciclos de vida [1].' },
        { texto: 'Años de inversión en investigación sin ninguna venta todavía.', correcta: false, retro: 'Eso ocurre antes del registro.' },
        { texto: 'La llegada del primer genérico con la caída inmediata del precio.', correcta: false, retro: 'Eso corresponde al final de la exclusividad.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un laboratorio aprueba una nueva vía de administración de un principio activo conocido. ¿Recibe protección de datos en Colombia?',
      opciones: [
        { texto: 'Sí, cinco años contados desde la aprobación de la nueva vía.', correcta: false, retro: 'Las nuevas vías no se consideran nueva entidad química.' },
        { texto: 'No, porque no es una nueva entidad química.', correcta: true, retro: 'Correcto. El Decreto 2085 de 2002 lo excluye expresamente [2].' },
        { texto: 'Sí, veinte años, porque se suma a la patente original.', correcta: false, retro: 'Patente y protección de datos son cosas distintas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Según el estudio de Medicare, ¿cuánto bajó en promedio el precio con cuatro o más competidores genéricos?',
      opciones: [
        { texto: 'Alrededor del 15 %, igual que con un solo competidor.', correcta: false, retro: 'El 14,9 % corresponde a un solo competidor.' },
        { texto: 'Cerca del 69 % frente al precio previo de la marca.', correcta: true, retro: 'Exacto: 68,6 % [4].' },
        { texto: 'Nada, porque la marca conserva siempre su precio.', correcta: false, retro: 'El precio cae más a medida que entran competidores.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Mira un medicamento maduro', texto: 'Revisa la ficha de la metformina, un medicamento con décadas de uso y muchos genéricos, y piensa qué comunicaría hoy un laboratorio sobre él.', boton: 'Ver la ficha', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa los asuntos regulatorios', texto: 'El examen de asuntos regulatorios te ayuda a afianzar las reglas del registro sanitario que marcan cada etapa del ciclo de vida.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Herrera revisa las tres propuestas de la gerencia',
    enunciado: 'La gerencia propone una nueva presentación de liberación prolongada, una campaña de lealtad a la marca y un plan para la llegada de los genéricos.',
    pasos: [
      { titulo: 'Nueva presentación', accion: 'Verifica si aporta algo al paciente, como menos tomas al día, y si tiene evidencia propia.', porque: 'Una reformulación no es una nueva entidad química y no recibe protección de datos [2].' },
      { titulo: 'Etapa', accion: 'Ubica el producto en la madurez, con ventas altas y alternativas nuevas.', porque: 'Esa etapa trae más críticas sobre eficacia y seguridad [1].' },
      { titulo: 'Escenario de precio', accion: 'Calcula ventas con uno, dos, tres y cuatro competidores.', porque: 'La caída media del precio va del 14,9 % al 68,6 % según los competidores [4].' },
      { titulo: 'Reglas del mercado', accion: 'Revisa cómo se prescriben y sustituyen genéricos en cada canal.', porque: 'Esas políticas explican por qué la curva cambia de un país a otro [6].' },
    ],
    conclusion: 'Herrera presenta un plan con la nueva presentación solo si tiene valor clínico demostrado, y con escenarios de precio realistas para el día de la competencia.',
  },
  practica: {
    titulo: 'El plan de un producto maduro',
    objetivo: [1, 3, 4],
    enunciado: 'Un analgésico de marca lleva quince años en el mercado. Sus ventas son altas, pero ya hay dos genéricos y se esperan dos más. El equipo propone pasarlo a venta libre y lanzar una combinación con otro principio activo.',
    preguntas: [
      '¿En qué etapa del ciclo de vida está el producto?',
      '¿Qué estrategias de la madurez está proponiendo el equipo?',
      '¿Qué le puede pasar al precio cuando lleguen los otros dos genéricos?',
    ],
    pistas: [
      'Piensa en las ventas, la competencia y los años en el mercado.',
      'Revisa las estrategias de innovación sobre el mismo producto.',
      'Mira la reducción media según el número de competidores.',
    ],
    solucion: [
      'Entre la madurez y la contracción, con competencia genérica ya presente [1].',
      'El paso de fórmula a venta libre y una extensión de línea con una combinación [3].',
      'Con cuatro competidores, la reducción media del precio llegó al 68,6 % en el estudio de Medicare [4].',
    ],
  },
  caso: {
    titulo: 'La campaña de lealtad',
    objetivo: [4],
    contexto: 'Faltan tres meses para que lleguen los genéricos. La gerencia quiere una campaña que diga que «solo la marca original garantiza el resultado».',
    pregunta: '¿Qué le recomienda Herrera?',
    opciones: [
      { texto: 'Lanzarla, porque así se conserva toda la participación de la marca.', correcta: false, retro: 'En el Reino Unido, la marca perdió más del 90 % del mercado pese a mantener su precio.' },
      { texto: 'Planear con escenarios de precio y competir con información veraz.', correcta: true, retro: 'Correcto. El precio y la participación dependen de los competidores y de las reglas [6].' },
      { texto: 'Retirar la marca antes de que lleguen los genéricos.', correcta: false, retro: 'La mayoría de los medicamentos siguen usándose por años tras la patente.' },
    ],
  },
  errores: [
    { error: 'Creer que la patente y la protección de datos son lo mismo.', correccion: 'La patente dura 20 años desde la solicitud; los datos de una nueva entidad química se protegen cinco años desde la aprobación [2,5].' },
    { error: 'Esperar que una nueva formulación renueve la exclusividad.', correccion: 'Formulaciones, indicaciones y vías nuevas no son nueva entidad química [2].' },
    { error: 'Prometer en el lanzamiento más de lo que mostraron los ensayos.', correccion: 'El balance entre beneficio y riesgo se revisa con el uso real [1].' },
    { error: 'Planear como si el precio no fuera a cambiar.', correccion: 'Con cuatro o más competidores, el precio bajó en promedio un 68,6 % [4].' },
    { error: 'Copiar la curva de otro país.', correccion: 'El ramipril perdió mercado a ritmos muy distintos en cuatro países europeos [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las cuatro etapas del ciclo de vida según la revisión?', respuesta: 'Pruebas y aprobación, expansión del mercado, madurez y contracción del uso.' },
    { objetivo: 2, pregunta: '¿Cuánto dura la protección de datos de una nueva entidad química en Colombia?', respuesta: 'Cinco años desde la aprobación de la comercialización en el país.' },
    { objetivo: 3, pregunta: '¿Qué es el «evergreening»?', respuesta: 'Extender el monopolio más allá de la patente con patentes secundarias.' },
    { objetivo: 4, pregunta: '¿Qué participación logró el ramipril genérico en el Reino Unido?', respuesta: 'Más del 90 % del mercado.' },
  ],
  resumen: [
    'La vida comercial de un medicamento sigue una curva de inversión, crecimiento, madurez y caída [1].',
    'La patente y la protección de datos son dos exclusividades distintas, y la segunda no se renueva con cambios menores [2,5].',
    'En la madurez hay estrategias legítimas, como nuevas indicaciones, y prácticas discutidas, como las patentes secundarias [3].',
    'Con los genéricos, el precio cae más cuantos más competidores llegan, a ritmos distintos según el país [4,6].',
  ],
  referencias: [GRONDE, DEC2085, SONG, DICKSON, BINDER, WOUTERS],
  keywords: ['ciclo de vida del medicamento', 'patente', 'protección de datos', 'pérdida de exclusividad', 'genéricos', 'marketing farmacéutico'],
};
