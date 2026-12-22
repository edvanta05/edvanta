/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed Central:
 *   texto completo: Zhong 2021 (vías y receptores del vómito), Foong 2020
 *     (células de Cajal), guía ACG de gastroparesia 2022, Pasricha 2008 y
 *     Mandarino 2023 (los dos para las imágenes y sus datos).
 *
 * Lo que se dejó por fuera: cifras de frecuencia de náuseas en Colombia (no se
 * encontró una fuente comprobable) y dosis, que se ven en las clases siguientes.
 *
 * Cálculo propio: 1.000 mg de comida marcada con 240 mg todavía en el estómago
 * a las 4 horas = 24 % de retención; el corte de la guía es mayor de 10 %.
 */
import { FOONG, ACGGP, PASRICHA, MANDARINO, ZHONG } from './fuentes.mjs';

export default {
  titulo: 'Introducción: control de la motilidad y del vómito',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Empieza la unidad de la motilidad, la de todo lo que se mueve y a veces se devuelve. En la farmacia se oye a diario: «deme algo para las ganas de vomitar». Suena a un solo pedido y casi nunca lo es. Hoy vas a oír qué hay detrás, para que cada medicamento de las próximas clases caiga en su lugar.' },
  objetivo: 'El objetivo de esta clase es que, ante una persona con náuseas o vómito, reconozcas por dónde entró la señal y qué familia de medicamentos actúa sobre ese camino.',
  gancho: {
    titulo: 'Tres personas y una sola frase',
    texto: 'Son las cinco de la mañana en la droguería del terminal de Pasto. Yesenia tiene quince años, viaja a un torneo de voleibol y se marea en las curvas. Detrás está Wilmer, que vende artesanías y vomita desde la medianoche, después de un ceviche. El tercero es don Arístides, sastre, con veinte años de diabetes: anoche devolvió, casi entero, el almuerzo del mediodía. Los tres dicen lo mismo: «deme algo para las ganas de vomitar». Si a los tres les das la misma tableta, ¿a cuántos les sirve?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una joven con uniforme azul toma apuntes frente a una tableta, junto a libros y un modelo de moléculas.',
      pie: 'Esta clase es el mapa de la unidad: cinco caminos que terminan en un mismo reflejo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/gammagrafia-de-vaciamiento-gastrico-diabetes.webp', ancho: 757, alto: 544,
      alt: 'Catorce cuadros de una gammagrafía: los colores cálidos empiezan dentro del contorno del estómago y, con el paso del tiempo, aparecen en el intestino.',
      pie: 'Una comida marcada, seguida durante cuatro horas en una persona con gastroparesia por diabetes. La A es la vista de frente y la P, la de atrás; los números van de cero a 240 minutos. El rojo y el amarillo muestran dónde hay más comida. El contorno blanco es el estómago. Los autores señalan que aquí falla sobre todo el antro, la parte final [4].',
      credito: { fuente: 'Mandarino FV, Testoni SGG, Barchi A, et al. Life (Basel). 2023;13(8):1743, figura 1', url: 'https://doi.org/10.3390/life13081743', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/musculo-del-estomago-en-gastroparesia-diabetica.webp', ancho: 600, alto: 398,
      alt: 'Seis cuadros de músculo del estómago: en C hay mucho más azul que en A y B, y en F, menos rojo que en D y E.',
      pie: 'Pared del estómago al microscopio. A y D son de una persona sin la enfermedad; B y E, de una mujer de 37 años, y C y F, de otra de 32, las dos con diabetes tipo 1 y gastroparesia. El azul es tejido de cicatriz y el rojo de los cuadros inferiores son nervios. Solo la segunda tiene cicatriz y ha perdido nervios. La primera vomitaba igual, con un estómago casi normal [2].',
      credito: { fuente: 'Pasricha PJ, Pehlivanov ND, Gomez G, et al. BMC Gastroenterol. 2008;8:21, figura 1', url: 'https://doi.org/10.1186/1471-230X-8-21', licencia: 'CC BY 2.0', cambios: 'Recorte: paneles A a F.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Cuando alguien vomita por el movimiento del bus, ¿qué crees que está enfermo: el estómago o algo más?',
      respuesta: 'Nada está enfermo, y el estómago ni siquiera empezó. La señal sale del oído interno, que siente el movimiento, y llega al tallo cerebral. El estómago solo cumple la orden.',
    },
    {
      pregunta: '¿Un medicamento que quita las náuseas también mueve el estómago?',
      respuesta: 'No siempre. Quitar la náusea y empujar la comida son dos trabajos distintos. Algunos fármacos hacen uno solo y unos pocos hacen los dos. Lo verás en la sección 5.',
    },
  ],
  objetivos: [
    'Explicar qué células marcan el ritmo del estómago y qué pasa cuando fallan.',
    'Reconocer por cuál de las vías llegó la señal que provoca el vómito.',
    'Relacionar cada familia de antieméticos con el receptor que bloquea.',
    'Distinguir un antiemético de un procinético y saber qué hay que descartar antes de empujar.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Células de Cajal', definicion: 'El marcapasos del tubo digestivo. Están entre las capas de músculo y fijan el compás de las contracciones.' },
    { icono: 'Network', termino: 'Área postrema', definicion: 'Una zona del tallo cerebral que «prueba» la sangre. No tiene la barrera que protege al resto del cerebro, y por eso detecta fármacos y tóxicos.' },
    { icono: 'Shuffle', termino: 'Antiemético', definicion: 'Fármaco que bloquea una de las señales que provocan náusea o vómito.' },
    { icono: 'Route', termino: 'Procinético', definicion: 'Fármaco que ayuda a que el estómago o el intestino empujen su contenido hacia adelante.' },
    { icono: 'Timer', termino: 'Gastroparesia', definicion: 'Estómago que se vacía demasiado despacio sin que haya nada tapando la salida.' },
  ],
  mapa: {
    centro: 'Motilidad y vómito',
    ramas: [
      { titulo: 'El ritmo', icono: 'Activity', nodos: ['Las células de Cajal marcan el compás', 'Las neuronas del intestino dan la orden', 'El músculo empuja'] },
      { titulo: 'Las entradas', icono: 'Route', nodos: ['La sangre, por el área postrema', 'El tubo digestivo, por el nervio vago', 'El oído interno, por el movimiento', 'La corteza, por miedo, olor o recuerdo'] },
      { titulo: 'Los receptores', icono: 'Lock', nodos: ['Serotonina 5-HT3', 'Dopamina D2', 'Histamina H1 y acetilcolina M1', 'Sustancia P, en el NK1'] },
      { titulo: 'La decisión', icono: 'Split', nodos: ['¿Hay que silenciar una señal?', '¿Hay que empujar?', '¿Hay algo tapado? Entonces ninguna de las dos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un tubo que lleva su propio compás',
      parrafos: [
        'Pon la mano sobre el estómago después de almorzar. Ahí adentro hay un músculo que se contrae varias veces por minuto sin pedirte permiso. No lo mueve la voluntad ni la comida. Lo mueve un grupo pequeño de células que hacen de marcapasos.',
        'Se llaman **células intersticiales de Cajal**. Viven entre las capas de músculo y producen ondas eléctricas lentas, una detrás de otra. Con ellas trabajan las neuronas del propio intestino y el músculo liso [1]. Piensa en una comparsa: el músculo baila, las neuronas dan las señales y las células de Cajal llevan el tambor.',
        'Si el tambor se apaga, los bailarines siguen ahí, pero cada uno va por su lado. Los estudios han encontrado menos células de Cajal, o células con la forma alterada, en personas con gastroparesia [1]. Eso ayuda a entender por qué una persona puede tener un estómago sin heridas, sin úlceras y sin obstrucción, que sencillamente no vacía.',
        'Hay que decir también lo que no se sabe. Al estudiar el estómago de dos personas con la misma enfermedad, una había perdido células y la otra no [2]. La gastroparesia parece ser varias cosas con un solo nombre.',
      ],
    },
    {
      titulo: 'Cuando la comida se queda',
      parrafos: [
        'Don Arístides devolvió a las nueve de la noche lo que comió al mediodía. Ese detalle vale más que cualquier descripción de la náusea. La comida que sale entera, tantas horas después, dice que el estómago no la dejó pasar.',
        'La gastroparesia se define con dos condiciones, y las dos son obligatorias. El vaciamiento tiene que estar lento, medido con una prueba. Y no puede haber nada tapando la salida, lo que se revisa con una endoscopia o con una imagen [3]. Mientras no se cumplan, solo hay una sospecha.',
        'La prueba de referencia consiste en comer algo marcado y mirar cuánto queda. **Si a las cuatro horas sigue en el estómago más del diez por ciento, el vaciamiento está retrasado** [3]. Tiene su lógica: una comida sólida normal, a esa hora, ya casi terminó de pasar.',
        'Y ahora la pregunta que te toca hacer a ti: ¿qué medicamentos toma? Los opioides frenan el estómago y se asocian con una gastroparesia peor [3]. A don Arístides le duele la espalda de tanto inclinarse sobre la máquina. Cuando le preguntas, saca del bolsillo un blíster de tramadol que toma desde agosto.',
      ],
    },
    {
      titulo: 'El vómito se decide lejos del estómago',
      parrafos: [
        'Vomitar parece cosa del estómago, pero la orden sale del tallo cerebral. Allí hay un grupo de núcleos vecinos que reciben noticias de todo el cuerpo. Cuando la suma pasa de cierto punto, organizan el reflejo completo [5]. La náusea es otra cosa: es la parte consciente, y se siente en la corteza cerebral [5]. Por eso hay vómitos que llegan sin aviso y náuseas que duran días sin que salga nada.',
        'A esa central llegan **cuatro entradas** [5]. La primera es la sangre. El área postrema carece de la barrera que protege al cerebro, así que percibe rápido un tóxico, un fármaco o un desequilibrio del cuerpo. La segunda es el tubo digestivo, que avisa por el nervio vago. La tercera es el oído interno, que siente el movimiento. La cuarta es la propia mente: un olor, un susto, un recuerdo.',
        'Mira la fila del terminal con esos cuatro caminos en la cabeza. A Yesenia la señal le va a entrar por el oído. A Wilmer le entra por el intestino irritado. A don Arístides, por un estómago lleno que no se vacía, y tal vez también por la sangre, si el tramadol está avisando desde allí. Los opioides provocan vómito por los dos lados: estimulan la central y además frenan el tubo [5].',
      ],
    },
    {
      titulo: 'Cada entrada tiene su cerradura',
      parrafos: [
        'Las señales viajan como moléculas que encajan en receptores. Conocer el receptor es lo que permite escoger el medicamento, y son pocos.',
        'El de **serotonina, llamado 5-HT3**, trabaja sobre todo en el intestino. Más del noventa por ciento de la serotonina del cuerpo se fabrica en unas células de la mucosa digestiva [5]. Cuando algo las irrita, la sueltan y encienden el nervio vago. El ondansetrón cierra esa puerta.',
        'El de **dopamina, el D2**, abunda en el área postrema. Por ahí actúa la metoclopramida, que además bloquea algo del receptor de serotonina [5]. La domperidona, su pariente, trabaja en ese mismo receptor.',
        'Los de **histamina H1 y acetilcolina** pertenecen al camino del oído. En el mareo por movimiento, el oído activa la histamina, y esta provoca el vómito desde el tallo cerebral. Por eso funcionan los antihistamínicos que dan sueño, como el dimenhidrinato, y también la escopolamina [5].',
        'Queda el **NK1**, el receptor de la sustancia P. Se usa sobre todo para prevenir el vómito de la quimioterapia, combinado con otros [5]. En un mostrador lo verás poco.',
        'Fíjate en la consecuencia. A Yesenia no le sirve de mucho un fármaco que cierre la puerta de la serotonina intestinal, porque su problema no pasa por allí. Un buen medicamento en la puerta equivocada es plata perdida.',
      ],
    },
    {
      titulo: 'Silenciar no es lo mismo que empujar',
      parrafos: [
        'Hasta aquí hemos hablado de callar señales. Eso hace un antiemético. Un **procinético** hace otra cosa: ayuda a que el contenido avance. La metoclopramida cumple los dos papeles, y es el único fármaco aprobado por la FDA para la gastroparesia [3]. Tiene riesgos serios, y por eso la próxima clase es solo para ella.',
        'Hay otros que empujan. La eritromicina y la azitromicina imitan a la motilina, una hormona que pone a trabajar el estómago. Se usan por poco tiempo, de una a cuatro semanas, porque el estómago se acostumbra y deja de responder [3].',
        'Antes de empujar hay una pregunta que no se puede saltar: **¿la salida está libre?** Si algo tapa el intestino, apretar desde atrás no abre el paso. La señal de alarma se escucha en la conversación: vómito que no para, barriga inflamada y dura, y varias horas o días sin expulsar gases ni materia fecal. Con eso no se vende nada. Se remite.',
      ],
    },
    {
      titulo: 'La fila avanza',
      parrafos: [
        'Vuelves a los tres. A Yesenia le conviene un antihistamínico para el mareo, tomado antes de subir al bus. Le adviertes que le va a dar sueño y que mejor viaje con la entrenadora al lado. Como es menor de edad, la dosis se revisa con la adulta que la acompaña y con la etiqueta en la mano.',
        'A Wilmer le preguntas si puede retener líquidos, si hay sangre o fiebre y cuándo orinó por última vez. Está orinando y retiene sorbos. Lo suyo es hidratarse, y en la clase 22 verás con qué. El antiemético, si hace falta, es el segundo paso.',
        'A don Arístides no le vendes nada para las náuseas, y es a quien más ayudas. Le explicas que lo suyo no parece un mal rato, sino un estómago que no está vaciando. Que el tramadol puede estar frenándolo más [3]. Le escribes una nota para su médica: veinte años de diabetes, vomita comida de ocho o nueve horas antes, toma un opioide desde agosto. Le pides que no lo suspenda por su cuenta y que consulte esta semana.',
        'Entonces, ¿a cuántos les servía la misma tableta? Con suerte, a uno. **La frase era la misma, pero cada señal venía por un camino distinto.** Los siguientes medicamentos de esta unidad son maneras de cerrar una puerta o de mover el tubo. Ya sabes preguntar cuál.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Cuatro entradas y una sola central',
      alt: 'La sangre, el tubo digestivo, el oído interno y la corteza envían señales al tallo cerebral, que organiza el vómito.',
      nodos: [
        { icono: 'Droplets', titulo: 'La sangre', efecto: 'Tóxicos, fármacos y desequilibrios', texto: 'Los percibe el área postrema, que no tiene barrera.', tono: 'alerta' },
        { dibujo: 'intestino', titulo: 'El tubo digestivo', efecto: 'Irritación o estómago lleno', texto: 'Avisa por el nervio vago, con serotonina.', tono: 'alerta' },
        { icono: 'Waves', titulo: 'El oído interno', efecto: 'Movimiento', texto: 'Usa histamina y acetilcolina.', tono: 'alerta' },
        { dibujo: 'cerebro', titulo: 'La corteza', efecto: 'Olores, miedo, recuerdos', texto: 'También es donde se siente la náusea.', tono: 'alerta' },
      ],
      resultado: { titulo: 'Tallo cerebral', texto: 'Suma las señales y organiza el reflejo del vómito.', tono: 'alto' },
      fuente: 'Elaborado con Zhong et al., 2021.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Qué puerta cierra cada familia',
      alt: 'Tabla que relaciona cinco receptores con ejemplos de fármacos y con la situación en la que más se usan.',
      columnas: ['Receptor', 'Ejemplos', 'Dónde se nota más'],
      filas: [
        ['Serotonina 5-HT3', 'Ondansetrón, granisetrón, palonosetrón', 'Quimioterapia y postoperatorio'],
        ['Dopamina D2', 'Metoclopramida, haloperidol, clorpromazina', 'Señales que llegan por la sangre y postoperatorio'],
        ['Histamina H1', 'Dimenhidrinato, prometazina', 'Mareo por movimiento'],
        ['Acetilcolina M1', 'Escopolamina', 'Mareo por movimiento y postoperatorio'],
        ['Sustancia P, NK1', 'Aprepitant, netupitant', 'Fase tardía del vómito por quimioterapia'],
      ],
      nota: 'Un mismo fármaco puede tocar más de un receptor. La tabla no reemplaza la indicación aprobada de cada producto.',
      fuente: 'Elaborado con Zhong et al., 2021.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Qué hacer cuando alguien pide «algo para las náuseas»?',
      alt: 'Flujo de tres preguntas: señales de obstrucción, comida de muchas horas antes y origen de la señal.',
      preguntas: [
        { pregunta: '¿Barriga dura, vómito que no para y sin gases ni deposición?', respuestas: [
          { cuando: 'Sí', hacer: 'Puede haber una obstrucción. Remitir a urgencias; no dar procinéticos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar qué vomita y cuánto después de comer.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Devuelve comida de muchas horas antes?', respuestas: [
          { cuando: 'Sí, y se repite', hacer: 'Revisar los medicamentos y remitir: hay que estudiar el vaciamiento.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Buscar por dónde entró la señal.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Qué pasó antes de la náusea?', respuestas: [
          { cuando: 'Un viaje', hacer: 'Pensar en histamina: un antihistamínico, si no hay contraindicación.', tono: 'bien' },
          { cuando: 'Algo que comió, con diarrea', hacer: 'Hidratar primero y buscar señales de alarma.', tono: 'normal' },
          { cuando: 'Un medicamento nuevo', hacer: 'Avisar a quien lo formuló; puede bastar con cambiarlo.', tono: 'alerta' },
        ] },
      ],
      fuente: 'Elaborado con la guía ACG de 2022 y Zhong et al., 2021.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: 'Más de 10 %',
      titulo: 'La cifra que define un estómago lento',
      texto: 'Si a las cuatro horas de una comida sólida queda más del 10 % en el estómago, el vaciamiento está retrasado [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una gammagrafía muestra que, cuatro horas después de comer, queda el 24 % de la comida en el estómago. La endoscopia no encontró obstrucción. ¿Qué describe mejor el resultado?',
      opciones: [
        { texto: 'Un estómago normal, porque ya salió la mayor parte', correcta: false, retro: 'Salió la mayor parte, pero el corte es estricto: más de 10 % a las cuatro horas ya cuenta como retraso.' },
        { texto: 'Una gastroparesia, con las dos condiciones cumplidas', correcta: true, retro: 'Eso es. El vaciamiento está lento y nada tapa la salida. Las dos condiciones hacen falta.' },
        { texto: 'Una obstrucción que la endoscopia no alcanzó a ver', correcta: false, retro: 'La endoscopia revisó justamente la salida. Sin otros signos de obstrucción, lo que falla es el movimiento.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien vomita solo cuando va en lancha. ¿Qué receptor conviene bloquear?',
      opciones: [
        { texto: 'El de histamina, H1', correcta: true, retro: 'Correcto. El movimiento entra por el oído interno y usa histamina. Por eso sirven los antihistamínicos que dan sueño.' },
        { texto: 'El de serotonina, 5-HT3', correcta: false, retro: 'La serotonina intestinal avisa cuando algo irrita la mucosa. Una ola no irrita el intestino.' },
        { texto: 'El de sustancia P, NK1', correcta: false, retro: 'Ese bloqueo se reserva sobre todo para la quimioterapia. El mareo viaja por otro camino.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Conoce el antihistamínico de los viajes',
      texto: 'Revisa la dosis, la edad mínima y las precauciones del dimenhidrinato antes de la próxima temporada de vacaciones.',
      boton: 'Ver la ficha del dimenhidrinato', ruta: '/vademecum/dimenhidrinato',
    },
    {
      titulo: 'Practica con un caso de náuseas y vómito',
      texto: 'Interroga, descarta señales de alarma y decide qué camino está activo en una persona con más de un motivo para vomitar.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/nauseas-y-vomito',
    },
  ],
  ejemploResuelto: {
    titulo: 'Seguir la señal desde el síntoma hasta el receptor',
    enunciado: 'Teresa tiene 58 años y cuida un vivero. Empezó tramadol hace tres días por una lumbalgia. Desde ayer tiene náuseas casi todo el día y vomitó dos veces, poco después de comer. No tiene fiebre ni diarrea, expulsa gases y su barriga está blanda. Pide «lo del mareo», que le sirvió en un viaje.',
    pasos: [
      { titulo: 'Descarta lo que tapa', accion: 'Expulsa gases y la barriga está blanda. No hay datos de obstrucción.', porque: 'Es la primera pregunta porque, si algo estuviera tapado, todo lo demás se detiene.' },
      { titulo: 'Mira qué cambió', accion: 'Lo único nuevo es el tramadol, y las náuseas empezaron a los dos días.', porque: 'Un síntoma que aparece justo después de un fármaco nuevo obliga a pensar en ese fármaco.' },
      { titulo: 'Busca la entrada', accion: 'El opioide llega por la sangre al área postrema y, además, frena el estómago.', porque: 'Los opioides provocan vómito por las dos vías [5]. No pasa por el oído interno.' },
      { titulo: 'Compara con lo que pide', accion: 'El antihistamínico del viaje cierra la puerta del movimiento, que no es la de Teresa. Además suma sueño al tramadol.', porque: 'Que le sirviera antes no dice nada sobre hoy: el síntoma es igual, el camino no.' },
      { titulo: 'Propón', accion: 'Llamas a quien formuló: «Lumbalgia, tramadol hace tres días, náuseas y dos vómitos desde ayer. ¿Cambiamos el analgésico?».', porque: 'Quitar la causa suele ser mejor que agregar otro fármaco encima.' },
    ],
    conclusion: 'Teresa no necesitaba otro medicamento, sino revisar el que acababa de empezar. La pregunta que lo resolvió fue «¿qué cambió?».',
  },
  practica: {
    titulo: 'El turno de la noche en la clínica', objetivo: [2, 3, 4],
    enunciado: 'Trabajas en una clínica de Neiva y te consultan por dos personas. Rubiela, de 34 años, recibió hoy una quimioterapia y vomitó a las tres horas. Don Isaías, de 71, tiene la barriga cada vez más grande, vomita sin parar y lleva dos días sin expulsar gases ni hacer deposición; alguien propone ponerle metoclopramida «para que se le mueva el intestino».',
    preguntas: [
      '¿Por dónde entró la señal en Rubiela y qué receptor domina en esas primeras horas?',
      '¿Qué te preocupa de don Isaías?',
      '¿Qué respondes a la propuesta de la metoclopramida?',
    ],
    pistas: [
      'La quimioterapia irrita la mucosa del intestino. Recuerda qué guardan allí ciertas células.',
      'Junta los tres datos de don Isaías: barriga, vómito y ausencia de gases.',
      'Un procinético empuja. Pregúntate hacia dónde, si la salida está cerrada.',
    ],
    solucion: [
      'En Rubiela, las células de la mucosa sueltan serotonina y avisan por el nervio vago. En la primera fase domina el receptor 5-HT3, y por eso se usa un fármaco como el ondansetrón.',
      'Don Isaías tiene datos de una obstrucción intestinal. Mientras no se descarte, no se puede hablar de un intestino lento.',
      'Respondes que un procinético no abre un paso cerrado y puede empeorar las cosas. Lo que necesita es valoración médica y una imagen, ya.',
    ],
  },
  caso: {
    titulo: 'La pastilla que le funcionó a la vecina', objetivo: [2, 4],
    contexto: 'Maruja tiene 63 años, diabetes desde hace dieciocho y una panadería en Ipiales. Hace dos meses se llena con tres cucharadas y, varias veces por semana, vomita comida que reconoce de horas antes. Expulsa gases y no tiene dolor fuerte. Ha bajado de peso. Su vecina le recomendó un remedio para el mareo de los viajes y viene a comprarlo.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes el antihistamínico y le pides que vuelva si no mejora', correcta: false, retro: 'Ese fármaco cierra la puerta del movimiento. A Maruja la comida se le está quedando, y dos meses con pérdida de peso no dan espera.' },
      { texto: 'Le recomiendas metoclopramida, que empuja la comida', correcta: false, retro: 'Podría llegar a necesitarla, pero antes hay que comprobar que nada tapa la salida y medir el riesgo. Esa decisión no se toma en el mostrador.' },
      { texto: 'La remites con una nota: posible vaciamiento lento, por estudiar', correcta: true, retro: 'Correcto. Vómito tardío de comida, llenura precoz y años de diabetes sugieren gastroparesia. La pérdida de peso obliga a no demorarse.' },
      { texto: 'Le dices que es la diabetes y que coma en porciones más pequeñas', correcta: false, retro: 'Comer menos puede aliviar, pero deja sin estudiar una pérdida de peso y una posible obstrucción.' },
    ],
  },
  errores: [
    { error: 'Pensar que todo vómito nace en el estómago.', correccion: 'La orden sale del tallo cerebral, que suma señales de la sangre, el intestino, el oído y la mente.' },
    { error: 'Dar el mismo antiemético a todo el mundo porque «es para el vómito».', correccion: 'Cada familia cierra una puerta. Primero se averigua por dónde entró la señal.' },
    { error: 'Usar un procinético cuando no hay gases ni deposición y la barriga está dura.', correccion: 'Puede haber una obstrucción. Se remite de inmediato y no se empuja.' },
    { error: 'Dar por hecha una gastroparesia porque la persona tiene diabetes y vomita.', correccion: 'Hace falta demostrar que el vaciamiento está lento y que nada tapa la salida.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hacen las células de Cajal?', respuesta: 'Marcan el ritmo: producen las ondas eléctricas lentas que organizan las contracciones del estómago y del intestino.' },
    { objetivo: 2, pregunta: 'Nombra las cuatro entradas de la señal del vómito.', respuesta: 'La sangre, por el área postrema; el tubo digestivo, por el nervio vago; el oído interno, por el movimiento; y la corteza, por olores, miedo o recuerdos.' },
    { objetivo: 3, pregunta: '¿Sobre qué receptor actúa el ondansetrón? ¿Y la metoclopramida?', respuesta: 'El ondansetrón bloquea el de serotonina 5-HT3. La metoclopramida bloquea sobre todo el de dopamina D2, y en parte el 5-HT3.' },
    { objetivo: 4, pregunta: '¿Qué diferencia hay entre un antiemético y un procinético?', respuesta: 'El antiemético calla una señal. El procinético empuja el contenido, y solo tiene sentido si la salida está libre.' },
    { objetivo: 4, pregunta: '¿Qué dos condiciones definen la gastroparesia?', respuesta: 'Un vaciamiento lento demostrado con una prueba y la ausencia de una obstrucción mecánica.' },
  ],
  resumen: [
    'Las células de Cajal marcan el ritmo del tubo digestivo; cuando faltan o fallan, el estómago puede vaciarse mal.',
    'El vómito se organiza en el tallo cerebral con señales de la sangre, el intestino, el oído interno y la corteza.',
    'Serotonina 5-HT3, dopamina D2, histamina H1, acetilcolina M1 y sustancia P son las puertas que cierran los antieméticos.',
    'Un procinético empuja: antes de usarlo hay que descartar una obstrucción.',
    'Los opioides provocan vómito por dos vías y frenan el estómago: siempre pregunta por ellos.',
  ],
  referencias: [FOONG, PASRICHA, ACGGP, MANDARINO, ZHONG],
  keywords: ['motilidad gastrointestinal', 'vómito', 'náuseas', 'células de Cajal', 'área postrema', 'antieméticos', 'procinéticos', 'gastroparesia'],
};
