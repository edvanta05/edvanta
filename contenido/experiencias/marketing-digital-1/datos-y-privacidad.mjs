/**
 * Unidad 1, clase 3. Datos de salud y privacidad: lo que exige la ley
 * colombiana.
 *
 * Ley Estatutaria 1581 de 2012, artículos 3 a 26, leída completa en la
 * compilación jurídica del INVIMA. Artículos leídos en el texto completo de
 * PMC: Abdelhamid y otros, 2017, con su figura 2; Ni y otros, 2021, con su
 * figura 6. Leídos en el resumen de PubMed: Tangari y otros, 2021; Grundy y
 * otros, 2019.
 *
 * Rojas y la agencia son ficticias.
 */
import { LEY1581, ABDELHAMID, TANGARI, GRUNDY, NI } from './fuentes.mjs';

export default {
  titulo: 'Datos de salud y privacidad: lo que exige la ley colombiana',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase del Curso de Marketing Digital Farmacéutico. Todo proyecto digital en salud recoge datos: un correo, una edad, una glucometría, un diagnóstico. Hoy vas a ver por qué la ley colombiana trata los datos de salud como sensibles, qué debes pedir antes de usarlos y qué derechos tiene cada persona. También vas a ver qué hacen en la práctica muchas aplicaciones de salud con los datos de sus usuarios.',
  },
  objetivo: 'Al terminar vas a poder diseñar la recolección y el uso de datos de salud en un proyecto digital de acuerdo con la Ley 1581 de 2012.',
  gancho: {
    titulo: 'Al usar la aplicación acepta todo',
    texto: 'Rojas coordina un programa de apoyo a pacientes con diabetes. La agencia digital le presenta la nueva aplicación. Registra las glucometrías, la ubicación del teléfono y los medicamentos de cada paciente. Esos datos se enviarían a un proveedor de analítica que también vende publicidad. El registro tiene una sola casilla: «Al usar la aplicación acepta todo». La agencia dice que así lo hacen todas. ¿Tiene razón?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre mayor se toma la presión arterial en casa con un tensiómetro de brazo mientras una mujer a su lado anota los resultados en una libreta.',
      pie: 'Una cifra de presión anotada en casa es un dato de salud. Si pasa a una aplicación, la ley la protege como dato sensible.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/factores-que-influyen-en-compartir-datos-de-salud.webp', ancho: 759, alto: 380,
      credito: { fuente: 'Abdelhamid M, Gaia J, Sanders GL. J Med Internet Res. 2017;19(9):e169, figura 2', url: 'https://doi.org/10.2196/jmir.6877', licencia: 'CC BY 4.0' },
      alt: 'Modelo con cinco factores que apuntan a la intención de compartir información de salud por medios electrónicos. La preocupación por la privacidad tiene un coeficiente negativo de 0,160 y la confianza en los proveedores no es significativa.',
      pie: 'En una encuesta nacional de Estados Unidos, la preocupación por la privacidad fue el factor que más pesó en la intención de compartir datos de salud. Lo hizo en contra [2].',
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/derechos-del-titular-en-politicas-de-privacidad-de-apps.webp', ancho: 607, alto: 637,
      credito: { fuente: 'Ni Z, Wang Y, Qian Y. JMIR Mhealth Uhealth. 2021;9(1):e23409, figura 6', url: 'https://doi.org/10.2196/23409', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales con el porcentaje de cumplimiento de cada derecho del titular en las políticas de privacidad de aplicaciones para enfermedades crónicas. Ninguno supera el 50 % y obtener copias de los datos queda en el 15 %.',
      pie: 'Cuántas políticas de privacidad de aplicaciones chinas para enfermedades crónicas explicaban cada derecho de sus usuarios. Obtener copia de los propios datos apareció en solo el 15 % [5].',
    },
  ],
  activacion: [
    { pregunta: '¿Has leído alguna vez completa la política de privacidad de una aplicación antes de aceptarla?', respuesta: 'Casi nadie lo hace. Por eso la ley exige informar de forma clara y expresa, no esconder las condiciones.' },
    { pregunta: '¿Crees que una glucometría es un dato tan protegido como un número de cédula?', respuesta: 'Más aún. La ley clasifica los datos de salud como sensibles y en principio prohíbe tratarlos.' },
  ],
  objetivos: [
    'Explicar por qué los datos de salud son sensibles y cuándo pueden tratarse.',
    'Identificar los derechos del titular y los deberes de quien trata los datos.',
    'Reconocer los riesgos de privacidad de las aplicaciones de salud.',
    'Diseñar una autorización y un uso de datos que cumplan la ley.',
  ],
  conceptos: [
    { icono: 'Database', termino: 'Dato personal', definicion: 'Cualquier información vinculada o que pueda asociarse a una o varias personas naturales determinadas o determinables [1].' },
    { icono: 'Lock', termino: 'Dato sensible', definicion: 'Dato que afecta la intimidad del titular o cuyo uso indebido puede discriminarlo, como los relativos a la salud, a la vida sexual y los biométricos [1].' },
    { icono: 'Signature', termino: 'Autorización', definicion: 'Consentimiento previo, expreso e informado del titular para el tratamiento de sus datos personales [1].' },
    { icono: 'Building2', termino: 'Responsable del tratamiento', definicion: 'Persona natural o jurídica que decide sobre la base de datos o sobre el tratamiento de los datos [1].' },
    { icono: 'Users', termino: 'Encargado del tratamiento', definicion: 'Persona natural o jurídica que trata datos personales por cuenta del responsable [1].' },
  ],
  mapa: {
    centro: 'Datos de salud en proyectos digitales',
    ramas: [
      { titulo: 'Por qué importa', icono: 'ShieldCheck', nodos: ['Preocupación por la privacidad', 'Confianza', 'Intención de compartir'] },
      { titulo: 'Datos sensibles', icono: 'Lock', nodos: ['Prohibido en principio', 'Autorización explícita', 'Excepciones'] },
      { titulo: 'Principios', icono: 'Scale', nodos: ['Finalidad', 'Libertad', 'Seguridad'] },
      { titulo: 'Derechos y plazos', icono: 'Clock', nodos: ['Conocer y rectificar', 'Consultas y reclamos', 'Queja ante la SIC'] },
      { titulo: 'La práctica', icono: 'AlertTriangle', nodos: ['Terceros', 'Sin política', 'Derechos poco explicados'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué la privacidad decide si el paciente comparte',
      parrafos: [
        'Un estudio con más de 1600 participantes de una encuesta nacional de Estados Unidos analizó qué influye en la intención de compartir información de salud por medios electrónicos [2]. El factor con más peso fue la preocupación por la privacidad, y pesó en contra [2].',
        'También ayudaron a compartir la activación del paciente, su interés en el tema y la relación con su médico [2]. La conclusión de los autores fue que los pacientes están abiertos a compartir, pero siguen preocupados por su privacidad [2].',
        'Para un programa de apoyo a pacientes, esto no es un asunto legal aparte. Es la condición para que el programa funcione. Si el paciente no confía en lo que harás con sus datos, no los compartirá o los dará incompletos.',
      ],
    },
    {
      titulo: 'Los datos de salud son sensibles',
      parrafos: [
        'La Ley Estatutaria 1581 de 2012 desarrolla el derecho de toda persona a conocer, actualizar y rectificar la información que se recoja sobre ella [1]. Se aplica a los datos personales registrados en cualquier base de datos que pueda ser tratada por entidades públicas o privadas [1].',
        'La ley define el tratamiento como cualquier operación sobre datos personales: recolectar, almacenar, usar, circular o suprimir [1]. Una aplicación que registra glucometrías hace tratamiento desde el primer dato.',
        'Los datos relativos a la salud son datos sensibles [1]. Y su tratamiento está prohibido, salvo excepciones. La principal es que el titular haya dado su autorización explícita [1]. Otras son salvaguardar su interés vital cuando está incapacitado, defender un derecho en un proceso judicial o una finalidad histórica, estadística o científica con supresión de la identidad [1].',
        'La ley protege además de forma especial a niños, niñas y adolescentes. En el tratamiento de sus datos se asegura el respeto de sus derechos prevalentes [1].',
      ],
    },
    {
      titulo: 'Los principios que guían cada decisión',
      parrafos: [
        'La ley fija principios que se aplican juntos. Por el de finalidad, el tratamiento debe tener un propósito legítimo que se informa al titular [1]. Por el de libertad, solo puede hacerse con su consentimiento previo, expreso e informado [1].',
        'El principio de veracidad prohíbe tratar datos parciales, incompletos o que induzcan a error [1]. El de transparencia garantiza al titular saber en cualquier momento qué datos suyos existen [1].',
        'El principio de acceso restringido tiene una regla clave para lo digital. Los datos personales no públicos no pueden estar disponibles en internet, salvo que el acceso sea técnicamente controlable y limitado a los titulares o a terceros autorizados [1].',
        'El de seguridad exige medidas técnicas, humanas y administrativas para evitar adulteración, pérdida o acceso no autorizado [1]. Y el de confidencialidad obliga a guardar reserva, incluso después de terminar la relación con el tratamiento [1].',
      ],
    },
    {
      titulo: 'Autorización, información y deberes del responsable',
      parrafos: [
        'La autorización debe ser previa e informada y obtenerse por un medio que pueda consultarse después [1]. Una casilla escondida que dice aceptar todo no cumple esa exigencia si la persona no supo para qué daba sus datos.',
        'Al pedir la autorización, el responsable debe informar de forma clara y expresa cuatro cosas [1]. El tratamiento y su finalidad. Que responder preguntas sobre datos sensibles es facultativo. Los derechos del titular. Y quién es el responsable, con su dirección y teléfono [1]. Además, debe conservar prueba de haberlo hecho [1].',
        'Hay casos en que no se necesita autorización, como las urgencias médicas o sanitarias o la información que pide una entidad pública en ejercicio de sus funciones [1]. Pero quien accede a los datos sin autorización igual debe cumplir el resto de la ley [1]. Un programa comercial de apoyo a pacientes no encaja en esas excepciones.',
        'La ley le asigna al responsable una lista de deberes. Debe solicitar y conservar copia de la autorización e informar la finalidad de la recolección [1]. Debe conservar la información con la seguridad necesaria para impedir su pérdida o su uso no autorizado [1].',
        'Con sus encargados, el responsable debe entregar solo datos cuyo tratamiento esté autorizado y exigirles siempre condiciones de seguridad y privacidad [1]. Si la agencia de Rojas recibe datos, el laboratorio sigue respondiendo por ellos.',
        'También debe adoptar un manual interno de políticas y procedimientos, en especial para atender consultas y reclamos [1]. Y debe informar a la autoridad de protección de datos cuando se violen los códigos de seguridad y haya riesgos para la información de los titulares [1]. El Registro Nacional de Bases de Datos es el directorio público de las bases que operan en el país. Lo administra la Superintendencia y cualquier ciudadano puede consultarlo [1].',
      ],
    },
    {
      titulo: 'Derechos del titular, plazos y sanciones',
      parrafos: [
        'El titular puede conocer, actualizar y rectificar sus datos. Puede pedir prueba de su autorización, saber qué uso se les ha dado y acceder a ellos gratis [1]. También puede revocar la autorización o pedir que se supriman cuando no se respetan sus derechos [1].',
        'La ley fija plazos. Una consulta debe atenderse en máximo diez días hábiles, prorrogables cinco más [1]. Un reclamo, en máximo quince días hábiles, prorrogables ocho más [1]. Agotada la consulta o el reclamo, el titular puede acudir a la Superintendencia de Industria y Comercio, que es la autoridad de protección de datos [1].',
        'Las sanciones son serias. La Superintendencia puede imponer multas de hasta dos mil salarios mínimos mensuales, sucesivas mientras siga el incumplimiento [1]. Puede suspender el tratamiento hasta seis meses y ordenar el cierre inmediato y definitivo de la operación que trate datos sensibles [1].',
        'Cuidado con la nube. La ley prohíbe transferir datos personales a países sin un nivel adecuado de protección. Las excepciones incluyen la autorización expresa e inequívoca del titular y el intercambio de datos médicos que exija su tratamiento [1].',
      ],
    },
    {
      titulo: 'Lo que hacen en la práctica las aplicaciones de salud',
      parrafos: [
        'Un estudio analizó 20.991 aplicaciones de salud de la tienda de Google en Australia [3]. El 88 % tenía código capaz de recolectar datos de los usuarios. La mayoría de esas operaciones involucraba a terceros, y los cincuenta principales concentraban el 68 % [3].',
        'El 28,1 % no tenía política de privacidad. El 23 % de las transmisiones de datos usaba protocolos inseguros. Y solo el 47 % de las transmisiones coincidía con lo que decía la propia política [3].',
        'Otro estudio revisó 24 aplicaciones de medicamentos muy bien calificadas. El 79 % compartía datos de los usuarios [4]. Los recibían 55 entidades, y dos de cada tres se dedicaban a la analítica o la publicidad [4]. Esos terceros anunciaban que podían compartir los datos con 216 empresas más [4].',
        'En China, el 73 % de 45 aplicaciones para enfermedades crónicas tenía política de privacidad, pero su puntaje promedio fue de 40,4 sobre 100 [5]. Los derechos de los usuarios estaban poco explicados: obtener copia de los datos apareció en el 15 % y responder solicitudes, en el 25 % [5]. Tener una política no basta. Tiene que decir lo que la ley exige y cumplirse.',
        'Los incidentes de seguridad casi no aparecían en esas políticas. Solo el 21 % explicaba cómo reportarlos y apenas una aplicación asumía responsabilidad legal por ellos [5]. Y en el estudio australiano, solo el 1,3 % de las reseñas de los usuarios mencionaba la privacidad [3]. Que nadie se queje no significa que no haya problema.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Quién es quién en el tratamiento de datos',
      alt: 'Esquema con cuatro actores de la Ley 1581: titular, responsable, encargado y Superintendencia de Industria y Comercio, y el resultado común.',
      nodos: [
        { icono: 'UserCheck', titulo: 'Titular', efecto: 'Dueño de sus datos', texto: 'Persona natural cuyos datos se tratan [1].', tono: 'bien' },
        { icono: 'Building2', titulo: 'Responsable', efecto: 'Decide y responde', texto: 'Decide sobre la base de datos y el tratamiento [1].', tono: 'alto' },
        { icono: 'Users', titulo: 'Encargado', efecto: 'Trata por cuenta de otro', texto: 'Como una agencia o un proveedor de nube [1].', tono: 'alerta' },
        { icono: 'Landmark', titulo: 'Superintendencia de Industria y Comercio', efecto: 'Vigila y sanciona', texto: 'Es la autoridad de protección de datos [1].', tono: 'normal' },
      ],
      resultado: 'El laboratorio que decide el programa es el responsable, aunque la agencia maneje la aplicación.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Aceptar todo no es autorizar',
      texto: 'Para datos de salud, la autorización debe ser explícita, previa e informada sobre cada finalidad. Una casilla genérica no le dice al paciente para qué usarás sus datos.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Plazos que fija la Ley 1581',
      alt: 'Tabla con cuatro trámites del titular, su plazo máximo y la posibilidad de prórroga.',
      columnas: ['Trámite', 'Plazo máximo', 'Prórroga'],
      filas: [
        ['Consulta de los propios datos', '10 días hábiles', 'Hasta 5 días hábiles más [1]'],
        ['Reclamo por corrección o supresión', '15 días hábiles', 'Hasta 8 días hábiles más [1]'],
        ['Marcar «reclamo en trámite»', '2 días hábiles', 'Se mantiene hasta decidir [1]'],
        ['Queja ante la Superintendencia', 'Tras agotar consulta o reclamo', 'Requisito previo [1]'],
      ],
      fuente: 'Ley 1581 de 2012, artículos 14 a 16.',
    },
    {
      tipo: 'grafico', despuesDe: 6, titulo: 'Lo que muestran los estudios de aplicaciones de salud',
      alt: 'Cuatro barras. Aplicaciones con código capaz de recolectar datos 88 %; aplicaciones de medicamentos que compartían datos 79 %; aplicaciones sin política de privacidad 28,1 %; transmisiones por protocolos inseguros 23 %.',
      eje: 'Porcentaje',
      barras: [
        { etiqueta: 'Con código capaz de recolectar datos', valor: 88, rotulo: '88 %', tono: 'alerta' },
        { etiqueta: 'Apps de medicamentos que compartían datos', valor: 79, rotulo: '79 %', tono: 'alto' },
        { etiqueta: 'Sin política de privacidad', valor: 28.1, rotulo: '28,1 %', tono: 'alerta' },
        { etiqueta: 'Transmisiones por protocolos inseguros', valor: 23, rotulo: '23 %', tono: 'alerta' },
      ],
      nota: 'La barra de aplicaciones de medicamentos viene de un estudio de 24 aplicaciones. Las otras tres, de un estudio de más de veinte mil.',
      fuente: 'Tangari y otros, 2021; Grundy y otros, 2019 [3,4].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál es la regla general de la Ley 1581 para los datos de salud?',
      opciones: [
        { texto: 'Está prohibido tratarlos, salvo excepciones como la autorización.', correcta: true, retro: 'Correcto. Son datos sensibles y solo se tratan en los casos que la ley permite.' },
        { texto: 'Pueden tratarse libremente si la empresa los guarda bien.', correcta: false, retro: 'La seguridad es obligatoria, pero no reemplaza la autorización explícita.' },
        { texto: 'Solo los protege la ley cuando están en una historia clínica.', correcta: false, retro: 'La ley protege los datos de salud en cualquier base de datos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Qué debe informar el responsable al pedir la autorización?',
      opciones: [
        { texto: 'La finalidad, los derechos del titular y quién es el responsable.', correcta: true, retro: 'Exacto. También que responder sobre datos sensibles es facultativo.' },
        { texto: 'Solo el nombre de la aplicación y sus condiciones de uso.', correcta: false, retro: 'La ley exige informar la finalidad, los derechos y los datos del responsable.' },
        { texto: 'Nada, si el paciente usa la aplicación de forma voluntaria.', correcta: false, retro: 'Usar una aplicación no reemplaza la autorización previa e informada.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 2,
      pregunta: 'Un paciente pide saber qué datos suyos guarda el programa. ¿En cuánto tiempo debe responderse?',
      opciones: [
        { texto: 'En máximo diez días hábiles, prorrogables cinco más.', correcta: true, retro: 'Correcto. Es el plazo de las consultas.' },
        { texto: 'En máximo treinta días calendario.', correcta: false, retro: 'La ley fija diez días hábiles para las consultas.' },
        { texto: 'Cuando la empresa tenga tiempo, porque no hay plazo.', correcta: false, retro: 'La ley fija plazos claros para consultas y reclamos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la atención farmacéutica', texto: 'Los programas de apoyo a pacientes manejan datos de salud todos los días. Repasa los fundamentos de la atención farmacéutica con este examen.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
    { titulo: 'Diseña con el mínimo de datos', texto: 'Lee la ficha de la metformina y haz una lista de los datos que de verdad necesitaría un programa de apoyo a la adherencia. Tacha todo lo que no tenga una finalidad clara.', boton: 'Ver metformina', ruta: '/vademecum/metformina' },
  ],
  ejemploResuelto: {
    titulo: 'Rojas rediseña la aplicación',
    enunciado: 'Rojas rechaza la propuesta de la agencia y rediseña el flujo de datos de la aplicación del programa.',
    pasos: [
      { titulo: 'Definir finalidades', accion: 'Separa dos finalidades: apoyar la adherencia del paciente y enviarle recordatorios. Elimina la publicidad de terceros.', porque: 'El tratamiento debe obedecer a una finalidad legítima que se informa al titular [1].' },
      { titulo: 'Pedir autorización explícita', accion: 'Cambia la casilla única por una autorización explícita para los datos de salud, con la finalidad explicada.', porque: 'Los datos de salud son sensibles y su tratamiento requiere autorización explícita [1].' },
      { titulo: 'Informar lo que exige la ley', accion: 'Incluye en el registro los derechos del paciente, que responder sobre su salud es facultativo y los datos de contacto del laboratorio.', porque: 'Es lo que el responsable debe informar al pedir la autorización [1].' },
      { titulo: 'Controlar a los encargados', accion: 'Exige a la agencia y al proveedor de nube medidas de seguridad y verifica dónde quedan los servidores.', porque: 'La ley exige seguridad y prohíbe transferir datos a países sin protección adecuada, salvo excepciones [1].' },
    ],
    conclusion: 'La aplicación pide menos datos y explica para qué los usa. Es más probable que los pacientes la usen y digan la verdad sobre su salud.',
  },
  practica: {
    titulo: 'El formulario de la campaña',
    objetivo: [1, 4],
    enunciado: 'Una campaña educativa sobre hipertensión ofrece una guía gratuita. El formulario pide nombre, correo, cédula, diagnóstico, medicamentos que toma y fecha de nacimiento. Abajo dice: «Acepto términos y condiciones».',
    preguntas: [
      '¿Qué datos de ese formulario son sensibles?',
      '¿Qué le falta al formulario para cumplir la ley?',
      '¿Qué principio te ayuda a recortar los datos que pide?',
    ],
    pistas: [
      'Revisa la definición de dato sensible.',
      'Repasa lo que se debe informar al pedir la autorización.',
      'Piensa en el principio de finalidad.',
    ],
    solucion: [
      'El diagnóstico y los medicamentos que toma, porque son datos relativos a la salud [1].',
      'Una autorización explícita para los datos de salud y la información sobre finalidad, derechos, carácter facultativo y responsable [1].',
      'El de finalidad: si enviar la guía solo requiere el correo, no hay razón legítima para pedir el diagnóstico o la cédula [1].',
    ],
  },
  caso: {
    titulo: 'El paciente que quiere salir del programa',
    objetivo: [2, 3],
    contexto: 'Un paciente del programa de Rojas descubre que la aplicación anterior compartía su ubicación con un proveedor de publicidad. Pide que borren sus datos y que le digan con quién los compartieron.',
    pregunta: '¿Cómo debería responder el laboratorio?',
    opciones: [
      { texto: 'Decirle que aceptó los términos y que no puede retirarse.', correcta: false, retro: 'El titular puede pedir información sobre el uso de sus datos y su supresión.' },
      { texto: 'Tramitar su reclamo, informarle el uso dado y revisar la supresión.', correcta: true, retro: 'Correcto. Son derechos del titular, con plazos que la ley fija.' },
      { texto: 'Borrar sus datos sin responderle para cerrar el asunto.', correcta: false, retro: 'El paciente también tiene derecho a saber qué uso se dio a sus datos.' },
    ],
  },
  errores: [
    { error: 'Pedir una sola casilla de aceptación para todo.', correccion: 'Los datos de salud requieren autorización explícita, previa e informada [1].' },
    { error: 'Pensar que la agencia responde por los datos y el laboratorio no.', correccion: 'Quien decide el tratamiento es el responsable. La agencia es encargada [1].' },
    { error: 'Creer que tener una política de privacidad basta.', correccion: 'Muchas políticas no explican los derechos y muchas transmisiones no coinciden con ellas [3,5].' },
    { error: 'Recolectar datos por si algún día sirven.', correccion: 'El tratamiento debe tener una finalidad legítima e informada [1].' },
    { error: 'Compartir datos con proveedores de publicidad sin decirlo.', correccion: 'Es una práctica frecuente en las aplicaciones y la ley exige informar cada finalidad [1,4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tipo de dato es una glucometría según la Ley 1581?', respuesta: 'Un dato sensible, porque es relativo a la salud.' },
    { objetivo: 1, pregunta: 'Nombra una excepción que permite tratar datos sensibles.', respuesta: 'La autorización explícita del titular. También el interés vital del titular incapacitado o una finalidad científica con supresión de identidad.' },
    { objetivo: 2, pregunta: '¿Cuál es el plazo máximo para atender un reclamo?', respuesta: 'Quince días hábiles, prorrogables ocho más.' },
    { objetivo: 2, pregunta: '¿Cuál es la multa máxima que puede imponer la Superintendencia?', respuesta: 'Hasta dos mil salarios mínimos mensuales, sucesivas mientras siga el incumplimiento.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje de aplicaciones de salud no tenía política de privacidad en el estudio de Tangari?', respuesta: 'El 28,1 %.' },
    { objetivo: 3, pregunta: '¿Qué porcentaje de las aplicaciones de medicamentos compartía datos en el estudio de Grundy?', respuesta: 'El 79 %.' },
  ],
  resumen: [
    'La preocupación por la privacidad es lo que más frena la decisión de compartir datos de salud [2].',
    'Los datos de salud son sensibles: su tratamiento está prohibido salvo excepciones como la autorización explícita [1].',
    'Al pedir la autorización debes informar finalidad, derechos, carácter facultativo y responsable, y responder consultas y reclamos en plazo [1].',
    'Muchas aplicaciones de salud comparten datos con terceros y explican mal los derechos de sus usuarios [3,4,5].',
  ],
  referencias: [LEY1581, ABDELHAMID, TANGARI, GRUNDY, NI],
  keywords: ['datos de salud', 'Ley 1581 de 2012', 'datos sensibles', 'autorización de datos personales', 'privacidad en aplicaciones de salud', 'habeas data'],
};
