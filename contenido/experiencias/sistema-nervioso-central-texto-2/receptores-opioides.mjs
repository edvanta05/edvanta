/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Texto en PubMed Central: Sanchez-Reyes 2023 (estructuras del receptor mu con morfina,
 * fentanilo y oliceridina, y señalización por proteína G frente a beta-arrestina) y el caso de
 * Chepyala 2023 para la imagen del estreñimiento por opioides. Fichas técnicas en CIMA:
 * Sevredol 10 mg (morfina) y Tramadol Normon 50 mg.
 *
 * NO se abrieron: textos sobre buprenorfina ni las guías de dolor; el comportamiento de los
 * agonistas parciales se describe de forma cualitativa.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Receptores opioides, agonistas y agonistas parciales',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy entramos en los opioides por la puerta correcta: el receptor. Entender qué receptor activan y con qué fuerza explica casi todo lo que verás después, desde el estreñimiento hasta la depresión respiratoria, y también por qué algunos opioides se comportan de forma rara cuando se combinan.' },
  objetivo: 'El objetivo de esta clase es que expliques qué hacen los receptores opioides y cómo se diferencian agonistas, agonistas parciales y antagonistas.',
  gancho: {
    titulo: 'La morfina que no le hizo nada',
    texto: 'Don Fulgencio tiene 68 años y un cáncer de próstata con metástasis en huesos. Está en tratamiento con buprenorfina en parche desde hace meses. Ayer llegó a urgencias con dolor muy intenso, le pusieron morfina y la respuesta fue menor de la esperada. El residente está desconcertado: «Le puse morfina y casi no le hizo nada». No es un error de dosis ni una morfina de mala calidad. Es el receptor, y hoy vas a entender por qué.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/morfina-y-fentanilo-en-el-receptor-mu.webp', ancho: 765, alto: 761,
      alt: 'Esquemas del receptor mu en lila con cuatro medicamentos distintos acoplados en su bolsillo central, y abajo el receptor completo unido a la proteína G.',
      pie: 'El receptor mu, visto desde dentro. En los paneles de arriba, cuatro medicamentos ocupando el mismo bolsillo: morfina, fentanilo, oliceridina y otro compuesto. Abajo, el receptor completo acoplado a la proteína G, en verde y beige. Fíjate en que cada molécula se acomoda distinto: por eso no todos los opioides se comportan igual.',
      credito: { fuente: 'Sanchez-Reyes OB, Zilberg G, McCorvy JD, et al. J Biol Chem. 2023;299(9):105176, figura 2', url: 'https://doi.org/10.1016/j.jbc.2023.105176', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/heces-retenidas-por-opioides-tomografia.webp', ancho: 435, alto: 268,
      alt: 'Tomografía del abdomen en un corte transversal: una masa grande ocupa el recto, señalada con una estrella.',
      pie: 'Una mujer de 62 años que tomaba oxicodona a diario. La estrella marca las heces acumuladas en el recto. Esto no es un efecto del cerebro: son los receptores opioides del intestino, que frenan el movimiento. Necesitó enema, extracción manual y un laxante.',
      credito: { fuente: 'Chepyala PR, Daniel AR, Gould MB, et al. Cureus. 2023;15(12):e50511, figura 1', url: 'https://doi.org/10.7759/cureus.50511', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Si todos los opioides activan el mismo receptor, ¿por qué no son intercambiables?', respuesta: 'Porque cada molécula se acomoda distinto en el receptor, lo activa con distinta fuerza y pone en marcha señales diferentes.' },
    { pregunta: '¿Por qué el estreñimiento por opioides casi nunca mejora con el tiempo?', respuesta: 'Porque los receptores del intestino no desarrollan tolerancia como los del cerebro. El sueño pasa; el estreñimiento se queda.' },
  ],
  objetivos: [
    'Nombrar los receptores opioides y los efectos que produce cada uno.',
    'Diferenciar agonista, agonista parcial y antagonista.',
    'Explicar por qué un agonista parcial puede restar efecto a uno completo.',
    'Relacionar cada efecto adverso con el receptor que lo produce.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Receptor mu', definicion: 'El principal. De él dependen la analgesia y también la depresión respiratoria, el estreñimiento y la euforia [1].' },
    { icono: 'Gauge', termino: 'Agonista completo', definicion: 'Activa el receptor al máximo que este permite. La morfina es el ejemplo [2].' },
    { icono: 'GitBranch', termino: 'Agonista parcial', definicion: 'Se une con fuerza pero activa menos. Tiene techo, y puede desplazar a un agonista completo.' },
    { icono: 'Ban', termino: 'Antagonista', definicion: 'Se une y no activa nada. Bloquea el receptor y revierte el efecto.' },
    { icono: 'Split', termino: 'Señalización sesgada', definicion: 'Idea de que una misma activación puede favorecer unas señales sobre otras, con efectos distintos [1].' },
  ],
  mapa: {
    centro: 'Receptores opioides',
    ramas: [
      { titulo: 'Los receptores', icono: 'Target', nodos: ['Mu: analgesia y riesgos', 'Kappa: analgesia y disforia', 'Delta: modulación'] },
      { titulo: 'Tipos de medicamento', icono: 'Gauge', nodos: ['Agonista completo', 'Agonista parcial', 'Antagonista', 'Mixto'] },
      { titulo: 'Dónde están', icono: 'MapPin', nodos: ['Cerebro', 'Médula espinal', 'Intestino', 'Nervios periféricos'] },
      { titulo: 'Qué explica', icono: 'Lightbulb', nodos: ['Estreñimiento que no cede', 'Depresión respiratoria', 'Combinaciones que fallan'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres receptores, un protagonista',
      parrafos: [
        'Los opioides actúan sobre receptores que el cuerpo ya tenía, porque fabrica sus propios opioides: endorfinas y compuestos emparentados.',
        'Hay tres principales. El **mu** es el protagonista: de él dependen la analgesia potente y, al mismo tiempo, la depresión respiratoria, el estreñimiento, la euforia y la dependencia [1]. Casi todo lo que verás en esta unidad pasa por ahí.',
        'El **kappa** produce analgesia, pero con un perfil distinto: en vez de euforia tiende a dar disforia, esa sensación de malestar y extrañeza. El **delta** participa sobre todo modulando, y tiene menos uso clínico directo.',
        'Los tres son receptores de señal interna, no canales: al activarse ponen en marcha cadenas dentro de la célula que, en conjunto, hacen a la neurona menos excitable y frenan la liberación de neurotransmisores que transmiten dolor.',
        'Vale la pena notar algo sobre el nombre. Se llaman receptores opioides porque los descubrimos buscando dónde actuaba la morfina, pero existían antes que cualquier medicamento. El sistema es nuestro; el opioide solo entra por una puerta que ya estaba.',
        'Y aquí está la primera idea clave: **estos receptores están en muchos sitios**. En el cerebro, en la médula espinal, en los nervios periféricos y en el intestino. El medicamento no distingue: activa todos los que alcanza.',
      ],
    },
    {
      titulo: 'Cómo se acomoda cada molécula',
      parrafos: [
        'Si todos los opioides activan el mismo receptor mu, cabría esperar que fueran intercambiables ajustando la dosis. No lo son, y la imagen de esta clase explica por qué.',
        'Esos esquemas vienen de estructuras obtenidas con microscopía electrónica: muestran la morfina, el fentanilo y otros compuestos ocupando **el mismo bolsillo** del receptor, pero apoyados en puntos distintos [1].',
        'Cuando el receptor se activa, puede acoplarse a distintos socios dentro de la célula. El más conocido es la **proteína G**, de la que depende buena parte de la analgesia. Otro es la **beta-arrestina**, relacionada con la internalización del receptor y, según una hipótesis muy discutida, con parte de los efectos adversos [1].',
        'De ahí nació la idea de la **señalización sesgada**: diseñar moléculas que favorezcan la vía útil y no la de los problemas [1]. Es un campo abierto y con resultados menos redondos de lo que se esperaba, pero conviene conocerlo porque aparece en la publicidad de medicamentos nuevos.',
        'Conviene además distinguir dos palabras que suenan parecido. **Afinidad** es qué tan bien se pega una molécula al receptor. **Eficacia** es cuánto lo activa una vez pegada. Se puede tener mucha afinidad y poca eficacia, y de ahí sale el comportamiento de los agonistas parciales que verás enseguida.',
        'Para la práctica basta la conclusión: **dos opioides no se reemplazan uno por otro sin cálculo**, y la respuesta de una persona a uno no predice del todo su respuesta a otro. En eso se apoya la rotación de opioides, que verás en otra clase.',
      ],
    },
    {
      titulo: 'Completos, parciales y antagonistas',
      parrafos: [
        'Esta es la parte que resuelve el caso del comienzo. Hay tres comportamientos posibles frente a un receptor.',
        'Un **agonista completo** lo activa tanto como el receptor permite. La morfina, la oxicodona, el fentanilo y la metadona se comportan así. Si se sube la dosis, el efecto sigue subiendo, y también el riesgo: su ficha describe depresión respiratoria, apnea central del sueño y miosis entre sus reacciones [2].',
        'Un **agonista parcial**, como la buprenorfina, se une con mucha fuerza al receptor pero lo activa menos. Dos consecuencias. La primera: tiene **techo**, es decir, llega un punto en que subir la dosis no aumenta el efecto. La segunda es la que importa hoy: como se pega con fuerza, **ocupa el receptor y estorba** a un agonista completo que llegue después.',
        'Hay un matiz que confunde a mucha gente: la buprenorfina no es «más débil» que la morfina. Se pega con más fuerza; lo que hace es activar menos. Por eso puede servir muy bien para un dolor y, a la vez, estorbar cuando se necesita escalar.',
        'Un **antagonista**, como la naloxona, se une y no activa nada. Desplaza al opioide del receptor y revierte sus efectos en minutos. De eso trata la clase de antagonistas.',
        'Hay además opioides **atípicos**. El **tramadol** es agonista débil del receptor mu y además frena la recaptación de serotonina y noradrenalina. Su efecto depende en buena parte de un metabolito activo, el O-desmetiltramadol, y su ficha advierte que la capacidad de formarlo varía mucho entre personas [3]. Dicho de otro modo: a algunas personas el tramadol casi no les sirve.',
        'Así que a don Fulgencio no le falló la morfina. Su receptor estaba ocupado por buprenorfina, que se suelta despacio. No es un fracaso del medicamento: es una interacción previsible que el equipo debía anticipar.',
      ],
    },
    {
      titulo: 'Cada efecto adverso tiene su dirección',
      parrafos: [
        'Si sabes dónde están los receptores, los efectos adversos dejan de ser una lista para memorizar.',
        'En el **tronco cerebral** está el control de la respiración: por eso la depresión respiratoria es el riesgo mortal, y por eso sumar otro depresor multiplica el peligro [2].',
        'En el **área que desencadena el vómito** están las náuseas de los primeros días, que suelen ceder con el tiempo.',
        'En la **pupila** se produce la miosis, ese puntito que ayuda a reconocer una intoxicación por opioides [2].',
        'En el **intestino** ocurre lo de la segunda imagen. Los receptores de la pared intestinal frenan el movimiento y aumentan la absorción de agua. El resultado es un estreñimiento que, a diferencia de la náusea o el sueño, **no mejora con el tiempo**, porque ahí no se desarrolla tolerancia. Por eso el laxante se indica desde el primer día, no cuando aparece el problema.',
        'En la **piel** aparece la picazón, que no es alergia aunque lo parezca: es liberación de histamina y efecto central. Suspender el opioide por una picazón que se puede manejar deja a la persona con dolor y sin tratamiento.',
        'Y en el **sistema de recompensa** está la euforia, que explica el potencial de abuso de los agonistas del receptor mu.',
      ],
    },
    {
      titulo: 'Qué haces con esto en el mostrador',
      parrafos: [
        'Cuatro aplicaciones directas, que no requieren saberse las estructuras de memoria.',
        '**Pregunta siempre si ya usa un opioide, y cuál.** Si hay buprenorfina de por medio, cualquier otro opioide se comporta distinto, y eso debe saberlo quien formula.',
        '**Entrega el laxante con el opioide, no después.** Es la intervención más sencilla y la que más molestias evita. La imagen de esta clase muestra adónde lleva no hacerlo.',
        '**Avisa las combinaciones peligrosas.** Un opioide con una benzodiacepina, con alcohol o con otro sedante suma depresión respiratoria.',
        '**No prometas equivalencias.** Cambiar de un opioide a otro no es una regla de tres: cada molécula se comporta distinto en el receptor y la rotación exige cálculo y ajuste [1].',
        'Y para el residente del comienzo, una frase corta: la buprenorfina ocupa el receptor con mucha fuerza, así que la morfina encuentra la puerta tomada. El manejo del dolor en esa persona hay que planearlo con quien conoce su tratamiento de base, no improvisarlo subiendo dosis.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Los tres receptores',
      alt: 'El receptor mu da analgesia y los riesgos principales, el kappa analgesia con disforia y el delta modula.',
      columnas: ['Receptor', 'Qué produce', 'Ejemplos de medicamentos'],
      filas: [
        ['**Mu**', 'Analgesia potente; también depresión respiratoria, estreñimiento, euforia y dependencia [1]', 'Morfina, oxicodona, fentanilo, metadona'],
        ['Kappa', 'Analgesia, con tendencia a la disforia', 'Algunos agonistas mixtos'],
        ['Delta', 'Modula la analgesia y el ánimo', 'Pocos usos clínicos directos'],
      ],
      fuente: 'revisión de estructuras de receptores de 2023 [1]; los efectos adversos, de la ficha de la morfina [2].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Si ya usa buprenorfina, avísalo',
      texto: 'La buprenorfina se une al receptor mu con mucha fuerza y se suelta despacio. Un agonista completo añadido después puede rendir menos de lo esperado. Esa información debe llegar a quien maneja el dolor, antes de aumentar dosis.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Completo, parcial y antagonista',
      alt: 'El agonista completo no tiene techo, el parcial sí y además bloquea, y el antagonista revierte.',
      columnas: ['Tipo', 'Qué hace en el receptor', 'Qué implica'],
      filas: [
        ['**Agonista completo**', 'Lo activa al máximo', 'Más dosis, más efecto y más riesgo [2]'],
        ['**Agonista parcial**', 'Se une fuerte y activa menos', 'Tiene techo y puede estorbar a un agonista completo'],
        ['**Antagonista**', 'Se une y no activa', 'Revierte el efecto en minutos'],
        ['Atípico, como el tramadol', 'Agonista débil y además actúa sobre serotonina y noradrenalina', 'Depende de un metabolito que no todos forman igual [3]'],
      ],
      fuente: 'fichas técnicas de la morfina [2] y el tramadol [3].',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Entregas un opioide por primera vez',
      alt: 'Se pregunta por otros opioides y sedantes, se entrega el laxante desde el inicio y se explican las alarmas.',
      preguntas: [
        { pregunta: '¿Ya usa algún opioide, incluido un parche?', respuestas: [
          { cuando: 'Sí', hacer: 'Anotar cuál y avisar: la combinación cambia la respuesta esperada.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Revisar si toma sedantes o alcohol.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma benzodiacepinas, otros sedantes o alcohol?', respuestas: [
          { cuando: 'Sí', hacer: 'Consultar antes de entregar: se suma la depresión respiratoria [2].', tono: 'alto' },
          { cuando: 'No', hacer: 'Preparar la entrega con el laxante.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Lleva un laxante indicado desde el primer día?', respuestas: [
          { cuando: 'No', hacer: 'Proponerlo: el estreñimiento no cede con el tiempo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Explicar las alarmas y cuándo volver.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha de la morfina [2] y el caso de estreñimiento [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una persona con buprenorfina en parche necesita analgesia potente de urgencia. ¿Qué esperas?',
      opciones: [
        { texto: 'Que un agonista completo funcione igual que en cualquier otra persona.', correcta: false, retro: 'La buprenorfina ocupa el receptor con fuerza y se suelta despacio, así que la respuesta puede ser menor.' },
        { texto: 'Que la respuesta sea menor de lo habitual y haya que planearla.', correcta: true, retro: 'Es una interacción previsible entre un agonista parcial y uno completo.' },
        { texto: 'Que el agonista completo no sirva en absoluto y esté contraindicado.', correcta: false, retro: 'No está contraindicado: requiere planeación y vigilancia, no abstención.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Alguien lleva dos meses con oxicodona y dice que el sueño ya se le pasó, pero sigue muy estreñido. ¿Qué explica eso?',
      opciones: [
        { texto: 'Que probablemente no está tomando bien el medicamento.', correcta: false, retro: 'No es un problema de técnica: es la farmacología del receptor en el intestino.' },
        { texto: 'Que el intestino no desarrolla tolerancia.', correcta: true, retro: 'El sueño y la náusea ceden; el estreñimiento persiste y necesita tratamiento desde el inicio.' },
        { texto: 'Que la dosis quedó demasiado alta.', correcta: false, retro: 'Puede revisarse, pero el estreñimiento aparece también con dosis correctas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa un opioide atípico', texto: 'Por qué el tramadol no es un analgésico suave y qué vigilar al entregarlo.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'El tramadol que no funciona',
    enunciado: 'Una mujer de 45 años dice que el tramadol «no le hace nada», ni siquiera subiendo la dosis, y que una amiga con el mismo dolor quedó muy sedada con media cápsula. Quiere saber si le dieron un medicamento malo.',
    pasos: [
      { titulo: 'Descarta lo simple primero', accion: 'Confirmas la dosis, el horario y que no esté tomando otra cosa que interfiera.', porque: 'Antes de explicaciones complejas, hay que descartar lo evidente.' },
      { titulo: 'Explica el metabolito', accion: 'Le cuentas que el tramadol se transforma en el cuerpo y que ese producto es el que más analgesia da.', porque: 'Solo el O-desmetiltramadol es farmacológicamente activo [3].' },
      { titulo: 'Explica la variabilidad', accion: 'Le dices que la capacidad de hacer esa transformación varía mucho de una persona a otra.', porque: 'La ficha describe diferencias cuantitativas considerables entre personas [3].' },
      { titulo: 'Quita la culpa y el miedo', accion: 'Aclaras que no es un medicamento malo ni un problema suyo.', porque: 'Mucha gente abandona el tratamiento creyendo que «nada le sirve».' },
      { titulo: 'Deriva con la información', accion: 'Le sugieres contarlo en la consulta, porque puede justificar otro analgésico.', porque: 'Insistir con más dosis de tramadol añade riesgo de convulsiones, que su ficha advierte [3].' },
    ],
    conclusion: 'La explicación tomó dos minutos y evitó dos cosas: que ella se quedara sin tratamiento y que subiera la dosis de algo que no iba a funcionarle.',
  },
  practica: {
    titulo: 'Un parche y una urgencia', objetivo: [4,2],
    enunciado: 'Un hombre de 52 años, en tratamiento para dependencia de opioides con buprenorfina, sufre una fractura de tibia. En urgencias preguntan en la farmacia qué considerar antes de pautar analgesia.',
    preguntas: ['¿Cuál es el problema farmacológico?', '¿Qué no se debe hacer?', '¿Qué aportas tú?'],
    pistas: ['Piensa en afinidad y en techo.', 'Hay una tentación obvia.', 'Tu aporte es información, no la decisión.'],
    solucion: [
      '**La buprenorfina ocupa el receptor mu con mucha fuerza** y se suelta despacio, así que un agonista completo puede dar menos respuesta de la esperada.',
      '**No se improvisa subiendo dosis a ciegas.** Escalar un agonista completo sin plan aumenta el riesgo sin garantizar analgesia, y suspender de golpe la buprenorfina tampoco es inocuo.',
      '**Aportas el dato y la alerta**: que está con buprenorfina, desde cuándo y a qué dosis, y que el manejo debe planearse con quien lleva su tratamiento. También recuerdas vigilar la respiración si se combinan medicamentos.',
    ],
  },
  caso: {
    titulo: 'Estreñimiento desde el primer día', objetivo: [3],
    contexto: 'Una mujer con cáncer empieza oxicodona de liberación prolongada. La fórmula no trae laxante. Ella dice que «ya es estreñida de por sí» y que prefiere esperar a ver si le da.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Esperar: no todos los pacientes se estriñen.', correcta: false, retro: 'Es uno de los efectos más constantes, y además no cede con el tiempo.' },
      { texto: 'Proponer el laxante desde el inicio y explicar por qué.', correcta: true, retro: 'Los receptores del intestino frenan el movimiento y no desarrollan tolerancia; prevenir es mejor que tratar un fecaloma [4].' },
      { texto: 'Recomendar solo más agua y fibra.', correcta: false, retro: 'Ayuda poco frente a este mecanismo, y la fibra sin suficiente líquido puede empeorar el cuadro.' },
      { texto: 'Sugerir que cambie la oxicodona por otro opioide.', correcta: false, retro: 'El efecto es de grupo y la decisión no es del mostrador.' },
    ],
  },
  errores: [
    { error: 'Tratar a todos los opioides como intercambiables.', correccion: 'Cada molécula se acomoda distinto en el receptor y la respuesta cambia [1].' },
    { error: 'Dejar el laxante para cuando aparezca el estreñimiento.', correccion: 'No hay tolerancia a ese efecto: se indica desde el primer día [4].' },
    { error: 'Pensar que el tramadol es un analgésico suave.', correccion: 'Es un opioide atípico, con riesgo de convulsiones y respuesta variable entre personas [3].' },
    { error: 'Añadir un agonista completo sin preguntar por buprenorfina.', correccion: 'El agonista parcial ocupa el receptor y resta efecto al que llega después.' },
    { error: 'Olvidar la combinación con sedantes.', correccion: 'La depresión respiratoria es el riesgo mortal y se potencia [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿De qué receptor dependen la analgesia y los riesgos principales?', respuesta: 'Del receptor mu.' },
    { objetivo: 1, pregunta: '¿Dónde hay receptores opioides además del cerebro?', respuesta: 'En la médula espinal, en los nervios periféricos y en el intestino.' },
    { objetivo: 2, pregunta: '¿Qué distingue a un agonista parcial?', respuesta: 'Se une con fuerza pero activa menos: tiene techo de efecto.' },
    { objetivo: 3, pregunta: '¿Por qué puede restarle efecto a un agonista completo?', respuesta: 'Porque ocupa el receptor y se suelta despacio.' },
    { objetivo: 4, pregunta: '¿Por qué el estreñimiento no mejora con el tiempo?', respuesta: 'Porque en el intestino no se desarrolla tolerancia a ese efecto.' },
    { objetivo: 4, pregunta: '¿Cuál es el efecto adverso que puede matar?', respuesta: 'La depresión respiratoria, sobre todo combinada con otros sedantes.' },
  ],
  resumen: [
    'El **receptor mu** da la analgesia y también los riesgos: respiración, intestino, euforia.',
    'Cada opioide **se acomoda distinto** en el mismo receptor: no son intercambiables sin cálculo [1].',
    'Agonista completo, **parcial** y antagonista se comportan distinto; el parcial tiene techo y estorba.',
    'El **estreñimiento no cede**: el laxante va desde el primer día [4].',
    'El tramadol es atípico y su respuesta varía mucho entre personas [3].',
  ],
  referencias: [
{ cita: 'Sanchez-Reyes OB, Zilberg G, McCorvy JD, Wacker D. Molecular insights into GPCR mechanisms for drugs of abuse. J Biol Chem. 2023;299(9):105176.', url: 'https://doi.org/10.1016/j.jbc.2023.105176' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sevredol 10 mg comprimidos recubiertos con película [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html', url: 'https://cima.aemps.es/cima/dochtml/ft/59656/FT_59656.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Tramadol Normon 50 mg cápsulas duras EFG [Internet]. Madrid: AEMPS [citado 27 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/63910/FT_63910.html', url: 'https://cima.aemps.es/cima/dochtml/ft/63910/FT_63910.html' },
    { cita: 'Chepyala PR, Daniel AR, Gould MB, et al. Opioid-induced constipation complicated by fecal impaction. Cureus. 2023;15(12):e50511.', url: 'https://doi.org/10.7759/cureus.50511' },
  ],
  keywords: ['receptores opioides', 'receptor mu', 'agonista parcial', 'buprenorfina', 'morfina', 'tramadol', 'estreñimiento por opioides', 'depresión respiratoria'],
};
