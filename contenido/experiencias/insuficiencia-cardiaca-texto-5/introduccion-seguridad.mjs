/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026, Stolfo 2025, Unlu 2020,
 *     Martínez 2023 (Montería), Lomeli 2024 y el caso de Martinez 2023.
 *   Solo el resumen: Rojas-Velandia 2017 (Bogotá), Schumacher 2021, Van der Linden
 *     2025, Neu 2020 y PHARM-CHF.
 *
 * NO se pudieron abrir las normas colombianas del servicio farmacéutico ni las
 * páginas de farmacovigilancia del INVIMA. La clase no cita artículos, plazos ni
 * nombres de formularios: dice dónde se consultan.
 *
 * Pastora, sus cifras y sus médicos son ficticios.
 */
import { CRACIUN, LOMELI, MARTINEZ_BRASH, MARTINEZ_MONTERIA, NEU, PHARMCHF, ROJAS, SCHUMACHER, STOLFO, UNLU, VANDERLINDEN } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: seguridad, seguimiento farmacoterapéutico y educación en IC dentro del servicio farmacéutico colombiano',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Ya conoces los medicamentos. Ahora viene la vida con ellos: la casa, el frasco sin etiqueta, la otra consulta, el domingo en que algo se siente raro. En esta clase vas a ver qué parte de esa historia le toca a un servicio farmacéutico, y por qué a veces nadie más la está mirando.' },
  objetivo: 'El objetivo de esta clase es que distingas tres trabajos que suelen mezclarse, seguridad, seguimiento y educación, y que sepas qué pregunta responde cada uno, qué ha demostrado y hasta dónde llega el tuyo.',
  gancho: {
    titulo: 'La del corazón y la de las manos',
    texto: 'Pastora cose carrieles de cuero en Jericó desde los quince años. Tiene sesenta y seis. Hace tres semanas salió del hospital con insuficiencia cardíaca, y hoy viene por la segunda entrega. Se agarra del mostrador antes de hablar. «Es que me levanto y se me va la luz», dice. Pone encima un tarro azul. «Aquí están las del corazón, todas, no me falla ni una». Las revisas: están completas. Ya vas a felicitarla cuando ella saca del bolsillo del delantal un frasco pequeño. «Y esta es la de las manos, para que no me tiemblen con la aguja. Esa no la cuento, porque no es del corazón».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un farmacéutico de bata blanca muestra un frasco a cinco personas del equipo, reunidas alrededor del mostrador.',
      pie: 'Un frasco que nadie mencionó cambia toda la historia. Por eso el primer acuerdo de un equipo es qué se pregunta siempre.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pulmones-con-liquido-por-dos-frenos-del-pulso.webp', ancho: 750, alto: 562,
      credito: { fuente: 'Martinez A, Shah N, Kim A, et al. Cureus. 2023;15(1):e33544, figura 1', url: 'https://doi.org/10.7759/cureus.33544', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografía de tórax con el corazón agrandado y manchas blanquecinas en los dos pulmones; hay cables de monitoreo sobre el pecho.',
      pie: 'Una mujer de setenta y cinco años con insuficiencia cardíaca de fracción preservada. Dos semanas antes había salido de otro hospital con diltiazem y metoprolol, dos medicamentos que frenan el pulso. Llegó con treinta y ocho latidos por minuto, el riñón afectado y líquido en los pulmones [4].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/fibrilacion-rapida-al-retirar-los-frenos.webp', ancho: 750, alto: 367,
      credito: { fuente: 'Martinez A, Shah N, Kim A, et al. Cureus. 2023;15(1):e33544, figura 2', url: 'https://doi.org/10.7759/cureus.33544', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma de doce derivaciones con latidos muy seguidos y separados por espacios desiguales.',
      pie: 'La misma mujer, al día siguiente de retirarle los dos. El pulso pasó de muy lento a rápido y desordenado, porque la fibrilación auricular seguía ahí [4]. Los medicamentos tenían un motivo. Lo que faltó fue alguien que mirara el efecto de los dos juntos.',
    },
  ],
  activacion: [
    { pregunta: 'Pastora toma sin falta todo lo del tarro azul. ¿Con eso basta para decir que su tratamiento va bien?', respuesta: 'No. Tomar todo es una parte. Falta saber si lo que toma le está sirviendo, si algo le hace daño y si hay algo más que no está en el tarro.' },
    { pregunta: '¿Por qué crees que no mencionó la pastilla de las manos?', respuesta: 'Porque ordena sus medicamentos por la parte del cuerpo que tratan. El cuerpo no los separa así: todos llegan a la misma sangre y muchos al mismo corazón.' },
  ],
  objetivos: [
    'Distinguir seguridad, seguimiento farmacoterapéutico y educación por la pregunta que responde cada uno.',
    'Explicar por qué la insuficiencia cardíaca expone tanto a los daños por medicamentos.',
    'Describir qué ha demostrado el trabajo farmacéutico en esta enfermedad y qué no.',
    'Ubicar hasta dónde llega tu parte y a quién le pasas cada hallazgo.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'Seguridad del medicamento', definicion: 'Buscar qué le puede hacer daño a esta persona, evitarlo y, si ya pasó, reportarlo.' },
    { icono: 'Activity', termino: 'Seguimiento farmacoterapéutico', definicion: 'Acompañar en el tiempo un tratamiento para saber si logra lo que buscaba. Tiene fechas, medidas y alguien que responde.' },
    { icono: 'GraduationCap', termino: 'Educación', definicion: 'Lograr que la persona sepa qué hacer en su casa, y comprobarlo. No es entregar un folleto.' },
    { icono: 'Layers', termino: 'Polifarmacia', definicion: 'Tomar cinco medicamentos o más. Con diez o más se habla de una polifarmacia mayor [1].' },
    { icono: 'AlertTriangle', termino: 'Evento adverso', definicion: 'Un daño que aparece mientras alguien usa un medicamento. Que coincidan no prueba que el medicamento lo causó, y aun así se reporta.' },
  ],
  mapa: {
    centro: 'Tres trabajos, una persona',
    ramas: [
      { titulo: 'Seguridad', icono: 'ShieldCheck', nodos: ['¿Qué le puede hacer daño?', 'Interacciones', 'Reporte'] },
      { titulo: 'Seguimiento', icono: 'Activity', nodos: ['¿Le está sirviendo?', 'Medidas con fecha', 'Adherencia'] },
      { titulo: 'Educación', icono: 'GraduationCap', nodos: ['¿Sabe qué hacer en casa?', 'Señales de alarma', 'Comprobar que entendió'] },
      { titulo: 'La unidad', icono: 'Route', nodos: ['Fármacos que dañan', 'Interacciones', 'Seguimiento', 'Autocuidado', 'Caso de Bogotá'] },
      { titulo: 'Tu límite', icono: 'Signature', nodos: ['Detectas', 'Explicas', 'Propones', 'Quien formula decide'] },
    ],
  },
  secciones: [
    {
      titulo: 'El frasco que no cuenta',
      parrafos: [
        'Lees la etiqueta del frasquito. Propranolol, cuarenta miligramos, una en la mañana y otra en la tarde. Se lo formularon hace dos años, por un temblor. En el tarro azul hay carvedilol, que empezó en el hospital. **Los dos son betabloqueadores.** Los dos frenan el corazón, y ella los toma con media hora de diferencia.',
        'Le pides permiso para tomarle el pulso. Cuarenta y cuatro. La presión, de pie, noventa y dos sobre cincuenta y ocho. Pastora mira la pantalla. «¿Eso es bueno o malo?».',
        'Nadie hizo una locura. Quien trató el temblor escogió un medicamento conocido, cuando ella no tenía problemas del corazón. Quien la vio en el hospital preguntó qué tomaba, y ella respondió lo que creía que le preguntaban: los del corazón. Un consenso europeo advierte que casi nueve de cada diez personas con esta enfermedad usan productos de venta libre, y que muchas veces no lo mencionan [1]. **Con lo formulado en otra consulta puede pasar lo mismo.**',
        'Así que el problema no estaba en ninguna de las dos fórmulas. Estaba en el espacio entre ellas. Y ese espacio, en la vida real, muchas veces solo lo ve quien tiene las dos cajas enfrente.',
      ],
    },
    {
      titulo: 'Por qué aquí se nota más',
      parrafos: [
        'Podrías pensar que esto pasa con cualquier enfermedad. Pasa, pero aquí se juntan tres cosas.',
        'La primera es la cantidad. En Estados Unidos revisaron las historias de quinientas cincuenta y ocho personas mayores hospitalizadas por el corazón. Al entrar, cuarenta y dos de cada cien tomaban diez medicamentos o más. **Al salir eran cincuenta y cinco** [2]. El hospital las mejoró, y las mandó a la casa con más cajas.',
        'La segunda es que los medicamentos que alargan la vida trabajan sobre el pulso, la presión, el potasio y el riñón. Son los mismos sitios donde actúan muchos otros. Un antiinflamatorio, un antibiótico o un remedio para el temblor no son vecinos lejanos. Tocan las mismas cuerdas.',
        'La tercera es que hay poco margen. Un corazón sano suele encontrar cómo compensar un tropiezo. Uno que ya exprime poco no tiene de dónde, y entonces la persona se marea, se congestiona o se cae.',
        'Tampoco es un asunto de otros países. En la unidad de cuidado intensivo de un hospital universitario de Bogotá estudiaron por qué ingresaba la gente. **Casi catorce de cada cien ingresos se debieron a una reacción a medicamentos.** Entre las más frecuentes estaban los ritmos lentos del corazón. Y cerca de la mitad, posiblemente, se habría podido evitar [3].',
      ],
    },
    {
      titulo: 'Tres preguntas para una misma silla',
      parrafos: [
        'Pastora está sentada frente a ti. En un servicio farmacéutico se le pueden hacer tres preguntas. Conviene no revolverlas, porque cada una se responde distinto.',
        'La primera es de **seguridad**: ¿qué le puede hacer daño? Se responde con todo sobre la mesa. Las fórmulas de todos los médicos, lo de venta libre, las hierbas, los suplementos, el antibiótico de la semana pasada [5]. Así apareció el propranolol.',
        'La segunda es de **seguimiento**: ¿le está sirviendo? Se responde con medidas y con fechas. Peso, síntomas, presión acostada y de pie, pulso, potasio, creatinina, y cuántas dosis se saltó [5]. Una sola foto no alcanza. Hace falta ver la película.',
        'La tercera es de **educación**: ¿sabe qué hacer cuando esté sola en su casa? Se responde escuchándola a ella. Si te lo puede explicar con sus palabras, sabe. Si solo asiente, todavía no.',
        'Fíjate en que las respuestas se cruzan. Si Pastora hubiera sabido que el mareo era una señal, habría venido hace dos semanas. Si alguien hubiera tenido una cita para tomarle el pulso, no habría tenido que venir. Son tres trabajos, pero sostienen a la misma persona.',
      ],
    },
    {
      titulo: 'Lo que está probado, y lo que no',
      parrafos: [
        '¿Y de verdad cambia algo que haya alguien de farmacia? Vale la pena contestarlo sin exagerar.',
        'Un análisis reunió veinticuatro ensayos con más de ocho mil personas atendidas fuera del hospital. Cuando participaba personal farmacéutico, **la gente conocía mejor su tratamiento, lo tomaba mejor y vivía mejor.** Las muertes no cambiaron. Las hospitalizaciones por el corazón fueron algo menos, pero la diferencia pudo ser azar [6].',
        'Otro análisis, más reciente, sí encontró menos hospitalizaciones. ¿La diferencia? Aparecía cuando quien venía de farmacia estaba **integrado al equipo**, con acceso a la historia y contacto directo con quien formula [7]. Y en el paso del hospital a la casa, su participación se asoció con menos reingresos en el primer mes [8].',
        'En Alemania hicieron la prueba en farmacias de barrio. Preparaban el pastillero de la semana, tomaban la presión y preguntaban por síntomas. La adherencia subió casi seis puntos y la calidad de vida mejoró a los dos años. No bajaron las muertes ni los ingresos [9].',
        'Léelo así. Contar pastillas ayuda. **Contar pastillas y poder llamar a alguien ayuda más.** Un hallazgo que no llega a quien formula se queda en una buena conversación.',
      ],
    },
    {
      titulo: 'Hasta dónde llega tu parte',
      parrafos: [
        'Aquí aparece la tentación de resolverlo en el mostrador: «deje la de las manos y listo». Suena sensato. Pero no sabes por qué escogieron cada una ni qué ha pasado antes, y decidirlo sin quien formula cambia un tratamiento a ciegas.',
        'Tu parte es otra, y no es menor. **Detectas, explicas, propones y te aseguras de que alguien decida.** Una revisión sobre los programas de insuficiencia cardíaca lo dice sin adornos: un letrero que diga «equipo multidisciplinario» no sirve si no está escrito quién responde por cada cosa [5]. Quién sube la dosis, quién mira el potasio, a quién se llama un viernes a las cinco.',
        'También te toca contar lo que pasó. En Colombia, los reportes de eventos adversos llegan al INVIMA. De ahí pueden pasar a una base mundial, donde un caso se junta con otros parecidos [10]. En Montería revisaron quinientos ochenta y seis reportes de instituciones de salud. **A casi quince de cada cien les faltaba información** [11]. Un reporte incompleto es una alarma que suena bajito.',
        'Los formatos y los plazos cambian según quién reporta y qué tan grave fue. Consúltalos en la página de farmacovigilancia del INVIMA y en el programa de tu institución, no en la memoria de un compañero. En esta unidad hay una clase completa sobre eso.',
      ],
    },
    {
      titulo: 'Un solo tarro',
      parrafos: [
        'Vuelves con Pastora. Mareo al pararse, cuarenta y cuatro latidos y dos betabloqueadores no esperan al próximo control. Llamas a su médica mientras ella sigue sentada, con un vaso de agua. Le cuentas en tres frases qué toma, desde cuándo y cuánto tiene de pulso.',
        'La médica pide un electrocardiograma esa misma tarde y le indica no tomar la siguiente dosis de ninguno de los dos hasta que la vea. Hay medicamentos con los que esa orden sería peligrosa si se alargara. **Suspender de golpe y dejarlo así también hace daño**, y por eso quien la da es quien va a decidir cómo se vuelve a empezar [5].',
        'A los tres días Pastora trae la fórmula nueva. Se queda el carvedilol, que es el que protege su corazón, en una dosis más baja por ahora. El propranolol se fue. Su pulso está en sesenta y dos. «Pero mire», dice, y estira los dedos. Le tiemblan un poco. Ese problema también es de verdad, y ya tiene cita para revisarlo.',
        'Antes de irse destapa el tarro azul y mete adentro un papelito doblado. Es la lista completa: la que hicieron ese día en el mostrador, con todo, hasta las gotas de los ojos. «Ahora sí cuento la de las manos», dice. «Aunque ya no la tome».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Seguridad, seguimiento y educación: qué hace cada una',
      alt: 'Tabla con la pregunta, lo que se revisa y un ejemplo de Pastora para seguridad, seguimiento y educación.',
      columnas: ['Trabajo', 'La pregunta', 'Con qué se responde', 'En el caso de Pastora'],
      filas: [
        ['Seguridad', '¿Qué le puede hacer daño?', 'Todas las fórmulas, venta libre, hierbas y suplementos', 'Dos betabloqueadores de dos consultas'],
        ['Seguimiento', '¿Le está sirviendo?', 'Peso, síntomas, presión, pulso, potasio, creatinina y dosis saltadas', 'Pulso de 44 y mareo al pararse'],
        ['Educación', '¿Sabe qué hacer en casa?', 'Lo que la persona explica con sus palabras', 'No sabía que el mareo era una señal'],
      ],
      fuente: 'elaboración propia con las medidas de la referencia 5.',
    },
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Diez medicamentos o más: antes y después del hospital',
      alt: 'La proporción de personas mayores con diez medicamentos o más subió de 42 por ciento al ingreso a 55 por ciento al salir.',
      eje: 'Personas de 65 años o más hospitalizadas por insuficiencia cardíaca, en porcentaje',
      barras: [
        { etiqueta: 'Al ingresar', valor: 42, rotulo: '42 %', tono: 'normal' },
        { etiqueta: 'Al salir', valor: 55, rotulo: '55 %', tono: 'alerta' },
      ],
      nota: 'Fueron 558 personas de Estados Unidos, hospitalizadas entre 2003 y 2014. Más medicamentos no siempre es un error: algunos de los que se agregan alargan la vida.',
      fuente: 'referencia 2.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'El camino de un hallazgo en el mostrador',
      alt: 'Un hallazgo se verifica, se clasifica por urgencia, se comunica a quien formula, se registra y se vuelve a revisar.',
      origen: 'Algo no cuadra: dos cajas, un síntoma o un examen',
      nodos: [
        { icono: 'Search', titulo: 'Verificar', efecto: 'Fechas, dosis y qué toma de verdad', texto: 'Antes de concluir, mide lo que puedas: pulso, presión, peso.', tono: 'normal' },
        { icono: 'AlertTriangle', titulo: 'Ordenar por urgencia', efecto: '¿Hoy, esta semana o en el control?', texto: 'Un síntoma nuevo junto con una medida anormal es de hoy.', tono: 'alerta' },
        { icono: 'UserCheck', titulo: 'Comunicar', efecto: 'A quien formula, con datos y una propuesta', texto: 'Tres frases: qué encontraste, por qué importa y qué propones.', tono: 'normal' },
        { icono: 'ClipboardList', titulo: 'Registrar y reportar', efecto: 'Historia farmacéutica y farmacovigilancia', texto: 'Si hubo daño, se reporta aunque haya dudas sobre la causa.', tono: 'normal' },
        { icono: 'CalendarClock', titulo: 'Volver a mirar', efecto: 'Con fecha y responsable', texto: 'Sin este paso no hay seguimiento. Hubo una conversación.', tono: 'bien' },
      ],
      resultado: 'La persona se va sabiendo qué cambió, quién lo decidió y cuándo la vuelven a ver',
      nota: 'Elaboración propia para esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'dato',
      titulo: 'La pregunta que abre el bolsillo',
      texto: 'No preguntes «¿qué toma para el corazón?». Pregunta «¿qué más toma, se aplica o se toma de vez en cuando, así sea para otra cosa o sin fórmula?». Y espera. Lo importante suele salir de segundo.',
      dato: '¿Y qué más?',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre toma cuatro medicamentos para el corazón y pregunta por qué debe avisar cada vez que use algo para la gripa. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que cualquier medicamento nuevo anula por completo los cuatro que ya toma.', correcta: false, retro: 'No es así, y asustarlo no ayuda. Algunos productos sí tocan la presión, el pulso, el riñón o el potasio, y por eso hay que revisarlos.' },
        { texto: 'Que muchos productos actúan sobre el pulso, la presión o el riñón, igual que los suyos.', correcta: true, retro: 'Esa es la razón. Sus medicamentos trabajan en los mismos sitios que muchos otros, y su corazón tiene poco margen para compensar.' },
        { texto: 'Que es un requisito para que le sigan entregando la fórmula cada mes.', correcta: false, retro: 'La razón es clínica, no un trámite. Si cree que es papeleo, no va a contar lo que compró en la tienda.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En una reunión piden una frase honesta sobre lo que aporta la farmacia en insuficiencia cardíaca. ¿Cuál escoges?',
      opciones: [
        { texto: 'Está demostrado que reduce las muertes en cualquier modelo de atención.', correcta: false, retro: 'Los ensayos no mostraron menos muertes [6]. Prometer eso le quita fuerza a lo que sí está demostrado.' },
        { texto: 'No hay pruebas de que sirva, así que conviene invertir en otra cosa.', correcta: false, retro: 'Sí las hay: mejoran el conocimiento, la adherencia y la calidad de vida [6].' },
        { texto: 'Mejora la adherencia, y se nota más cuando está integrada al equipo.', correcta: true, retro: 'Eso dicen los análisis. La adherencia mejora, y las hospitalizaciones bajan con más claridad cuando hay acceso a la historia y contacto con quien formula [6,7].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Compara los dos betabloqueadores', texto: 'Abre la ficha del carvedilol y fíjate en qué otros medicamentos frenan el pulso.', boton: 'Ver carvedilol', ruta: '/vademecum/carvedilol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Responde preguntas sobre el trabajo clínico en un servicio farmacéutico y guarda tu puntaje para el final de la unidad.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La llamada de tres frases',
    enunciado: 'Un hombre de setenta años con fracción de eyección de 35 % recibe metoprolol succinato, enalapril y espironolactona. Hoy trae una fórmula de urgencias con diclofenaco por siete días, por un dolor de rodilla. No tiene síntomas nuevos. Quieres llamar a quien formuló.',
    pasos: [
      { titulo: 'Clasifica el trabajo', accion: 'Es una pregunta de seguridad: algo nuevo le puede hacer daño.', porque: 'Todavía no hay daño ni medida anormal. Llegaste antes, que es cuando más sirve.' },
      { titulo: 'Decide la urgencia', accion: 'Se resuelve antes de que se vaya, no en el próximo control.', porque: 'El riesgo empieza con la primera tableta. El antiinflamatorio retiene sodio, y con enalapril y espironolactona puede afectar el riñón [5].' },
      { titulo: 'Arma la primera frase', accion: '«Te llamo por el señor de la rodilla: tiene insuficiencia cardíaca con fracción de 35 %».', porque: 'En urgencias quizá solo se habló de la rodilla. El dato que falta va primero.' },
      { titulo: 'Arma la segunda y la tercera', accion: '«El diclofenaco puede hacerle retener líquido y dañarle el riñón con lo que toma. ¿Lo cambiamos por acetaminofén y manejo local?».', porque: 'Un problema con una propuesta se resuelve en la misma llamada.' },
      { titulo: 'Cierra el círculo', accion: 'Anotas la respuesta y le dices a él qué se cambió y por qué.', porque: 'Si solo se corrige la fórmula, el mes siguiente compra diclofenaco sin ella.' },
    ],
    conclusion: 'La fórmula cambió antes de la primera tableta. No quedó un evento para reportar, sino uno que no ocurrió. Se registra igual, porque eso también es trabajo farmacéutico.',
  },
  practica: {
    titulo: 'Tres notas en el cuaderno del turno',
    objetivo: [1, 4],
    enunciado: 'Llegas al turno y encuentras tres notas sobre personas con insuficiencia cardíaca. A: «Doña Ligia no sabe para qué es la espironolactona; la toma cuando se acuerda». B: «Don Próspero, dos kilos más que el lunes, no se los ha contado a nadie». C: «La señora del 302 recibió losartán de medicina general y sacubitrilo con valsartán de cardiología». Tienes una hora.',
    preguntas: ['¿Qué trabajo predomina en cada nota: seguridad, seguimiento o educación?', '¿En qué orden las atiendes y por qué?', '¿Qué haces tú y qué le corresponde a quien formula?'],
    pistas: ['Pregúntate en cada una si el problema es un daño posible, una medida que cambió o algo que no se entendió.', 'El orden lo da lo que puede pasar hoy, no el orden del cuaderno.', 'Solo una de las tres se resuelve casi toda contigo.'],
    solucion: [
      'A es sobre todo educación, con un problema de adherencia. B es seguimiento: cambió una medida. C es seguridad: dos medicamentos que bloquean el mismo receptor.',
      'Empieza por C. Si está hospitalizada, la próxima dosis está cerca. Sigue con B el mismo día: hay que preguntar por ahogo y almohadas, y avisar. A va después, sin dejarla para otro mes.',
      'En C verificas y llamas; quien formula decide cuál se retira. En B preguntas, mides y comunicas; el ajuste del diurético es de quien la trata, salvo que haya un plan escrito.',
      'En A sí puedes hacer casi todo: explicar para qué sirve, buscar por qué se le olvida y comprobar que lo entendió. También avisas que la ha tomado a medias, para que nadie suba una dosis que no se estaba tomando.',
    ],
  },
  caso: {
    titulo: 'La sobrina que trajo una foto',
    objetivo: 4,
    contexto: 'Una mujer llega con la foto de los medicamentos de su tío, de sesenta y nueve años, con insuficiencia cardíaca. Él se quedó en la casa «porque está como dormido y anda muy despacio desde ayer». En la foto ves bisoprolol, digoxina y diltiazem, formulados por tres consultas distintas. Ella quiere saber cuál le quita.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le dices que le quite el diltiazem, porque es el que menos falta le hace.', correcta: false, retro: 'Puede que al final se retire ese. Pero él tiene síntomas ahora, y lo urgente es que lo vean, no escoger una caja por una foto.' },
      { texto: 'Le agendas una revisión de medicamentos para la otra semana, con él presente.', correcta: false, retro: 'La revisión hace falta, pero no puede esperar. Somnolencia y lentitud con tres frenos del pulso son una señal de hoy.' },
      { texto: 'Le explicas que hoy lo lleven a urgencias, con la lista completa en la mano.', correcta: true, retro: 'Correcto. Tres medicamentos que frenan el pulso y un cambio del estado general piden un electrocardiograma ya. Ofrécele escribir la lista y llama para avisar que va en camino.' },
      { texto: 'Le entregas un tensiómetro prestado y le pides que te llame con los números.', correcta: false, retro: 'Una presión normal no descarta el problema, y mientras tanto se pierde tiempo. Alguien que está «como dormido» necesita que lo examinen.' },
    ],
  },
  errores: [
    { error: 'Preguntar solo por los medicamentos del corazón.', correccion: 'La persona responde exactamente eso. Pregunta por todo lo que toma, se aplica o usa de vez en cuando.' },
    { error: 'Llamar seguimiento a entregar la fórmula cada mes.', correccion: 'Sin una medida, una fecha y un responsable, es una entrega. También es valiosa, pero es otra cosa.' },
    { error: 'Retirar por tu cuenta uno de dos medicamentos duplicados.', correccion: 'Lo detectas y lo llevas a quien formula ese mismo día. Hay medicamentos que no se deben dejar de golpe.' },
    { error: 'No reportar porque no tienes certeza de la causa.', correccion: 'Se reporta la sospecha. La relación se analiza después, con ese caso y con otros.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pregunta responde cada uno de los tres trabajos?', respuesta: 'Seguridad: qué le puede hacer daño. Seguimiento: si le está sirviendo. Educación: si sabe qué hacer en su casa.' },
    { objetivo: 2, pregunta: '¿Por qué esta enfermedad expone tanto a daños por medicamentos?', respuesta: 'Porque se toman muchos, porque actúan sobre el pulso, la presión, el potasio y el riñón, y porque el corazón tiene poco margen para compensar.' },
    { objetivo: 3, pregunta: '¿Qué ha mejorado el trabajo farmacéutico y qué no?', respuesta: 'Mejoró el conocimiento, la adherencia y la calidad de vida. No bajó las muertes. Las hospitalizaciones bajan con más claridad cuando está integrado al equipo.' },
    { objetivo: 4, pregunta: '¿Qué haces cuando encuentras un duplicado con síntomas?', respuesta: 'Mides, llamas ese mismo día a quien formula con los datos y una propuesta, registras, y reportas si hubo daño.' },
  ],
  resumen: [
    'El riesgo suele estar entre dos fórmulas correctas, no dentro de una.',
    'Seguridad, seguimiento y educación responden preguntas distintas sobre la misma persona.',
    'El trabajo farmacéutico mejora adherencia, conocimiento y calidad de vida, y rinde más dentro del equipo [6,7].',
    'Detectas, explicas y propones. Y te aseguras de que alguien decida, con nombre y fecha.',
  ],
  referencias: [STOLFO, UNLU, ROJAS, MARTINEZ_BRASH, CRACIUN, SCHUMACHER, VANDERLINDEN, NEU, PHARMCHF, LOMELI, MARTINEZ_MONTERIA],
  keywords: ['seguimiento farmacoterapéutico', 'seguridad del medicamento', 'servicio farmacéutico', 'polifarmacia', 'educación al paciente', 'farmacovigilancia', 'betabloqueadores duplicados', 'insuficiencia cardíaca'],
};
