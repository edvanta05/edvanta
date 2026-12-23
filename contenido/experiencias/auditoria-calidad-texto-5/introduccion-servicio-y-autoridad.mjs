/**
 * Clase 27. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Decreto 780 de 2016, arts. 2.5.3.10.11, 2.5.3.10.23 y 2.5.3.10.28; Resolución 1403,
 * arts. 22 y 23; Resolución 1229 de 2013, arts. 5 a 11; Resolución 444 de 2008, articulado; Decreto 335
 * de 2022. Trap 2016, Yong 2015 y Parramon-Teixido 2025: resumen, figura usada y su leyenda.
 *
 * Trap 2016 no encontró diferencia en la certificación (57,1 % frente a 60,5 %) y sí en el número de
 * indicadores fallados (9 frente a 13). La clase da los dos datos.
 *
 * La clase 6 ya explica los conceptos del acta y las medidas sanitarias: aquí no se repiten.
 * El caso de Pamplona es inventado.
 */
import { D780, R1403, R444, R1229, OMSINFORME, TRAP, YONG, PARRAMON, revista } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: auditar el servicio farmacéutico y prepararse para la autoridad',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida a la última unidad del Curso de Auditoría de Calidad Farmacéutica. Hasta aquí has sido tú quien pregunta. Ahora la visita también puede llegar a tu puerta. En los próximos minutos vas a ordenar quién puede tocar, qué viene a mirar cada quien y qué puedes encontrar tú antes que ellos. Hoy necesitas algo para anotar tres columnas.' },
  objetivo: 'El objetivo de esta clase es que sepas qué autoridad mira cada parte de un servicio farmacéutico, y que uses tu auditoría interna para llegar primero a lo que ellas van a encontrar.',
  gancho: {
    titulo: 'Tres correos en una semana',
    texto: 'Otilia dirige la farmacia de un hospital de Pamplona. El lunes le escribe la secretaría de salud del departamento: van a verificar las condiciones de habilitación. El miércoles, el INVIMA confirma la visita a la central donde preparan las nutriciones para los recién nacidos. El viernes, la Superintendencia Nacional de Salud pide explicaciones por la queja de una señora que volvió tres veces por el mismo medicamento. Otilia abre un archivo, escribe «Lista para la visita» y lo imprime tres veces. En la segunda página se da cuenta de que algo no cuadra.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'En una sala de juntas, varias personas con bata, uniforme y ropa de oficina escuchan a una mujer que señala una pantalla con gráficas.',
      pie: 'Una visita de la autoridad se prepara entre áreas. La farmacia responde por el medicamento, pero la planta eléctrica, el contrato y la fórmula están en otras manos.',
    },
    revista('cuarto-de-fabricacion-dentro-de-un-hospital', 2,
      'Dos fotos de un cuarto de fabricación dentro de la farmacia de un hospital. A la izquierda, un equipo sobre una mesa de acero. A la derecha, el pasillo con paredes lisas y una puerta azul.',
      'Este cuarto con reglas de fábrica está dentro de la farmacia de un hospital, en España. A la izquierda, un equipo que imprime medicamentos por capas. A la derecha, el pasillo que lleva a él. La puerta marca una frontera: de un lado se dispensa, del otro se elabora, y las reglas cambian. No es un modelo de lo que pide la norma colombiana [5].'),
    revista('blister-falso-junto-al-autentico', 3,
      'Dos blísteres de un medicamento para la malaria. A la izquierda el falso y a la derecha el auténtico, casi iguales. Abajo, el mismo carácter chino ampliado: en el falso está mal escrito.',
      'A la izquierda, un blíster falso de un medicamento para la malaria. A la derecha, el auténtico. Mira los dos detalles de abajo: es el mismo carácter chino, y en el falso está mal escrito. Lo encontraron autoridades de medicamentos, aduanas y policías de varios países de Asia que buscaron juntas [6].'),
  ],
  activacion: [
    {
      pregunta: 'Los tres correos de Otilia vienen de entidades del sector salud. ¿Le sirve la misma lista para las tres?',
      respuesta: 'Muy poco. Una mira si el servicio reúne las condiciones para funcionar. Otra, si lo que se prepara adentro está bien elaborado. La tercera, si la persona recibió lo que necesitaba. Son tres preguntas distintas sobre la misma farmacia.',
    },
    {
      pregunta: 'Si la autoridad va a venir de todas maneras, ¿para qué auditar antes?',
      respuesta: 'Porque lo que tú encuentras el martes lo puedes corregir el miércoles. Lo que encuentra la autoridad ya queda en un acta. Y mientras tanto hay pacientes que no pueden esperar a ninguna de las dos.',
    },
  ],
  objetivos: [
    'Distinguir qué revisan la secretaría de salud, el INVIMA y la Superintendencia en un servicio farmacéutico.',
    'Diferenciar una auditoría interna de una inspección por su propósito y sus consecuencias.',
    'Separar lo que es obligación, recomendación y práctica propia en una lista de preparación.',
    'Usar las tres etapas de una inspección para decidir qué revisar primero.',
  ],
  conceptos: [
    { icono: 'Building2', termino: 'Entidad territorial de salud', definicion: 'La secretaría o instituto de salud del departamento, distrito o municipio. Habilita los servicios de salud y autoriza las droguerías de su territorio [1].' },
    { icono: 'Landmark', termino: 'Superintendencia Nacional de Salud', definicion: 'Entidad que vigila, entre otras cosas, las fallas del servicio que reciben las personas en las instituciones de salud [1].' },
    { icono: 'Stamp', termino: 'Buenas prácticas de elaboración', definicion: 'Reglas para preparar, mezclar, ajustar dosis o reempacar medicamentos dentro de un servicio farmacéutico. Las certifica el INVIMA [1,2].' },
    { icono: 'Scale', termino: 'Enfoque de riesgo', definicion: 'Dedicar más inspección a lo que más daño puede causar, en lugar de repartirla por igual [3].' },
  ],
  mapa: {
    centro: 'Quién puede tocar la puerta',
    ramas: [
      { titulo: 'Secretaría de salud', icono: 'Building2', nodos: ['Condiciones para funcionar', 'Droguerías e inyectología', 'Contratistas'] },
      { titulo: 'INVIMA', icono: 'Stamp', nodos: ['Lo que se prepara', 'Lo que se reempaca', 'El medicamento mismo'] },
      { titulo: 'Superintendencia', icono: 'Landmark', nodos: ['Fallas del servicio', 'Quejas de las personas'] },
      { titulo: 'Tú', icono: 'UserCheck', nodos: ['Llegas primero', 'Corriges hoy', 'No sancionas'] },
      { titulo: 'La lista', icono: 'ClipboardList', nodos: ['Obligación', 'Recomendación', 'Práctica propia'] },
    ],
  },
  secciones: [
    {
      titulo: 'La misma farmacia, tres preguntas',
      parrafos: [
        'Otilia había puesto en su lista el título del director, la temperatura de la nevera y la limpieza de la campana. Todo eso importa. Pero no todo le importa a la misma persona, y ahí estaba el enredo.',
        'Empecemos por el correo del lunes. A la **secretaría de salud** le toca la puerta de entrada. Verifica que el servicio tenga las condiciones para funcionar: quién lo dirige, qué áreas hay, con qué equipos y con qué procesos. Eso se llama habilitación, y autoriza casi todo lo que hace la farmacia [1].',
        '¿Por qué casi? Porque hay procesos que piden otro permiso. Preparar una nutrición que va directo a la vena, ajustar la dosis de un medicamento para el cáncer o sacar tabletas de su blíster para volverlas a empacar. Para eso el **INVIMA** certifica las buenas prácticas de elaboración [1,2]. Es el correo del miércoles.',
        'El del viernes viene de otro lado. La **Superintendencia Nacional de Salud** se ocupa de las fallas del servicio [1]. Aquí el protagonista no es un equipo ni un papel. Es la señora que volvió tres veces. ¿Qué necesitaba, cuándo lo pidió y cuándo se lo entregaron? Esas tres fechas pesan más que cualquier manual.',
        'El decreto que regula el servicio farmacéutico las nombra a las tres juntas y le deja a cada una su campo [4]. Otilia borró el título de su archivo y dibujó tres columnas.',
      ],
    },
    {
      titulo: 'Cruzar una puerta cambia las reglas',
      parrafos: [
        'En ese hospital, la central de nutriciones está al fondo del pasillo. De este lado de la puerta se reciben y se entregan medicamentos ya hechos. Del otro lado se hace uno nuevo, para un bebé con nombre propio.',
        'Por eso el criterio cambia. Para entregar basta con cumplir el modelo del servicio farmacéutico. Para elaborar hay un instrumento de verificación propio y obligatorio, con preguntas calificadas como críticas, mayores y menores. Quien pide la certificación debe llenarlo antes de la visita [2].',
        'Hay un dato que sorprende a mucha gente. El certificado de elaboración vale cinco años, pero no significa cinco años sin visitas. La norma dice que el INVIMA hará **al menos una al año** [2]. Otilia creía que la próxima era en 2029.',
        'Otra puerta parecida se cruza sin darse cuenta. Si el hospital contrata a un tercero para preparar las mezclas, la preparación sale del edificio. La responsabilidad no. La norma pide que el contratista tenga su certificado, y las dos instituciones responden juntas ante quien recibe el medicamento [4].',
      ],
    },
    {
      titulo: 'Lo que ellos pueden y tú no',
      parrafos: [
        'Una auditoría interna y una inspección se parecen por fuera. Alguien llega con una lista, camina, pregunta y escribe. La diferencia está en lo que pasa después.',
        'Tu informe va para la dirección del hospital y termina en una corrección. El del inspector va para el Estado y puede terminar en una medida o en una sanción. Tú puedes proponer cómo arreglar algo. El inspector verifica y decide, y no tiene por qué darte la solución.',
        'Hay otra diferencia que se nota en la conversación. Delante de un compañero de calidad, una auxiliar cuenta que a veces se salta un paso cuando hay fila. Delante de un inspector, probablemente no. Esa franqueza es tuya mientras la cuides. Si la usas para castigar, la próxima vez tampoco te lo cuentan a ti.',
        'También ve cosas que tú no alcanzas. Un hospital mira sus propias cajas. Una autoridad puede comparar las de todo el país y las de sus vecinos. Fue así como un grupo de autoridades de Asia encontró blísteres falsos casi idénticos al original [6]. El error estaba en un trazo de un carácter.',
        'Hay algo que sí está en tus manos y no en las de ellos: **la fecha**. Tú puedes entrar un domingo, volver el martes y pasar otra vez en ocho días. Ellos vienen cuando pueden. Tus pacientes están todos los días.',
      ],
    },
    {
      titulo: 'Piensa como piensa una inspección',
      parrafos: [
        'Colombia tiene un modelo que ordena el trabajo de inspección, y conviene conocerlo. Dice que una visita tiene tres etapas. Primero se prepara, y eso incluye averiguar los **antecedentes** del sitio. Luego se inspecciona allí mismo, y se pueden tomar muestras. Al final se evalúa y se emite un concepto [3].',
        'Detente en la primera. Antes de llegar, el inspector ya pudo leer tu acta anterior, las quejas y las alertas. ¿Qué diría de ti esa carpeta? Otilia buscó la suya. En el acta de hace dos años había tres compromisos. Uno, el de la planta eléctrica, seguía abierto.',
        'Ese es el mejor punto de partida para una auditoría de preparación. Primero, lo que ya te dijeron. Después, lo que más daño puede hacer. Y al final, lo demás. El modelo del país también se apoya en el riesgo y pide decidir con **evidencia objetiva** [3]. Tu auditoría puede hablar el mismo idioma.',
        '¿Sirve prepararse así? En Uganda compararon centros públicos que habían recibido supervisión con otros que no. Cuando llegó la autoridad, los supervisados fallaron en promedio 9 indicadores y los otros 13. Pero a la hora de certificarse, casi no hubo diferencia: 57 de cada 100 frente a unos 60 [7]. Mejorar en general no basta. Hay que resolver lo que impide pasar.',
      ],
    },
    {
      titulo: 'Tres colores para una lista honesta',
      parrafos: [
        'Faltaba lo más difícil. En internet, Otilia encontró una lista de ciento veinte puntos «que exige el INVIMA». Pedía, por ejemplo, una carpeta blanca para cada procedimiento. ¿Quién exige eso? Nadie. Lo hizo así una clínica, le fue bien y la lista empezó a viajar.',
        'Entonces tomó tres resaltadores. Con verde marcó la **obligación**, lo que está en una norma colombiana vigente y tiene artículo. Con amarillo, la **recomendación**, lo que aconseja una guía seria, como las de la Organización Mundial de la Salud. Con azul, la **práctica propia**, lo que le sirve a su hospital y se puede cambiar mañana.',
        'Un ejemplo de cada una. El sistema de gestión de la calidad del servicio farmacéutico va en verde, porque el decreto lo pide [4]. Escribir cada hallazgo con el requisito, la evidencia y la falla va en amarillo, porque así lo aconseja una guía de la Organización Mundial de la Salud [8]. Revisar la nevera los martes va en azul. Es un buen día, pero nadie lo ordenó.',
        'La regla es sencilla. Si no encuentras el artículo, no puede ir en verde. De los ciento veinte puntos, a su farmacia le quedaron treinta y uno en verde. Son números de este caso, no una meta.',
        'Lo verde se corrige primero y no se negocia. Lo amarillo se discute. Lo azul se hace si ayuda, y nadie puede reclamarte por no tenerlo.',
        'Con esas dos ideas, las columnas y los colores, Otilia rehízo su plan. A la secretaría le preparó las condiciones y el compromiso abierto de la planta eléctrica. A la central de nutriciones le llenó el instrumento con quienes trabajan adentro. A la señora de las tres vueltas la llamó ese mismo viernes. El medicamento estaba en otra sede desde el miércoles, y nadie le había avisado.',
        'Esta unidad sigue ese recorrido. Vas a auditar un hospital, luego una droguería, después vas a preparar una visita, a vivirla y a responderla. Al final harás un simulacro completo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los tres correos de Otilia, en columnas',
      alt: 'Tabla que compara tres autoridades: la secretaría de salud mira condiciones para funcionar, el INVIMA lo que se elabora y la Superintendencia las fallas del servicio.',
      columnas: ['Autoridad', 'Su pregunta', 'Dónde va a mirar', 'Cómo llegas primero'],
      filas: [
        ['Secretaría de salud', '¿Reúne las condiciones para funcionar?', 'Dirección, áreas, dotación, procesos y contratos', 'Recorre el servicio con la norma abierta'],
        ['INVIMA', '¿Lo que se prepara aquí está bien elaborado?', 'Central de mezclas, nutriciones, reempaque', 'Llena el instrumento con quien trabaja adentro'],
        ['Superintendencia', '¿La persona recibió lo que necesitaba?', 'Quejas, pendientes y demoras', 'Sigue una queja desde el primer día'],
      ],
      nota: 'La última columna es una propuesta nuestra. Estas entidades tienen más funciones que las de esta tabla.',
      fuente: 'Decreto 780 de 2016, artículo 2.5.3.10.28, y Resolución 1403 de 2007, artículos 22 y 23 [1,4].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '1 al año',
      titulo: 'Un certificado vigente también recibe visitas',
      texto: 'El certificado de buenas prácticas de elaboración dura cinco años. En ese tiempo, la norma prevé por lo menos una visita anual del INVIMA [2].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Las tres etapas de una inspección, y tu oportunidad en cada una',
      alt: 'Línea de tiempo con tres etapas: antes de llegar se leen los antecedentes, en el sitio se observa y se pueden tomar muestras, y al final se emite el concepto. En cada una hay algo que puedes adelantar.',
      hitos: [
        { cuando: 'Antes de llegar', titulo: 'Preparación', texto: 'El inspector averigua antecedentes. Tú: relee tu última acta y cierra lo pendiente.', tono: 'alerta' },
        { cuando: 'En el sitio', titulo: 'Inspección', texto: 'Observa, pregunta y puede tomar muestras. Tú: camina el mismo recorrido con ojos ajenos.', tono: 'normal' },
        { cuando: 'Al final', titulo: 'Evaluación y concepto', texto: 'Decide con evidencia objetiva. Tú: ten a la mano la prueba de lo que afirmas.', tono: 'alto' },
      ],
      fuente: 'Etapas: Resolución 1229 de 2013, artículo 11 [3]. Los consejos son nuestros.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: '¿Cuántos indicadores fallaban cuando llegó la autoridad?',
      alt: 'Dos barras. Los centros que habían recibido supervisión fallaron en promedio nueve indicadores. Los que no, trece.',
      eje: 'Indicadores incumplidos en promedio, de 67 revisados',
      barras: [
        { etiqueta: 'Con supervisión previa', valor: 9, rotulo: '9', tono: 'bien' },
        { etiqueta: 'Sin supervisión previa', valor: 13, rotulo: '13', tono: 'alto' },
      ],
      nota: 'Eran 417 centros con supervisión y solo 38 sin ella. La proporción que logró la certificación fue parecida en los dos grupos.',
      fuente: 'Trap y colaboradores, 2016, primeras inspecciones a farmacias públicas de Uganda [7].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una clínica reempaca tabletas en dosis individuales para sus pacientes hospitalizados. Ya está habilitada. ¿Qué le falta comprobar?',
      opciones: [
        { texto: 'Nada más: la habilitación autoriza todos los procesos de la farmacia.', correcta: false, retro: 'Autoriza casi todos. Quedan por fuera los que necesitan certificación del INVIMA, y reempacar es uno de ellos.' },
        { texto: 'Que ese proceso tenga certificado vigente de buenas prácticas de elaboración.', correcta: true, retro: 'Así es. Sacar la tableta de su empaque y volverla a empacar ya es elaborar, y se rige por otro permiso.' },
        { texto: 'Que la Superintendencia haya aprobado el tipo de empaque que utilizan.', correcta: false, retro: 'La Superintendencia se ocupa de las fallas del servicio que reciben las personas, no de aprobar empaques.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Tienes dos semanas y una lista larga. ¿Por dónde empiezas?',
      opciones: [
        { texto: 'Por la primera hoja de la lista, para no saltarse ningún punto.', correcta: false, retro: 'Es ordenado, pero gastas los primeros días en lo que quedó de primero, no en lo que importa más.' },
        { texto: 'Por lo más fácil de arreglar, para llegar con muchos puntos cerrados.', correcta: false, retro: 'Se siente bien y puede dejar intacto lo grave. En Uganda, tener menos fallas no se tradujo en más certificados.' },
        { texto: 'Por los compromisos de la última acta que sigan abiertos.', correcta: true, retro: 'Correcto. Es lo primero que puede leer quien viene. Después sigues con lo que más daño puede causar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa cómo se conduce una auditoría', texto: 'Si hace rato no haces una, este artículo te recuerda los pasos antes de seguir con el hospital y la droguería.', boton: 'Repasar los pasos', ruta: '/articulos/que-es-una-auditoria-y-como-se-realiza' },
    { titulo: 'Pon a prueba lo regulatorio', texto: 'Resuelve el examen de asuntos regulatorios y fíjate en cuáles preguntas dudas de quién vigila qué.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Cuatro puntos de una lista ajena',
    enunciado: 'Otilia toma cuatro renglones de la lista de internet y les busca color. Uno: «El servicio debe tener un sistema de gestión de la calidad». Dos: «Cada procedimiento va en carpeta blanca». Tres: «Las mezclas contratadas afuera necesitan certificado de quien las prepara». Cuatro: «Cada hallazgo debe decir si falló el sistema o si alguien no lo siguió».',
    pasos: [
      { titulo: 'Buscar el artículo', accion: 'Encuentra el sistema de gestión y el certificado del contratista en el decreto. Los marca en verde y escribe el artículo al lado.', porque: 'El verde necesita una dirección exacta. Sin ella, es una creencia [4].' },
      { titulo: 'Buscar la guía', accion: 'El cuarto punto lo sugiere una guía de la Organización Mundial de la Salud para informes de inspección [8]. Lo marca en amarillo.', porque: 'Es un buen consejo, dirigido a inspectores. Ninguna norma del servicio farmacéutico lo obliga.' },
      { titulo: 'Preguntar para qué sirve lo que queda', accion: 'La carpeta blanca no aparece en ninguna parte. Pregunta en la farmacia si les ayudaría a encontrar los documentos.', porque: 'Una práctica propia se conserva por útil, no por miedo.' },
      { titulo: 'Decidir', accion: 'Deja dos verdes, un amarillo y tacha la carpeta. Los procedimientos están en el computador de cada área.', porque: 'Quitar un punto inútil libera tiempo para uno que protege a alguien.' },
    ],
    conclusion: 'Cuatro renglones, dos obligaciones. Cuando alguien le pregunte «¿y eso quién lo pide?», Otilia va a tener respuesta en las dos.',
  },
  practica: {
    titulo: 'Reparte cinco situaciones', objetivo: [1, 3],
    enunciado: 'En la misma clínica pasan cinco cosas. Uno: la droguería de la esquina, que es de la clínica, aplica inyecciones. Dos: un señor lleva doce días esperando su anticoagulante. Tres: van a empezar a preparar quimioterapia. Cuatro: el servicio farmacéutico se trasladó a otro piso. Cinco: alguien propone que todas las hojas lleven el escudo nuevo.',
    preguntas: [
      '¿A qué autoridad le interesa más cada una de las cuatro primeras?',
      '¿Cuál atiendes hoy, sin esperar ninguna visita?',
      '¿De qué color es la quinta?',
    ],
    pistas: [
      'Pregúntate si se trata de permiso para funcionar, de algo que se elabora o de alguien que no recibió.',
      'Busca la situación en la que una persona puede estar en peligro esta noche.',
      '¿Hay algún artículo que lo pida?',
    ],
    solucion: [
      '**Uno y cuatro, la secretaría de salud.** La inyectología en droguerías y las condiciones del servicio están en su campo. **Dos, la Superintendencia**, por ser una falla del servicio. **Tres, el INVIMA**, porque preparar quimioterapia necesita su certificación.',
      '**La dos.** Doce días sin un anticoagulante pueden terminar en un trombo. Se llama a la persona y a quien formuló, y luego se investiga por qué pasó.',
      '**Azul.** Es una decisión de la clínica. No hay que presentarla como exigencia de nadie.',
    ],
  },
  caso: {
    titulo: 'La central que ya funciona', objetivo: 1,
    contexto: 'El gerente llama a Otilia: «El contratista que prepara las mezclas nos cobra mucho. En la farmacia tenemos una campana nueva y dos personas entrenadas. Empecemos el lunes, y el certificado lo pedimos cuando venga la secretaría a la habilitación». La campana, en efecto, está calificada y funciona bien.',
    pregunta: '¿Qué le responde Otilia?',
    opciones: [
      { texto: 'Que sí, porque el equipo está calificado y las personas saben hacerlo.', correcta: false, retro: 'Un equipo bueno es una parte. La norma pide el certificado del INVIMA para ese proceso, y no lo reemplaza la campana.' },
      { texto: 'Que sí, si primero avisan a la secretaría para que lo incluya en la habilitación.', correcta: false, retro: 'La secretaría habilita el servicio. La elaboración de mezclas la certifica otra entidad.' },
      { texto: 'Que no todavía: primero el instrumento lleno, la visita del INVIMA y el certificado.', correcta: true, retro: 'Eso es. Mientras llega, siguen con un contratista que sí lo tenga. Ella puede empezar hoy a llenar el instrumento y ver qué falta.' },
      { texto: 'Que no, porque un hospital de ese tamaño no puede preparar sus propias mezclas.', correcta: false, retro: 'Sí puede. Lo que necesita es demostrar que las elabora bien y obtener la certificación.' },
    ],
  },
  errores: [
    { error: 'Usar una sola lista para todas las autoridades.', correccion: 'Cada una hace una pregunta distinta. Empieza por escribir la pregunta y luego lo que la contesta [1,4].' },
    { error: 'Creer que la habilitación cubre las mezclas y el reempaque.', correccion: 'Esos procesos necesitan además el certificado de buenas prácticas de elaboración [1,2].' },
    { error: 'Decir «lo exige el INVIMA» sin tener el artículo.', correccion: 'Búscalo. Si no aparece, es una recomendación o una costumbre, y hay que llamarla así.' },
    { error: 'Pensar que contratar las mezclas afuera traslada la responsabilidad.', correccion: 'Las dos instituciones responden. Pide el certificado y audita a quien contratas [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Quién habilita un servicio farmacéutico y quién certifica sus mezclas?', respuesta: 'Lo habilita la entidad territorial de salud. Las mezclas las certifica el INVIMA, con las buenas prácticas de elaboración.' },
    { objetivo: 1, pregunta: '¿Qué mira la Superintendencia cuando alguien se queja?', respuesta: 'La falla del servicio: qué necesitaba la persona, qué recibió y cuándo.' },
    { objetivo: 2, pregunta: '¿Cuál es la gran ventaja de una auditoría interna sobre una inspección?', respuesta: 'La fecha. Puedes ir cuando quieras, volver a los ocho días y corregir antes de que alguien salga lastimado.' },
    { objetivo: 3, pregunta: '¿Qué necesita un punto de la lista para llamarse obligación?', respuesta: 'Una norma colombiana vigente y el artículo que lo pide.' },
    { objetivo: 4, pregunta: '¿Qué puede haber leído el inspector antes de llegar?', respuesta: 'Los antecedentes del sitio: el acta anterior, las quejas y las alertas. Por eso empiezas por ahí.' },
  ],
  resumen: [
    'La **secretaría de salud** mira las condiciones para funcionar, el **INVIMA** lo que se elabora y la **Superintendencia** las fallas del servicio [1,4].',
    'La habilitación **no cubre** las mezclas ni el reempaque. Esos procesos llevan su propio certificado [1,2].',
    'Una inspección empieza antes de la visita, con los **antecedentes**. Tu auditoría puede empezar en el mismo lugar [3].',
    'Marca cada punto como **obligación, recomendación o práctica propia**, y corrige primero la obligación.',
  ],
  referencias: [
    R1403('Artículos 22 y 23'),
    R444('Artículos 1 a 4 e instrumento de verificación'),
    R1229('Artículos 5 a 11'),
    D780('Artículos 2.5.3.10.11, 2.5.3.10.12, 2.5.3.10.23 y 2.5.3.10.28'),
    PARRAMON,
    YONG,
    TRAP,
    OMSINFORME('Secciones 4.6 y 4.7'),
  ],
  keywords: [
    'inspección servicio farmacéutico', 'secretaría de salud habilitación farmacia', 'INVIMA buenas prácticas de elaboración', 'Superintendencia Nacional de Salud medicamentos',
    'auditoría interna servicio farmacéutico', 'inspección vigilancia y control', 'Resolución 444 de 2008', 'Resolución 1229 de 2013',
  ],
};
