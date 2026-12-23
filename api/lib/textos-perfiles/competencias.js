/**
 * Texto editorial de las competencias (/competencias/<slug>), 23-dic-2026.
 *
 * La base solo trae el nombre y una frase: las 50 páginas llegaban a Google
 * con unas 40 palabras y el chequeo GEO/SEO las contaba como páginas
 * delgadas. Aquí está, para cada una, qué es, dónde se usa en el trabajo,
 * cómo desarrollarla y las preguntas que la gente hace.
 *
 * Reglas: nada de cifras de salarios ni de demanda; solo normas verificadas
 * en su fuente (las mismas que ya cita el texto de carreras); los enlaces
 * apuntan a páginas que existen en edvanta.co (comprobado con un barrido el
 * 23-dic-2026). Forma de cada texto: ver textos-de-perfiles.js.
 */

const C = (titulo, slug) => [titulo, `/${slug}`];

const BPM = C('Curso gratis: Buenas Prácticas de Manufactura (BPM)', 'curso-de-buenas-practicas-de-manufactura-bpm');
const CAPA = C('Curso gratis: Gestión de Desviaciones y CAPA', 'curso-de-gestion-de-desviaciones-y-capa');
const GDF = C('Curso gratis: Buenas Prácticas de Documentación Farmacéutica', 'curso-de-buenas-practicas-de-documentacion-farmaceutica');
const RIESGOS = C('Curso gratis: Gestión de Riesgos en la Calidad Farmacéutica', 'curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica');
const CALIDAD = C('Curso gratis: Gestión de Calidad Farmacéutica', 'curso-de-gestion-de-calidad-farmaceutica');
const AUDITORIA = C('Curso gratis: Auditoría de Calidad Farmacéutica', 'curso-de-auditoria-de-calidad-farmaceutica');
const CONTROL = C('Curso gratis: Control de Calidad de Medicamentos', 'curso-de-control-de-calidad-de-medicamentos');
const VALIDACIONES = C('Curso gratis: Validaciones y Calificaciones', 'curso-de-validaciones-y-calificaciones');
const BPL = C('Curso gratis: Buenas Prácticas de Laboratorio (BPL)', 'curso-de-buenas-practicas-de-laboratorio-bpl');
const REGULATORIO = C('Curso gratis: Asuntos Regulatorios Farmacéuticos en Colombia', 'curso-de-asuntos-regulatorios-farmaceuticos-en-colombia');
const TRAMITES = C('Curso gratis: Gestión Documental de Trámites ante el INVIMA', 'curso-de-gestion-documental-de-tramites-ante-el-invima');
const COMPETENCIAS = C('Ver todas las competencias', 'competencias');
const CURSOS = C('Ver todos los cursos de Edvanta', 'cursos');

/** Cierre común: a dónde ir después. */
const SIGUIENTE = (enlaces) => ({ titulo: 'Por dónde seguir', enlaces: [...enlaces, COMPETENCIAS, CURSOS] });

export const TEXTOS_COMPETENCIAS = {
  'integridad-de-datos': {
    secciones: [
      { titulo: 'Qué es la integridad de datos', parrafo: 'La integridad de datos es la garantía de que un dato refleja lo que de verdad pasó: quién lo generó, cuándo, con qué equipo y sin modificaciones ocultas. En un laboratorio o una planta no basta con que el resultado sea correcto; tiene que poder demostrarse años después, ante una auditoría o ante la autoridad sanitaria, con el registro original a la vista.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Registros de análisis: cuadernos, cromatogramas y hojas de cálculo que sustentan la liberación de un lote.',
        'Expedientes de lote: firmas, fechas y correcciones trazadas, nunca borradas ni sobrescritas.',
        'Sistemas informatizados: usuarios propios, permisos por rol y pistas de auditoría que no se puedan desactivar.',
        'Investigaciones: cuando un dato se descarta, queda escrito por qué y quién lo decidió.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende las buenas prácticas de documentación: qué se escribe, cómo se corrige y qué nunca se hace.',
        'Revisa registros reales buscando lo que falta: una fecha, una firma, una unidad.',
        'Entiende cómo funcionan las pistas de auditoría de los equipos y del software que usas.',
        'Practica explicando un dato ante un auditor: si no puedes reconstruir su historia, el dato no está íntegro.',
      ] },
      SIGUIENTE([GDF, BPL]),
    ],
    preguntas: [
      ['¿Qué significa que un dato sea atribuible?', 'Que se sabe quién lo generó y quién lo revisó. Por eso los registros llevan firma o usuario propio, y los usuarios no se comparten.'],
      ['¿Se puede corregir un registro?', 'Sí, pero la corrección debe dejar visible el dato anterior, con fecha, responsable y motivo. Tachar hasta borrar o reescribir encima es lo que se evita.'],
    ],
  },

  'buenas-practicas-de-manufactura': {
    secciones: [
      { titulo: 'Qué son las buenas prácticas de manufactura', parrafo: 'Las buenas prácticas de manufactura, BPM o GMP, son el conjunto de reglas que hacen que cada unidad de un medicamento salga igual a la anterior y con la calidad que dice su registro. Cubren las instalaciones, los equipos, el personal, los procedimientos y los registros, y son el requisito que verifica el INVIMA cuando certifica una planta.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Producción: despeje de línea, control en proceso y registro del lote mientras se fabrica.',
        'Calidad: revisión del expediente antes de liberar y seguimiento de desviaciones.',
        'Mantenimiento: calificación de equipos, limpieza validada y control de los servicios críticos.',
        'Entrenamiento: cada persona hace solo lo que tiene entrenado y documentado.',
      ] },
      { titulo: 'Las normas que vas a usar', lista: [
        'Resolución 1160 de 2016: manuales de buenas prácticas de manufactura de medicamentos en Colombia.',
        'Decreto 335 de 2022: trámite de certificación de BPM ante el INVIMA.',
        'Informes técnicos de la Organización Mundial de la Salud, que son la base de buena parte de esos manuales.',
      ] },
      SIGUIENTE([BPM, CAPA]),
    ],
    preguntas: [
      ['¿Las BPM aplican solo a medicamentos?', 'El manual de la Resolución 1160 de 2016 es de medicamentos, pero la lógica de trabajar de forma controlada, documentada y reproducible se aplica también a cosméticos, dispositivos y alimentos, cada uno con su norma.'],
      ['¿Por dónde empiezo si nunca he trabajado en planta?', 'Por el curso gratuito de BPM y por las buenas prácticas de documentación: son el lenguaje común de cualquier área de una planta farmacéutica.'],
    ],
  },

  'gestion-documental': {
    secciones: [
      { titulo: 'Qué es la gestión documental', parrafo: 'Gestionar documentos es asegurar que la persona que hace un trabajo tiene a la mano la versión vigente del procedimiento, que las versiones anteriores están retiradas y que cada registro se puede encontrar cuando alguien lo pida. En un sistema de calidad, un procedimiento desactualizado circulando es una no conformidad esperando a ocurrir.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Control de versiones: emisión, aprobación, distribución y retiro de procedimientos.',
        'Listados maestros: qué documentos existen, en qué versión y quién los aprueba.',
        'Archivo y tiempos de retención de los registros, incluidos los electrónicos.',
        'Trámites ante la autoridad sanitaria, donde el expediente se arma con documentos trazables.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende la estructura de un procedimiento y cómo se redacta para que alguien lo pueda seguir.',
        'Practica el control de cambios de un documento, de principio a fin.',
        'Ordena un archivo real: vas a aprender más de lo que parece.',
        'Súmale integridad de datos para el archivo electrónico.',
      ] },
      SIGUIENTE([GDF, TRAMITES]),
    ],
    preguntas: [
      ['¿Qué diferencia hay entre un documento y un registro?', 'El documento dice cómo se hace algo (un procedimiento, un formato en blanco); el registro es la evidencia de que se hizo (el formato diligenciado). El documento se actualiza; el registro no se cambia.'],
      ['¿Cuánto tiempo se guarda un registro?', 'Depende del tipo de producto y de lo que exija su norma y el propio sistema de calidad de la empresa. Lo que no cambia es que el tiempo debe estar definido por escrito y cumplirse.'],
    ],
  },

  'gestion-de-riesgos-de-calidad': {
    secciones: [
      { titulo: 'Qué es la gestión de riesgos de calidad', parrafo: 'Es decidir con base en el riesgo en lugar de hacerlo por costumbre: identificar qué puede salir mal, estimar qué tan grave sería y qué tan probable es, controlar lo que importa y revisar si el control funcionó. Sirve para priorizar, porque ningún equipo tiene recursos para vigilarlo todo con la misma intensidad.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Decidir el alcance de una validación o de una calificación.',
        'Evaluar el impacto de un cambio antes de aprobarlo.',
        'Clasificar la criticidad de una desviación y el esfuerzo de su investigación.',
        'Calificar proveedores y definir cada cuánto se auditan.',
      ] },
      { titulo: 'Las referencias que vas a usar', lista: [
        'ICH Q9: gestión del riesgo de calidad, con herramientas como el análisis de modos de falla.',
        'ICH Q10: el sistema de calidad farmacéutica, donde el riesgo es parte de la gestión.',
      ] },
      SIGUIENTE([RIESGOS, CALIDAD]),
    ],
    preguntas: [
      ['¿Cuál es la herramienta más usada?', 'El análisis de modos de falla y sus efectos, conocido como AMEF o FMEA, porque obliga a separar gravedad, probabilidad y detección antes de decidir.'],
      ['¿El análisis de riesgos reemplaza la validación?', 'No. El análisis decide dónde poner el esfuerzo y qué hay que demostrar; la validación aporta la evidencia documentada.'],
    ],
  },

  'sistemas-de-gestion-de-calidad': {
    secciones: [
      { titulo: 'Qué es un sistema de gestión de calidad', parrafo: 'Es la forma en que una organización se asegura de cumplir lo que promete: procesos definidos, responsabilidades claras, indicadores que se miran de verdad y mejoras que se sostienen. No es una carpeta de procedimientos, sino la manera de trabajar que esos procedimientos describen.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Mapa de procesos y definición de responsables e indicadores.',
        'Revisión por la dirección, donde los datos del sistema se convierten en decisiones.',
        'Gestión de no conformidades, acciones correctivas y mejora continua.',
        'Preparación de certificaciones y de auditorías de clientes.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Entiende el enfoque por procesos y el ciclo planear, hacer, verificar y actuar.',
        'Aprende a redactar un procedimiento que alguien pueda seguir sin preguntarte.',
        'Practica midiendo un proceso con dos o tres indicadores útiles.',
        'Súmale auditoría y gestión de riesgos.',
      ] },
      SIGUIENTE([CALIDAD, AUDITORIA, RIESGOS]),
    ],
    preguntas: [
      ['¿Es lo mismo calidad que aseguramiento de calidad?', 'Aseguramiento de calidad es el área que cuida el sistema; el sistema de gestión de calidad es la forma de trabajar de toda la organización, no de un área.'],
      ['¿Sirve fuera de la industria farmacéutica?', 'Sí. La lógica es la misma en servicios farmacéuticos, laboratorios de alimentos o instituciones de salud; cambian los requisitos aplicables.'],
    ],
  },

  'desviaciones-y-capa': {
    secciones: [
      { titulo: 'Qué son las desviaciones y las CAPA', parrafo: 'Una desviación es cualquier cosa que no salió como estaba establecido. La investigación busca la causa real, no al culpable, y las acciones correctivas y preventivas, las CAPA, son los cambios que hacen que no vuelva a pasar. Una CAPA que solo dice «se reentrenó al personal» casi nunca resuelve el problema de fondo.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Registro inmediato del hecho, con contención del producto afectado.',
        'Análisis de causa raíz con herramientas como los cinco porqués o el diagrama de causa y efecto.',
        'Evaluación de impacto en otros lotes, productos o procesos.',
        'Seguimiento de la eficacia de la acción meses después, no solo su cierre.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a describir un hecho sin opinar: qué, cuándo, dónde, cuánto.',
        'Practica el análisis de causa raíz con casos reales de tu área.',
        'Distingue corrección (arreglar lo ocurrido) de acción correctiva (evitar que vuelva).',
        'Mide la eficacia: si el problema reaparece, la CAPA no funcionó.',
      ] },
      SIGUIENTE([CAPA, CALIDAD]),
    ],
    preguntas: [
      ['¿Toda desviación necesita una CAPA?', 'No. Las de bajo impacto pueden cerrarse con una corrección documentada; la CAPA se justifica cuando la causa puede repetirse o el impacto lo amerita.'],
      ['¿Qué es un análisis de causa raíz bien hecho?', 'Aquel en el que, si eliminas la causa identificada, el problema no puede volver a ocurrir de la misma forma. Si la respuesta es «depende de que la persona se acuerde», falta profundizar.'],
    ],
  },

  'control-de-cambios': {
    secciones: [
      { titulo: 'Qué es el control de cambios', parrafo: 'Es el proceso que evalúa un cambio antes de hacerlo: qué se quiere cambiar, qué puede afectar, qué hay que validar de nuevo y si el registro sanitario exige un trámite. Permite mejorar sin romper lo que ya estaba demostrado.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Cambios de fórmula, de proveedor, de equipo o de procedimiento.',
        'Evaluación del impacto regulatorio: a veces el cambio obliga a una modificación del registro.',
        'Plan de implementación con tareas, responsables y fechas.',
        'Cierre con la evidencia de que todo lo planeado se hizo.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a separar el cambio de su justificación: muchos formatos confunden las dos cosas.',
        'Entrénate en evaluar impacto con criterio de riesgo.',
        'Conoce qué cambios tocan el registro sanitario y cuáles no.',
        'Haz seguimiento: un control de cambios abierto durante dos años es un hallazgo de auditoría.',
      ] },
      SIGUIENTE([CALIDAD, REGULATORIO]),
    ],
    preguntas: [
      ['¿Qué pasa si un cambio se hace sin evaluar?', 'Se convierte en una desviación, y además puede invalidar una validación previa o dejar el producto fuera de lo aprobado en su registro.'],
      ['¿Un cambio temporal también se controla?', 'Sí. Se evalúa igual, se le pone fecha de vencimiento y se verifica que de verdad se haya revertido.'],
    ],
  },

  'auditorias': {
    secciones: [
      { titulo: 'Qué es auditar', parrafo: 'Auditar es comparar lo que una organización dice que hace con lo que hace de verdad, usando evidencia. No es buscar culpables ni lucirse: una auditoría útil deja hallazgos que la empresa puede corregir y un informe que cualquiera entiende.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Auditorías internas programadas según el riesgo de cada proceso.',
        'Auditorías a proveedores antes de aprobarlos y durante su seguimiento.',
        'Preparación y acompañamiento de visitas de la autoridad sanitaria y de clientes.',
        'Seguimiento de los planes de acción hasta su cierre.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a planear: alcance, criterios y lista de verificación antes de entrar.',
        'Practica la entrevista: preguntas abiertas y verificación con documentos.',
        'Redacta hallazgos con requisito, evidencia y desviación, sin adjetivos.',
        'Acompaña una auditoría como observador antes de liderar una.',
      ] },
      SIGUIENTE([AUDITORIA, CALIDAD]),
    ],
    preguntas: [
      ['¿Qué diferencia hay entre hallazgo y observación?', 'El hallazgo incumple un requisito y debe corregirse; la observación es una oportunidad de mejora que no incumple nada, y su tratamiento es voluntario.'],
      ['¿Hay que ser experto en el proceso para auditarlo?', 'No, pero sí entenderlo lo suficiente para saber qué evidencia pedir. Por eso los equipos suelen mezclar auditores de calidad con especialistas del área.'],
    ],
  },

  'validacion-de-procesos': {
    secciones: [
      { titulo: 'Qué es validar un proceso', parrafo: 'Validar es demostrar, con evidencia documentada, que un proceso entrega siempre un producto que cumple lo que debe cumplir. No es un trámite de papel: es un conjunto de corridas planeadas, con criterios de aceptación definidos antes de empezar y con datos que los respalden.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Diseño del proceso y definición de sus parámetros críticos.',
        'Calificación de instalaciones y equipos antes de las corridas de validación.',
        'Corridas de validación con muestreo reforzado y criterios predefinidos.',
        'Verificación continua del proceso a lo largo de su vida útil.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Entiende primero la calificación de equipos: sin ella no hay validación válida.',
        'Aprende a definir criterios de aceptación con base en el riesgo y en los datos históricos.',
        'Practica interpretando variabilidad: una corrida perfecta y tres distintas no valida nada.',
        'Súmale estadística básica para leer tendencias.',
      ] },
      SIGUIENTE([VALIDACIONES, RIESGOS]),
    ],
    preguntas: [
      ['¿Cuántos lotes se validan?', 'Los que el análisis de riesgo y el conocimiento del proceso justifiquen. La cifra fija de tres lotes es una costumbre, no un requisito universal: lo que se exige es la justificación.'],
      ['¿Se revalida un proceso?', 'Se vuelve a evaluar cuando hay un cambio relevante, y además se vigila de forma continua con los datos de la producción de rutina.'],
    ],
  },

  'validacion-de-metodos-analiticos': {
    secciones: [
      { titulo: 'Qué es validar un método analítico', parrafo: 'Es demostrar que el método mide lo que dice medir, con la exactitud y la precisión que el uso exige. Un resultado solo vale lo que vale el método que lo produjo, y por eso la validación es la base de cualquier decisión de calidad tomada con un número.' },
      { titulo: 'Qué se evalúa', lista: [
        'Especificidad: que mida el analito y no otra cosa que lo acompañe.',
        'Linealidad y rango: en qué intervalo la respuesta es proporcional.',
        'Exactitud y precisión, incluida la precisión entre analistas y entre días.',
        'Límites de detección y cuantificación, y robustez ante pequeños cambios.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Domina primero la técnica analítica que vas a validar.',
        'Aprende a diseñar el protocolo antes de tocar el equipo.',
        'Practica el tratamiento estadístico de los resultados.',
        'Entiende la transferencia de métodos entre laboratorios.',
      ] },
      SIGUIENTE([CONTROL, BPL, VALIDACIONES]),
    ],
    preguntas: [
      ['¿Un método de farmacopea necesita validación?', 'Normalmente se verifica, no se valida de nuevo: se demuestra que funciona en ese laboratorio, con esa matriz y ese equipo.'],
      ['¿Qué es la robustez?', 'La capacidad del método de dar el mismo resultado ante variaciones pequeñas y deliberadas, como un cambio leve de temperatura o de proporción de la fase móvil.'],
    ],
  },

  'resultados-fuera-de-especificacion-oos-y-oot': {
    secciones: [
      { titulo: 'Qué son los OOS y los OOT', parrafo: 'Un resultado fuera de especificación, OOS, es el que no cumple el criterio establecido. Un resultado fuera de tendencia, OOT, sí cumple, pero se aparta del comportamiento histórico y suele ser la primera señal de que algo está cambiando. Los dos se investigan antes de decidir qué pasa con el producto.' },
      { titulo: 'Cómo se investiga', lista: [
        'Primero el laboratorio: posible error analítico, con la muestra original y sin repetir a ciegas.',
        'Si no hay causa analítica, la investigación pasa al proceso y al producto.',
        'Evaluación del impacto en el lote, en lotes anteriores y en otros productos.',
        'Decisión documentada sobre el lote y acciones para que no se repita.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende la secuencia de la investigación: repetir el análisis sin justificación es el error más común.',
        'Entiende la diferencia entre invalidar un resultado y descartarlo.',
        'Practica con gráficos de tendencia para detectar OOT a tiempo.',
        'Súmale integridad de datos: aquí es donde más se juega.',
      ] },
      SIGUIENTE([CONTROL, CAPA]),
    ],
    preguntas: [
      ['¿Se puede repetir un análisis que salió fuera de especificación?', 'Solo dentro de una investigación que lo justifique y con un plan definido de antemano. Repetir hasta obtener un resultado conforme no es aceptable.'],
      ['¿Un OOT obliga a rechazar el lote?', 'No por sí mismo: el producto cumple. Lo que obliga es a investigar por qué se está moviendo la tendencia.'],
    ],
  },

  'estudios-de-estabilidad': {
    secciones: [
      { titulo: 'Qué son los estudios de estabilidad', parrafo: 'Son los ensayos que muestran cómo se comporta un producto con el tiempo en su envase y en las condiciones en que se va a almacenar. De ahí salen la vida útil, las condiciones de conservación que aparecen en la etiqueta y el periodo de uso después de abierto.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Estudios acelerados y de largo plazo, con sus puntos de muestreo definidos.',
        'Zona climática del país donde se comercializa, que define las condiciones del ensayo.',
        'Estudios de seguimiento de los lotes de producción rutinaria.',
        'Soporte de los cambios de envase, de fórmula o de vida útil ante la autoridad sanitaria.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Entiende las zonas climáticas y cuál aplica en Colombia.',
        'Aprende a diseñar el protocolo: lotes, envases, condiciones y tiempos.',
        'Practica la interpretación de tendencias y la extrapolación de vida útil.',
        'Conoce los métodos indicadores de estabilidad y por qué se exigen.',
      ] },
      SIGUIENTE([CONTROL, REGULATORIO]),
    ],
    preguntas: [
      ['¿Qué es un método indicador de estabilidad?', 'El que separa y cuantifica el principio activo de sus productos de degradación, de modo que detecta el deterioro y no solo mide lo que queda.'],
      ['¿La estabilidad acelerada reemplaza la de largo plazo?', 'No. Sirve para anticipar y para sustentar una vida útil provisional, pero la de largo plazo es la que confirma.'],
    ],
  },

  'microbiologia': {
    secciones: [
      { titulo: 'Qué hace la microbiología farmacéutica', parrafo: 'Se ocupa de que el producto no traiga microorganismos que puedan dañar a quien lo usa, y de que las áreas, el agua y el personal se mantengan bajo control. Es una disciplina de paciencia: los resultados tardan días y muchas decisiones dependen de ellos.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Recuento microbiano y ausencia de patógenos específicos en producto terminado.',
        'Monitoreo ambiental de áreas limpias: aire, superficies y personal.',
        'Control del agua de uso farmacéutico a lo largo de todo el sistema.',
        'Pruebas de esterilidad y de eficacia de conservantes cuando el producto lo exige.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Domina la técnica aséptica antes que cualquier otra cosa.',
        'Aprende a interpretar un resultado fuera de límite sin saltar a conclusiones.',
        'Entiende la relación entre el diseño del área y los resultados del monitoreo.',
        'Súmale estadística para leer tendencias ambientales.',
      ] },
      SIGUIENTE([CONTROL, BPL, BPM]),
    ],
    preguntas: [
      ['¿Por qué se vigila el agua con tanto detalle?', 'Porque es materia prima, entra en contacto con equipos y superficies, y un sistema de agua contaminado afecta a muchos lotes a la vez.'],
      ['¿Qué es el monitoreo ambiental?', 'El seguimiento periódico de microorganismos y partículas en las áreas de fabricación, con límites de alerta y de acción definidos para reaccionar antes de que haya un problema.'],
    ],
  },

  'quimica-analitica': {
    secciones: [
      { titulo: 'Qué es la química analítica', parrafo: 'Es la disciplina de medir: identificar qué hay en una muestra y cuánto hay, con un error conocido. En farmacia sostiene todo lo demás, porque la decisión de liberar o rechazar un lote se toma con los números que produce el laboratorio.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Valoración y determinación de impurezas en materias primas y producto terminado.',
        'Cromatografía líquida y de gases, espectrofotometría y titulación.',
        'Preparación de estándares, calibración y verificación de equipos.',
        'Interpretación de resultados y su trazabilidad hasta el dato crudo.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Refuerza los fundamentos: exactitud, precisión, incertidumbre y cifras significativas.',
        'Practica con una técnica hasta dominarla; la cromatografía líquida es la más usada.',
        'Aprende a leer un cromatograma antes de confiar en el área que reporta el software.',
        'Súmale validación de métodos e integridad de datos.',
      ] },
      SIGUIENTE([CONTROL, BPL]),
    ],
    preguntas: [
      ['¿Qué técnica conviene aprender primero?', 'La cromatografía líquida de alta eficiencia, porque es la base de la mayoría de los métodos de control de calidad de medicamentos.'],
      ['¿Para qué sirve un estándar de referencia?', 'Para darle trazabilidad a la medida: el resultado de la muestra se compara contra un material de pureza conocida y certificada.'],
    ],
  },

  'tecnologia-farmaceutica': {
    secciones: [
      { titulo: 'Qué es la tecnología farmacéutica', parrafo: 'Es el conjunto de operaciones que convierte materias primas en una forma farmacéutica: mezclar, granular, secar, comprimir, recubrir, envasar. Cada operación tiene variables que deciden si la tableta se disuelve como debe o si la crema se separa a los dos meses.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Escalado de un desarrollo de laboratorio a la escala de planta.',
        'Ajuste de parámetros críticos de proceso y resolución de problemas de fabricación.',
        'Selección de excipientes y de equipos según la forma farmacéutica.',
        'Transferencia de tecnología entre plantas o entre fabricantes.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende las operaciones unitarias y qué variable manda en cada una.',
        'Relaciona lo que ves en planta con lo que después mide el laboratorio.',
        'Entiende los ensayos de la forma farmacéutica: dureza, friabilidad, disolución.',
        'Súmale validación de procesos y diseño de experimentos.',
      ] },
      SIGUIENTE([BPM, VALIDACIONES]),
    ],
    preguntas: [
      ['¿Qué es el escalado?', 'Llevar un proceso que funciona en pequeño a escala industrial. No es multiplicar la fórmula: cambian los equipos, los tiempos y, con ellos, el resultado.'],
      ['¿Por qué importa la disolución de una tableta?', 'Porque de ella depende que el principio activo se libere en el cuerpo como se espera; es uno de los ensayos que más información da sobre el proceso.'],
    ],
  },

  'produccion-farmaceutica': {
    secciones: [
      { titulo: 'Qué es trabajar en producción farmacéutica', parrafo: 'Es ejecutar la fabricación de forma controlada: seguir el procedimiento, registrar lo que ocurre mientras ocurre y detener el proceso cuando algo no cuadra. La calidad no se inspecciona al final, se construye en cada turno.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Despeje de línea antes de iniciar y al cambiar de producto o de lote.',
        'Controles en proceso y su registro en tiempo real.',
        'Conciliación de rendimientos y justificación de las diferencias.',
        'Coordinación con calidad y mantenimiento cuando aparece una desviación.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende las BPM aplicadas al área donde vas a trabajar.',
        'Entrénate en el registro del lote: lo que no está escrito, no se hizo.',
        'Entiende los equipos: su limpieza, su calificación y sus puntos críticos.',
        'Suma liderazgo operativo si vas a coordinar turnos.',
      ] },
      SIGUIENTE([BPM, CAPA]),
    ],
    preguntas: [
      ['¿Por qué se registra mientras se trabaja y no al final?', 'Porque un registro hecho de memoria al terminar el turno no es evidencia de lo que pasó: es una reconstrucción, y así lo lee cualquier auditor.'],
      ['¿Por qué se concilian los rendimientos?', 'Porque una diferencia no explicada entre lo que entró y lo que salió puede significar producto perdido, mal contado o mal identificado, y eso hay que investigarlo.'],
    ],
  },

  'formulacion': {
    secciones: [
      { titulo: 'Qué es formular', parrafo: 'Formular es decidir con qué se acompaña un principio activo para que llegue estable, en la dosis correcta y de una forma que la persona pueda usar. Un buen formulador piensa a la vez en el laboratorio, en la planta y en quien va a tomar el producto.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Estudios de preformulación: solubilidad, compatibilidad con excipientes y estabilidad inicial.',
        'Diseño de la fórmula y del proceso, con sus parámetros críticos.',
        'Ensayos de desempeño de la forma farmacéutica.',
        'Soporte técnico al escalado y a los cambios durante la vida del producto.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Entiende el papel de cada tipo de excipiente, no solo su nombre.',
        'Aprende a leer un estudio de compatibilidad.',
        'Practica el diseño de experimentos para no probar a ciegas.',
        'Relaciónate con producción: una fórmula que no se puede fabricar no sirve.',
      ] },
      SIGUIENTE([VALIDACIONES, CONTROL]),
    ],
    preguntas: [
      ['¿Qué es la preformulación?', 'El estudio del principio activo antes de diseñar la fórmula: cómo se disuelve, cómo se degrada y con qué excipientes es compatible.'],
      ['¿Un genérico se formula igual que el original?', 'No necesariamente. Debe demostrar que se comporta de forma equivalente, pero su fórmula y su proceso pueden ser distintos.'],
    ],
  },

  'formulacion-cosmetica': {
    secciones: [
      { titulo: 'Qué es la formulación cosmética', parrafo: 'Es el diseño de productos de uso externo —cremas, champús, protectores— que deben ser seguros, estables y agradables de usar. Además de la química, pesa mucho la experiencia sensorial: textura, olor y cómo se siente el producto en la piel.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Diseño de emulsiones, geles y soluciones, con su sistema conservante.',
        'Ensayos de estabilidad física, química y microbiológica.',
        'Evaluación de la seguridad y del cumplimiento de los requisitos del producto.',
        'Ajuste del proceso de fabricación y del envase.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende los tipos de emulsión y por qué se rompen.',
        'Entiende el sistema conservante y cómo se comprueba su eficacia.',
        'Practica la evaluación sensorial con criterios, no por gusto personal.',
        'Conoce los requisitos aplicables antes de prometer un beneficio en la etiqueta.',
      ] },
      SIGUIENTE([CONTROL, REGULATORIO]),
    ],
    preguntas: [
      ['¿Un cosmético puede prometer efectos terapéuticos?', 'No. Si el producto pretende tratar o prevenir una enfermedad, deja de ser cosmético y pasa a otra categoría, con otros requisitos.'],
      ['¿Por qué se hace el reto microbiológico?', 'Para demostrar que el conservante protege el producto durante todo su uso, incluso después de abierto y manipulado.'],
    ],
  },

  'investigacion-y-desarrollo': {
    secciones: [
      { titulo: 'Qué es investigación y desarrollo', parrafo: 'Es convertir una idea en un producto que se puede fabricar, registrar y vender. Combina trabajo experimental, lectura de literatura y mucha documentación: lo que no queda registrado no se puede defender después ante la autoridad sanitaria.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Búsqueda de antecedentes y vigilancia tecnológica antes de empezar.',
        'Diseño experimental y desarrollo de la fórmula y del proceso.',
        'Desarrollo y transferencia de los métodos analíticos que acompañan al producto.',
        'Preparación de la información técnica que sustenta el expediente.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a leer y resumir literatura técnica con criterio.',
        'Practica el diseño de experimentos: ahorra meses de ensayo y error.',
        'Documenta como si alguien fuera a auditarlo, porque va a ocurrir.',
        'Entiende desde el inicio qué pedirá el trámite regulatorio.',
      ] },
      SIGUIENTE([VALIDACIONES, REGULATORIO]),
    ],
    preguntas: [
      ['¿Qué se documenta en un cuaderno de laboratorio?', 'El objetivo, lo que se hizo, lo que se observó y lo que se concluyó, con fecha y firma. También los ensayos que no funcionaron: suelen ser los más útiles.'],
      ['¿Cuándo se involucra a asuntos regulatorios?', 'Desde el principio. Un desarrollo que ignora los requisitos del registro suele terminar repitiendo estudios.'],
    ],
  },

  'diseno-de-experimentos': {
    secciones: [
      { titulo: 'Qué es el diseño de experimentos', parrafo: 'Es planear los ensayos para obtener la mayor información con el menor número de corridas, cambiando varios factores a la vez de forma ordenada. Permite ver no solo el efecto de cada factor, sino cómo interactúan entre ellos, algo que probar de uno en uno nunca muestra.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Optimización de una fórmula o de un proceso de fabricación.',
        'Estudios de robustez de un método analítico.',
        'Definición del espacio de diseño y de los rangos de operación.',
        'Resolución de problemas cuando hay muchas causas posibles.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende la diferencia entre diseños de cribado y de optimización.',
        'Practica con un diseño factorial sencillo antes de pasar a superficies de respuesta.',
        'Entiende el análisis de varianza lo suficiente para interpretarlo.',
        'Usa una herramienta estadística, pero no le delegues el criterio.',
      ] },
      SIGUIENTE([VALIDACIONES, RIESGOS]),
    ],
    preguntas: [
      ['¿Para qué sirve si ya tengo experiencia en el proceso?', 'Para confirmar con datos lo que la experiencia sugiere y, sobre todo, para encontrar interacciones que la intuición no ve.'],
      ['¿Necesito saber mucha estadística?', 'Para empezar, no: con entender factores, niveles, réplicas e interacciones alcanza para diseños sencillos y bien hechos.'],
    ],
  },

  'regulacion-sanitaria': {
    secciones: [
      { titulo: 'Qué es la regulación sanitaria', parrafo: 'Es el conjunto de reglas que decide qué puede venderse como medicamento, cosmético, dispositivo o alimento, en qué condiciones y con qué información. Saber interpretarlas evita que una empresa desarrolle durante meses algo que después no puede comercializar.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Clasificar un producto y saber qué requisitos le aplican.',
        'Leer una norma nueva y traducirla en tareas concretas para cada área.',
        'Revisar etiquetas, insertos y publicidad frente a lo aprobado.',
        'Preparar a la empresa para una visita de inspección.',
      ] },
      { titulo: 'Las normas que vas a usar', lista: [
        'Decreto 677 de 1995 y sus modificaciones: régimen de registros sanitarios de medicamentos.',
        'Decreto 4725 de 2005: dispositivos médicos.',
        'Resolución 1896 de 2023: información, promoción y publicidad de medicamentos.',
      ] },
      SIGUIENTE([REGULATORIO, TRAMITES]),
    ],
    preguntas: [
      ['¿Dónde se consultan las normas vigentes?', 'En las páginas oficiales del Ministerio de Salud y del INVIMA, y en el sistema único de información normativa. Conviene verificar siempre la versión vigente y sus modificaciones.'],
      ['¿La regulación es igual en todos los países?', 'No. Hay principios comunes y guías internacionales, pero cada país define sus trámites y requisitos, y un registro no se traslada automáticamente.'],
    ],
  },

  'asuntos-regulatorios': {
    secciones: [
      { titulo: 'Qué hace asuntos regulatorios', parrafo: 'Es el área que consigue y mantiene el permiso para que un producto esté en el mercado: arma los expedientes, responde a la autoridad sanitaria y avisa a la empresa cuándo un cambio obliga a un trámite. Trabaja con plazos y con detalle, porque un expediente incompleto se devuelve.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Registro sanitario nuevo, su renovación y sus modificaciones.',
        'Respuesta a requerimientos con la información técnica de las áreas.',
        'Evaluación regulatoria de los controles de cambios.',
        'Vigilancia de la normativa y de su impacto en el portafolio.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Entiende el sistema sanitario colombiano y el papel del INVIMA.',
        'Aprende a armar un expediente completo y ordenado.',
        'Especialízate en un tipo de producto y luego amplía.',
        'Suma inglés técnico para las guías internacionales.',
      ] },
      SIGUIENTE([REGULATORIO, TRAMITES]),
    ],
    preguntas: [
      ['¿Qué es un requerimiento?', 'La solicitud formal de la autoridad para aclarar o completar un expediente. Tiene plazo, y responderlo tarde o a medias puede costar el trámite.'],
      ['¿Se puede trabajar en regulatorio sin ser químico farmacéutico?', 'Depende del cargo y del tipo de producto; algunas responsabilidades están reservadas por la norma al profesional habilitado, y otras no.'],
    ],
  },

  'dossiers-regulatorios': {
    secciones: [
      { titulo: 'Qué es un dossier regulatorio', parrafo: 'Es el expediente técnico que reúne todo lo que demuestra que un producto es seguro, eficaz y de calidad: su fabricación, sus controles, su estabilidad y su información para el paciente. Armarlo es tanto trabajo técnico como de orden.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Compilación de la información de calidad del principio activo y del producto.',
        'Revisión de coherencia: que lo que dice un módulo no contradiga a otro.',
        'Mantenimiento del expediente a lo largo de la vida del producto.',
        'Preparación de las variaciones cuando algo cambia.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende la estructura del expediente y qué va en cada parte.',
        'Practica revisando documentos ajenos: el ojo se entrena con errores reales.',
        'Lleva un control de versiones estricto.',
        'Súmale gestión documental e inglés técnico.',
      ] },
      SIGUIENTE([TRAMITES, REGULATORIO]),
    ],
    preguntas: [
      ['¿Qué es el formato común técnico?', 'Una forma estandarizada de organizar el expediente en módulos, adoptada por muchas agencias para que la información se encuentre siempre en el mismo lugar.'],
      ['¿Quién arma el dossier?', 'Lo coordina asuntos regulatorios, pero la información la aportan desarrollo, producción, calidad y, cuando aplica, el área médica.'],
    ],
  },

  'farmacovigilancia': {
    secciones: [
      { titulo: 'Qué es la farmacovigilancia', parrafo: 'Es la vigilancia de lo que pasa con los medicamentos una vez que la gente los usa: detectar, evaluar y prevenir los efectos no deseados. Los estudios previos al registro se hacen en pocos miles de personas y en condiciones controladas; muchos riesgos solo aparecen después, en el uso real.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Recepción y registro de reportes de sospecha de reacción adversa.',
        'Evaluación de la causalidad y de la gravedad de cada caso.',
        'Detección de señales a partir del conjunto de los casos.',
        'Reporte a la autoridad sanitaria y medidas de minimización del riesgo.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende qué es un caso válido y qué datos mínimos necesita.',
        'Practica la evaluación de causalidad con algoritmos reconocidos.',
        'Entiende los plazos de reporte, que son distintos según la gravedad.',
        'Súmale lectura crítica de evidencia para evaluar señales.',
      ] },
      SIGUIENTE([CALIDAD, REGULATORIO]),
    ],
    preguntas: [
      ['¿Quién puede reportar una reacción adversa?', 'Cualquier profesional de la salud y también el paciente. El reporte no acusa a nadie: sirve para conocer mejor el perfil de seguridad del medicamento.'],
      ['¿Qué es una señal?', 'Una información que sugiere una posible relación nueva entre un medicamento y un evento, y que amerita investigarse. Una señal no es todavía una conclusión.'],
    ],
  },

  'gestion-de-casos-de-seguridad': {
    secciones: [
      { titulo: 'Qué es la gestión de casos de seguridad', parrafo: 'Es el trabajo diario de la farmacovigilancia: recibir un reporte, comprobar que esté completo, codificarlo, evaluarlo y enviarlo a tiempo. Es un proceso con plazos estrictos donde la calidad del dato determina lo que después se puede analizar.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Validación del caso: paciente identificable, notificador, medicamento y evento.',
        'Codificación con diccionarios estandarizados de términos médicos.',
        'Seguimiento para completar la información faltante.',
        'Control de los plazos de envío según la gravedad y el tipo de caso.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende los cuatro elementos mínimos de un caso válido.',
        'Entrénate en codificación: la consistencia es lo que permite agregar datos.',
        'Organiza tu trabajo por vencimientos, no por orden de llegada.',
        'Cuida la confidencialidad de los datos del paciente en todo momento.',
      ] },
      SIGUIENTE([CALIDAD, REGULATORIO]),
    ],
    preguntas: [
      ['¿Qué hace que un caso sea válido?', 'Que tenga un paciente identificable, un notificador identificable, al menos un medicamento sospechoso y al menos un evento adverso.'],
      ['¿Qué pasa con los datos del paciente?', 'Se manejan de forma confidencial y seudonimizada: el reporte necesita datos clínicos, no la identidad de la persona.'],
    ],
  },

  'evaluacion-de-causalidad': {
    secciones: [
      { titulo: 'Qué es la evaluación de causalidad', parrafo: 'Es decidir, de forma estructurada, qué tan probable es que un medicamento haya causado un evento. Se usan algoritmos con preguntas fijas —secuencia temporal, respuesta al retiro, explicaciones alternativas— para que la conclusión no dependa de la impresión de quien evalúa.' },
      { titulo: 'Qué se analiza', lista: [
        'Secuencia temporal: ¿el evento ocurrió después de iniciar el medicamento?',
        'Qué pasó al suspenderlo y, si se volvió a administrar, qué pasó entonces.',
        'Explicaciones alternativas: la enfermedad de base, otros medicamentos.',
        'Si el evento es conocido para ese principio activo.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende un algoritmo reconocido y aplícalo siempre igual.',
        'Practica con casos resueltos y compara tu conclusión con la del evaluador.',
        'Documenta el razonamiento, no solo la categoría final.',
        'Acepta la incertidumbre: muchas veces la categoría correcta es «posible».',
      ] },
      SIGUIENTE([CALIDAD, CAPA]),
    ],
    preguntas: [
      ['¿Por qué usar un algoritmo?', 'Porque hace comparable la evaluación entre personas y entre centros, y obliga a considerar las explicaciones alternativas antes de concluir.'],
      ['¿La causalidad prueba que el medicamento causó el daño?', 'No en un caso individual. Indica cuán compatible es la información con esa hipótesis; la prueba viene del conjunto de los casos y de los estudios.'],
    ],
  },

  'medical-affairs': {
    secciones: [
      { titulo: 'Qué es Medical Affairs', parrafo: 'Es el puente entre la evidencia científica y la práctica clínica: resuelve preguntas médicas con datos, acompaña estudios y lleva a la empresa lo que la práctica real está mostrando. Su valor está en la independencia científica, no en la venta.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Respuesta a consultas médicas con información referenciada.',
        'Intercambio científico con profesionales de la salud.',
        'Revisión médica de materiales y de información para pacientes.',
        'Apoyo a estudios posteriores al registro y a publicaciones.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Domina la lectura crítica de evidencia.',
        'Aprende a explicar un estudio a quien no lo leyó, sin exagerar su alcance.',
        'Conoce los límites de lo que se puede decir fuera de lo aprobado.',
        'Súmale comunicación científica y manejo de fuentes.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿En qué se diferencia de mercadeo?', 'En el objetivo y en las reglas: Medical Affairs responde preguntas científicas y no promueve el uso de un producto; la promoción tiene normas propias y está separada.'],
      ['¿Qué formación se necesita?', 'Suele pedirse formación en ciencias de la salud y capacidad demostrada de leer y comunicar evidencia; el área clínica se aprende en el camino.'],
    ],
  },

  'comunicacion-cientifica': {
    secciones: [
      { titulo: 'Qué es la comunicación científica', parrafo: 'Es contar algo complejo sin deformarlo: elegir qué entra, qué se omite y con qué palabras, de modo que quien escucha entienda y pueda decidir. Lo difícil no es simplificar, sino simplificar sin prometer de más.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Materiales para profesionales de la salud y para pacientes.',
        'Presentaciones de resultados y resúmenes de evidencia.',
        'Redacción de artículos, informes técnicos y respuestas a consultas.',
        'Aclaración pública cuando circula información errónea.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Escribe la idea principal en una frase antes de redactar el resto.',
        'Cita siempre la fuente y el año; sin eso, no es comunicación científica.',
        'Evita el superlativo: «reduce el riesgo» exige decir cuánto y en quién.',
        'Pide que alguien ajeno al tema lea tu texto y te lo explique de vuelta.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Se puede hablar de medicamentos en redes sociales?', 'La información dirigida al público sobre medicamentos tiene reglas propias en Colombia, entre ellas la Resolución 1896 de 2023. Educar sobre una enfermedad no es lo mismo que promocionar un producto.'],
      ['¿Cómo se evita exagerar un resultado?', 'Diciendo el tamaño del efecto, en quién se midió y con qué incertidumbre, en vez de quedarse en que «hubo diferencia significativa».'],
    ],
  },

  'lectura-critica-de-evidencia': {
    secciones: [
      { titulo: 'Qué es la lectura crítica', parrafo: 'Es leer un estudio preguntándose si sus conclusiones se sostienen: a quién incluyó, con qué comparó, qué midió y qué tan grande fue el efecto. Un resultado estadísticamente significativo puede ser clínicamente irrelevante, y un estudio bien escrito puede estar mal diseñado.' },
      { titulo: 'Qué se revisa', lista: [
        'La pregunta y el diseño: ¿el diseño puede responderla?',
        'La población: ¿se parece a las personas que atiendo?',
        'El desenlace: ¿importa de verdad o es un sustituto?',
        'El tamaño del efecto y su intervalo de confianza, no solo el valor p.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a distinguir los tipos de estudio y qué puede concluir cada uno.',
        'Usa una lista de verificación hasta que el hábito sea automático.',
        'Lee la sección de métodos antes que la de conclusiones.',
        'Busca siempre el conflicto de interés y la fuente de financiación.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Qué es un desenlace sustituto?', 'Una medida intermedia, como un valor de laboratorio, que se usa en lugar del desenlace que importa, como un infarto. A veces se correlacionan y a veces no.'],
      ['¿El valor p dice qué tan importante es un hallazgo?', 'No. Indica qué tan compatible es el dato con el azar, no el tamaño ni la relevancia del efecto.'],
    ],
  },

  'pensamiento-critico': {
    secciones: [
      { titulo: 'Qué es el pensamiento crítico', parrafo: 'Es revisar los supuestos antes de decidir: qué estoy dando por cierto, con qué evidencia, qué explicación alternativa no he considerado. En calidad y en salud es lo que separa una investigación útil de una que confirma lo que ya se creía.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Investigaciones de desviaciones y de resultados fuera de especificación, donde la primera explicación casi nunca es la causa real.',
        'Evaluación de propuestas de proveedores y de soluciones técnicas, separando lo que se demuestra de lo que se promete.',
        'Decisiones con información incompleta y plazos cortos, reconociendo qué se sabe y qué se está suponiendo.',
        'Revisión del propio trabajo antes de presentarlo, buscando el punto débil antes de que lo encuentre otro.',
        'Lectura de informes ajenos, para distinguir el dato de la interpretación que alguien ya le puso encima.',
      ] },
      { titulo: 'Cómo desarrollarlo', pasos: [
        'Escribe la conclusión y, debajo, la evidencia que la sostiene.',
        'Busca deliberadamente lo que contradice tu hipótesis.',
        'Separa los hechos de las interpretaciones en tus informes.',
        'Acepta cambiar de opinión cuando aparece un dato mejor.',
      ] },
      SIGUIENTE([CAPA, CURSOS]),
    ],
    preguntas: [
      ['¿Es lo mismo que ser desconfiado?', 'No. Es exigir evidencia proporcional a lo que se afirma, incluidas las propias afirmaciones.'],
      ['¿Cómo se entrena?', 'Con casos: revisar investigaciones cerradas y preguntarse si la causa raíz identificada explica de verdad lo que ocurrió.'],
    ],
  },

  'mejora-continua': {
    secciones: [
      { titulo: 'Qué es la mejora continua', parrafo: 'Es hacer que las mejoras duren: medir cómo está un proceso, cambiar algo con una hipótesis clara, verificar si mejoró y dejarlo estandarizado. Sin medición antes y después, lo que hay es actividad, no mejora.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Reducción de tiempos y de reprocesos en producción y en laboratorio.',
        'Proyectos de mejora con indicadores definidos.',
        'Estandarización del trabajo y actualización de procedimientos.',
        'Seguimiento para que la mejora no se pierda al cambiar el personal.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende el ciclo planear, hacer, verificar y actuar.',
        'Elige un indicador que de verdad refleje el problema.',
        'Haz cambios pequeños y medibles antes que reformas grandes.',
        'Documenta el nuevo estándar: si no queda escrito, se deshace.',
      ] },
      SIGUIENTE([CALIDAD, CAPA]),
    ],
    preguntas: [
      ['¿Por dónde se empieza?', 'Por medir. Sin una línea base no se puede demostrar que algo mejoró.'],
      ['¿Se puede aplicar en un servicio farmacéutico pequeño?', 'Sí. Los problemas de flujo, esperas y reprocesos existen en cualquier tamaño, y las herramientas son las mismas.'],
    ],
  },

  'lean': {
    secciones: [
      { titulo: 'Qué es Lean', parrafo: 'Lean es una forma de mirar el trabajo buscando lo que no aporta valor: esperas, transportes, inventarios, movimientos y reprocesos. El objetivo no es trabajar más rápido, sino quitar del camino lo que estorba.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Mapeo del flujo de valor para ver dónde se pierde el tiempo.',
        'Organización del puesto de trabajo y gestión visual.',
        'Reducción de tiempos de cambio entre productos.',
        'Trabajo estandarizado y solución de problemas en el lugar donde ocurren.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a identificar los desperdicios con ejemplos de tu propia área.',
        'Practica un mapeo de flujo sencillo, con tiempos reales.',
        'Empieza por un piloto acotado antes de proponer cambios grandes.',
        'Involucra a quien hace el trabajo: sabe dónde está el problema.',
      ] },
      SIGUIENTE([CALIDAD, CURSOS]),
    ],
    preguntas: [
      ['¿Lean sirve en un entorno regulado?', 'Sí, siempre que los cambios pasen por control de cambios y no toquen lo que está validado sin evaluarlo.'],
      ['¿Es lo mismo que Six Sigma?', 'No. Lean ataca el desperdicio y el flujo; Six Sigma, la variabilidad y los defectos. Se complementan.'],
    ],
  },

  'six-sigma': {
    secciones: [
      { titulo: 'Qué es Six Sigma', parrafo: 'Es una forma de resolver problemas con datos, siguiendo cinco etapas: definir, medir, analizar, mejorar y controlar. Su aporte es la disciplina: no se proponen soluciones hasta haber medido y entendido la causa.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Problemas crónicos de rendimiento, de variabilidad o de defectos.',
        'Análisis de capacidad de proceso y de fuentes de variación.',
        'Validación de la mejora con datos antes y después.',
        'Plan de control para sostener el resultado.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende estadística descriptiva y gráficos de control.',
        'Practica definiendo bien el problema: la mayoría de proyectos falla ahí.',
        'Mide primero el sistema de medición; si no es confiable, nada lo es.',
        'Cierra siempre con el plan de control.',
      ] },
      SIGUIENTE([CALIDAD, RIESGOS]),
    ],
    preguntas: [
      ['¿Necesito una certificación de cinturón?', 'Ayuda a ordenar el aprendizaje, pero lo que pesa es haber conducido un proyecto real con datos y resultados medidos.'],
      ['¿Sirve para procesos de laboratorio?', 'Sí. Variabilidad entre analistas, repeticiones y tiempos de respuesta son problemas típicos de este enfoque.'],
    ],
  },

  'gestion-de-proyectos': {
    secciones: [
      { titulo: 'Qué es gestionar un proyecto', parrafo: 'Es llevar un objetivo con fecha desde la idea hasta el cierre, coordinando personas que no dependen de ti. La mayor parte del trabajo es anticipar: ver el riesgo antes de que sea retraso y la decisión antes de que sea urgencia.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Alcance, entregables y criterios de aceptación acordados por escrito.',
        'Cronograma con dependencias y holguras realistas.',
        'Gestión de riesgos del proyecto y plan de respuesta.',
        'Reuniones de seguimiento cortas, con decisiones registradas.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a escribir un alcance que impida discusiones después.',
        'Practica con un cronograma real y su ruta crítica.',
        'Lleva un registro de riesgos vivo, no uno que se abre y se olvida.',
        'Cierra formalmente: lecciones aprendidas incluidas.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Hace falta una metodología formal?', 'Para proyectos pequeños basta con alcance, cronograma, riesgos y seguimiento. La metodología ayuda cuando crecen el equipo y la complejidad.'],
      ['¿Qué hace fracasar más proyectos?', 'Un alcance mal definido y supuestos que nadie verificó al comienzo.'],
    ],
  },

  'liderazgo-operativo': {
    secciones: [
      { titulo: 'Qué es el liderazgo operativo', parrafo: 'Es coordinar personas y decisiones en el día a día de una operación: turnos, prioridades, problemas que aparecen a mitad de un proceso. Se nota menos en los buenos días y mucho en los malos.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Asignación del trabajo según la competencia entrenada de cada persona.',
        'Decisiones de parar o continuar cuando algo se sale de control.',
        'Comunicación entre turnos y con las áreas de soporte.',
        'Acompañamiento y entrenamiento del equipo.',
      ] },
      { titulo: 'Cómo desarrollarlo', pasos: [
        'Aprende a dar instrucciones verificables, no generales.',
        'Practica la conversación difícil: un error se corrige mejor si se puede contar.',
        'Entiende los indicadores de tu área y compártelos con el equipo.',
        'Cuida la seguridad y la calidad por encima del cumplimiento del plan.',
      ] },
      SIGUIENTE([BPM, CURSOS]),
    ],
    preguntas: [
      ['¿Se puede liderar sin ser el jefe?', 'Sí. Coordinar un turno, un proyecto o una investigación es liderazgo, con o sin cargo.'],
      ['¿Qué se hace cuando el plan choca con la calidad?', 'Se detiene y se escala. En un entorno regulado, entregar a tiempo nunca justifica saltarse un control.'],
    ],
  },

  'analisis-de-datos': {
    secciones: [
      { titulo: 'Qué es el análisis de datos', parrafo: 'Es convertir datos en una respuesta: limpiarlos, entender qué significan, mirarlos desde varios ángulos y decir qué muestran y qué no. La parte más larga casi nunca es el análisis, sino preparar los datos y entender cómo se recogieron.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Seguimiento de indicadores de calidad, de producción y de servicio.',
        'Análisis de tendencias de resultados de laboratorio.',
        'Preparación de informes para la revisión por la dirección.',
        'Soporte a investigaciones, donde los datos ordenan la discusión.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende a limpiar datos: duplicados, formatos y valores imposibles.',
        'Domina la estadística descriptiva antes de la inferencial.',
        'Practica con datos reales de tu trabajo, aunque sean pocos.',
        'Súmale una herramienta: hoja de cálculo, Power BI, SQL o Python.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Por dónde empiezo sin saber programar?', 'Por una hoja de cálculo bien usada: tablas dinámicas, funciones de búsqueda y gráficos resuelven buena parte del trabajo diario.'],
      ['¿Qué error es el más común?', 'Analizar datos sin preguntar cómo se recogieron. Un dato mal capturado no se arregla con estadística.'],
    ],
  },

  'visualizacion-de-datos': {
    secciones: [
      { titulo: 'Qué es la visualización de datos', parrafo: 'Es elegir la forma gráfica que deja ver el dato sin adornarlo: la comparación correcta, la escala honesta y solo la tinta necesaria. Un buen gráfico se entiende sin que nadie lo explique.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Tableros de indicadores para el seguimiento de la operación.',
        'Gráficos de control y de tendencia en calidad y laboratorio.',
        'Presentaciones a dirección y a clientes.',
        'Informes donde la conclusión debe verse en segundos.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende qué gráfico corresponde a cada pregunta: comparar, distribuir, relacionar o seguir en el tiempo.',
        'Evita el gráfico circular cuando hay más de tres categorías.',
        'Empieza los ejes de magnitud en cero cuando la comparación depende del tamaño.',
        'Pon el título que diga la conclusión, no el nombre de la variable.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Qué hace que un tablero sea útil?', 'Que responda tres o cuatro preguntas concretas de quien lo mira y que se pueda leer sin manual.'],
      ['¿Cuántos colores conviene usar?', 'Los menos posibles y siempre con un significado fijo: el color que cambia de sentido entre gráficos confunde más que ayuda.'],
    ],
  },

  'excel': {
    secciones: [
      { titulo: 'Para qué sirve Excel en salud y en la industria', parrafo: 'Es la herramienta con la que se lleva buena parte del trabajo real: seguimientos, inventarios, indicadores y cálculos. Bien usada resuelve mucho; mal usada se convierte en un archivo que solo entiende quien lo hizo.' },
      { titulo: 'Qué conviene dominar', lista: [
        'Tablas y referencias estructuradas en lugar de rangos sueltos.',
        'Funciones de búsqueda, condicionales y de texto.',
        'Tablas dinámicas para resumir sin fórmulas complicadas.',
        'Validación de datos y protección de hojas para evitar errores de digitación.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Separa los datos de los cálculos y de la presentación, en hojas distintas.',
        'Documenta las fórmulas críticas: tú dentro de seis meses lo agradecerás.',
        'Aprende a limpiar datos antes de analizarlos.',
        'Cuando el archivo pase de unos miles de filas, considera SQL o Python.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Sirve una hoja de cálculo para un registro regulado?', 'Solo si cumple los requisitos de integridad de datos: control de acceso, trazabilidad de cambios y respaldo. Muchas hojas de uso diario no los cumplen.'],
      ['¿Qué función vale más la pena aprender primero?', 'Las tablas dinámicas: resuelven la mayoría de los resúmenes sin escribir una sola fórmula.'],
    ],
  },

  'sql': {
    secciones: [
      { titulo: 'Qué es SQL', parrafo: 'Es el lenguaje con el que se le pregunta a una base de datos. Aprenderlo cambia la relación con la información: en vez de pedir un reporte y esperar, se consulta directamente y se verifica lo que se afirma.' },
      { titulo: 'Qué conviene dominar', lista: [
        'Seleccionar, filtrar y ordenar: la base de todo.',
        'Agrupar y agregar para construir indicadores.',
        'Unir tablas, que es donde está casi toda la información útil.',
        'Subconsultas y funciones de ventana para análisis más finos.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Practica con una base pequeña y preguntas concretas de tu trabajo.',
        'Escribe la pregunta en español antes de escribirla en SQL.',
        'Comprueba siempre el número de filas tras una unión: ahí aparecen los duplicados.',
        'Guarda tus consultas: se reutilizan más de lo que parece.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Necesito saber programar para aprender SQL?', 'No. SQL se parece más a describir lo que quieres que a programar paso a paso.'],
      ['¿Sirve en el sector salud?', 'Sí. Historias clínicas, dispensación, inventarios y reportes regulatorios viven en bases de datos.'],
    ],
  },

  'python-para-datos': {
    secciones: [
      { titulo: 'Para qué sirve Python en el trabajo con datos', parrafo: 'Sirve para hacer reproducible lo que en una hoja de cálculo se hace a mano: limpiar, cruzar, analizar y generar el mismo informe cada mes sin repetir pasos. Si el trabajo se repite, vale la pena automatizarlo.' },
      { titulo: 'Qué conviene dominar', lista: [
        'Lectura y limpieza de datos tabulares.',
        'Agrupaciones, uniones y cálculo de indicadores.',
        'Gráficos para explorar antes de concluir.',
        'Guardar el análisis como un archivo que otra persona pueda volver a ejecutar.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Empieza automatizando un informe que hoy haces a mano.',
        'Aprende primero a manejar tablas de datos; lo demás viene después.',
        'Comenta el código pensando en quien lo herede.',
        'Versiona tus análisis para poder volver atrás.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Reemplaza a Excel?', 'No siempre. Excel es mejor para explorar y compartir algo pequeño; Python gana cuando el proceso se repite o los datos crecen.'],
      ['¿Cuánto toma aprender lo básico?', 'Con práctica constante en problemas propios, unas semanas bastan para automatizar tareas sencillas.'],
    ],
  },

  'power-bi': {
    secciones: [
      { titulo: 'Para qué sirve Power BI', parrafo: 'Permite conectar varias fuentes de datos, modelarlas y publicar tableros que se actualizan solos. Su ventaja frente a una hoja de cálculo no es el gráfico bonito, sino que el dato llega siempre de la misma fuente.' },
      { titulo: 'Qué conviene dominar', lista: [
        'Conexión y transformación de datos antes de modelar.',
        'Modelo de datos: tablas de hechos, dimensiones y relaciones.',
        'Medidas de cálculo bien escritas y documentadas.',
        'Publicación, permisos y actualización programada.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Dedica tiempo al modelo: un tablero lento casi siempre es un modelo mal armado.',
        'Empieza con tres indicadores que de verdad se usen.',
        'Define quién mantiene el tablero antes de publicarlo.',
        'Súmale visualización de datos para que el tablero se entienda.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Sirve para indicadores de calidad?', 'Sí, siempre que la fuente del dato sea confiable y el tablero no reemplace a los registros oficiales del sistema de calidad.'],
      ['¿Hace falta saber SQL?', 'No es obligatorio, pero ayuda mucho cuando los datos vienen de una base y hay que entender de dónde sale cada cifra.'],
    ],
  },

  'gobernanza-de-datos': {
    secciones: [
      { titulo: 'Qué es la gobernanza de datos', parrafo: 'Es definir quién responde por cada dato, con qué reglas se crea y se corrige, quién puede verlo y cómo se protege. Sin eso, cada área termina con su propia versión de la misma cifra.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Definición de dueños de datos y de diccionarios comunes.',
        'Reglas de calidad del dato y su medición.',
        'Permisos de acceso y protección de datos personales.',
        'Ciclo de vida: desde la captura hasta el archivo o la eliminación.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Empieza por un diccionario de los indicadores más discutidos.',
        'Asigna responsables por dato, no por sistema.',
        'Mide la calidad del dato con dos o tres reglas simples.',
        'Trata los datos personales con el cuidado que exige la ley.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Es lo mismo que integridad de datos?', 'No. La integridad asegura que un registro sea veraz y trazable; la gobernanza organiza quién manda sobre los datos y con qué reglas.'],
      ['¿Aplica a datos de salud?', 'Con más razón: son datos sensibles y su tratamiento tiene reglas estrictas de acceso y finalidad.'],
    ],
  },

  'inteligencia-artificial-aplicada': {
    secciones: [
      { titulo: 'Qué significa aplicar inteligencia artificial', parrafo: 'Es usar estas herramientas donde aportan y con controles: redactar borradores, resumir documentos, clasificar texto o apoyar búsquedas. La responsabilidad del resultado sigue siendo de la persona, y en entornos regulados eso no es negociable.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Borradores de procedimientos, informes y comunicaciones, siempre revisados.',
        'Resumen y búsqueda dentro de documentación extensa.',
        'Apoyo al análisis de datos y a la detección de patrones.',
        'Atención de preguntas frecuentes, con fuentes verificables.',
      ] },
      { titulo: 'Cómo desarrollarla con responsabilidad', pasos: [
        'Define qué información no puede salir de la organización antes de usar una herramienta.',
        'Verifica siempre los datos y las referencias: estas herramientas pueden inventarlos.',
        'Documenta dónde se usó y quién revisó el resultado.',
        'Empieza por tareas de bajo riesgo y evalúa antes de ampliar.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Se puede usar para decisiones de calidad?', 'Como apoyo, no como decisión. La evaluación y la firma siguen siendo de la persona responsable, y el proceso debe quedar documentado.'],
      ['¿Qué cuidado es el más importante?', 'No cargar información confidencial ni datos personales en herramientas que no estén autorizadas por la organización.'],
    ],
  },

  'calidad-de-proveedores': {
    secciones: [
      { titulo: 'Qué es la calidad de proveedores', parrafo: 'Es asegurar que lo que entra a la planta merece confianza: calificar al proveedor antes de comprarle, acordar por escrito qué responsabilidad tiene cada parte y vigilar su desempeño en el tiempo. Un problema de un proveedor se vuelve un problema propio.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Calificación inicial: documentación, muestras y, según el riesgo, auditoría.',
        'Acuerdos de calidad que definen responsabilidades.',
        'Seguimiento del desempeño: cumplimiento, rechazos y reclamos.',
        'Recalificación periódica según el riesgo del material.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Clasifica los materiales por criticidad antes de definir exigencias.',
        'Aprende a leer un certificado de análisis y a verificarlo.',
        'Practica auditorías a proveedores como acompañante.',
        'Lleva indicadores por proveedor, no solo por lote.',
      ] },
      SIGUIENTE([AUDITORIA, RIESGOS]),
    ],
    preguntas: [
      ['¿Hay que auditar a todos los proveedores?', 'No. El alcance y la frecuencia se definen por el riesgo del material y por el desempeño del proveedor.'],
      ['¿Qué es un acuerdo de calidad?', 'El documento que define quién hace qué en materia de calidad entre las dos empresas: controles, notificación de cambios y manejo de desviaciones.'],
    ],
  },

  'gestion-ambiental': {
    secciones: [
      { titulo: 'Qué es la gestión ambiental', parrafo: 'Es hacerse cargo del impacto de la operación: residuos, vertimientos, emisiones y consumo de recursos, cumpliendo los permisos y buscando reducir lo que se puede reducir. En una planta farmacéutica los residuos tienen además requisitos especiales.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Clasificación, almacenamiento y disposición de residuos con gestores autorizados.',
        'Control de vertimientos y de consumo de agua y energía.',
        'Cumplimiento de permisos ambientales y de sus reportes.',
        'Destrucción documentada de producto no conforme o vencido.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende la clasificación de residuos y qué exige cada tipo.',
        'Conoce los permisos que tiene tu operación y sus obligaciones.',
        'Verifica que los gestores externos estén autorizados y entreguen certificados.',
        'Mide consumos: lo que no se mide no se reduce.',
      ] },
      SIGUIENTE([CALIDAD, CURSOS]),
    ],
    preguntas: [
      ['¿Qué pasa con los medicamentos vencidos?', 'Se gestionan como residuo especial, con disposición a través de un gestor autorizado y con certificado de destrucción que queda en el expediente.'],
      ['¿Lo ambiental es parte del sistema de calidad?', 'Suelen integrarse: comparten documentación, auditorías y mejora continua, aunque respondan a requisitos distintos.'],
    ],
  },

  'seguridad-y-salud-en-el-trabajo': {
    secciones: [
      { titulo: 'Qué es seguridad y salud en el trabajo', parrafo: 'Es identificar lo que puede hacer daño en el trabajo y controlarlo antes de que ocurra: químicos, equipos, posturas, turnos. Un entorno seguro también produce mejor: los accidentes paran líneas y cuestan vidas.' },
      { titulo: 'Dónde se usa en el trabajo', lista: [
        'Identificación de peligros y valoración de riesgos por puesto.',
        'Controles en la fuente, en el medio y, solo al final, en la persona.',
        'Manejo seguro de sustancias químicas y sus fichas de datos de seguridad.',
        'Investigación de incidentes y accidentes, con la misma lógica de causa raíz.',
      ] },
      { titulo: 'Cómo desarrollarla', pasos: [
        'Aprende la jerarquía de controles: el elemento de protección personal es el último recurso.',
        'Lee y entiende las fichas de seguridad de lo que manejas.',
        'Participa en una investigación de incidente.',
        'Involucra al equipo: quien hace la tarea ve el riesgo antes que nadie.',
      ] },
      SIGUIENTE([BPM, CURSOS]),
    ],
    preguntas: [
      ['¿Por qué el elemento de protección va al final?', 'Porque protege a una persona si se usa bien, mientras que eliminar o aislar el peligro protege a todas siempre.'],
      ['¿Un casi accidente se investiga?', 'Sí, y es la mejor oportunidad: avisa del problema sin que nadie haya salido lastimado.'],
    ],
  },

  'industria-farmaceutica': {
    secciones: [
      { titulo: 'Cómo funciona la industria farmacéutica', parrafo: 'Un medicamento recorre un camino largo: investigación, desarrollo, registro sanitario, fabricación, distribución y vigilancia una vez en el mercado. Entender ese ciclo ayuda a ubicar el propio trabajo y a hablar con las demás áreas.' },
      { titulo: 'Quiénes intervienen', lista: [
        'Laboratorios fabricantes, acondicionadores y maquiladores.',
        'Importadores, distribuidores y servicios farmacéuticos.',
        'La autoridad sanitaria, que autoriza, certifica e inspecciona.',
        'Instituciones de salud y profesionales que prescriben y dispensan.',
      ] },
      { titulo: 'Cómo orientarte', pasos: [
        'Aprende el recorrido de un producto, desde el desarrollo hasta la farmacia.',
        'Conoce las áreas de una planta y qué hace cada una.',
        'Identifica dónde encajan tus intereses: calidad, producción, regulatorio, clínico o datos.',
        'Empieza por un curso general y profundiza después.',
      ] },
      SIGUIENTE([BPM, REGULATORIO]),
    ],
    preguntas: [
      ['¿Qué áreas emplean más químicos farmacéuticos?', 'Calidad, producción, asuntos regulatorios, farmacovigilancia y servicios farmacéuticos, además de la docencia y la investigación.'],
      ['¿Hace falta experiencia en planta para empezar?', 'No siempre. Muchas personas entran por documentación, laboratorio o regulatorio y después se mueven.'],
    ],
  },

  'hoja-de-vida-profesional': {
    secciones: [
      { titulo: 'Qué hace buena a una hoja de vida', parrafo: 'Que quien la lee entienda en treinta segundos qué sabes hacer y con qué evidencia. No es una lista de cargos: es la descripción de lo que lograste, en qué contexto y con qué resultado.' },
      { titulo: 'Qué revisar antes de enviarla', lista: [
        'Un título claro de lo que eres y buscas, arriba del todo.',
        'Logros con verbo, objeto y resultado, en vez de funciones copiadas.',
        'Palabras que la oferta usa, si de verdad corresponden a tu experiencia.',
        'Una sola página si tienes menos de cinco años de experiencia.',
      ] },
      { titulo: 'Cómo mejorarla', pasos: [
        'Escribe primero todo y después recorta sin piedad.',
        'Cambia «responsable de» por lo que efectivamente hiciste y qué cambió.',
        'Pide que alguien la lea en un minuto y te diga qué entendió.',
        'Adáptala a cada vacante: no hace falta reescribirla entera, sí el encabezado.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Conviene poner foto?', 'En Colombia es habitual, pero no es obligatorio y no debería pesar en la decisión. Lo que decide es el contenido.'],
      ['¿Qué hago si no tengo experiencia?', 'Muestra prácticas, proyectos de grado, cursos con proyecto y trabajo voluntario, con lo que hiciste y aprendiste en cada uno.'],
    ],
  },

  'busqueda-de-empleo': {
    secciones: [
      { titulo: 'Cómo buscar trabajo con método', parrafo: 'Buscar empleo es un proyecto: tiene objetivo, actividades y seguimiento. Postularse en masa cansa y da poco; funciona mejor elegir pocas vacantes que encajen y preparar bien cada una.' },
      { titulo: 'Qué conviene hacer', lista: [
        'Definir dos o tres perfiles objetivo realistas con tu experiencia.',
        'Llevar un registro de postulaciones, fechas y respuestas.',
        'Cuidar el perfil profesional en línea tanto como la hoja de vida.',
        'Cultivar contactos antes de necesitarlos, no solo cuando hace falta.',
      ] },
      { titulo: 'Cómo sostener la búsqueda', pasos: [
        'Reserva horas fijas por semana en vez de buscar a ratos.',
        'Prepara una presentación breve de ti que puedas decir sin leer.',
        'Pide retroalimentación cuando te descarten; a veces la dan.',
        'Sigue aprendiendo mientras buscas: llena el vacío del currículo y mejora tu ánimo.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Sirve postularse a todo?', 'Casi nunca. Una postulación preparada para una vacante que encaja rinde más que veinte genéricas.'],
      ['¿Cuánto tarda una búsqueda?', 'Depende del perfil, de la ciudad y del momento. Por eso conviene medir actividades propias, que sí controlas, y no solo resultados.'],
    ],
  },

  'entrevista-profesional': {
    secciones: [
      { titulo: 'Cómo prepararse para una entrevista', parrafo: 'Una entrevista se prepara con ejemplos. Quien selecciona quiere saber qué hiciste ante una situación concreta, no qué opinas que debería hacerse. Tener cinco o seis historias bien contadas cubre casi cualquier pregunta.' },
      { titulo: 'Qué preparar', lista: [
        'Ejemplos con situación, lo que hiciste y el resultado.',
        'Un relato breve de tu trayectoria, de dos minutos.',
        'Preguntas propias sobre el cargo, el equipo y lo que se espera a los seis meses.',
        'Información de la empresa y de su área, no solo de su página de inicio.',
      ] },
      { titulo: 'Durante la conversación', pasos: [
        'Responde lo que te preguntan y después amplía, no al revés.',
        'Si no sabes algo, dilo y cuenta cómo lo resolverías.',
        'Habla de lo que hiciste tú y de lo que hizo el equipo, sin apropiarte de todo.',
        'Cierra preguntando por los siguientes pasos y los tiempos.',
      ] },
      SIGUIENTE([CURSOS]),
    ],
    preguntas: [
      ['¿Qué hago si me preguntan por un error?', 'Cuenta uno real, qué aprendiste y qué cambiaste después. Decir que nunca te has equivocado resta credibilidad.'],
      ['¿Conviene preguntar por el salario?', 'Sí, en el momento adecuado y con naturalidad. Es información necesaria para ambas partes.'],
    ],
  },
};
