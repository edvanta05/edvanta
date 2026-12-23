/**
 * Clase 29. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Decreto 780 de 2016, arts. 2.5.3.10.11 y 2.5.3.10.18 a 2.5.3.10.23; Resolución 1403,
 * manual, Título I cap. V numerales 1 y 2 y Título II cap. II numerales 3 y 5; Resolución 2955 de 2007.
 * Aziz 2023, Castro Espinosa 2022, Ceballos 2021, Kaale 2016, Yoshida 2019 y Kaufmann 2021: resumen,
 * figura usada y su leyenda.
 *
 * NO se abrió la Resolución 1478 de 2006, de medicamentos de control especial: la clase solo dice lo
 * que aparece en el Decreto 780 y en la Resolución 1403, y pide consultar la norma vigente.
 *
 * Kaufmann encontró que las insulinas estudiadas aguantaron cuatro semanas entre 25 y 37 grados. El
 * pie lo dice y aclara que eso no autoriza a guardarlas así en una droguería.
 *
 * El caso de Lorica es inventado. Nada en él afirma que el producto sea falso: eso lo decide la autoridad.
 */
import { D780, R1403, R2955, AZIZ, CASTRO, CEBALLOS, KAALE, YOSHIDA, KAUFMANN, revista } from './fuentes.mjs';

export default {
  titulo: 'Auditoría e inspección a droguerías y establecimientos farmacéuticos minoristas',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Bienvenida, bienvenido al Curso de Auditoría de Calidad Farmacéutica. Te damos la bienvenida desde el andén de enfrente de una droguería. Allí empieza la clase de hoy, porque la fachada ya responde varias preguntas. Después vamos a entrar, a abrir una caja y a quedarnos un rato junto al mostrador. Es un lugar pequeño, y aun así cabe casi todo lo que has aprendido.' },
  objetivo: 'El objetivo de esta clase es que puedas recorrer una droguería como lo haría quien la inspecciona, y que sepas qué hacer cuando un producto no coincide con su propia caja.',
  gancho: {
    titulo: 'Una caja con dos lotes',
    texto: 'Yamile es tecnóloga en regencia de farmacia. Tiene seis droguerías en la costa y dirige la de Lorica. Contrató a Alirio, químico farmacéutico, para que las audite antes de que lo haga la secretaría de salud. La primera mañana, Alirio toma de la estantería una caja de losartán, para la presión. Mira el lote impreso en el cartón. Saca el blíster y mira el lote del aluminio. No es el mismo. Vuelve a mirar. Tampoco coincide el vencimiento. «Estaba en oferta», dice Yamile.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Una mujer pasa por el lector una caja de medicamento junto a una estantería.',
      pie: 'El lector confirma que el código existe en el sistema. No abre la caja ni compara lo que hay adentro. Eso todavía lo hace una persona.',
    },
    revista('temperatura-de-una-semana-con-registrador', 2,
      'Curva de la temperatura de una casa durante siete días. Sube y baja cada día, con un mínimo de veinticinco grados y picos de hasta treinta y siete por la tarde.',
      'Siete días de temperatura en una casa del norte de Kenia. Cada subida es una tarde y cada bajada, una madrugada. Si alguien midiera solo a las ocho de la mañana, no vería los 37 grados. El estudio buscaba saber si la insulina en uso aguantaba ese calor durante cuatro semanas, y la que probaron aguantó. Eso no autoriza a guardarla así en una droguería [5].'),
    revista('caja-y-blister-con-lotes-distintos', 3,
      'Tres fallas en medicamentos: una caja y un blíster con lotes y vencimientos distintos, un blíster con un agujero y cuatro tabletas azules con la marca diferente.',
      'Son muestras de sildenafilo compradas en Camboya. A la izquierda, lo mismo que vio Alirio: la caja dice un lote y un vencimiento, y el blíster dice otros. En el centro, un agujero en el aluminio. A la derecha, tabletas de un mismo producto que no se parecen entre sí. Ninguna de estas señales prueba por sí sola que sea falso. Todas obligan a detenerse [6].'),
    revista('ampolletas-con-cambio-de-color', 3,
      'Dos pares de ampolletas de un mismo medicamento. En cada par, una tiene el líquido claramente más oscuro que la otra.',
      'Ampolletas de ergometrina, un medicamento para controlar el sangrado después del parto, compradas en Tanzania. En cada pareja, el líquido de una es más oscuro. Es sensible a la luz y al calor, y los autores sospechan de cómo se guardó y se transportó. Mirar a contraluz toma tres segundos [7].'),
  ],
  activacion: [
    {
      pregunta: 'Si el lote de la caja y el del blíster no coinciden, ¿ya sabes que el medicamento es falso?',
      respuesta: 'No. Podría ser un error del fabricante, una mezcla en el camino o algo peor. Lo que ya sabes es que no se puede vender. Se separa, se identifica y se avisa.',
    },
    {
      pregunta: '¿Qué puedes saber de una droguería sin cruzar la puerta?',
      respuesta: 'Si se anuncia como droguería, si su entrada es independiente de una casa o de otro negocio, qué horario ofrece y si le pega el sol a la vitrina donde están los medicamentos.',
    },
  ],
  objetivos: [
    'Recorrer una droguería en orden y reconocer lo que la norma pide en la fachada, las áreas y la dirección.',
    'Comprobar una recepción comparando la factura, la caja y el blíster.',
    'Distinguir en el mostrador lo que está permitido, lo que exige fórmula y lo que está prohibido.',
    'Decidir qué hacer con un producto sospechoso y hasta dónde extender la búsqueda.',
  ],
  conceptos: [
    { icono: 'MapPin', termino: 'Establecimiento minorista', definicion: 'El que vende medicamentos directamente a las personas. Son dos: la droguería y la farmacia-droguería [1].' },
    { icono: 'FlaskConical', termino: 'Farmacia-droguería', definicion: 'Además de lo que hace una droguería, elabora fórmulas magistrales. Por eso la dirige, en general, un químico farmacéutico [1].' },
    { icono: 'ClipboardCheck', termino: 'Acta de recepción', definicion: 'Registro firmado por quien entrega y quien recibe. Lleva fecha, hora, cantidad, lote, vencimiento, registro sanitario y estado [2].' },
    { icono: 'Lock', termino: 'Control especial', definicion: 'Medicamentos con vigilancia reforzada, porque pueden causar dependencia o desviarse. Se guardan en un área independiente y segura [2].' },
  ],
  mapa: {
    centro: 'Recorrer una droguería',
    ramas: [
      { titulo: 'Afuera', icono: 'MapPin', nodos: ['Aviso', 'Entrada independiente', 'Horario'] },
      { titulo: 'Adentro', icono: 'Thermometer', nodos: ['Áreas separadas', 'Temperatura', 'Nevera y corte de luz'] },
      { titulo: 'La caja', icono: 'Package', nodos: ['Factura', 'Cartón', 'Blíster'] },
      { titulo: 'El mostrador', icono: 'Users', nodos: ['Fórmula', 'Información', 'Lo prohibido'] },
      { titulo: 'La búsqueda', icono: 'Search', nodos: ['Separar', 'Avisar', 'Extender'] },
    ],
  },
  secciones: [
    {
      titulo: 'Desde el andén',
      parrafos: [
        'La caja de losartán quedó sobre el escritorio, separada y con un letrero de «no vender». Alirio le pidió a Yamile que confiara en él y que salieran un momento a la calle.',
        'Desde el andén se ve bastante. La norma pide un aviso visible que diga **Droguería**, y que el local sea independiente de una casa o de otro negocio [2]. ¿Se puede llegar a la cocina de alguien por la puerta del fondo? Entonces no lo es.',
        'Luego, quién dirige. Una droguería puede estar a cargo de un químico farmacéutico, de un tecnólogo en regencia, de un director de droguería, de un farmacéutico licenciado o de un expendedor de drogas [1]. Yamile cumple. Pero Alirio no se quedó en el diploma de la pared. Preguntó quién estaba al frente los sábados.',
        'Es una buena pregunta. En Pakistán visitaron más de quinientas farmacias de barrio. En 93 de cada 100 había una licencia vigente a la vista. La persona calificada solo estaba presente en 5 de cada 100 [3]. No es Colombia, y no hay que trasladarle el número. Lo que enseña es que **el papel colgado y la persona presente son dos pruebas distintas**.',
      ],
    },
    {
      titulo: 'Lo que pasa cuando no hay nadie',
      parrafos: [
        'Adentro, las áreas. En una droguería debe haber dónde recibir, dónde almacenar, dónde poner en cuarentena, un sitio para lo vencido y otro, independiente y seguro, para los de control especial [2,4]. En un local pequeño, un área puede ser una estantería bien marcada. Lo que no puede ser es una caja debajo del lavaplatos.',
        'Alirio buscó el termómetro. Marcaba veintinueve grados y el registro del mes estaba completo, siempre a las ocho de la mañana. «Muy bonito», dijo, «¿y a las tres de la tarde?». En Lorica, a esa hora, el sol entra por la vitrina.',
        'El manual pide mantener las condiciones que recomienda el fabricante, y registrarlas con instrumentos adecuados [2]. Medir siempre a la hora más fresca llena la planilla y no contesta la pregunta. **Mide cuando más calienta.**',
        'Con la nevera pasa algo parecido. La norma pide un plan para cuando se va la luz [2]. Yamile lo tenía escrito, plastificado y firmado. Alirio le preguntó a la auxiliar qué hizo la última vez que se fue. «Esperar a que volviera», contestó. El plan existía, pero ella no lo conocía.',
      ],
    },
    {
      titulo: 'La caja que nadie abrió',
      parrafos: [
        'Volvamos al losartán. Al recibir un pedido hay que comparar lo que se compró, lo que dice la factura y lo que llegó. Y revisar, entre otras cosas, el lote, el vencimiento y el registro sanitario. Todo queda en un acta que firman quien entrega y quien recibe [2].',
        'El acta de ese pedido existía. Diez cajas, lote, vencimiento y firma. Pero el lote anotado era el del cartón. Nadie había sacado un blíster. En realidad, la auxiliar copió los datos **de la factura**, sentada, mientras el domiciliario esperaba con el casco puesto.',
        'Se entiende. Si abres todas las cajas, no haces nada más en el día. Por eso conviene elegir. El manual deja el muestreo como algo opcional para los minoristas [2]. La propuesta de Alirio es sencilla: abrir una caja por lote cuando el proveedor es el de siempre, y varias cuando es nuevo, cuando el precio es raro o cuando el empaque cambió.',
        'Ese proveedor cumplía las tres. Llegó en moto, ofreció treinta por ciento de descuento y pidió pago en efectivo.',
        'Alirio no dijo «es falso». No podía saberlo, y tampoco le tocaba decidirlo. Dijo cuatro cosas: **sepárelo, no lo devuelva, avise y busquemos dónde está el resto**. Avisar no es un favor. Si lo recibido no cumple, el manual pide comunicarlo a las autoridades sanitarias [2]. Y devolverlo al proveedor puede ser la manera de que termine en otra estantería.',
      ],
    },
    {
      titulo: 'Diez minutos junto al mostrador',
      parrafos: [
        'Mientras Yamile hacía las llamadas, Alirio se quedó en una silla, junto a la fila. En el mostrador se cumplen o se rompen las reglas que más tocan a la gente.',
        'La primera: si la etiqueta dice **«Venta Bajo Fórmula Médica»**, se pide la fórmula. La segunda: no se cambia lo que el médico escribió, ni la dosis ni la cantidad. La tercera incomoda a muchos: el dispensador no puede recomendar medicamentos [1]. Sí puede, y debe, explicar cómo se usa el que lleva la persona. Informar no es recetar.',
        'Entró un señor con dolor de espalda y pidió «algo fuerte». La auxiliar dudó, miró a Alirio y le explicó que para eso necesitaba fórmula. Bien. Después despachó una fórmula de tramadol a otra persona, le cobró y le entregó la bolsa. No le dijo que da sueño.',
        'No es raro. En Medellín, personas que se hicieron pasar por pacientes compraron tramadol en unas trescientas droguerías y farmacias. En 99 de cada 100, nadie les habló de efectos como el sueño o la dependencia [8]. Para el tramadol y los demás de control especial hay además reglas propias de registro. Lleva a la visita la norma vigente, porque esta clase no la reemplaza.',
        'Al fondo estaba el cuarto de inyectología. Alirio revisó el lavamanos, la camilla y las jeringas desechables. Pidió ver la fórmula de la última inyección. Y preguntó si aplicaban algo en la vena. En una droguería **está prohibido**, lo mismo que hacer pruebas de alergia [1].',
      ],
    },
    {
      titulo: 'Seis droguerías y diez cajas',
      parrafos: [
        'Quedaba la pregunta incómoda. Si el pedido fue de diez cajas y en Lorica había cinco, ¿dónde estaban las otras?',
        'Yamile abrió el programa de inventario. A Lorica llegaron seis. Dos fueron para otra de sus droguerías y dos para una tercera. Seis, dos y dos: diez. Antes del mediodía, las cuatro de afuera estaban separadas y con letrero. De las seis de Lorica faltaba una. La salida estaba registrada, con el nombre de quien la compró. Era una vecina. Yamile la llamó, le pidió que no la tomara más, le cambió la caja y le dijo que hablara con su médico.',
        'Mira lo que hizo posible esa llamada: **un registro de salida bien llevado**. El mismo que el año pasado le parecía un trámite.',
        'La secretaría de salud recogió las cajas unos días después. Alirio, entretanto, rehízo el plan. Ya no iba a visitar las seis droguerías por orden de cercanía. Empezaría por las dos que recibieron producto de ese proveedor. Luego iría a la que tiene inyectología y más ventas de noche. Las otras dos, al final.',
        'En el informe quedó una sola causa grande. Las seis droguerías compraban barato sin que nadie comprobara a quién. Yamile hizo una lista de proveedores aprobados y puso una regla corta: a quien no esté en ella, no se le recibe. También agregó una línea sobre los efectos inesperados que cuentan los clientes. En Cali, la mitad de las droguerías estudiadas que tenían dirección técnica los reportaba [9]. Ella quería estar en esa mitad.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'El papel estaba. ¿Y lo demás?',
      alt: 'Tres barras de un estudio en Pakistán. Noventa y tres de cada cien farmacias mostraban su licencia, cuarenta y tres tenían la nevera funcionando bien y cinco tenían presente a la persona calificada.',
      eje: 'De cada 100 farmacias visitadas',
      barras: [
        { etiqueta: 'Licencia vigente a la vista', valor: 93.0, rotulo: '93,0', tono: 'bien' },
        { etiqueta: 'Nevera funcionando bien', valor: 43.4, rotulo: '43,4', tono: 'alerta' },
        { etiqueta: 'Persona calificada presente', valor: 4.8, rotulo: '4,8', tono: 'alto' },
      ],
      nota: 'Son datos de una región de Pakistán, con otras normas. Sirven para pensar qué comprobar, no para estimar lo que pasa en Colombia.',
      fuente: 'Aziz y colaboradores, 2023, 544 farmacias comunitarias [3].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Un producto no coincide con su caja',
      alt: 'Esquema: ante un producto que no coincide se separa, se avisa a la autoridad, se busca el resto y se llama a quien lo compró. No se devuelve ni se vende.',
      origen: 'Lote distinto en la caja y en el blíster',
      nodos: [
        { icono: 'Hand', titulo: 'Separar', efecto: 'Hoy', texto: 'Con letrero y bajo llave. Se guardan la factura y el empaque.', tono: 'alto' },
        { icono: 'FileText', titulo: 'Avisar', efecto: 'Hoy', texto: 'A la autoridad sanitaria. No se devuelve al proveedor por cuenta propia.', tono: 'alto' },
        { icono: 'Search', titulo: 'Buscar el resto', efecto: 'Hoy', texto: 'Todas las unidades compradas deben aparecer en una suma.', tono: 'alerta' },
        { icono: 'Users', titulo: 'Llamar', efecto: 'Hoy', texto: 'A quien ya se lo llevó, con una indicación clara y sin alarmar.', tono: 'alerta' },
      ],
      resultado: 'Si es falso o no, lo decide la autoridad. Que no se venda, lo decides tú [2].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cinco paradas y la prueba de cada una',
      alt: 'Tabla con cinco paradas en una droguería: andén, estantería, nevera, mostrador e inyectología, con lo que se comprueba y la señal de alerta.',
      columnas: ['Parada', 'Qué compruebas', 'Señal de alerta'],
      filas: [
        ['Andén', 'Aviso, entrada propia, horario', 'Se entra también desde una casa'],
        ['Estantería', 'Una caja abierta por lote, contra el acta', 'El acta coincide con la factura, pero no con el blíster'],
        ['Nevera', 'La hora más caliente y el último corte de luz', 'Todas las lecturas son iguales'],
        ['Mostrador', 'Fórmula, cambios y explicación', 'Despachan y cobran sin decir nada'],
        ['Inyectología', 'Lavamanos, fórmula y quién aplica', 'Hay equipo para la vena'],
      ],
      nota: 'El orden y las señales son nuestros. Adáptalos al tamaño del local.',
      fuente: 'Requisitos: Decreto 780 de 2016, artículos 2.5.3.10.18 a 2.5.3.10.22, y Resolución 1403 de 2007 [1,2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Medir la glicemia tiene una condición más',
      texto: 'Una droguería solo puede ofrecerla si la dirige un químico farmacéutico o un tecnólogo en regencia. El resultado se entrega por escrito, y no se interpreta [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El registro de temperatura de una droguería está completo, siempre a las siete de la mañana, y nunca pasa de 28 grados. ¿Qué haces?',
      opciones: [
        { texto: 'Lo das por bueno, porque no falta ningún día y ningún valor se sale.', correcta: false, retro: 'Está completo y mide la hora más fresca. No sabes nada de la tarde.' },
        { texto: 'Vuelves a las tres de la tarde o dejas un registrador unos días.', correcta: true, retro: 'Así es. Buscas el peor momento. Si aguanta ahí, el resto del día también.' },
        { texto: 'Pides que midan dos veces a las siete, para confirmar la lectura.', correcta: false, retro: 'Tendrías dos números parecidos de la misma hora fresca.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una persona pide consejo para un dolor. ¿Cuál respuesta del mostrador es correcta?',
      opciones: [
        { texto: '«Llévese este, que le ha servido a todo el mundo en el barrio».', correcta: false, retro: 'Eso es recomendar un medicamento, y el dispensador no puede hacerlo.' },
        { texto: '«Le vendo la mitad del que le formularon al señor de antes».', correcta: false, retro: 'Es un medicamento con fórmula, y la fórmula era de otra persona.' },
        { texto: '«Para ese necesita fórmula. Con el que ya toma, tenga en cuenta esto».', correcta: true, retro: 'Exige la fórmula cuando toca e informa sobre lo que la persona ya usa. Las dos cosas son su obligación.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Ensaya lo que se dice en el mostrador', texto: 'En los casos clínicos puedes practicar qué preguntar y qué advertir antes de entregar un medicamento.', boton: 'Practicar con un caso', ruta: '/casos-clinicos' },
    { titulo: 'Afina el oído para los efectos inesperados', texto: 'Resuelve el examen de farmacovigilancia y revisa qué debería anotar una droguería cuando alguien vuelve con una queja.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'De un hecho a un hallazgo',
    enunciado: 'Alirio tiene que escribir lo del losartán. Tiene la caja, el blíster, la factura, el acta de recepción y lo que le contó la auxiliar. Yamile le propone: «Ponga que la auxiliar no revisó».',
    pasos: [
      { titulo: 'Contar lo que se ve', accion: 'Escribe: «De diez cajas recibidas, se abrió una. El lote y el vencimiento del blíster no son los del cartón. El acta registra los del cartón».', porque: 'Cualquiera puede abrir la caja y ver lo mismo. No hay adjetivos.' },
      { titulo: 'Abrir más antes de seguir', accion: 'Revisan las otras cuatro de Lorica y las cuatro de las otras sedes. Pasa igual en las nueve.', porque: 'Una caja puede ser un accidente. Nueve de nueve señalan al pedido completo.' },
      { titulo: 'Poner el requisito', accion: 'Al lado escribe el numeral de la recepción, que pide inspeccionar lote y vencimiento de lo recibido.', porque: 'Explica por qué es un hallazgo y no una preferencia de Alirio [2].' },
      { titulo: 'Buscar la causa donde nace', accion: 'Cambia «la auxiliar no revisó» por «no hay criterio para aprobar proveedores ni instrucción sobre cuántas cajas abrir».', porque: 'Con otra auxiliar habría pasado lo mismo. Con otra regla, no.' },
    ],
    conclusion: 'El hallazgo habla de diez cajas, nueve comprobadas y una que tenía la vecina. Esa última también se recuperó y también tenía dos lotes. La cuenta quedó cerrada.',
  },
  practica: {
    titulo: 'La droguería de la terminal', objetivo: [1, 3, 4],
    enunciado: 'Visitas una droguería junto a una terminal de buses. La dirige un expendedor de drogas. En la puerta, un letrero anuncia «Medimos su azúcar y le decimos qué tomar». En la vitrina hay jarabes al sol. En un cajón encuentras muestras médicas. Y el último pedido no tiene acta: «Es que siempre es el mismo muchacho», te explican.',
    preguntas: [
      '¿Cuántos problemas tiene el letrero?',
      '¿Qué haces hoy con los jarabes y con las muestras médicas?',
      '¿Qué le pides sobre el pedido sin acta?',
    ],
    pistas: [
      'Mira quién dirige, y después lee la frase completa.',
      'Piensa en lo que alguien podría comprar esta tarde.',
      'Conocer al mensajero no dice nada del contenido de la caja.',
    ],
    solucion: [
      '**Dos.** Con un expendedor al frente no se puede ofrecer la glicemia. Y aunque se pudiera, no se interpreta el resultado ni se dice qué tomar.',
      '**Se retiran las dos cosas de la venta.** Los jarabes, hasta saber a qué temperatura han estado y qué dice el fabricante. Las muestras médicas no pueden estar en una droguería.',
      '**La factura, y abrir las cajas ahora.** Se compara lote, vencimiento y registro sanitario con lo que hay. Después se acuerda cómo recibir el próximo pedido.',
    ],
  },
  caso: {
    titulo: 'El proveedor viene a recoger', objetivo: 4,
    contexto: 'A las cuatro de la tarde, el proveedor llama a Yamile. Dice que fue un error de empaque, que le devuelve la plata y que en media hora manda la moto por las cajas. Ella siente alivio: recupera el dinero y se acaba el problema. La secretaría de salud todavía no ha contestado.',
    pregunta: '¿Qué le aconsejas?',
    opciones: [
      { texto: 'Que las entregue con un recibo firmado, para quedar con una constancia.', correcta: false, retro: 'El recibo la protege a ella, y las cajas quedan libres para venderse en otro barrio.' },
      { texto: 'Que las guarde bajo llave, le diga que ya avisó y espere a la secretaría.', correcta: true, retro: 'Eso es. Las cajas son la evidencia, y también el riesgo. No salen hasta que la autoridad decida.' },
      { texto: 'Que las destruya ella misma, para asegurarse de que nadie las use.', correcta: false, retro: 'Acaba con el riesgo y también con la prueba. Nadie podría averiguar de dónde venían.' },
      { texto: 'Que las entregue todas menos una, por si después le preguntan.', correcta: false, retro: 'Casi todas volverían a la calle. Guardar una muestra no evita que alguien las compre.' },
    ],
  },
  errores: [
    { error: 'Comparar el acta con la factura y quedarse ahí.', correccion: 'Las dos pueden decir lo mismo y estar equivocadas. Abre una caja y mira el blíster [2].' },
    { error: 'Devolver al proveedor un producto sospechoso.', correccion: 'Sepáralo y avisa. Si lo devuelves, puede aparecer en otra droguería.' },
    { error: 'Confundir informar con recomendar.', correccion: 'Explicar cómo se usa lo formulado es una obligación. Escoger el medicamento por la persona está prohibido [1].' },
    { error: 'Visitar todas las sedes en orden de cercanía.', correccion: 'Empieza por donde está el riesgo: proveedores nuevos, inyectología, más ventas o quejas.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué ves desde el andén antes de entrar?', respuesta: 'El aviso que dice Droguería, si la entrada es independiente, el horario y si el sol les da a los medicamentos.' },
    { objetivo: 1, pregunta: '¿Por qué no basta con ver el diploma en la pared?', respuesta: 'Porque el diploma no atiende. Hay que saber quién está al frente en cada horario.' },
    { objetivo: 2, pregunta: '¿Qué tres cosas comparas al recibir un pedido?', respuesta: 'Lo que se compró, lo que dice la factura y lo que hay de verdad en la caja, incluido el blíster.' },
    { objetivo: 3, pregunta: '¿Se puede aplicar un medicamento en la vena en una droguería?', respuesta: 'No. Tampoco se pueden hacer pruebas de sensibilidad.' },
    { objetivo: 4, pregunta: '¿Cómo sabes que encontraste todas las unidades sospechosas?', respuesta: 'Cuando las separadas más las vendidas suman las que se compraron.' },
  ],
  resumen: [
    'La fachada, las áreas y **quién está de verdad al frente** se comprueban antes de abrir una carpeta [1,2].',
    'Al recibir, compara la **factura, la caja y el blíster**. El acta debe contar lo que se vio [2].',
    'En el mostrador: **fórmula cuando toca, información siempre, recomendación nunca** [1].',
    'Lo sospechoso se **separa, se avisa y se busca hasta que la suma cierre**. No se devuelve por cuenta propia [2].',
  ],
  referencias: [
    D780('Artículos 2.5.3.10.11 y 2.5.3.10.18 a 2.5.3.10.23'),
    R1403('Manual: Título I, capítulo V, numerales 1 y 2; Título II, capítulo II, numerales 3.2, 3.3 y 5'),
    AZIZ,
    R2955('Artículo 3'),
    KAUFMANN,
    YOSHIDA,
    KAALE,
    CEBALLOS,
    CASTRO,
  ],
  keywords: [
    'auditoría a droguerías', 'inspección secretaría de salud droguería', 'recepción técnica de medicamentos', 'medicamento falsificado lote',
    'inyectología en droguerías', 'glicemia en droguerías', 'director técnico droguería', 'venta bajo fórmula médica',
  ],
};
