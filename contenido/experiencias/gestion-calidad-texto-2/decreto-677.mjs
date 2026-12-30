/**
 * Clase 8. Fuentes leídas en su texto oficial el 22-dic-2026: Decreto 677 de 1995, con las
 * modificaciones que trae anotadas la copia de Minsalud (artículos 1 a 25, 69 a 77, 89, 92,
 * 96 y 100 a 104); Decreto 334 de 2022 (artículos 5 a 8, 18, 25, 27 y 29); Decreto 322 de
 * 2023; Decreto 1474 de 2023 (artículos 4 y 5); Decreto 335 de 2022; Decreto 843 de 2016
 * (artículo 14, derogatorias); Ley 9 de 1979 (artículos 576 a 578); Resolución 1403 de 2007
 * (Manual, numeral 3.3). De Tipke 2008 y Alfarsi 2021, texto completo.
 *
 * Los artículos 72 literal l, 73, 93 y 94 del 677 los derogó el Decreto 843 de 2016; los 18,
 * 79 y 101, el Decreto 334 de 2022 con el texto que le dio el 322 de 2023.
 * Medidas de seguridad: el 677 las lista en el artículo 104, apoyado en un decreto ley de 1994.
 * Aquí se citan por la Ley 9 de 1979, que es a la que remite el Decreto 334 (artículo 27).
 * No abrió la consulta de registros del INVIMA: no se describe su pantalla.
 * El peso de la tableta falsa: 1,265 g frente a 1,075 g, 18 % más (cálculo nuestro; el artículo
 * redondea a 20 %). El caso de Lácides y sus cajas son inventados.
 */
import { dec677, dec1474, dec335, dec334, dec843, dec322, ley9, res1403, tipke, alfarsi } from './fuentes.mjs';

export default {
  titulo: 'Decreto 677 de 1995: registros, licencias, control de calidad y vigilancia sanitaria',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. El decreto de hoy tiene más de treinta años y todavía decide qué medicamento puede venderse en Colombia. Suena a archivo, pero lo usas cada vez que recibes una caja. Vamos a leerlo con una muestra en la mano, comparando lo que dice el papel con lo que dice el empaque.' },
  objetivo: 'El objetivo de esta clase es que aprendas a leer un registro sanitario completo, que reconozcas cuándo un producto está alterado o es fraudulento, y que sepas qué partes del decreto ya cambiaron.',
  gancho: {
    titulo: 'Una oferta demasiado buena',
    texto: 'Lácides compra medicamentos para un depósito de drogas en Barranquilla. Un vendedor que no conoce le ofrece amoxicilina con ácido clavulánico a mitad de precio. Son cuatrocientas cajas y hay que decidir hoy. Lácides pide una muestra. La caja se ve impecable: nombre, lote, fecha y número de registro sanitario. Busca el número y existe. Corresponde a ese producto y a ese laboratorio. El vendedor sonríe: «¿Vio? Todo en regla». Lácides está a punto de firmar, pero sigue leyendo el registro hasta el final. En una de las últimas líneas encuentra dos palabras que cambian el negocio. ¿Qué podía decir ahí?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre sonríe mientras lee una hoja sentado ante un escritorio con un computador portátil.',
      pie: 'Un registro sanitario se lee completo, como un contrato. Lo que decide suele estar después del número.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tabletas-vendidas-sin-empaque.webp', ancho: 600, alto: 569,
      alt: 'Bolsa plástica con tabletas amarillas, varias partidas, y una tableta entera donde se lee el grabado METRO.',
      pie: 'Tabletas compradas en una tienda de Burkina Faso como sulfadoxina con pirimetamina, un antimalárico. Venían de una bolsa sin rótulo. Mira el grabado: se lee «METRO». Los autores creen que eran metronidazol, que no trata la malaria. En el análisis no encontraron el principio activo prometido [3]. Sin empaque, el comprador no tenía forma de darse cuenta. Es un caso de otro país, de 2006.',
      credito: { fuente: 'Tipke M, Diallo S, Coulibaly B, et al. Malar J. 2008;7:95, figura 3', url: 'https://doi.org/10.1186/1475-2875-7-95', licencia: 'CC BY 2.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tableta-original-junto-a-la-falsa.webp', ancho: 444, alto: 204,
      alt: 'Dos tabletas ovaladas de color crema. La original lleva grabado el nombre de la marca; la falsa, las letras A y C con una ranura en medio.',
      pie: 'A la izquierda, una tableta original de amoxicilina con ácido clavulánico, rotulada en inglés como «Genuine». A la derecha, una falsificada, «Fake». El color y la forma casi engañan. Cambian el grabado y la ranura del centro. En la balanza se nota más: la falsa pesaba casi una quinta parte más que la original [4]. Las dos las entregó el fabricante para un estudio. No todas las falsificaciones se notan a simple vista.',
      credito: { fuente: 'Alfarsi A, Caillet C, Fawbert G, et al. Sci Rep. 2021;11:12643, figura 3', url: 'https://doi.org/10.1038/s41598-021-90323-2', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
  ],
  activacion: [
    { pregunta: 'Cuando recibes un medicamento, ¿miras el número de registro o miras qué dice ese registro?', respuesta: 'Muchas personas se quedan en el número. El número solo dice que existe un acto administrativo. Lo que autoriza está en su contenido.' },
    { pregunta: '¿Un medicamento vencido es un medicamento alterado?', respuesta: 'Sí. El decreto lo dice con esas palabras, y también incluye al que se guardó sin las precauciones debidas. Lo verás en la quinta parte.' },
  ],
  objetivos: [
    'Leer un registro sanitario completo y compararlo con el producto que tienes al frente.',
    'Explicar qué se evalúa antes de otorgar un registro y qué sigue siendo obligación después.',
    'Distinguir un producto alterado de uno fraudulento y decidir qué hacer con cada uno.',
    'Señalar qué partes del Decreto 677 cambiaron y dónde se leen hoy.',
  ],
  conceptos: [
    { icono: 'FileCheck', termino: 'Registro sanitario', definicion: 'Documento público expedido por el INVIMA que faculta a una persona o empresa para producir, importar, envasar o vender un medicamento, en las condiciones que ahí se describen [1].' },
    { icono: 'Factory', termino: 'Licencia sanitaria de funcionamiento', definicion: 'Autorización para que un establecimiento fabrique productos con registro, después de verificar sus buenas prácticas [1].' },
    { icono: 'UserCheck', termino: 'Titular', definicion: 'La persona o empresa a cuyo nombre está el registro. Responde por el producto, aunque lo fabrique otro [1].' },
    { icono: 'AlertTriangle', termino: 'Producto alterado', definicion: 'El que perdió o cambió lo que lo hacía correcto: su composición, sus características, su vida útil o sus condiciones de almacenamiento [1].' },
    { icono: 'XCircle', termino: 'Producto fraudulento', definicion: 'El que nunca fue legítimo: sin registro, sin autorización, con un empaque distinto al aprobado o que imita a otro [1].' },
  ],
  mapa: {
    centro: 'Decreto 677 de 1995',
    ramas: [
      { titulo: 'El registro', icono: 'FileCheck', nodos: ['Quién es el titular', 'Qué modalidad', 'Vigencia indefinida desde 2023'] },
      { titulo: 'La evaluación', icono: 'ClipboardCheck', nodos: ['Farmacéutica', 'Legal', 'Estabilidad'] },
      { titulo: 'El empaque', icono: 'Package', nodos: ['Es parte del medicamento', 'Lote y vencimiento', 'Envase aprobado'] },
      { titulo: 'Lo que falla', icono: 'AlertTriangle', nodos: ['Alterado', 'Fraudulento', 'Informar siempre'] },
      { titulo: 'La autoridad', icono: 'Gavel', nodos: ['Toma muestras', 'Mide y previene', 'Sanciona'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un registro es un permiso con condiciones',
      parrafos: [
        'Empecemos por una idea que se pierde en el afán. El registro sanitario no es un sello de calidad ni una cédula del producto. Es un **permiso**, y como todo permiso dice a quién se le da, para qué y con qué condiciones [1].',
        'La regla general es corta. Un medicamento necesita registro para producirse, importarse, envasarse y venderse [1]. Hay excepciones, como ciertas importaciones autorizadas por emergencia o para investigación. Son eso, excepciones, y también las autoriza el INVIMA.',
        '¿Qué trae ese permiso por dentro? El nombre del titular, el del producto y el del fabricante. La composición, la forma farmacéutica y la vida útil. Las indicaciones, las contraindicaciones y las condiciones de venta. Si es importado, el importador. Y una línea que muchos saltan: la **modalidad** [1].',
        'La modalidad dice qué se puede hacer con el producto. Fabricar y vender. Importar y vender. Importar, envasar y vender. Hay otras para quien termina aquí un producto a medio elaborar. Y hay una que se llama **fabricar y exportar**. Sobre esa, el decreto es tajante: en ningún caso se puede comercializar en Colombia [1].',
        'Ahí estaban las dos palabras de Lácides: «y exportar». El número era real. El laboratorio era real. El permiso, sin embargo, era para vender afuera.',
      ],
    },
    {
      titulo: 'Lo que hubo que demostrar antes',
      parrafos: [
        '¿Y por qué confiar en ese permiso? Porque antes de darlo el INVIMA revisa dos expedientes.',
        'El primero es la **evaluación farmacéutica**. Mira si el fabricante es capaz, si el proceso está bien descrito y si el producto tiene la calidad que promete. El laboratorio entrega la fórmula completa, el proceso, las especificaciones de materias primas y de producto terminado, el método de análisis y los registros de los lotes piloto [1]. No basta con decir que la tableta es buena. Hay que mostrar cómo se comprueba.',
        'También entrega los estudios de **estabilidad**, que responden una pregunta muy práctica: ¿cuánto dura sin perder sus propiedades? Al comienzo solo hay datos de pocos meses, muchas veces en condiciones aceleradas. Por eso el decreto acepta una vida útil de hasta tres años mientras termina el estudio largo. Y pone un techo: ningún medicamento puede tener más de cinco [1].',
        'El segundo expediente es la **evaluación legal**. Pregunta quién pide el registro, si existe la empresa, si tiene derecho a usar la marca y si hay contrato cuando fabrica un tercero. Para un medicamento nuevo se suma una tercera evaluación, la farmacológica, sobre su utilidad y su seguridad [1].',
        'Fíjate en lo que queda por fuera de esta lista: la caja que tienes en la mano. El registro se otorgó sobre unos lotes que se estudiaron. Que tu lote sea igual a aquellos depende de las buenas prácticas de todos los días.',
      ],
    },
    {
      titulo: 'La fábrica también necesita permiso',
      parrafos: [
        'Hay un segundo permiso, y a veces se confunde con el primero. Uno es para el producto. El otro es para el sitio donde se hace.',
        'El 677 lo llama **licencia sanitaria de funcionamiento**. Se la da el INVIMA al fabricante después de verificar sus buenas prácticas, y especifica las áreas y el tipo de producto que puede elaborar [1]. Un laboratorio autorizado para tabletas no queda autorizado para inyectables por tener la misma puerta.',
        'Esa verificación hoy tiene su propio camino. El Decreto 335 de 2022 fija los requisitos y la visita para obtener el certificado de buenas prácticas de manufactura. También permite tres resultados: cumple, cumple de forma condicionada o no cumple, según el riesgo de lo que se encuentre [2].',
        'Entonces, ¿quién responde si algo sale mal? El decreto no deja el espacio vacío. El titular y el fabricante responden por la veracidad de lo que declararon y por mantener esas condiciones **en todo momento**, no solo el día de la visita. Si la gente sufre daño porque se incumplieron, la responsabilidad es de ellos [1].',
      ],
    },
    {
      titulo: 'La caja hace parte del medicamento',
      parrafos: [
        'Volvamos a la muestra que Lácides tiene sobre la mesa. Hay quien piensa que el empaque es un adorno. Para el decreto, los envases, los rótulos, las etiquetas y los empaques **hacen parte integral del medicamento**, porque de ellos dependen su calidad, su estabilidad y su uso correcto [1].',
        'De ahí salen varias reglas conocidas, que ahora se entienden mejor. El envase no puede reaccionar con el contenido. Debe protegerlo de la luz y la humedad cuando lo necesite. La tapa lleva un sello que se rompe al abrirla. Y está prohibido vender o entregar al público un medicamento **fuera del envase aprobado** [1].',
        'El texto de la etiqueta también se aprueba. Nombre, fabricante, composición, cantidad, condiciones de almacenamiento, número de registro, vencimiento y lote [1]. Ese último dato es el más poderoso. El **lote** agrupa las unidades que nacieron juntas, de la misma materia prima y en un mismo ciclo de fabricación. Si mañana aparece un defecto, el lote permite encontrar a las hermanas de esa caja.',
        'Por eso, cuando compares un producto con su registro, no mires solo el número. Mira si coinciden el titular, el fabricante, la concentración, la forma y la presentación. Y mira que la caja y el blíster cuenten la misma historia.',
      ],
    },
    {
      titulo: 'Dos formas de estar mal',
      parrafos: [
        'Cuando algo no coincide, el decreto ofrece dos palabras. No son sinónimos, y elegir bien ayuda a decidir.',
        '**Alterado** es el producto que nació bien y se dañó. Le cambiaron o le quitaron algo. Se transformó por el calor o la humedad. O simplemente se venció. Hay una causal que sorprende: también es alterado el que no está almacenado o conservado **con las debidas precauciones** [1]. Es decir, una insulina sin abrir que pasó el fin de semana al calor, sobre un mostrador, entra en esta lista. Aunque la caja esté perfecta.',
        '**Fraudulento** es el que nunca fue legítimo. No tiene registro. Lo hizo alguien sin licencia. Entró al país sin cumplir los requisitos. Usa un empaque distinto al autorizado. Imita a otro. O no viene del titular, del fabricante ni de un distribuidor autorizado [1]. Esta última causal es la que vuelve tan delicada la oferta de un desconocido.',
        'Con cualquiera de los dos, la regla para una droguería, un depósito o una farmacia es la misma: está prohibido tenerlo o venderlo [1]. No solo venderlo; **tenerlo**. En los mismos establecimientos se prohíben las muestras médicas y los productos vencidos. Y quien se entere de un producto alterado o fraudulento debe informarlo a la autoridad, sea el titular o cualquier otra persona [1].',
        '¿Y tiene sentido avisar si uno ya lo rechazó? Mucho. Las otras trescientas noventa y nueve cajas siguen buscando comprador.',
      ],
    },
    {
      titulo: 'La vigilancia de hoy y lo que ya cambió',
      parrafos: [
        'Un registro no cierra la puerta. La autoridad puede tomar muestras del mercado cuando quiera. ¿Y con qué regla las mide? Con los métodos de las farmacopeas que el país acepta, y con un manual técnico de análisis que el decreto manda a usar en su última versión [1]. También puede llamar a **revisión de oficio**, que es volver a examinar un producto ya registrado porque apareció información nueva. Los motivos siguen en el artículo 100 del 677. El procedimiento, en cambio, hoy está en el Decreto 334, con un ajuste de 2023 [5,6].',
        'Si hay un riesgo, puede actuar de inmediato. Cerrar un establecimiento, suspender una actividad, decomisar, destruir o **congelar** un producto mientras se decide. Son medidas de seguridad: preventivas y transitorias. No son todavía una sanción, que viene después de un proceso y puede ir desde una amonestación hasta la cancelación del registro [7].',
        'Y ahora lo prometido: qué ya no se lee en el 677. La vigencia de diez años desapareció en 2023. Hoy el registro es **indefinido**, siempre que se conserven las condiciones con que se dio [8]. Que no venza no significa que nadie lo vigile. El artículo sobre modificaciones fue derogado y reemplazado por el Decreto 334 [5]. A eso le dedicamos la clase siguiente.',
        'Lácides no compró. Guardó la muestra bajo llave, identificada, y anotó quién se la dio y cuándo. Después informó a la secretaría de salud y al INVIMA. El vendedor insistió en que el registro existía, y tenía razón. Lo que no existía era el permiso para vender esas cajas en Barranquilla.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Lácides compara el registro con la caja',
      alt: 'Nombre, titular, fabricante y concentración coinciden, pero la modalidad autoriza solo fabricar y exportar, así que no se puede vender en Colombia.',
      columnas: ['Dato', 'Lo que dice el registro', 'Lo que ve en la caja', '¿Coincide?'],
      filas: [
        ['Producto y concentración', 'Amoxicilina 875 mg con ácido clavulánico 125 mg', 'Lo mismo', 'Sí'],
        ['Titular y fabricante', 'Un laboratorio nacional', 'El mismo', 'Sí'],
        ['Presentación', 'Caja con dos blísteres', 'Caja con dos blísteres', 'Sí'],
        ['Vida útil', 'Dos años', 'Vence en 14 meses', 'Sí'],
        ['**Modalidad**', '**Fabricar y exportar**', 'La ofrecen en Barranquilla', '**No se puede vender aquí** [1]'],
      ],
      nota: 'Es un ejemplo nuestro, con datos inventados. El orden de las filas es una sugerencia para que la modalidad no se te pase.',
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Lo que se evalúa antes de dar el registro',
      alt: 'El registro se apoya en una evaluación farmacéutica, una legal y, si el medicamento es nuevo, una farmacológica.',
      origen: 'Solicitud de registro',
      nodos: [
        { dibujo: 'comprimido', titulo: 'Farmacéutica', efecto: '¿Está bien hecho?', texto: 'Fórmula, proceso, controles, estabilidad y capacidad del fabricante [1].', tono: 'bien' },
        { icono: 'Scale', titulo: 'Legal', efecto: '¿Quién responde?', texto: 'Titular, contratos de fabricación y derecho a la marca [1].', tono: 'normal' },
        { icono: 'Microscope', titulo: 'Farmacológica', efecto: '¿Sirve y es seguro?', texto: 'Se agrega cuando el medicamento es nuevo [1].', tono: 'alerta' },
      ],
      resultado: 'Con las evaluaciones completas, el INVIMA concede o niega el registro.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Alterado o fraudulento: cómo ubicarlo',
      alt: 'Vencido, mal almacenado o con contenido cambiado es alterado; sin registro, imitado o de origen no autorizado es fraudulento.',
      columnas: ['Lo que encuentras', 'Cómo lo llama el decreto', 'La pista'],
      filas: [
        ['Venció la semana pasada', 'Alterado', 'Fue legítimo y perdió su vida útil'],
        ['Debía estar refrigerado y pasó días a temperatura ambiente', 'Alterado', 'No se conservó con las precauciones debidas'],
        ['Al frasco le faltan tabletas y el sello está roto', 'Alterado', 'El contenido ya no corresponde al autorizado'],
        ['No tiene registro sanitario', 'Fraudulento', 'Nunca tuvo permiso'],
        ['Imita la marca y la caja de otro', 'Fraudulento', 'Parece aprobado sin serlo'],
        ['Lo vende alguien que no es distribuidor autorizado', 'Fraudulento', 'No viene de donde debe venir'],
      ],
      nota: 'En los seis casos está prohibido tenerlo para la venta o venderlo, y se informa a la autoridad si hay alteración o fraude. La calificación definitiva la hace ella; tú describes lo que viste.',
      fuente: 'Decreto 677 de 1995, artículos 2 y 77 [1].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Devolverlo al vendedor no es la salida',
      texto: 'Si sospechas de un producto, sepáralo, identifícalo y consulta a la autoridad antes de moverlo. Al devolverlo pierdes la evidencia, y la caja vuelve al mercado por otra puerta.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Lo que ya no se lee en el Decreto 677',
      alt: 'La vigencia, las modificaciones, el procedimiento de revisión y la comercialización del registro se rigen hoy por decretos de 2022 y 2023.',
      columnas: ['Tema', 'Lo que decía', 'Dónde se lee hoy'],
      filas: [
        ['Vigencia del registro', 'Diez años y renovación', 'Indefinida. Decreto 1474 de 2023, artículo 5 [8]'],
        ['Modificar el registro', 'Artículo 18', 'Derogado. Decreto 334 de 2022, artículos 5 a 8 [5]'],
        ['Procedimiento de la revisión de oficio', 'Artículo 101', 'Derogado. Decreto 334, artículo 25, con el texto del Decreto 322 de 2023 [5,6]'],
        ['Avisar que un producto no se comercializa', 'Artículos 93 y 94', 'Derogados en 2016 [9]. Hoy, Decreto 334, artículo 18, con el texto de 2023 [8]'],
      ],
      nota: 'Siguen en el 677, entre otros, la definición de medicamento, el registro obligatorio, sus modalidades, la evaluación farmacéutica y las prohibiciones de los establecimientos.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: '¿Compro este lote?',
      alt: 'Antes de comprar se verifica que el vendedor esté autorizado, que el registro coincida completo y que la modalidad permita vender en Colombia.',
      preguntas: [
        { pregunta: '¿Quien vende es el titular, el fabricante o un distribuidor autorizado?', respuestas: [
          { cuando: 'No, o no lo puede demostrar', hacer: 'No se compra. Se anota quién ofreció y qué ofreció.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pide el registro completo, no solo el número.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Coinciden titular, fabricante, composición, forma y presentación?', respuestas: [
          { cuando: 'No', hacer: 'Se detiene. Puede haber un cambio en trámite o un fraude: que lo explique el titular por escrito.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Busca la modalidad y el estado del registro.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La modalidad permite vender en Colombia?', respuestas: [
          { cuando: 'No, dice fabricar y exportar', hacer: 'No se compra y se informa a la autoridad.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Se compra, y al llegar se revisa cada lote en la recepción.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración nuestra con el Decreto 677 [1] y el manual de la Resolución 1403 [10].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un cliente te dice: «Si el INVIMA dio el registro, ya analizó esta caja». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que sí, porque cada lote pasa por el INVIMA antes de salir a la venta.', correcta: false, retro: 'Presentar muestras ni siquiera es requisito para el registro. La autoridad las puede exigir o tomar del mercado cuando lo decida [1].' },
        { texto: 'Que se evaluaron el proceso y unos lotes de estudio, no esta caja.', correcta: true, retro: 'La igualdad entre esos lotes y el de hoy la sostienen las buenas prácticas del fabricante, y la vigilancia la comprueba.' },
        { texto: 'Que el registro es un trámite de marca y no dice nada de la calidad.', correcta: false, retro: 'Sí la mira: la evaluación farmacéutica estudia la fórmula, el proceso, los controles y la estabilidad [1].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 1,
      pregunta: 'Llegan cajas con el número de registro correcto, pero el blíster trae un lote distinto al de la caja. ¿Qué haces?',
      opciones: [
        { texto: 'Las recibes y anotas los dos lotes, por si alguien pregunta después.', correcta: false, retro: 'Anotar no resuelve la duda. Ya no sabes de qué lote es el contenido, y ante un retiro no podrías encontrarlo.' },
        { texto: 'Las recibes, porque el número de registro coincide y eso es lo esencial.', correcta: false, retro: 'El empaque es parte del medicamento. Si caja y blíster no cuentan la misma historia, algo se mezcló o se reempacó.' },
        { texto: 'Las separas sin ingresarlas y pides una explicación escrita al titular.', correcta: true, retro: 'Puede ser un error de empaque o una falsificación. Las dos son graves y ninguna se aclara desde tu bodega.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'La nevera de una droguería estuvo apagada todo el fin de semana. Las cajas de insulina se ven intactas. ¿Cómo las tratas?',
      opciones: [
        { texto: 'Como producto alterado en sospecha: las separas y consultas al fabricante.', correcta: true, retro: 'La falta de conservación adecuada es una causal de alteración. El fabricante dirá si sus datos de estabilidad permiten rescatarlas.' },
        { texto: 'Como producto normal, siempre que el líquido siga transparente.', correcta: false, retro: 'El aspecto no mide la potencia. El decreto no pide que se vea dañado: basta con que no se haya conservado bien.' },
        { texto: 'Como producto fraudulento, porque ya no cumple con su registro.', correcta: false, retro: 'Nació legítimo. Lo que falló fue la conservación, así que la palabra es otra.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Revisa el medicamento de la muestra de Lácides', texto: 'Mira en el vademécum las presentaciones, la dosis y las condiciones de la amoxicilina con ácido clavulánico, y compáralas con una caja que tengas cerca.', boton: 'Abrir la monografía', ruta: '/vademecum/amoxicilina-acido-clavulanico' },
    { titulo: 'Resuelve casos de registro y vigilancia', texto: 'Preguntas sobre registro sanitario, trámites y autoridades, con la explicación de cada respuesta.', boton: 'Hacer el examen de asuntos regulatorios', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Un jarabe con dos direcciones',
    enunciado: 'A un depósito de Bogotá llegan ochenta frascos de un jarabe para la tos. El registro dice que el fabricante es un laboratorio de Cali. En la etiqueta aparece otro laboratorio, de Bogotá. El nombre, la concentración y el titular coinciden. El proveedor es el de siempre. ¿Se reciben?',
    pasos: [
      { titulo: 'Escribe la diferencia exacta', accion: 'Anotas: «Fabricante en el registro, laboratorio A. Fabricante en la etiqueta, laboratorio B».', porque: 'Una diferencia escrita con precisión se puede preguntar. «El jarabe está raro» no lleva a ninguna parte.' },
      { titulo: 'Pregúntate si el dato importa', accion: 'Importa. El fabricante es uno de los datos que el registro debe contener y que la etiqueta debe mostrar [1].', porque: 'La autorización se dio después de evaluar la capacidad de ese fabricante, no la de cualquiera.' },
      { titulo: 'Busca la explicación inocente', accion: 'Pides al titular el acto que autoriza el cambio de fabricante.', porque: 'Los registros se modifican, y tu copia puede ser vieja. Un cambio de sitio se tramita según el Decreto 334 [5].' },
      { titulo: 'Deja el producto quieto', accion: 'Mientras responde, los frascos quedan en cuarentena, separados e identificados.', porque: 'Si el cambio está autorizado, ingresan mañana. Si no lo está, no hubo ninguno en la calle.' },
      { titulo: 'Decide con el documento', accion: 'Si llega la autorización, actualizas tu copia y recibes. Si no llega, rechazas e informas.', porque: 'Un producto de un fabricante sin autorización cae en la definición de fraudulento [1].' },
    ],
    conclusion: 'El titular envió la modificación aprobada el año anterior. Los frascos se recibieron un día después. La lección no fue sobre el jarabe: el archivo de registros del depósito llevaba un año sin actualizarse.',
  },
  practica: {
    titulo: 'La vitrina de Ledis', objetivo: [3],
    enunciado: 'Ledis recibe el cargo de directora de una droguería en Montería. En su primer recorrido encuentra cuatro cosas. Un frasco de vitaminas de marca desconocida, sin número de registro. Seis cajas de losartán con el rótulo «muestra médica». Un antibiótico que venció hace dos meses, en el mismo estante de los demás. Y una bolsa con tabletas sueltas, marcada a mano: «ibuprofeno».',
    preguntas: ['¿Cuál es fraudulento y cuál está alterado, según el decreto?', '¿Qué regla incumple cada uno de los otros dos?', '¿Qué hace Ledis hoy, antes de abrir?'],
    pistas: ['Pregúntate si alguna vez fue legítimo.', 'Una de las reglas habla de lo que no se puede tener en una droguería. La otra, del envase.', 'No basta con bajarlos de la vitrina. Piensa en separar, dejar registro e informar.'],
    solucion: [
      '**Las vitaminas** sin registro son un producto fraudulento. **El antibiótico** vencido es un producto alterado, porque se cumplió su fecha de expiración [1].',
      '**Las muestras médicas** no se pueden tener ni vender en una droguería. **Las tabletas sueltas** están fuera del envase aprobado: no hay lote, ni vencimiento, ni forma de saber qué son [1].',
      '**Hoy:** retira los cuatro, los identifica en un área separada y levanta un acta con cantidades y origen. Luego informa a la secretaría de salud lo que encontró. Destruirlos por su cuenta borraría la evidencia.',
      'Queda la tarea de fondo: averiguar cómo entraron. Si no se corrige la compra y la recepción, el mes entrante habrá otros cuatro.',
    ],
  },
  caso: {
    titulo: 'El registro que ya no vence', objetivo: [4],
    contexto: 'Eres responsable de asuntos regulatorios en un laboratorio de Bogotá. En una reunión, el gerente financiero propone un ahorro. «Ya que los registros son indefinidos, podemos cerrar el programa de estabilidad de los productos antiguos y dejar de actualizar expedientes. Total, no hay renovación que presentar». Todos te miran.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que es razonable, y que se retome si el INVIMA llama a revisión de oficio.', correcta: false, retro: 'Cuando llegue la revisión habrá que mostrar datos de años. No se pueden fabricar en una semana.' },
      { texto: 'Que el registro dura mientras se mantengan sus condiciones, y eso hay que demostrarlo.', correcta: true, retro: 'La vigencia es indefinida, no incondicional [8]. El titular responde en todo momento, y sin datos no puede probar que el producto sigue siendo el que se aprobó.' },
      { texto: 'Que no se puede, porque el registro todavía se renueva cada diez años.', correcta: false, retro: 'Esa era la regla del 677. Desde 2023 ya no hay fecha de vencimiento para los registros de medicamentos [8].' },
      { texto: 'Que sí para los expedientes, pero no para la estabilidad, que es técnica.', correcta: false, retro: 'El expediente describe lo que está autorizado. Si se queda atrás, la fábrica y el permiso empiezan a contar historias distintas.' },
    ],
  },
  errores: [
    { error: 'Comprobar que el número de registro existe y detenerse ahí.', correccion: 'Lee el contenido: titular, fabricante, composición, presentación y modalidad. El número solo abre la puerta.' },
    { error: 'Decir que un medicamento vencido es «solo» un vencido.', correccion: 'El Decreto 677 lo define como alterado, y prohíbe tenerlo para la venta en los establecimientos [1].' },
    { error: 'Buscar en el 677 cómo cambiar un excipiente o cuándo renovar.', correccion: 'Esas partes salieron. Las modificaciones están en el Decreto 334 y la vigencia, en el 1474 de 2023 [5,8].' },
    { error: 'Llamar sanción a una medida de seguridad.', correccion: 'La medida previene mientras se investiga. La sanción llega después, con una resolución motivada [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Encuentras un registro con modalidad «fabricar y exportar». ¿Puedes vender ese producto en tu droguería?', respuesta: 'No. Los productos con esa modalidad no se pueden comercializar en Colombia en ningún caso.' },
    { objetivo: 1, pregunta: '¿Qué permite el número de lote que no permite el número de registro?', respuesta: 'Encontrar las unidades que se fabricaron juntas. El registro cubre a todo el producto; el lote separa a unas de otras.' },
    { objetivo: 2, pregunta: '¿Por qué se acepta al principio una vida útil de tres años como máximo?', respuesta: 'Porque el estudio de largo plazo aún no termina. Se registra con datos de pocos meses y se completa después.' },
    { objetivo: 2, pregunta: '¿Quién responde si otro laboratorio fabrica el producto del titular?', respuesta: 'Los dos. El decreto pone la responsabilidad en fabricantes y titulares.' },
    { objetivo: 3, pregunta: 'Un producto legítimo se guardó a pleno sol durante un mes. ¿Alterado o fraudulento?', respuesta: 'Alterado. Fue legítimo, pero no se conservó con las debidas precauciones.' },
    { objetivo: 4, pregunta: '¿Qué dos cosas ya no se consultan en el Decreto 677?', respuesta: 'Cómo se modifica un registro y cuánto dura. Hoy están en los Decretos 334 de 2022 y 1474 de 2023.' },
  ],
  resumen: [
    'El registro es un **permiso con condiciones**. Léelo completo, hasta la modalidad.',
    'Antes de darlo se evalúan el producto y la empresa. **Después**, titular y fabricante responden en todo momento.',
    'El empaque **hace parte del medicamento**. Fuera del envase aprobado no se entrega.',
    '**Alterado** es el que se dañó. **Fraudulento**, el que nunca fue legítimo. Ninguno se puede tener para la venta.',
    'El 677 sigue vivo, pero **sin** la vigencia de diez años ni las reglas para modificar.',
  ],
  referencias: [
    dec677('Artículos 2, 6 a 16, 19 a 26, 69 a 72, 77, 89, 92, 96, 100 y 102'),
    dec335('Artículos 2, 3 y 6'),
    tipke,
    alfarsi,
    dec334('Artículos 5 a 8, 18, 25, 27 y 29'),
    dec322('Artículos 4 y 6'),
    ley9('Artículos 576 y 577'),
    dec1474('Artículos 4 y 5'),
    dec843('Artículo 14'),
    res1403('Manual, Título II, Capítulo II, numeral 3.3'),
  ],
  keywords: ['Decreto 677 de 1995', 'registro sanitario de medicamentos', 'modalidades del registro sanitario', 'producto farmacéutico alterado', 'producto farmacéutico fraudulento', 'vigencia indefinida del registro sanitario'],
};
