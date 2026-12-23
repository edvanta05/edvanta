/**
 * Clase 20. Fuentes leídas: ICH Q9(R1), secciones 1, 3, 4.4, 4.5, 4.6, 5.1, 6 y
 * 6.1; ICH Q10, sección 1.6.2 y Anexo 1; Resolución 1403 de 2007, artículo 17;
 * Resolución 1160 de 2016, Anexo 1 numerales 1.2, 4.4 y 8.9; Hebbink 2023 y
 * Malli Mohan 2019, solo la figura y los apartados que la explican.
 *
 * ISO: lo que se dice sale de los extractos que mostró el buscador de la página
 * de presentación y del folleto «How to use it» de la edición de 2026, y del
 * documento público del comité ISO/TC 176 sobre riesgo (2015). La norma no se
 * leyó y no se citan numerales ni requisitos.
 *
 * El caso de Cartagena, el registro y las escalas son elaboración nuestra.
 * Cálculos: 40 días de inventario frente a 75 de demora, faltan 35 días.
 * Práctica: 3 de 24 entregas tarde = 12,5 %.
 */
import { ISO_PAGINA, ISO_USO, TC176, Q9, Q10, R1403, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Pensamiento basado en riesgos: riesgos y oportunidades en el SGC',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Antes de salir de viaje revisas las llantas, miras si va a llover y averiguas si hay un mejor camino. Nadie te pide un formato para eso. Lo haces porque quieres llegar. Pensar en riesgos y oportunidades dentro de un sistema de calidad es lo mismo, con una diferencia: en este viaje va el medicamento de otra persona. Vamos a ver cómo se hace, sin llenar la empresa de matrices.' },
  objetivo: 'El objetivo de hoy es que aprendas a separar un riesgo de una oportunidad, a decidir qué hacer con cada uno y a comprobar que lo decidido funcionó.',
  gancho: {
    titulo: 'Un solo proveedor y una oferta tentadora',
    texto: 'Ómar compra materiales para un laboratorio de Cartagena. Toda la lactosa de sus tabletas viene de una sola fábrica, al otro lado del mar. Una mañana le avisan que el puerto de origen está en huelga: el pedido va a tardar setenta y cinco días. En la bodega hay para cuarenta. Ese mismo día le escribe otro fabricante. Ofrece una lactosa granulada que, según dice, fluye mejor y permitiría fabricar más rápido. Ómar corre a la oficina de Xiomara, de garantía de calidad: «Se nos arregló el problema». Ella lee los dos correos y contesta: «Tenemos dos problemas distintos. O un problema y una oportunidad. Siéntate». ¿Qué vio ella que él no?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/empleo-farmaceutico.webp', ancho: 1440, alto: 811,
      alt: 'Un profesional con traje lee un documento frente a su computador portátil, en una oficina.',
      pie: 'Un correo de un proveedor puede traer un riesgo y una oportunidad en la misma mañana. Conviene leerlos por separado.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/espora-e-hifa-en-un-cuarto-limpio.webp', ancho: 658, alto: 216,
      alt: 'Dos fotos en gris al microscopio electrónico. A: una partícula arrugada, parecida a una semilla. B: un filamento ramificado.',
      pie: 'Dos visitantes de un cuarto limpio, aumentados cinco mil veces. A es, probablemente, un grano de polen o una espora. B es un filamento de hongo. El cuarto no era de medicamentos: allí se arman naves espaciales, con el aire filtrado y la gente cubierta. Aun así, algo entró. La lección sirve para cualquier planta: el riesgo cero no existe. Lo que puedes hacer es conocerlo, reducirlo y seguir mirando.',
      credito: { fuente: 'Malli Mohan GB, Stricker MC, Venkateswaran K. Sci Rep. 2019;9:14251, figura 4', url: 'https://doi.org/10.1038/s41598-019-50782-0', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/lactosa-anhidra-y-lactosa-granulada.webp', ancho: 716, alto: 665,
      alt: 'Seis fotos en gris al microscopio. A la izquierda, granos en bloque de superficie más lisa; a la derecha, racimos de granos pequeños.',
      pie: 'Las dos se piden como «lactosa», y no son la misma. La columna izquierda muestra una anhidra: bloques con aristas. La derecha, una granulada: racimos de granos pequeños pegados. De arriba hacia abajo, cada foto se acerca más. Aquí caben las dos caras del correo de Ómar. Una forma distinta puede ayudar al proceso, y por eso vale la pena probarla. También puede cambiar la tableta, y por eso hay que evaluarla. En el estudio de donde salen, las dos fluían bien.',
      credito: { fuente: 'Hebbink GA, Janssen PHM, Kok JH, et al. Pharmaceutics. 2023;15(11):2575, figura 2', url: 'https://doi.org/10.3390/pharmaceutics15112575', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    { pregunta: '¿Qué revisaste hoy, sin que nadie te lo pidiera, para que algo no saliera mal?', respuesta: 'Eso ya es pensar en riesgos. Lo que hace un sistema es que no dependa de tu memoria ni de tu buen día.' },
    { pregunta: '¿Lo contrario de un riesgo es una oportunidad?', respuesta: 'No siempre. Evitar que falte un material es controlar un riesgo. Una oportunidad es la posibilidad de estar mejor que hoy. Se buscan de manera distinta.' },
  ],
  objetivos: [
    'Diferenciar un riesgo de una oportunidad con ejemplos del trabajo diario.',
    'Escribir un riesgo de forma que alguien pueda actuar.',
    'Escoger entre reducir, aceptar, evitar o compartir, y justificar la decisión.',
    'Comprobar si la acción sirvió y si trajo un riesgo nuevo.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Riesgo', definicion: 'En medicamentos, la combinación de qué tan probable es un daño y qué tan grave sería [1].' },
    { icono: 'Lightbulb', termino: 'Oportunidad', definicion: 'Circunstancia favorable para hacer algo mejor de lo que se hace hoy.' },
    { icono: 'ShieldCheck', termino: 'Pensamiento basado en riesgos', definicion: 'Costumbre de preguntarse, al planear, qué podría desviar el resultado y qué podría mejorarlo [2].' },
    { icono: 'Eye', termino: 'Riesgo residual', definicion: 'El que queda después de aplicar los controles.' },
  ],
  mapa: {
    centro: 'Antes de que pase',
    ramas: [
      { titulo: 'Riesgo', icono: 'AlertTriangle', nodos: ['Causa', 'Qué pasaría', 'A quién afecta'] },
      { titulo: 'Oportunidad', icono: 'Lightbulb', nodos: ['Qué mejora', 'Qué cuesta', 'Qué hay que probar'] },
      { titulo: 'Decidir', icono: 'GitBranch', nodos: ['Evitar', 'Reducir', 'Compartir', 'Aceptar con razones'] },
      { titulo: 'Comprobar', icono: 'CheckCircle2', nodos: ['¿Funcionó?', '¿Apareció algo nuevo?'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos correos, dos preguntas',
      parrafos: [
        'Xiomara puso los dos correos en la mesa, uno al lado del otro. Sobre el primero escribió: **¿qué nos puede salir mal?** Sobre el segundo: **¿qué podríamos hacer mejor?** Ómar los había leído como si uno contestara al otro. Pero la lactosa nueva no servía para cubrir el hueco de la huelga: había que probarla, y eso toma meses.',
        'Esa separación tiene respaldo. En la edición de 2026 de ISO 9001, los riesgos y las oportunidades se tratan por aparte. La ISO explica que así busca que las empresas trabajen los dos de forma activa [3]. ¿Qué pasaba antes? Lo contaban muchos equipos: llenaban la columna de riesgos y en la de oportunidades escribían lo mismo al revés. «Riesgo: que falte material. Oportunidad: que no falte».',
        'En sus consejos de uso, la ISO da ejemplos de cada lado. Entre los riesgos: fallas del proceso, problemas en la cadena de suministro, falta de personal preparado, datos poco confiables. Entre las oportunidades: mejorar procesos, usar mejor las herramientas digitales, colaborar más [4]. Ninguna de las segundas es la primera dicha en positivo.',
      ],
    },
    {
      titulo: 'No es un formato más',
      parrafos: [
        'La palabra clave es **pensamiento**. El comité de la ISO que escribe esta norma lo explicó desde la edición de 2015. Pensar en riesgos hace parte de planear. Así la prevención queda metida en todo el sistema, en vez de ser un capítulo aparte. Tampoco obliga a usar un método determinado [2].',
        'Eso es una buena noticia, y también una trampa. Buena, porque una empresa pequeña puede hacerlo con una hoja y una conversación honesta. Trampa, porque «no hay método obligatorio» se entiende a veces como «no hace falta hacerlo». Y sí hace falta, aunque sea sencillo.',
        'En el mundo farmacéutico, la exigencia es mayor. Aquí un error lo paga alguien que está enfermo. Por eso existe una guía dedicada, ICH Q9, que conecta cada evaluación con la **protección del paciente** [1]. ¿Trabajas con medicamentos y además quieres ISO? Usa un solo proceso de riesgos. El que cumple la exigencia más alta sirve para los dos.',
        '¿Y la norma colombiana? Para los establecimientos y servicios farmacéuticos, la Resolución 1403 pide que el sistema de calidad tenga **puntos de control** sobre los riesgos más probables o de mayor impacto [5]. Para quien fabrica, la Resolución 1160 no describe un sistema general de gestión de riesgos con ese nombre, pero exige investigar desviaciones y evaluar los cambios y a los proveedores [6]. Pensar en riesgos es la mejor manera de hacer bien esas tareas.',
      ],
    },
    {
      titulo: 'Escribirlo para que alguien actúe',
      parrafos: [
        'La primera versión de Ómar decía: «Riesgo: proveedor». Dos palabras. ¿Qué haces con eso? Nada. Un riesgo bien escrito cuenta una historia corta con tres partes: **por qué podría pasar, qué pasaría y a quién le dolería**.',
        'Xiomara lo reescribió así: «Compramos toda la lactosa a una sola fábrica. Si no llega a tiempo, paramos la producción de tabletas en cuarenta días, y las personas que las toman podrían quedarse sin tratamiento». Ahora sí. En la causa ves qué arreglar. En la consecuencia ves cuánto importa.',
        'Fíjate en el final de la frase: quedarse sin tratamiento. La guía de riesgos, en su versión actual, dedica un apartado a esto. Cuando un problema de calidad o de fabricación hace que un medicamento **falte**, eso también es un daño para el paciente [1]. Muchas matrices solo miran el producto defectuoso. Un producto perfecto que nunca llega tampoco cura.',
        '¿De dónde salen los riesgos que valen la pena? De mirar tu propia casa. Revisa las desviaciones del último año, las quejas, los pedidos que llegaron tarde, las veces que alguien dijo «casi se nos pasa». Ese «casi» es oro: te muestra un riesgo sin haber lastimado a nadie. Y pregúntale a quien está en el turno de la noche, que ve cosas que en la reunión nadie menciona.',
        'Después toca ponerle peso. Prueba primero con palabras: ¿es probable, posible o raro? ¿El daño sería grave, moderado o leve? En el curso de gestión de riesgos vas a encontrar herramientas más finas. Para la mayoría de las decisiones de una semana normal, esas dos preguntas, contestadas entre varios y con datos, alcanzan.',
      ],
    },
    {
      titulo: 'Cuatro salidas para un riesgo',
      parrafos: [
        'Ya lo tienes escrito y pesado. ¿Ahora qué? Hay cuatro caminos, y los cuatro valen si se explican. **Evitar**: dejar de hacer lo que causa el riesgo. **Reducir**: bajar la probabilidad o el daño. **Compartir**: repartir la carga con otro, por ejemplo con un contrato que obligue al proveedor a guardar una reserva. **Aceptar**: convivir con lo que queda, a sabiendas.',
        'Sobre compartir, un cuidado. Puedes repartir el costo o el trabajo. La **responsabilidad por el paciente no se reparte**. Si el proveedor incumple, tu laboratorio responde igual.',
        'Aceptar tampoco es encogerse de hombros. La guía propone cuatro preguntas. ¿El riesgo está por encima de lo aceptable? ¿Qué se puede hacer para bajarlo o eliminarlo? ¿Cuál es el equilibrio entre beneficios, riesgos y recursos? ¿Y **lo que vamos a hacer trae un riesgo nuevo**? [1]. Esa última es la que más se olvida.',
        'Mira el caso de Ómar. Para bajar el riesgo de quedarse sin lactosa podría llenar la bodega con un año de inventario. Suena seguro. Pero más tiempo guardado significa más calor y más humedad de Cartagena sobre el material. Resolvió un riesgo y abrió otro. Quizás la salida es una reserva de tres meses, en un lugar controlado, y un segundo proveedor ya evaluado.',
      ],
    },
    {
      titulo: 'Las oportunidades también se trabajan',
      parrafos: [
        'Volvamos al segundo correo. Una lactosa granulada, que podría fluir mejor. ¿Es una oportunidad? Puede ser. Y una oportunidad se trata con el mismo respeto que un riesgo: alguien la estudia, tiene un plazo y termina en una decisión.',
        'En la práctica pasa lo contrario. Los riesgos tienen matriz, responsable y fecha. Las buenas ideas se quedan en un correo o en una charla de pasillo, hasta que alguien pregunta seis meses después qué pasó con aquello. Por eso ayuda anotarlas en el mismo registro, en una fila propia, con el nombre de quien las va a estudiar.',
        'Las preguntas cambian un poco. **¿Qué mejoraría? ¿Para quién? ¿Cuánto cuesta averiguarlo? ¿Qué riesgos trae?** Porque casi toda oportunidad los trae. Cambiar un ingrediente en un medicamento es un cambio serio. Hay que evaluar al proveedor antes de aprobarlo, y calificar o validar los cambios significativos: en Colombia, las dos cosas son obligatorias para quien fabrica [6].',
        'ICH Q10 recuerda otra oportunidad, menos visible. Una empresa que demuestra que conoce sus procesos y maneja bien sus riesgos podría recibir un trato más flexible de la autoridad, según lo que decida cada país [7]. La confianza también es un resultado.',
        'Por último, lo que cierra el círculo: **volver a mirar**. La huelga termina, el proveedor cambia, el clima se mueve. Un registro de riesgos con las mismas líneas de hace dos años no es señal de estabilidad. Es señal de que nadie lo abre. Ponle fecha de revisión y revísalo también cuando pase algo que no esperabas.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'El registro de Ómar y Xiomara',
      alt: 'Tres riesgos y dos oportunidades de un laboratorio, cada uno con su peso, la decisión y la forma de comprobarla.',
      columnas: ['Tipo', 'Qué podría pasar', 'Peso', 'Qué decidimos', 'Cómo sabremos si sirvió'],
      filas: [
        ['Riesgo', 'La lactosa no llega, paramos en 40 días y faltan tabletas', '**Alto**: probable y grave', 'Buscar un lote en otra planta ya aprobada; reserva de tres meses', 'Inventario nunca menor de 90 días'],
        ['Riesgo', 'La reserva se humedece en la bodega', 'Medio: posible y moderado', 'Guardarla en el área con humedad controlada', 'Registro semanal de humedad'],
        ['Riesgo', 'El proveedor cambia de papelería y el certificado se ve distinto', 'Bajo: probable y leve', '**Aceptar**. Se avisa a quien recibe', 'Ninguna recepción frenada por eso'],
        ['Oportunidad', 'La lactosa granulada fluye mejor y reduce paradas', 'Interesante, falta probar', 'Ensayo de laboratorio y evaluación del proveedor', 'Informe el 30 de abril con una decisión'],
        ['Oportunidad', 'Compartir el plan de compras con el proveedor cada mes', 'Fácil y barata', 'Empezar el lunes', 'Menos pedidos urgentes en seis meses'],
      ],
      nota: 'Ejemplo nuestro. Los pesos están en palabras para que se puedan discutir.',
      fuente: 'elaboración propia, con las preguntas de ICH Q9(R1) [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Qué hago con este riesgo?',
      alt: 'Primero se mira si la norma lo exige, luego si es aceptable, después si la acción trae un riesgo nuevo y al final si funcionó.',
      preguntas: [
        { pregunta: '¿Hay una norma que ya diga qué hacer?', respuestas: [
          { cuando: 'Sí', hacer: 'Se cumple. El análisis ayuda a decidir cómo, no si se cumple.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue y pésalo con el equipo.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Lo que queda es aceptable para el paciente?', respuestas: [
          { cuando: 'Sí', hacer: 'Acéptalo por escrito, con la razón y una fecha para volver a mirarlo.', tono: 'bien' },
          { cuando: 'No', hacer: 'Evita, reduce o comparte. Escoge la acción.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿La acción trae un riesgo nuevo?', respuestas: [
          { cuando: 'Sí', hacer: 'Pésalo también. Si es peor que el primero, busca otra salida.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Hazla, con responsable y fecha.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Los datos muestran que funcionó?', respuestas: [
          { cuando: 'Sí', hacer: 'Déjala como parte del trabajo normal.', tono: 'bien' },
          { cuando: 'No', hacer: 'Vuelve a la causa. Tal vez no era esa.', tono: 'alerta' },
        ] },
      ],
      fuente: 'orden propuesto por nosotros, con ICH Q9(R1), secciones 4.4 a 4.6 y 6 [1].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: '¿Es una oportunidad o un riesgo disfrazado?',
      texto: 'Quítale el «no» a la frase. «Que **no** falte material» sigue hablando de un riesgo. «Que la mezcla fluya **mejor que hoy**» habla de una oportunidad.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: [1, 2],
      pregunta: '¿Cuál de estas frases describe un riesgo con el que alguien puede trabajar?',
      opciones: [
        { texto: 'Riesgo: la temperatura de la nevera del almacén.', correcta: false, retro: 'Nombra un tema. No dice qué la dañaría ni qué pasaría con lo que hay adentro.' },
        { texto: 'Si se va la luz de noche, la insulina se calienta y se daña.', correcta: true, retro: 'Tiene causa, consecuencia y se entiende a quién afecta. De aquí salen acciones: alarma, planta eléctrica, persona de turno.' },
        { texto: 'Que la nevera funcione muy bien durante todo el año.', correcta: false, retro: 'Es un deseo. Tampoco es una oportunidad: sigue hablando de que no falle.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [3, 4],
      pregunta: 'Para no quedarse sin material, alguien propone comprar lactosa para un año. ¿Qué preguntas primero?',
      opciones: [
        { texto: 'Qué riesgos nuevos traería guardar tanto tiempo ese material.', correcta: true, retro: 'Eso es. Humedad, espacio, vencimiento. Una acción puede bajar un riesgo y subir otro [1].' },
        { texto: 'Si alcanza el presupuesto para comprarla antes de fin de mes.', correcta: false, retro: 'El dinero importa, pero antes hay que saber si la solución es buena para el producto.' },
        { texto: 'Quién firma el acta para que quede aprobado cuanto antes.', correcta: false, retro: 'La firma va al final. Todavía no sabes si la idea resuelve el problema o lo cambia de lugar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Profundiza en la gestión de riesgos', texto: 'Este artículo explica el proceso completo de ICH Q9 y las herramientas que se usan para evaluar y controlar.', boton: 'Leer sobre riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Decide bajo presión', texto: 'Las preguntas del examen traen riesgos con letra pequeña. Busca la causa y la consecuencia antes de escoger.', boton: 'Hacer el examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Los próximos setenta y cinco días',
    enunciado: 'Hay lactosa para 40 días y el pedido tarda 75. Otra planta del mismo grupo usa la misma lactosa, del mismo proveedor, y le sobra material para 45 días. El fabricante nuevo podría despachar en 20 días, pero nunca ha sido evaluado. ¿Qué proponen Ómar y Xiomara?',
    pasos: [
      { titulo: 'Medir el hueco', accion: 'Resta 40 de 75: faltan **35 días**.', porque: 'Con la cifra, el problema deja de ser «se nos acaba la lactosa» y se vuelve una decisión.' },
      { titulo: 'Separar lo urgente de lo interesante', accion: 'La huelga es un **riesgo** para este mes. La lactosa granulada es una **oportunidad** para el próximo semestre.', porque: 'Si se mezclan, la prisa del primero empuja a aprobar la segunda sin estudiarla.' },
      { titulo: 'Escoger la salida', accion: 'Traer el material de la otra planta: **45 días cubren los 35**.', porque: 'Es el mismo material y el mismo proveedor aprobado. Reduce el riesgo sin cambiar el producto.' },
      { titulo: 'Buscar el riesgo nuevo', accion: 'Revisar cómo se guardó, el transporte, la fecha de reanálisis y los análisis de recepción.', porque: 'El viaje y el almacenamiento pueden dañar un buen material [1].' },
      { titulo: 'Dejar tarea', accion: 'Abrir la evaluación de un segundo proveedor, sin afán, y subir el inventario mínimo a 90 días.', porque: 'Así la próxima huelga encuentra a la empresa preparada.' },
    ],
    conclusion: 'Ómar llegó con una solución y se fue con dos planes. Uno resuelve el mes. El otro puede mejorar el proceso, y tiene tiempo para demostrarlo.',
  },
  practica: {
    titulo: 'Domicilios bajo el sol', objetivo: [1, 2, 3, 4],
    enunciado: 'Una droguería de Cartagena lleva medicamentos a domicilio en moto. El último mes hizo 24 entregas de productos que deben mantenerse por debajo de 30 grados, y 3 llegaron una hora tarde, al mediodía. Una vecina ofrece su local, a seis cuadras de la zona donde viven más clientes, para guardar pedidos en las mañanas. El dueño dice: «Perfecto, mañana empezamos».',
    preguntas: [
      'Escribe el riesgo de las entregas tardías con sus tres partes.',
      '¿El local es una oportunidad? ¿Qué riesgo nuevo traería?',
      'Propón una acción para esta semana y una forma de comprobar si sirvió.',
    ],
    pistas: [
      'Tres de veinticuatro te da la frecuencia.',
      'Pregúntate qué condiciones necesita un lugar donde se guardan medicamentos.',
      'Busca algo que puedas medir en cada viaje.',
    ],
    solucion: [
      '**El riesgo:** «Una de cada ocho entregas llega tarde. Si el medicamento pasa una hora al sol del mediodía, puede superar los 30 grados y perder calidad, y quien lo recibe no tiene cómo notarlo». Tres entre 24 es el 12,5 %.',
      '**El local** sí es una oportunidad: acorta el viaje. Y trae un riesgo nuevo: guardar medicamentos en un sitio que no se ha evaluado ni autorizado para eso. Empezar mañana no es opción. Primero se consulta qué exige la autoridad sanitaria.',
      '**Esta semana:** nevera portátil con un sensor de temperatura y entregas sensibles antes de las diez. **La comprobación:** ningún registro por encima de 30 grados en un mes.',
      'Tu acción puede ser otra. Revisa que tenga responsable, que se pueda medir y que no cree un problema peor.',
    ],
  },
  caso: {
    titulo: 'La firma que falta', objetivo: [3, 4],
    contexto: 'Seis semanas después, el ensayo de la lactosa granulada sale bien: la mezcla fluye mejor. El fabricante ofrece un descuento si se firma antes del viernes. La evaluación del proveedor está a medias y nadie ha revisado si el cambio afecta el registro sanitario. Ómar le pide a Xiomara que lo apruebe «con observaciones».',
    pregunta: '¿Qué debería responder Xiomara?',
    opciones: [
      { texto: 'Aprobar y terminar la evaluación mientras llega el primer envío.', correcta: false, retro: 'El proveedor tiene que evaluarse antes de aprobarlo. Es una exigencia de la norma, no un detalle del calendario [6].' },
      { texto: 'Rechazar la idea, porque cambiar un ingrediente siempre es riesgoso.', correcta: false, retro: 'El riesgo no obliga a quedarse quieto. Descartarla así desperdicia una oportunidad con buenos resultados.' },
      { texto: 'Aprobar solo un lote pequeño para no perder el descuento.', correcta: false, retro: 'Si ese lote va a salir al mercado, tiene las mismas exigencias. El tamaño no cambia lo que falta por saber.' },
      { texto: 'Mantenerla como oportunidad, con fecha, y completar lo que falta.', correcta: true, retro: 'Así es. El ensayo dice que promete. Faltan el proveedor, la validación y el registro. Perder un descuento es un costo aceptable. Saltarse una obligación no lo es [1,6].' },
    ],
  },
  errores: [
    { error: 'Escribir la oportunidad como el riesgo al revés.', correccion: 'Busca algo que hoy no tienes y te haría trabajar mejor. Si la frase dice «que no pase», es un riesgo.' },
    { error: 'Dejar un riesgo en dos palabras: «personal», «proveedor», «equipos».', correccion: 'Escribe causa, consecuencia y a quién afecta. Con eso ya se ve qué hacer.' },
    { error: 'Llenar la matriz una vez al año, antes de la auditoría.', correccion: 'Ábrela cuando planeas, cuando algo cambia y cuando algo sale mal. Es una herramienta de trabajo.' },
    { error: 'Olvidar que la falta de un medicamento también es un daño.', correccion: 'Incluye el desabastecimiento entre las consecuencias. La guía actual lo menciona de forma expresa [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '«Que no se dañe el equipo». ¿Riesgo u oportunidad?', respuesta: 'Habla de un riesgo, aunque suene positivo. Una oportunidad sería algo que lo haga trabajar mejor que hoy.' },
    { objetivo: 1, pregunta: '¿Qué hace la edición de 2026 de ISO 9001 con los riesgos y las oportunidades?', respuesta: 'Según lo que publica la ISO, los trata por separado, para que las empresas trabajen los dos de forma activa.' },
    { objetivo: 2, pregunta: '¿Qué tres partes tiene un riesgo bien escrito?', respuesta: 'Por qué podría pasar, qué pasaría y a quién afectaría.' },
    { objetivo: 3, pregunta: 'Nombra las cuatro salidas para un riesgo.', respuesta: 'Evitar, reducir, compartir y aceptar con razones escritas.' },
    { objetivo: 4, pregunta: '¿Qué dos cosas compruebas después de actuar?', respuesta: 'Si la acción funcionó, con datos, y si trajo un riesgo nuevo.' },
  ],
  resumen: [
    'Un **riesgo** puede dañar el resultado. Una **oportunidad** puede mejorarlo. Se trabajan por separado.',
    'Escribe cada riesgo con **causa, consecuencia y afectado**.',
    'Puedes **evitar, reducir, compartir o aceptar**. La responsabilidad por el paciente no se comparte.',
    'Toda acción puede traer un **riesgo nuevo**. Pregúntalo antes.',
    'Que un medicamento **falte** también es un daño.',
  ],
  referencias: [
    Q9('Secciones 1, 3, 4.4 a 4.6, 6 y 6.1'),
    TC176,
    ISO_PAGINA,
    ISO_USO,
    R1403('Artículo 17, numeral 7'),
    R1160('Anexo 1, numerales 1.2, 4.4 y 8.9'),
    Q10('Anexo 1'),
  ],
  keywords: ['pensamiento basado en riesgos', 'riesgos y oportunidades ISO 9001:2026', 'gestión de riesgos farmacéutica', 'ejemplos de riesgos y oportunidades', 'ICH Q9 R1', 'desabastecimiento de medicamentos', 'evaluación de proveedores', 'riesgo residual', 'matriz de riesgos calidad', 'Resolución 1403 puntos de control'],
};
