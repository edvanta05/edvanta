/**
 * Lo que vuelve operativa cada clase de la unidad: el procedimiento con la
 * evidencia de cada paso, la matriz diligenciada con el caso de la clase y la
 * misma matriz en Excel (scripts/matrices/gestion-calidad-4.py).
 *
 * Las exigencias legales son las que ya cita la lectura. Los plazos, límites
 * y reglas de parada son de esta clase y la nota de cada tabla lo dice.
 */
const p = (titulo, icono, detalle, evidencia) => ({ titulo, icono, detalle, evidencia });
const excel = (archivo, titulo, texto) => [{ titulo, texto, archivo: `/descargas/calidad/${archivo}.xlsx` }];

export const PROCEDIMIENTOS = [
  {
    proceso: {
      titulo: 'Procedimiento: seguir un lote de principio a fin',
      intro: 'Úsalo cuando todas las áreas cumplen y el producto igual llega tarde. Basta el registro de un lote para empezar.',
      pasos: [
        p('Escoge un lote y su registro', 'FileSearch', 'Uno ya liberado, del producto que más se demora. El registro ya tiene las fechas: solo hay que leerlo de corrido.', 'Número de lote y copia del registro'),
        p('Anota cuándo entró y cuándo salió', 'CalendarClock', 'Una fila por paso, con la fecha de entrada y la de salida. Si falta una fecha, escríbelo: ese vacío también es un dato.', 'Tabla con dos fechas por paso'),
        p('Separa el trabajo de la espera', 'Timer', 'Trabajo es lo que pasa dentro del paso. Espera es lo que pasa antes de que empiece.', 'Días de trabajo y días de espera, sumados'),
        p('Busca la espera más larga', 'Search', 'Pregunta por qué ocurrió y quién respondía por ese material mientras estaba quieto.', 'Motivo escrito y nombre, o «nadie»'),
        p('Revisa si se repite', 'Repeat', 'Haz la misma cuenta en diez lotes, antes de pedir una compra. Un lote cuenta una historia; varios muestran una regla.', 'Diez lotes con su espera mayor y su motivo'),
        p('Lleva la entrega a quien decide', 'Signature', 'Propón quién responde por el recorrido entero, qué puede cambiar y con qué número se sabrá si sirvió.', 'Decisión con nombre, fecha e indicador'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'La hoja de Eliana: 26 días, paso por paso',
      alt: 'El lote tuvo nueve días de trabajo y diecisiete de espera. La espera más larga, de cinco días, fue antes de comprimir.',
      columnas: ['Paso', 'Días de trabajo', 'Espera antes de empezar', '¿Quién respondía por la espera?'],
      filas: [
        ['Pesaje', '1', '—', '—'],
        ['Granulación y secado', '1', '1', 'Nadie'],
        ['Compresión', '1', '**5**', '**Nadie**'],
        ['Recubrimiento', '1', '2', 'Nadie'],
        ['Empaque', '2', '3', 'Nadie'],
        ['Laboratorio', '2', '4', 'Nadie'],
        ['Revisión de documentos', '1', '2', 'Nadie'],
        ['**Total: 26 días**', '**9**', '**17**', 'La respuesta es una persona, no un área'],
      ],
      nota: 'Caso inventado. La Resolución 1160 pide procesos definidos y revisados [3]; la hoja y sus columnas son de esta clase.',
    },
    recursos: excel('recorrido-del-lote', 'Recorrido del lote: trabajo y espera', 'Escribe las fechas de cada paso. La hoja separa el trabajo de la espera, marca la más larga y te muestra si se repite en diez lotes.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: acordar una entrega entre dos áreas',
      intro: 'Sirve para una farmacia, una bodega o una planta. Se hace entre quien entrega y quien recibe, en media hora y de pie, donde ocurre la entrega.',
      pasos: [
        p('Dibuja la ruta', 'Route', 'De quien pide a quien recibe, con cada área que toca el producto o la información.', 'Lista de áreas en orden'),
        p('Escribe qué llega y en qué condición', 'ClipboardList', 'No basta «medicamentos». Di cómo debe llegar: identificado, ubicado, con aviso si cambió el laboratorio.', 'Entradas con condición y con quien las entrega'),
        p('Pregúntale a quien recibe', 'Users', 'Sube al piso o camina hasta la otra área. Pregunta qué le complica el turno y qué necesita para trabajar.', 'Salidas descritas por quien las recibe'),
        p('Acuerda tres cosas por entrega', 'GitBranch', 'Qué se avisa, a qué hora y cómo se devuelve lo que llega mal. Revisa que la hora se pueda cumplir.', 'Acuerdo firmado por las dos partes'),
        p('Nombra a una persona dueña', 'UserCheck', 'Con nombre, que responda por el resultado completo y que pueda cambiar algo sin pedir permiso para todo.', 'Nombre y lo que puede decidir'),
        p('Mide y corrige la entrega', 'Percent', 'Cuenta cuántas llegan bien. Si falla, mira primero la entrada y no escondas lo propio.', 'Registro de devoluciones y cuenta de la semana'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Los acuerdos de entrega de Cúcuta',
      alt: 'Cuatro entregas de la farmacia con lo que se avisa, a qué hora y cómo se devuelve. Si un frasco se confunde con otro, no se guarda hasta que decide la dueña del proceso.',
      columnas: ['Entrega', 'Qué se avisa', 'A qué hora', 'Si llega mal'],
      filas: [
        ['Compras a recepción', 'Si cambió el laboratorio o la presentación', 'El mismo día de la compra', 'Se detiene y se llama a Florelia'],
        ['Recepción a almacenamiento', '**«¿Se confunde con otro producto del servicio?»**', 'Al recibir', 'No se guarda hasta que ella decida dónde y con qué marca'],
        ['El piso a la farmacia', 'Fórmula médica completa', 'A la hora acordada con el piso', 'Se llama al piso y se anota'],
        ['La farmacia al piso', 'Inyectables parecidos: en bolsa aparte y con el nombre en grande', 'Antes de la ronda', 'Enfermería la devuelve **con registro**'],
      ],
      nota: '**Dueña de la ruta completa: Florelia.** Caso inventado. La Resolución 1403 exige identificar la secuencia y la interacción de los procesos [4]; los acuerdos de la tabla son de este ejemplo.',
    },
    recursos: excel('acuerdos-de-entrega', 'Acuerdos de entrega y cuenta de la semana', 'Escribe qué se avisa, a qué hora y cómo se devuelve. En la otra parte cuentas los pedidos y la hoja te dice dónde nace el retraso.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: hacer el mapa y escribir la ficha',
      intro: 'El mapa toma una mañana, con papelitos en la pared. La ficha se escribe de a dos: quien hace el trabajo y quien pregunta.',
      pasos: [
        p('Pon los extremos', 'MapPin', 'A la izquierda, quien pide: el cliente y la autoridad. A la derecha, quien recibe: el paciente.', 'Necesidades a un lado y paciente al otro'),
        p('Traza la ruta del producto', 'Route', 'De compras a despacho, también lo contratado con terceros. Alrededor, lo que la sostiene y lo que marca el rumbo.', 'Mapa de una página'),
        p('Dibuja los regresos', 'RefreshCw', 'Por dónde vuelve lo rechazado, a dónde entra una queja y quién se entera de una desviación.', 'Flecha de vuelta con destino y plazo'),
        p('Escoge un proceso y llena su ficha', 'ClipboardList', 'El que más problemas te dé. Límites, condiciones medibles, actividades, controles, riesgos e indicadores.', 'Caracterización completa, versión 1'),
        p('Escribe quién decide', 'UserCheck', 'El dueño, con nombre y con lo que puede hacer sin consultar: detener la máquina, rechazar un material.', 'Línea de autoridad en la ficha'),
        p('Léela en la planta y corrígela', 'Eye', 'En voz alta, mientras el trabajo ocurre. Lo que no calza se corrige en la ficha o se corrige en la práctica.', 'Lista de diferencias y versión 2 con fecha'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'La visita del miércoles: lo que decía la ficha y lo que pasaba',
      alt: 'Cinco diferencias entre la ficha de compresión y la práctica. Llenar la tolva sin el resultado escrito era un riesgo; la libreta de los operarios era conocimiento valioso.',
      columnas: ['Casilla', 'Lo que decía el papel', 'Lo que pasaba', 'Qué se hizo'],
      filas: [
        ['Entrada: granulado', 'Llega liberado por escrito', '**Llenaban la tolva cuando el resultado «ya casi estaba»**', 'Riesgo: ahora espera el resultado escrito'],
        ['Registros', 'No nombraba ninguna libreta', '**Los operarios anotaban qué punzones daban problemas**', 'Se vuelve registro oficial'],
        ['Regreso', 'El mapa no tenía flecha de vuelta', 'Eduin llamaba por teléfono a granulación', 'Flecha con aviso, plazo y registro'],
        ['Dueño', '«Producción»', 'Cuarenta personas: no respondía nadie', 'Jefatura de compresión; puede detener la máquina'],
        ['Indicador', 'Tabletas fabricadas', 'Contaba mucho y no avisaba nada', 'Lotes con ajuste de peso fuera de plan'],
      ],
      nota: 'Caso inventado. La Resolución 1160 exige verificar y registrar el despeje antes de cada etapa [2]. El mapa con ese nombre no lo exige.',
    },
    recursos: excel('caracterizacion-de-proceso', 'Mapa, caracterización y prueba en planta', 'Decide qué es proceso y qué es actividad, llena la ficha casilla por casilla y compárala con lo que ves en la planta.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: diseñar un indicador que diga la verdad',
      intro: 'Se escribe antes de publicar cualquier número. Si la ficha no se puede llenar completa, todavía no hay indicador.',
      pasos: [
        p('Escribe la pregunta', 'Target', 'Qué quieres lograr y qué decisión tomarías si no se logra. Si nada cambiaría, no lo midas.', 'Objetivo y decisión posible'),
        p('Define qué cuentas', 'Calculator', 'La regla exacta del numerador. En Neiva: más de diez minutos seguidos por fuera de 2 a 8 °C.', 'Regla de conteo escrita'),
        p('Define sobre cuántos', 'Percent', 'El denominador y lo que se deja por fuera, con motivo y cantidad. Nada se excluye en silencio.', 'Denominador y lista de exclusiones'),
        p('Prueba con dos personas', 'Users', 'Dales la ficha y los mismos registros, sin que hablen. Si llegan a números distintos, corrige la regla.', 'Dos cálculos iguales'),
        p('Pon la meta y la alerta', 'Gauge', 'La meta sale de la línea de base. La alerta se cruza antes de incumplir, y dice quién actúa y en cuánto tiempo.', 'Línea de base, meta, alerta y respuesta'),
        p('Ponle un compañero', 'ShieldCheck', 'Pregunta si la meta se puede cumplir sin mejorar nada. Si la respuesta es sí, mide también cuánto se miró.', 'Indicador de cobertura al lado del principal'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Los dos trimestres de Neiva, con la cobertura al lado',
      alt: 'El primer trimestre informó cero excursiones, pero solo se miró el 65 por ciento de los despachos. El segundo informó 2,5 por ciento con una cobertura del 96.',
      columnas: ['Medida', 'Trimestre del «cero»', 'Trimestre siguiente', 'Cómo se calcula'],
      filas: [
        ['Despachos refrigerados', '1.200', '1.250', 'Todos los del trimestre'],
        ['Con registro completo', '780', '1.200', 'Archivo del registrador descargado'],
        ['Con excursión', '0', '30', 'Más de 10 minutos fuera de 2 a 8 °C'],
        ['**Excursiones**', '0 %', '**2,5 %**', 'Con excursión ÷ con registro'],
        ['**Cobertura**', '**65 %**', '**96 %**', 'Con registro ÷ despachos'],
        ['Peor caso posible', '**35 %**', '6,4 %', '(Con excursión + sin registro) ÷ despachos'],
      ],
      nota: 'Cifras inventadas. La Resolución 1403 exige registros que demuestren las condiciones durante el transporte [2]. Cada excursión se evalúa aparte con los datos del fabricante.',
    },
    recursos: excel('ficha-de-indicador', 'Ficha de indicador y seguimiento mensual', 'Llena la ficha y registra cada mes. La hoja calcula el indicador, la cobertura y el peor caso, y no te deja celebrar un cero que nadie miró.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: leer una métrica antes de opinar',
      intro: 'Se hace antes de cada reunión de gerencia. Sirve igual para quejas, rechazos, desviaciones y acciones correctivas.',
      pasos: [
        p('Ponla sobre su total', 'Percent', 'Quejas por unidades vendidas, rechazos por lotes producidos. Sin denominador, crecer parece empeorar.', 'Tasa de los dos períodos'),
        p('Fija las reglas', 'Scale', 'Qué se cuenta y a qué año pertenece. Un lote de diciembre rechazado en enero necesita una regla, y no se cambia.', 'Reglas de conteo escritas'),
        p('Separa por producto', 'Split', 'Un total bueno puede tapar un producto malo. Separa también por línea, por turno y por causa.', 'Tabla con «el producto que más se movió»'),
        p('Lee cada caso', 'FileSearch', 'Defecto, presentación o falsificación. Con pocos casos, léelos uno por uno: el texto dice qué buscar.', 'Casos clasificados'),
        p('Pregunta si el arreglo sirvió', 'RefreshCw', 'Cerrar a tiempo no es resolver. Mira cuánto se repite y vuelve meses después.', 'Verificación de eficacia con dato'),
        p('Informa con la duda incluida', 'FileText', 'Da el conteo junto con la tasa. Compárate contigo, no con otra planta. No premies el número bajo.', 'Una frase que la gerencia pueda usar'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'La tabla de Hilda: el total baja y un producto se dispara',
      alt: 'Las quejas del portafolio bajan de 14 a 12 por millón. La tableta masticable sube de 6 a 20. Los demás productos bajan de 15,6 a 11.',
      columnas: ['Grupo', 'Año pasado', 'Por millón', 'Este año', 'Por millón', 'Lectura'],
      filas: [
        ['Todo el portafolio', '42 en 3.000.000', '14', '57 en 4.750.000', '12', 'Baja'],
        ['**Tableta masticable**', '3 en 500.000', '6', '**11 en 550.000**', '**20**', '**Más del triple: investigar ya**'],
        ['Los demás', '39 en 2.500.000', '15,6', '46 en 4.200.000', '11', 'Baja más de lo que parecía'],
      ],
      nota: 'Caso inventado. Con 3 y 11 quejas los números son pequeños: por eso se informa el conteo con la tasa. La Resolución 1160 exige revisar las quejas para encontrar las que se repiten [2].',
    },
    recursos: excel('metricas-de-calidad', 'Métricas de calidad por producto', 'Escribe quejas y unidades por producto. La hoja calcula la tasa por millón, señala el que más se movió y revisa rechazos, desviaciones y eficacia.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: preparar y cerrar la revisión por la dirección',
      intro: 'La prepara calidad y la hace la dirección. Empieza cuatro semanas antes y termina cuando se verifica la última decisión.',
      pasos: [
        p('Reúne los datos', 'Files', 'Cuatro semanas antes. Acciones anteriores, indicadores con tendencia, quejas, auditorías, contratistas y cambios de afuera.', 'Paquete de entradas, con responsable por tema'),
        p('Haz una hoja por tema', 'FileText', 'Qué está pasando, qué riesgo trae, qué opciones hay y qué propones. Se envía una semana antes.', 'Hojas enviadas y recibidas'),
        p('Abre con lo pendiente', 'ClipboardCheck', 'Primero, qué pasó con lo que se decidió la vez pasada. Después, lo que necesita una firma.', 'Estado de cada acción anterior'),
        p('Escribe decisiones completas', 'Signature', 'Qué, quién, cuándo, con qué y cómo se sabrá que funcionó. Decir que no también se escribe.', 'Acta con las cinco respuestas por decisión'),
        p('Cuéntaselo a la gente', 'Users', 'Una semana después, con un resumen para la planta: qué se decidió y qué cambia en cada turno.', 'Registro de la comunicación'),
        p('Sigue y verifica', 'CalendarClock', 'Cada mes se mira el avance. En la fecha acordada se mide, y esa respuesta abre la próxima revisión.', 'Resultado medido en la fecha'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'De la lámina 71 a una hoja que se puede firmar',
      alt: 'La lámina decía que se requiere personal. La hoja nueva dice que la liberación pasó de 9 a 17 días, qué hospitales se afectaron, la causa, tres opciones y una propuesta.',
      columnas: ['Parte de la hoja', 'Lo que decía la lámina 71', 'Lo que dice la hoja nueva'],
      filas: [
        ['Qué está pasando', '«Indicador de liberación: 17 días»', 'Pasó de **9 a 17 días** en un año, con los mismos lotes'],
        ['Qué riesgo trae', 'Nada', 'En tres meses, dos hospitales se quedaron sin una crema'],
        ['Por qué', 'Nada', 'Se retiró un analista en febrero. Desde ahí comenzó la demora'],
        ['Qué opciones hay', '«Se requiere personal»', 'Contratar, enviar parte de los análisis afuera o fabricar menos'],
        ['Qué se propone', 'Nada', '**Contratar antes del 30 de marzo.** En julio, liberar en 10 días o menos'],
      ],
      nota: 'Caso inventado. ICH Q10 pide a la dirección revisar el sistema [1]. En Colombia, las directivas deben evaluar el informe de la autoinspección y sus acciones correctivas [2].',
    },
    recursos: excel('revision-por-la-direccion', 'Agenda, hojas de decisión y acta', 'Prepara las entradas y escribe las decisiones. La hoja no da por completa ninguna que no diga qué, quién, cuándo, con qué y cómo se verifica.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: ejecutar la revisión con datos de un año',
      intro: 'Es el recorrido que hizo Rionegro en dos horas. Úsalo como guion de la reunión.',
      pasos: [
        p('Revisa lo que quedó debiendo', 'ClipboardCheck', 'Lee el acta anterior en voz alta. Si algo no se hizo, busca si tuvo responsable y fecha.', 'Estado de cada acción y su porqué'),
        p('Lee los indicadores juntos', 'Layers', 'Dos años, lado a lado. Pregunta qué cuentan todos a la vez, no uno por uno.', 'Tablero con la lectura de conjunto'),
        p('Separa hecho, hipótesis y duda', 'Split', 'Qué se vio, qué se cree y qué falta probar. Di también en qué más se parecen los casos.', 'Tres columnas escritas en la mesa'),
        p('Compara los caminos', 'GitBranch', 'Por lo menos dos opciones, con su costo y con lo que le puede pasar al paciente.', 'Opciones con costo y riesgo'),
        p('Decide y firma', 'Signature', 'Responsable, fecha, recurso y forma de verificar. Anota también lo que se rechazó y por qué.', 'Acta de dos páginas, firmada'),
        p('Vuelve en la fecha', 'CalendarClock', 'Mide lo que se prometió. Di primero lo que no mejoró, sin esperar a que lo pregunten.', 'Seguimiento con meta y resultado'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Seguimiento de julio: qué se prometió y qué pasó',
      alt: 'En julio no hubo lotes con marcas entre los cuarenta siguientes, ocho de diez acciones funcionaron, el cierre siguió en 38 días y el lanzamiento salió en junio.',
      columnas: ['Decisión', 'Lo que se prometió', 'Lo que se midió', 'Estado'],
      filas: [
        ['1. Contratar a quien investiga', 'Repetidas en 20 % o menos al cierre del año', 'Todavía no toca: se mide en diciembre', 'Sigue abierta'],
        ['2. Punzones: registro y ensayo', 'Cero lotes con marcas en los 40 siguientes', '**Ninguno en 40.** Hay un tiempo mínimo entre limpiar y usar', '**Cumplida**'],
        ['3. Lanzamiento', 'Mover de marzo a junio', 'Salió en junio', '**Cumplida**'],
        ['4. Las 14 invalidaciones', 'Causa demostrada en cada una, o se reabre', 'El caso no lo dice: **es lo primero que preguntarías**', 'Pedir el dato'],
        ['5. Sin bono por cerrar rápido', 'Informar el cierre junto con la eficacia', 'Cierre: sigue en 38 días. Acciones eficaces: 8 de 10', 'Se mantiene'],
      ],
      nota: 'Caso inventado. Con diez acciones verificadas todavía es pronto para afirmar que la eficacia mejoró. ICH Q10 pide seguir lo decidido y comunicarlo a tiempo [3].',
    },
    recursos: excel('tablero-de-la-revision', 'Tablero, comparación y seguimiento de decisiones', 'Compara dos años de indicadores, mira si un problema se concentra en una condición y sigue cada decisión hasta que tenga su resultado.'),
  },
];

/** Une cada clase con su procedimiento, su matriz y su Excel. */
export const conProcedimiento = (c, i) => {
  const { proceso, figura, recursos } = PROCEDIMIENTOS[i];
  return { ...c, proceso, recursos, figuras: [...c.figuras, figura] };
};
