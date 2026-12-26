/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Merino 2025 (clasificación, usos y contraindicaciones de cada grupo),
 * Kumar 2025 y Paixão 2024 (casos completos), Szymkiewicz 2026 (caso completo).
 * Fichas técnicas en CIMA: flecainida Normon, adenosina Hikma y digoxina Kern Pharma.
 * Echt 1991 (CAST): solo se leyó el resumen; de ahí salen las cifras de muertes.
 *
 * NO se abrieron: el texto completo de CAST ni los insertos aprobados por el INVIMA.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Clases I a IV y otros antiarrítmicos (adenosina, digoxina)',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. En la clase anterior seguiste un latido y viste qué puerta se abre en cada momento. Hoy vas a conocer a los medicamentos que tocan esas puertas. Son muchos nombres, pero hay una pregunta que los ordena a casi todos: ¿cómo está el corazón de esta persona?' },
  objetivo: 'El objetivo de esta clase es que ubiques cada antiarrítmico en su grupo, sepas para qué se usa y reconozcas en quién puede ser peligroso.',
  gancho: {
    titulo: 'El infarto que no estaba en la fórmula',
    texto: 'Rómulo tiene 63 años y arregla neveras en Pereira. Siente palpitaciones desde hace un mes. En una consulta por teléfono le formularon flecainida. Llega temprano, con prisa, y pone el papel en el mostrador. Le preguntas si toma algo más. «Lo de siempre, desde el infarto», contesta, y saca atorvastatina, aspirina y carvedilol. El infarto fue hace dos años. En la fórmula no aparece por ningún lado. ¿Le entregas la caja?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/taquicardia-ancha-con-flecainida.webp', ancho: 760, alto: 423,
      alt: 'Electrocardiograma con ondas muy anchas y altas, una detrás de otra, sin espacios de reposo entre ellas.',
      pie: 'Compara estas ondas con los picos delgados de la clase anterior. Son anchas y no dejan espacio entre una y otra. Es una taquicardia de los ventrículos en una mujer de 67 años que tomaba flecainida para una fibrilación auricular. Había tenido un ataque cerebral, tenía el sodio bajo y un nivel de flecainida algo alto. Mejoró con bicarbonato de sodio en la vena.',
      credito: { fuente: 'Kumar A, Gupta M, Varshney A, et al. Eur Heart J Case Rep. 2025;9(8):ytaf368, figura 3', url: 'https://doi.org/10.1093/ehjcr/ytaf368', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/arritmia-breve-tras-adenosina.webp', ancho: 605, alto: 210,
      alt: 'Tira de electrocardiograma con ondas grandes que cambian de tamaño y de dirección; debajo, la palabra adenosina escrita a mano.',
      pie: 'Alguien escribió «adenosina» a mano sobre la tira. Las ondas crecen y cambian de dirección: es una arritmia de los ventrículos. Le ocurrió a una mujer de 46 años justo después de la inyección, y se quitó sola en menos de medio minuto. También tuvo daño en el corazón. Es muy raro. Por eso se aplica con monitor y equipo de reanimación.',
      credito: { fuente: 'Paixão MR, Ribas FF, Accorsi TAD, et al. Einstein (Sao Paulo). 2024;22:eRC0522, 1', url: 'https://doi.org/10.31744/einstein_journal/2024RC0522', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/corazon-tras-la-adenosina.webp', ancho: 750, alto: 444,
      alt: 'Electrocardiograma con latidos regulares y separados, cada uno precedido por una onda pequeña.',
      pie: 'Esto es lo que suele pasar. Es la mujer de 42 años que viste en la clase anterior con el corazón a 200. Después de la adenosina volvió el ritmo normal, con su onda pequeña antes de cada pico.',
      credito: { fuente: 'Szymkiewicz S. Cureus. 2026;18(2):e103026, figura 2', url: 'https://doi.org/10.7759/cureus.103026', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si un medicamento quita los latidos adelantados, ¿la persona vive más?', respuesta: 'No siempre. Un estudio famoso encontró lo contrario: menos arritmias en el papel y más muertes en la vida real. Hoy vas a ver por qué.' },
    { pregunta: '¿Qué clases actúan sobre los nodos y cuáles sobre el músculo?', respuesta: 'La II y la IV actúan sobre los nodos. La I y la III, sobre el músculo de aurículas y ventrículos.' },
  ],
  objetivos: [
    'Ubicar los antiarrítmicos más usados en su clase y decir qué frena cada una.',
    'Explicar por qué la flecainida y la propafenona se evitan después de un infarto.',
    'Describir para qué sirven la adenosina y la digoxina, y sus límites.',
    'Hacer las preguntas que permiten detectar un antiarrítmico mal elegido.',
  ],
  conceptos: [
    { icono: 'HeartCrack', termino: 'Enfermedad estructural del corazón', definicion: 'Cicatriz de un infarto, músculo débil, paredes gruesas o válvulas dañadas. Cambia la elección del antiarrítmico [1].' },
    { icono: 'LineChart', termino: 'QRS', definicion: 'Pico alto del electrocardiograma. Muestra cuánto tarda la señal en recorrer los ventrículos.' },
    { icono: 'HeartPulse', termino: 'Control de la frecuencia', definicion: 'Dejar la fibrilación auricular, pero hacer que los ventrículos vayan más despacio.' },
    { icono: 'Repeat', termino: 'Control del ritmo', definicion: 'Buscar que el corazón vuelva a su ritmo normal y se quede en él.' },
  ],
  mapa: {
    centro: 'Antiarrítmicos: primero, el corazón',
    ramas: [
      { titulo: 'Frenan el sodio', icono: 'Zap', nodos: ['Lidocaína', 'Flecainida y propafenona', 'No después de un infarto'] },
      { titulo: 'Frenan los nodos', icono: 'HeartPulse', nodos: ['Betabloqueadores', 'Verapamilo y diltiazem', 'Digoxina'] },
      { titulo: 'Frenan el potasio', icono: 'Timer', nodos: ['Amiodarona', 'Sotalol', 'Dronedarona'] },
      { titulo: 'En la vena y con monitor', icono: 'Activity', nodos: ['Adenosina', 'Dura segundos', 'No en asma'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una clasificación vieja que todavía sirve',
      parrafos: [
        'En los años setenta, unos investigadores ordenaron los antiarrítmicos según lo que hacían en la célula [1]. De ahí vienen las cuatro clases. Tú ya las conoces: **sodio, adrenalina, potasio y calcio**.',
        'La clasificación tiene un problema: hay medicamentos que no caben en una sola caja. La amiodarona frena las cuatro cosas. El sotalol es betabloqueador y, además, frena el potasio [1]. La digoxina y la adenosina se quedaron por fuera.',
        'Por eso existe una versión ampliada. Agrega una clase cero, para la ivabradina, y les da un lugar a la digoxina y a la adenosina [1]. No tienes que aprenderla de memoria. Úsala como un mapa del metro: te dice en qué línea va cada uno.',
        'Lo que de verdad decide la elección no es la clase. Es **el corazón de la persona**. Si está sano, hay muchas opciones. Si tiene una cicatriz o está débil, quedan muy pocas. Guarda esa idea, porque es la de Rómulo.',
      ],
    },
    {
      titulo: 'Clase I: el freno del sodio y la lección de CAST',
      parrafos: [
        'Estos medicamentos hacen más lento el arranque de la célula. Se dividen en tres grupos. En el primero están la quinidina, la procainamida y la disopiramida. En el segundo, la **lidocaína**, que se usa en la vena para arritmias graves de los ventrículos. En el tercero, la **flecainida** y la **propafenona** [1].',
        'Quédate con el tercer grupo, el que llega a la droguería. Son buenos para la fibrilación auricular en personas con el corazón sano [1]. El problema aparece cuando hay una cicatriz.',
        'A finales de los ochenta parecía lógico usarlos después de un infarto. Muchas personas quedaban con latidos adelantados, y esos latidos se asociaban con muerte súbita. La flecainida los quitaba. Entonces se hizo el estudio CAST, con casi mil quinientas personas.',
        'El resultado cambió la medicina. En unos diez meses murieron **63 personas con el medicamento y 26 con el placebo** [2]. El electrocardiograma se veía mejor. La gente se moría más.',
        '¿Por qué? Piensa en la glorieta. Una cicatriz deja caminos cerrados y caminos lentos. Si además un medicamento hace más lenta la señal, el circuito queda armado. Por eso la ficha de la flecainida **la prohíbe en la falla cardíaca** y en quien tuvo un infarto y tiene arritmias de los ventrículos sin síntomas [3]. El consenso europeo es más amplio: aconseja evitarla en cualquier enfermedad de las coronarias o del músculo [1].',
      ],
    },
    {
      titulo: 'Clases II y IV: los que cuidan la puerta',
      parrafos: [
        'Vamos con los del portero. Los **betabloqueadores** son la clase II. Los conoces por la presión y la falla cardíaca. En la fibrilación auricular son la primera opción para bajar la frecuencia [1]. No ordenan la aurícula. Hacen que pasen menos señales.',
        'El **verapamilo** y el **diltiazem**, de la clase IV, hacen un trabajo parecido. Sirven para frenar el pulso en reposo y también con el ejercicio [1]. Tienen un límite claro: no se usan si el corazón bombea poco, porque le quitan más fuerza.',
        '¿Y juntar los dos? Un betabloqueador con verapamilo puede dejar el pulso demasiado lento. A veces un especialista lo decide y lo vigila. Desde el mostrador, tu tarea es confirmar que esa mezcla fue pensada.',
        'Hay una situación en la que frenar el nodo es peligroso. Algunas personas nacen con un camino adicional entre aurículas y ventrículos. Si tienen fibrilación auricular y se les cierra el portero, la señal se va por el atajo, sin control. Por eso allí se evitan el verapamilo y la digoxina [1].',
      ],
    },
    {
      titulo: 'Clase III: alargar la recarga',
      parrafos: [
        'La clase III frena la salida de potasio. La célula tarda más en estar lista y el circuito se queda sin camino. El precio es que se alarga el QT. De ese riesgo se ocupa la próxima clase.',
        'La **amiodarona** es la más eficaz para mantener el ritmo en la fibrilación auricular. También es de las pocas que se pueden usar con el corazón débil [1]. A cambio puede dañar la tiroides, el pulmón, el hígado y los ojos. Tiene dos clases para ella sola.',
        'La **dronedarona** es su pariente sin yodo. Afecta menos la tiroides, pero no sirve para todos. Se evita en la falla cardíaca avanzada, en la fibrilación auricular permanente y en quien toma digoxina [1].',
        'El **sotalol** se elimina por el riñón y exige cuidar el potasio y el QT. No es «otro betabloqueador más». Si alguien lo cambia por metoprolol, o al contrario, no está haciendo un cambio menor.',
      ],
    },
    {
      titulo: 'Adenosina y digoxina: dos que van por su cuenta',
      parrafos: [
        'La **adenosina** es un apagón de segundos. Se pone en la vena, rápido, y bloquea el nodo durante diez a treinta segundos [1]. Si la arritmia es un circuito que pasa por ahí, se rompe. Es la primera opción cuando las maniobras del vago no funcionan [1].',
        'No revierte una fibrilación auricular ni un aleteo. En esos casos solo frena por un momento y deja ver lo que hay debajo [4]. **No se usa en asma ni en EPOC con espasmo de los bronquios** [4]. Solo se aplica con monitor y equipo de reanimación.',
        'Hay un detalle que te toca a ti. La teofilina le quita efecto, y el dipiridamol lo multiplica por cuatro. El café, el té, el chocolate y las gaseosas de cola también interfieren [4]. Vale la pena que urgencias lo sepa.',
        'La **digoxina** trabaja distinto. Aumenta el tono del nervio vago, el que calma al corazón [1]. Por eso frena bien el pulso cuando la persona está quieta. Cuando camina, tiene fiebre o se asusta, manda la adrenalina y la digoxina se queda corta [1].',
        'Todavía tiene un lugar: fibrilación auricular con falla cardíaca, o cuando otros no se toleran [1]. No devuelve el ritmo normal. Y sale por el riñón, así que una dosis que ayer servía puede ser demasiada si el riñón empeora.',
      ],
    },
    {
      titulo: 'Cuatro preguntas antes de entregar',
      parrafos: [
        'No tienes que elegir el antiarrítmico. Esa decisión es del médico, con el electrocardiograma y el ecocardiograma delante. Te toca detectar cuando algo no encaja. Para eso bastan cuatro preguntas, y ninguna necesita un electrocardiograma.',
        '**¿Ha tenido un infarto, falla cardíaca o un problema de válvulas?** Es la primera, siempre. **¿Qué otros medicamentos toma?** Buscas otros que frenen el corazón, alarguen el QT o se acumulen. **¿Cómo están el riñón y el potasio?** Cambian el riesgo del sotalol y de la digoxina. **¿Tiene asma?** Importa con la adenosina, el sotalol y la propafenona.',
        'Hay una quinta, opcional, que vale oro cuando la respuesta es confusa: **¿tiene un ecocardiograma y sabe qué dijo?** Muchas personas lo tienen y no recuerdan el resultado. Esa hoja contesta de una vez la primera pregunta [1].',
        'Volvamos a Rómulo. Tuvo un infarto, y toma flecainida desde hoy si tú se la entregas. No sabes cómo quedó su corazón, y el médico no sabe que hubo un infarto. Con la primera pregunta ya tienes la respuesta.',
        'No entregas todavía. Llamas y dices tres frases: «Tuvo un infarto hace dos años. Toma carvedilol. La flecainida está contraindicada o se desaconseja en su caso». Propones que lo vean hoy, con un electrocardiograma y su último ecocardiograma. A él le explicas que la caja no está mal: **es para otro corazón**. Y que si las palpitaciones llegan con dolor, ahogo o desmayo, no espere la llamada de nadie.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'El mapa completo',
      alt: 'Las clases cero a cuatro, más adenosina y digoxina, con lo que frena cada una y para qué se usa.',
      columnas: ['Clase', 'Medicamentos', 'Para qué se usan', 'En quién se evitan'],
      filas: [
        ['0', 'Ivabradina', 'Taquicardia sinusal inapropiada', 'No sirve para la fibrilación auricular'],
        ['Ib', 'Lidocaína', 'Arritmias graves de los ventrículos', 'Pulso muy lento'],
        ['**Ic**', 'Flecainida, propafenona', 'Fibrilación auricular con corazón sano', '**Infarto previo, falla cardíaca**, síndrome de Brugada'],
        ['II', 'Metoprolol, bisoprolol', 'Bajar la frecuencia', 'Pulso muy lento'],
        ['III', 'Amiodarona', 'Fibrilación auricular con corazón débil; arritmias graves', 'Pulso muy lento'],
        ['III', 'Sotalol', 'Arritmias de los ventrículos', 'Riñón enfermo, potasio o magnesio bajos'],
        ['IV', 'Verapamilo, diltiazem', 'Bajar la frecuencia; circuitos del nodo', 'Falla cardíaca con corazón débil'],
        ['Aparte', 'Digoxina', 'Bajar la frecuencia en reposo', 'Camino adicional con fibrilación auricular'],
        ['Aparte', 'Adenosina', 'Cortar un circuito del nodo', 'Asma, EPOC con espasmo'],
      ],
      nota: 'No todos están disponibles en Colombia. Confirma el registro y el inserto aprobado por el INVIMA.',
      fuente: 'elaborado con el consenso europeo de 2025 [1].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Flecainida o propafenona después de un infarto',
      texto: 'No se entrega sin hablar con quien formuló. En un estudio con personas que habían tenido un infarto, la flecainida y un medicamento parecido aumentaron las muertes.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Adenosina y digoxina, lado a lado',
      alt: 'La adenosina dura segundos y corta circuitos del nodo; la digoxina se toma a diario y baja la frecuencia en reposo.',
      columnas: ['Qué se compara', 'Adenosina', 'Digoxina'],
      filas: [
        ['Cómo se usa', 'En la vena, en segundos, con monitor', 'Por la boca, todos los días'],
        ['Qué logra', 'Rompe un circuito que pasa por el nodo', 'Baja el pulso en reposo'],
        ['Qué no logra', 'Quitar una fibrilación auricular', 'Devolver el ritmo normal'],
        ['Qué preguntar', 'Asma, dipiridamol, teofilina, café', 'Riñón, potasio, amiodarona, vómito'],
      ],
      fuente: 'consenso europeo [1] y ficha técnica de la adenosina [4].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Llega una fórmula de flecainida',
      alt: 'Primero se busca infarto o falla cardíaca, luego otros medicamentos que afecten el ritmo y al final se confirma el control.',
      preguntas: [
        { pregunta: '¿Tuvo infarto, falla cardíaca, válvulas dañadas o síndrome de Brugada?', respuestas: [
          { cuando: 'Sí o no sabe', hacer: 'No entregar todavía. Llamar a quien formuló.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar los demás medicamentos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma amiodarona, sotalol u otro antiarrítmico?', respuestas: [
          { cuando: 'Sí', hacer: 'Llamar antes de entregar y confirmar si se suma o se reemplaza.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Preguntar por el seguimiento.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene electrocardiograma reciente y fecha para repetirlo?', respuestas: [
          { cuando: 'No', hacer: 'Pedir que se programe: el QRS se compara antes y después.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Entregar y explicar las señales de alarma.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica de la flecainida [3] y el consenso europeo [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En el estudio CAST, la flecainida quitaba los latidos adelantados. ¿Cuál es la lección?',
      opciones: [
        { texto: 'Que la dosis usada en el estudio era demasiado baja para proteger al corazón.', correcta: false, retro: 'Hubo más muertes con el medicamento, no menos. Subir la dosis no corrige eso.' },
        { texto: 'Que mejorar el electrocardiograma no siempre alarga la vida.', correcta: true, retro: 'Se midió lo que importa: quién vivía y quién moría. Y el medicamento salió perdiendo.' },
        { texto: 'Que la flecainida no se debe usar en nadie.', correcta: false, retro: 'Tiene un lugar en personas con fibrilación auricular y corazón sano. El problema es la cicatriz.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Una mujer con fibrilación auricular toma digoxina. En reposo tiene el pulso en 76, pero al subir escaleras llega a 150 y se ahoga. ¿Qué lo explica?',
      opciones: [
        { texto: 'Con el esfuerzo manda la adrenalina, y la digoxina frena poco.', correcta: true, retro: 'Actúa por el nervio vago, que domina en reposo. El médico puede valorar otro medicamento o una combinación.' },
        { texto: 'Está tomando una dosis de digoxina mayor de la que necesita.', correcta: false, retro: 'El exceso suele dar náuseas, falta de apetito y alteraciones del ritmo, muchas veces con pulso lento. Aun así, conviene revisar su dosis y su riñón.' },
        { texto: 'La digoxina ya le devolvió el ritmo normal.', correcta: false, retro: 'La digoxina no ordena la aurícula. Solo cambia cuántas señales pasan.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Practica con un paciente completo', texto: 'Un caso de fibrilación auricular en el que tendrás que decidir entre controlar la frecuencia o el ritmo.', boton: 'Resolver el caso', ruta: '/casos-clinicos/fibrilacion-auricular' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de nivel avanzado sobre los medicamentos del corazón, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La misma arritmia en dos hermanas',
    enunciado: 'Dos hermanas tienen fibrilación auricular por episodios. Graciela, de 55 años, no tiene otra enfermedad y su ecocardiograma es normal. Ofelina, de 61, tiene falla cardíaca y su corazón bombea la mitad de lo normal. A Graciela le va bien con propafenona, y quiere compartirla con su hermana.',
    pasos: [
      { titulo: 'Separa la arritmia del corazón', accion: 'Anotas que la arritmia es la misma, pero los corazones no.', porque: 'La elección depende de si hay enfermedad estructural [1].' },
      { titulo: 'Revisa el caso de Graciela', accion: 'Confirmas que tiene corazón sano y controles con electrocardiograma.', porque: 'La propafenona se usa en ese grupo de personas [1].' },
      { titulo: 'Revisa el caso de Ofelina', accion: 'Le explicas que esa tableta puede empeorar su corazón y causarle otra arritmia.', porque: 'Los medicamentos de la clase Ic se evitan en la falla cardíaca [1].' },
      { titulo: 'Busca qué se usa en ella', accion: 'Le cuentas que hay opciones, como la amiodarona, y que las decide su cardiólogo.', porque: 'La amiodarona es de las pocas que se pueden usar con el corazón débil [1].' },
      { titulo: 'Cierra con una regla', accion: 'Les dices a las dos que un antiarrítmico no se presta.', porque: 'El riesgo no está en la tableta. Está en a quién le cae.' },
    ],
    conclusion: 'Dos personas, el mismo diagnóstico y dos respuestas opuestas. La pregunta que las separó fue por el corazón, no por la arritmia.',
  },
  practica: {
    titulo: 'Una llamada de urgencias', objetivo: [3, 4],
    enunciado: 'Trabajas en un hospital. Te llaman de urgencias: van a poner adenosina a Fabio, de 49 años, con una taquicardia regular de picos delgados. Está estable. En su lista aparecen teofilina, salbutamol y un inhalador con corticoide. La enfermera pregunta si la dosis cambia.',
    preguntas: ['¿Qué enfermedad sospechas por su lista?', '¿Qué le hace la teofilina a la adenosina?', '¿Qué respondes?'],
    pistas: ['Tres de sus medicamentos son para lo mismo.', 'No la potencia: hace lo contrario.', 'La pregunta de la enfermera es por la dosis, pero hay algo anterior.'],
    solucion: [
      '**Asma o EPOC.** El salbutamol, la teofilina y el corticoide inhalado apuntan a los bronquios.',
      '**Le quita efecto.** La ficha pide evitar la combinación durante el día anterior [4]. Podrían ponerle varias dosis sin resultado.',
      '**El problema no es la dosis.** La adenosina está contraindicada en asma o EPOC con espasmo de los bronquios [4]. Respondes que no se aplique antes de que el médico lo revise. Hay otras opciones, como el verapamilo o el diltiazem, si el corazón bombea bien y no toma algo que lo impida [1].',
    ],
  },
  caso: {
    titulo: 'Se siente mejor y quiere otra caja', objetivo: [2, 4],
    contexto: 'Dagoberto tiene 57 años y toma flecainida hace dos años por una fibrilación auricular. Nunca tuvo problemas. Hace tres semanas le pusieron un stent por un infarto. En el hospital le dieron medicamentos nuevos, y nadie mencionó la flecainida. Se siente muy bien. Viene por la caja del mes.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregarla: la toma hace dos años sin ningún problema.', correcta: false, retro: 'Esos dos años fueron con otro corazón. Desde el infarto, el riesgo cambió.' },
      { texto: 'Decirle que baje a la mitad mientras ve al cardiólogo.', correcta: false, retro: 'Una dosis menor no quita la contraindicación, y ese cambio no se decide en el mostrador.' },
      { texto: 'Pedirle que suspenda la flecainida y espere a su próximo control, en dos meses.', correcta: false, retro: 'Dos meses es mucho tiempo sin un plan para su arritmia. El cardiólogo debe decidir hoy.' },
      { texto: 'No entregarla y llamar hoy al cardiólogo por el infarto reciente.', correcta: true, retro: 'El infarto cambió la respuesta. Se necesita una decisión el mismo día y un reemplazo pensado para ese corazón.' },
    ],
  },
  errores: [
    { error: 'Entregar flecainida sin preguntar por un infarto.', correccion: 'Es la primera pregunta. En esas personas aumentó la mortalidad [2].' },
    { error: 'Tratar el sotalol como cualquier betabloqueador.', correccion: 'También alarga el QT y se elimina por el riñón. No se cambia por otro sin orden.' },
    { error: 'Esperar que la digoxina devuelva el ritmo normal.', correccion: 'Solo hace más lento el paso de la señal, y sobre todo en reposo [1].' },
    { error: 'Pensar que la adenosina sirve para cualquier taquicardia.', correccion: 'Rompe circuitos que pasan por el nodo. No revierte una fibrilación auricular [4].' },
    { error: 'Creer que, si funcionó antes, sigue siendo seguro.', correccion: 'Un infarto o una falla cardíaca nuevos obligan a revisar todo el tratamiento.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué frena la clase III?', respuesta: 'La salida de potasio. La recarga se alarga y se vigila el intervalo QT.' },
    { objetivo: 1, pregunta: '¿A qué clase pertenecen el verapamilo y el diltiazem?', respuesta: 'A la IV. Frenan el calcio y actúan sobre todo en el nodo auriculoventricular.' },
    { objetivo: 2, pregunta: '¿Qué mostró el estudio CAST?', respuesta: 'Más muertes con el antiarrítmico que con placebo después de un infarto: 63 contra 26.' },
    { objetivo: 3, pregunta: '¿Cuánto dura el efecto de la adenosina?', respuesta: 'Entre diez y treinta segundos. Por eso se aplica rápido y con monitor.' },
    { objetivo: 3, pregunta: '¿Cuándo se queda corta la digoxina?', respuesta: 'Con el ejercicio, la fiebre o el estrés, cuando manda la adrenalina.' },
    { objetivo: 4, pregunta: '¿Cuál es la primera pregunta ante un antiarrítmico?', respuesta: 'Si ha tenido un infarto, falla cardíaca u otra enfermedad del corazón.' },
  ],
  resumen: [
    'La clase dice qué puerta se frena. **El corazón de la persona decide si se puede usar.**',
    '**Flecainida y propafenona:** útiles con corazón sano, peligrosas después de un infarto o con falla cardíaca.',
    '**Betabloqueadores, verapamilo y diltiazem** bajan la frecuencia. No ordenan la aurícula.',
    '**Adenosina:** segundos, en la vena y con monitor. No en asma ni en EPOC con espasmo.',
    '**Digoxina:** ayuda en reposo, se queda corta con el esfuerzo y depende del riñón.',
  ],
  referencias: [
    { cita: 'Merino JL, Tamargo J, Blomström-Lundqvist C, Boriani G, Crijns HJGM, Dobrev D, et al. Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the European Heart Rhythm Association of the European Society of Cardiology. Europace. 2025;27(8):euaf076.', url: 'https://doi.org/10.1093/europace/euaf076' },
    { cita: 'Echt DS, Liebson PR, Mitchell LB, Peters RW, Obias-Manno D, Barker AH, et al. Mortality and morbidity in patients receiving encainide, flecainide, or placebo. The Cardiac Arrhythmia Suppression Trial. N Engl J Med. 1991;324(12):781-8.', url: 'https://pubmed.ncbi.nlm.nih.gov/1900101/' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Flecainida Normon 100 mg comprimidos EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/79329/FT_79329.html', url: 'https://cima.aemps.es/cima/dochtml/ft/79329/FT_79329.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Adenosina Hikma 6 mg/2 ml solución inyectable EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/86371/FT_86371.html', url: 'https://cima.aemps.es/cima/dochtml/ft/86371/FT_86371.html' },
  ],
  keywords: ['clasificación de Vaughan Williams', 'antiarrítmicos', 'flecainida después de infarto', 'estudio CAST', 'adenosina', 'digoxina en fibrilación auricular', 'sotalol', 'verapamilo'],
};
