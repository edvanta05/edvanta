/**
 * El caso de Tibaduiza es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: Plaza 2016 (validación del TAI, con sus doce preguntas y
 *     sus puntos de corte), Valladales-Restrepo 2023 y recomendaciones de GOLD
 *     2026 para atención primaria (Agustí 2026).
 * Solo resumen: Plaza 2021, Vestbo 2009, Engelkes 2015, Normansell 2017,
 *   Foster 2014, van de Hei 2025 (ACCEPTANCE), Hale 2023 (INCA Sun) y Jia 2020.
 * De Qureshi 2025 y Levy 2024 se usan las figuras y lo que dicen del aparato.
 *
 * Diferencias entre fuentes: en la misma gente, el cuestionario encontró 58 %
 * de no adherentes y las entregas de la farmacia, 29 % (Plaza 2021). El TAI y el
 * registro electrónico se parecen poco (correlación de 0,29). La clase enseña a
 * usar dos medidas y a no tratar ninguna como la verdad. Vestbo encontró menos
 * muertes en quienes usaban bien el inhalador aunque fuera placebo: es una
 * asociación, y la clase lo dice.
 *
 * Cálculos propios: puntaje de Tibaduiza: preguntas 1 a 5 = 3 + 4 + 1 + 5 + 5 =
 * 18; preguntas 6 a 10 = 3 + 4 + 2 + 5 + 5 = 19; total 37 de 50. Entregas: 4
 * envases de 30 días en 360 días = 33 %. Práctica: 4+4+5+4+5 = 22; 5×5 = 25;
 * total 47; 10 de 12 envases = 83 %.
 */
import { PLAZA_TAI, GOLD_AP, PLAZA_RETIROS, VESTBO, ENGELKES, COLOMBIA_EPOC, FOSTER, NORMANSELL, ACCEPTANCE, INCA_SUN, JIA } from './fuentes.mjs';

export default {
  titulo: 'Adherencia al tratamiento inhalado: medición e intervenciones del QF',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: '¿Alguna vez dejaste un antibiótico a la mitad porque ya te sentías bien? Entonces ya sabes de qué trata esta clase. Recibe la bienvenida a una conversación difícil del Curso de Farmacoterapia del Asma y la EPOC: la de alguien que no está usando su inhalador y no sabe cómo decirlo. Aquí no hay regaños. Hay preguntas bien hechas, dos o tres números y un acuerdo.' },
  objetivo: 'El objetivo de esta clase es que sepas preguntar por el uso del inhalador sin que la persona se sienta juzgada, que puedas medirlo con un cuestionario y con las entregas, y que escojas una ayuda distinta según la razón por la que no lo usa.',
  gancho: {
    titulo: 'El hombre que nunca llegaba tarde',
    texto: 'En Monguí, la gente pone el reloj con las campanas de Tibaduiza. Es el sacristán. En cuarenta años no ha fallado un toque de seis de la mañana. Tiene setenta años, fue fumador y le diagnosticaron EPOC. Usa un inhalador de polvo, una vez al día. Hoy viene por el cuarto envase del año, y ya es diciembre. Cada envase trae treinta dosis. Cuando se lo dices, se le va el color. «¿Cuatro no más? Pero si yo soy muy cumplido».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica conversa con una persona en un consultorio de farmacia.',
      pie: 'Una conversación sobre adherencia necesita dos sillas y un poco de privacidad. En la fila, casi nadie cuenta la verdad.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/sensor-electronico-para-inhalador.webp', ancho: 664, alto: 825,
      alt: 'Un aerosol con una funda electrónica de color lila que lo rodea y se comunica con el celular.',
      pie: 'Un sensor que se le pone encima a un aerosol común. Anota cada disparo con su hora, suena si se olvida una dosis y manda los datos al celular. Lo probaron niños con asma en el Reino Unido. Varias familias contaron que a veces no contaba bien. La foto muestra un aparato, no un resultado.',
      credito: { fuente: 'Qureshi I, Gogoi M, Pareek M, et al. Digit Health. 2025;11:20552076251378435, figura 1', url: 'https://doi.org/10.1177/20552076251378435', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/inhalador-con-modulo-electronico.webp', ancho: 675, alto: 776,
      alt: 'Inhalador rojo y blanco de polvo seco y, al lado, las piezas de su módulo electrónico: tapa con código, circuito, pila y sensor.',
      pie: 'Un inhalador de salbutamol en polvo con el registro electrónico por dentro. A la derecha, las piezas: una tapa con código, el circuito y la pila. Este mide además con cuánta fuerza se aspira. Se usó en un estudio de Estados Unidos. No sabemos si se consigue en Colombia.',
      credito: { fuente: 'Levy ML, Kocks JWH, Bosnic-Anticevich S, et al. NPJ Prim Care Respir Med. 2024;34:23, figura 1', url: 'https://doi.org/10.1038/s41533-024-00382-x', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en algo que dejaste de hacer aunque sabías que te convenía. ¿Fue por olvido, por decisión o porque no te salía?',
      respuesta: 'Esas tres respuestas existen también con los inhaladores. Se parecen por fuera y cada una se arregla de otra manera.',
    },
    {
      pregunta: 'Si alguien te pregunta en público «¿se está tomando los remedios?», ¿qué contestas?',
      respuesta: 'Casi todos contestamos que sí. La respuesta depende menos de la honestidad que de cómo y dónde se pregunta.',
    },
  ],
  objetivos: [
    'Distinguir la falta de adherencia errática, la deliberada y la inconsciente.',
    'Aplicar e interpretar un cuestionario de adherencia a inhaladores.',
    'Comparar lo que la persona cuenta con lo que muestran las entregas.',
    'Escoger una intervención según la razón, y decir cuánto se puede esperar de ella.',
  ],
  conceptos: [
    { icono: 'Shuffle', termino: 'Adherencia errática', definicion: 'La persona quiere usarlo y se le pasa: olvidos, viajes, cambios de rutina [1].' },
    { icono: 'Hand', termino: 'Falta de adherencia deliberada', definicion: 'La persona decide no usarlo, o usar menos. Suele haber miedo, costo o la idea de que no sirve [1].' },
    { icono: 'Eye', termino: 'Falta de adherencia inconsciente', definicion: 'La persona cree que cumple. No recuerda la pauta o usa mal el aparato [1].' },
    { icono: 'ClipboardList', termino: 'TAI', definicion: 'Test de Adhesión a los Inhaladores. Diez preguntas para la persona y dos para el profesional. Se hizo en España, con mil nueve personas [1].' },
    { icono: 'Package', termino: 'Entregas de la farmacia', definicion: 'Los envases que alguien retiró, comparados con los que debía retirar. Dicen qué salió de la farmacia, no qué entró al pulmón.' },
  ],
  mapa: {
    centro: '¿Por qué no sonó la campana?',
    ramas: [
      { titulo: 'Se olvidó', icono: 'Shuffle', nodos: ['Unirlo a una costumbre', 'Recordatorios', 'Menos dosis al día'] },
      { titulo: 'Decidió que no', icono: 'Hand', nodos: ['Preguntar el motivo', 'Hablar del miedo', 'Resolver el costo'] },
      { titulo: 'Creyó que sí', icono: 'Eye', nodos: ['Ver la técnica', 'Repasar la pauta'] },
      { titulo: 'Cómo se mide', icono: 'ClipboardList', nodos: ['Cuestionario', 'Entregas', 'Sensor electrónico'] },
      { titulo: 'Qué esperar', icono: 'Target', nodos: ['Mejor uso, probable', 'Menos crisis, posible', 'El efecto se gasta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Tres silencios que suenan igual',
      parrafos: [
        'Le ofreces el consultorio pequeño, lejos de la fila. Tibaduiza se sienta en el borde de la silla. Está avergonzado, y con vergüenza nadie cuenta nada. Empiezas por su terreno. «Si un día no suena la campana de las seis, ¿qué pudo pasar?».',
        'Lo piensa en serio. «Que el sacristán se quedó dormido. Que el padre mandó no tocarla. O que la tocaron y el badajo estaba suelto. Desde la plaza se oye lo mismo: nada».',
        'Es la mejor explicación de la adherencia que vas a oír este año. Quienes la estudian separan esos tres silencios. **A veces se olvida. A veces se decide. A veces se cree haberlo hecho, y no.** Se llaman errática, deliberada e inconsciente [1].',
        'Importa distinguirlos porque ningún remedio sirve para los tres. Un despertador no convence a quien tiene miedo. Una charla sobre los beneficios no le arregla la técnica a nadie. Y muchas veces los tres viven juntos en la misma persona.',
      ],
    },
    {
      titulo: 'Preguntar sin que suene a examen',
      parrafos: [
        '«A casi todo el mundo se le pasan dosis», le dices. «En una semana cualquiera, ¿a usted cuántas?». Con esa entrada, decir la verdad deja de ser una confesión.',
        'Para no improvisar existe el TAI, que GOLD menciona por su nombre [2]. Son diez preguntas cortas. Cada respuesta vale de uno a cinco, y cinco es lo mejor. Las primeras cinco buscan el olvido: si se le pasa, si lo deja cuando se siente bien, en vacaciones, cuando está triste. Las otras cinco buscan la decisión: miedo a los efectos, pensar que no sirve, estorbo en el trabajo, dificultad para pagarlo.',
        'El puntaje se lee fácil. **Cincuenta es buena adherencia. De cuarenta y seis a cuarenta y nueve, intermedia. Cuarenta y cinco o menos, mala** [1]. Es exigente: basta una respuesta tibia para perder el cincuenta.',
        'Faltan dos preguntas, y esas las contestas tú mirando. ¿Recuerda cuánto y cuándo le toca? ¿Lo usa sin errores graves? Si alguna falla, hay un silencio de los inconscientes [1].',
        'Tibaduiza suma treinta y siete. En la pregunta por los días en que se siente bien contesta: «Ahí no me lo pongo. ¿Para qué, si estoy bien?». Y en la del miedo, baja la voz. En la hoja de la caja leyó algo sobre el corazón.',
      ],
    },
    {
      titulo: 'Ni el papel ni la palabra dicen toda la verdad',
      parrafos: [
        'Ahora comparas. Retiró cuatro envases de treinta días en casi un año. Alcanza para una tercera parte del tiempo. Su puntaje y sus entregas cuentan la misma historia, y eso da confianza.',
        'No siempre coinciden. Otro grupo usó las dos medidas con ochocientas dieciséis personas. El cuestionario encontró problemas en cincuenta y ocho de cada cien. Las entregas, **solo en veintinueve** [3]. ¿Quién mintió? Nadie. Alguien puede retirar cada mes y guardar las cajas en un armario. Juntas, las dos medidas descubrieron más que cualquiera sola.',
        'También hay sensores que anotan cada disparo con su hora. Son lo más cercano a un testigo. Pero cuando se compararon con el TAI, el parecido fue débil [1]. Y el sensor no sabe si la persona aspiró bien, o si disparó al aire.',
        'La salida es sencilla. **Se usan dos medidas, y se conversa sobre la diferencia.** «Aquí me aparecen cuatro envases. Ayúdeme a entender». Es una pregunta, y no una trampa.',
      ],
    },
    {
      titulo: 'Cuánto pesa un inhalador guardado',
      parrafos: [
        '¿Vale la pena tanto cuidado? En un ensayo con más de seis mil personas con EPOC siguieron tres años a quienes usaban bien el inhalador y a quienes no. De los primeros murió uno de cada nueve. De los segundos, **uno de cada cuatro** [4].',
        'Antes de repetir esa frase, mira la letra pequeña. La diferencia aparecía incluso en quienes recibían un inhalador sin medicamento. Es decir, usar bien el inhalador también delata otras cosas: quién se cuida, quién tiene compañía, quién no está tan enfermo. Es una asociación fuerte. No prueba que cada inhalación haya salvado esas vidas. Los autores piden estudiarlo más.',
        'En el asma, al revisar veintitrés estudios, la buena adherencia se acompañó de menos crisis graves en los trabajos de mejor calidad [5].',
        'En Colombia, de quinientas personas con EPOC, cuarenta y tres de cada cien no llegaban al puntaje de buena adherencia. No hubo diferencia entre un aparato y otro. A quienes un especialista había enseñado a usarlo les iba mejor [6]. Guárdate ese dato. Enseñar también es una intervención de adherencia.',
      ],
    },
    {
      titulo: 'A cada silencio, su remedio',
      parrafos: [
        '**Si se olvida**, se cuelga de algo que ya ocurre. No hay que crear una costumbre nueva, sino subirse a una vieja: el café, los dientes, la campana. Ayudan los recordatorios. En un ensayo, un sensor que sonaba subió el uso de cuarenta y seis a setenta y tres de cada cien dosis. Las crisis graves también bajaron, aunque esa diferencia perdió fuerza al corregir los datos [7].',
        '**Si decidió que no**, se pregunta el motivo y se calla uno un momento. Si es miedo, se habla del miedo con datos. Si es plata, se busca otra presentación o se arregla la entrega. Si cree que no sirve, se le explica qué debía esperar. Un inhalador de mantenimiento no se siente. Trabaja en lo que no pasa.',
        '**Si cree que lo hace bien**, se mira la técnica y se escribe la pauta en letra grande.',
        '¿Cuánto se logra? Sé franco también aquí. Al reunir treinta y nueve ensayos en asma, la educación subió la adherencia veinte puntos, con pruebas débiles. Pero ese mejor uso **no siempre se notó en las crisis ni en los síntomas** [8]. Además el efecto se gasta: en otro ensayo, un inhalador digital subió el uso al comienzo y al año esa diferencia casi había desaparecido, aunque el asma seguía algo mejor controlada [9].',
        'Donde más se ve la ganancia es en lo que se evita. En clínicas de asma grave, mirar un registro electrónico de uso antes de aumentar el tratamiento hizo que lo aumentaran en catorce de cada cien personas, en vez de treinta y dos [10]. Y los programas dirigidos por farmacéuticos mejoraron la adherencia, con resultados más claros en la EPOC que en el asma [11].',
      ],
    },
    {
      titulo: 'Tocar la campana aunque el pueblo esté despierto',
      parrafos: [
        'Vuelves con él. Primero el miedo. Le explicas lo que la hoja quería decir, qué señales sí debe contar y que su corazón está siendo vigilado por su médico. Se afloja en la silla.',
        'Después, la idea de fondo. «Usted toca a las seis aunque nadie esté dormido, ¿cierto?». Asiente. «El inhalador es igual. Se toca todos los días, para que el día malo no llegue». Se queda quieto. Nadie se lo había dicho así.',
        'Por último, le pides que te muestre cómo lo usa. Carga bien, bota el aire y aspira corto, como quien no quiere molestar. Badajo suelto. Lo practican hasta que suena.',
        'El acuerdo cabe en una línea: **una inhalación al bajar de la torre, después del toque de las seis**. El inhalador va a vivir en la sacristía, al lado de las llaves. Se verán en un mes, y tú le vas a mandar a su médico lo que encontraron, porque quizá iba a formularle algo más fuerte.',
        'GOLD pide revisar esto en cada encuentro, y también sirve para escribirle a la persona un plan a su medida [2]. El suyo está pegado en la puerta de la torre, con cinta y en mayúsculas.',
        'En enero trae el envase vacío, a tiempo. No dice nada. Mira el reloj de la pared, lo compara con el suyo y te informa, muy serio, que el tuyo está atrasado dos minutos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'El cuestionario de Tibaduiza',
      alt: 'Tabla con los tres grupos de preguntas del cuestionario TAI, lo que buscan, cómo se interpretan y el resultado de Tibaduiza.',
      columnas: ['Preguntas', 'Qué buscan', 'Señal de alarma', 'Su resultado'],
      filas: [
        ['1 a 5', 'Olvidos y descuidos', '24 puntos o menos', '18 de 25: lo deja si se siente bien'],
        ['6 a 10', 'Decisiones: miedo, utilidad, trabajo, dinero', '24 puntos o menos', '19 de 25: miedo y menos dosis'],
        ['11 y 12, las mira el QF', 'Si recuerda la pauta y si lo usa bien', 'Un «no» en cualquiera', 'La recuerda; aspira corto'],
        ['Total, 1 a 10', 'Adherencia', '45 o menos es mala', '37 de 50'],
      ],
      nota: 'Tibaduiza tiene los tres patrones a la vez. Es frecuente, y por eso el acuerdo tuvo tres partes.',
      fuente: 'Puntos de corte de Plaza et al., 2016 [1]. El puntaje es del caso.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'La misma gente, medida de tres formas',
      alt: 'Gráfico de barras: el cuestionario encontró 58,1 % de no adherentes, las entregas 28,6 % y las dos medidas juntas 64,6 %.',
      eje: 'Porcentaje con mala adherencia, de 816 personas',
      barras: [
        { etiqueta: 'Según las entregas', valor: 28.6, rotulo: '28,6 %', tono: 'normal' },
        { etiqueta: 'Según el cuestionario', valor: 58.1, rotulo: '58,1 %', tono: 'alerta' },
        { etiqueta: 'Con una u otra', valor: 64.6, rotulo: '64,6 %', tono: 'alto' },
      ],
      nota: 'Asma o EPOC. Mala adherencia: menos de 50 puntos en el cuestionario o menos del 80 % de las entregas en seis meses.',
      fuente: 'Plaza et al., 2021 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'De la razón a la ayuda',
      alt: 'Flujo de tres preguntas para escoger la ayuda: si recuerda la pauta y lo usa bien, si decide no usarlo y si se le olvida.',
      preguntas: [
        { pregunta: '¿Recuerda la pauta y lo usa bien?', respuestas: [
          { cuando: 'No', hacer: 'Enseñar, escribir la pauta en grande y volver a mirar.', sigue: true, tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Pregunta por los motivos.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Hay días en que decide no usarlo?', respuestas: [
          { cuando: 'Sí, por miedo', hacer: 'Hablar del efecto que teme. Si lo está sufriendo, avisar a quien formula.', sigue: true, tono: 'alerta' },
          { cuando: 'Sí, por dinero o entregas', hacer: 'Buscar otra presentación o resolver la entrega.', sigue: true, tono: 'alerta' },
          { cuando: 'Sí, porque no lo siente', hacer: 'Explicar qué hace el mantenimiento y qué se espera.', sigue: true, tono: 'alerta' },
          { cuando: 'No', hacer: 'Queda el olvido.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Se le olvida?', respuestas: [
          { cuando: 'Sí', hacer: 'Unirlo a una costumbre, recordatorio y la pauta más simple posible.', tono: 'normal' },
          { cuando: 'No', hacer: 'Mantener, felicitar y fijar la próxima fecha.', tono: 'bien' },
        ] },
      ],
      nota: 'Las tres preguntas se hacen siempre. Encontrar una razón no descarta las otras.',
      fuente: 'Elaborado con los tres patrones de Plaza et al. [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Asociado no quiere decir causado',
      texto: 'Quienes usaban bien el inhalador murieron menos, aunque el inhalador no tuviera medicamento [4]. Al hablar con una persona, no le digas «si no lo usa, se muere». Dile lo que sí se sabe: que quienes lo usan bien se hospitalizan menos.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer dejó su inhalador porque le contaron que «eso engorda». ¿Qué clase de silencio es?',
      opciones: [
        { texto: 'Errático, porque a veces sí lo usa', correcta: false, retro: 'No lo olvidó. Lo decidió por una razón que se puede conversar.' },
        { texto: 'Inconsciente, porque está mal informada', correcta: false, retro: 'El inconsciente cree que cumple. Ella sabe que no lo está usando.' },
        { texto: 'Deliberado, porque decidió no usarlo', correcta: true, retro: 'Correcto. Se empieza por preguntarle qué ha oído y qué le preocupa. Un recordatorio aquí no serviría de nada.' },
      ],
    },
    {
      despuesDe: 3, objetivo: [2, 3],
      pregunta: 'Alguien saca 41 puntos en el TAI y retiró todos los envases del año. ¿Qué haces?',
      opciones: [
        { texto: 'Creerles a las entregas, que son un dato objetivo', correcta: false, retro: 'Los envases salieron de la farmacia. No sabemos si salieron del armario.' },
        { texto: 'Preguntarle por la diferencia, sin acusar', correcta: true, retro: 'Eso es. Quizá se le acumulan, los comparte o los guarda por si faltan. Solo esa persona lo sabe.' },
        { texto: 'Repetir el cuestionario hasta que coincida', correcta: false, retro: 'Aprendería a contestar lo que quieres oír.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Vas a proponer un sensor con recordatorio. ¿Qué expectativa es la honesta?',
      opciones: [
        { texto: 'Que aumente el uso, y que haya que reforzarlo con el tiempo', correcta: true, retro: 'Correcto. El uso sube al comienzo y la ventaja se va gastando. Por eso se combina con citas.' },
        { texto: 'Que las crisis desaparezcan mientras el sensor esté puesto', correcta: false, retro: 'Ningún estudio mostró eso. El efecto en las crisis fue incierto.' },
        { texto: 'Que sirva igual para el olvido, el miedo y la mala técnica', correcta: false, retro: 'Recuerda. No conversa ni enseña a aspirar.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'Entrena la conversación',
      texto: 'Haz las diez preguntas del cuestionario a alguien que use un medicamento todos los días. Después resuelve el examen de atención farmacéutica.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
    {
      titulo: 'Un caso con entregas incompletas',
      texto: 'Entra al caso de EPOC y escribe qué dos medidas de adherencia usarías antes de tocar el tratamiento.',
      boton: 'Ir al caso de EPOC', ruta: '/casos-clinicos/epoc',
    },
  ],
  ejemploResuelto: {
    titulo: 'La que retira todo a tiempo',
    enunciado: 'Una auxiliar de enfermería de 29 años tiene asma y usa budesonida con formoterol dos veces al día. Retiró doce envases de doce. Se despierta ahogada tres noches por semana. En el TAI obtiene 25 en las primeras cinco preguntas y 21 en las otras. En la del miedo marcó «casi siempre». Usa bien el aparato.',
    pasos: [
      { titulo: 'Suma', accion: '25 más 21 son 46 puntos: adherencia intermedia.', porque: 'El corte de buena adherencia es 50 [1].' },
      { titulo: 'Localiza el silencio', accion: 'No hay olvido: 25 de 25. Las cinco de decisión quedan en 21.', porque: 'Con 24 o menos en ese grupo, el patrón es deliberado [1].' },
      { titulo: 'Compara', accion: 'Doce de doce no cuadra con 46 puntos. Le preguntas: «¿Le están sobrando?». Tiene cinco sin abrir.', porque: 'Las entregas dicen lo que salió. La pregunta descubre lo que se quedó guardado.' },
      { titulo: 'Escucha el motivo', accion: 'Está buscando un embarazo y teme hacerle daño al bebé.', porque: 'Ningún puntaje iba a decir eso. Era la razón de todo.' },
      { titulo: 'Escoge la ayuda', accion: 'No propones recordatorios. Le dices que no lo suspenda por su cuenta y llamas hoy a quien la trata para hablar de asma y embarazo.', porque: 'El miedo se atiende con información y con quien formula. Y sigue despertándose ahogada: no puede esperar un mes.' },
    ],
    conclusion: 'Con solo las entregas parecía perfecta. Con el puntaje, regular. La conversación mostró a una mujer asustada que necesitaba una respuesta ese mismo día.',
  },
  practica: {
    titulo: 'Dos hermanos, un mismo inhalador', objetivo: [1, 2, 3, 4],
    enunciado: 'Dos hermanos de Sáchica tienen EPOC y el mismo inhalador diario. Efraín: preguntas 1 a 5, con 4, 4, 5, 4 y 5 puntos; preguntas 6 a 10, todas en 5; técnica correcta; retiró 10 de 12 envases. Abelardo: 50 puntos de 50; retiró 12 de 12; sopla dentro del aparato y cree que le toca «uno cuando se acuerde».',
    preguntas: [
      '¿Cuánto suma cada uno y cómo se interpreta?',
      '¿Qué patrón tiene cada hermano?',
      '¿Qué le propones a cada uno?',
    ],
    pistas: [
      'Suma por grupos de cinco antes de sumar todo.',
      'Uno de los dos no sabe que tiene un problema.',
      'Un 50 perfecto no libra de las dos preguntas que miras tú.',
    ],
    solucion: [
      'Efraín: 22 más 25 son 47, adherencia intermedia. Sus entregas son 10 de 12, un 83 %. Abelardo: 50, buena según él, con entregas completas.',
      'Efraín tiene un patrón errático: 22 puntos en las cinco primeras. Abelardo, uno inconsciente: falla las dos preguntas del profesional.',
      'Efraín: colgar la dosis de algo que haga todos los días y un recordatorio. Con eso puede bastar.',
      'Abelardo es el que más preocupa, aunque su puntaje sea perfecto. Hay que enseñarle a no soplar adentro, escribirle «uno todos los días» y volver a verlo en dos semanas.',
    ],
  },
  caso: {
    titulo: 'La hija que lo cuenta delante de él', objetivo: 4,
    contexto: 'Un hombre de 74 años con EPOC te mira al piso mientras su hija dice: «Dígale usted, porque a mí no me hace caso. Se gasta la plata del inhalador en la lotería». Retiró tres envases de doce.',
    pregunta: '¿Cómo sigues?',
    opciones: [
      { texto: 'Le explicas con firmeza el riesgo de una crisis, para que entienda delante de ella', correcta: false, retro: 'Le sumas una segunda autoridad en su contra. Hoy dirá que sí, y mañana hará lo mismo.' },
      { texto: 'Le pides unos minutos a solas y le preguntas a él qué ha sido lo más difícil', correcta: true, retro: 'Correcto. Quizá sea la plata, quizá no lo siente, quizá quiere decidir algo por sí mismo. Después, si él quiere, entra la hija al acuerdo.' },
      { texto: 'Le entregas el inhalador a la hija para que se encargue de dárselo cada mañana', correcta: false, retro: 'Puede ser útil si él lo pide. Impuesto, se vuelve otra pelea y el motivo sigue sin conocerse.' },
    ],
  },
  errores: [
    { error: 'Preguntar «¿se lo está aplicando juicioso?».', correccion: 'La pregunta trae la respuesta adentro. Mejor: «En una semana cualquiera, ¿cuántas se le pasan?».' },
    { error: 'Tratar las entregas como prueba de uso.', correccion: 'En la misma gente, las entregas encontraron la mitad de los problemas que el cuestionario [3]. Se usan las dos.' },
    { error: 'Ofrecer recordatorios a todo el mundo.', correccion: 'Sirven para el olvido. El miedo, el costo y la mala técnica piden otra cosa.' },
    { error: 'Prometer que con buena adherencia no habrá más crisis.', correccion: 'El mejor uso no siempre se tradujo en menos crisis en los ensayos [8]. Se ofrece como lo que es: algo que ayuda.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los tres patrones de falta de adherencia?', respuesta: 'Errático, cuando se olvida. Deliberado, cuando se decide. Inconsciente, cuando se cree cumplir y no es así.' },
    { objetivo: 2, pregunta: 'En el TAI, ¿qué significan 50, 47 y 40 puntos?', respuesta: 'Buena, intermedia y mala adherencia, en ese orden.' },
    { objetivo: 2, pregunta: '¿Para qué sirven las preguntas 11 y 12?', respuesta: 'Para que el profesional compruebe si la persona recuerda la pauta y usa bien el aparato.' },
    { objetivo: 3, pregunta: '¿Por qué conviene combinar el cuestionario con las entregas?', respuesta: 'Porque cada uno encuentra a personas que el otro no ve. Juntos descubren más.' },
    { objetivo: 4, pregunta: 'Alguien deja el inhalador cuando se siente bien. ¿Qué le explicas?', respuesta: 'Que el mantenimiento actúa en lo que evita. Estar bien es la señal de que está funcionando.' },
    { objetivo: 4, pregunta: '¿Qué pasó con el inhalador digital al cabo de un año?', respuesta: 'El uso había subido al comienzo, y la diferencia con el otro grupo casi había desaparecido.' },
  ],
  resumen: [
    'La falta de adherencia tiene tres caras: se olvida, se decide o no se nota. Pueden estar juntas.',
    'El TAI usa diez preguntas para la persona y dos para el profesional. Cincuenta es bueno; cuarenta y cinco o menos, malo.',
    'El cuestionario y las entregas ven cosas distintas. Se usan los dos y se conversa sobre la diferencia.',
    'A cada razón, su ayuda: costumbre y recordatorio, conversación, o enseñanza.',
    'Mejorar el uso es posible. El efecto se gasta y no siempre se nota en las crisis, así que se sostiene con citas.',
  ],
  referencias: [PLAZA_TAI, GOLD_AP, PLAZA_RETIROS, VESTBO, ENGELKES, COLOMBIA_EPOC, FOSTER, NORMANSELL, ACCEPTANCE, INCA_SUN, JIA],
  keywords: ['adherencia a inhaladores', 'test TAI', 'adherencia errática', 'adherencia deliberada', 'registro de dispensación', 'inhaladores digitales', 'intervención farmacéutica en EPOC', 'entrevista de adherencia'],
};
