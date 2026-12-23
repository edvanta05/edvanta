/**
 * El caso de Belarmina es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Fuentes abiertas el 22 y 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Mancia 2024 (postura europea ESH), Brie 2026 (qué dicen ESC 2024 y ESH 2023), Duarte 2024 (CPIC, genética y
 *   betabloqueadores), Alshammeri 2026 (enfermedad coronaria), Khadka 2024, y los informes de caso de las dos fotos.
 * Solo resumen: Wiysonge 2017 (Cochrane), Kristensen 2026, ABYSS, Miller 1975, Egstrup 1988, Maideen 2022, Bahar 2018,
 *   Salpeter 2005, BICS y BLOCK COPD.
 * No se abrieron las guías ESC 2024 y AHA/ACC 2025 ni una ficha técnica: la red del entorno bloquea esos sitios.
 *
 * Diferencias entre fuentes:
 *   La ESC 2024 los deja fuera del comienzo si no hay otra razón; la ESH 2023 los mantiene entre las cinco familias.
 *   EPOC: la revisión de estudios cortos no vio daño; BLOCK COPD vio más hospitalizaciones en quien no los necesitaba.
 *   Después del infarto: con el corazón fuerte no se vio beneficio al empezar; ABYSS no pudo demostrar que quitarlo sea igual.
 */
import { cpic, maideen, brie, betabloqueadores, mancia, saudi, infarto, abyss, bahar, khadka, salpeter, bics, block, miller, egstrup } from './fuentes.mjs';

export default {
  titulo: 'Betabloqueadores: indicaciones preferentes y diferencias entre moléculas',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. La clase de hoy se toca con las manos: vas a contar pulsos, a comparar cuatro moléculas que terminan igual, en «olol», y a descubrir por qué una pastilla para la tristeza casi tumba a una tamborera.' },
  objetivo: 'El objetivo de esta clase es que puedas decir cuándo un betabloqueador es la mejor elección en una persona con hipertensión, distinguir las moléculas por lo que las separa de verdad, y reconocer a tiempo un pulso demasiado lento, una interacción o una suspensión peligrosa.',
  gancho: {
    titulo: 'La mano que se quedó atrás',
    texto: 'Belarmina construye y toca cununos en Timbiquí, en la costa del Cauca. Tiene sesenta y dos años y un oído que no perdona. «Se me está yendo el compás», te dice, y golpea despacio el mostrador con los dedos. «Pero no es la mano. Es lo de adentro». Desde hace diez días se marea al pararse. Ayer se tuvo que sentar en mitad de un arrullo. Le tomas la presión: 108 sobre 64. Le cuentas el pulso un minuto entero: 46. Toma metoprolol hace seis años, siempre la misma dosis. Su hija abre la cartera y saca una caja más. «Ah, y esta. Fluoxetina. Se la mandaron hace tres semanas, por el duelo».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija miran juntas una tableta en la mesa. Al lado hay un pastillero.',
      pie: 'La lista completa casi nunca la trae una sola persona. A Belarmina la completó su hija.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/electro-con-pulso-de-31.webp', ancho: 709, alto: 435, credito: { fuente: 'Iyow SN, Adam AM, Adan HAA, et al. Clin Case Rep. 2026;14(6):e72833, figura 1', url: 'https://doi.org/10.1002/ccr3.72833', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitó el encabezado del equipo. Se convirtió a formato web.' },
      alt: 'Electrocardiograma con muy pocos latidos, separados por espacios largos y casi planos.',
      pie: 'Mujer de 83 años con enfermedad renal avanzada que tomaba carvedilol. El corazón le iba a 31 por minuto y el potasio estaba en 6,9. Las dos cosas se empeoraban entre sí. Mejoró con diálisis. El betabloqueador fue parte del problema, no la única causa.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/dedos-palidos-y-morados-por-frio.webp', ancho: 750, alto: 563, credito: { fuente: 'Sony S, Shekhar S, Walikar BN, et al. Cureus. 2022;14(12):e32906, figura 1', url: 'https://doi.org/10.7759/cureus.32906', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dedos de una mano. Unos se ven pálidos y otros morados. La figura trae unos letreros en inglés que señalan cada color.',
      pie: 'Así se ve el fenómeno de Raynaud: con el frío, los vasos se cierran y los dedos pasan de pálidos a morados. Esta persona no tomaba un betabloqueador. La foto sirve para reconocer lo que hay que preguntar, porque estos medicamentos enfrían las manos.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si todos los betabloqueadores frenan el corazón, ¿da lo mismo cuál se use?',
      respuesta: 'No. Unos frenan casi solo el corazón y otros también los bronquios. Unos los procesa el hígado y otros el riñón. Eso decide a quién le sirve cada uno y con qué chocan.',
    },
    {
      pregunta: '¿Qué crees que hace el cuerpo cuando alguien le tapa los oídos durante años?',
      respuesta: 'Se esfuerza por oír mejor. Con el betabloqueador pasa algo parecido, y por eso quitarlo de golpe es peligroso.',
    },
  ],
  objetivos: [
    'Identificar cuándo un betabloqueador es la elección preferente en hipertensión.',
    'Comparar atenolol, metoprolol, bisoprolol y carvedilol por lo que los diferencia.',
    'Reconocer un pulso demasiado lento y la interacción que lo causó.',
    'Explicar por qué un betabloqueador no se suspende de golpe.',
    'Decidir qué hacer ante asma, EPOC o manos frías.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Receptor beta 1', definicion: 'Está sobre todo en el corazón. Cuando la adrenalina lo toca, el corazón late más rápido y más fuerte [1].' },
    { icono: 'Wind', termino: 'Receptor beta 2', definicion: 'Está en los bronquios y en los vasos. Los mantiene abiertos.' },
    { icono: 'Target', termino: 'Cardioselectivo', definicion: 'Que bloquea sobre todo el beta 1. Lo son el atenolol, el metoprolol, el bisoprolol y el nebivolol [1].' },
    { icono: 'FlaskConical', termino: 'CYP2D6', definicion: 'Enzima del hígado que elimina el metoprolol. La fluoxetina y la paroxetina la frenan [2].' },
    { icono: 'AlertTriangle', termino: 'Rebote', definicion: 'Regreso brusco del pulso, la presión y la angina cuando el medicamento se corta de un día para otro.' },
  ],
  mapa: {
    centro: 'Betabloqueadores',
    ramas: [
      { titulo: 'Cuándo sí', icono: 'Activity', nodos: ['Angina', 'Corazón débil', 'Fibrilación auricular'] },
      { titulo: 'Cuál', icono: 'Shuffle', nodos: ['Selectivo o no', 'Lo elimina el hígado o el riñón'] },
      { titulo: 'Vigila', icono: 'Gauge', nodos: ['Pulso', 'Mareo', 'Manos frías'] },
      { titulo: 'Choca con', icono: 'AlertTriangle', nodos: ['Fluoxetina y paroxetina', 'Verapamilo'] },
      { titulo: 'Al parar', icono: 'CalendarClock', nodos: ['Nunca de golpe', 'Plan escrito'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tapones para el oído',
      parrafos: [
        'En un arrullo hay quien canta, quien toca y quien grita «¡más rápido!». El tamborero oye el grito y acelera. Así trabaja el corazón. La **adrenalina** grita, los receptores beta la oyen, y el pulso sube.',
        'Un **betabloqueador** le pone tapones. La adrenalina sigue gritando, pero llega bajito. El corazón late más despacio y con menos fuerza. El riñón también suelta menos renina [3]. Entre las dos cosas, la presión baja.',
        'Hay dos clases de oído. El beta 1 está casi todo en el corazón. El beta 2 está en los bronquios y en los vasos. Los **cardioselectivos** tapan sobre todo el primero. El propranolol y el carvedilol tapan los dos [1]. Esa selectividad no es absoluta: con dosis altas se va perdiendo.',
        'Ahora la parte que casi nadie explica. Si te tapan los oídos por meses, el cuerpo saca más oído. Pone más receptores, a la espera de una voz que apenas llega. Guarda esa idea. Al final de la clase va a explicar un peligro.',
      ],
    },
    {
      titulo: 'Bajó de la lista, no salió de ella',
      parrafos: [
        'Durante años fueron de los primeros para la hipertensión. Después se hizo la comparación. Una revisión de trece ensayos encontró que protegen del derrame cerebral mejor que un placebo. Pero peor que un calcioantagonista o que un medicamento de la familia del losartán [4].',
        'Hay un «pero» honesto. Tres de cada cuatro personas de esos ensayos tomaban **atenolol**, y no había ninguno con los más nuevos, como el nebivolol [4]. Muchas lo tomaban una vez al día, y así puede no cubrir las veinticuatro horas [5]. No sabemos bien si el problema es la familia o esa molécula mal repartida.',
        'Por eso Europa no habla con una sola voz. La guía ESC de 2024 los deja para quien tiene **otra razón** para usarlos, en cualquier paso. La guía ESH de 2023 los mantiene entre las cinco familias principales [3].',
        'En las razones sí coinciden bastante. La angina, un infarto con el corazón debilitado, la insuficiencia cardíaca con fracción de eyección baja y el control del pulso en la fibrilación auricular [3]. En la angina son de primera línea, solos o junto a un calcioantagonista como el amlodipino [6].',
        '¿Y después de un infarto con el corazón fuerte? Ahí la respuesta cambió. Se juntaron cinco ensayos con más de diecisiete mil personas, y empezar un betabloqueador no evitó muertes, infartos ni insuficiencia cardíaca [7]. Eso no autoriza a quitárselo a quien ya lo toma. Cuando se probó quitarlo, no se pudo demostrar que fuera igual de seguro que seguir [8].',
      ],
    },
    {
      titulo: 'Se llaman parecido y no son lo mismo',
      parrafos: [
        'Belarmina toma metoprolol. Casi todo lo elimina una enzima del hígado, la **CYP2D6**. Imagínala como un desagüe. Mientras esté abierto, cada dosis entra y sale a su ritmo.',
        'La fluoxetina y la paroxetina tapan ese desagüe [2]. La dosis de metoprolol es la de siempre, pero dentro del cuerpo se acumula. Hay personas que nacen con el desagüe cerrado, y en ellas se midió cuánto: la exposición llega a ser casi **cinco veces mayor** y el pulso baja entre tres y ocho latidos más [1]. Con un medicamento que lo tapa, el cuerpo se comporta parecido.',
        'No es raro. Hasta tres de cada diez personas podrían estar tomando algo que frena esa enzima [1]. En los Países Bajos, los mayores que empezaron fluoxetina o paroxetina dejaron pronto el metoprolol más a menudo que quienes empezaron mirtazapina. Aunque, comparados con quienes empezaron citalopram, no hubo diferencia [9]. No todos se marean. Por eso el pulso se cuenta en cada persona.',
        'El **bisoprolol** usa sobre todo otra enzima y esquiva ese choque [2]. El **atenolol** casi no pasa por el hígado: sale por el riñón. Si el riñón filtra poco, se acumula [10]. El **carvedilol** depende de la misma CYP2D6 y además abre los vasos. Por eso puede marear al pararse.',
        'Y un cuidado de mostrador. El metoprolol viene como tartrato y como succinato. Uno se acaba en horas y el otro se libera despacio. Con la misma palabra en la caja, no se cambian uno por uno.',
      ],
    },
    {
      titulo: 'Manos frías, pecho apretado',
      parrafos: [
        'Lo que más hace abandonar un betabloqueador no es grave: cansancio, manos frías y menos aguante para el ejercicio [5]. Se pregunta en cada visita, porque la gente lo atribuye a la edad.',
        'Los bronquios merecen más calma. En el **asma**, el espasmo puede ser serio, sobre todo con los que no son selectivos. No se dispensa sin aclararlo, y cuentan también las gotas de timolol para los ojos.',
        'En la **EPOC** el asunto es distinto. En estudios de hasta doce semanas, los cardioselectivos no cerraron los bronquios ni le quitaron efecto al inhalador [11]. O sea que alguien con EPOC y angina puede recibirlo. Lo que no funciona es darlo como tratamiento de la EPOC. El bisoprolol no redujo las crisis [12]. Con metoprolol, en personas que no lo necesitaban para el corazón, hubo **más hospitalizaciones** [13].',
        'La regla cabe en una frase: en la EPOC se usa cuando el corazón lo pide, nunca para el pulmón.',
        'Un detalle más, para quien usa insulina. El temblor y el corazón acelerado son la alarma del azúcar bajo, y el betabloqueador puede apagarla. Queda el sudor. Enséñale a medirse la glucosa ante la duda.',
      ],
    },
    {
      titulo: 'Cuando alguien destapa los oídos',
      parrafos: [
        '¿Recuerdas los receptores de más? Mientras el betabloqueador está, no se notan. Si se corta de un día para otro, la adrenalina vuelve a gritar y encuentra más oídos que antes. El pulso se dispara, la presión sube, y el corazón pide un oxígeno que tal vez no le llega.',
        'En los años setenta se vio con crudeza. Veinte personas con angina dejaron de golpe dosis altas de propranolol. En dos semanas, **diez empeoraron**. Seis de forma grave, y dos de ellas murieron [14]. Es un estudio pequeño y viejo, y nadie lo repetiría hoy. Años después, otro grupo midió lo mismo con monitores: la falta de riego del corazón aumentó tras quitar el betabloqueador, y no tras quitar el calcioantagonista [15].',
        'De ahí sale una regla sin excepciones de mostrador. **El betabloqueador se baja por escalones, con quien lo formula.** Y nadie debería quedarse sin él un puente festivo.',
      ],
    },
    {
      titulo: 'Volver al compás',
      parrafos: [
        'Vuelve con Belarmina. La tentación es decirle que no se tome más el metoprolol. Ya sabes qué puede pasar. La otra es que deje la fluoxetina, que quizá la está ayudando.',
        'Le preguntas si se ha desmayado, si le duele el pecho o si se ahoga. No. Si algo de eso apareciera, iría directo a urgencias. Con 46 de pulso y mareo, igual no se queda para mañana. Llamas a su médica delante de ella y dices tres datos: metoprolol de siempre, fluoxetina desde hace tres semanas, pulso de 46.',
        'La vieron esa tarde. El electrocardiograma mostró un ritmo lento, sin bloqueo. La médica dejó la fluoxetina, porque estaba sirviendo, y organizó el paso a bisoprolol, que no depende de esa enzima [2]. Le pidió contarse el pulso cada mañana.',
        'A las cuatro semanas entró sin agarrarse del brazo de la hija. Traía un cuaderno con los números y un cununo pequeño, recién templado. Lo puso en el mostrador y tocó. «Cuente», te dijo. Contaste: sesenta y dos. «Ahora sí vamos juntos».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'La dosis no cambió, el pulso sí',
      alt: 'Esquema de la interacción: el metoprolol se elimina por la enzima CYP2D6; la fluoxetina la frena; el metoprolol se acumula, y aparecen pulso lento, presión baja y mareo.',
      origen: 'Metoprolol de siempre, más una caja nueva de fluoxetina',
      nodos: [
        { icono: 'FlaskConical', titulo: 'El desagüe se tapa', efecto: 'CYP2D6 frenada', texto: 'El hígado elimina menos metoprolol cada día.', tono: 'alerta' },
        { icono: 'Droplets', titulo: 'Se acumula', efecto: 'Más en la sangre', texto: 'Como si alguien hubiera subido la dosis sin avisar.', tono: 'alerta' },
        { icono: 'Activity', titulo: 'Late despacio', efecto: 'Mareo y cansancio', texto: 'Se nota al pararse o al hacer fuerza.', tono: 'alto' },
      ],
      resultado: 'Cuando algo cambia en alguien que lleva años estable, busca primero qué caja es nueva.',
      fuente: 'Elaborado con las referencias [1,2].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Cuatro que terminan en «olol»',
      alt: 'Tabla que compara atenolol, metoprolol, bisoprolol y carvedilol según si son cardioselectivos, por dónde se eliminan y qué hay que vigilar.',
      columnas: ['Molécula', '¿Selectivo?', 'Sale por', 'Ojo con'],
      filas: [
        ['Atenolol', 'Sí', 'Riñón', 'Filtración baja: se acumula'],
        ['Metoprolol', 'Sí', 'Hígado, CYP2D6', 'Fluoxetina, paroxetina; tartrato no es succinato'],
        ['Bisoprolol', 'Sí', 'Hígado, CYP3A4', 'Menos choques con antidepresivos'],
        ['Carvedilol', 'No', 'Hígado, CYP2D6', 'Asma; mareo al pararse'],
      ],
      nota: 'El propranolol tampoco es selectivo. El nebivolol sí lo es, y también usa la CYP2D6.',
      fuente: 'Elaborada con las referencias [1,2,10].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: '¿Hay una razón para usarlo?',
      alt: 'Tabla con cinco situaciones en hipertensión y si el betabloqueador es una elección preferente en cada una.',
      columnas: ['Además de hipertensión, tiene', '¿Betabloqueador?', 'Lo que hay que saber'],
      filas: [
        ['Angina de esfuerzo', 'Sí, de primera línea', 'Solo o con amlodipino'],
        ['Fracción de eyección baja', 'Sí', 'Bisoprolol, carvedilol o metoprolol succinato'],
        ['Fibrilación auricular rápida', 'Sí', 'Controla el pulso, no quita la arritmia'],
        ['Infarto reciente, corazón fuerte', 'En duda', 'Empezarlo no mostró beneficio'],
        ['Nada más', 'No para empezar, según ESC 2024', 'La ESH 2023 sí lo permite'],
      ],
      fuente: 'Elaborada con las referencias [3,6,7].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Un pulso menor de 50',
      alt: 'Flujo para decidir ante una persona con betabloqueador y pulso menor de 50: síntomas de alarma, mareo, medicamento nuevo y aviso a quien formula.',
      preguntas: [
        { pregunta: '¿Desmayo, dolor en el pecho, ahogo o confusión?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya, con todos sus medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Vuelve a contar un minuto completo.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Está mareado o más cansado que antes?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama hoy a quien formula. Que lo vean el mismo día.', tono: 'alto' },
          { cuando: 'No', hacer: 'Busca qué cambió.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Hay una caja nueva o cambió la marca?', respuestas: [
          { cuando: 'Sí', hacer: 'Anótala e informa hoy. Puede ser la causa.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Informa el dato y acuerda cuándo se vuelve a contar.', tono: 'alerta' },
        ] },
      ],
      nota: 'En ningún camino la persona corta el betabloqueador por su cuenta.',
      fuente: 'Propuesta de esta clase para el mostrador. El corte de 50 es orientador: hay deportistas con pulsos así y sin problema.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'No se corta de golpe',
      texto: 'Con angina, quitar el betabloqueador de un día para otro puede provocar un infarto. Si se acaba y no hay, es una llamada de hoy, no de la próxima cita.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Cuatro personas con hipertensión estrenan tratamiento. ¿En cuál pesa más empezar con un betabloqueador?',
      opciones: [
        { texto: 'En la de 38 años que se siente muy estresada en su trabajo', correcta: false, retro: 'El estrés no es una razón suficiente. Para ella hay familias que protegen mejor del derrame cerebral.' },
        { texto: 'En la de 60 años a quien le duele el pecho cuando sube', correcta: true, retro: 'Eso es. Con angina, el mismo medicamento baja la presión y le quita trabajo al corazón. Y ese dolor debe estar estudiado.' },
        { texto: 'En la de 72 años que ya tuvo un derrame cerebral leve', correcta: false, retro: 'Justo ahí es donde esta familia rinde menos que las otras, si no hay otra razón para usarla.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre toma atenolol hace años. Su filtración bajó de 70 a 24 y ahora marca 48 de pulso. ¿Qué lo explica mejor?',
      opciones: [
        { texto: 'Que el atenolol sale por el riñón y se está acumulando', correcta: true, retro: 'Correcto. La dosis es la misma y el riñón ya no es el mismo. Se avisa hoy para ajustar o cambiar.' },
        { texto: 'Que el hígado dejó de eliminarlo por culpa de la edad', correcta: false, retro: 'Ese sería el camino del metoprolol. El atenolol casi no pasa por el hígado.' },
        { texto: 'Que el atenolol perdió fuerza y el corazón se cansó', correcta: false, retro: 'Si hubiera perdido fuerza, el pulso estaría más rápido, no más lento.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 5,
      pregunta: 'Una mujer con EPOC empieza bisoprolol por angina. Pregunta si le va a cerrar el pecho. ¿Qué le dices?',
      opciones: [
        { texto: 'Que mejor no lo tome y pida otra cosa para la angina', correcta: false, retro: 'Le quitarías un tratamiento de primera línea por un riesgo que, con los selectivos, no se vio en los estudios.' },
        { texto: 'Que además le va a mejorar la EPOC con los meses', correcta: false, retro: 'No la mejora. En los ensayos no redujo las crisis, y sin una razón del corazón pudo empeorar las cosas.' },
        { texto: 'Que actúa sobre todo en el corazón, y que avise si se ahoga', correcta: true, retro: 'Bien. Es cierto, la tranquiliza y deja una señal clara para volver.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Tartrato o succinato',
      texto: 'Entra a la monografía del metoprolol y busca la diferencia entre las dos sales, las interacciones y lo que dice sobre el asma.',
      boton: 'Ver el metoprolol', ruta: '/vademecum/metoprolol',
    },
    {
      titulo: 'Cuando el corazón va desordenado',
      texto: 'Resuelve el caso de fibrilación auricular y fíjate en qué parte del plan le toca al betabloqueador y cuál no.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/fibrilacion-auricular',
    },
  ],
  ejemploResuelto: {
    titulo: 'La caja que se acabó el jueves',
    enunciado: 'Es viernes, víspera de puente. Un hombre de 58 años, con angina e hipertensión, viene por carvedilol. Ayer se tomó la última. La fórmula está vencida y no consigue a su médico. «Son solo cuatro días», dice. Su presión es de 134 sobre 80 y el pulso, 74.',
    pasos: [
      { titulo: 'Mide el riesgo', accion: 'Tiene angina y lleva un día sin el medicamento.', porque: 'Es la persona en la que el rebote puede terminar en infarto. Cuatro días no son «solo».' },
      { titulo: 'No sustituyas', accion: 'No le ofreces el propranolol que sobró de otra persona.', porque: 'Es otra molécula, otra dosis y no la formuló nadie para él.' },
      { titulo: 'Mueve la red', accion: 'Llamas a su institución, a la línea de su asegurador y a un servicio que atienda hoy.', porque: 'Renovar una fórmula crónica es una necesidad de hoy, aunque no parezca una urgencia.' },
      { titulo: 'Deja un plan', accion: 'Le escribes: dolor en el pecho, ahogo o corazón acelerado, urgencias. Nada de ejercicio fuerte mientras tanto.', porque: 'Si la solución demora, tiene que saber qué vigilar.' },
      { titulo: 'Cierra la grieta', accion: 'Anotas la fecha de la siguiente renovación, dos semanas antes de que se acabe.', porque: 'El problema de fondo fue el calendario.' },
    ],
    conclusion: 'Quedarse sin un betabloqueador con angina es un evento de seguridad. Se resuelve el mismo día.',
  },
  practica: {
    titulo: 'La bolsa de Wenceslao', objetivo: [2, 3],
    enunciado: 'Wenceslao, de 76 años, tiene hipertensión y temblor en las manos. Toma propranolol, verapamilo y losartán. Hace una semana le formularon gotas de timolol para el glaucoma. Está «sin fuerzas». Marca 104 sobre 60 y un pulso de 44. No se ha desmayado. De niño tuvo asma.',
    preguntas: [
      '¿Cuántos frenos para el corazón encuentras en la bolsa?',
      '¿Qué otro riesgo ves, aparte del pulso?',
      '¿Qué haces hoy y qué evitas decirle?',
    ],
    pistas: [
      'Las gotas para los ojos también llegan a la sangre.',
      'Piensa en el beta 2 y en su historia de niño.',
      'Hay dos errores posibles: no hacer nada y decirle que corte todo.',
    ],
    solucion: [
      'Tres: el propranolol, el verapamilo y el timolol. El último fue la gota que faltaba.',
      'El asma. El propranolol y el timolol no son selectivos. Que lleve años sin síntomas no lo borra. Se le pregunta por silbidos o ahogo.',
      'Tiene síntomas y un pulso de 44: lo ven hoy. Llamas a quien formula con la lista completa y avisas también a quien indicó las gotas.',
      'Evitas decirle «deje todo». Quien lo atienda decide qué se retira primero y cómo. Si aparece un desmayo, dolor en el pecho o ahogo, urgencias de inmediato.',
    ],
  },
  caso: {
    titulo: 'Quince días sin angina', objetivo: [4, 1],
    contexto: 'Una mujer de 67 años toma metoprolol succinato y amlodipino por hipertensión y angina. Lleva quince días sin dolor. «Ya estoy curada. El metoprolol me tiene cansada, así que hoy lo dejo», te anuncia. Su pulso es de 58 y su presión, de 126 sobre 74.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Que lo deje, porque el amlodipino ya cubre la presión y la angina', correcta: false, retro: 'El amlodipino no evita el rebote. En los estudios, el problema apareció al quitar el betabloqueador.' },
      { texto: 'Que lo tome un día sí y uno no, y así descansa del cansancio', correcta: false, retro: 'Eso es quitarlo y ponerlo cada dos días. El corazón recibe el sacudón una y otra vez.' },
      { texto: 'Que no lo corte hoy, y que hable del cansancio con su médico', correcta: true, retro: 'Así es. No tiene angina porque el tratamiento funciona. El cansancio es una queja real: se informa, y si hay que bajarlo, se hace por escalones.' },
    ],
  },
  errores: [
    { error: 'Formular o sugerir atenolol como primera opción solo porque «siempre se ha usado».', correccion: 'Sin otra razón del corazón, protege menos del derrame cerebral que otras familias [4].' },
    { error: 'Entregar fluoxetina o paroxetina a quien toma metoprolol sin contarle el pulso.', correccion: 'Frenan la enzima que lo elimina [2]. Pulso hoy y otra vez en una o dos semanas.' },
    { error: 'Negarle un cardioselectivo a alguien con EPOC y angina.', correccion: 'En estudios de hasta doce semanas no cerraron los bronquios [11]. Lo que no se hace es darlo para la EPOC.' },
    { error: 'Suspenderlo de golpe porque el pulso está bajo.', correccion: 'Se llama el mismo día y quien formula decide cómo bajarlo. Con desmayo o dolor, urgencias.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra tres enfermedades que convierten al betabloqueador en una elección preferente.', respuesta: 'La angina, la insuficiencia cardíaca con fracción de eyección baja y la fibrilación auricular que necesita control del pulso.' },
    { objetivo: 2, pregunta: '¿Qué diferencia al bisoprolol del metoprolol frente a la fluoxetina?', respuesta: 'El metoprolol depende de la CYP2D6, que la fluoxetina frena. El bisoprolol usa sobre todo la CYP3A4.' },
    { objetivo: 3, pregunta: 'Pulso de 47, mareo y una caja nueva de paroxetina. ¿Cuándo llamas?', respuesta: 'Hoy mismo, con la persona presente. Si hay desmayo, dolor en el pecho o ahogo, va a urgencias.' },
    { objetivo: 4, pregunta: 'Explícale a alguien, sin palabras técnicas, por qué no debe cortarlo.', respuesta: 'Algo así: «Su corazón se acostumbró a oír bajito y sacó más oído. Si quitamos el tapón de golpe, se asusta y se acelera. Hay que bajarlo de a poco».' },
    { objetivo: 5, pregunta: '¿Por qué importan las gotas de timolol en una persona con asma?', respuesta: 'Porque una parte pasa a la sangre y no es selectivo. Puede cerrar los bronquios y bajar el pulso.' },
  ],
  resumen: [
    'Un betabloqueador brilla cuando hay otra razón del corazón: angina, corazón débil o fibrilación auricular.',
    'Sin esa razón, protege menos del derrame cerebral que otras familias. Casi todo se probó con atenolol.',
    'Metoprolol con fluoxetina o paroxetina: cuenta el pulso. El atenolol depende del riñón.',
    'En EPOC se usa un cardioselectivo cuando el corazón lo pide. En asma, no sin aclararlo.',
    'Nunca se corta de golpe. Se baja por escalones y con plan.',
  ],
  referencias: [cpic, maideen, brie, betabloqueadores, mancia, saudi, infarto, abyss, bahar, khadka, salpeter, bics, block, miller, egstrup],
  keywords: ['betabloqueadores', 'metoprolol', 'bisoprolol', 'atenolol', 'carvedilol', 'fluoxetina y metoprolol', 'bradicardia', 'suspensión brusca', 'EPOC y betabloqueadores', 'angina'],
};
