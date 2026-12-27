/**
 * Fuentes abiertas el 27-dic-2026 (imágenes ya verificadas en el paquete de Marketing en
 * Droguerías).
 *
 * Textos en PubMed Central: Mohammadi 2026 (estudio con pacientes simulados que consultaron
 * por dolor de cabeza e insomnio en farmacias; de ahí la imagen de portada, recortada al
 * escenario de dolor de cabeza), Hindi 2018 (revisión sistemática de lo que pacientes y
 * público piensan de la farmacia comunitaria) y Nguyen 2026 (modelo de calidad de servicio,
 * satisfacción y lealtad).
 *
 * NO se abrieron: normas colombianas de servicio farmacéutico. La clase no cita la
 * Resolución 1403 de 2007 ni otras obligaciones legales de dispensación.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Protocolo de atención al cliente en droguería: momentos de verdad paso a paso',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Servicio al Cliente y Comunicación con el Paciente. Hoy convertimos la buena intención en un protocolo. Vas a ver los seis pasos de una atención completa, qué preguntar en cada uno y en qué momento se pierde o se gana la confianza. Es la clase más práctica del curso y la que puedes aplicar mañana.' },
  objetivo: 'El objetivo de esta clase es que apliques un protocolo de atención con pasos definidos y sepas qué preguntar en cada uno.',
  gancho: {
    titulo: 'La misma consulta, tres respuestas distintas',
    texto: 'Tres personas entran a tres droguerías con el mismo problema: dolor de cabeza desde hace cuatro días. A la primera le entregan un analgésico sin preguntar nada. A la segunda le preguntan qué toma y le recomiendan algo distinto. A la tercera le preguntan desde cuándo, si tiene otros síntomas, y le dicen que cuatro días con dolor y sin mejoría merece una consulta médica. El producto costaba casi lo mismo en las tres. La diferencia no estuvo en el inventario, sino en el protocolo.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/recomendaciones-de-farmaceuticos-ante-un-dolor-de-cabeza.webp', ancho: 798, alto: 327,
      alt: 'Gráfico de barras agrupadas en tres bloques, cada uno con varias barras de colores y alturas distintas.',
      pie: 'Qué hicieron cien farmacéuticos ante un paciente simulado con dolor de cabeza, en inglés. Los tres bloques son tres momentos: cuando la persona cuenta el síntoma, cuando pide un medicamento y cuando insiste en uno que necesita fórmula. Las barras incluyen no dar consejo, remitir al médico y entregar un analgésico.',
      credito: { fuente: 'Mohammadi M, Torshizi A, Heidari M, et al. Explor Res Clin Soc Pharm. 2026;22:100724, figura 1', url: 'https://doi.org/10.1016/j.rcsop.2026.100724', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel A, escenario de dolor de cabeza; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/como-ven-pacientes-y-publico-la-farmacia-comunitaria.webp', ancho: 709, alto: 301,
      alt: 'Esquema de dos grandes bloques, cada uno con varias ramas de texto que salen hacia los lados.',
      pie: 'Cómo ven pacientes y público la farmacia comunitaria, según una revisión de estudios del Reino Unido, en inglés. Las percepciones se agruparon en dos bloques: lo que la gente sabe de la farmacia y su actitud hacia sus servicios.',
      credito: { fuente: 'Hindi AMK, Schafheutle EI, Jacobs S. Health Expect. 2017;21(2):409–28, figura 2', url: 'https://doi.org/10.1111/hex.12639', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Para qué sirve un protocolo si cada cliente es distinto?', respuesta: 'Para que lo esencial no dependa del ánimo de quien atiende ni de cuánta fila haya.' },
    { pregunta: '¿Qué pasa cuando alguien pide un medicamento por su nombre?', respuesta: 'Que es más fácil entregarlo sin preguntar, y ahí es donde se escapan los problemas.' },
  ],
  objetivos: [
    'Enumerar los pasos de un protocolo de atención en droguería.',
    'Formular las preguntas clave de cada paso.',
    'Reconocer cuándo corresponde remitir al médico en lugar de vender.',
    'Adaptar el protocolo a la fila y al tiempo real del mostrador.',
  ],
  conceptos: [
    { icono: 'Footprints', termino: 'Protocolo', definicion: 'Secuencia definida de pasos para que la atención no dependa de la improvisación.' },
    { icono: 'HelpCircle', termino: 'Preguntas de tamizaje', definicion: 'Para quién es, desde cuándo, qué más toma y qué ha intentado.' },
    { icono: 'ArrowRightLeft', termino: 'Remisión', definicion: 'Enviar a consulta médica cuando el caso excede lo que se puede resolver en el mostrador [1].' },
    { icono: 'MessageSquare', termino: 'Cierre', definicion: 'Última frase que deja clara la instrucción y abre la puerta a volver.' },
  ],
  mapa: {
    centro: 'Protocolo de atención',
    ramas: [
      { titulo: 'Abrir', icono: 'DoorOpen', nodos: ['Saludar', 'Mirar a la cara', 'Preguntar en qué ayuda'] },
      { titulo: 'Entender', icono: 'Search', nodos: ['Para quién es', 'Desde cuándo', 'Qué más toma', 'Qué ha intentado'] },
      { titulo: 'Decidir', icono: 'GitBranch', nodos: ['Recomendar', 'Remitir', 'Consultar a quien formuló'] },
      { titulo: 'Cerrar', icono: 'CheckCircle', nodos: ['Explicar la toma', 'Señales de alarma', 'Invitar a volver'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué hace falta un protocolo',
      parrafos: [
        'Un protocolo no convierte a nadie en robot. Hace algo más modesto y más útil: **garantiza un mínimo** cuando hay fila, cansancio o un cliente difícil.',
        'La imagen que abre la clase muestra por qué importa. En un estudio con pacientes simulados que consultaron por dolor de cabeza, las respuestas del personal variaron mucho según el momento de la consulta [1].',
        'Cuando la persona solo contaba el síntoma, cuando pedía un medicamento concreto y cuando insistía en uno que necesita fórmula, las conductas eran distintas: desde no dar ningún consejo hasta remitir al médico [1].',
        'Conviene leer ese resultado sin condescendencia. El personal de farmacia trabaja con fila, con interrupciones y con información incompleta. Lo que falta no es voluntad: es una estructura que diga qué no se puede omitir.',
        'Esa variabilidad es el problema que un protocolo resuelve. No se trata de atender a todos igual, sino de **no saltarse nunca lo esencial**.',
        'Un dato de ese mismo estudio incomoda y conviene tenerlo presente: en una parte de las consultas no se dio ningún consejo [1]. No fue por mala voluntad, sino porque nada obligaba a darlo.',
        'Y lo esencial es poco: saber para quién es, desde cuándo pasa, qué más toma y qué ya intentó.',
        'Con esas cuatro respuestas, la mayoría de las decisiones del mostrador se toman solas.',
      ],
    },
    {
      titulo: 'Los seis pasos',
      parrafos: [
        'Un protocolo de atención en droguería cabe en seis pasos, y ninguno toma más de treinta segundos.',
        '**Uno: abrir.** Saludar, mirar a la cara y preguntar en qué se puede ayudar. Aquí se decide el tono de todo lo demás.',
        '**Dos: escuchar sin interrumpir.** Dejar que cuente el problema completo antes de proponer nada. Interrumpir ahorra veinte segundos y cuesta la información que importa.',
        '**Tres: preguntar.** Para quién es, desde cuándo, qué más toma, qué ha intentado. Si hay embarazo, lactancia o una enfermedad crónica, también.',
        '**Cuatro: decidir.** Recomendar, remitir o consultar con quien formuló. Son tres salidas, no una.',
        '**Cinco: explicar.** Cómo se toma, por cuánto tiempo, qué vigilar y qué hacer si no mejora.',
        'Fíjate en que los pasos uno y dos no tienen contenido técnico. Son de trato, y son los que la persona recuerda cuando cuenta su experiencia a otros.',
        '**Seis: cerrar.** Confirmar que entendió y dejar abierta la puerta para volver. El consejo farmacéutico y la comunicación son dos de las dimensiones que más pesan en la satisfacción [2].',
      ],
    },
    {
      titulo: 'Cuándo no se vende',
      parrafos: [
        'La parte más difícil del protocolo es el paso cuatro, porque a veces la respuesta correcta es **no vender**.',
        'Hay señales que obligan a remitir. Un síntoma que lleva demasiado tiempo. Dolor intenso o que cambió de carácter. Fiebre alta o persistente. Síntomas en un bebé, en una persona muy mayor o en una embarazada. Y cualquier señal de alarma: dificultad para respirar, sangrado, confusión, debilidad de un lado del cuerpo.',
        'En el caso del comienzo, cuatro días de dolor de cabeza sin mejoría es exactamente eso: un motivo de consulta, no un motivo de compra.',
        'La otra situación es cuando alguien **pide por nombre** un medicamento que necesita fórmula. Ahí no hay margen: se explica por qué no se puede entregar y se orienta hacia dónde ir.',
        'Hay una tercera salida que se olvida: consultar con quien formuló. Una llamada corta resuelve dudas de dosis, de duplicación o de interacción sin dejar a la persona sin tratamiento.',
        'Decir que no cuesta una venta y gana algo más grande. La revisión sobre percepciones del público muestra que la actitud hacia la farmacia depende de lo que la gente sabe que puede esperar de ella [3]. Y cuando se le pregunta qué servicios valora, los mejor puntuados son los que van más allá de vender [4]. Cuando alguien descubre que allí lo cuidan, vuelve.',
        'Importa también cómo se dice. Si la persona siente que la están rechazando, se va a otra droguería donde sí le vendan, y el riesgo sigue intacto. Si siente que la están cuidando, acepta la remisión.',
        'Y conviene decirlo con una frase corta y sin regaño: «Esto que me cuenta ya lleva varios días; lo correcto es que lo vea un médico. Mientras tanto, le explico qué puede hacer y qué vigilar.»',
      ],
    },
    {
      titulo: 'El protocolo cuando hay fila',
      parrafos: [
        'El argumento más común contra cualquier protocolo es el tiempo. Es un argumento legítimo y tiene respuesta.',
        'Primero: los seis pasos **no toman seis minutos**. Una atención completa de una compra sencilla cabe en noventa segundos si las preguntas están aprendidas.',
        'Segundo: cuando hay fila, el protocolo se **comprime**, no se abandona. Dos preguntas en vez de cuatro, y la explicación en una sola frase.',
        'Tercero: hay un momento en que conviene **salir del mostrador**. Si la conversación toca algo íntimo o complejo, mover a la persona a un lado, aunque sea un metro, cambia por completo la calidad del intercambio.',
        'Y cuarto: parte de esto no se resuelve en el mostrador sino en la administración. Cuánta gente atiende en la hora pico es una decisión de quien dirige, y afecta directamente al acceso y a la comunicación, que son dos de las seis dimensiones del servicio [2].',
        'Hay una señal que conviene vigilar: si la gente empieza a irse sin preguntar nada, no es que no tenga dudas. Es que percibió que no había tiempo para ellas.',
        'Si el equipo nunca alcanza a hacer lo esencial, el problema no es el protocolo: es la carga.',
      ],
    },
    {
      titulo: 'Cómo implementarlo',
      parrafos: [
        'Cinco medidas para que esto no se quede en teoría.',
        'Vale la pena empezar por lo más barato: casi todo lo de esta clase se implementa con una hoja pegada, veinte minutos de reunión y la decisión de sostenerlo. No hace falta comprar nada.',
        '**Escribe las preguntas** y pégalas donde el equipo las vea. Cuatro preguntas en una hoja valen más que una capacitación de dos horas.',
        '**Acuerda las frases difíciles.** Cómo decir que no hay, cómo decir que necesita fórmula, cómo recomendar una consulta. Si están acordadas, nadie improvisa mal.',
        '**Entrena con casos reales, no con teoría.** Tomen una consulta de la semana pasada y repásenla en voz alta: qué se preguntó, qué faltó y cómo se diría la próxima vez.',
        '**Define los motivos de remisión** de tu droguería y tenlos a la vista.',
        '**Revisa casos una vez por semana.** Diez minutos de equipo comentando qué pasó con un cliente difícil enseñan más que cualquier manual.',
        '**Mide algo sencillo.** Cuántas remisiones se hicieron, cuántas quejas llegaron, cuántos clientes volvieron por el mismo tema. Esas cifras son el reflejo práctico de la satisfacción, que es lo que termina produciendo lealtad y recomendación [2].',
        'Y una advertencia final: el protocolo es de todo el equipo, no solo de la regente o el químico. El cliente no distingue quién lo atendió; recuerda cómo lo atendieron.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los seis pasos y sus preguntas',
      alt: 'Abrir, escuchar, preguntar, decidir, explicar y cerrar, con lo que se hace en cada paso.',
      columnas: ['Paso', 'Qué haces', 'Qué dices o preguntas'],
      filas: [
        ['**1. Abrir**', 'Saludar y mirar a la cara', '«Buenos días, ¿en qué le puedo ayudar?»'],
        ['**2. Escuchar**', 'Dejar que termine', 'Nada: escuchar sin interrumpir'],
        ['**3. Preguntar**', 'Tamizar', '¿Para quién es? ¿Desde cuándo? ¿Qué más toma? ¿Qué ha intentado?'],
        ['**4. Decidir**', 'Recomendar, remitir o consultar', '«Esto conviene que lo vea un médico» cuando corresponda [1]'],
        ['**5. Explicar**', 'Instrucción concreta', 'Cómo, cuánto tiempo, qué vigilar'],
        ['**6. Cerrar**', 'Confirmar y abrir la puerta', '«¿Me repite cómo lo va a tomar?» y «si algo pasa, vuelva»'],
      ],
      fuente: 'elaborado con el estudio de pacientes simulados [1] y el modelo de calidad de servicio [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Cuatro días de dolor no son una venta',
      texto: 'Un síntoma persistente, intenso o que cambió de carácter es motivo de remisión, aunque la persona venga decidida a comprar. Decirlo con claridad y sin regaño es parte del servicio, no una traba.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Alguien consulta por un síntoma',
      alt: 'Se tamiza con preguntas, se decide entre recomendar o remitir y se cierra confirmando que entendió.',
      preguntas: [
        { pregunta: '¿Sabes para quién es, desde cuándo y qué más toma?', respuestas: [
          { cuando: 'No', hacer: 'Preguntarlo: sin eso, cualquier recomendación es a ciegas.', tono: 'alerta', sigue: true },
          { cuando: 'Sí', hacer: 'Buscar señales que obliguen a remitir.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay señal de alarma, síntoma prolongado o población especial?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir con una frase clara y explicar qué vigilar mientras tanto [1].', tono: 'alto' },
          { cuando: 'No', hacer: 'Recomendar y explicar la instrucción completa.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Confirmaste que entendió cómo tomarlo?', respuestas: [
          { cuando: 'No', hacer: 'Pedirle que lo repita con sus palabras antes de que se vaya.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Cerrar invitando a volver si no mejora.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con el estudio de pacientes simulados [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estas preguntas NO forma parte del tamizaje mínimo?',
      opciones: [
        { texto: '¿Para quién es el medicamento?', correcta: false, retro: 'Es la primera: cambia por completo la recomendación.' },
        { texto: '¿Cuánto está dispuesto a gastar?', correcta: true, retro: 'El presupuesto puede importar, pero no es parte del tamizaje clínico mínimo.' },
        { texto: '¿Qué otros medicamentos está tomando?', correcta: false, retro: 'Es clave para evitar interacciones y duplicaciones.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una señora pide un antibiótico por nombre, sin fórmula, para una infección urinaria. ¿Qué haces?',
      opciones: [
        { texto: 'Entregarlo: ella ya sabe cuál le sirve.', correcta: false, retro: 'Necesita fórmula, y entregarla alimenta la resistencia bacteriana y el riesgo para ella.' },
        { texto: 'Explicar por qué no puede entregarse y orientar a consulta.', correcta: true, retro: 'Es el paso cuatro del protocolo: a veces la decisión correcta es remitir [1].' },
        { texto: 'Ofrecerle otro antibiótico que sí tengas disponible.', correcta: false, retro: 'Cambiar de antibiótico no resuelve que se requiere valoración y fórmula.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira cómo se explica un medicamento', texto: 'Qué decir al entregar ibuprofeno y a quién conviene remitir.', boton: 'Consultar la ficha', ruta: '/vademecum/ibuprofeno' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Noventa segundos, seis pasos',
    enunciado: 'Una mujer entra con afán y pide «algo para la acidez». Hay tres personas esperando detrás.',
    pasos: [
      { titulo: 'Abre y escucha', accion: 'Saludas, la miras y la dejas contar en diez segundos qué le pasa.', porque: 'Interrumpir ahorra segundos y cuesta información.' },
      { titulo: 'Tamiza con dos preguntas', accion: 'Preguntas desde cuándo y si toma algún otro medicamento.', porque: 'Con fila, el protocolo se comprime pero no se abandona.' },
      { titulo: 'Decide', accion: 'Si lleva semanas, si hay pérdida de peso o dificultad para tragar, remites.', porque: 'Son señales que exceden lo que se resuelve en el mostrador [1].' },
      { titulo: 'Explica en una frase', accion: 'Le dices cómo tomarlo, por cuántos días y cuándo volver.', porque: 'La explicación es parte del servicio, no un extra [2].' },
      { titulo: 'Cierra confirmando', accion: 'Le pides que repita cada cuánto lo va a tomar.', porque: 'Confirmar evita el error más común, que es la frecuencia.' },
    ],
    conclusion: 'Noventa segundos y la fila avanzó igual. Lo que cambió es que esa señora no se llevó un producto a ciegas.',
  },
  practica: {
    titulo: 'El cliente que ya sabe', objetivo: [2, 3],
    enunciado: 'Un hombre de 45 años pide un antiinflamatorio por nombre. Dice que siempre lo toma, que no necesita explicaciones y que tiene afán. Trae además una caja de un medicamento para la presión.',
    preguntas: ['¿Qué dos cosas preguntas igual?', '¿Qué le adviertes?', '¿Cómo lo dices sin que suene a sermón?'],
    pistas: ['Fíjate en lo que trae en la mano.', 'Hay una interacción conocida.', 'Una frase corta basta.'],
    solucion: [
      '**Desde cuándo lo está tomando y qué más toma.** Que pida por nombre no reemplaza el tamizaje; solo lo hace más fácil de saltar.',
      '**Que los antiinflamatorios pueden subir la presión y restar efecto a su tratamiento**, y que el uso frecuente añade riesgo digestivo y renal.',
      '**Con una frase corta y sin regaño**: «Le entrego, pero como usted toma medicamento para la presión, conviene que su médico lo sepa, porque este grupo puede subírsela.» Respeta su decisión y deja la información puesta.',
    ],
  },
  caso: {
    titulo: 'Un equipo sin protocolo', objetivo: [1, 4],
    contexto: 'En una droguería, cada persona atiende como mejor le parece. Las quejas suben y el dueño propone capacitar a todos en «amabilidad».',
    pregunta: '¿Qué propones tú?',
    opciones: [
      { texto: 'Hacer la capacitación en amabilidad: es lo que falta.', correcta: false, retro: 'La amabilidad ayuda, pero la variabilidad se corrige con pasos definidos [1].' },
      { texto: 'Definir un protocolo de seis pasos y las preguntas mínimas.', correcta: true, retro: 'Un protocolo garantiza lo esencial aunque haya fila o cansancio.' },
      { texto: 'Contratar más personal antes de cualquier otra cosa.', correcta: false, retro: 'La carga importa, pero sin protocolo más personal solo multiplica la variabilidad.' },
      { texto: 'Poner un buzón de quejas y esperar resultados.', correcta: false, retro: 'Medir sirve, pero no reemplaza definir cómo se atiende.' },
    ],
  },
  errores: [
    { error: 'Saltarse las preguntas cuando el cliente pide por nombre.', correccion: 'Es justo cuando más fácil se escapa un problema [1].' },
    { error: 'Interrumpir antes de que termine de contar.', correccion: 'Se pierde la información que define la recomendación.' },
    { error: 'Vender ante señales de alarma para no perder la venta.', correccion: 'Un síntoma prolongado o intenso es motivo de remisión.' },
    { error: 'Abandonar el protocolo cuando hay fila.', correccion: 'Se comprime a dos preguntas y una frase, no se elimina.' },
    { error: 'Dejar el protocolo solo para el profesional a cargo.', correccion: 'El cliente recuerda cómo lo atendieron, no quién lo atendió.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los seis pasos?', respuesta: 'Abrir, escuchar, preguntar, decidir, explicar y cerrar.' },
    { objetivo: 2, pregunta: '¿Cuáles son las cuatro preguntas del tamizaje?', respuesta: 'Para quién es, desde cuándo, qué más toma y qué ha intentado.' },
    { objetivo: 3, pregunta: 'Menciona tres motivos de remisión.', respuesta: 'Síntoma prolongado, dolor intenso o cambiante y señales de alarma como dificultad para respirar.' },
    { objetivo: 3, pregunta: '¿Qué haces si piden por nombre un medicamento con fórmula?', respuesta: 'Explicar por qué no puede entregarse y orientar hacia la consulta.' },
    { objetivo: 4, pregunta: '¿Qué se hace con el protocolo cuando hay fila?', respuesta: 'Se comprime: menos preguntas y una explicación corta, pero no se abandona.' },
    { objetivo: 4, pregunta: '¿Qué conviene medir para sostenerlo?', respuesta: 'Remisiones hechas, quejas recibidas y clientes que vuelven por el mismo tema.' },
  ],
  resumen: [
    'Un protocolo **garantiza el mínimo** cuando hay fila, cansancio o presión.',
    'Son **seis pasos**: abrir, escuchar, preguntar, decidir, explicar y cerrar.',
    'El tamizaje son **cuatro preguntas**, y con ellas se decide casi todo.',
    'A veces la respuesta correcta es **remitir**, no vender [1].',
    'El protocolo es del **equipo completo**, y parte depende de la carga de trabajo [2].',
  ],
  referencias: [
    { cita: 'Mohammadi M, Torshizi A, Heidari M, Ebrahimpour S. Pharmacist-led responses to headache and insomnia symptoms: A simulated patient study. Explor Res Clin Soc Pharm. 2026;22:100724.', url: 'https://doi.org/10.1016/j.rcsop.2026.100724' },
    { cita: 'Nguyen TTX, Ho TM, Doan DA, Dinh DX. Multidimensional service quality and its associations with customer satisfaction, loyalty, and word-of-mouth intention in community pharmacies: a structural equation modeling study. BMC Health Serv Res. 2026;26(1):1744.', url: 'https://doi.org/10.1186/s12913-026-15546-3' },
    { cita: 'Hindi AMK, Schafheutle EI, Jacobs S. Patient and public perspectives of community pharmacies in the United Kingdom: A systematic review. Health Expect. 2018;21(2):409-28.', url: 'https://doi.org/10.1111/hex.12639' },
    { cita: 'Policarpo V, Romano S, António JHC, Correia TS, Costa S. A new model for pharmacies? Insights from a quantitative study regarding the public’s perceptions. BMC Health Serv Res. 2019;19(1):186.', url: 'https://doi.org/10.1186/s12913-019-3987-3' },
  ],
  keywords: ['protocolo de atención', 'droguería', 'momentos de verdad', 'tamizaje en el mostrador', 'remisión al médico', 'servicio al cliente', 'dispensación', 'atención al paciente'],
};
