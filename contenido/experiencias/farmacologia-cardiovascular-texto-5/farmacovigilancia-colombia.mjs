/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Página oficial del Invima «Vigilancia - Medicamentos», leída el 26-dic-2026: definición del
 * Programa Nacional de Farmacovigilancia, Red Nacional, canales de reporte (VigiFlow para IPS,
 * VigiFlow eForms para pacientes y profesionales independientes, eReporting Industria para
 * titulares), contenido mínimo del reporte, reporte en cero y normativa citada allí
 * (Resolución 1403 de 2007, Resolución 2024015321 de 2024, Circular externa 3000-0526-2021).
 * Fichas técnicas en CIMA: Trangorex y Atorvastatina Cinfa.
 *
 * NO se abrieron: los PDF de las resoluciones ni los informes de seguridad del Invima; la
 * normativa se cita como la lista la página del Invima.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Farmacovigilancia de medicamentos cardiovasculares en Colombia',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Esta clase trata de algo que casi nadie hace y que cambia la seguridad de todos: reportar. Vas a ver cómo funciona el programa colombiano, por dónde se reporta según quién eres, qué debe llevar un buen reporte y por qué los medicamentos del corazón están entre los que más necesitan esta vigilancia.' },
  objetivo: 'El objetivo de esta clase es que sepas reconocer, documentar y reportar un evento adverso de un medicamento cardiovascular en Colombia.',
  gancho: {
    titulo: 'La paciente que nadie reportó',
    texto: 'Hace tres meses, una mujer de 61 años llegó a tu droguería con ampollas en las manos. Había empezado espironolactona dos semanas antes. La remitiste, le suspendieron el medicamento y mejoró. Caso cerrado, pensaste. Hoy llega otra persona con algo parecido, del mismo laboratorio y del mismo lote. Y ahí caes en cuenta: si el primer caso se hubiera reportado, hoy habría un antecedente. ¿Cómo se reporta, y quién puede hacerlo?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/manos-con-ampollas-por-espironolactona.webp', ancho: 750, alto: 831,
      alt: 'Dorso de las dos manos con placas moradas y negras que se unen sobre los nudillos y las muñecas.',
      pie: 'Las manos de un hombre que desarrolló esta reacción con espironolactona. Mira cómo las placas se unen unas con otras. Mejoró al suspender el medicamento y recibir corticoides. Un caso así, reportado, es lo que alimenta las alertas.',
      credito: { fuente: 'Philip V, Ogunleye OO, Chukwu N, et al. Cureus. 2023;15(6):e40690, figura 2', url: 'https://doi.org/10.7759/cureus.40690', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/rinones-con-calcio-por-furosemida-oculta.webp', ancho: 692, alto: 256,
      alt: 'Dos ecografías de riñones con zonas centrales más brillantes que el tejido que las rodea.',
      pie: 'Los riñones de una mujer de 32 años que tomó furosemida a escondidas durante unos cinco años para adelgazar. Las zonas brillantes son calcio depositado, y su potasio estaba en 2,8. No todo lo que se reporta viene de una fórmula médica.',
      credito: { fuente: 'Sablón-González N, Morán-Calcedo L, Alonso-Ortiz MB, et al. Caspian J Intern Med. 2024;15(1):184–7, figura 1', url: 'https://doi.org/10.22088/cjim.15.1.22', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/placas-sin-el-principio-activo-declarado.webp', ancho: 750, alto: 240,
      alt: 'Cuatro placas de cromatografía vistas bajo luz ultravioleta, con manchas de distinta intensidad en los carriles de referencia y de muestra.',
      pie: 'Placas de un tamizaje de medicamentos hecho en Nigeria. Cada muestra se compara con una referencia, y una mancha más débil sugiere menos principio activo del declarado. Un medicamento puede fallar sin causar un efecto adverso visible: simplemente no funciona.',
      credito: { fuente: 'Lächele M, Gabel J, Sunny-Abarikwu N, et al. J Pharm Policy Pract. 2024;17(1):2432471, figura 1', url: 'https://doi.org/10.1080/20523211.2024.2432471', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si un medicamento ya pasó todos los estudios antes de venderse, ¿para qué vigilarlo después?', respuesta: 'Porque los estudios incluyen a pocas personas y por poco tiempo. Las reacciones raras, las interacciones y los fallos del tratamiento aparecen cuando lo usan miles de personas distintas [1].' },
    { pregunta: '¿Puede una persona sin título en salud reportar un evento adverso?', respuesta: 'Sí. El programa colombiano incluye expresamente a pacientes, familiares y cuidadores, con un formulario en línea propio [1].' },
  ],
  objetivos: [
    'Explicar qué vigila el Programa Nacional de Farmacovigilancia y quiénes lo integran.',
    'Elegir el canal de reporte que corresponde según quién reporta.',
    'Escribir un reporte útil, con los datos mínimos que se piden.',
    'Reconocer los eventos cardiovasculares que más conviene reportar.',
  ],
  conceptos: [
    { icono: 'Eye', termino: 'Farmacovigilancia', definicion: 'Detectar, evaluar, entender y prevenir los eventos adversos y otros problemas de los medicamentos [1].' },
    { icono: 'Network', termino: 'Red Nacional de Farmacovigilancia', definicion: 'Conjunto de personas e instituciones que se comunican entre sí a través de reportes e información de seguridad [1].' },
    { icono: 'Laptop', termino: 'VigiFlow', definicion: 'Plataforma oficial donde las instituciones prestadoras de servicios de salud notifican los eventos adversos [1].' },
    { icono: 'AlertTriangle', termino: 'Fallo terapéutico', definicion: 'El medicamento no produce el efecto esperado. También se reporta [1].' },
    { icono: 'FileCheck', termino: 'Reporte en cero', definicion: 'Notificación de que en un periodo no hubo eventos adversos. La hacen los titulares de registro sanitario [1].' },
  ],
  mapa: {
    centro: 'Reportar en Colombia',
    ramas: [
      { titulo: 'Quién reporta', icono: 'Users', nodos: ['Pacientes y familiares', 'Profesionales', 'IPS', 'Titulares de registro'] },
      { titulo: 'Por dónde', icono: 'Laptop', nodos: ['VigiFlow, para IPS', 'VigiFlow eForms, para personas', 'eReporting Industria'] },
      { titulo: 'Qué se reporta', icono: 'ClipboardList', nodos: ['Reacciones adversas', 'Fallos terapéuticos', 'Usos inapropiados', 'Problemas de calidad'] },
      { titulo: 'Para qué sirve', icono: 'ShieldCheck', nodos: ['Detectar señales', 'Alertas sanitarias', 'Cambios en los prospectos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué vigila el programa y por qué existe',
      parrafos: [
        'La farmacovigilancia es la ciencia y las actividades que buscan **detectar, evaluar, entender y prevenir** los eventos adversos y otros problemas relacionados con los medicamentos [1].',
        'Su razón de ser es sencilla. Antes de aprobarse, un medicamento se estudia en unos pocos miles de personas, seleccionadas y vigiladas de cerca, durante meses. Después lo usan millones, con otras enfermedades, otros medicamentos y durante años. Ahí aparece lo que nadie vio.',
        'El Invima lo dice así: el objetivo del Programa Nacional de Farmacovigilancia es vigilar la seguridad, la efectividad y la calidad de los medicamentos **después** de que salen al mercado [1].',
        'Fíjate en que no solo se reportan reacciones adversas. También **usos inapropiados, fallos terapéuticos y complicaciones** que no se detectaron en la etapa de investigación [1]. Un paciente cuyo antihipertensivo dejó de funcionar al cambiar de marca también es un reporte.',
        'Conviene distinguir dos palabras que se usan como sinónimos y no lo son. Un **evento adverso** es cualquier cosa mala que ocurre mientras alguien toma un medicamento, haya sido culpa suya o no. Una **reacción adversa** es la que sí se atribuye al medicamento. Tú reportas eventos: separar uno de otro es trabajo del programa.',
        'Y hay algo que suele sorprender: el programa incluye explícitamente a **pacientes y sus familiares**, junto con médicos, farmacéuticos, clínicas, hospitales, secretarías de salud y laboratorios [1]. No es un asunto solo de instituciones.',
      ],
    },
    {
      titulo: 'La red y los canales',
      parrafos: [
        'La Red Nacional de Farmacovigilancia es el conjunto de personas e instituciones que se mantienen en contacto a través de reportes, comunicaciones e información sobre seguridad y uso correcto de medicamentos [1].',
        'El canal de reporte **depende de quién reporta**. Esta es la parte que más confunde, y es fácil de recordar.',
        'Si eres una **institución prestadora de servicios de salud**, el reporte va por **VigiFlow**, la plataforma oficial del programa. Si la institución no tiene servicio farmacéutico habilitado, puede usar los formularios de VigiFlow eForms o VigiMobile [1].',
        'Si eres **titular de registro sanitario, laboratorio o fabricante**, los casos individuales van por la herramienta **eReporting Industria**, según los lineamientos del Invima y la Resolución 2024015321 de 2024 [1].',
        'Y si eres **paciente, familiar, cuidador o profesional independiente**, reportas por los **formularios electrónicos VigiFlow eForms**, habilitados por el Invima para el reporte voluntario [1]. Ahí entran también las sospechas de fallo terapéutico y los problemas relacionados con medicamentos [1].',
        'Un detalle práctico que ahorra frustraciones: estos canales cambian. El Invima ha ido migrando el reporte hacia las plataformas del centro colaborador de la Organización Mundial de la Salud, y publica circulares cuando eso ocurre [1]. Antes de reportar, vale la pena entrar a la página del programa y confirmar el enlace vigente.',
        'Existe además el **reporte en cero**: cuando un titular de registro no identificó eventos adversos en un periodo, lo notifica igual [1]. Sirve para distinguir «no pasó nada» de «nadie miró».',
      ],
    },
    {
      titulo: 'Cómo se escribe un reporte que sirva',
      parrafos: [
        'Un reporte vago no se puede evaluar. El Invima pide incluir siete cosas [1].',
        '**Información del paciente**, **medicamento sospechoso**, **descripción detallada del evento**, **fecha de inicio del tratamiento**, **fecha de aparición del evento**, **evolución clínica** y **desenlace del caso** [1].',
        'Las dos fechas son el corazón del reporte. La relación entre cuándo empezó el medicamento y cuándo apareció el problema es lo que permite sospechar una causa. Sin fechas, un reporte vale muy poco.',
        'Vale la pena agregar algo más, que no está en esa lista mínima. El **lote y el registro sanitario**. Los otros medicamentos que toma la persona. Qué pasó al suspender y, si ocurrió, qué pasó al volver a usarlo.',
        'Una advertencia importante: **no tienes que estar seguro**. Se reportan sospechas. Determinar si el medicamento fue la causa es trabajo del programa, que clasifica y evalúa las señales según la seriedad del evento, la población afectada, las características del caso y qué tan nuevo es [1].',
        'Reportar tampoco acusa a nadie. Es el mecanismo por el que un prospecto cambia, una alerta se publica o un lote se retira.',
      ],
    },
    {
      titulo: 'Qué reportar en lo cardiovascular',
      parrafos: [
        'Ahora, lo nuestro. Los medicamentos del corazón tienen tres rasgos que los vuelven candidatos permanentes a la farmacovigilancia: se toman por años, casi siempre se combinan con otros y muchos tienen un margen estrecho entre la dosis que sirve y la que daña.',
        'Vale la pena reportar un **sangrado grave** con anticoagulantes o antiagregantes. Una **arritmia nueva** o un desmayo con antiarrítmicos. Un **daño muscular** con estatinas, sobre todo si hubo una interacción de por medio. La **toxicidad de órgano** de la amiodarona en pulmón, tiroides o hígado [2]. Y cualquier **reacción cutánea grave**, como la que describieron Philip y colaboradores con espironolactona [3].',
        'Hay un detalle que ayuda a decidir. Si el evento llevó a una consulta de urgencias, a una hospitalización o a suspender el tratamiento, el reporte vale todavía más: son los casos que el programa prioriza por su seriedad [1].',
        'Y hay dos categorías que casi nunca se reportan y son muy valiosas.',
        'La primera es el **fallo terapéutico**: la presión que se descontroló al cambiar de marca, el INR que se desordenó sin explicación. El programa lo contempla expresamente [1].',
        'La segunda son los **problemas de calidad y los productos irregulares**. Tabletas que cambiaron de aspecto. Envases sin información completa. Productos para adelgazar que resultan tener medicamentos escondidos. La imagen de los riñones de esta clase es de una mujer que tomó furosemida a escondidas por años. La de las placas viene de un tamizaje hecho en Nigeria, donde varias muestras no contenían el principio activo declarado [4].',
      ],
    },
    {
      titulo: 'Volver al caso de las ampollas',
      parrafos: [
        'Con todo esto, resolvamos el caso del comienzo. Hubo dos personas con una reacción cutánea tras empezar el mismo medicamento. ¿Qué haces hoy?',
        'Primero, **atiendes lo clínico**: la persona que está frente a ti necesita valoración médica el mismo día. Una reacción cutánea con ampollas no espera.',
        'Segundo, **reúnes los datos** de los dos casos: edad, qué medicamento, desde cuándo lo tomaba, cuándo aparecieron las lesiones, qué pasó al suspenderlo, qué más toma. Si tienes las cajas, anota lote y registro sanitario.',
        'Tercero, **reportas por el canal que te corresponde**. Si trabajas en una IPS con servicio farmacéutico, por VigiFlow. Si eres profesional independiente o es la persona quien reporta, por los formularios en línea del Invima [1].',
        'Cuarto, **cierras el círculo con la persona**. Le explicas que su caso va a quedar registrado, que eso sirve para que otros no pasen por lo mismo, y que lleve el reporte o el dato a su próxima consulta.',
        'Hay un paso intermedio que vale oro y casi nadie da: **dejar constancia en la droguería o en el servicio**. Una libreta o un archivo con fecha, medicamento, lote y qué pasó. Cuando llega el segundo caso, esa nota es la diferencia entre una sospecha y un patrón.',
        'Y una última cosa, que es la más difícil: reportar el primer caso, no el segundo. La señal que detecta el programa se construye con casos sueltos que parecían no valer la pena. El tuyo es uno de ellos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Por dónde reporta cada quien',
      alt: 'Las IPS reportan por VigiFlow; pacientes y profesionales independientes por VigiFlow eForms; los titulares de registro por eReporting Industria.',
      columnas: ['Quién reporta', 'Canal', 'Nota'],
      filas: [
        ['IPS con servicio farmacéutico habilitado', '**VigiFlow**', 'Plataforma oficial del programa [1]'],
        ['IPS sin servicio farmacéutico habilitado', 'VigiFlow eForms o VigiMobile', 'Formularios en línea [1]'],
        ['Paciente, familiar o cuidador', '**VigiFlow eForms**', 'Reporte voluntario, sin requisitos [1]'],
        ['Profesional independiente de la salud', 'VigiFlow eForms', 'Incluye fallos terapéuticos [1]'],
        ['Titular de registro, laboratorio o fabricante', '**eReporting Industria**', 'Según la Resolución 2024015321 de 2024 [1]'],
      ],
      nota: 'La página del Invima enlaza también la Resolución 1403 de 2007, que define el modelo de gestión del servicio farmacéutico, y la circular con los lineamientos de VigiFlow [1].',
      fuente: 'página oficial del Invima sobre vigilancia de medicamentos, leída el 26-dic-2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'No se reporta lo comprobado, se reporta lo sospechado',
      texto: 'Si dudas entre reportar o no, reporta. Establecer la causa es trabajo del programa, que evalúa cada caso según su seriedad, la población afectada y qué tan nuevo es el hallazgo.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué reportar en medicamentos del corazón',
      alt: 'Sangrados con anticoagulantes, arritmias con antiarrítmicos, daño muscular con estatinas, toxicidad por amiodarona, fallos terapéuticos y problemas de calidad.',
      columnas: ['Situación', 'Ejemplo', 'Por qué importa'],
      filas: [
        ['Sangrado grave', 'Con warfarina, apixabán o doble antiagregación', 'Permite ver interacciones y errores de dosis'],
        ['Arritmia o desmayo', 'Con antiarrítmicos o medicamentos que alargan el QT', 'Suele involucrar una combinación evitable'],
        ['Daño muscular', 'Con estatinas, sobre todo junto a otro medicamento', 'Alimenta las alertas sobre interacciones'],
        ['Toxicidad de órgano', 'Pulmón, tiroides o hígado con amiodarona [2]', 'Aparece después de meses o años de uso'],
        ['**Fallo terapéutico**', 'Presión descontrolada al cambiar de marca', 'Es de los menos reportados y de los más útiles [1]'],
        ['Problema de calidad o producto irregular', 'Tabletas distintas, productos para adelgazar con medicamentos ocultos', 'Puede terminar en una alerta sanitaria'],
      ],
      fuente: 'canales y categorías, del Invima [1]; la toxicidad de la amiodarona, de su ficha técnica [2].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'De un caso suelto a una alerta',
      alt: 'Alguien detecta un evento, lo reporta con fechas, el programa evalúa las señales y eso puede terminar en una alerta o en un cambio del prospecto.',
      hitos: [
        { cuando: 'En el mostrador', titulo: 'Alguien nota algo', texto: 'Una reacción, un fallo o un producto raro.', tono: 'normal' },
        { cuando: 'El mismo día', titulo: 'Se atiende lo clínico', texto: 'Primero la persona; el reporte viene después.', tono: 'alto' },
        { cuando: 'En días', titulo: 'Se reporta', texto: 'Con las dos fechas, el desenlace y, si se tiene, el lote.', tono: 'bien' },
        { cuando: 'Semanas o meses', titulo: 'Se evalúan señales', texto: 'Se clasifican por seriedad, población y novedad.', tono: 'normal' },
        { cuando: 'Después', titulo: 'Puede cambiar algo', texto: 'Una alerta sanitaria, un cambio en el prospecto o un retiro.', tono: 'bien' },
      ],
      fuente: 'proceso descrito por el Invima [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Trabajas en una droguería y una señora te cuenta que su esposo tuvo un sangrado con warfarina. ¿Por dónde se reporta?',
      opciones: [
        { texto: 'No se puede, porque solo reportan las instituciones prestadoras de servicios de salud.', correcta: false, retro: 'El programa incluye expresamente a pacientes, familiares, cuidadores y profesionales independientes [1].' },
        { texto: 'Por los formularios en línea del Invima.', correcta: true, retro: 'Son los VigiFlow eForms, habilitados para el reporte voluntario [1].' },
        { texto: 'Hay que esperar a que el médico tratante lo haga.', correcta: false, retro: 'Esa espera es la razón por la que muchos casos nunca se reportan.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una persona con hipertensión controlada cambia de marca y, en tres semanas, su presión sube sin otra explicación. ¿Es reportable?',
      opciones: [
        { texto: 'No, porque no hubo ninguna reacción adversa de por medio.', correcta: false, retro: 'El programa vigila también la efectividad y la calidad, no solo las reacciones [1].' },
        { texto: 'Sí: es un posible fallo terapéutico.', correcta: true, retro: 'Los fallos terapéuticos se reportan y son de los menos notificados [1].' },
        { texto: 'Solo si el laboratorio lo autoriza.', correcta: false, retro: 'Ningún reporte necesita la autorización del fabricante.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa un medicamento que exige vigilancia', texto: 'La amiodarona reúne casi todos los motivos para reportar: toxicidad de órgano, interacciones y uso prolongado.', boton: 'Consultar la ficha', ruta: '/vademecum/claritromicina' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas sobre seguridad del paciente y farmacovigilancia, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Un reporte en diez líneas',
    enunciado: 'Doña Primitiva, de 67 años, empezó atorvastatina hace seis semanas. Hace diez días le formularon claritromicina. Desde hace cuatro días tiene dolor y debilidad en los muslos. Hoy la remitiste a urgencias. ¿Cómo queda el reporte?',
    pasos: [
      { titulo: 'Identifica el medicamento sospechoso', accion: 'Anotas atorvastatina como sospechoso y claritromicina como medicamento concomitante.', porque: 'La interacción es parte de la historia, y el programa necesita las dos piezas [1].' },
      { titulo: 'Escribe las dos fechas', accion: 'Inicio del tratamiento hace seis semanas; aparición del evento hace cuatro días.', porque: 'Son datos mínimos del reporte y permiten evaluar la secuencia [1].' },
      { titulo: 'Describe el evento con detalle', accion: 'Dolor y debilidad en ambos muslos, sin trauma ni ejercicio nuevo.', porque: 'Una descripción vaga no se puede clasificar.' },
      { titulo: 'Deja el desenlace y lo que falta', accion: 'Anotas que fue remitida a urgencias y que queda pendiente la CK.', porque: 'La evolución y el desenlace también son datos requeridos [1].' },
      { titulo: 'Reporta por tu canal', accion: 'Si estás en una IPS, por VigiFlow; si eres profesional independiente, por los formularios en línea.', porque: 'El canal depende de quién reporta [1].' },
    ],
    conclusion: 'Diez líneas y cinco minutos. Ese reporte, sumado a otros, es lo que convierte una sospecha aislada en una advertencia que protege a mucha gente.',
  },
  practica: {
    titulo: 'Un producto para adelgazar', objetivo: [3, 4],
    enunciado: 'Una joven llega con palpitaciones y calambres. Toma «unas pastillas naturales para bajar de peso» que compró por internet, sin etiqueta clara. Su potasio, de ayer, está en 2,9. No toma ningún medicamento formulado.',
    preguntas: ['¿Qué sospechas?', '¿Es esto farmacovigilancia?', '¿Qué haces?'],
    pistas: ['Un potasio bajo con palpitaciones apunta a algo que hace orinar.', 'Piensa en qué vigila el programa además de las reacciones.', 'Guarda el empaque.'],
    solucion: [
      '**Un diurético oculto.** Los productos irregulares para adelgazar han contenido furosemida y otros medicamentos. El potasio de 2,9 con palpitaciones encaja.',
      '**Sí lo es.** El programa vigila la seguridad, la efectividad y la **calidad** de los productos, e incluye los usos inapropiados [1].',
      '**La remites hoy** por el potasio y las palpitaciones. Guardas el empaque y cualquier etiqueta, y reportas el caso con la descripción del producto y de dónde lo compró. Ese tipo de reporte es el que puede terminar en una alerta sanitaria.',
    ],
  },
  caso: {
    titulo: 'La duda que frena el reporte', objetivo: [3],
    contexto: 'Un compañero te dice que no va a reportar un caso de tos persistente con enalapril porque «ya se sabe que el enalapril da tos, no aporta nada», y porque no está seguro de que no sea una gripa.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que tiene razón: lo conocido no vale la pena reportarlo.', correcta: false, retro: 'El programa recoge también lo conocido, y los reportes permiten medir frecuencia y detectar patrones por producto o lote.' },
      { texto: 'Que se reportan sospechas y que no hace falta estar seguro de la causa.', correcta: true, retro: 'Determinar la causalidad y clasificar la señal es trabajo del programa [1]. Exigirse certeza es la forma más común de no reportar nunca.' },
      { texto: 'Que lo reporte solo si el paciente firma una autorización.', correcta: false, retro: 'No se requiere ese trámite para notificar una sospecha de evento adverso.' },
      { texto: 'Que espere a tener tres casos iguales.', correcta: false, retro: 'Las señales se construyen sumando reportes individuales. Esperar es perderlos.' },
    ],
  },
  errores: [
    { error: 'Creer que solo las instituciones pueden reportar.', correccion: 'Pacientes, familiares, cuidadores y profesionales independientes tienen su propio canal en línea [1].' },
    { error: 'Reportar sin fechas.', correccion: 'La fecha de inicio del tratamiento y la de aparición del evento son datos mínimos [1].' },
    { error: 'Pensar que solo se reportan las reacciones adversas.', correccion: 'También los fallos terapéuticos, los usos inapropiados y los problemas de calidad [1].' },
    { error: 'Esperar a estar seguro de la causa.', correccion: 'Se reportan sospechas; la evaluación la hace el programa [1].' },
    { error: 'Botar el empaque de un producto sospechoso.', correccion: 'El lote y el registro sanitario son lo que permite rastrear y, si procede, retirar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué vigila el Programa Nacional de Farmacovigilancia?', respuesta: 'La seguridad, la efectividad y la calidad de los medicamentos después de que salen al mercado.' },
    { objetivo: 1, pregunta: '¿Quiénes forman la Red Nacional de Farmacovigilancia?', respuesta: 'Pacientes y familiares, profesionales, clínicas y hospitales, secretarías de salud y laboratorios.' },
    { objetivo: 2, pregunta: '¿Por dónde reporta una IPS con servicio farmacéutico?', respuesta: 'Por VigiFlow, la plataforma oficial del programa.' },
    { objetivo: 2, pregunta: '¿Y un paciente o un profesional independiente?', respuesta: 'Por los formularios electrónicos VigiFlow eForms, habilitados para el reporte voluntario.' },
    { objetivo: 3, pregunta: 'Nombra cuatro datos mínimos de un reporte.', respuesta: 'Información del paciente, medicamento sospechoso, descripción del evento y las fechas de inicio y de aparición.' },
    { objetivo: 4, pregunta: 'Menciona dos cosas poco reportadas y muy útiles.', respuesta: 'Los fallos terapéuticos y los problemas de calidad o productos irregulares.' },
  ],
  resumen: [
    'La farmacovigilancia vigila **seguridad, efectividad y calidad** después de que el medicamento está en el mercado.',
    'El canal depende de quién reporta: **VigiFlow** para IPS, **eForms** para personas y profesionales independientes, **eReporting Industria** para titulares.',
    'Un reporte útil lleva el medicamento, la descripción, el desenlace y, sobre todo, **las dos fechas**.',
    'Se reportan **sospechas**: la causalidad la evalúa el programa.',
    'En lo cardiovascular, reporta sangrados, arritmias, daño muscular, toxicidad de la amiodarona y también los **fallos terapéuticos**.',
  ],
  referencias: [
    { cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos (Invima). Vigilancia: Programa Nacional de Farmacovigilancia, Red Nacional y canales de reporte [Internet]. Bogotá: Invima [citado 26 dic 2026]. Disponible en: https://www.invima.gov.co/productos-vigilados/medicamentos-y-productos-biologicos/vigilancia-sqb', url: 'https://www.invima.gov.co/productos-vigilados/medicamentos-y-productos-biologicos/vigilancia-sqb' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Trangorex 200 mg comprimidos [Internet]. Madrid: AEMPS; 2022 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html', url: 'https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html' },
    { cita: 'Philip V, Ogunleye OO, Chukwu N, Nwachukwu C, Ogunleye O. A Rare Case of Spironolactone-Induced Bullous Drug Eruption. Cureus. 2023;15(6):e40690.', url: 'https://doi.org/10.7759/cureus.40690' },
    { cita: 'Lächele M, Gabel J, Sunny-Abarikwu N, et al. Screening for substandard and falsified medicines in Nigeria using visual inspection and GPHF-Minilab analysis: lessons learnt for future testing campaigns. J Pharm Policy Pract. 2024;17(1):2432471.', url: 'https://doi.org/10.1080/20523211.2024.2432471' },
  ],
  keywords: ['farmacovigilancia en Colombia', 'Invima', 'VigiFlow', 'Red Nacional de Farmacovigilancia', 'reporte de eventos adversos', 'fallo terapéutico', 'alertas sanitarias', 'seguridad de medicamentos cardiovasculares'],
};
