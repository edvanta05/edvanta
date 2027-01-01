/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Texto en PubMed Central: Gooding 2024 (revisión sobre tolerancia, desensibilización y
 * criterios diagnósticos de trastorno por uso de opioides; de ahí las dos imágenes),
 * Sampaio-Cunha 2022 (revisión de alcance sobre hiperalgesia inducida por opioides) y
 * Sulistio 2024 (ensayo piloto aleatorizado de rotación a metadona en dolor óseo maligno
 * refractario: 20 participantes a metadona y 18 a otro opioide, 17 de ellos hidromorfona).
 * Ficha técnica en CIMA: Sevredol 10 mg (morfina), que incluye hiperalgesia y alodinia.
 *
 * NO se abrieron: tablas de dosis equianalgésicas. La clase no da cifras de conversión.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Tolerancia, dependencia, hiperalgesia y rotación de opioides',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta clase ordena cuatro palabras que se usan como sinónimos y no lo son: tolerancia, dependencia, adicción e hiperalgesia. Confundirlas tiene consecuencias: hay personas con dolor a las que se trata como adictas, y personas con un problema de consumo a las que se sigue subiendo la dosis.' },
  objetivo: 'El objetivo de esta clase es que distingas tolerancia, dependencia, adicción e hiperalgesia, y expliques para qué sirve rotar un opioide.',
  gancho: {
    titulo: 'Entre más morfina, más dolor',
    texto: 'Doña Amparo tiene 66 años y un cáncer con metástasis en la columna. Hace dos meses su dolor estaba controlado. Desde entonces le han subido la morfina tres veces, y en cada ajuste mejora unos días y luego empeora. Ahora dice algo raro: que le duele en sitios donde antes no le dolía, y que le molesta hasta que la toquen. El equipo discute si está desarrollando tolerancia o si el cáncer avanzó. Hay una tercera posibilidad que casi nadie plantea, y es que el dolor venga en parte del propio medicamento.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/tolerancia-a-opioides-esquema.webp', ancho: 1400, alto: 793,
      alt: 'Serie de círculos con un receptor en la membrana y esferas amarillas dentro, en cuatro columnas que van del estado basal al uso crónico y la retirada.',
      pie: 'Dos caminos hacia la tolerancia, en inglés. En las primeras columnas, el receptor se desensibiliza y se internaliza tras activarse. En la tercera, con medicamento crónico, la célula se reajusta por dentro. En la última, al retirar el fármaco, esa célula reajustada queda desequilibrada: eso es la dependencia física.',
      credito: { fuente: 'Gooding SW, Whistler JL. Annu Rev Physiol. Author manuscript; Available in PMC 2024 Apr 3., figura 5', url: 'https://doi.org/10.1146/annurev-physiol-042022-015914', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/criterios-de-trastorno-por-uso-de-opioides.webp', ancho: 1400, alto: 731,
      alt: 'Tabla de once criterios diagnósticos numerados, con filas coloreadas en azul, beige y rosado según el tipo de criterio.',
      pie: 'Los once criterios del manual diagnóstico para el trastorno por uso de opioides, en inglés. Los colores separan lo fisiológico, en azul, de lo psicológico, en beige, y lo social, en rosado. Fíjate en que tolerancia y retirada son solo dos de once: por sí solas no definen una adicción.',
      credito: { fuente: 'Gooding SW, Whistler JL. Annu Rev Physiol. Author manuscript; Available in PMC 2024 Apr 3., figura 4', url: 'https://doi.org/10.1146/annurev-physiol-042022-015914', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si alguien necesita más dosis con el tiempo, ¿es adicto?', respuesta: 'No. Necesitar más dosis es tolerancia, y es un fenómeno fisiológico distinto de la adicción.' },
    { pregunta: '¿Puede un analgésico aumentar el dolor?', respuesta: 'Sí. Se llama hiperalgesia inducida por opioides y hoy se reconoce como un efecto paradójico real.' },
  ],
  objetivos: [
    'Definir tolerancia y explicar cómo se produce.',
    'Separar dependencia física de adicción.',
    'Reconocer la hiperalgesia inducida por opioides.',
    'Explicar para qué sirve rotar un opioide y qué cuidados exige.',
  ],
  conceptos: [
    { icono: 'TrendingDown', termino: 'Tolerancia', definicion: 'Con el tiempo hace falta más dosis para el mismo efecto, por cambios en el receptor y en la célula [1].' },
    { icono: 'Link', termino: 'Dependencia física', definicion: 'El cuerpo se adaptó: al suspender aparecen síntomas de retirada. No es adicción [1].' },
    { icono: 'AlertTriangle', termino: 'Adicción', definicion: 'Patrón de consumo con pérdida de control y daño, definido por once criterios, no por la dosis [1].' },
    { icono: 'Flame', termino: 'Hiperalgesia por opioides', definicion: 'El opioide aumenta la sensibilidad al dolor en vez de reducirla [2].' },
    { icono: 'Repeat', termino: 'Rotación', definicion: 'Cambiar un opioide por otro buscando mejor analgesia o menos efectos adversos [3].' },
  ],
  mapa: {
    centro: 'Cuando el opioide deja de funcionar',
    ramas: [
      { titulo: 'Qué puede estar pasando', icono: 'HelpCircle', nodos: ['Avanzó la enfermedad', 'Tolerancia', 'Hiperalgesia', 'Componente neuropático'] },
      { titulo: 'Qué no es', icono: 'XCircle', nodos: ['Tolerancia no es adicción', 'Dependencia no es adicción', 'Pedir más no es sinónimo de abuso'] },
      { titulo: 'Qué se puede hacer', icono: 'Wrench', nodos: ['Revisar el tipo de dolor', 'Rotar el opioide', 'Sumar adyuvantes', 'Bajar la dosis con plan'] },
      { titulo: 'Qué vigilar', icono: 'Eye', nodos: ['Dolor difuso y nuevo', 'Alodinia', 'Escalada sin respuesta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tolerancia: la célula se reajusta',
      parrafos: [
        'La tolerancia es que, con el uso repetido, hace falta más dosis para lograr el mismo efecto. No es un fallo del medicamento ni una debilidad de la persona.',
        'La imagen que abre la clase resume dos mecanismos que se proponen para explicarla. Por un lado, el receptor se **desensibiliza** tras activarse: se fosforila, se internaliza y vuelve a la membrana [1].',
        'Por otro, con el uso crónico la propia célula **se reajusta por dentro**, y ese reajuste es el que explica lo que ocurre al retirar el medicamento [1].',
        'Hay un matiz que sirve en la práctica. Si la tolerancia fuera solo del receptor, bastaría con descansar unos días para recuperarla. No funciona así, y eso apunta a cambios más profundos en la célula.',
        'Esa revisión propone un modelo que intenta reconciliar resultados que parecían contradictorios, y es honesta al señalar que la discusión sigue abierta [1]. No hay aquí una verdad cerrada.',
        'Lo clínicamente útil son dos hechos. Primero: **no toda tolerancia es igual**. Se desarrolla rápido para la sedación y la náusea, más despacio para la analgesia y casi nada para el estreñimiento.',
        'Conviene recordar también que la tolerancia no es solo del cerebro. Parte ocurre en la médula espinal y parte en la propia conducta de la persona, que aprende a convivir con el efecto.',
        'Segundo: que alguien necesite más dosis con el tiempo es esperable y no dice, por sí solo, nada sobre adicción.',
      ],
    },
    {
      titulo: 'Dependencia no es adicción',
      parrafos: [
        'Aquí se juega buena parte del trato que reciben las personas con dolor.',
        'La **dependencia física** es que el cuerpo se adaptó. Si el medicamento se suspende de golpe, aparece un síndrome de retirada: ansiedad, sudoración, dolor, diarrea, malestar general. Le ocurre a cualquiera que lleve semanas con un opioide, aunque la indicación sea correcta.',
        'La **adicción**, o trastorno por uso de opioides, es otra cosa: un patrón de consumo con pérdida de control, deseo intenso, abandono de actividades y consumo pese al daño.',
        'La tabla de la segunda imagen lo deja claro. Son once criterios, y la tolerancia y la retirada son **solo dos** de ellos: los dos puramente fisiológicos [1].',
        'Dicho de otra forma: alguien con cáncer que necesita dosis crecientes y tendría síntomas si suspendiera cumple dos criterios por pura farmacología, sin ningún problema de consumo.',
        'Confundirlo tiene un costo real. Se niegan analgésicos a quien los necesita, por miedo a crear adictos. Y mientras tanto se pasan por alto las señales que sí importan: pérdida de control, consumo para calmar la angustia, varias fuentes de fórmula.',
      ],
    },
    {
      titulo: 'Cuando el opioide produce el dolor',
      parrafos: [
        'Vamos al caso del comienzo. La **hiperalgesia inducida por opioides** es un efecto paradójico: el medicamento aumenta la sensibilidad al dolor en lugar de reducirla [2].',
        'La revisión del tema la describe como un fenómeno real, en el que la misma señalización del receptor mu puede volverse pronociceptiva, y reconoce que todavía falta mucho por entender [2].',
        'No es una rareza de laboratorio: la propia ficha de la morfina incluye la hiperalgesia y la alodinia entre sus reacciones adversas [4].',
        'Distinguirla de la tolerancia es difícil, porque en ambas el dolor empeora pese a la dosis. Hay pistas. En la tolerancia, el dolor suele ser el mismo y cede algo al aumentar. En la hiperalgesia **cambia de carácter**: se vuelve difuso, aparece en zonas nuevas, duele el roce.',
        'Y la prueba más incómoda es la conducta: si al subir la dosis el dolor empeora, conviene pensar en hiperalgesia.',
        'Hay un grupo donde esto se ve seguido: personas que llevan años con dosis altas por un dolor crónico no oncológico. A menudo tienen más dolor y peor función que al empezar. No siempre es hiperalgesia, pero vale la pena pensarlo.',
        'El manejo no es de mostrador, pero sí lo es la sospecha. Suele implicar bajar la dosis, rotar a otro opioide o sumar medicamentos que actúan por otra vía.',
      ],
    },
    {
      titulo: 'Rotar: cambiar de opioide con cálculo',
      parrafos: [
        'Rotar es cambiar un opioide por otro buscando mejor analgesia, menos efectos adversos o ambas cosas.',
        'Se rota por tres motivos. Porque el dolor no cede pese a dosis altas. Porque los efectos adversos son intolerables. O porque la vía de administración ya no sirve, por ejemplo cuando la persona deja de tragar.',
        'Tiene una base farmacológica que ya viste: cada molécula se acomoda distinto en el receptor, y la tolerancia desarrollada a uno **no se traslada por completo** al siguiente.',
        'En dolor óseo por cáncer refractario se hizo un ensayo piloto que ilustra bien el terreno: 38 personas fueron asignadas al azar a rotar a metadona o a otro opioide, casi siempre hidromorfona [3].',
        'Los propios autores subrayan que el estudio **no tenía potencia suficiente** para demostrar superioridad, y que hacen falta ensayos multicéntricos [3]. Lo que sí mostró es que la rotación fue factible y que los participantes la toleraron.',
        'La hidromorfona apareció allí por preferencia de los clínicos, no por azar: en la práctica, la elección del opioide de destino depende tanto de la experiencia del equipo como de la farmacología.',
        'Eso es lo que hay que saber en la farmacia: la rotación es una herramienta razonable, no una solución garantizada, y la evidencia que la sostiene es más débil de lo que su uso cotidiano sugiere.',
        'Y un cuidado grande: rotar **no es una regla de tres**. Las tablas de equivalencia son orientativas. La tolerancia cruzada es incompleta, así que se suele empezar por debajo de lo calculado, con rescates y seguimiento cercano. La metadona merece mención aparte, por su vida media larga y variable.',
      ],
    },
    {
      titulo: 'Lo que puedes aportar',
      parrafos: [
        'Cuatro aportes concretos, todos de conversación y registro.',
        'Y una advertencia sobre las palabras. Escribir «paciente demandante» o «busca opioides» en una historia tiene consecuencias duraderas. Esas frases viajan de un servicio a otro y predisponen a quien atiende después. Describe conductas, no etiquetas.',
        '**Describir el dolor, no solo medirlo.** Si cambió de carácter, se volvió difuso o apareció alodinia, ese dato orienta hacia hiperalgesia y hay que escribirlo [2].',
        '**Nombrar bien lo que ves.** Tolerancia y dependencia no son adicción, y decirlo evita que se niegue tratamiento a quien lo necesita [1].',
        '**Señalar la escalada sin respuesta.** Tres aumentos sin mejoría sostenida son motivo para replantear, no para un cuarto aumento.',
        '**Explicar qué es la retirada.** Mucha gente deja el opioide por su cuenta, se siente fatal y cree que estaba enganchada. Saber qué esperar cambia esa lectura.',
        '**Acompañar la rotación.** Cuando se cambia de opioide, la persona necesita entender el nuevo horario, los rescates y qué vigilar los primeros días.',
        'Con doña Amparo tu aporte no es proponer una dosis. Es poner por escrito tres hechos. Que el dolor cambió de carácter. Que apareció molestia al roce. Y que cada aumento la mejoró solo unos días. Con eso sobre la mesa, el equipo puede plantear una rotación o un descenso, en vez de repetir el ajuste que ya falló tres veces.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cuatro palabras que no son sinónimos',
      alt: 'La tolerancia necesita más dosis, la dependencia da retirada al suspender, la adicción implica pérdida de control y la hiperalgesia aumenta el dolor.',
      columnas: ['Término', 'Qué significa', 'Qué NO significa'],
      filas: [
        ['**Tolerancia**', 'Hace falta más dosis para el mismo efecto [1]', 'No significa adicción'],
        ['**Dependencia física**', 'Al suspender aparecen síntomas de retirada [1]', 'No significa adicción'],
        ['**Adicción**', 'Pérdida de control y daño; once criterios [1]', 'No se define por la dosis ni por el tiempo'],
        ['**Hiperalgesia**', 'El opioide aumenta la sensibilidad al dolor [2]', 'No es que el paciente exagere'],
      ],
      fuente: 'revisión sobre tolerancia y dependencia [1] y revisión de hiperalgesia [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Si al subir la dosis el dolor empeora',
      texto: 'Piensa en hiperalgesia inducida por opioides, sobre todo si el dolor se volvió difuso, apareció en zonas nuevas o molesta el roce. La ficha de la morfina recoge hiperalgesia y alodinia entre sus reacciones adversas.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Un opioide que dejó de funcionar',
      alt: 'Se revisa si el dolor cambió de carácter, si hubo escalada sin respuesta y qué información llevar a la consulta.',
      preguntas: [
        { pregunta: '¿El dolor cambió de carácter o apareció molestia al roce?', respuestas: [
          { cuando: 'Sí', hacer: 'Registrarlo: puede ser hiperalgesia, y subir la dosis empeoraría [2].', tono: 'alerta' },
          { cuando: 'No', hacer: 'Revisar si la enfermedad avanzó o hay componente neuropático.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Ha habido varios aumentos sin mejoría sostenida?', respuestas: [
          { cuando: 'Sí', hacer: 'Plantear replanteo o rotación, no otro aumento [3].', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Verificar cómo lo toma y si usa los rescates.', tono: 'bien', sigue: true },
        ] },
        { pregunta: 'Si se decide rotar, ¿la persona entendió el cambio?', respuestas: [
          { cuando: 'No', hacer: 'Explicar horario, rescates y señales de alarma de los primeros días.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Acordar cuándo se revisa el resultado.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la revisión de hiperalgesia [2] y el ensayo de rotación [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con cáncer necesita más morfina que hace tres meses y tendría síntomas si la suspendiera. ¿Qué describe eso?',
      opciones: [
        { texto: 'Una adicción en desarrollo, por la escalada de dosis.', correcta: false, retro: 'Tolerancia y retirada son solo dos de los once criterios; no bastan para hablar de adicción [1].' },
        { texto: 'Tolerancia y dependencia física, sin adicción.', correcta: true, retro: 'Son fenómenos fisiológicos esperables con el uso prolongado [1].' },
        { texto: 'Un uso incorrecto del medicamento.', correcta: false, retro: 'Nada en el caso indica mal uso: es la farmacología del tratamiento prolongado.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'A un paciente le subieron el opioide y el dolor se volvió más extenso, con molestia al roce. ¿Qué sospechas?',
      opciones: [
        { texto: 'Que la dosis sigue siendo insuficiente.', correcta: false, retro: 'Si el aumento empeoró el cuadro, insistir suele agravarlo.' },
        { texto: 'Hiperalgesia inducida por opioides.', correcta: true, retro: 'El cambio de carácter del dolor y la alodinia son pistas típicas [2].' },
        { texto: 'Que está exagerando los síntomas.', correcta: false, retro: 'Es un fenómeno farmacológico descrito, no una exageración [2].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa un opioide del día a día', texto: 'Qué vigilar al entregar tramadol y qué explicar a la familia.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'La palabra que cambia el trato',
    enunciado: 'En una junta, alguien dice que un paciente con dolor crónico «ya está enganchado» porque pide la fórmula puntualmente y se angustia si se retrasa. Te piden opinión.',
    pasos: [
      { titulo: 'Separa los hechos de la etiqueta', accion: 'Preguntas qué conductas se han observado, más allá de pedir la fórmula a tiempo.', porque: 'La adicción se define por un patrón de conductas, no por la puntualidad [1].' },
      { titulo: 'Nombra lo fisiológico', accion: 'Explicas que la angustia ante un retraso puede ser miedo a la retirada y al dolor.', porque: 'La dependencia física aparece con el uso prolongado correcto [1].' },
      { titulo: 'Busca las señales que sí importan', accion: 'Preguntas por pérdida de control, varias fuentes de fórmula o consumo para calmar la angustia.', porque: 'Esos son los criterios que distinguen un trastorno por uso [1].' },
      { titulo: 'Propón revisar el control del dolor', accion: 'Señalas que un dolor mal controlado explica muchas de esas conductas.', porque: 'Pedir más analgesia por dolor no tratado no es adicción.' },
      { titulo: 'Deja constancia', accion: 'Escribes en la historia qué se observó y qué no, con palabras precisas.', porque: 'Una etiqueta mal puesta sigue al paciente por años.' },
    ],
    conclusion: 'No se cambió ningún medicamento. Se cambió el marco con el que el equipo va a tomar la próxima decisión.',
  },
  practica: {
    titulo: 'Tres aumentos y ninguna mejoría', objetivo: [3, 4],
    enunciado: 'Un hombre de 61 años con dolor oncológico lleva tres aumentos de oxicodona en seis semanas. Cada vez mejora unos días y después vuelve el dolor, ahora más extenso. No tolera que le ajusten la ropa sobre el abdomen.',
    preguntas: ['¿Qué posibilidades hay?', '¿Qué dato apunta a una de ellas?', '¿Qué propones?'],
    pistas: ['No es una sola opción.', 'Fíjate en cómo cambió el dolor.', 'No propones dosis.'],
    solucion: [
      '**Tres: que la enfermedad avanzó, que hay tolerancia o que hay hiperalgesia inducida por opioides.** También puede haber un componente neuropático sin tratar.',
      '**Que el dolor cambió de carácter y hay molestia al roce.** La alodinia y la extensión a zonas nuevas apuntan a hiperalgesia [2], que además figura entre las reacciones adversas de los opioides [4].',
      '**Propones replantear, no aumentar.** Registras el cambio de carácter del dolor y la respuesta corta a cada ajuste, y planteas al equipo la posibilidad de rotar o reducir, con seguimiento cercano [3].',
    ],
  },
  caso: {
    titulo: 'Rotar a metadona', objetivo: [4],
    contexto: 'En una junta se propone rotar a metadona a una paciente con dolor óseo refractario. Un residente afirma que «está demostrado que la metadona es mejor en este caso».',
    pregunta: '¿Qué matizas?',
    opciones: [
      { texto: 'Que es cierto: los estudios muestran superioridad clara.', correcta: false, retro: 'El ensayo disponible es piloto y sus autores dicen que no tenía potencia para demostrarlo [3].' },
      { texto: 'Que la evidencia es preliminar y la rotación exige seguimiento cercano.', correcta: true, retro: 'El estudio mostró que fue factible y tolerada, pero pide ensayos multicéntricos [3].' },
      { texto: 'Que la metadona nunca debe usarse en dolor oncológico.', correcta: false, retro: 'Sí se usa; lo que exige es experiencia por su vida media larga y variable.' },
      { texto: 'Que basta convertir la dosis con una tabla y cambiar el medicamento.', correcta: false, retro: 'La tolerancia cruzada es incompleta: convertir sin ajustar es peligroso.' },
    ],
  },
  errores: [
    { error: 'Llamar adicto a quien desarrolla tolerancia.', correccion: 'Tolerancia y retirada son dos de once criterios, y los únicos fisiológicos [1].' },
    { error: 'Suspender un opioide de golpe tras semanas de uso.', correccion: 'Aparece síndrome de retirada: el descenso se planea.' },
    { error: 'Subir la dosis cuando el dolor empeoró tras el último aumento.', correccion: 'Puede ser hiperalgesia, y subir la agrava [2].' },
    { error: 'Convertir entre opioides con una tabla y sin ajuste.', correccion: 'La tolerancia cruzada es incompleta; se empieza por debajo y se vigila.' },
    { error: 'Presentar la rotación como una solución probada.', correccion: 'La evidencia disponible es preliminar [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es la tolerancia?', respuesta: 'Que con el uso repetido hace falta más dosis para el mismo efecto.' },
    { objetivo: 1, pregunta: '¿A qué efecto casi no se desarrolla tolerancia?', respuesta: 'Al estreñimiento.' },
    { objetivo: 2, pregunta: '¿Cuántos criterios definen el trastorno por uso de opioides?', respuesta: 'Once; la tolerancia y la retirada son solo dos de ellos.' },
    { objetivo: 3, pregunta: '¿Qué pistas sugieren hiperalgesia?', respuesta: 'Dolor más difuso, en zonas nuevas, con molestia al roce, que empeora al subir la dosis.' },
    { objetivo: 4, pregunta: '¿En qué se apoya la rotación?', respuesta: 'En que la tolerancia a un opioide no se traslada por completo a otro.' },
    { objetivo: 4, pregunta: '¿Qué fuerza tiene la evidencia sobre rotación a metadona?', respuesta: 'Preliminar: el ensayo disponible es piloto y sin potencia para demostrar superioridad.' },
  ],
  resumen: [
    'La **tolerancia** viene de cambios en el receptor y en la célula, y no es adicción [1].',
    'La **dependencia física** le ocurre a cualquiera con uso prolongado; tampoco es adicción [1].',
    'La **adicción** se define por once criterios de conducta, no por la dosis [1].',
    'La **hiperalgesia** hace que el opioide aumente el dolor; subir la dosis la agrava [2].',
    'La **rotación** es una herramienta razonable, con evidencia preliminar y cálculo prudente [3].',
  ],
  referencias: [
    { cita: 'Gooding SW, Whistler JL. A Balancing Act: Learning from the Past to Build a Future-Focused Opioid Strategy. Annu Rev Physiol. 2024.', url: 'https://doi.org/10.1146/annurev-physiol-042022-015914' },
    { cita: 'Sampaio-Cunha TJ, Martins I. Knowing the Enemy Is Halfway towards Victory: A Scoping Review on Opioid-Induced Hyperalgesia. J Clin Med. 2022;11(20):6161.', url: 'https://doi.org/10.3390/jcm11206161' },
    { cita: 'Sulistio M, Gorelik A, Tee HJ, Wojnar R, Kissane D, Michael N. Methadone versus other opioids for refractory malignant bone pain: a pilot randomised controlled study. Support Care Cancer. 2024;32(8):495.', url: 'https://doi.org/10.1007/s00520-024-08706-w' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sevredol 10 mg comprimidos recubiertos con película [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html', url: 'https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html' },
  ],
  keywords: ['tolerancia a opioides', 'dependencia física', 'trastorno por uso de opioides', 'hiperalgesia inducida por opioides', 'rotación de opioides', 'metadona', 'alodinia', 'dolor oncológico refractario'],
};
