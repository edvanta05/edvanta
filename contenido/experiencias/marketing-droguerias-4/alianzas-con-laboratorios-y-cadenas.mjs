/**
 * Unidad 4, clase 2. Alianzas con laboratorios y cadenas: negociación y
 * transparencia.
 *
 * Fuentes leídas en esta tarea: Resolución 1896 de 2023, artículos 6, 7 y 37;
 * Decreto 2200 de 2005, artículo 20; Ley 1438 de 2011, artículos 106 y 132;
 * Resolución 2881 de 2018, artículos 1, 4 a 7, 16 y 17; Ley 1581 de 2012;
 * Ben Said y otros, 2019, técnicas de promoción en farmacias de Riad;
 * Hajjar y otros, 2017, estudio cualitativo en Líbano, con su figura 1;
 * Miller y Goodman, 2022, precios y clientes de cadenas e independientes en
 * Bengaluru; Mattingly y otros, 2025, aperturas y cierres de farmacias en
 * Estados Unidos, con su figura 1.
 *
 * Galindo, su droguería, el laboratorio y la cadena son ficticios.
 */
import { HAJJAR, BENSAID, RES1896, RES2881, MATTINGLY, MILLER, DEC2200SF, LEY1438_ALIANZAS, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Alianzas con laboratorios y cadenas: negociación y transparencia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 4 del Curso de Marketing en Droguerías y Farmacias. Un laboratorio que ofrece descuentos o una cadena que invita a sumarse pueden ser buenos socios. También pueden dejar a la droguería atada a condiciones que la ley prohíbe. En esta clase vas a aprender a separar lo que se puede negociar de lo que no se negocia.',
  },
  objetivo: 'Al terminar vas a poder negociar una alianza comercial con condiciones claras y sin conflictos de interés.',
  gancho: {
    titulo: 'Un paquete con letra menuda',
    texto: 'Galindo tiene una droguería independiente en Mocoa. El representante de un laboratorio le ofrece un 10 % de descuento por volumen y un viaje para el empleado que más venda su antigripal. A cambio pide la vitrina principal y un reporte mensual de las fórmulas de su marca, con el nombre del médico que las firmó.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/interaccion-entre-laboratorio-farmaceuticos-y-medicos.webp', ancho: 789, alto: 953,
      credito: { fuente: 'Hajjar R, Bassatne A, Cheaito MA, et al. PLoS One. 2017;12(9):e0184662, figura 1', url: 'https://doi.org/10.1371/journal.pone.0184662', licencia: 'CC BY 4.0' },
      alt: 'Marco en inglés con la relación entre la compañía farmacéutica, sus representantes, los médicos y los farmacéuticos, su contexto y su impacto en la prescripción y la dispensación.',
      pie: 'La compañía, pharmaceutical company, da incentivos a sus representantes. Ellos ofrecen educación, promoción e incentivos a médicos, physicians, y farmacéuticos, pharmacists, y vigilan sus prácticas, monitoring practices. El recuadro inferior resume el impacto: sobreprescripción, venta de muestras gratis y beneficios personales [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/aperturas-y-cierres-de-farmacias-de-cadena-e-independientes.webp', ancho: 1400, alto: 972,
      credito: { fuente: 'Mattingly TJ, Sahu M, Anderson KE. JAMA Health Forum. 2025;6(8):e251988, figura 1', url: 'https://doi.org/10.1001/jamahealthforum.2025.1988', licencia: 'CC BY 4.0' },
      alt: 'Dos gráficos de barras en inglés con las aperturas y los cierres anuales de farmacias de cadena y de farmacias independientes o franquicias en Estados Unidos entre 2010 y 2023.',
      pie: 'Panel A, cadenas, chain pharmacies; panel B, independientes o franquicias. Las barras verdes son aperturas, open, y las naranjas cierres, close; la línea es el cambio neto. Las cadenas pierden farmacias desde 2015, y las independientes abren y cierran más [5].',
    },
  ],
  activacion: [
    { pregunta: 'Si un laboratorio le da un descuento a la droguería y un viaje a un empleado, ¿crees que las dos cosas tienen el mismo efecto sobre quien atiende al cliente?', respuesta: 'No. El descuento llega al negocio; el viaje premia a una persona por recomendar una marca, y eso cambia lo que dice en el mostrador.' },
  ],
  objetivos: [
    'Distinguir las condiciones comerciales para la droguería de los incentivos prohibidos para quien dispensa.',
    'Reconocer cómo influyen los laboratorios en la dispensación y qué riesgos crea esa relación.',
    'Aplicar las reglas de transparencia y reserva a una alianza comercial.',
    'Evaluar una alianza con una cadena según sus beneficios y riesgos para una droguería independiente.',
  ],
  conceptos: [
    { icono: 'Tag', termino: 'Promoción al canal', definicion: 'Estrategia de empuje con la que el laboratorio motiva al farmacéutico para que mueva su producto hacia el consumidor [2].' },
    { icono: 'AlertTriangle', termino: 'Incentivo', definicion: 'Ofrecimiento o promesa de bonificaciones, dinero o bienes y servicios que busca provocar una acción [3].' },
    { icono: 'Landmark', termino: 'Transferencia de valor', definicion: 'Entrega en dinero o en especie de bienes o servicios de la industria a un receptor del sector salud, que se reporta a un registro público [4].' },
    { icono: 'Layers', termino: 'Cadena', definicion: 'Grupo de farmacias bajo un mismo dueño; en el estudio de Estados Unidos, cuatro o más [5].' },
  ],
  mapa: {
    centro: 'Alianza comercial transparente',
    ramas: [
      { titulo: 'Se negocia', icono: 'Percent', nodos: ['Descuento en factura', 'Plazos y devoluciones', 'Exhibición de venta libre'] },
      { titulo: 'No se negocia', icono: 'AlertTriangle', nodos: ['Premios al empleado', 'Muestras médicas', 'Datos de fórmulas'] },
      { titulo: 'Transparencia', icono: 'Eye', nodos: ['Registro de transferencias', 'Precio real', 'Todo por escrito'] },
      { titulo: 'Cadenas', icono: 'Layers', nodos: ['Poder de compra', 'Clientes distintos', 'Autonomía'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cómo promueve un laboratorio en la droguería',
      parrafos: [
        'Un estudio en farmacias de Riad, Arabia Saudita, encuestó a 340 farmacéuticos, 50 representantes de ventas y 400 consumidores [2]. Separó tres técnicas de promoción. La primera hala al consumidor con descuentos, regalos y ofertas. La segunda empuja el producto a través del farmacéutico. La tercera usa la exhibición y el espacio de venta [2].',
        'Para los representantes y los farmacéuticos, la técnica de empuje fue la más frecuente y la más eficaz [2]. Su herramienta más usada eran los regalos al alcanzar cierto nivel de ventas o de compras del producto promovido [2]. Los representantes le dieron a esos regalos la máxima calificación de eficacia, 6 sobre 6 [2].',
        'Del lado del consumidor, la oferta de lleve uno y reciba dos fue de las herramientas con más impacto en la decisión de compra [2]. En la exhibición, lo que más pesaba era el arreglo y el diseño de las vitrinas [2]. Las muestras gratis del producto fueron la herramienta más frecuente, pero también la menos eficaz [2].',
        'Ese dato explica la oferta que recibe Galindo. El laboratorio no paga un viaje por generosidad. Lo paga porque sabe que un empleado premiado recomienda más la marca premiada. En otro estudio, los autores advierten que los empleados de cadenas también pueden recibir incentivos fuertes por cumplir metas de venta [6].',
      ],
    },
    {
      titulo: 'Las líneas rojas de la norma',
      parrafos: [
        'La Resolución 1896 define el incentivo como el ofrecimiento o la promesa de bonificaciones, dinero o bienes y servicios que buscan provocar una acción [3]. Permite algunas promociones de venta libre, como empaques con contenido adicional o cupones de descuento en el empaque, para que el beneficio llegue al consumidor [3].',
        'Pero ninguna promoción de venta libre puede consistir en incentivos en dinero o en especie para el consumidor o para el personal que vende el producto [3]. El viaje para el mejor vendedor del antigripal es justo eso. Y las promociones que buscan aumentar la compra de medicamentos con fórmula no están permitidas [3].',
        'El Decreto 2200 agrega prohibiciones para quien dispensa. No puede recomendar medicamentos a los usuarios, tener muestras médicas ni inducir la compra de un producto que reemplace al prescrito o al solicitado [7].',
        'La Ley 1438 prohíbe que las empresas farmacéuticas den prebendas o dádivas a los trabajadores del sistema de salud, en dinero o en especie [8]. Las empresas que incumplen reciben multas de 100 a 500 salarios mínimos, que se duplican si reinciden [8].',
      ],
    },
    {
      titulo: 'Lo que contó un estudio en Líbano',
      parrafos: [
        'Un estudio cualitativo entrevistó a 13 médicos, 13 farmacéuticos y 6 representantes en Líbano [1]. Todos los médicos y farmacéuticos habían tenido contacto con representantes [1]. Los propósitos eran educar, promover y vigilar lo que se prescribía y dispensaba [1]. Los representantes, a su vez, recibían bonos si aumentaban las ventas, y advertencias o incluso el despido si no lo lograban [1].',
        'Los motores de la relación eran el potencial de mercado y el nivel socioeconómico del barrio [1]. Un farmacéutico explicó que en zonas acomodadas aceptaba ofertas de marcas y en zonas pobres, de genéricos [1]. Otro contó que algunos representantes fotografiaban las fórmulas para saber qué médico prescribía su producto [1].',
        'Los participantes describieron una cultura que acepta los regalos, aunque reconocieron que algunas interacciones eran problemáticas [1]. Un farmacéutico lo resumió así: quien no es buen negociante no sobrevive, por profesional que sea [1]. Hubo consenso en una línea roja: todo lo que ponga en riesgo la salud del paciente [1]. Pidieron leyes que regularan estas relaciones. Algunos propusieron límites a los incentivos y unos pocos médicos, prohibir la vigilancia de las fórmulas [1]. Otros dudaron de que una ley sirviera sin un mecanismo para vigilar esas relaciones [1].',
      ],
    },
    {
      titulo: 'Transparencia y reserva',
      parrafos: [
        'En Colombia, el reporte de fórmulas que pide el laboratorio choca con la reserva. Quien dispensa no puede violar la reserva que le exige su función [7]. Y una fórmula revela datos de salud, que la ley trata como datos sensibles [9].',
        'La Resolución 1896 remite las bonificaciones y entregas de dinero o especie a la Resolución 2881 [3]. Esa norma creó el Registro de Transferencias de Valor del Sector Salud [4]. Deben reportar los titulares de registro sanitario, fabricantes, importadores, distribuidores y mayoristas, entre otros [4].',
        'Entre los receptores están quienes funjan como encargados de compras de productos farmacéuticos [4]. Se reporta lo que supere un salario mínimo para un mismo receptor en seis meses, incluidos viajes, comidas y muestras médicas [4]. El Ministerio publica los datos en formato abierto, con consentimiento previo del receptor [4]. El reporte es semestral, y no incluye lo que se entrega a quien tiene relación laboral con la empresa ni lo destinado a estudios de mercado [4].',
        'El precio también exige claridad. Si un medicamento tiene precio controlado y se oculta su precio real con descuentos o promociones, la multa por infringir el control de precios aumenta [8]. Un descuento visible en la factura evita esa sospecha.',
      ],
    },
    {
      titulo: 'Cadenas e independientes',
      parrafos: [
        'La otra alianza posible es con una cadena. Un estudio en Bengaluru, India, envió pacientes simulados a 230 farmacias de cadena e independientes [6]. Simulaban dos casos: un adulto con sospecha de tuberculosis y la consulta por la diarrea de un niño que no estaba presente [6]. Las cadenas vendieron más barato los medicamentos para la diarrea, con un descuento medio del 6 % sobre el precio máximo [6]. Los autores lo atribuyen a economías de escala, cadenas de suministro más directas y mayor poder de compra [6].',
        'Pero las cadenas atendían clientes más ricos [6]. Las 808 entrevistas a la salida mostraron que el 67 % de sus clientes estaba en el quintil más alto de riqueza, frente al 45 % en las independientes [6].',
        'En Estados Unidos, un estudio de 2010 a 2023 midió aperturas y cierres de farmacias [5]. Partió de 61.054 farmacias y contó 52.974 aperturas y cierres, una rotación cercana al 6,2 % anual [5]. La rotación de las independientes fue del 152,7 %, y la de las cadenas, del 49,9 % [5]. Las cadenas tuvieron pérdidas netas desde 2015, mientras el cambio neto de las independientes se mantuvo plano [5]. Los condados con más rotación ganaron farmacias, por la apertura de más independientes [5]. Ser grande no garantiza quedarse.',
      ],
    },
    {
      titulo: 'Galindo negocia',
      parrafos: [
        'Galindo separa el paquete en partes. Acepta el descuento por volumen si queda en la factura, porque llega al negocio y no a una persona [8]. Rechaza el viaje para el empleado, porque es un incentivo al personal que vende [3].',
        'Ofrece exhibir productos de venta libre, pero no medicamentos con fórmula, porque su promoción no está permitida [3]. Si el laboratorio quiere un cupón de descuento en el empaque para el cliente, es una promoción permitida [3]. Debe expresar con claridad el beneficio y sus condiciones de modo, lugar y tiempo, y quien la haga debe comunicarla al Invima antes de aplicarla [3]. Y rechaza el reporte de fórmulas, porque viola la reserva y expone datos sensibles [7,9].',
        'Con la cadena hace la misma cuenta. Ganaría poder de compra, que en Bengaluru se tradujo en precios más bajos [6]. Pero debe revisar quién recibe ese ahorro: allí llegó sobre todo a clientes más ricos [6].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Qué se negocia y qué no',
      alt: 'Tabla con cinco elementos de una oferta de un laboratorio, si se pueden negociar y la razón.',
      columnas: ['Elemento de la oferta', '¿Se negocia?', 'Razón'],
      filas: [
        ['Descuento por volumen a la droguería', 'Sí, en la factura', 'Llega al negocio y deja ver el precio real'],
        ['Premio al empleado que más venda', 'No', 'Incentivo al personal que vende'],
        ['Promoción de un medicamento con fórmula', 'No', 'No está permitida'],
        ['Muestras médicas para el mostrador', 'No', 'Quien dispensa no puede tenerlas'],
        ['Reporte de fórmulas por médico', 'No', 'Viola la reserva y expone datos sensibles'],
      ],
      fuente: 'Resolución 1896 de 2023, Decreto 2200 de 2005 y Ley 1438 de 2011 [3,7,8].',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Cómo influye un laboratorio en la dispensación',
      alt: 'Esquema con cuatro mecanismos de influencia de un laboratorio sobre la droguería, según el estudio en Líbano y el de Riad.',
      nodos: [
        { icono: 'Tag', titulo: 'Regalos por metas', efecto: 'Empuja la marca', texto: 'Fue la herramienta de empuje más frecuente en Riad [2].', tono: 'alerta' },
        { icono: 'Users', titulo: 'Visitas frecuentes', efecto: 'Crea cercanía', texto: 'Todos los entrevistados en Líbano habían tenido contacto con representantes [1].', tono: 'normal' },
        { icono: 'Eye', titulo: 'Vigilancia de fórmulas', efecto: 'Expone al médico y al paciente', texto: 'Algunos representantes fotografiaban las fórmulas [1].', tono: 'alerta' },
        { icono: 'Target', titulo: 'Segmentación por barrio', efecto: 'Cambia la oferta', texto: 'Marcas en zonas acomodadas y genéricos en zonas pobres [1].', tono: 'normal' },
      ],
      resultado: 'Cada mecanismo busca que el mostrador recomiende una marca. Por eso la norma protege la decisión de quien dispensa.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Clientes del quintil más rico en Bengaluru',
      alt: 'Barras con el porcentaje de personas del quintil más alto de riqueza: 20 % en la población general, 45 % entre clientes de farmacias independientes y 67 % entre clientes de cadenas.',
      eje: 'Personas del quintil más rico, en %',
      barras: [
        { etiqueta: 'Población general', valor: 20, rotulo: '20 %', tono: 'normal' },
        { etiqueta: 'Clientes de independientes', valor: 45, rotulo: '45 %', tono: 'normal' },
        { etiqueta: 'Clientes de cadenas', valor: 67, rotulo: '67 %', tono: 'alerta' },
      ],
      nota: 'Las cadenas vendían más barato, pero el ahorro llegaba sobre todo a clientes más ricos.',
      fuente: 'Miller y Goodman, 2022 [6].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'info',
      titulo: 'Al negocio, no a las personas',
      texto: 'Un beneficio comercial claro llega a la droguería, consta en la factura y no cambia lo que se recomienda en el mostrador. Un premio a quien atiende sí lo cambia.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál de estas condiciones puede aceptar una droguería?',
      opciones: [
        { texto: 'Un viaje para el empleado que más venda la marca.', correcta: false, retro: 'Es un incentivo al personal que vende.' },
        { texto: 'Un descuento por volumen que conste en la factura.', correcta: true, retro: 'Correcto: llega al negocio y deja ver el precio real [8].' },
        { texto: 'Muestras médicas para entregar en el mostrador.', correcta: false, retro: 'Quien dispensa no puede tener muestras médicas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En el estudio de Líbano, ¿para qué fotografiaban algunos representantes las fórmulas?',
      opciones: [
        { texto: 'Para saber qué médico prescribía su producto.', correcta: true, retro: 'Correcto: era una forma de vigilar la prescripción [1].' },
        { texto: 'Para comprobar que el paciente tenía su receta.', correcta: false, retro: 'Ese control le corresponde a quien dispensa.' },
        { texto: 'Para reportar a la autoridad sanitaria del país.', correcta: false, retro: 'El fin era comercial, no regulatorio.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué encontró el estudio de Bengaluru sobre las cadenas?',
      opciones: [
        { texto: 'Precios más altos y clientes más pobres.', correcta: false, retro: 'Fue al contrario en ambos casos.' },
        { texto: 'Precios más bajos, pero clientes más ricos.', correcta: true, retro: 'Correcto [6].' },
        { texto: 'Los mismos precios y los mismos clientes.', correcta: false, retro: 'Hubo diferencias en ambos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la norma', texto: 'El examen de asuntos regulatorios incluye preguntas sobre promoción y dispensación.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Practica la consejería', texto: 'Revisa la ficha del acetaminofén y anota qué le dirías a un cliente sin recomendar una marca.', boton: 'Ver el acetaminofén', ruta: '/vademecum/acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Galindo responde al laboratorio',
    enunciado: 'La oferta incluye descuento por volumen, viaje para el mejor vendedor, vitrina principal y reporte de fórmulas por médico.',
    pasos: [
      { titulo: 'Separar beneficios', accion: 'Divide la oferta entre lo que llega al negocio y lo que llega a personas.', porque: 'Los incentivos al personal que vende están prohibidos [3].' },
      { titulo: 'Descuento', accion: 'Acepta el descuento por volumen si consta en la factura.', porque: 'Ocultar el precio real con descuentos agrava la multa [8].' },
      { titulo: 'Viaje', accion: 'Rechaza el viaje para el empleado.', porque: 'Es un incentivo en especie al personal que vende [3].' },
      { titulo: 'Vitrina', accion: 'Ofrece exhibir solo productos de venta libre.', porque: 'No se permite promover la compra de medicamentos con fórmula [3].' },
      { titulo: 'Fórmulas', accion: 'Rechaza el reporte de fórmulas por médico.', porque: 'Viola la reserva de quien dispensa [7].' },
    ],
    conclusion: 'La alianza queda con un beneficio claro para el negocio y sin nada que cambie la recomendación en el mostrador.',
  },
  practica: {
    titulo: 'La cena del lanzamiento',
    objetivo: [1, 3],
    enunciado: 'Un laboratorio invita a la regente de una droguería, que también decide las compras, a una cena y a un congreso con viaje pagado.',
    preguntas: [
      '¿Puede ser ella receptora de una transferencia de valor?',
      '¿Cuándo debe reportarse?',
      '¿Quién debe reportarla?',
    ],
    pistas: [
      'Revisa quiénes son receptores.',
      'Piensa en el monto y el periodo.',
      'Mira quiénes son sujetos obligados.',
    ],
    solucion: [
      'Sí: los encargados de compras de productos farmacéuticos son receptores [4].',
      'Cuando lo entregado a ella supere un salario mínimo en seis meses; una comida solo cuenta si supera tres salarios mínimos diarios [4].',
      'El laboratorio, como sujeto obligado, con su consentimiento previo para publicarlo [4].',
    ],
  },
  caso: {
    titulo: 'La meta del trimestre',
    objetivo: [1, 2],
    contexto: 'Un representante le dice a la auxiliar de Galindo que si vende 50 cajas de un jarabe de venta libre este trimestre, recibe un bono para mercado.',
    pregunta: '¿Qué hace Galindo?',
    opciones: [
      { texto: 'Lo permite, porque el jarabe es de venta libre.', correcta: false, retro: 'La prohibición aplica justamente a la venta libre [3].' },
      { texto: 'Lo rechaza y deja claro que nadie recibe premios.', correcta: true, retro: 'Correcto: es un incentivo en especie al personal que vende [3].' },
      { texto: 'Lo permite si el bono se reparte entre todos.', correcta: false, retro: 'Repartirlo no cambia su naturaleza.' },
    ],
  },
  errores: [
    { error: 'Creer que un premio al empleado está bien si el producto es de venta libre.', correccion: 'La norma prohíbe esos incentivos justamente en la venta libre [3].' },
    { error: 'Compartir con el laboratorio cuántas fórmulas firma cada médico.', correccion: 'Viola la reserva de quien dispensa y expone datos sensibles [7,9].' },
    { error: 'Aceptar descuentos fuera de la factura en un medicamento con precio controlado.', correccion: 'Ocultar el precio real aumenta la multa por infringir el control de precios [8].' },
    { error: 'Pensar que sumarse a una cadena garantiza la supervivencia.', correccion: 'En Estados Unidos, las cadenas tuvieron pérdidas netas desde 2015 [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué incentivos prohíbe la Resolución 1896 en las promociones de venta libre?', respuesta: 'Los incentivos en dinero o en especie para el consumidor o para el personal que vende el producto.' },
    { objetivo: 2, pregunta: '¿Cuál fue la herramienta de empuje más usada en las farmacias de Riad?', respuesta: 'Los regalos al alcanzar cierto nivel de ventas o compras del producto promovido.' },
    { objetivo: 2, pregunta: '¿Qué motores de la relación con los representantes encontró el estudio en Líbano?', respuesta: 'El potencial de mercado y el nivel socioeconómico del barrio.' },
    { objetivo: 3, pregunta: '¿Desde qué monto se reporta una transferencia de valor?', respuesta: 'Cuando supera un salario mínimo para un mismo receptor en seis meses.' },
    { objetivo: 4, pregunta: '¿A qué atribuyen los autores los precios más bajos de las cadenas en Bengaluru?', respuesta: 'A economías de escala, cadenas de suministro más directas y mayor poder de compra.' },
  ],
  resumen: [
    'Los regalos por metas de venta son la herramienta de empuje más usada y la que más mueve la marca [2].',
    'La norma prohíbe premiar al personal que vende y promover medicamentos con fórmula [3].',
    'Las transferencias de valor se reportan a un registro público, y la fórmula del paciente queda en reserva [4,7].',
    'Una cadena da poder de compra, pero no garantiza precios para todos ni supervivencia [5,6].',
  ],
  referencias: [HAJJAR, BENSAID, RES1896, RES2881, MATTINGLY, MILLER, DEC2200SF, LEY1438_ALIANZAS, LEY1581],
  keywords: ['alianzas comerciales', 'laboratorios', 'cadenas de droguerías', 'incentivos', 'transferencias de valor', 'conflictos de interés'],
};
