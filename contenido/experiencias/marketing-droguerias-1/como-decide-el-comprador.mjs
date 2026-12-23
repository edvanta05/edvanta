/**
 * Unidad 1, clase 2. Cómo decide el comprador en la farmacia.
 *
 * Leídos en el texto completo de PMC: Pietrusiewicz y otros, 2021, con sus
 * figuras 2 y 3; Heikkilä y otros, 2011; Aziz y otros, 2018; Hindi y otros,
 * 2018. Resolución 1896 de 2023, artículos 6, 7 y 15, y Decreto 2200 de 2005,
 * artículo 20, en la compilación jurídica del INVIMA. OMS 1998, página 11.
 *
 * Pardo y su cadena son ficticios.
 */
import { DEC2200SF, PIETRUSIEWICZ, RES1896, HEIKKILA, AZIZ, HINDI, OMSAUTO } from './fuentes.mjs';

export default {
  titulo: 'Cómo decide el comprador en la farmacia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase del Curso de Marketing en Droguerías y Farmacias. Hoy vas a mirar el momento en que una persona elige un producto frente al mostrador. Vas a ver qué pesa más en esa decisión, cuánto influye quien atiende y por qué ese consejo a veces responde a intereses distintos de la salud. También vas a ver qué promociones permite la norma colombiana.',
  },
  objetivo: 'Al terminar vas a poder explicar qué influye en la elección de un producto en la farmacia: recomendación, marca, precio y exhibición.',
  gancho: {
    titulo: 'El antigripal que más se vende',
    texto: 'Pardo dirige una pequeña cadena de droguerías en Bucaramanga. Al revisar las ventas de diciembre ve algo curioso: el antigripal que más se vendió no es el más anunciado ni el más barato. Es el que los auxiliares ofrecen cuando alguien pide algo para la gripa. Un laboratorio les había prometido un premio al punto que más vendiera. ¿Quién decidió realmente esas compras?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un farmacéutico con bata revisa una caja de medicamento frente a estanterías llenas de productos.',
      pie: 'Frente a la estantería, el comprador decide entre muchas opciones parecidas. Quien atiende puede inclinar esa decisión.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/productos-recomendados-para-el-resfriado-comun.webp', ancho: 708, alto: 1107,
      credito: { fuente: 'Pietrusiewicz M, Kopa-Stojak PN, Pawliczak R. BMC Fam Pract. 2021;22:216, figura 2', url: 'https://doi.org/10.1186/s12875-021-01561-2', licencia: 'CC BY 4.0' },
      alt: 'Tres gráficos de barras con los principios activos recomendados por farmacéuticos para el resfriado común. En tabletas, la inosina pranobex lidera con 182 pacientes; entre los complementos, la xilometazolina nasal con 158.',
      pie: 'Productos para el resfriado que recomendaron farmacéuticos de Polonia en 502 consultas. El más recomendado en tabletas fue la inosina pranobex, en 182 consultas [2].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/razones-del-farmaceutico-para-recomendar-un-producto.webp', ancho: 777, alto: 365,
      credito: { fuente: 'Pietrusiewicz M, Kopa-Stojak PN, Pawliczak R. BMC Fam Pract. 2021;22:216, figura 3', url: 'https://doi.org/10.1186/s12875-021-01561-2', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales con las razones de los farmacéuticos para recomendar un producto: análisis de las necesidades del paciente 240, precio 108, creencia en la eficacia 80 y enfoque de marketing de la farmacia 75.',
      pie: 'Por qué recomendaron lo que recomendaron. En 75 de 502 consultas, la razón principal fue el marketing, incluidas recompensas económicas [2].',
    },
  ],
  activacion: [
    { pregunta: 'Cuando compras algo para la gripa, ¿eliges tú o dejas que te recomienden?', respuesta: 'Mucha gente pide consejo en el mostrador. Por eso quien atiende tiene tanto poder sobre la compra.' },
    { pregunta: '¿Qué crees que pesa más al elegir un medicamento: la marca o el precio?', respuesta: 'En una encuesta finlandesa, el precio pesó mucho más que la marca. Lo verás con cifras en esta clase.' },
  ],
  objetivos: [
    'Explicar qué factores influyen en la elección de un producto en la farmacia.',
    'Reconocer cuándo una recomendación responde a la necesidad del paciente y cuándo a otros intereses.',
    'Distinguir las promociones de venta libre permitidas de las prohibidas.',
    'Proponer una forma de atender al comprador que respete la norma y su decisión.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Recomendación en el mostrador', definicion: 'Consejo de quien atiende sobre qué producto llevar; en Colombia, el dispensador no puede recomendar el uso de medicamentos [1].' },
    { icono: 'Target', termino: 'Enfoque de escopeta', definicion: 'Recomendar varios productos para cubrir todos los síntomas, aunque algunos tengan poca evidencia o sean innecesarios [2].' },
    { icono: 'Percent', termino: 'Promoción', definicion: 'Beneficio comercial ofrecido al consumidor, que en venta libre solo puede tomar las formas que la norma permite [3].' },
    { icono: 'Tag', termino: 'Incentivo', definicion: 'Ofrecimiento de bonificaciones, dinero o bienes para provocar una acción; prohibido en venta libre para consumidores y vendedores [3].' },
  ],
  mapa: {
    centro: 'La decisión de compra en la farmacia',
    ramas: [
      { titulo: 'Quien atiende', icono: 'Users', nodos: ['Necesidad del paciente', 'Precio', 'Marketing e incentivos'] },
      { titulo: 'El comprador', icono: 'UserCheck', nodos: ['Precio', 'Familiaridad', 'Disponibilidad'] },
      { titulo: 'La publicidad', icono: 'Eye', nodos: ['Fuente de información', 'Leyendas obligatorias'] },
      { titulo: 'Las promociones', icono: 'Percent', nodos: ['Contenido adicional', 'Descuento en el empaque', 'Sin incentivos'] },
      { titulo: 'La norma', icono: 'Gavel', nodos: ['No recomendar', 'No inducir sustituciones'] },
    ],
  },
  secciones: [
    {
      titulo: 'Quién decide en el mostrador',
      parrafos: [
        'Muchas personas con un resfriado van a la farmacia en lugar de ir al médico para recibir consejo y tratamiento [2]. En ese momento, la decisión de compra se reparte entre lo que la persona trae en mente y lo que le dicen al otro lado del mostrador.',
        'Un estudio en Polonia lo midió de cerca. Veintisiete farmacéuticos de cuatro farmacias de una gran red en Lodz registraron cada consulta por resfriado en la que el paciente pidió consejo y compró un producto [2]. Reunieron 502 consultas entre diciembre de 2019 y febrero de 2020 [2].',
        'Casi dos de cada tres pacientes tenían entre 18 y 40 años, y la mayoría reportó dos de los cinco síntomas de la lista [2]. Es decir, eran casos comunes, de los que llegan todos los días a cualquier droguería. Y en todos hubo venta, porque el estudio solo registró las consultas que terminaron en una compra [2].',
      ],
    },
    {
      titulo: 'Lo que recomienda quien atiende',
      parrafos: [
        'En cuatro de cada cinco consultas, los farmacéuticos recomendaron un producto con paracetamol [2]. En una de cada tres, sumaron un descongestionante nasal, una inosina o un mucolítico [2]. Cada síntoma empujaba hacia ciertos productos. La fiebre se asoció con más analgésicos, inosinas, mucolíticos y productos para la garganta [2]. La secreción nasal, con más paracetamol, inosinas, antihistamínicos y descongestionantes [2].',
        'El producto en tabletas más recomendado fue la inosina pranobex, en el 36,3 % de las consultas [2]. En un tercio de las consultas se recomendó un producto antiviral, aunque los autores recuerdan que ningún antiviral está autorizado para tratar el resfriado [2]. Además, en el 69,7 % de las consultas se recomendó un tratamiento complementario [2].',
        'Los autores describen la estrategia como un enfoque de escopeta: recomendar productos según cada síntoma, aunque algunos tengan poca evidencia o sean innecesarios [2]. En muchos casos, las recomendaciones no coincidían con las mejores prácticas vigentes [2].',
        'Las combinaciones eran frecuentes. En el 22,3 % de las consultas, el paciente recibió tres productos: uno soluble, una tableta y un complemento [2]. La combinación más común unía paracetamol, un antiviral y un mucolítico [2]. Y uno de cada tres pacientes recibió un mucolítico para la tos en lugar de un antitusivo [2]. Más productos por cliente suben la venta. No siempre mejoran la salud.',
      ],
    },
    {
      titulo: 'Por qué se recomienda lo que se recomienda',
      parrafos: [
        'Los farmacéuticos también registraron la razón de cada recomendación. En el 47 % de las consultas dijeron basarse solo en las quejas, la historia y las necesidades del paciente [2]. En el 21,5 %, el precio fue el factor principal, y en el 15,9 %, su creencia en la eficacia del producto [2]. Dicho de otro modo, en más de la mitad de las consultas la razón principal no fue la necesidad del paciente [2].',
        'En el 14,9 % de las consultas, la razón principal fue un enfoque de marketing de la propia farmacia o externo [2]. Incluía recompensas económicas u otros beneficios pagados por la industria o sus representantes [2].',
        'Los autores señalan cuatro causas del consejo desviado. Falta de formación, falta de tiempo para evaluar al paciente, desconocimiento de la evidencia, y el marketing con sus incentivos, como cumplir metas de venta o ganar bonos [2]. Es lo que vivió el equipo de Pardo con el premio al punto que más vendiera.',
        'En Colombia, la norma corta ese camino. El dispensador no puede recomendar el uso de medicamentos ni inducir la compra de uno que reemplace al prescrito o al solicitado [1]. Y las promociones de venta libre no pueden incluir incentivos en dinero o en especie para quien vende [3].',
      ],
    },
    {
      titulo: 'Precio, familiaridad y disponibilidad',
      parrafos: [
        '¿Y el comprador? Una encuesta poblacional en Finlandia preguntó qué influía en la elección de los medicamentos formulados, cinco años después de introducir la sustitución por genéricos [4]. Respondieron 1844 personas, el 62 % de las encuestadas [4]. En Finlandia, la sustitución por genéricos es obligatoria desde abril de 2003, aunque el paciente o el médico pueden negarse [4].',
        'Los tres factores más importantes fueron el precio, para el 72 %, la familiaridad con el medicamento, para el 56 %, y la disponibilidad, para el 42 % [4]. Muy atrás quedaron el fabricante, con el 10 %, y el nombre de marca, con el 8 % [4]. El color de la tableta y la apariencia del empaque apenas llegaron al 1 % [4]. El precio pesó más en las mujeres, en los menores de 60 años y en quienes no usaban medicamentos formulados con regularidad [4].',
        'Para quienes habían rechazado la sustitución, la familiaridad fue lo más importante [4]. Es una pista útil para el mostrador: el cliente que pide lo de siempre suele estar buscando lo conocido, no la marca por sí misma. La exhibición, el otro factor que suele mencionarse, la estudiarás a fondo en la unidad 3.',
      ],
    },
    {
      titulo: 'Publicidad y promociones: lo que permite la norma',
      parrafos: [
        'La publicidad también pesa. En farmacias de Punjab, los anuncios en medios fueron la fuente de información más común de quienes se automedicaban, con el 46,7 % [5]. Casi la mitad pensaba que su enfermedad era demasiado leve para consultar al médico [5]. Esa persona llega al mostrador con una idea de lo que quiere, sembrada por un anuncio.',
        'En Colombia, solo se pueden hacer promociones de productos de venta libre, y de cuatro tipos [3]. Empaque con contenido adicional del mismo producto. Cupones de descuento o el mensaje «ahorre» impresos en el empaque. Elementos útiles para administrar el producto. Y recordatorios de marca sin referencias a su uso terapéutico [3]. Ese recordatorio puede acompañar al producto, pero no puede mencionar su indicación ni un uso que no esté aprobado [3].',
        'No se permiten promociones para incentivar la compra de medicamentos de venta bajo fórmula [3]. Toda promoción debe expresar con claridad el beneficio, indicar sus condiciones y no inducir a engaño [3]. Y la publicidad de medicamentos debe llevar leyendas como «No exceder su consumo» y «Si los síntomas persisten, consultar al médico» [3]. Además, quien haga una promoción debe comunicarla al INVIMA antes de ponerla en marcha [3].',
      ],
    },
    {
      titulo: 'Lo que el comprador espera del mostrador',
      parrafos: [
        'El público reconoce un terreno propio a la farmacia: el consejo sobre medicamentos. En una encuesta del Reino Unido, el 69 % prefería al farmacéutico para ese consejo, frente al 25 % que prefería al médico [6]. Pero tres estudios mostraron desconfianza hacia los motivos comerciales del farmacéutico [6]. Y el ambiente de tienda no parecía el mejor lugar para una conversación privada de salud [6].',
        'La Organización Mundial de la Salud resume el equilibrio. La venta sostiene a la farmacia, pero la selección del producto debe responder a la necesidad y las circunstancias del paciente, con un juicio informado [7]. Cuando el consejo se compra con un premio, la confianza que lo hace valioso se pierde.',
        'La misma organización describe cómo debe ser ese consejo. Quien atiende inicia el diálogo y hace las preguntas clave [7]. Da información objetiva sobre los medicamentos [7]. Y ayuda a la persona a automedicarse de forma responsable o la remite al médico cuando hace falta [7]. Ese es el estándar con el que conviene medir el trabajo del mostrador.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Qué pesa al elegir un medicamento formulado',
      alt: 'Seis barras de una encuesta finlandesa. Precio 72 %; familiaridad 56 %; disponibilidad 42 %; fabricante 10 %; nombre de marca 8 %; apariencia del empaque 1 %.',
      eje: 'Porcentaje que lo puso entre los tres factores más importantes',
      barras: [
        { etiqueta: 'Precio', valor: 72, rotulo: '72 %', tono: 'alto' },
        { etiqueta: 'Familiaridad', valor: 56, rotulo: '56 %', tono: 'alto' },
        { etiqueta: 'Disponibilidad', valor: 42, rotulo: '42 %', tono: 'normal' },
        { etiqueta: 'Fabricante', valor: 10, rotulo: '10 %', tono: 'normal' },
        { etiqueta: 'Nombre de marca', valor: 8, rotulo: '8 %', tono: 'normal' },
        { etiqueta: 'Apariencia del empaque', valor: 1, rotulo: '1 %', tono: 'normal' },
      ],
      nota: 'Encuesta sobre medicamentos formulados en Finlandia. En venta libre, el peso de cada factor puede ser distinto.',
      fuente: 'Heikkilä y otros, 2011 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Promociones en la droguería según la Resolución 1896',
      alt: 'Tabla con cinco prácticas promocionales y si están permitidas o prohibidas.',
      columnas: ['Práctica', '¿Se permite?', 'Condición'],
      filas: [
        ['Empaque con contenido adicional', 'Sí', 'Solo en venta libre y del mismo producto [3]'],
        ['Cupón o mensaje «ahorre» en el empaque', 'Sí', 'Impreso en el empaque para que el descuento llegue al consumidor [3]'],
        ['Elemento para administrar el producto', 'Sí', 'Debe buscar adherencia y uso racional [3]'],
        ['Premio o bono al vendedor', 'No', 'Incentivo en dinero o en especie prohibido [3]'],
        ['Promoción de un medicamento con fórmula', 'No', 'No se permite incentivar su compra [3]'],
      ],
      fuente: 'Resolución 1896 de 2023, artículo 7.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Esta promoción se puede hacer en la droguería?',
      alt: 'Flujo de tres preguntas: la condición de venta del producto, quién recibe el beneficio y qué forma tiene el beneficio.',
      preguntas: [
        {
          pregunta: '¿El producto es de venta libre?',
          respuestas: [
            { cuando: 'No, es de venta con fórmula', hacer: 'No se puede promocionar al público [3].', tono: 'alto' },
            { cuando: 'Sí, es de venta libre', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Quién recibe el beneficio?',
          respuestas: [
            { cuando: 'El personal que vende', hacer: 'Es un incentivo prohibido [3].', tono: 'alto' },
            { cuando: 'El consumidor', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Qué forma tiene el beneficio?',
          respuestas: [
            { cuando: 'Dinero o un regalo ajeno al producto', hacer: 'Es un incentivo prohibido [3].', tono: 'alerta' },
            { cuando: 'Contenido extra, descuento en el empaque o ayuda para usarlo', hacer: 'Está permitido si se comunica con claridad [3].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'idea',
      titulo: 'El consejo es el producto',
      texto: 'Lo que el público valora de la farmacia es el consejo sobre medicamentos. Una droguería que lo protege de los incentivos tiene algo que la competencia no puede copiar con un descuento.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué proporción de las recomendaciones del estudio polaco se basó principalmente en el marketing?',
      opciones: [
        { texto: 'Cerca del 15 %, incluidas recompensas económicas.', correcta: true, retro: 'Correcto. Fue el 14,9 % de las consultas.' },
        { texto: 'Casi ninguna, porque todas siguieron las guías clínicas vigentes.', correcta: false, retro: 'Muchas recomendaciones no coincidían con las mejores prácticas.' },
        { texto: 'Más de la mitad de todas las consultas registradas.', correcta: false, retro: 'La razón más frecuente fue la necesidad del paciente, con el 47 %.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 1,
      pregunta: 'Según la encuesta finlandesa, ¿qué factor pesó más al elegir un medicamento?',
      opciones: [
        { texto: 'El nombre de marca del medicamento.', correcta: false, retro: 'La marca pesó solo para el 8 %.' },
        { texto: 'El precio del medicamento.', correcta: true, retro: 'Exacto. Fue importante para el 72 %.' },
        { texto: 'La apariencia del empaque.', correcta: false, retro: 'La apariencia del empaque apenas llegó al 1 %.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Cuál de estas promociones está permitida en Colombia?',
      opciones: [
        { texto: 'Un cupón de descuento impreso en el empaque de un producto de venta libre.', correcta: true, retro: 'Correcto. Es uno de los cuatro tipos permitidos.' },
        { texto: 'Un bono para el auxiliar por cada caja vendida.', correcta: false, retro: 'Es un incentivo al personal que vende, y está prohibido.' },
        { texto: 'Un descuento por comprar un antihipertensivo de venta con fórmula.', correcta: false, retro: 'No se permiten promociones de medicamentos de venta con fórmula.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa el paracetamol', texto: 'El paracetamol estuvo en cuatro de cada cinco recomendaciones para el resfriado. Repasa su dosis máxima y sus riesgos en la ficha del acetaminofén.', boton: 'Ver acetaminofén', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Repasa la norma', texto: 'Las reglas de publicidad y promoción vienen del marco regulatorio colombiano. Ponte a prueba con el examen de asuntos regulatorios.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Pardo rediseña su plan de diciembre',
    enunciado: 'Pardo decide que el próximo diciembre sus droguerías venderán más sin comprar la recomendación de sus auxiliares.',
    pasos: [
      { titulo: 'Rechazar el premio', accion: 'Le comunica al laboratorio que no participará en concursos de ventas para el personal.', porque: 'La norma prohíbe incentivos en dinero o en especie al personal que vende productos de venta libre [3].' },
      { titulo: 'Formar al equipo', accion: 'Capacita a los auxiliares para preguntar síntomas, duración y otros medicamentos antes de entregar un producto.', porque: 'La falta de formación y de tiempo explica buena parte del consejo desviado [2].' },
      { titulo: 'Respetar lo pedido', accion: 'Instruye al equipo para no cambiar lo que el cliente pide y dar pautas de uso adecuado.', porque: 'El dispensador no puede inducir la compra de un producto que sustituya al solicitado [1].' },
      { titulo: 'Competir con promociones permitidas', accion: 'Negocia con los laboratorios empaques con contenido adicional y descuentos impresos en el empaque.', porque: 'Son dos de los cuatro tipos de promoción que permite la norma para venta libre [3].' },
    ],
    conclusion: 'Las ventas ya no dependen de quién gana el premio, y los clientes reciben consejo sin un interés escondido.',
  },
  practica: {
    titulo: 'La propuesta del laboratorio',
    objetivo: [3, 4],
    enunciado: 'Un laboratorio propone a una droguería tres acciones para su nuevo jarabe para la tos de venta libre: regalar un vasito dosificador con cada frasco, pagar al personal un bono por cada frasco vendido y entregar a los clientes una boleta para rifar un televisor.',
    preguntas: [
      '¿Cuál de las tres acciones está permitida?',
      '¿Por qué no se permite el bono al personal?',
      '¿Qué problema tiene la rifa del televisor?',
    ],
    pistas: [
      'Revisa los cuatro tipos de promoción permitidos.',
      'Piensa en a quién está dirigido el incentivo.',
      'Piensa si el beneficio tiene relación con el uso del producto.',
    ],
    solucion: [
      'El vasito dosificador, porque es un elemento útil para administrar el producto [3].',
      'Porque es un incentivo en dinero al personal que vende el producto, y la norma lo prohíbe [3].',
      'Es un incentivo en especie al consumidor que no está entre los tipos de promoción permitidos [3].',
    ],
  },
  caso: {
    titulo: 'El cliente que pide algo para la tos',
    objetivo: [2, 4],
    contexto: 'Un hombre de 35 años pide algo para la tos. El auxiliar sabe que el laboratorio de un jarabe paga a la droguería por ubicarlo en la vitrina principal.',
    pregunta: '¿Qué debería hacer el auxiliar?',
    opciones: [
      { texto: 'Ofrecerle de una vez el jarabe de la vitrina principal.', correcta: false, retro: 'Eso sería recomendar un medicamento por un interés comercial, y está prohibido.' },
      { texto: 'Preguntar síntomas y duración, y remitir si hay señales de alarma.', correcta: true, retro: 'Correcto. Escuchar la necesidad es el primer paso de un buen consejo.' },
      { texto: 'Venderle un jarabe, un antigripal y un mucolítico para cubrir todo.', correcta: false, retro: 'Es el enfoque de escopeta: varios productos, algunos innecesarios.' },
    ],
  },
  errores: [
    { error: 'Pensar que el cliente siempre elige por la marca.', correccion: 'En la encuesta finlandesa pesaron mucho más el precio, la familiaridad y la disponibilidad [4].' },
    { error: 'Premiar al personal por vender una marca.', correccion: 'Está prohibido y desvía el consejo hacia el incentivo [2,3].' },
    { error: 'Recomendar un producto para cada síntoma.', correccion: 'Es el enfoque de escopeta, que suma productos con poca evidencia o innecesarios [2].' },
    { error: 'Promocionar un medicamento de venta con fórmula en la droguería.', correccion: 'La norma no permite promociones que incentiven su compra [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles fueron los tres factores que más pesaron en la elección de medicamentos en Finlandia?', respuesta: 'El precio, la familiaridad y la disponibilidad.' },
    { objetivo: 1, pregunta: '¿Cuál fue la fuente de información más común de quienes se automedicaban en Punjab?', respuesta: 'Los anuncios en medios, con el 46,7 %.' },
    { objetivo: 2, pregunta: '¿Qué es el enfoque de escopeta?', respuesta: 'Recomendar productos según cada síntoma, aunque algunos tengan poca evidencia o sean innecesarios.' },
    { objetivo: 2, pregunta: '¿Qué causas del consejo desviado señalan los autores del estudio polaco?', respuesta: 'Falta de formación, falta de tiempo, desconocimiento de la evidencia y el marketing con sus incentivos.' },
    { objetivo: 3, pregunta: 'Nombra dos tipos de promoción permitidos para venta libre.', respuesta: 'Empaque con contenido adicional y cupones de descuento impresos en el empaque. También elementos para administrar el producto y recordatorios de marca.' },
    { objetivo: 3, pregunta: '¿Se puede premiar al personal por vender un producto de venta libre?', respuesta: 'No. La norma prohíbe incentivos en dinero o en especie al personal que vende.' },
  ],
  resumen: [
    'Cuando el comprador pide consejo, quien atiende inclina la compra, y no siempre por la necesidad del paciente [2].',
    'Precio, familiaridad y disponibilidad pesaron mucho más que la marca o el empaque en la elección de medicamentos [4].',
    'En venta libre solo se permiten cuatro tipos de promoción y ningún incentivo a consumidores o vendedores [3].',
    'El dispensador no puede recomendar medicamentos ni inducir sustituciones; su valor está en un consejo sin intereses escondidos [1,6].',
  ],
  referencias: [DEC2200SF, PIETRUSIEWICZ, RES1896, HEIKKILA, AZIZ, HINDI, OMSAUTO],
  keywords: ['decisión de compra en farmacia', 'recomendación del farmacéutico', 'promociones de venta libre', 'Resolución 1896 de 2023', 'incentivos en droguerías', 'consumidor de medicamentos'],
};
