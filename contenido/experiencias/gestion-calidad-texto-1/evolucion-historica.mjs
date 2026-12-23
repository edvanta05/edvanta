/**
 * Fuentes abiertas el 22-dic-2026.
 *
 * Texto completo o la parte citada: OMS TRS 986, Anexo 2 (introducción histórica), Alba 2021,
 * Rohrbasser 2018, Wagstaff 2017 y Resolución 1160 de 2016 (Anexo 1, control en proceso y 1.2).
 * Vargesson 2015: resumen y texto de la figura 1. Vijayakumar 2024: resumen y figura 8.
 * Solo el resumen: Paine 2017, Wax 1995 y Widtfeldt 1992.
 * Solo fragmentos en el buscador: Best 2006 sobre Shewhart (el texto completo no abrió). De ahí
 * se toma únicamente la fecha del memorando, la fábrica y la gráfica de control.
 * ISO 9001:1987: ficha pública de iso.org en el buscador.
 *
 * Los cálculos usan supuestos nuestros, dichos en la clase: 10.000 frascos, 1 % defectuoso,
 * una inspección que detecta el 80 % y dos inspecciones independientes. Rehechos aparte:
 *   hoy: 100 defectuosos, 80 retirados, 20 escapan · dos inspecciones: 96 retirados, 4 escapan
 *   boquilla reparada: 20 defectuosos, 16 retirados, 4 escapan.
 *   Práctica: 50.000 × 0,5 % = 250; al 90 %: 225 y 25; segunda: 2,5; causa del 60 %: 100, 90 y 10; ambas: 1.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Evolución histórica de la calidad: de la inspección a la gestión total',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Hoy toca historia, pero no de fechas para memorizar. Vas a seguir un solo frasco de jarabe con el nivel bajo y a ver cómo lo habría tratado cada época: la que revisaba al final, la que aprendió a mirar la máquina, la que armó sistemas y la que puso a toda la empresa a cuidar el resultado. Al final vas a notar que las cuatro siguen vivas en cualquier planta.' },
  objetivo: 'El objetivo de esta clase es que entiendas qué problema resolvió cada etapa de la calidad y cuál dejó sin resolver, para que sepas cuándo te conviene revisar más y cuándo te conviene cambiar el proceso.',
  gancho: {
    titulo: 'La caneca de Esneda',
    texto: 'Esneda lleva diecinueve años frente a una pantalla iluminada, en una planta de jarabes de Bucaramanga. Por delante le pasan diez mil frascos en cada lote. Los que traen el nivel bajo van a una caneca roja. Esta semana una droguería devolvió dos frascos a medio llenar. Fanor, el jefe de producción, ya tiene la solución: contratar a otra persona para que revise después de Esneda. Ella no se ofende. Solo pregunta si alguien, en todos estos años, ha mirado lo que hay dentro de la caneca.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-calidad.webp', ancho: 820, alto: 815,
      alt: 'Persona con bata blanca, gafas y guantes morados levanta un frasco pequeño a la altura de los ojos para mirarlo contra la luz.',
      pie: 'Mirar uno por uno fue la primera forma de cuidar la calidad. Todavía se usa, y conviene saber hasta dónde llega.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/banda-con-camara-para-revisar-blisteres.webp', ancho: 706, alto: 292,
      alt: 'Dos fotos de una banda transportadora blanca con blísteres de colores. En la segunda, unas flechas rojas señalan la lámpara y la cámara que los iluminan y los graban.',
      pie: 'Un montaje de laboratorio para revisar blísteres con una cámara. Las flechas señalan la luz, la cámara, las tabletas y la banda. El equipo buscaba reemplazar la revisión humana, que describe como lenta y poco eficiente. Cambia el ojo que mira, pero sigue siendo inspección: el defecto ya existe cuando pasa por la cámara [1].',
      credito: { fuente: 'Vijayakumar A, Vairavasundaram S, Koilraj JAS, et al. Sci Rep. 2024;14:18811, figura 8', url: 'https://doi.org/10.1038/s41598-024-69701-z', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/empaque-ingles-de-talidomida.webp', ancho: 513, alto: 200,
      alt: 'Dos caras de un sobre antiguo de cartón. En una se lee Distaval, 25 miligramos. En la otra, una lista de ventajas y el nombre del fabricante.',
      pie: 'Una muestra médica inglesa de talidomida, por delante y por detrás. En la lista de atrás se lee, en inglés, que está libre de efectos indeseables y que es especialmente adecuada para niños y ancianos. El sobre estaba bien impreso y bien sellado. Lo que faltaba no se veía en el empaque: las pruebas de que era segura [8].',
      credito: { fuente: 'Vargesson N. Birth Defects Res C Embryo Today. 2015;105(2):140–56, figura 1', url: 'https://doi.org/10.1002/bdrc.21096', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B, sin la fórmula química.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si pones a dos personas a revisar el mismo frasco, una después de la otra, ¿se fabrican menos frascos malos?',
      respuesta: 'No. Se escapan menos, que es distinto. Los que se fabrican mal son los mismos, y alguien tiene que botarlos. Esa diferencia mueve toda la historia que vas a leer.',
    },
    {
      pregunta: '¿Qué crees que apareció primero: la norma que exige pruebas de seguridad o el medicamento que hizo daño por no tenerlas?',
      respuesta: 'Casi siempre primero vino el daño. En los medicamentos, muchas reglas que hoy parecen obvias se escribieron después de una tragedia.',
    },
  ],
  objetivos: [
    'Describir qué resolvió cada etapa de la calidad y qué dejó pendiente.',
    'Calcular cuántos defectos escapan con una inspección y comparar esa opción con corregir el proceso.',
    'Relacionar las grandes reglas sobre medicamentos con el hecho que las provocó.',
    'Decidir qué parte de cada etapa necesita un problema concreto de tu planta o tu servicio.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Inspección', definicion: 'Revisar el producto ya hecho y separar lo que no sirve. Hoy muchas plantas la hacen con cámaras, pero la lógica es la misma: el defecto se encuentra, no se evita [1].' },
    { icono: 'LineChart', termino: 'Control estadístico', definicion: 'Vigilar el proceso con datos en vez de esperar al producto terminado. Su herramienta de origen es la gráfica de control, que Walter Shewhart propuso en 1924 [2].' },
    { icono: 'ShieldCheck', termino: 'Aseguramiento de la calidad', definicion: 'Dejar previsto y escrito todo lo necesario para que el producto salga bien, y poder demostrarlo ante otros. La primera norma ISO 9001, de 1987, era un modelo de este tipo [3].' },
    { icono: 'Users', termino: 'Gestión total de la calidad', definicion: 'Forma de dirigir que junta el foco en el cliente, el compromiso de la gerencia, el entrenamiento, el control de los procesos y la medición [4].' },
  ],
  mapa: {
    centro: 'Cuatro respuestas al mismo frasco',
    ramas: [
      { titulo: 'Inspección', icono: 'Eye', nodos: ['Separa lo malo', 'No evita que ocurra'] },
      { titulo: 'Control estadístico', icono: 'LineChart', nodos: ['Mira el proceso', 'Distingue ruido de señal'] },
      { titulo: 'Aseguramiento', icono: 'FileCheck', nodos: ['Prevé y documenta', 'Da confianza a otros'] },
      { titulo: 'Gestión total', icono: 'Users', nodos: ['Todas las áreas', 'Parte de quien usa el producto'] },
      { titulo: 'Medicamentos', icono: 'Pill', nodos: ['1938: probar que es seguro', '1962: probar que sirve', 'Desde 1967: BPM de la OMS'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuando la calidad era un par de ojos',
      parrafos: [
        'Durante mucho tiempo, cuidar la calidad fue lo que hace Esneda: mirar el producto terminado y separar el malo. A principios del siglo veinte, en las grandes fábricas, producción se ocupaba de la cantidad y de los plazos, y la calidad quedaba en manos del departamento de inspección [2].',
        'El método tiene algo a favor. Es directo, cualquiera lo entiende y evita que un frasco a medio llenar llegue a un niño. Pero hagamos la cuenta con números redondos. Supón que uno de cada cien frascos sale con el nivel bajo. En un lote de diez mil son cien. Supón también que Esneda detecta ochenta de cada cien, porque son miles y el ojo se cansa. Retira ochenta. Veinte se van a la calle.',
        'Fanor quiere otra persona. Si revisa con la misma puntería y por su cuenta, atrapará dieciséis de esos veinte y escaparán cuatro. Mejora mucho para quien compra. Para la planta, en cambio, casi nada cambió: sigue fabricando cien frascos malos por lote, y ahora paga dos sueldos para encontrarlos.',
        'Ese es el límite de la inspección, con ojos o con cámara. Llega tarde por definición. Cuando el defecto se ve, el jarabe, el frasco y la hora de máquina ya se gastaron.',
      ],
    },
    {
      titulo: '1924: alguien mira la máquina',
      parrafos: [
        'El 16 de mayo de 1924, Walter Shewhart les envió un memorando a sus supervisores. Trabajaba con una fábrica de equipos telefónicos en Cicero, cerca de Chicago. Les proponía una gráfica para vigilar el proceso mientras ocurría, en lugar de esperar a contar piezas malas [2]. A esa gráfica la conocemos como gráfica de control.',
        'La idea se entiende bien con una balanza de baño. Si te pesas todos los días, el número sube y baja un poco. Eso es ruido normal y no te asusta. Si un día aparecen tres kilos de más, algo pasó. La gráfica de control hace lo mismo con una máquina: dibuja cuánto varía cuando trabaja tranquila, y avisa cuando aparece algo que no pertenece a esa variación.',
        'Llevemos eso a Bucaramanga. Esneda vacía la caneca sobre una mesa. Hay ochenta frascos, y cada uno trae marcada la boquilla que lo llenó. Los cuenta: sesenta y cuatro vienen de la boquilla cuatro. La llenadora tiene ocho. Si fuera mala suerte, estarían repartidos. Ahí no hay ruido, hay una señal, y llevaba años en la basura.',
        'Con esto cambia la pregunta. La inspección pregunta si este frasco sirve. El control estadístico pregunta si la máquina se está portando como siempre. La segunda permite actuar antes del próximo frasco.',
      ],
    },
    {
      titulo: 'De la gráfica al sistema',
      parrafos: [
        'La gráfica señala la boquilla cuatro. No explica por qué se dañó, ni evita que en seis meses se dañe la siete. Para eso hace falta más que estadística. Hace falta un plan de mantenimiento, un repuesto de buen proveedor, alguien entrenado y un registro que otro turno pueda leer.',
        'La disciplina que une esas piezas maduró sobre todo en el Japón de los años cincuenta, con empresas que trabajaron con las ideas de Deming y de Juran [5]. A ellos les dedicamos la próxima clase. De ese movimiento salieron también los círculos de calidad: grupos pequeños de trabajadores que se reúnen a resolver los problemas de su propio puesto. Nacieron en las fábricas, pasaron a los servicios y de ahí a la salud [6].',
        'En 1987 la Organización Internacional de Normalización, ISO, publicó la primera norma ISO 9001. Era un modelo para asegurar la calidad desde el diseño hasta el servicio posterior [3]. Una empresa podía mostrarle a otra que trabajaba con orden, sin pedirle que revisara cada pieza. En el año 2000 la familia de normas se reorganizó alrededor de los procesos [5].',
        'Aquí conviene un aviso. Un certificado en la pared no arregla boquillas. Una revisión de esta historia señala que no hay pruebas de que certificarse, por sí solo, mejore la calidad de lo que se entrega [5]. El sistema sirve cuando describe lo que se hace, y estorba cuando describe lo que se quisiera hacer.',
      ],
    },
    {
      titulo: 'La otra historia, la de los medicamentos',
      parrafos: [
        'Mientras las fábricas aprendían a hacer teléfonos iguales, los medicamentos aprendieron de otra manera. En 1937, en Estados Unidos, un jarabe de sulfanilamida se preparó con dietilenglicol, un disolvente tóxico. Murieron ciento cinco personas. En ese momento nadie estaba obligado a probar que el producto era seguro. Al año siguiente, una ley empezó a exigirlo [7].',
        'La talidomida se vendió a finales de los años cincuenta como un sedante sin riesgos, y muchas mujeres la tomaron al comienzo del embarazo. El Reino Unido la retiró en noviembre de 1961, y al año siguiente lo había hecho casi todo el mundo. Para entonces había afectado a más de diez mil niños [8]. En 1962 Estados Unidos endureció su ley: además de seguro, el medicamento tenía que demostrar que servía [9].',
        'Ninguno de los dos desastres lo habría detenido Esneda. Los frascos podían estar llenos hasta la marca y las tabletas perfectas. El problema estaba en el disolvente que alguien escogió y en un daño al embarazo que no se conoció a tiempo. Por eso la calidad de un medicamento no cabe en la inspección final.',
        'La respuesta mundial fueron las Buenas Prácticas de Manufactura. La Organización Mundial de la Salud preparó su primer borrador en 1967, y en 1969 los países respaldaron su uso para certificar los productos que se comercian entre ellos. Se revisaron varias veces. La versión de 2014 dio el paso que cierra esta historia: incluyó el sistema de calidad farmacéutico completo [10]. En Colombia, el manual de BPM de la Resolución 1160 de 2016 exige controles durante el proceso y también evaluaciones regulares para mejorar [11].',
      ],
    },
    {
      titulo: 'Toda la empresa, todos los días',
      parrafos: [
        'La última etapa tiene un nombre ambicioso, gestión total de la calidad. En los años noventa, una revisión sobre la industria estadounidense la resumía en cinco ideas: poner al cliente en el centro, comprometer a la gerencia, entrenar a la gente, controlar los procesos y medir [4]. Total no quiere decir perfecta. Quiere decir que nadie queda por fuera.',
        'En la planta de Bucaramanga eso se nota en detalles. La droguería que devolvió los dos frascos recibe una respuesta. Compras se entera de que el empaque de la boquilla venía de un proveedor sin evaluar. Mantenimiento programa el cambio antes de que falle. Y la caneca de Esneda se convierte en el dato más leído de la reunión del lunes.',
        'Las etapas no se reemplazan, se acumulan. Esneda sigue frente a su pantalla, y está bien. Un proceso ajustado todavía puede fallar un martes cualquiera. Lo que cambió es para qué sirve su trabajo. Antes separaba frascos. Ahora también avisa.',
        'Fanor cambió el empaque de la boquilla cuatro. Los defectos bajaron de cien a veinte por lote. Con Esneda sola se escapan cuatro, los mismos que con dos personas. La diferencia es que ya no se botan ochenta frascos de más. La nueva plaza se abrió, pero en mantenimiento.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Frascos defectuosos que se fabrican en cada lote de 10.000',
      alt: 'Con una o con dos inspecciones se fabrican 100 frascos defectuosos; al reparar la boquilla se fabrican 20. Escapan 20, 4 y 4.',
      eje: 'Frascos con nivel bajo por lote. A la derecha, cuántos llegan a la calle.',
      barras: [
        { etiqueta: 'Hoy: una inspección', valor: 100, rotulo: '100 (escapan 20)', tono: 'alto' },
        { etiqueta: 'Dos inspecciones', valor: 100, rotulo: '100 (escapan 4)', tono: 'alerta' },
        { etiqueta: 'Boquilla reparada y una inspección', valor: 20, rotulo: '20 (escapan 4)', tono: 'bien' },
      ],
      nota: 'Dos opciones dejan escapar lo mismo. Solo una deja de fabricar frascos malos.',
      fuente: 'cálculo nuestro con supuestos del caso: 1 % de defectos, inspección que detecta el 80 %, segunda inspección independiente y una boquilla que causa el 80 % de los defectos.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Dos historias que terminan juntas',
      alt: 'De 1924 a 2014, la industria pasó de la gráfica de control a los sistemas de calidad, y los medicamentos pasaron de no exigir pruebas a tener BPM con un sistema completo.',
      hitos: [
        { cuando: '1924', titulo: 'Gráfica de control', texto: 'Shewhart propone vigilar el proceso [2].', tono: 'normal' },
        { cuando: '1937-1938', titulo: 'Elixir de sulfanilamida', texto: '105 muertes. La ley de Estados Unidos empieza a exigir pruebas de seguridad [7].', tono: 'alto' },
        { cuando: 'Años 50', titulo: 'Japón', texto: 'La gestión de la calidad madura en la industria [5].', tono: 'normal' },
        { cuando: '1961-1962', titulo: 'Talidomida', texto: 'Se retira de casi todo el mundo. Estados Unidos exige demostrar también la eficacia [8,9].', tono: 'alto' },
        { cuando: '1967-1969', titulo: 'BPM de la OMS', texto: 'Primer borrador y respaldo de los países [10].', tono: 'bien' },
        { cuando: '1987', titulo: 'ISO 9001', texto: 'Primera norma, un modelo de aseguramiento [3].', tono: 'normal' },
        { cuando: '2014', titulo: 'BPM con sistema de calidad', texto: 'La OMS incorpora el sistema de calidad farmacéutico [10].', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué hace cada etapa con el mismo frasco',
      alt: 'La inspección separa el frasco, el control estadístico encuentra la boquilla, el aseguramiento evita que se repita y la gestión total involucra a toda la empresa.',
      columnas: ['Etapa', 'Qué hace con el frasco', 'Qué no resuelve', 'Dónde la ves hoy'],
      filas: [
        ['Inspección', 'Lo separa', 'Por qué salió así', 'Revisión visual, cámaras, recepción de pedidos'],
        ['Control estadístico', 'Encuentra la boquilla', 'Por qué se dañó', 'Controles en proceso y gráficas de control'],
        ['Aseguramiento', 'Programa el cambio del repuesto y lo documenta', 'Que la gente crea en el papel', 'BPM, calificación, evaluación de proveedores'],
        ['Gestión total', 'Escucha a la droguería y a Esneda', 'Nada por sí sola: necesita a las otras tres', 'Metas compartidas, sugerencias, análisis de quejas'],
      ],
      nota: 'La división en cuatro etapas es una forma de contar la historia. En la práctica se mezclaron y conviven.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'Antes de sumar una revisión, mira lo que ya se rechazó',
      texto: 'Cuenta los rechazos por máquina, turno, proveedor o presentación. Si se amontonan en un lugar, tienes una causa que corregir. Si están repartidos, tienes que mirar el proceso completo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En otra línea, los rechazos de una semana salen repartidos por igual entre las ocho boquillas. ¿Qué te dice eso?',
      opciones: [
        { texto: 'Que la inspección está fallando y hay que repetirla con más cuidado.', correcta: false, retro: 'La inspección hizo lo suyo: encontró los frascos. El reparto habla de la causa, no de quien revisa.' },
        { texto: 'Que la causa afecta a toda la línea, como la bomba o el propio jarabe.', correcta: true, retro: 'Si ninguna boquilla se destaca, busca algo que compartan: presión, viscosidad, velocidad. Cambiar boquillas no serviría.' },
        { texto: 'Que fue mala suerte y no vale la pena investigar nada más.', correcta: false, retro: 'Repartido no quiere decir inevitable. Quiere decir que la causa es común a todas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Por qué una inspección final perfecta no habría evitado las muertes por el elixir de 1937?',
      opciones: [
        { texto: 'Porque el producto salió tal como lo diseñaron, y el diseño era el dañino.', correcta: true, retro: 'El disolvente tóxico era parte de la fórmula. Una inspección compara contra lo previsto. Si lo previsto hace daño, lo aprueba [7].' },
        { texto: 'Porque en esa época no existían personas dedicadas a revisar frascos.', correcta: false, retro: 'Sí existían. Aunque hubieran revisado todos los frascos, todos se veían correctos.' },
        { texto: 'Porque los frascos se dañaron después, durante el transporte.', correcta: false, retro: 'No hubo deterioro. El dietilenglicol estaba ahí desde que se preparó el jarabe [7].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'La seguridad después de vender', texto: 'La talidomida cambió la forma de vigilar los medicamentos en uso. Pon a prueba lo que sabes de farmacovigilancia.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Sigue con el control de calidad', texto: 'Si te interesa la parte que mide y analiza, este curso recorre las pruebas que se le hacen a un medicamento.', boton: 'Ver el curso', ruta: '/curso-de-control-de-calidad-de-medicamentos' },
  ],
  ejemploResuelto: {
    titulo: 'Otra persona o un repuesto',
    enunciado: 'Fanor te pide un concepto antes de la reunión. Tiene presupuesto para una sola cosa este mes: contratar una segunda inspección o parar la línea medio día para cambiar el empaque de la boquilla cuatro. Lote de 10.000 frascos, 1 % con nivel bajo. Supón que cada inspección detecta el 80 % y que 64 de los 80 rechazados son de esa boquilla.',
    pasos: [
      { titulo: 'Calcula dónde estás', accion: '10.000 × 1 % = 100 defectuosos. Se retiran 80 y escapan 20.', porque: 'Necesitas el punto de partida. Sin él, cualquier mejora suena bien.' },
      { titulo: 'Calcula la segunda inspección', accion: 'De los 20 que quedan, retira el 80 %: 16. Escapan 4 y se botan 96.', porque: 'Protege a quien compra. No toca la causa: la línea sigue haciendo 100 malos por lote.' },
      { titulo: 'Calcula el repuesto', accion: '64 de 80 es el 80 %. Sin esa causa quedan 20 defectuosos. Se retiran 16 y escapan 4.', porque: 'Los rechazos que ves son una muestra de todos. Si el 80 % viene de una boquilla, supones que entre los que escapan ocurre igual.' },
      { titulo: 'Compara lo que no se parece', accion: 'Escapan 4 en las dos opciones. Se botan 96 frascos en una y 16 en la otra.', porque: 'Cuando el beneficio para la persona es igual, decide lo que cuesta sostenerlo.' },
      { titulo: 'Deja prevista la comprobación', accion: 'Recomiendas el repuesto y contar los rechazos por boquilla en los tres lotes siguientes.', porque: 'El 80 % es un supuesto. Si los defectos no bajan, la causa era otra y hay que saberlo pronto.' },
    ],
    conclusion: 'Medio día de máquina parada le gana a un sueldo permanente. Y si el resultado no llega, la cuenta por boquilla lo dirá en tres lotes, no en diecinueve años.',
  },
  practica: {
    titulo: 'Cajas sin prospecto', objetivo: [2, 4],
    enunciado: 'En la misma planta, la línea de tabletas empaca 50.000 cajas por lote. Al 0,5 % le falta el prospecto, la hoja con la información para el paciente. Una revisión al final detecta el 90 % de esos casos. Al separar los rechazos, el 60 % viene de las cajas que se arman en el arranque de la línea, después de cada parada.',
    preguntas: [
      '¿Cuántas cajas sin prospecto llegan hoy a la calle?',
      '¿Cuántas llegarían con una segunda revisión igual? ¿Y cuántas si se corrige el arranque y se deja una sola revisión?',
      '¿Cuál de las dos recomendarías, o recomendarías otra cosa?',
    ],
    pistas: [
      'Empieza por el total de cajas defectuosas. El 0,5 % de 50.000 no necesita calculadora.',
      'Si corriges el arranque desaparece el 60 %. Trabaja con el 40 % que queda.',
      'Aquí las dos opciones no empatan. Mira cuál protege mejor a la persona y cuál evita seguir fabricando el error.',
    ],
    solucion: [
      '**Hoy.** 50.000 × 0,5 % = 250 cajas sin prospecto. La revisión retira 225 y escapan 25.',
      '**Segunda revisión.** De las 25 retira el 90 % y quedan entre dos y tres. **Arranque corregido.** Se fabrican 100 defectuosas, se retiran 90 y escapan 10.',
      '**La decisión.** Esta vez la segunda revisión deja escapar menos. Si solo miras el proceso, te equivocas. Lo prudente es poner la segunda revisión desde hoy y corregir el arranque. Con las dos medidas escaparía una caja por lote, y después puedes retirar la revisión extra si los datos lo permiten.',
      'La historia no te pide escoger una etapa. Te pide saber qué hace cada una.',
    ],
  },
  caso: {
    titulo: 'La pantalla que sobra', objetivo: [1, 4],
    contexto: 'Pasan cuatro meses. Los defectos se mantienen en veinte por lote. Un consultor le dice a Fanor: «Revisar frascos es de los años veinte. Una empresa con gestión total no inspecciona. Quite la pantalla y ahorre ese puesto». A Fanor la idea le suena moderna.',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Quitarla. Si el proceso está bajo control, la inspección solo demuestra desconfianza hacia la gente.', correcta: false, retro: 'Veinte frascos por lote siguen saliendo mal. Sin la pantalla, los veinte llegarían a la calle.' },
      { texto: 'Dejarla y usar lo que encuentra para seguir corrigiendo la llenadora, boquilla por boquilla.', correcta: true, retro: 'Las etapas se suman. La inspección protege mientras el proceso mejora, y sus rechazos dicen qué corregir después.' },
      { texto: 'Dejarla y contratar la segunda persona, para acercarse a cero sin tocar otra vez la máquina.', correcta: false, retro: 'Bajaría lo que escapa, pero la planta volvería a pagar por encontrar errores en vez de quitarlos.' },
      { texto: 'Cambiarla por una cámara y dar por terminado el problema de los frascos con nivel bajo.', correcta: false, retro: 'Una cámara puede ver mejor. Sigue siendo inspección: llega cuando el frasco ya está mal [1].' },
    ],
  },
  errores: [
    { error: 'Contar la historia como si cada etapa hubiera borrado a la anterior.', correccion: 'Se acumulan. Una planta moderna inspecciona, grafica, documenta e involucra a su gente, todo a la vez.' },
    { error: 'Decir que dos inspecciones mejoran el proceso.', correccion: 'Mejoran lo que llega a la calle. El proceso sigue produciendo los mismos defectos.' },
    { error: 'Creer que un medicamento con buen aspecto es un medicamento de calidad.', correccion: 'El elixir de 1937 y la talidomida se veían bien. Lo que falló fue la fórmula, en un caso, y lo que no se sabía de su efecto en el embarazo, en el otro [7,8].' },
    { error: 'Presentar la certificación ISO como prueba de que el producto es bueno.', correccion: 'Muestra que hay un sistema. No hay pruebas de que certificarse, por sí solo, mejore lo que se entrega [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pregunta cambió con la gráfica de control?', respuesta: 'Se pasó de preguntar si esta pieza sirve a preguntar si el proceso se comporta como siempre. Eso permite actuar antes del próximo defecto.' },
    { objetivo: 2, pregunta: 'Un lote de 2.000 unidades tiene 2 % de defectos y la inspección detecta el 75 %. ¿Cuántas escapan?', respuesta: 'Diez. Hay 40 defectuosas, se retiran 30 y quedan 10.' },
    { objetivo: 3, pregunta: '¿Qué exigencia nueva trajo cada desastre en Estados Unidos?', respuesta: 'Después del elixir de sulfanilamida, demostrar que el medicamento es seguro. Después de la talidomida, demostrar también que es eficaz.' },
    { objetivo: 1, pregunta: '¿Qué cambió en las BPM de la OMS con la versión de 2014?', respuesta: 'Incorporaron el sistema de calidad farmacéutico: la fabricación pasó a verse como parte de un sistema más amplio.' },
    { objetivo: 4, pregunta: 'En tu servicio rechazan muchas fórmulas por datos incompletos. ¿Qué harías antes de poner otra persona a revisarlas?', respuesta: 'Separar los rechazos por consultorio, turno o tipo de fórmula. Si se concentran en un lugar, se corrige allá.' },
  ],
  resumen: [
    'La inspección separa lo malo, y por eso protege. No evita que se fabrique.',
    'La gráfica de control, de 1924, puso la atención en el proceso y enseñó a distinguir una señal del ruido.',
    'El aseguramiento dejó previsto y escrito lo necesario para repetir un buen resultado. La gestión total sumó a toda la empresa y a quien usa el producto.',
    'En los medicamentos, las exigencias de seguridad y de eficacia llegaron después de dos tragedias, y las BPM vinieron detrás.',
    'Las etapas conviven. Tu trabajo es decidir cuál necesita el problema que tienes delante.',
  ],
  referencias: [
    F.vijayakumar,
    F.shewhart,
    F.iso1987,
    F.widtfeldt,
    F.alba,
    F.rohrbasser,
    F.wax,
    F.vargesson,
    F.paine,
    F.trs986('Introducción histórica y numeral 1.5'),
    F.res1160('Anexo 1, definición de control en proceso y numeral 1.2'),
  ],
  keywords: [
    'evolución histórica de la calidad', 'historia de la calidad farmacéutica', 'inspección y control estadístico', 'gráfica de control Shewhart',
    'gestión total de la calidad', 'elixir sulfanilamida 1937', 'talidomida historia', 'historia de las BPM OMS',
  ],
};
