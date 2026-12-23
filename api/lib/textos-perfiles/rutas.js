/**
 * Texto editorial de las 10 rutas (/rutas/<slug>), 23-dic-2026.
 * Complementa lo que dice la base (resumen, pasos, nivel y duración): cómo
 * se recorre la ruta, qué se necesita antes de empezar, qué queda al
 * terminar y preguntas frecuentes. Solo normas verificadas en su fuente y
 * enlaces que existen en edvanta.co.
 */
const CURSOS = ['Ver todos los cursos', '/cursos'];
const RUTAS = ['Ver todas las rutas', '/rutas'];
const COMPETENCIAS = ['Ver las competencias', '/competencias'];
const BPM = ['Curso gratis: Buenas Prácticas de Manufactura (BPM)', '/curso-de-buenas-practicas-de-manufactura-bpm'];
const CAPA = ['Curso gratis: Gestión de Desviaciones y CAPA', '/curso-de-gestion-de-desviaciones-y-capa'];
const CALIDAD = ['Curso gratis: Gestión de Calidad Farmacéutica', '/curso-de-gestion-de-calidad-farmaceutica'];
const RIESGOS = ['Curso gratis: Gestión de Riesgos en la Calidad Farmacéutica', '/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica'];
const VALIDA = ['Curso gratis: Validaciones y Calificaciones', '/curso-de-validaciones-y-calificaciones'];
const CONTROL = ['Curso gratis: Control de Calidad de Medicamentos', '/curso-de-control-de-calidad-de-medicamentos'];
const REGULATORIO = ['Curso gratis: Asuntos Regulatorios Farmacéuticos en Colombia', '/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia'];
const TRAMITES = ['Curso gratis: Gestión Documental de Trámites ante el INVIMA', '/curso-de-gestion-documental-de-tramites-ante-el-invima'];
const GDF = ['Curso gratis: Buenas Prácticas de Documentación Farmacéutica', '/curso-de-buenas-practicas-de-documentacion-farmaceutica'];
const SIGUIENTE = (enlaces) => ({ titulo: 'Para dónde seguir', parrafo: 'Los cursos de la ruta son gratuitos y se pueden tomar en el orden que propone, o sueltos si ya dominas una parte.', enlaces });

export const TEXTOS_RUTAS = {
  'farmacovigilancia': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Va del sistema de farmacovigilancia al trabajo diario con casos: recibir un reporte, validarlo, evaluar la causalidad y entender cuándo un conjunto de casos se convierte en una señal. Es la ruta de quien quiere trabajar en seguridad de medicamentos, dentro de la industria o en una institución de salud.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Bases de farmacología: para qué sirve un medicamento y qué efectos se le conocen.',
        'Orden y disciplina documental: aquí los plazos son estrictos.',
        'Lectura de inglés técnico, porque buena parte de las guías está en ese idioma.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Reconocer un caso válido y completar la información que falta.',
        'Evaluar causalidad con un algoritmo reconocido y documentar el razonamiento.',
        'Diferenciar la evaluación de un caso individual del análisis del conjunto.',
        'Manejar datos sensibles de pacientes con el cuidado que exige la ley.',
      ] },
      SIGUIENTE([CURSOS, COMPETENCIAS]),
    ],
    preguntas: [
      ['¿Esta ruta sirve si trabajo en una IPS y no en la industria?', 'Sí. Las instituciones prestadoras también reportan sospechas de reacciones adversas y necesitan quien sepa evaluarlas y notificarlas.'],
      ['¿Hace falta recorrerla en orden?', 'Es lo recomendable, porque cada paso supone el anterior. Si ya manejas el sistema, puedes entrar directo por la gestión de casos.'],
    ],
  },

  'asuntos-regulatorios': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Lleva del marco sanitario colombiano al armado de un expediente completo: qué pide la norma, cómo se organiza la información técnica y qué pasa cuando algo del producto cambia. Es la ruta de quien quiere trabajar con el INVIMA desde el lado de la empresa.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Lectura paciente de normas: aquí el detalle es el trabajo.',
        'Orden documental, porque un expediente incompleto se devuelve.',
        'Nociones de fabricación y control, para entender lo que se está radicando.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Identificar qué trámite necesita un producto según su clasificación.',
        'Armar y revisar un expediente técnico con coherencia entre sus partes.',
        'Responder un requerimiento dentro del plazo con la información correcta.',
        'Evaluar si un control de cambios obliga a una modificación del registro.',
      ] },
      SIGUIENTE([REGULATORIO, TRAMITES]),
    ],
    preguntas: [
      ['¿Dónde se verifica la norma vigente?', 'En las páginas oficiales del Ministerio de Salud y del INVIMA, revisando siempre las modificaciones posteriores a la norma original.'],
      ['¿Sirve para dispositivos médicos y cosméticos?', 'La lógica del trabajo es la misma, pero cada tipo de producto tiene su propio régimen; esta ruta se centra en medicamentos y sirve de base para los demás.'],
    ],
  },

  'control-de-calidad': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Va del laboratorio de análisis al criterio para decidir: qué se analiza, con qué método, cómo se demuestra que el método sirve y qué se hace cuando un resultado se sale de especificación. Es la ruta de quien quiere trabajar en el laboratorio de una planta farmacéutica.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Química analítica básica y manejo de material de laboratorio.',
        'Cuidado con los registros: el dato se escribe mientras se trabaja.',
        'Cabeza fría para investigar un resultado que no cuadra.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Entender qué demuestra cada parámetro de validación de un método.',
        'Leer un certificado de análisis y saber qué está respaldando.',
        'Investigar un resultado fuera de especificación por fases, sin repetir hasta que dé bien.',
        'Trabajar con integridad de datos en el laboratorio.',
      ] },
      SIGUIENTE([CONTROL, VALIDA]),
    ],
    preguntas: [
      ['¿Qué pasa si repito un análisis hasta que dé conforme?', 'Es una de las faltas más graves en un laboratorio regulado. La investigación de un resultado fuera de especificación tiene fases definidas y toda repetición debe estar justificada y documentada.'],
      ['¿Se puede entrar sin experiencia en planta?', 'Sí. Muchos analistas entran desde el laboratorio académico y aprenden el entorno regulado en el camino.'],
    ],
  },

  'validaciones-farmaceuticas': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Lleva de la calificación de equipos e instalaciones a la validación de procesos y de limpieza: demostrar con datos que algo hace siempre lo que debe hacer, y dejarlo documentado de forma que lo entienda quien no estuvo ahí.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Nociones de estadística descriptiva.',
        'Conocimiento del proceso o del equipo que vas a calificar.',
        'Capacidad de escribir protocolos claros antes de ejecutarlos.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Distinguir calificación de instalación, operación y desempeño.',
        'Redactar un protocolo con criterios de aceptación definidos de antemano.',
        'Entender el enfoque de ciclo de vida: diseño, calificación y verificación continua.',
        'Evaluar cuándo un cambio obliga a revalidar.',
      ] },
      SIGUIENTE([VALIDA, RIESGOS]),
    ],
    preguntas: [
      ['¿Por qué los criterios de aceptación van antes de ejecutar?', 'Porque definirlos después convierte la validación en una justificación de lo que salió, y eso es exactamente lo que la norma busca evitar.'],
      ['¿La validación se hace una sola vez?', 'No. El enfoque actual es de ciclo de vida: el proceso se vigila mientras esté en uso y se revalida cuando cambia algo que puede afectarlo.'],
    ],
  },

  'produccion-farmaceutica': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Va de las buenas prácticas de manufactura al trabajo en planta: cómo se ejecuta un lote, qué se registra mientras se trabaja, cómo se evita la contaminación cruzada y qué hacer cuando algo se sale de lo previsto.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Disposición para el trabajo por turnos y en equipo.',
        'Respeto por el procedimiento: en planta no se improvisa.',
        'Atención al detalle en el registro de cada paso.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Ejecutar y revisar un expediente de lote.',
        'Hacer un despeje de línea y entender por qué existe.',
        'Reconocer una desviación y reportarla a tiempo.',
        'Trabajar con las reglas de higiene, vestimenta y flujo de las áreas.',
      ] },
      SIGUIENTE([BPM, CAPA]),
    ],
    preguntas: [
      ['¿Esta ruta sirve para técnicos y auxiliares?', 'Sí. Está escrita para quien trabaja en el piso de planta, no solo para quien lo supervisa.'],
      ['¿Qué se hace si un paso no se registró en el momento?', 'Se reporta como desviación y se documenta la explicación. Completar el registro después, como si se hubiera hecho a tiempo, es una falta grave.'],
    ],
  },

  'investigacion-y-desarrollo': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Lleva de la idea de un producto a algo que se puede fabricar: preformulación, ensayos, diseño de experimentos y la información de estabilidad que después sostiene el expediente. Es la ruta de quien quiere trabajar en el laboratorio de desarrollo.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Curiosidad y tolerancia al ensayo que no funciona.',
        'Bases de tecnología farmacéutica y de química analítica.',
        'Orden en el cuaderno de laboratorio: lo que no se registra, se pierde.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Plantear un desarrollo con variables y respuestas definidas.',
        'Usar diseño de experimentos en lugar de probar de a una variable.',
        'Entender qué información de estabilidad se necesita y por qué.',
        'Documentar el desarrollo de forma que sirva para el registro sanitario.',
      ] },
      SIGUIENTE([CURSOS, COMPETENCIAS]),
    ],
    preguntas: [
      ['¿Se necesita posgrado para trabajar en desarrollo?', 'No siempre. Ayuda para investigación avanzada, pero en desarrollo farmacéutico pesa mucho la experiencia práctica de laboratorio.'],
      ['¿Qué distingue el desarrollo de la producción?', 'El desarrollo busca entender y definir; la producción ejecuta lo ya definido, con las variaciones mínimas que la validación permite.'],
    ],
  },

  'medical-affairs': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Va de la lectura crítica de un estudio a la conversación científica con profesionales de la salud: entender qué dice la evidencia, qué no dice, y explicarlo sin prometer de más. Es la ruta de quien quiere el lado médico de la industria, no el comercial.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Formación en ciencias de la salud o farmacéuticas.',
        'Inglés suficiente para leer artículos originales.',
        'Gusto por explicar y disposición para decir «no lo sabemos».',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Leer un ensayo clínico y juzgar la solidez de sus conclusiones.',
        'Responder una consulta médica con información referenciada.',
        'Reconocer el límite entre información científica y promoción.',
        'Preparar material médico con sus fuentes a la vista.',
      ] },
      SIGUIENTE([CURSOS, COMPETENCIAS]),
    ],
    preguntas: [
      ['¿Medical Affairs vende?', 'No. Su trabajo es científico y debe mantenerse separado de la promoción, que tiene sus propias reglas y responsables.'],
      ['¿Es solo para médicos?', 'No. Hay profesionales de farmacia, biología y otras áreas de la salud en estos equipos; lo que se exige es rigor y capacidad de comunicar evidencia.'],
    ],
  },

  'formulacion-cosmetica': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Lleva de los ingredientes a una fórmula que se sostiene: qué hace cada materia prima, cómo se estabiliza una emulsión, qué información de seguridad hace falta y qué exige la norma para poder vender el producto.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Bases de química y de tecnología farmacéutica.',
        'Paciencia para el ensayo y el ajuste fino.',
        'Rigor con los registros: una fórmula sin trazabilidad no se puede repetir.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Diseñar una fórmula con una función clara para cada ingrediente.',
        'Entender la estabilidad de una emulsión y qué la rompe.',
        'Saber qué información de seguridad y de eficacia se necesita.',
        'Distinguir lo que se puede afirmar de un cosmético de lo que no.',
      ] },
      SIGUIENTE([CURSOS, COMPETENCIAS]),
    ],
    preguntas: [
      ['¿Un cosmético puede prometer un efecto terapéutico?', 'No. Esa afirmación lo convertiría en otro tipo de producto, con otro régimen sanitario y otros requisitos.'],
      ['¿Sirve para emprender?', 'Sí, y conviene sumarle la parte regulatoria desde el comienzo: sin el permiso correspondiente, el producto no se puede comercializar.'],
    ],
  },

  'datos-para-la-industria-farmaceutica': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Va del dato crudo al indicador que alguien usa para decidir: limpiar, cruzar, analizar y presentar, con las exigencias propias de un entorno regulado, donde además hay que poder decir de dónde salió cada cifra.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Manejo sólido de hoja de cálculo.',
        'Conocimiento del proceso del que vienen los datos.',
        'Disposición a aprender una herramienta nueva, sea SQL, Power BI o Python.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Limpiar y preparar datos antes de analizarlos.',
        'Construir indicadores y tableros que se entiendan solos.',
        'Entender qué exige la integridad de datos en este sector.',
        'Explicar un análisis sin exagerar lo que muestra.',
      ] },
      SIGUIENTE([CURSOS, COMPETENCIAS]),
    ],
    preguntas: [
      ['¿Necesito saber programar?', 'No para empezar. Una hoja de cálculo bien usada resuelve mucho; la programación se suma cuando el trabajo se repite o los datos crecen.'],
      ['¿Qué tiene de especial el dato en farmacia?', 'Que debe ser atribuible, legible, contemporáneo, original y exacto. No basta con que el número sea correcto: hay que poder demostrar su origen.'],
    ],
  },

  'ia-para-profesionales-farmaceuticos': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Lleva de las nociones básicas a un uso con criterio: dónde estas herramientas ahorran trabajo real, dónde se equivocan, qué información no puede salir de la organización y cómo documentar que una persona revisó el resultado.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Conocimiento del propio trabajo: sin él no se puede juzgar la respuesta.',
        'Criterio para verificar datos y referencias.',
        'Claridad sobre qué información es confidencial.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Elegir tareas donde la herramienta aporta y otras donde estorba.',
        'Verificar lo que produce antes de usarlo.',
        'Entender los límites en documentación regulada.',
        'Proponer un uso responsable en tu área, por escrito.',
      ] },
      SIGUIENTE([CURSOS, COMPETENCIAS]),
    ],
    preguntas: [
      ['¿Puede firmar o aprobar un documento regulado?', 'No. La decisión y la firma son de la persona responsable; la herramienta puede apoyar la redacción, nunca reemplazar la revisión.'],
      ['¿Qué es lo primero que hay que cuidar?', 'No cargar información confidencial ni datos personales en herramientas que la organización no haya autorizado.'],
    ],
  },

  'aseguramiento-de-calidad-desde-cero': {
    secciones: [
      { titulo: 'Qué recorre esta ruta', parrafo: 'Es la puerta de entrada al mundo de la calidad farmacéutica para quien viene de cero: qué son las buenas prácticas, por qué existe tanto documento, cómo se investiga lo que sale mal y qué papel cumple cada área. Al final no eres experto, pero entiendes de qué se habla en una planta.' },
      { titulo: 'Con qué conviene llegar', lista: [
        'Ganas de leer procedimientos sin desesperarse.',
        'Atención al detalle, que es la materia prima de este trabajo.',
        'Nociones básicas de ciencias; el resto se explica en el camino.',
      ] },
      { titulo: 'Qué vas a poder hacer al terminar', lista: [
        'Entender qué exige una buena práctica de manufactura y por qué.',
        'Registrar y documentar como lo pide un entorno regulado.',
        'Participar en la investigación de una desviación.',
        'Ubicar qué hace cada área: producción, control, aseguramiento y regulatorio.',
      ] },
      SIGUIENTE([BPM, GDF, CALIDAD]),
    ],
    preguntas: [
      ['¿Sirve si no soy químico farmacéutico?', 'Sí. En una planta trabajan ingenieros, microbiólogos, técnicos y auxiliares, y todos necesitan esta base.'],
      ['¿Cuánto toma recorrerla?', 'Depende del tiempo que le dediques por semana; los cursos son gratuitos y se pueden retomar cuando puedas.'],
    ],
  },
};
