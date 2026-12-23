/**
 * Clase 9. Fuentes leídas en su texto oficial el 22-dic-2026: Decreto 334 de 2022 completo;
 * Decreto 1474 de 2023 (artículos 1 a 6), que reescribió los numerales 8.1 y 8.2.2 y agregó la
 * agrupación de cambios; Decreto 322 de 2023 (artículo 1, guías del INVIMA); Decreto 1036 de
 * 2022; Decreto 677 de 1995 (artículos 18 y 102); Resolución 1160 de 2016 (Anexo 1, numerales
 * 1.2, 4.4, 9.14, 15.5 y 17.26). De Forster 2023, Zou 2023 y Zuccari 2022, el texto completo.
 *
 * NO se pudieron abrir las guías del INVIMA que clasifican cada cambio por tipo de
 * medicamento (invima.gov.co no responde desde aquí). Por eso la clase NO dice en qué clase
 * de riesgo cae un cambio concreto: enseña a buscarlo. Existe una propuesta de guía unificada
 * publicada para consulta en 2026; no es norma y no se usa.
 * Cálculos propios: plazo máximo sin contar pausas administrativas. Riesgo mayor, 6 + 1 + 1 = 8
 * meses; moderado, 3 + 1 + 1 = 5 meses (evaluación, respuesta y su prórroga).
 * El caso de Zulma y las tarjetas son inventados. La gestión interna del cambio según ICH Q10
 * y la guía de modificaciones se ven en la Unidad 5.
 */
import { dec334, dec1474, dec322, dec677, res1160, forster, zou, zuccari } from './fuentes.mjs';

export default {
  titulo: 'Cambios con impacto en la calidad y su trámite ante el INVIMA',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. En una fábrica todo cambia: se daña un equipo, un proveedor cierra, aparece una advertencia nueva. Lo que hoy nos interesa es la pregunta que viene enseguida. ¿Puedo usar el cambio desde mañana, o tengo que esperar un permiso? De esa respuesta depende que un lote bueno se pueda vender.' },
  objetivo: 'El objetivo de esta clase es que, frente a un cambio en un medicamento registrado, sepas qué clase de trámite le toca, si se puede aplicar antes o después de avisar, y qué pruebas deben respaldarlo.',
  gancho: {
    titulo: 'Cuatro tarjetas y un lunes',
    texto: 'Zulma lleva los registros sanitarios de un laboratorio de Bogotá. Llega el lunes y encuentra cuatro tarjetas pegadas en su pantalla. La primera dice: «Nos mudamos de oficina, la planta sigue donde está». La segunda: «Llegó el granulador nuevo. Producción lo quiere usar el miércoles». La tercera: «Alerta internacional: hay que agregar una advertencia en el inserto». Y la cuarta: «Cambiamos el color de las estibas de la bodega». Las cuatro traen la misma frase al final: «¿Podemos arrancar ya?». Zulma sabe que la respuesta no es la misma para todas. ¿Tú con cuál empezarías?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos profesionales de bata blanca revisan juntos una hoja de pie en un pasillo iluminado.',
      pie: 'Un cambio se conversa antes de hacerlo. Después solo queda explicarlo.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/granulos-de-una-misma-formula.webp', ancho: 796, alto: 292,
      alt: 'Dos micrografías electrónicas en gris. A la izquierda, gránulos pequeños y sueltos; a la derecha, gránulos mucho más grandes de la misma fórmula.',
      pie: 'Gránulos vistos al microscopio electrónico, con el mismo aumento. Los dos salen de **la misma fórmula y el mismo equipo**. Solo cambiaron las condiciones del proceso. A la izquierda son pequeños y sueltos. A la derecha hay uno enorme en el centro. Los rótulos del borde inferior son datos del microscopio. Es un estudio de desarrollo, no una falla de un producto en venta [4].',
      credito: { fuente: 'Forster SP, Dippold E, Haser A, et al. Pharmaceutics. 2023;15(9):2317, figura 4', url: 'https://doi.org/10.3390/pharmaceutics15092317', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles b y c.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/punzon-multiple-para-minitabletas.webp', ancho: 780, alto: 1101,
      alt: 'Dos punzones metálicos con cuatro puntas junto a su matriz de cuatro orificios, y siete minitabletas al lado de una moneda y una regla.',
      pie: 'Un punzón de cuatro puntas con su matriz, visto por los dos lados. Cada golpe forma cuatro minitabletas, como las que están junto a la moneda y la regla en centímetros. Pasar de una tableta grande a estas no es cambiar una pieza. Cambian el tamaño, la presentación y la forma de administrarla [7]. Es un ejemplo de herramienta; no corresponde a ningún trámite real.',
      credito: { fuente: 'Zuccari G, Alfei S, Marimpietri D, et al. Pharmaceuticals (Basel). 2022;15(1):108, figura 5', url: 'https://doi.org/10.3390/ph15010108', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: 'De las cuatro tarjetas de Zulma, ¿cuál podría dañar a un paciente si se decide mal?', respuesta: 'Dos: el granulador, si cambia el producto sin que nadie lo note, y la advertencia, si se demora. La clase trata precisamente de separar esas dos de las otras.' },
    { pregunta: 'Si un equipo nuevo es mejor que el anterior, ¿todavía hace falta justificar el cambio?', respuesta: 'Sí. «Mejor» es una opinión hasta que hay datos. El producto se aprobó con otro proceso, y hay que mostrar que sigue siendo el mismo.' },
  ],
  objetivos: [
    'Clasificar un cambio según hable de la empresa, de la calidad del producto o de su uso clínico.',
    'Decidir si un cambio se aplica antes de avisar, al recibir el acto o solo con aprobación previa.',
    'Reunir las pruebas que sostienen un cambio de calidad.',
    'Calcular los plazos y planear el inventario mientras llega la respuesta.',
  ],
  conceptos: [
    { icono: 'UserCheck', termino: 'Titular del registro', definicion: 'Quien debe tramitar los cambios y mantener actualizada la información del producto ante el INVIMA, aunque el que fabrique sea otro [1].' },
    { icono: 'FileText', termino: 'Notificación de novedad', definicion: 'Aviso al INVIMA de un cambio que se puede aplicar de inmediato. Hay hasta un año para presentarla [2].' },
    { icono: 'Zap', termino: 'Modificación automática', definicion: 'Cambio que se aplica cuando el INVIMA notifica el acto. Ese acto debe salir en el mes siguiente a la solicitud, y la revisión se hace después [2].' },
    { icono: 'Lock', termino: 'Aprobación previa', definicion: 'El cambio no se puede aplicar hasta que el INVIMA lo estudie y lo apruebe [1].' },
    { icono: 'BookOpen', termino: 'Guía por tipo de medicamento', definicion: 'Documento del INVIMA que dice, cambio por cambio, qué clase le toca, qué condiciones cumple y qué soportes se piden [3].' },
  ],
  mapa: {
    centro: 'Un cambio en un medicamento registrado',
    ramas: [
      { titulo: 'De qué habla', icono: 'Split', nodos: ['De la empresa', 'De la calidad', 'Del uso clínico'] },
      { titulo: 'Cuánto pesa', icono: 'Scale', nodos: ['Sin impacto', 'Riesgo menor', 'Moderado', 'Mayor'] },
      { titulo: 'Cuándo se aplica', icono: 'CalendarClock', nodos: ['De inmediato', 'Con el acto', 'Con aprobación previa'] },
      { titulo: 'Con qué se sostiene', icono: 'ClipboardCheck', nodos: ['Validación', 'Estabilidad', 'Documentos al día'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué un cambio interno le importa a la autoridad',
      parrafos: [
        'Un registro sanitario describe un producto concreto: esta fórmula, este proceso, este fabricante. Si la fábrica cambia y el registro no, ya no hablan de lo mismo. El medicamento puede ser bueno, pero nadie ha comprobado que sea **ese** medicamento.',
        'Por eso el Decreto 334 de 2022 le pone una tarea permanente al titular. Debe tramitar los cambios y mantener al día la información del producto ante el INVIMA, durante toda la vida del registro [1]. No es un favor que hace la empresa cuando tiene tiempo.',
        'Y hay una razón menos jurídica. Los cambios pequeños a veces no son pequeños. Con la misma fórmula, un granulador trabajando de otra manera produce gránulos de otro tamaño [4]. Gránulos distintos fluyen distinto y se comprimen distinto. La tableta que sale al final puede pesar igual y, aun así, disolverse a otra velocidad.',
        'Así que la tarjeta del granulador ya no se ve tan inocente. La pregunta no es si el equipo es moderno. Es si el producto sigue siendo el mismo.',
      ],
    },
    {
      titulo: 'Primera decisión: de qué habla el cambio',
      parrafos: [
        'El decreto separa los cambios en tres familias, y conviene empezar por ahí. Todo lo demás depende de esta primera clasificación.',
        'La primera familia es la **administrativo-legal**. Habla de la empresa, no del medicamento: un nombre, una dirección, un dato del acto. No toca la calidad, la seguridad ni la eficacia [1]. La mudanza de oficina de Zulma apunta hacia acá. Ojo con el detalle: se muda la oficina, no la planta.',
        'La segunda es la de **calidad**. Entran el proceso de fabricación, la composición, las pruebas de control, los equipos y las instalaciones [1]. Ahí está el granulador.',
        'La tercera es la de **seguridad y eficacia**. Cambia lo que se le dice a quien formula o a quien toma el medicamento: advertencias, contraindicaciones, dosis, usos [1]. La alerta internacional va en esta fila.',
        '¿Y las estibas de colores? No aparecen en el registro ni tocan el producto. No todo lo que cambia en una bodega es una modificación sanitaria. Reconocerlo también es saber del tema.',
      ],
    },
    {
      titulo: 'Segunda decisión: cuánto puede pesar',
      parrafos: [
        'Dentro de la familia de calidad hay cuatro peldaños, y suben con el riesgo.',
        'En el primero están los cambios **sin impacto**. Se aplican cuando el fabricante los documenta. No se le notifican al INVIMA, pero el expediente debe estar listo para cuando lo pida [1]. Que no se avise no quiere decir que no se escriba.',
        'En el segundo, los de **riesgo menor**: su posible efecto es mínimo. Aquí hubo un ajuste en 2023 que todavía confunde. Según el cambio, van por notificación de novedad, que permite aplicarlos de inmediato, o por modificación automática, que obliga a esperar el acto del INVIMA [2]. Son dos puertas distintas dentro del mismo peldaño.',
        'En el tercero y el cuarto están los de riesgo **moderado** y **mayor**. En los dos hay que esperar la aprobación. La diferencia está en el tiempo de estudio: de uno a tres meses para el moderado, y de tres a seis para el mayor [1].',
        '¿Quién decide en qué peldaño cae el granulador? No lo decide Zulma por intuición, ni yo en esta clase. Lo dicen las **guías del INVIMA**, que se hacen por tipo de medicamento y son obligatorias desde noviembre de 2023 [2,3]. Traen la descripción del cambio, las condiciones que debe cumplir y los documentos que se piden. Y tienen una trampa conocida: si falla una sola condición, el cambio sube de peldaño. Por eso se leen completas, y en la versión vigente que publica el propio INVIMA.',
      ],
    },
    {
      titulo: 'Con qué pruebas se defiende',
      parrafos: [
        'Supongamos que ya conoces el peldaño. Falta lo que más trabajo da: demostrar que el producto no cambió, o que cambió para bien.',
        'La Resolución 1160, que es el manual de buenas prácticas, pide tres cosas que aquí se juntan. Primero, un **sistema para aprobar los cambios** antes de aplicarlos, con una evaluación del efecto que tienen en el producto [5]. Segundo, que todo cambio significativo en equipos, instalaciones o procesos se **califique y se valide** [5]. Validar es demostrar con datos que el proceso entrega siempre lo que promete.',
        'Tercero, la **estabilidad**. Después de un cambio significativo en el proceso, el equipo o el material de empaque, hay que volver a determinarla, y el cambio se le informa a la autoridad [5]. Tiene sentido. El estudio anterior contó la vida de otra tableta.',
        'En una tableta con cubierta entérica se ve muy bien. La cubierta existe para resistir el estómago y abrirse después. En un estudio con dos marcas de eritromicina, recubiertas con procesos distintos, una empezó a abrirse antes de los 20 minutos. La otra tardó entre 23 y 33 [6]. A simple vista nadie lo habría notado. Por eso la prueba no es «se ve igual», sino un perfil de disolución comparado, lote contra lote.',
      ],
    },
    {
      titulo: 'El calendario también es parte de la calidad',
      parrafos: [
        'Hasta aquí parece un asunto de papeles. Se vuelve urgente cuando miras la bodega.',
        'Si el cambio necesita aprobación previa, mientras llega la respuesta solo se puede fabricar con el proceso aprobado. ¿Y si el equipo viejo ya no sirve? Entonces hace falta inventario. Hagamos la cuenta para un cambio de riesgo mayor. El INVIMA tiene hasta seis meses. Si necesita aclaraciones, hace **un solo requerimiento**, y el reloj se detiene. El titular tiene un mes para contestar, y puede pedir otro mes de prórroga [1]. Sumando los máximos son ocho meses. Quien compró inventario para tres va a desabastecer.',
        'Hay otra regla que conviene pegar en la pared: si no se contesta el requerimiento a tiempo, se entiende que la empresa **desistió** [1]. No hay negativa ni discusión. Se empieza de nuevo.',
        'Cuando hay varios cambios al tiempo, el decreto permite juntar los moderados y los mayores en una sola solicitud. El plazo será el del más riesgoso [2]. A veces conviene y a veces no. Si unes un cambio sencillo con uno difícil, el sencillo también espera.',
        'La seguridad tiene su propio carril. Si hay que advertir algo urgente, el cambio en la etiqueta se puede aplicar de inmediato, después de un **acuerdo previo** con el INVIMA. En el mes siguiente se presenta la solicitud formal [1]. Es la única tarjeta de Zulma que no puede esperar al miércoles.',
      ],
    },
    {
      titulo: 'Las respuestas de Zulma',
      parrafos: [
        'Al mediodía, Zulma ya contestó las cuatro tarjetas. No escribió «sí» o «no». Escribió qué, cuándo y con qué.',
        'Empezó por la de seguridad: pidió la reunión con el INVIMA ese mismo día. A la mudanza le abrió un trámite administrativo, después de confirmar en la guía si bastaba una notificación. A las estibas les contestó con una línea: no requiere trámite sanitario, solo el control interno de la bodega.',
        'La del granulador fue la respuesta más larga. El miércoles sí, pero **no para vender**. Se pueden fabricar lotes de validación, comparar la disolución y empezar la estabilidad. Mientras tanto, producción sigue con el equipo aprobado. Y Zulma busca en la guía el peldaño del cambio con esos datos en la mano.',
        'Producción protestó un poco. Alguien dijo que en otra empresa «nunca avisan esas cosas». Puede ser. Pero el Decreto 677 pone la responsabilidad en el titular y el fabricante en todo momento, no solo cuando alguien pregunta [8]. Y un lote hecho con un proceso no autorizado es difícil de defender, por bueno que haya salido.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las cuatro tarjetas, por familia',
      alt: 'La mudanza de oficina es administrativa, el granulador es de calidad, la advertencia es de seguridad y las estibas no son una modificación sanitaria.',
      columnas: ['Tarjeta', 'De qué habla', 'Familia', 'Lo que Zulma pregunta enseguida'],
      filas: [
        ['Nueva dirección de la oficina', 'De la empresa', 'Administrativo-legal', '¿Aparece esa dirección en el acto del registro?'],
        ['Granulador nuevo', 'Del proceso y el equipo', 'Calidad', '¿Mismo principio de funcionamiento y mismos parámetros?'],
        ['Advertencia nueva', 'Del uso clínico', 'Seguridad y eficacia', '¿Es urgente? ¿Quién emitió la alerta?'],
        ['Estibas de otro color', 'De la bodega', 'Ninguna', '¿Seguro que no toca el producto ni su identificación?'],
      ],
      nota: 'Las tarjetas son un ejemplo nuestro. Las familias son las del artículo 5 del Decreto 334 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Cambios de calidad: qué se hace en cada peldaño',
      alt: 'Los cambios sin impacto no se notifican, los menores se notifican o se modifican de forma automática y los moderados y mayores esperan aprobación previa.',
      columnas: ['Clase', '¿Cuándo se aplica?', '¿Qué se presenta?', 'Tiempo del INVIMA'],
      filas: [
        ['Sin impacto', 'Al quedar documentado', 'Nada, pero el soporte queda disponible [1]', 'No aplica'],
        ['Menor, por notificación', 'De inmediato', 'La novedad, a más tardar un año después [2]', 'Revisa después'],
        ['Menor, automática', 'Al recibir el acto', 'Solicitud con soportes [2]', 'Un mes para emitir el acto; revisa después'],
        ['Moderado', '**Solo con aprobación**', 'Solicitud con soportes [1]', 'De 1 a 3 meses'],
        ['Mayor', '**Solo con aprobación**', 'Solicitud con soportes [1]', 'De 3 a 6 meses'],
      ],
      nota: 'La clase de cada cambio la fija la guía del INVIMA para ese tipo de medicamento. Los tiempos se detienen mientras el titular responde un requerimiento.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Fabricar para estudiar no es fabricar para vender',
      texto: 'Los lotes que se hacen para sostener un cambio se identifican y se retienen. Si el cambio pide aprobación previa, no salen al mercado antes del acto del INVIMA.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Un cambio de riesgo mayor, en el peor calendario',
      alt: 'Un cambio de riesgo mayor puede tardar hasta ocho meses si hay un requerimiento y se pide prórroga.',
      hitos: [
        { cuando: 'Día 0', titulo: 'Se radica', texto: 'Solicitud completa, con validación y estabilidad. Se sigue fabricando con el proceso aprobado.', tono: 'normal' },
        { cuando: 'Dentro de los 6 meses', titulo: 'Posible requerimiento', texto: 'Uno solo. El plazo del INVIMA se detiene [1].', tono: 'alerta' },
        { cuando: '1 mes, y otro de prórroga', titulo: 'El titular responde', texto: 'Si no contesta, se entiende que desistió [1].', tono: 'alto' },
        { cuando: 'Al día hábil siguiente', titulo: 'Se reactiva el plazo', texto: 'El INVIMA termina de estudiar y decide [1].', tono: 'normal' },
        { cuando: 'Hasta 8 meses', titulo: 'Acto que aprueba', texto: 'Desde su notificación se puede aplicar el cambio.', tono: 'bien' },
      ],
      nota: 'La suma de ocho meses es nuestra: seis de estudio, uno de respuesta y uno de prórroga. Los tiempos reales pueden variar.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: '¿Lo aplico ya, aviso o espero?',
      alt: 'Primero se mira si el cambio toca el registro o el producto; luego si es una urgencia de seguridad y por último qué trámite indica la guía del INVIMA.',
      preguntas: [
        { pregunta: '¿El cambio toca algo del registro o puede tocar el producto?', respuestas: [
          { cuando: 'No', hacer: 'Se maneja con el control interno de la empresa. Queda escrito por qué.', tono: 'bien' },
          { cuando: 'Sí, o no estoy seguro', hacer: 'Abre el registro y la guía del INVIMA para ese tipo de medicamento.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Es una advertencia urgente de seguridad?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama hoy al INVIMA. Con acuerdo previo se aplica de inmediato, y la solicitud va en el mes siguiente.', tono: 'alto' },
          { cuando: 'No', hacer: 'Compara el cambio con cada condición de la guía.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Qué trámite indica la guía?', respuestas: [
          { cuando: 'Notificación de novedad', hacer: 'Se aplica y se notifica. No dejes el aviso para el último mes del año.', tono: 'bien' },
          { cuando: 'Modificación automática', hacer: 'Se radica y se espera el acto. Después puede haber revisión.', tono: 'alerta' },
          { cuando: 'Aprobación previa', hacer: 'No se aplica. Se planea inventario y se radica completo.', tono: 'alto' },
        ] },
      ],
      fuente: 'elaboración nuestra con los artículos 5 a 8 del Decreto 334 [1] y el Decreto 1474 [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El laboratorio traslada la planta de Bogotá a Villavicencio. Un compañero dice que es administrativo, «porque solo cambia la dirección». ¿Qué opinas?',
      opciones: [
        { texto: 'Es de calidad: cambian las instalaciones donde se fabrica.', correcta: true, retro: 'Equipos e instalaciones están en la familia de calidad [1]. La dirección es lo único administrativo de una mudanza así.' },
        { texto: 'Es administrativo, porque la fórmula y el proceso siguen iguales.', correcta: false, retro: 'El proceso ocurre en un sitio, con su aire, su agua y su gente. Que el papel no cambie no demuestra que el resultado tampoco.' },
        { texto: 'Es de seguridad, porque podría afectar a quien lo toma.', correcta: false, retro: 'Todo cambio de calidad puede terminar afectando al paciente. Esa familia se reserva para la información de uso clínico.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'La guía dice que tu cambio es de riesgo menor y va por modificación automática. Producción quiere empezar mañana. ¿Qué respondes?',
      opciones: [
        { texto: 'Que sí, porque los cambios menores se aplican y se avisan en el año.', correcta: false, retro: 'Eso vale para la otra puerta, la notificación de novedad. Riesgo menor no significa siempre lo mismo.' },
        { texto: 'Que sí, porque «automática» quiere decir que no hay que esperar nada.', correcta: false, retro: 'La palabra confunde. Automático es que el acto sale sin estudio previo, pero el acto hay que recibirlo.' },
        { texto: 'Que se espera la notificación del acto, que debe salir en un mes.', correcta: true, retro: 'La modificación automática se aplica cuando el INVIMA notifica el acto [2]. La revisión a fondo puede llegar después.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Compras propone un blíster de otro material, más barato. Trae el certificado del proveedor. ¿Qué falta para sostener el cambio?',
      opciones: [
        { texto: 'Una carta del proveedor que garantice que es equivalente al anterior.', correcta: false, retro: 'El proveedor conoce su material, no tu producto dentro de él. Esa carta ayuda, pero no prueba.' },
        { texto: 'Datos de estabilidad del producto en ese material y su validación.', correcta: true, retro: 'El manual pide determinar la estabilidad después de un cambio significativo en el empaque [5]. El blíster protege de la humedad y la luz.' },
        { texto: 'Nada más, porque el empaque no entra en contacto con la fórmula.', correcta: false, retro: 'El blíster sí toca la tableta y es su barrera contra el ambiente. Es una de las piezas que más influye en su vida útil.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con trámites reales', texto: 'Preguntas sobre registros, modificaciones y plazos. Cada respuesta explica el porqué.', boton: 'Hacer el examen de asuntos regulatorios', ruta: '/examenes/examen-de-asuntos-regulatorios' },
    { titulo: 'Lleva los cambios a la planta', texto: 'Casos de validación, estabilidad y control de cambios para responder con lo que acabas de leer.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El excipiente que dejan de fabricar',
    enunciado: 'Un laboratorio de Barranquilla vende tabletas de losartán. El proveedor avisa que en cuatro meses deja de producir la celulosa que usan. Hay otro proveedor con un grado de partícula diferente. Queda celulosa para tres meses y tabletas terminadas para dos. ¿Alcanza el tiempo?',
    pasos: [
      { titulo: 'Nombra el cambio con precisión', accion: 'No es «cambio de proveedor». Es cambio de proveedor **y** de tamaño de partícula del excipiente.', porque: 'La segunda mitad es la que puede afectar cómo fluye el polvo y cómo se disuelve la tableta.' },
      { titulo: 'Ubica la familia', accion: 'Calidad: toca la composición y el proceso [1].', porque: 'Aunque el nombre del excipiente en la caja sea el mismo, sus propiedades no lo son.' },
      { titulo: 'Busca la clase en la guía', accion: 'La consultas con las condiciones en la mano. Mientras confirmas, planeas para el escenario más exigente.', porque: 'Si planeas para el mejor caso y te equivocas, desabasteces. Al revés, solo te sobra inventario.' },
      { titulo: 'Haz la cuenta', accion: 'Tres meses de celulosa más dos de producto dan cinco. Si fuera de riesgo mayor, el máximo es ocho.', porque: 'Faltan tres meses. Ese número, y no la opinión de nadie, es el que mueve a la gerencia.' },
      { titulo: 'Cierra la brecha', accion: 'Compras negocia un último lote grande de la celulosa actual. Desarrollo empieza lotes con la nueva: disolución comparada y estabilidad.', porque: 'Los dos trabajos corren al tiempo. Esperar uno para empezar el otro regala las semanas que no hay.' },
      { titulo: 'Avisa si habrá faltantes', accion: 'Si aun así se interrumpe la venta, se informa al INVIMA en máximo treinta días calendario [2].', porque: 'La persona hipertensa que toma esa tableta también está en este calendario.' },
    ],
    conclusion: 'El proveedor aceptó un pedido final para seis meses. El cambio se radicó con datos y sin afán. La decisión clave fue la primera: llamar al cambio por su nombre completo.',
  },
  practica: {
    titulo: 'El correo del fabricante contratado', objetivo: [2, 3, 4],
    enunciado: 'Trabajas para el titular de un jarabe pediátrico. Lo fabrica otra empresa, en Bogotá. Recibes un correo suyo: «Desde hace dos meses usamos un tanque de mezcla más grande. Todo ha salido bien. Les contamos para sus archivos». En ese tiempo se vendieron cinco lotes. En la bodega hay dos más.',
    preguntas: ['¿Quién responde ante el INVIMA por este cambio, y por qué?', '¿Qué haces hoy con los dos lotes de la bodega?', '¿Qué le pides al fabricante y qué cambias en la relación con él?'],
    pistas: ['Vuelve al primer concepto clave: quién es el responsable de mantener actualizado el registro.', 'Todavía no sabes en qué peldaño está el cambio. Mientras no lo sepas, ¿conviene que salgan?', 'Un tanque más grande cambia el tiempo y la fuerza de la mezcla. ¿Con qué datos se demuestra que el jarabe quedó uniforme?'],
    solucion: [
      '**Responde el titular.** El decreto le pone a él la tarea de tramitar los cambios y mantener la información al día [1]. El fabricante también responde por lo que hizo, pero el INVIMA va a tocar tu puerta.',
      '**Los dos lotes quedan retenidos** hasta saber qué trámite correspondía. Si la guía pide aprobación previa, no debían venderse. Sobre los cinco que ya salieron se hace una evaluación de riesgo, con los datos de cada lote y la dirección técnica presente.',
      '**Al fabricante le pides** la evaluación del cambio, la validación de la mezcla con el tanque nuevo, la uniformidad de cada lote y el plan de estabilidad [5]. Con eso se decide el trámite.',
      '**Lo que cambias** es el contrato: ningún cambio se aplica sin tu aprobación escrita. El correo de hoy llegó dos meses tarde y con cinco lotes en la calle.',
    ],
  },
  caso: {
    titulo: 'La advertencia que nadie quiere demorar', objetivo: [1, 2],
    contexto: 'Una agencia de otro país publica una alerta: un antialérgico que vende tu empresa puede causar una arritmia grave cuando se toma con cierto antibiótico. El inserto que circula en Colombia no lo menciona. El director médico propone imprimir hoy mismo una nota y meterla en las cajas. Mercadeo prefiere esperar a que el INVIMA se pronuncie.',
    pregunta: '¿Cuál es el camino?',
    opciones: [
      { texto: 'Imprimir la nota hoy y contarle al INVIMA en el informe del año.', correcta: false, retro: 'La intención es buena, pero la información de uso clínico no se cambia por cuenta propia. Falta el acuerdo previo.' },
      { texto: 'Esperar el pronunciamiento, porque una alerta extranjera no obliga aquí.', correcta: false, retro: 'El titular debe mantener actualizada la información de seguridad. Conocer el riesgo y callarlo es la peor de las opciones.' },
      { texto: 'Tramitarlo como un cambio normal de etiquetado, que tarda hasta cinco meses.', correcta: false, retro: 'Ese carril existe para actualizaciones sin urgencia. Aquí hay un riesgo grave que se puede evitar mañana.' },
      { texto: 'Contactar hoy al INVIMA, acordar el cambio urgente y radicar en el mes siguiente.', correcta: true, retro: 'Es el carril de los cambios urgentes por seguridad: acuerdo previo, aplicación inmediata y solicitud formal en el mes siguiente [1].' },
    ],
  },
  errores: [
    { error: 'Buscar el trámite antes de describir bien el cambio.', correccion: 'Escribe primero qué era, qué será y qué parte del registro toca. La guía se lee con esa frase al lado.' },
    { error: 'Creer que todo cambio menor se aplica y después se avisa.', correccion: 'Algunos van por modificación automática, y hay que recibir el acto antes de aplicarlos [2].' },
    { error: 'Decir «no se notifica» y no dejar nada escrito.', correccion: 'Los cambios sin impacto también se documentan. El INVIMA puede pedir el soporte cuando quiera [1].' },
    { error: 'Planear el inventario con el plazo más corto.', correccion: 'Suma los máximos, con requerimiento y prórroga. El desabastecimiento empieza en esa resta.' },
    { error: 'Usar una guía en borrador o la de otro tipo de medicamento.', correccion: 'Hay guías por tipo de producto. Descarga la vigente del sitio del INVIMA y anota la versión que usaste.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿En qué tres familias separa los cambios el Decreto 334?', respuesta: 'Los que hablan de la empresa, que son administrativo-legales; los de calidad; y los de seguridad y eficacia.' },
    { objetivo: 2, pregunta: '¿Qué tienen en común los cambios moderados y los mayores?', respuesta: 'Ninguno se aplica sin aprobación previa. Se diferencian en el tiempo de estudio.' },
    { objetivo: 2, pregunta: '¿Qué cambia entre una notificación de novedad y una modificación automática?', respuesta: 'Con la notificación aplicas y avisas después. Con la automática esperas a que el INVIMA notifique el acto.' },
    { objetivo: 3, pregunta: 'Cambias un equipo clave del proceso. ¿Qué dos pruebas no pueden faltar?', respuesta: 'La validación con el equipo nuevo y la estabilidad del producto que sale de él.' },
    { objetivo: 4, pregunta: '¿Qué pasa si el titular no contesta a tiempo un requerimiento?', respuesta: 'Se entiende que desistió, y hay que empezar el trámite otra vez.' },
    { objetivo: 4, pregunta: 'Juntas en una solicitud un cambio moderado y uno mayor. ¿Qué plazo aplica?', respuesta: 'El del mayor. El más sencillo también espera.' },
  ],
  resumen: [
    'El registro describe **un producto concreto**. Si la fábrica cambia, el titular lo actualiza.',
    'Primero la **familia**: empresa, calidad o uso clínico. Después el **peldaño** de riesgo.',
    'La clase de cada cambio la dice la **guía del INVIMA** para ese tipo de medicamento, no la intuición.',
    'Moderado y mayor: **no se aplica** hasta tener el acto que lo aprueba.',
    'Un cambio se defiende con **validación y estabilidad**, y se planea con el plazo más largo.',
  ],
  referencias: [
    dec334('Artículos 5, 7 y 8'),
    dec1474('Artículos 1 a 4 y 6, que modifican los numerales 8.1 y 8.2.2 y el artículo 18 del Decreto 334'),
    dec322('Artículo 1, que modifica el artículo 6 del Decreto 334'),
    forster,
    res1160('Anexo 1, numerales 1.2 literal k, 4.4, 9.14 y 17.26'),
    zou,
    zuccari,
    dec677('Artículo 102'),
  ],
  keywords: ['modificaciones al registro sanitario', 'Decreto 334 de 2022', 'Decreto 1474 de 2023', 'cambios de calidad INVIMA', 'aprobación previa INVIMA', 'notificación de novedad'],
};
