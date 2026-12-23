/**
 * Clase 18. Auditoría a proveedores y fabricantes por contrato.
 *
 * Fuentes leídas: Resolución 1160 de 2016, Anexo 1, numerales 7.1 a 7.17, 8.7 a 8.9, 9.12, 14.8,
 * 17.15 y 17.17; Anexo 3, numerales 7.1 a 7.17 y 8.10 a 8.13. ICH Q10, sección 2.7.
 * Arman 2025, completo. Tsosie 2026, apartado de materiales.
 * Ojo: el 17.17 citado es el del manual (certificado de análisis); en la guía ese número es otro.
 * Práctica propia: el orden de la visita, los minutos y la forma de cuidar los datos de otros clientes.
 * Cuentas del caso, inventadas: 12.000 tubos entregados = 9.000 + 3.000; 3.000 / 12.000 = 25 %.
 * Tiempo del ejemplo resuelto: 6 horas = 360 min = 150 + 90 + 60 + 30 + 30.
 * El caso de Ocaña y las dos empresas que aparecen en él son inventados.
 */
import * as F from './fuentes.mjs';

export default {
  titulo: 'Auditoría a proveedores y fabricantes por contrato',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Hasta ahora hemos auditado en casa. Hoy tocamos el timbre de otra. Allí no eres jefe de nadie, no conoces los pasillos y te mostrarán solo lo que acordaron mostrarte. Por eso, buena parte del trabajo se hace antes de salir: en la lista de proveedores y en el contrato.' },
  objetivo: 'El objetivo de esta clase es que puedas preparar y realizar una auditoría en la planta de un tercero, sabiendo qué debe decir el contrato, qué papel no basta y qué responsabilidad sigue siendo tuya.',
  gancho: {
    titulo: 'Una caja con el nombre equivocado',
    texto: 'Piedad dirige la parte técnica de una empresa pequeña de Ocaña. Tienen un ungüento con registro propio y ninguna máquina: se los fabrica una planta de otra ciudad, con contrato firmado. El martes llega el despacho de siempre, 12.000 tubos en sus cajitas. Piedad firma, y al doblar la guía de transporte ve algo raro. Parte de la carga no salió de la planta. Salió de una bodega de la que nunca ha oído hablar. Llama. «Ah, sí», le contestan. «Se nos dañó la estuchadora en septiembre y le pedimos el favor a unos conocidos. Quedaron perfectos, ¿no?». Piedad mira las cajas. Sí, se ven perfectas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Tabletas y cápsulas de varios colores, junto a frascos y blísteres.',
      pie: 'En la caja va el nombre de tu empresa, aunque las manos que la llenaron sean de otra. Quien compra no conoce ese arreglo.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cristales-que-distinguen-glicerina-de-dietilenglicol.webp', ancho: 764, alto: 321,
      alt: 'Tubos con cristales. Con glicerol y propilenglicol se oscurecen a los diez segundos. Con dietilenglicol siguen claros o apenas rosados a los dos minutos.',
      pie: 'Una prueba rápida con los cristales de un alcoholímetro desechable. De izquierda a derecha: glicerol, propilenglicol, etilenglicol y dietilenglicol al 1 y al 5 por ciento. «10 sec» son diez segundos. El glicerol y el propilenglicol los oscurecen enseguida. El dietilenglicol, que es tóxico, casi no los cambia [3]. Es un primer filtro de materias primas y no reemplaza el análisis del laboratorio.',
      credito: { fuente: 'Arman BY, Legge I, Walsby-Tickle J, et al. Sci Rep. 2025;15:39737, figura 8', url: 'https://doi.org/10.1038/s41598-025-26670-1', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/aspirina-e-ibuprofeno-al-microscopio.webp', ancho: 750, alto: 517,
      alt: 'Cuatro imágenes de microscopio en blanco y negro con partículas alargadas de dos polvos distintos, a dos aumentos.',
      pie: 'Fila a, ácido acetilsalicílico. Fila b, ibuprofeno [4]. En un tambor, los dos son polvos blancos. Incluso con microscopio hay que mirar con cuidado para diferenciarlos. Por eso la identidad se prueba con un ensayo y no con la vista ni con la etiqueta.',
      credito: { fuente: 'Tsosie H, Thomas J, Strong J, et al. Pharm Res. 2026;43(4):1319–35, figura 2', url: 'https://doi.org/10.1007/s11095-026-04052-0', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Los tubos se ven bien. ¿Qué es lo que Piedad no sabe?',
      respuesta: 'No sabe quién los empacó, en qué sitio, qué otros productos había en esa mesa ni si alguien contó las cajas. Que se vean bien contesta una sola pregunta.',
    },
    {
      pregunta: '¿Has encargado algo importante a otra persona y luego has tenido que responder tú?',
      respuesta: 'Recuerda qué te habría gustado preguntar antes. Con seguridad está en esta clase.',
    },
  ],
  objetivos: [
    'Explicar qué responsabilidad conserva una empresa cuando encarga la fabricación a otra.',
    'Evaluar a un proveedor antes de aprobarlo, y decidir si hace falta visitarlo.',
    'Usar el contrato como criterio de auditoría.',
    'Decidir cuándo se puede confiar en un certificado de análisis.',
  ],
  conceptos: [
    { icono: 'Building2', termino: 'Contratante', definicion: 'La empresa que encarga el trabajo. Debe evaluar si la otra es competente y verificar lo que recibe [1].' },
    { icono: 'Factory', termino: 'Contratista', definicion: 'La empresa que fabrica o analiza por encargo. Debe tener instalaciones, equipos, conocimiento y personal adecuados [1]. A este arreglo se le dice también maquila.' },
    { icono: 'Truck', termino: 'Proveedor', definicion: 'Quien vende materias primas, envases u otros insumos. A veces fabrica lo que vende y a veces solo lo revende.' },
    { icono: 'FileCheck', termino: 'Certificado de análisis', definicion: 'El documento con los resultados de un lote. Dice qué se analizó, con qué método, cuánto dio y quién responde.' },
    { icono: 'GitBranch', termino: 'Subcontratación', definicion: 'Cuando el contratista le pasa parte del trabajo a un tercero. Necesita evaluación y autorización previas de quien encargó [1].' },
  ],
  mapa: {
    centro: 'Auditar en casa ajena',
    ramas: [
      { titulo: 'Antes', icono: 'FileSearch', nodos: ['Historial del proveedor', 'Qué tan delicado es lo que vende', '¿Visita o papeles?'] },
      { titulo: 'El contrato', icono: 'Signature', nodos: ['Quién hace qué', 'Derecho a auditar', 'Nada de terceros sin permiso'] },
      { titulo: 'En la visita', icono: 'Search', nodos: ['Tus lotes', 'Tus materiales', 'Respeto por otros clientes'] },
      { titulo: 'Después', icono: 'ClipboardCheck', nodos: ['Medidas con fecha', 'Lista de aprobados al día', 'Seguir el desempeño'] },
    ],
  },
  secciones: [
    {
      titulo: 'Se encarga el trabajo, no la responsabilidad',
      parrafos: [
        'Si encargas la torta para el cumpleaños de tu mamá y llega con el nombre mal escrito, nadie llama a la pastelería. Te miran a ti. Con un medicamento pasa igual, y con consecuencias más serias.',
        'La guía ICH Q10 lo dice sin adornos: la empresa farmacéutica es la responsable última de controlar lo que contrata y la calidad de lo que compra [2]. La Resolución 1160 baja la idea a tareas concretas. Quien encarga debe **evaluar si la otra planta es competente**. Debe entregarle toda la información necesaria. Y debe asegurarse de que lo que recibe cumple [1].',
        'Fíjate en que son tres verbos distintos: evaluar, informar y verificar. El contrato firmado en un cajón no hace ninguno. Piedad había hecho bien el primero, hace cuatro años, cuando visitó la planta y le gustó. Desde entonces solo firmaba guías de transporte. La planta podía haber cambiado de máquinas, de personal o de costumbres, y ella se habría enterado por casualidad. Así fue.',
      ],
    },
    {
      titulo: 'Primero se conoce y después se compra',
      parrafos: [
        'Con los proveedores, la norma pone el orden: se evalúan **antes** de entrar a la lista de aprobados. Hay que mirar dos cosas, su historial y qué tan delicado es lo que venden [1]. En la guía de inspección, esa evaluación previa lleva la letra C, la de los puntos críticos [1].',
        '¿Siempre hay que ir? El texto del manual habla del caso en que se requiera una auditoría. No manda visitar a todo el mundo. Quien decide eres tú, y debes poder explicarlo. Un principio activo que va dentro de cada tableta pide más que la caja de cartón que protege el envío. Más adelante veremos una excepción importante, la del certificado.',
        'Averigua también quién fabrica de verdad. Un vendedor amable en Bogotá puede traer el mismo polvo de tres fábricas distintas en un año. La norma pide comprar las materias primas a **fabricantes aprobados** y, cuando se pueda, directamente [1]. Si solo conoces al vendedor, todavía no conoces a tu proveedor.',
        'Ten la lista viva. Una lista de aprobados que nadie actualiza se parece a la agenda de teléfonos de la abuela: la mitad de los números ya no contesta.',
      ],
    },
    {
      titulo: 'El contrato es tu lista de preguntas',
      parrafos: [
        'Cuando vayas a la planta de un tercero, lleva el contrato impreso y rayado. Es el criterio que las dos partes ya aceptaron. Si allí dice que ellos toman las muestras y tú haces el análisis, eso es lo que vas a comprobar.',
        'La norma exige que sea escrito y que deje claras las responsabilidades. Debe permitirte **auditar las instalaciones**. Debe decir quién compra, quién analiza, quién libera y quién muestrea [1]. Si falta algo de eso, tu primer hallazgo está en tu propio archivador. Es incómodo, y hay que escribirlo igual.',
        'Y está la frase que Piedad leyó tres veces esa noche. El contratista **no puede pasarle a un tercero ninguna parte del trabajo** sin que quien encargó lo evalúe y lo autorice antes [1]. Empacar es parte del trabajo. La norma no trae una excepción para favores ni para conocidos.',
        '¿Por qué tan estricta? Porque cada mano nueva es una casa que nadie visitó. En esa bodega podía haber otro ungüento en la mesa de al lado.',
      ],
    },
    {
      titulo: 'Un papel que se gana la confianza',
      parrafos: [
        'El certificado de análisis llega con sello, firma y números muy redondos. Tienta aceptarlo y ahorrarse el laboratorio. La norma lo permite, con una condición: que hayas establecido que ese proveedor es confiable. Pide hacerlo de dos maneras, y las dos. Se comprueban cada tanto sus resultados y **se audita en el sitio** [1]. Aquí la visita ya no es opcional.',
        'Hay algo que el certificado nunca reemplaza. La identidad del principio activo se comprueba con una muestra de **cada contenedor** [1]. El papel habla del lote que alguien analizó. No habla del tambor que tienes delante.',
        'La precaución viene de historias tristes. En Indonesia y Pakistán se encontraron barriles rotulados como propilenglicol que eran casi por completo etilenglicol, un tóxico [3]. El rótulo decía una cosa y el contenido era otra. Si alguien prueba un poco de cada barril, eso se descubre antes de fabricar.',
        'Cuando leas un certificado, busca siete datos: quién lo emite y dónde, quién firma, qué material es, qué lote, con qué métodos, qué resultados dio y en qué fecha [1]. Debe ser original, o llegar por un medio que asegure que es auténtico. Luego llama a quien lo emite y pregunta si ese documento salió de allí. Toma dos minutos.',
      ],
    },
    {
      titulo: 'Modales de visita',
      parrafos: [
        'En la planta de un tercero ves tus productos y, sin querer, los de otros. En un tablero pueden estar los nombres de los demás clientes. No los anotes, no los fotografíes y no los comentes de regreso. Mañana, quien visite esa planta verá tu nombre en el mismo tablero.',
        'Pero la confidencialidad no puede ser una puerta cerrada para todo. Si pides el registro de uso de una máquina, quizá te digan que contiene datos de otro cliente. Es razonable. Propón que tapen el nombre y te dejen ver las fechas, la limpieza y el tipo de producto. Lo que tú necesitas saber es **qué pasó antes de tu lote**.',
        'Pide los registros de tus lotes sin pena. Según la norma, los de fabricación, análisis y distribución, y las muestras de referencia, deben estar disponibles para quien encargó [1]. Escoge tú los lotes, y que alguno sea reciente.',
      ],
    },
    {
      titulo: 'La bodega de los conocidos',
      parrafos: [
        'Piedad viajó el jueves. No llegó con un discurso. Llegó con el contrato, la guía de transporte y una pregunta: «¿Me muestran todo lo que ha salido de acá desde septiembre?». De los 12.000 tubos del último despacho, 9.000 se habían empacado en la planta. Los otros 3.000, la cuarta parte, en la bodega.',
        'Fue hasta allá con el jefe de la planta. Era un sitio ordenado, con una mesa larga y dos señoras muy cuidadosas. No había registro de despeje de la mesa. Tampoco una cuenta de cuántas cajitas entraron y cuántas salieron. Esa semana también habían empacado muestras de una crema cosmética.',
        'Los 3.000 tubos quedaron separados en Ocaña y se revisaron uno por uno. No aparecieron mezclas. Aun así, nadie los liberó ese día. Faltó **evaluar y autorizar antes**, y la norma reserva la fabricación por contrato a quien tiene autorización para fabricar [1]. La bodega no la tenía. Qué hacer con esos tubos pasó a ser una decisión de calidad y de asuntos regulatorios, con todos los datos sobre la mesa. Haber tenido suerte no es un control.',
        'El jefe de la planta reconoció que nadie pensó en el contrato. Pensaron en cumplirle a ella con la fecha. Piedad reconoció lo suyo: en cuatro años no había vuelto, y nadie en su empresa miraba de dónde venía la carga. Acordaron tres cosas. Que cualquier cambio de sitio se avisa antes. Que la empresa revisa la guía de transporte en cada recepción. Y que ella vuelve en marzo, con la estuchadora ya reparada, para verla andar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Del contrato a la planta',
      alt: 'Seis requisitos del contrato de fabricación con su numeral y la forma de comprobarlos durante la visita.',
      columnas: ['Lo que pide la norma', 'Numeral', 'Cómo lo compruebas'],
      filas: [
        ['Contrato escrito con responsabilidades claras', '7.11', 'Lee quién compra, muestrea, analiza y libera. ¿Coincide con lo que hacen?'],
        ['Permiso para auditar la planta', '7.3', 'Busca la cláusula antes de pedir la cita'],
        ['Entregar toda la información necesaria', '7.6', 'Pide la fórmula y la especificación que ellos usan y mira si son las vigentes'],
        ['No pasar trabajo a terceros sin permiso', '7.9', 'Compara direcciones en guías de transporte y registros'],
        ['Registros y muestras disponibles', '7.16', 'Pide tú dos lotes y mide cuánto tardan'],
        ['Quién libera cada lote y cómo', '7.12', 'Sigue la firma del último lote despachado'],
      ],
      nota: 'Los numerales son del manual. En la guía de inspección, estos temas también están en el capítulo 7.',
      fuente: 'Resolución 1160 de 2016, Anexo 1 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Puedo aceptar este certificado?',
      alt: 'Tres preguntas para decidir si se acepta el certificado de análisis de un proveedor.',
      preguntas: [
        {
          pregunta: '¿Es auténtico y trae los siete datos?',
          respuestas: [
            { cuando: 'No', hacer: 'No lo uses. Pide el original y confirma con quien lo emite.', tono: 'alto' },
            { cuando: 'Sí', hacer: 'Pasa a mirar qué sabes del proveedor.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Has comprobado sus resultados y lo has auditado en su sitio?',
          respuestas: [
            { cuando: 'No', hacer: 'Haz tú el análisis completo mientras lo evalúas.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Puedes apoyarte en sus resultados.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Probaste la identidad en cada contenedor del principio activo?',
          respuestas: [
            { cuando: 'No', hacer: 'Falta un paso que el certificado no reemplaza.', tono: 'alto' },
            { cuando: 'Sí', hacer: 'Registra lo hecho y sigue con el resto de tu procedimiento.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Resume los numerales 17.15 y 17.17 del manual. No reemplaza la decisión de control de calidad.',
      fuente: 'Resolución 1160 de 2016, Anexo 1 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: '¿Qué tanto hay que mirar a cada quien?',
      alt: 'Tres tipos de proveedor con lo que está en juego y una forma posible de evaluarlos.',
      columnas: ['Qué te vende', 'Qué pasa si falla', 'Una forma de empezar'],
      filas: [
        ['Principio activo', 'La dosis o la seguridad de cada unidad', 'Visita al fabricante, análisis propios e historial'],
        ['Etiquetas y cajas impresas', 'Un producto con el nombre o la dosis de otro', 'Visita a la imprenta y revisión de cada entrega'],
        ['Cajas de cartón sin imprimir', 'Golpes y devoluciones', 'Cuestionario, muestras y seguimiento de quejas'],
      ],
      nota: 'Es un ejemplo de criterio, no una tabla de la norma. Un mal historial sube a cualquiera de nivel.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Cuando el cambio lo hizo un tercero',
      texto: 'Si descubres que tu producto pasó por un sitio que no evaluaste, separa primero y averigua después. Separar no es acusar. Es darse tiempo para saber qué pasó antes de que el medicamento llegue a alguien.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un vendedor nuevo ofrece un principio activo un 20 por ciento más barato y trae un certificado impecable. ¿Cuál es el primer paso?',
      opciones: [
        { texto: 'Comprar un lote pequeño y ver cómo sale.', correcta: false, retro: 'Ese lote también terminaría en un medicamento. La evaluación va antes de la compra.' },
        { texto: 'Averiguar quién lo fabrica y evaluarlo.', correcta: true, retro: 'El precio y el certificado son del vendedor. Lo que debes aprobar es al fabricante, con su historial y según lo delicado del material.' },
        { texto: 'Pedirle una carta donde garantice la calidad.', correcta: false, retro: 'Una carta agrega otra promesa. Todavía no has comprobado nada.' },
      ],
    },
    {
      despuesDe: 3, objetivo: [1, 3],
      pregunta: 'La planta que te fabrica dice: «Los análisis los mandamos a un laboratorio amigo. Son muy buenos». ¿Qué revisas primero?',
      opciones: [
        { texto: 'Si lo evaluaste y autorizaste antes de que empezaran.', correcta: true, retro: 'Analizar también es parte del trabajo encargado. Puede ser un gran laboratorio, y aun así hacía falta tu evaluación previa.' },
        { texto: 'Si los precios de ese laboratorio son razonables.', correcta: false, retro: 'Eso interesa a compras. No contesta si alguien comprobó que son competentes.' },
        { texto: 'Si los resultados de tus lotes salieron conformes.', correcta: false, retro: 'Es útil saberlo después. Pero un resultado conforme de un laboratorio que nadie evaluó vale poco.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Aprende a leer un análisis', texto: 'Un certificado se entiende mejor cuando sabes cómo se hacen los ensayos. Eso enseña el Curso de Control de Calidad de Medicamentos.', boton: 'Ver el curso', ruta: '/curso-de-control-de-calidad-de-medicamentos' },
    { titulo: 'Repasa la parte legal', texto: 'Registro sanitario, titular, fabricante: las palabras del contrato vienen de ahí. Mira cuánto dominas.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Seis horas en una imprenta',
    enunciado: 'Piedad va a visitar por primera vez la imprenta que hace las cajitas y las etiquetas del ungüento. Tiene seis horas. La imprenta trabaja para otras nueve empresas y es la primera vez que un cliente la audita. ¿En qué usa el tiempo?',
    pasos: [
      { titulo: 'Preguntar qué puede salir mal', accion: 'Escribe: «Que una etiqueta de otro cliente termine en mi rollo».', porque: 'Es el daño más grave que puede causar una imprenta. Todo lo demás se ordena detrás.' },
      { titulo: 'Dar el tiempo mayor a ese riesgo', accion: 'Dedica 150 minutos al piso: cambio de trabajo entre un cliente y otro, corte, conteo y sobrantes.', porque: 'Ahí se juntan etiquetas de empresas distintas.' },
      { titulo: 'Seguir una entrega propia', accion: 'Usa 90 minutos en su último pedido: archivo aprobado, prueba de color, cantidad impresa, entregada y destruida.', porque: 'Son sus datos. No necesita ver los de nadie más.' },
      { titulo: 'Mirar cómo se guardan los archivos', accion: 'Una hora para ver quién puede cambiar un arte y cómo se retira la versión vieja.', porque: 'Una versión vieja bien impresa sigue siendo un error.' },
      { titulo: 'Dejar aire', accion: 'Media hora para la apertura y media para el cierre.', porque: 'Suma: 150, 90, 60, 30 y 30 dan los 360 minutos.' },
    ],
    conclusion: 'Encontró que los sobrantes de todos los clientes iban a la misma caneca, sin contar. Quedaron en separarlos y destruirlos con registro. La imprenta lo aplicó para los diez.',
  },
  practica: {
    titulo: 'Lee este contrato', objetivo: [1, 3],
    enunciado: 'Una empresa encarga la fabricación de unas tabletas. El contrato tiene dos páginas. Dice el precio, la cantidad mensual y que «el fabricante garantiza la calidad». No dice nada de visitas. Sobre las materias primas dice que «las suministrará cualquiera de las partes».',
    preguntas: [
      '¿Qué tres cosas faltan o están mal, según la norma?',
      '¿A quién le corresponde el hallazgo?',
      'Reescribe la frase de las materias primas.',
    ],
    pistas: [
      'Piensa en auditar, en repartir tareas y en liberar.',
      '¿Quién firmó el contrato?',
      'Una responsabilidad con dos dueños no tiene ninguno.',
    ],
    solucion: [
      '**Falta el permiso para auditar** la planta, que el contrato debe dar. **Falta decir** quién compra, analiza, muestrea y libera. **Falta explicar** cómo se aprueba la salida de cada lote.',
      '**A las dos empresas.** Quien encarga no debió firmarlo así. «Garantiza la calidad» suena bien y no reparte ninguna tarea.',
      '**Una versión posible:** «El fabricante compra el principio activo solo a los fabricantes aprobados por el contratante, comprueba la identidad en cada contenedor y conserva los registros a su disposición».',
    ],
  },
  caso: {
    titulo: 'La puerta del cuarto 6', objetivo: [3, 4],
    contexto: 'Durante la visita, Piedad pide ver el cuarto donde se pesó su último lote. El jefe de planta se incomoda: «Ahí no puede entrar. Hoy estamos pesando para otro cliente, y eso es confidencial».',
    pregunta: '¿Qué responde ella?',
    opciones: [
      { texto: 'Que entonces suspende la visita y termina el contrato.', correcta: false, retro: 'La razón que le dieron es válida para hoy. Romper el contrato por eso es desmedido.' },
      { texto: 'Que confía en él y que con el registro le basta.', correcta: false, retro: 'El registro ayuda, pero no muestra el cuarto. Se iría sin ver uno de los puntos más delicados.' },
      { texto: 'Que espera a que terminen, y pide el registro con el nombre tapado.', correcta: true, retro: 'Respeta al otro cliente y conserva su derecho a auditar. De paso podrá ver cómo limpian el cuarto entre un producto y otro.' },
      { texto: 'Que le diga quién es el cliente, para saber si hay riesgo.', correcta: false, retro: 'No necesita el nombre. Le sirve saber qué tipo de producto es y cómo se limpia después.' },
    ],
  },
  errores: [
    { error: 'Creer que con el contrato firmado la calidad ya es asunto de la otra planta.', correccion: 'Quien encarga conserva la responsabilidad última [2]. Debe evaluar, informar y verificar.' },
    { error: 'Aprobar al vendedor sin saber quién fabrica.', correccion: 'Averigua el fabricante de cada lote. La norma habla de fabricantes aprobados [1].' },
    { error: 'Aceptar certificados de alguien que nunca se ha visitado.', correccion: 'Para dejar de hacer los análisis hay que comprobar sus resultados cada tanto y auditar en el sitio [1].' },
    { error: 'Enviar el cuestionario una vez y olvidarse.', correccion: 'Las empresas cambian de máquina, de dueño y de bodega. Define cada cuánto se vuelve a mirar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Otra planta fabrica tu producto. ¿Quién responde por su calidad?', respuesta: 'Tu empresa conserva la responsabilidad última. El contratista responde por lo que el contrato le asigna.' },
    { objetivo: 2, pregunta: '¿Cuándo se evalúa a un proveedor?', respuesta: 'Antes de aprobarlo. Se miran su historial y la naturaleza de lo que vende. Después se sigue evaluando.' },
    { objetivo: 3, pregunta: '¿Puede el contratista pedirle a un tercero que empaque?', respuesta: 'Solo si quien encargó lo evaluó y lo autorizó antes.' },
    { objetivo: 4, pregunta: '¿Qué prueba no reemplaza ningún certificado?', respuesta: 'La identidad del principio activo, con una muestra de cada contenedor.' },
    { objetivo: 4, pregunta: '¿Qué dos cosas hacen confiable el certificado de un proveedor?', respuesta: 'Comprobar cada tanto sus resultados y auditarlo en su sitio.' },
  ],
  resumen: [
    'Puedes encargar el trabajo. **La responsabilidad última se queda contigo** [2].',
    'Evalúa **antes** de aprobar, y averigua quién fabrica de verdad [1].',
    'El contrato es tu criterio: permiso para auditar, tareas repartidas y **nada de terceros sin autorización** [1].',
    'Un certificado se acepta cuando el proveedor ya se ganó la confianza. La identidad se prueba **en cada contenedor** [1].',
    'Cuida los datos de los demás clientes como quieres que cuiden los tuyos.',
  ],
  referencias: [
    F.R1160('Anexo 1, numerales 7.1 a 7.17, 8.7 a 8.9, 14.8, 17.15 y 17.17; Anexo 3, numerales 8.10 a 8.13'),
    F.Q10('Sección 2.7'),
    F.ARMAN,
    F.TSOSIE,
  ],
  keywords: [
    'auditoría a proveedores farmacéuticos', 'fabricación por contrato', 'maquila de medicamentos', 'calificación de proveedores BPM',
    'certificado de análisis', 'contrato de fabricación Resolución 1160', 'subcontratación farmacéutica', 'evaluación de proveedores de materias primas',
  ],
};
