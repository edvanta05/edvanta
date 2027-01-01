/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Textos en PubMed Central: Nicolas 2026 (revisión histórica del paracetamol: mecanismo
 * central en red, AM404, hepatotoxicidad como causa principal de fallo hepático agudo y
 * eficacia menor de la asumida en dolor musculoesquelético crónico; de ahí la imagen de
 * portada) y Khalil 2024 (revisión de AINE y selectividad COX, con la figura de los sitios
 * activos). Fichas técnicas en CIMA: Ibuprofeno Cinfa 600 mg (4.4: dosis eficaz más baja el
 * menor tiempo posible, enmascaramiento de infecciones, mayor riesgo en edad avanzada, alcohol)
 * y Paracetamol Cinfa 1 g (4.4: no más de 2 g al día en alcoholismo crónico, cautela en
 * hepatopatía).
 *
 * NO se abrieron: guías de dolor musculoesquelético. La clase no da pautas de dosificación.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'AINE y paracetamol en el manejo del dolor: visión desde el SNC',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Cerramos la parte farmacológica de la unidad con los dos analgésicos que más se venden y menos se explican. Vas a ver por qué el paracetamol es un medicamento del sistema nervioso central, por qué los antiinflamatorios no son inocuos y qué decir cuando alguien pide «algo para el dolor».' },
  objetivo: 'El objetivo de esta clase es que uses el paracetamol y los antiinflamatorios con criterio y expliques sus riesgos reales.',
  gancho: {
    titulo: 'Lo de siempre, sin receta',
    texto: 'Don Teodoro tiene 72 años, hipertensión y la creatinina un poco alta. Compra ibuprofeno de 600 cada semana para la rodilla, y a veces suma un sobre para la gripa que también lo trae. En otra farmacia le dijeron que era seguro «porque no es un opioide». Su esposa, en cambio, toma paracetamol a diario para el dolor de espalda y se toma dos tragos cada noche. Los dos creen que están tomando lo suave. Esta clase es sobre eso.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/mecanismo-del-paracetamol-evolucion.webp', ancho: 1400, alto: 681,
      alt: 'Dos paneles comparados: a la izquierda una figura humana con un esquema de inflamación y la hipótesis antigua; a la derecha un cerebro con cinco mecanismos numerados.',
      pie: 'Cómo cambió la explicación del paracetamol, en inglés. A la izquierda, la hipótesis antigua: frenar prostaglandinas, con una supuesta COX-3 que no se confirmó en humanos. A la derecha, el modelo actual: el hígado lo transforma en AM404 y ese producto actúa en varias vías del cerebro y la médula. Abajo a la derecha resume sus efectos: analgesia, antipirético y casi nada de antiinflamatorio.',
      credito: { fuente: 'Nicolas J, Leoni MLG, Van Tran Y, et al. Curr Pain Headache Rep. 2026;30(1):123, figura 2', url: 'https://doi.org/10.1007/s11916-026-01553-w', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/diferencias-entre-cox-1-y-cox-2.webp', ancho: 775, alto: 407,
      alt: 'Dos dibujos de un bolsillo enzimático: en el primero entra una molécula pequeña; en el segundo hay un hueco lateral adicional señalado.',
      pie: 'Por qué un antiinflamatorio puede ser selectivo, en inglés. A la izquierda, el sitio donde se acopla un antiinflamatorio clásico. A la derecha, el bolsillo lateral que solo tiene la COX-2 y que aprovechan medicamentos como el celecoxib. Esa diferencia de forma es toda la base de la selectividad.',
      credito: { fuente: 'Khalil NA, Ahmed EM, Tharwat T, et al. RSC Adv. 2024;14(42):30647–61, figura 5', url: 'https://doi.org/10.1039/d4ra04686b', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué el paracetamol baja la fiebre y el dolor pero casi no desinflama?', respuesta: 'Porque su acción es sobre todo central, no en el tejido inflamado.' },
    { pregunta: 'Si un antiinflamatorio se vende sin fórmula, ¿es seguro usarlo a diario?', respuesta: 'No. Su propia ficha pide la dosis eficaz más baja durante el menor tiempo posible.' },
  ],
  objetivos: [
    'Explicar por qué el paracetamol se considera un analgésico de acción central.',
    'Describir el riesgo hepático del paracetamol y sus situaciones críticas.',
    'Relacionar la inhibición de COX con los efectos adversos de los antiinflamatorios.',
    'Orientar el uso de ambos en personas mayores y con enfermedad renal o cardiovascular.',
  ],
  conceptos: [
    { icono: 'Brain', termino: 'Acción central', definicion: 'El paracetamol actúa sobre todo en el cerebro y la médula, no en el tejido inflamado [1].' },
    { icono: 'FlaskConical', termino: 'AM404', definicion: 'Producto que el cuerpo forma a partir del paracetamol y que explica buena parte de su efecto [1].' },
    { icono: 'Shield', termino: 'COX-1', definicion: 'Enzima presente de forma constante; protege la mucosa del estómago y sostiene el flujo renal [2].' },
    { icono: 'Flame', termino: 'COX-2', definicion: 'Enzima que aumenta en la inflamación; su bloqueo da el efecto antiinflamatorio [2].' },
  ],
  mapa: {
    centro: 'Analgésicos sin opioides',
    ramas: [
      { titulo: 'Paracetamol', icono: 'Brain', nodos: ['Acción central', 'Antipirético', 'Riesgo hepático', 'Poco antiinflamatorio'] },
      { titulo: 'Antiinflamatorios', icono: 'Flame', nodos: ['Bloquean COX', 'Antiinflamatorios de verdad', 'Riesgo digestivo', 'Riesgo renal y cardiovascular'] },
      { titulo: 'Quién está en riesgo', icono: 'UserCheck', nodos: ['Adulto mayor', 'Enfermedad renal', 'Consumo de alcohol', 'Enfermedad cardiovascular'] },
      { titulo: 'Qué explicar', icono: 'MessageSquare', nodos: ['Cuánto y por cuánto tiempo', 'Qué no combinar', 'Cuándo consultar'] },
    ],
  },
  secciones: [
    {
      titulo: 'El paracetamol es un medicamento del cerebro',
      parrafos: [
        'Empecemos por el medicamento más vendido del mundo y, probablemente, el peor entendido.',
        'Durante años se enseñó que el paracetamol frenaba prostaglandinas como un antiinflamatorio débil, y se llegó a proponer una enzima llamada COX-3 como su diana.',
        'Esa hipótesis **no se confirmó en humanos**, y hoy se entiende que actúa a través de una red de mecanismos centrales más que de una sola diana molecular [1].',
        'La imagen que abre la clase lo resume. El hígado transforma el paracetamol en un producto llamado **AM404**. Ese producto actúa en el cerebro y en la médula. Modula el sistema endocannabinoide, refuerza las vías que frenan el dolor y reduce la sensibilización central [1].',
        'De ahí sale la consecuencia práctica más útil: el paracetamol **alivia el dolor y baja la fiebre, pero casi no desinflama** [1]. En un esguince con inflamación franca, no hace el mismo trabajo que un antiinflamatorio.',
        'Y hay un dato que incomoda: la propia revisión señala que su eficacia en dolor musculoesquelético crónico resultó bastante menor de lo que se asumía durante décadas [1].',
        'Conviene decirlo sin exagerar. El paracetamol sigue siendo útil para dolor leve a moderado y para la fiebre. Lo que cambió es la expectativa: no es el analgésico universal que la costumbre supuso.',
        'Eso no lo convierte en un mal medicamento. Lo convierte en uno con un lugar más estrecho del que la costumbre le dio.',
      ],
    },
    {
      titulo: 'El hígado, el límite que casi nadie respeta',
      parrafos: [
        'El paracetamol tiene fama de inofensivo, y esa fama es el problema.',
        'La revisión es tajante: la toxicidad hepática por paracetamol se ha convertido en una **causa principal de fallo hepático agudo** en el mundo [1].',
        'La ficha española añade las situaciones concretas que importan en el mostrador. En quien consume habitualmente alcohol, definido como tres o más bebidas al día, el paracetamol **puede provocar daño hepático** [3].',
        'Y es explícita en el límite: en alcoholismo crónico **no se debe administrar más de 2 gramos al día**, repartidos en varias tomas [3].',
        'También pide evaluar el beneficio y el riesgo en enfermedad hepática o renal grave. Allí el uso ocasional es aceptable; el prolongado a dosis altas, no [3].',
        'Hay dos trampas más. Una es la suma invisible: muchos antigripales y combinaciones para el dolor llevan paracetamol sin decirlo en el nombre. La otra es el ayuno prolongado o la desnutrición, que reducen las defensas del hígado frente a este medicamento.',
        'Ahí está la esposa de don Teodoro: paracetamol diario más alcohol diario es justo la combinación que la ficha señala. No hace falta una sobredosis para hacer daño.',
      ],
    },
    {
      titulo: 'Los antiinflamatorios y sus dos enzimas',
      parrafos: [
        'Los antiinflamatorios actúan bloqueando la enzima **ciclooxigenasa**, que existe en dos formas con funciones distintas [2].',
        'La **COX-1** está presente de forma constante y hace trabajos de mantenimiento: protege la mucosa gástrica y ayuda a sostener el flujo de sangre del riñón. La **COX-2** aumenta donde hay inflamación [2].',
        'Bloquear la COX-2 da el efecto que buscamos. Bloquear la COX-1 produce buena parte del daño: úlcera, sangrado digestivo, deterioro de la función renal [2].',
        'De ahí nacieron los **selectivos**, como el celecoxib. Aprovechan un bolsillo lateral que solo tiene la COX-2, como muestra la segunda imagen [2]. Son más benignos para el estómago. Pero esa misma revisión recuerda que su riesgo cardiovascular no puede ignorarse [2].',
        'Vale la pena recordar que los antiinflamatorios no son todos iguales entre sí. Varían en potencia, en duración y en cuánto afectan cada enzima. Esa diferencia explica por qué uno sienta peor al estómago que otro en la misma persona.',
        'La ficha del ibuprofeno traduce todo esto en una frase que debería estar en cada entrega: las reacciones adversas se minimizan usando la **dosis eficaz más baja durante el menor tiempo posible** [4].',
        'Conviene recordar que el daño digestivo no siempre avisa. Puede haber una úlcera sin dolor previo, y la primera señal ser un sangrado. Por eso el aviso al entregar vale más que esperar a que la persona se queje.',
        'Esa ficha añade dos avisos que se olvidan. Que el ibuprofeno puede **enmascarar los síntomas de una infección** y retrasar su tratamiento [4]. Y que las personas mayores sufren una mayor incidencia de reacciones adversas [4].',
      ],
    },
    {
      titulo: 'Quién no debería tomarlos a la ligera',
      parrafos: [
        'Volvamos a don Teodoro, que reúne casi todo lo que preocupa.',
        'La **edad**, porque las personas mayores tienen más reacciones adversas con antiinflamatorios [4].',
        'El **riñón**, porque al bloquear la COX se reduce una señal que ayuda a mantener el flujo renal, y eso importa cuando la función ya está comprometida [2].',
        'El **estómago**, porque el uso sostenido es el que crea la úlcera, no la primera tableta.',
        'La **presión arterial**, porque los antiinflamatorios pueden elevarla y restar efecto a varios tratamientos para la hipertensión.',
        'Y la **suma silenciosa**: el ibuprofeno de la rodilla más el sobre para la gripa. Dos presentaciones distintas, el mismo riesgo acumulado.',
        'Con el alcohol pasa algo parecido: la ficha del ibuprofeno advierte que las reacciones digestivas y del sistema nervioso pueden aumentar cuando se suma alcohol [4].',
        'Falta un grupo: quienes toman anticoagulantes o corticoides. Sumar un antiinflamatorio ahí multiplica el riesgo de sangrado digestivo, y es una combinación que aparece seguido sin que nadie la revise.',
        'La conclusión práctica no es prohibir. Es que **en estas personas la elección y la duración importan tanto como la dosis**.',
      ],
    },
    {
      titulo: 'Qué dices en el mostrador',
      parrafos: [
        'Cinco frases que caben en una entrega y previenen casi todo lo anterior.',
        'Antes de las frases, una idea de fondo. Estos dos grupos se venden sin fórmula y eso crea la impresión de que no tienen riesgo. Tu trabajo no es asustar a nadie, sino devolverle a cada medicamento el tamaño que realmente tiene.',
        '**«¿Qué más está tomando para el dolor o para la gripa?»** Es la pregunta que descubre los antiinflamatorios duplicados.',
        '**«Esto se toma unos días, no todos los días.»** La propia ficha pide la dosis eficaz más baja el menor tiempo posible [4].',
        '**«Si toma trago con frecuencia, hay que ajustar el paracetamol.»** En consumo habitual, el tope de la ficha es más bajo [3].',
        '**«Si tiene problemas del riñón, del corazón o de presión, no es cualquier analgésico.»** Y conviene que lo decida quien conoce su caso.',
        '**«Si está tomando anticoagulantes o corticoides, avíseme antes.»** Es la combinación que más sangrados digestivos produce sin que nadie la revise.',
        '**«Si le da dolor de estómago, heces negras o se hincha, suspenda y consulte.»** Son las señales que convierten un efecto adverso en un diagnóstico a tiempo.',
        'A don Teodoro no le quitas el analgésico en el mostrador. Le explicas que el ibuprofeno semanal y el sobre de la gripa suman. Que con su creatinina ese grupo no es neutro. Y le propones llevar esa información a su control. A su esposa le dices que paracetamol diario con dos tragos cada noche es justo la combinación que advierte la ficha.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Paracetamol y antiinflamatorios',
      alt: 'El paracetamol actúa en el sistema nervioso central y arriesga el hígado; los antiinflamatorios actúan en el tejido y arriesgan estómago y riñón.',
      columnas: ['Aspecto', 'Paracetamol', 'Antiinflamatorios'],
      filas: [
        ['Dónde actúa', 'Sobre todo central, vía AM404 [1]', 'En el tejido, bloqueando COX [2]'],
        ['Desinflama', '**Casi nada** [1]', 'Sí'],
        ['Riesgo principal', '**Hígado** [1,3]', '**Estómago y riñón** [2]'],
        ['Situación crítica', 'Consumo habitual de alcohol [3]', 'Edad avanzada, falla renal, enfermedad cardiovascular [2,4]'],
        ['Regla de uso', 'Respetar el tope diario, sobre todo con alcohol [3]', 'Dosis eficaz más baja, el menor tiempo posible [4]'],
      ],
      fuente: 'revisiones de paracetamol [1] y de AINE [2], y fichas técnicas [3,4].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Paracetamol y alcohol',
      texto: 'Tres o más bebidas al día convierten al paracetamol en un riesgo hepático real. La ficha fija un tope más bajo en alcoholismo crónico: no más de 2 gramos al día. La toxicidad hepática por este medicamento es hoy una causa principal de fallo hepático agudo.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Alguien pide «algo para el dolor»',
      alt: 'Se pregunta qué más toma, se revisan riñón y corazón, y se elige según el tipo de dolor y el tiempo de uso.',
      preguntas: [
        { pregunta: '¿Ya toma otro analgésico o un antigripal?', respuestas: [
          { cuando: 'Sí', hacer: 'Revisar si se duplican antiinflamatorios o paracetamol.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Preguntar por riñón, corazón, presión y alcohol.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene enfermedad renal, cardiovascular o consume alcohol a diario?', respuestas: [
          { cuando: 'Sí', hacer: 'La elección no es neutra: remitir o consultar antes de entregar [2,3].', tono: 'alto' },
          { cuando: 'No', hacer: 'Elegir según el tipo de dolor y limitar la duración [4].', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El dolor lleva más de una semana o vuelve siempre?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir: automedicarse de forma sostenida es el riesgo real.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Explicar señales de alarma y cuándo volver.', tono: 'bien' },
        ] },
      ],
      fuente: 'fichas técnicas del paracetamol [3] y del ibuprofeno [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer toma paracetamol a diario para la espalda y bebe dos o tres tragos cada noche. ¿Qué adviertes?',
      opciones: [
        { texto: 'Nada: el paracetamol no interactúa con el alcohol.', correcta: false, retro: 'La ficha advierte daño hepático con consumo habitual de alcohol [3].' },
        { texto: 'Que esa combinación arriesga el hígado y hay que revisarla.', correcta: true, retro: 'En consumo habitual la ficha fija un tope más bajo y advierte del daño hepático [3].' },
        { texto: 'Que cambie a un antiinflamatorio, que es más seguro.', correcta: false, retro: 'Los antiinflamatorios tienen sus propios riesgos, digestivos y renales [2].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué un antiinflamatorio clásico daña el estómago?',
      opciones: [
        { texto: 'Porque irrita la mucosa solo por contacto directo.', correcta: false, retro: 'El contacto influye, pero el daño principal viene del bloqueo de la COX-1.' },
        { texto: 'Porque bloquea la COX-1, que protege la mucosa.', correcta: true, retro: 'Esa enzima mantiene la protección gástrica y el flujo renal [2].' },
        { texto: 'Porque aumenta la producción de ácido por un efecto central.', correcta: false, retro: 'No es ese su mecanismo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa el antiinflamatorio más vendido', texto: 'Qué vigilar al entregar ibuprofeno y a quién conviene remitir.', boton: 'Consultar la ficha', ruta: '/vademecum/ibuprofeno' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'El antigripal que duplica la dosis',
    enunciado: 'Un hombre con gripa compra un antigripal en sobres y, además, pide acetaminofén de 500 para la fiebre. Dice que el sobre «es solo para los síntomas».',
    pasos: [
      { titulo: 'Lee la composición del sobre', accion: 'Revisas con él qué contiene: casi siempre paracetamol, a veces un antiinflamatorio.', porque: 'La duplicación ocurre porque el nombre comercial no dice el principio activo.' },
      { titulo: 'Suma lo que tomaría al día', accion: 'Cuentan juntos cuántos gramos de paracetamol saldrían entre sobre y tableta.', porque: 'La suma, no cada producto por separado, es lo que acerca al tope diario.' },
      { titulo: 'Pregunta por el alcohol', accion: 'Le preguntas si toma trago con frecuencia.', porque: 'En consumo habitual, la ficha advierte daño hepático y baja el tope [3].' },
      { titulo: 'Deja uno solo', accion: 'Le propones quedarse con un producto y explicas el horario.', porque: 'Dos fuentes del mismo principio activo multiplican el riesgo sin mejorar el alivio.' },
      { titulo: 'Marca cuándo consultar', accion: 'Le dices qué síntomas obligan a consultar y en cuántos días.', porque: 'Un antigripal no trata la causa, y el ibuprofeno puede enmascarar una infección [4].' },
    ],
    conclusion: 'Salió con un producto menos, no con uno más, y con la cuenta clara de cuánto paracetamol está tomando.',
  },
  practica: {
    titulo: 'La rodilla y la creatinina', objetivo: [3, 4],
    enunciado: 'Don Teodoro, de 72 años, con hipertensión y creatinina en el límite alto, lleva meses comprando ibuprofeno de 600 cada semana. Dice que le funciona y que no piensa dejarlo.',
    preguntas: ['¿Qué riesgos tiene?', '¿Qué información le das?', '¿Qué haces con su decisión?'],
    pistas: ['Son tres órganos.', 'La ficha tiene una frase clave.', 'No decides tú su tratamiento.'],
    solucion: [
      '**Digestivo, renal y cardiovascular.** El bloqueo de la COX-1 afecta mucosa y flujo renal [2], y las personas mayores sufren más reacciones adversas [4].',
      '**Que el uso sostenido es el problema**, no una dosis aislada: la ficha pide la dosis eficaz más baja durante el menor tiempo posible [4]. Y que los antigripales pueden sumar otro antiinflamatorio sin que se note.',
      '**Respetas su decisión y la documentas.** Le propones llevar el dato a su control, con la creatinina en la mano, y ofreces alternativas que no decides tú. Dejas claras las señales de alarma digestivas.',
    ],
  },
  caso: {
    titulo: 'Dolor de espalda de seis meses', objetivo: [1, 2],
    contexto: 'Una mujer de 54 años lleva seis meses tomando paracetamol todos los días para un dolor lumbar. Dice que apenas le hace, pero que lo sigue tomando porque «es lo más seguro».',
    pregunta: '¿Qué le planteas?',
    opciones: [
      { texto: 'Que siga igual: es el analgésico más seguro que existe.', correcta: false, retro: 'Su eficacia en dolor musculoesquelético crónico es menor de lo que se asumía [1], y el uso prolongado no es inocuo [3].' },
      { texto: 'Que un dolor de seis meses necesita revaluación, no más analgésico.', correcta: true, retro: 'La baja respuesta sostenida es motivo para replantear el tipo de dolor y el tratamiento [1].' },
      { texto: 'Que duplique la dosis unos días para ver si responde.', correcta: false, retro: 'Subir sin diagnóstico acerca al límite hepático sin resolver el dolor [3].' },
      { texto: 'Que lo cambie por un antiinflamatorio diario.', correcta: false, retro: 'Cambiar un uso crónico por otro traslada el riesgo al estómago y al riñón [2].' },
    ],
  },
  errores: [
    { error: 'Tratar el paracetamol como si fuera inofensivo.', correccion: 'Su toxicidad hepática es hoy una causa principal de fallo hepático agudo [1].' },
    { error: 'Usar paracetamol para desinflamar.', correccion: 'Su acción es central y casi no tiene efecto antiinflamatorio [1].' },
    { error: 'Entregar un antiinflamatorio sin preguntar por riñón, corazón y presión.', correccion: 'El bloqueo de COX afecta flujo renal y riesgo cardiovascular [2].' },
    { error: 'Olvidar que los antigripales traen analgésico.', correccion: 'Es la causa más común de duplicación de dosis.' },
    { error: 'Usar antiinflamatorios a diario por tiempo indefinido.', correccion: 'La ficha pide la dosis eficaz más baja el menor tiempo posible [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Dónde actúa principalmente el paracetamol?', respuesta: 'En el sistema nervioso central, a través de AM404 y varias vías.' },
    { objetivo: 1, pregunta: '¿Qué pasó con la hipótesis de la COX-3?', respuesta: 'No se confirmó en humanos; hoy se habla de una red de mecanismos centrales.' },
    { objetivo: 2, pregunta: '¿Cuál es el tope de paracetamol en alcoholismo crónico?', respuesta: 'No más de 2 gramos al día, repartidos en varias tomas.' },
    { objetivo: 3, pregunta: '¿Qué funciones cumple la COX-1?', respuesta: 'Protege la mucosa gástrica y ayuda a sostener el flujo renal.' },
    { objetivo: 3, pregunta: '¿Qué riesgo conservan los selectivos de COX-2?', respuesta: 'El cardiovascular, aunque sean más benignos para el estómago.' },
    { objetivo: 4, pregunta: '¿Qué dice la ficha del ibuprofeno sobre la duración?', respuesta: 'Dosis eficaz más baja durante el menor tiempo posible.' },
  ],
  resumen: [
    'El paracetamol es un analgésico **central**: alivia y baja la fiebre, pero casi no desinflama [1].',
    'Su riesgo es el **hígado**, y el alcohol habitual lo convierte en un problema real [1,3].',
    'Los antiinflamatorios bloquean **COX-1 y COX-2**: de ahí el daño gástrico y renal [2].',
    'Los **selectivos** cuidan el estómago, pero conservan riesgo cardiovascular [2].',
    'La regla de oro: **dosis eficaz más baja, el menor tiempo posible** [4].',
  ],
  referencias: [
    { cita: 'Nicolas J, Leoni MLG, Van Tran Y, Van Phong P, Farì G, Sarzi Puttini P, et al. Paracetamol: A History of Assumptions, Errors, and Evidence Reversals in Pain Management. Curr Pain Headache Rep. 2026;30(1):123.', url: 'https://doi.org/10.1007/s11916-026-01553-w' },
    { cita: 'Khalil NA, Ahmed EM, Tharwat T, Mahmoud Z. NSAIDs between past and present; a long journey towards an ideal COX-2 inhibitor lead. RSC Adv. 2024;14(42):30647-61.', url: 'https://doi.org/10.1039/d4ra04686b' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Paracetamol Cinfa 1 g comprimidos EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/70310/FT_70310.html', url: 'https://cima.aemps.es/cima/dochtml/ft/70310/FT_70310.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Ibuprofeno Cinfa 600 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/70039/FT_70039.html', url: 'https://cima.aemps.es/cima/dochtml/ft/70039/FT_70039.html' },
  ],
  keywords: ['paracetamol', 'acetaminofén', 'AINE', 'ibuprofeno', 'COX-1 y COX-2', 'toxicidad hepática por paracetamol', 'riesgo renal de los antiinflamatorios', 'automedicación'],
};
