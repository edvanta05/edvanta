/**
 * Unidad 3, clase 3. Precio y acceso en Colombia.
 *
 * Fuentes leídas en esta tarea: Circular 03 de 2013 de la Comisión Nacional
 * de Precios de Medicamentos y Dispositivos Médicos, artículos 2 a 20; ABECÉ
 * de regulación de precios de 2019; Ley 1751 de 2015, artículo 23 y su
 * parágrafo; Leon y otros, 2025, márgenes de distribución e impuestos en 35
 * países, con su figura 4; Prada y otros, 2018, gasto público tras el control
 * directo; Ramirez-Agudelo y Pinilla-Roncancio, 2023, gasto catastrófico en
 * salud, con su figura 1.
 *
 * Salcedo y su laboratorio son ficticios.
 */
import { LEON, ABECE, CIRC03, RAMIREZ, LEY1751, PRADA } from './fuentes.mjs';

export default {
  titulo: 'Precio y acceso: regulación de precios y decisión de compra en Colombia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase de la unidad 3 del Curso de Fundamentos del Marketing Farmacéutico. En Colombia, el precio de un medicamento no lo decide solo el laboratorio. En esta clase vas a ver cómo se regula, quién paga y por qué eso cambia la decisión de compra.',
  },
  objetivo: 'Al terminar vas a poder explicar cómo influyen la regulación de precios y el pagador en la decisión de compra de un medicamento en Colombia.',
  gancho: {
    titulo: 'Un aumento del 12 %',
    texto: 'Salcedo trabaja en precios y acceso de un laboratorio en Villavicencio. Su anticoagulante compite con solo dos productos más, y la gerencia quiere subirle el precio un 12 % este año. Salcedo sospecha que ese precio ya está por encima de la referencia internacional. ¿Qué puede pasar si lo suben?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/componentes-del-precio-final-por-pais.webp', ancho: 676, alto: 725,
      credito: { fuente: 'Leon G, Carbonel C, Rampuria A, et al. Eur J Health Econ. 2024;26(3):513–36, figura 4', url: 'https://doi.org/10.1007/s10198-024-01706-x', licencia: 'CC BY 4.0' },
      alt: 'Barras en inglés con la parte del precio final que corresponde a márgenes e impuestos en 35 países, para medicamentos de precio alto, medio y bajo; Colombia aparece con la sigla CO.',
      pie: 'Cada barra es un país; CO es Colombia. Muestra qué parte del precio final se va en márgenes de distribución e impuesto al valor agregado, o VAT, para un medicamento de precio alto, high; medio, mid; y bajo, low. En Colombia esa parte es cercana al 20 % en los tres niveles [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/gasto-de-bolsillo-en-salud-por-departamento.webp', ancho: 730, alto: 425,
      credito: { fuente: 'Ramirez-Agudelo JL, Pinilla-Roncancio M. PLoS One. 2023;18(7):e0288973, figura 1', url: 'https://doi.org/10.1371/journal.pone.0288973', licencia: 'CC BY 4.0' },
      alt: 'Barras apiladas en inglés con la composición del gasto de bolsillo en salud por departamento de Colombia, en hogares con gasto catastrófico; el segmento oscuro inferior es el gasto en medicamentos.',
      pie: 'Cada barra es un departamento de Colombia y muestra en qué gastan su bolsillo los hogares con gasto catastrófico en salud. El segmento oscuro de abajo son los medicamentos, o medicines; le siguen las consultas y otros servicios [4].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que el precio de un medicamento en una droguería colombiana tiene un tope fijado por el Estado?', respuesta: 'En general no. El precio máximo se fija en el punto mayorista para los medicamentos en control directo; el precio en droguerías no está regulado expresamente, salvo una excepción.' },
  ],
  objetivos: [
    'Describir cómo fija la Comisión Nacional de Precios un precio máximo de venta.',
    'Diferenciar los regímenes de libertad vigilada y de control directo.',
    'Explicar qué parte del precio final se va en la distribución.',
    'Relacionar el precio con el pagador, el gasto público y el bolsillo de los hogares.',
  ],
  conceptos: [
    { icono: 'Landmark', termino: 'Control directo', definicion: 'Régimen en el que la Comisión Nacional de Precios fija un precio máximo de venta para un medicamento [2].' },
    { icono: 'Globe', termino: 'Precio de referencia internacional', definicion: 'Percentil 25 de los precios promedio del medicamento en los países de referencia [3].' },
    { icono: 'Search', termino: 'Mercado relevante', definicion: 'Conjunto de medicamentos que compiten entre sí por ser sustituibles en lo terapéutico y en lo económico [3].' },
    { icono: 'Percent', termino: 'Gasto catastrófico', definicion: 'Gasto de bolsillo en salud que supera el 20 % de la capacidad de pago del hogar, según la definición de la Organización Mundial de la Salud [4].' },
  ],
  mapa: {
    centro: 'Precio y acceso',
    ramas: [
      { titulo: 'Regulación', icono: 'Landmark', nodos: ['Libertad vigilada', 'Control directo', 'Precio de referencia'] },
      { titulo: 'Metodología', icono: 'Calculator', nodos: ['Mercado relevante', 'Concentración', 'Percentil 25'] },
      { titulo: 'Cadena', icono: 'Package', nodos: ['Punto mayorista', 'Margen de distribución', 'Droguería'] },
      { titulo: 'Pagador', icono: 'Scale', nodos: ['Gasto público', 'Recobros', 'Bolsillo del hogar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Quién regula el precio',
      parrafos: [
        'En Colombia, el precio de los medicamentos es asunto de política pública. La Ley Estatutaria de Salud ordena una política farmacéutica nacional que incluya los mecanismos de regulación de precios [5]. Esa política debe basarse en criterios de necesidad, calidad, costo efectividad, suficiencia y oportunidad [5].',
        'La misma ley fija dos reglas de fondo. Los precios se regulan hasta la salida del proveedor mayorista [5]. Y el Gobierno debe regular el margen de distribución y comercialización cuando no refleje condiciones competitivas [5].',
        'La tarea recae en la Comisión Nacional de Precios de Medicamentos y Dispositivos Médicos. La integran un delegado de la Presidencia y los ministerios de Comercio y de Salud [2]. Existen tres regímenes, pero la Comisión solo ha usado dos: la libertad vigilada y el control directo [2].',
        'La libertad vigilada abarca todos los medicamentos con registro sanitario vigente que se venden en el país [2]. En el control directo, la Comisión fija un precio máximo de venta [2].',
      ],
    },
    {
      titulo: 'Cómo se fija un precio máximo',
      parrafos: [
        'La metodología está en la Circular 03 de 2013. Tiene cuatro etapas: definir el mercado relevante, medir su concentración, calcular el precio de referencia y fijar el precio máximo [3].',
        'El mercado relevante agrupa los medicamentos que compiten entre sí porque se pueden sustituir en lo terapéutico y en lo económico [3]. Un mercado tiene elevada concentración si tiene tres competidores o menos, o si su índice de concentración supera 2500 [3].',
        'El precio de referencia sale de comparar el precio en 17 países [3]. Entre ellos están Argentina, Brasil, Chile, México, Perú, España, Estados Unidos, Reino Unido, Canadá y Alemania [3]. Completan la lista Ecuador, Panamá, Uruguay, Australia, Francia, Noruega y Portugal [3]. El percentil 25 de esos precios es el precio de referencia internacional [3].',
        'Entran a control directo los medicamentos de mercados de elevada concentración cuyo precio en Colombia esté por encima de esa referencia [3]. Si el mercado tiene tres competidores o menos, el precio máximo es igual al precio de referencia [3].',
        'Si tiene más competidores pero está muy concentrado, la regla distingue dos grupos [3]. Los medicamentos de mayor participación que superen la referencia quedan con ese tope [3]. Los demás se vigilan, y si suben más que la inflación sin justificación, pasan a control directo [3].',
      ],
    },
    {
      titulo: 'Qué significa para quien vende',
      parrafos: [
        'El precio máximo se fija en el punto mayorista [2]. Ni el laboratorio ni el distribuidor pueden vender un medicamento regulado por encima de ese precio [2]. La Comisión sugiere un margen cercano al 7 % entre el precio de fábrica y el del distribuidor [2]. Las instituciones prestadoras de salud pueden sumar al precio regulado hasta un 7 % en presentaciones de hasta un millón de pesos, y hasta un 3,5 % por encima de ese valor [2].',
        'Ese precio máximo también sirve al pagador. Para los medicamentos en control directo, es el valor que se reconoce en los recobros y en el cálculo de la unidad de pago por capitación [3].',
        'La regulación se ajusta con el tiempo. La metodología se aplica al menos una vez al año y reconoce la variación del índice de precios al consumidor [3]. Para consultar, el Ministerio publica el listado de precios regulados y un termómetro con precios de referencia por marca comercial [2]. Quien incumpla el régimen de precios, o no reporte bien sus precios al SISMED, responde ante la Superintendencia de Industria y Comercio [2].',
        'Para Salcedo, la lección es directa. Con solo tres competidores, su mercado es de elevada concentración. Si su precio supera la referencia internacional, el aumento puede terminar en un precio máximo igual a esa referencia.',
      ],
    },
    {
      titulo: 'Del mayorista a la droguería',
      parrafos: [
        'Después del mayorista, la regulación cambia. Según el ABECÉ, el precio en droguerías y farmacias droguerías no está regulado expresamente, con una sola excepción, el medicamento Kaletra [2]. La Comisión promueve un margen justo entre el precio de compra y el de venta al consumidor [2].',
        'Un estudio de 35 países lo confirma desde afuera. En 27 países, el 77 %, se regulan los dos tramos de la distribución [1]. Colombia es el único que regula solo el tramo mayorista [1].',
        'El estudio reporta para Colombia un margen mayorista del 7 % y un margen de farmacia negociado, estimado entre 15 % y 20 % [1]. Los medicamentos con receta no pagan impuesto al valor agregado [1].',
        'La figura de portada muestra el efecto. En Colombia, márgenes e impuestos son cerca del 20 % del precio final, sea el medicamento caro o barato [1]. Los autores lo atribuyen a una remuneración fija a lo largo de todos los precios [1]. En muchos otros países la proporción cambia con el precio del producto [1]. Entre todos los países, los márgenes van desde el 5 % del precio final en productos caros hasta el 65 % en productos baratos [1]. Es decir, la distribución pesa más justo en los medicamentos de menor precio [1].',
      ],
    },
    {
      titulo: 'Bajar el precio no siempre baja el gasto',
      parrafos: [
        'El gasto público en medicamentos venía creciendo. Las fórmulas ambulatorias eran más del 10 % del gasto del plan obligatorio y cerca del 90 % del gasto por fuera de él [6]. Los recobros pagados por medicamentos fuera del plan pasaron de 34 millones de dólares en 2004 a 828 millones en 2010 [6]. Desde entonces, el Gobierno pagó cerca de 840 millones al año por límites de presupuesto, mientras las aseguradoras reclamaban cerca de un 25 % más [6]. Desde 2011, el Ministerio fijó topes de reembolso por principio activo [6]. Para 2013, más de 400 productos, que sumaban el 80 % del gasto farmacéutico público, estaban controlados [6].',
        'Un estudio usó los datos del sistema oficial de precios, SISMED, para 90 mercados entre 2011 y 2015 [6]. Tras el control directo, la inflación de precios cayó casi un 43 % [6]. Pero el gasto farmacéutico real casi se duplicó, sobre todo porque se vendieron más unidades [6].',
        'Los autores dan dos explicaciones posibles. Una es un mejor acceso por los precios más bajos. La otra es un mayor esfuerzo de marketing de la industria para mantener sus ganancias [6]. Por eso recomiendan acompañar los controles de precio con una vigilancia fuerte del mercado, para evitar el uso inapropiado e innecesario [6].',
      ],
    },
    {
      titulo: 'El bolsillo del paciente',
      parrafos: [
        'El pagador no siempre es el sistema de salud. Un estudio con la Encuesta Nacional de Presupuestos de los Hogares de 2016 y 2017 midió el gasto catastrófico en salud [4]. Lo definió como el gasto que supera el 20 % de la capacidad de pago del hogar [4].',
        'A nivel nacional, el 1,77 % de los hogares tuvo gasto catastrófico [4]. Los departamentos más afectados fueron Boyacá, con 5,04 %, Nariño, Cauca y Chocó [4]. En la mayoría de esos hogares, medicamentos y consultas sumaban cerca del 50 % del gasto de bolsillo [4].',
        'Para el marketing, esto cambia la conversación. En la droguería, el paciente que paga de su bolsillo decide si compra la caja completa, una parte o nada. Un precio justo, la disponibilidad de presentaciones y la información sobre alternativas equivalentes también son acceso.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Las cuatro etapas de la Circular 03 de 2013',
      alt: 'Tabla con las cuatro etapas de la metodología de control directo de precios y lo que se define en cada una.',
      columnas: ['Etapa', 'Qué se define'],
      filas: [
        ['Mercado relevante', 'Medicamentos sustituibles en lo terapéutico y lo económico'],
        ['Concentración', 'Tres competidores o menos, o índice mayor de 2500'],
        ['Precio de referencia', 'Percentil 25 del precio en 17 países'],
        ['Precio máximo', 'Tope en el punto mayorista para los que superan la referencia'],
      ],
      fuente: 'Circular 03 de 2013 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Hogares con gasto catastrófico en salud',
      alt: 'Barras con el porcentaje de hogares con gasto catastrófico en salud: 1,77 % en el país, 5,04 % en Boyacá, 4,04 % en Nariño, 3,82 % en Cauca y 3,78 % en Chocó.',
      eje: 'Hogares con gasto catastrófico en salud, en %',
      barras: [
        { etiqueta: 'Colombia', valor: 1.77, rotulo: '1,77 %', tono: 'normal' },
        { etiqueta: 'Boyacá', valor: 5.04, rotulo: '5,04 %', tono: 'alerta' },
        { etiqueta: 'Nariño', valor: 4.04, rotulo: '4,04 %', tono: 'alerta' },
        { etiqueta: 'Cauca', valor: 3.82, rotulo: '3,82 %', tono: 'alerta' },
        { etiqueta: 'Chocó', valor: 3.78, rotulo: '3,78 %', tono: 'alerta' },
      ],
      nota: 'Encuesta Nacional de Presupuestos de los Hogares 2016 y 2017; umbral del 20 % de la capacidad de pago.',
      fuente: 'Ramirez-Agudelo y Pinilla-Roncancio, 2023 [4].',
    },
    {
      tipo: 'flujo', despuesDe: 2, titulo: '¿Puede entrar a control directo?',
      alt: 'Flujo de dos preguntas para saber si un medicamento puede quedar en control directo según la Circular 03 de 2013.',
      preguntas: [
        {
          pregunta: '¿Su mercado relevante es de elevada concentración?',
          respuestas: [
            { cuando: 'Sí: tres competidores o menos, o índice mayor de 2500', hacer: 'Sigue a la siguiente pregunta [3].', tono: 'alerta', sigue: true },
            { cuando: 'No', hacer: 'Sigue en libertad vigilada [2].', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Su precio en Colombia supera el precio de referencia internacional?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Entra a control directo con un precio máximo [3].', tono: 'alerta' },
            { cuando: 'No', hacer: 'No entra a control directo por ahora [3].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3,
      titulo: 'El tope está en el mayorista',
      texto: 'El precio máximo de un medicamento en control directo se fija en el punto mayorista. En la droguería, el precio no está regulado expresamente, salvo una excepción, y el margen se negocia.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cómo se calcula el precio de referencia internacional según la Circular 03 de 2013?',
      opciones: [
        { texto: 'Como el percentil 25 de los precios en 17 países.', correcta: true, retro: 'Correcto [3].' },
        { texto: 'Como el precio más bajo entre los países vecinos.', correcta: false, retro: 'No se toma el mínimo ni solo países vecinos.' },
        { texto: 'Como el promedio de los precios en las droguerías del país.', correcta: false, retro: 'La referencia es internacional.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué diferencia la libertad vigilada del control directo?',
      opciones: [
        { texto: 'En la vigilada el Estado fija el precio en la droguería.', correcta: false, retro: 'El precio en droguerías no está regulado expresamente.' },
        { texto: 'En el control directo la Comisión fija un precio máximo de venta.', correcta: true, retro: 'Exacto [2].' },
        { texto: 'No hay diferencia, son nombres del mismo régimen.', correcta: false, retro: 'Son regímenes distintos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Según el estudio de 35 países, ¿qué tiene de particular la regulación de la distribución en Colombia?',
      opciones: [
        { texto: 'Regula solo el tramo mayorista y deja la farmacia sin regular.', correcta: true, retro: 'Correcto. Es el único país del estudio con esa combinación [1].' },
        { texto: 'Regula los dos tramos, como la mayoría de los países.', correcta: false, retro: 'El 77 % lo hace, pero Colombia no.' },
        { texto: 'No regula ningún tramo de la cadena de distribución.', correcta: false, retro: 'Regula el tramo mayorista.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la norma', texto: 'El examen de asuntos regulatorios incluye preguntas sobre el registro y la regulación de medicamentos en Colombia.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Mira un medicamento de uso crónico', texto: 'La metformina se compra cada mes. Piensa qué pesa más para ese paciente cuando paga de su bolsillo.', boton: 'Ver la metformina', ruta: '/vademecum/metformina' },
  ],
  ejemploResuelto: {
    titulo: 'Salcedo analiza el aumento',
    enunciado: 'El anticoagulante compite con dos productos más en su mercado relevante, y la gerencia quiere subirle el precio un 12 %.',
    pasos: [
      { titulo: 'Concentración', accion: 'Cuenta los competidores del mercado relevante: son tres en total.', porque: 'Tres o menos es elevada concentración [3].' },
      { titulo: 'Referencia', accion: 'Compara el precio en Colombia con el percentil 25 de los 17 países.', porque: 'Ese percentil es el precio de referencia internacional [3].' },
      { titulo: 'Riesgo', accion: 'Si el precio ya la supera, advierte que el medicamento puede entrar a control directo.', porque: 'Con tres competidores o menos, el precio máximo equivale a esa referencia [3].' },
      { titulo: 'Pagador', accion: 'Revisa quién paga: el sistema, por recobro y capitación, o el paciente en la droguería.', porque: 'El precio máximo es el valor que se reconoce en los recobros y en la capitación [3].' },
    ],
    conclusion: 'Salcedo recomienda no subir el precio sin revisar la referencia internacional, y preparar el plan de acceso según quién paga en cada canal.',
  },
  practica: {
    titulo: 'El precio en la droguería',
    objetivo: [2, 3, 4],
    enunciado: 'Un analgésico de uso crónico está en libertad vigilada. Una cadena de droguerías te pregunta si hay un precio máximo de venta al público y cuánto del precio final se va en la distribución.',
    preguntas: [
      '¿Hay un precio máximo para ese producto?',
      '¿Qué parte del precio final se va en márgenes e impuestos en Colombia?',
      '¿Por qué importa el precio para el paciente que paga de su bolsillo?',
    ],
    pistas: [
      'Revisa en qué régimen está.',
      'Mira la figura de portada.',
      'Piensa en el gasto catastrófico.',
    ],
    solucion: [
      'No. La libertad vigilada no fija un precio máximo; solo el control directo lo hace [2].',
      'Cerca del 20 %, sea el medicamento caro o barato [1].',
      'Porque medicamentos y consultas suman cerca de la mitad del gasto de bolsillo en los hogares con gasto catastrófico [4].',
    ],
  },
  caso: {
    titulo: 'Más unidades vendidas',
    objetivo: [4],
    contexto: 'Tras un control de precios, las ventas en unidades de un producto se duplican. La gerencia lo celebra como un éxito de marketing.',
    pregunta: '¿Qué debe revisar Salcedo antes de celebrar?',
    opciones: [
      { texto: 'Nada, porque más unidades siempre significan mejor acceso.', correcta: false, retro: 'También puede ser uso inapropiado o innecesario.' },
      { texto: 'Si el aumento refleja mejor acceso o un uso que no hace falta.', correcta: true, retro: 'Correcto. El estudio colombiano plantea las dos explicaciones [6].' },
      { texto: 'Solo si el precio máximo se puede volver a subir.', correcta: false, retro: 'El tema central es si el uso es apropiado.' },
    ],
  },
  errores: [
    { error: 'Creer que el Estado fija el precio de todos los medicamentos en la droguería.', correccion: 'El precio máximo se fija en el punto mayorista y solo para los de control directo [2].' },
    { error: 'Subir el precio sin mirar la referencia internacional.', correccion: 'En mercados concentrados, superar la referencia puede llevar a control directo [3].' },
    { error: 'Pensar que bajar el precio siempre baja el gasto.', correccion: 'Tras el control, el gasto real casi se duplicó por más unidades vendidas [6].' },
    { error: 'Olvidar que muchos pacientes pagan de su bolsillo.', correccion: 'Medicamentos y consultas son cerca de la mitad del gasto de bolsillo en los hogares con gasto catastrófico [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuándo es de elevada concentración un mercado relevante?', respuesta: 'Cuando tiene tres competidores o menos, o un índice de concentración mayor de 2500.' },
    { objetivo: 2, pregunta: '¿Qué dos regímenes ha usado la Comisión Nacional de Precios?', respuesta: 'La libertad vigilada y el control directo.' },
    { objetivo: 3, pregunta: '¿Qué margen sugiere la Comisión entre el precio de fábrica y el del distribuidor?', respuesta: 'Cerca del 7 %.' },
    { objetivo: 4, pregunta: '¿Qué pasó con el gasto farmacéutico real tras el control directo de precios?', respuesta: 'Casi se duplicó, sobre todo por el aumento de unidades vendidas.' },
  ],
  resumen: [
    'La Comisión Nacional de Precios usa la libertad vigilada y el control directo, que fija un precio máximo [2].',
    'El control directo aplica a mercados concentrados con precios por encima del percentil 25 de 17 países [3].',
    'Colombia regula el tramo mayorista y no el de la farmacia; márgenes e impuestos son cerca del 20 % del precio final [1].',
    'Bajar el precio no siempre baja el gasto, y muchos hogares pagan sus medicamentos de su bolsillo [4,6].',
  ],
  referencias: [LEON, ABECE, CIRC03, RAMIREZ, LEY1751, PRADA],
  keywords: ['regulación de precios', 'control directo', 'Comisión Nacional de Precios', 'acceso a medicamentos', 'gasto de bolsillo', 'marketing farmacéutico'],
};
