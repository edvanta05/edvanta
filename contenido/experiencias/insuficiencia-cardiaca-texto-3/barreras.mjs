/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (recoge la guía ESC de
 *     2026), Gori 2026 (tabla de barreras), Pandey 2026 y los casos de Brahmbhatt
 *     2026 y Bettinotti 2026 (imágenes).
 *   Solo el resumen: McAlister 2009 y Ko 2002.
 *
 * NO se pudo abrir la guía ESC de 2026.
 *
 * Diferencias entre fuentes. Orden ante la hipotensión con síntomas: Gori empieza
 * por el diurético y sigue con los otros antihipertensivos; Craciun nombra primero
 * los antihipertensivos ajenos al corazón y luego el diurético; Pandey los junta.
 * Las tres coinciden en que los medicamentos que alargan la vida van al final.
 * Pandey tolera sistólicas de 90 a 99 sin síntomas. McAlister asocia el beneficio
 * con la bajada del pulso y no con la dosis: es una metaregresión, no un ensayo.
 *
 * Cálculos propios: 104 − 82 = 22. Ko: 18 casos más por 1000 al año son 1 por
 * cada 57 (aprox. 1000 ÷ 18 = 55,6; el artículo publica 57). Dosis de carvedilol:
 * 12,5 ÷ 25 = la mitad de la meta.
 */
import { BRAHMBHATT, CRACIUN, GORI, KO, MCALISTER, PANDEY } from './fuentes.mjs';

export default {
  titulo: 'Hipotensión, bradicardia, fatiga y otras barreras de la titulación: qué ajustar primero',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy hay un mareo, un pulso lento y mucho cansancio. También hay una tentación: quitar el medicamento que protege y dejar el que sobra. Vamos a ordenar esa decisión.' },
  objetivo: 'El objetivo de esta clase es que sepas distinguir una molestia real de un número que asusta y proponer qué se ajusta primero cuando la presión, el pulso o el cansancio frenan el tratamiento.',
  gancho: {
    titulo: 'La campana de las doce',
    texto: 'En Barichara son las doce y diez, y la campana no ha sonado. Lo notas porque llevas años cerrando la caja del mediodía con ese toque. A las doce y cuarto entra Heliodoro, el campanero, pálido y agarrado del marco de la puerta. Tiene setenta y tres años. «Llegué al campanario y se me fue el mundo», dice. «Me senté al lado de la campana hasta que volvió». Pone una caja sobre la vitrina: carvedilol. «Mi sobrino me midió el pulso y dice que está bajito. Que es por esta. Vengo a que me digas cómo se deja».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional le mide la presión en el brazo a un hombre mayor sentado junto a una mesa.',
      pie: 'Sentado, la presión puede salir perfecta. En quien se marea falta la otra medida: la que se toma de pie.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/bradicardia-sinusal-con-betabloqueador.webp', ancho: 1400, alto: 751,
      credito: { fuente: 'Bettinotti BG, Gomez JG, Sanku K, et al. Cureus. 2026;18(8):e115159, figura 4', url: 'https://doi.org/10.7759/cureus.115159', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma con latidos regulares y muy separados entre sí; cada uno tiene su onda previa.',
      pie: 'Un hombre de cincuenta y tres años que toma metoprolol por otra enfermedad del corazón, sin insuficiencia cardíaca. Late a 52 por minuto, con ritmo regular, y no siente nada. El número es bajo. La persona está bien.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/ginecomastia-por-espironolactona.webp', ancho: 1400, alto: 1400,
      credito: { fuente: 'Brahmbhatt SV, Jain D. Cureus. 2026;18(8):e114587, figura 1', url: 'https://doi.org/10.7759/cureus.114587', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Torso de un hombre con las dos mamas aumentadas de tamaño.',
      pie: 'Un hombre de unos cincuenta años con enfermedad del hígado, tratado meses con espironolactona de 100 y luego de 50 mg. Le crecieron las dos mamas y le dolían [6]. Muchos no lo cuentan por pena y dejan la pastilla en silencio.',
    },
  ],
  activacion: [
    { pregunta: 'Alguien tiene la sistólica en 96 y hace su vida sin problema. ¿Hay que bajarle el tratamiento?', respuesta: 'No por ese número. En la insuficiencia cardíaca una presión baja sin molestias no obliga a quitar nada. Lo que obliga a actuar es el mareo, la caída, la confusión o el desmayo.' },
    { pregunta: 'De todo lo que toma un paciente con insuficiencia cardíaca y presión baja, ¿qué buscarías primero?', respuesta: 'Lo que baja la presión sin proteger el corazón: un antihipertensivo que quedó de antes, o un diurético que ya no hace falta.' },
  ],
  objetivos: [
    'Separar la hipotensión y la bradicardia con síntomas de las que solo son un número.',
    'Ordenar qué se retira o se ajusta primero cuando la presión baja da síntomas.',
    'Decidir cuándo un pulso lento permite seguir y cuándo exige un electrocardiograma.',
    'Interpretar la fatiga y otras molestias sin culpar de entrada al betabloqueador.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Hipotensión con síntomas', definicion: 'Presión baja que se siente: mareo, visión borrosa, confusión, caída o desmayo. Es la que obliga a ajustar algo.' },
    { icono: 'Activity', termino: 'Presión al ponerse de pie', definicion: 'Se mide sentado, y otra vez uno y tres minutos después de pararse. Si cae y hay mareo, la presión sentado engañaba.' },
    { icono: 'Clock', termino: 'Bradicardia', definicion: 'Pulso por debajo de sesenta. Con betabloqueador suele ser un efecto buscado, no un daño.' },
    { icono: 'Filter', termino: 'Medicamento de carga', definicion: 'Así llamaremos hoy al que baja la presión sin alargar la vida en esta enfermedad. Es el primero que se revisa.' },
  ],
  mapa: {
    centro: 'Algo frena la titulación',
    ramas: [
      { titulo: 'Presión baja', icono: 'Gauge', nodos: ['¿Se marea o es solo el número?', 'Primero lo que no protege', 'Al final, un escalón menos'] },
      { titulo: 'Pulso lento', icono: 'Clock', nodos: ['50 a 60 sin síntomas: seguir', 'Menos de 50 con síntomas: electro'] },
      { titulo: 'Cansancio', icono: 'Activity', nodos: ['¿Presión, pulso o líquido?', 'Suele ceder con las semanas'] },
      { titulo: 'Otras', icono: 'Search', nodos: ['Dolor en las mamas', 'Lo que da pena contar'] },
    ],
  },
  secciones: [
    {
      titulo: 'El sospechoso equivocado',
      parrafos: [
        'La historia del sobrino parece redonda. El pulso está bajo, el carvedilol baja el pulso, luego el carvedilol lo mareó. Le mides el pulso: cincuenta y seis, parejo.',
        'Pero un pulso de cincuenta y seis, en alguien que toma un betabloqueador, no es un accidente. Es casi lo que se buscaba. Un diagrama de titulación para enfermería lo dice sin rodeos: entre cincuenta y sesenta latidos, sin síntomas, se sigue igual [1].',
        'Entonces haces lo que el sobrino no hizo. Mides la presión con Heliodoro sentado: ciento cuatro sobre sesenta y cuatro. Le pides que se ponga de pie y esperas un minuto. Ochenta y dos sobre cincuenta y cuatro. Se le va la mano al mostrador. «Eso», dice. «Eso es lo que me pasa en la torre».',
        'Ya no hay un pulso lento con mareo. Hay una presión que se cae veintidós puntos cuando se levanta. Es otro problema, y tiene otros culpables.',
        'Fíjate en que no fue el número lo que te hizo actuar, sino la mano en el mostrador. Hay personas con esta enfermedad que viven bien con una sistólica de noventa y cinco. Un consenso reciente propone no tocarles el tratamiento mientras no sientan nada [2]. **La presión se trata cuando se siente.**',
      ],
    },
    {
      titulo: 'Las piedras y el agua',
      parrafos: [
        'La torre tiene sesenta y tantos escalones. Le preguntas a Heliodoro qué haría si un día tuviera que subirlos con un morral pesado y se quedara sin aire. «Abrirlo», contesta. «Y sacar lo que no sirve». ¿Y el agua? «El agua es lo último que se saca».',
        'Abre entonces el morral. Están las cuatro familias. Hay furosemida de cuarenta todas las mañanas. Y al fondo aparece una caja que él ni menciona, porque la toma desde antes de estar enfermo: **amlodipino de diez**. Se lo dieron hace doce años para la presión alta. Nadie le avisó que esa presión ya no existe.',
        'Ahí están las piedras. El amlodipino baja la presión y no le alarga la vida a nadie con esta enfermedad. La furosemida quita líquido, y Heliodoro no tiene los tobillos hinchados desde agosto. Pesa dos kilos menos que cuando salió del hospital.',
        'Las fuentes no van exactamente en el mismo orden. La revisión alineada con la guía de 2026 nombra primero los medicamentos para la presión que no tratan el corazón, y luego el diurético [3]. El diagrama de titulación empieza por el diurético [1]. En lo que importa están de acuerdo: **los que alargan la vida se tocan al final**, y se bajan un escalón antes que suspenderse.',
      ],
    },
    {
      titulo: 'Cuando el pulso sí manda',
      parrafos: [
        'El pulso de Heliodoro no era el problema. En otra persona podría serlo, así que conviene tener clara la línea.',
        'Por debajo de cincuenta, con mareo, desmayo o agotamiento, hace falta un electrocardiograma ese mismo día. También hay que buscar compañía sospechosa. La **digoxina** y la **amiodarona** también frenan el corazón, y a veces fueron formuladas en otro consultorio [1]. Diltiazem y verapamilo hacen lo mismo, y en este corazón no deberían estar [3].',
        'Si toca bajar el betabloqueador, se baja un escalón. No se arranca de golpe, porque la enfermedad puede empeorar [1].',
        'Hay además un dato que tranquiliza a quien no llegó a la dosis completa. Un análisis reunió veintitrés ensayos con más de diecinueve mil personas. Por cada cinco latidos menos, hubo un dieciocho por ciento menos de muertes. La dosis, en cambio, no se relacionó con ese beneficio [4].',
        'Otros trabajos sí ven ventaja en las dosis altas, de modo que no está cerrado. Lo prudente es subir mientras se tolere. Y si el pulso ya bajó y la dosis no puede más, no vivirlo como una derrota.',
      ],
    },
    {
      titulo: 'El cansancio no tiene un solo dueño',
      parrafos: [
        '«Es que además ando sin ganas», añade Heliodoro, ya con mejor color. «Eso también es de esta, ¿no?». Señala otra vez el carvedilol.',
        'Puede ser. Pero míralo en números. Al juntar ensayos con más de treinta y cinco mil personas, los betabloqueadores causaron cansancio en **una persona más de cada cincuenta y siete** al año. No aumentaron la tristeza de forma demostrable. Los problemas sexuales subieron en una de cada ciento noventa y nueve [5].',
        'Es real y es poco frecuente. Por eso la pregunta útil no es si el betabloqueador cansa, sino qué más puede cansar a esta persona. Una presión de ochenta y dos cansa. Perder líquido de más cansa. Un corazón que está empeorando cansa, y ahí quitar el tratamiento es lo peor que se puede hacer.',
        'Pregunta cuándo empezó. Si fue a los pocos días de subir la dosis, sin edema ni ahogo, suele bastar con esperar y no subir más por ahora. Si llegó con peso en aumento o con almohadas de más, no es un efecto adverso. Es una señal de alarma.',
      ],
    },
    {
      titulo: 'Lo que da pena contar',
      parrafos: [
        'Quedan molestias que nadie menciona en voz alta. La espironolactona puede hacer crecer las mamas y volverlas dolorosas. En el caso de la fotografía, el hombre tardó meses en consultar. Existe una alternativa parecida, la eplerenona, que lo causa con mucha menos frecuencia [6].',
        'Un tratamiento también se abandona por orinar demasiado en el bus, por la tos de un IECA o por el precio. Ninguna de esas barreras sale en un laboratorio. Salen si preguntas a solas y sin afán: «Hay hombres a los que esta pastilla les pone sensibles las mamas. ¿Te ha pasado?». Nombrarlo primero quita la mitad de la vergüenza.',
        'Con cada molestia haces lo mismo: qué es, desde cuándo, qué más cambió y qué alternativa existe. **Una barrera nombrada casi siempre tiene salida.** La que se calla termina en una caja llena dentro de un cajón.',
      ],
    },
    {
      titulo: 'El toque de las doce y dos',
      parrafos: [
        'Llamas a la médica desde la farmacia, con Heliodoro sentado. Le das las dos presiones, el pulso, el peso y la lista completa, con el amlodipino en primer lugar. Ella lo suspende ese mismo día. Baja la furosemida a veinte, con una condición: que él se pese cada mañana y avise si sube dos kilos en dos días. Deja quieto lo demás [1,3].',
        'Y mientras tanto, la torre queda prohibida. Eso lo dices tú, y es lo único que le duele. «¿Y quién toca?». Se queda mirando el piso. Entonces confiesa. Lleva tres semanas sin subir todos los días. Cuando amanece mareado, pone el celular con una grabación junto al parlante de la sacristía. El padre no se ha dado cuenta. Hoy se quedó sin pila.',
        'A los diez días vuelve. Sentado, ciento dieciséis. De pie, ciento doce, sin mareo. El pulso sigue en cincuenta y siete y el peso no se movió. Toma el mismo carvedilol que venía a dejar. La médica planea subirlo en el próximo control.',
        'Al día siguiente estás cuadrando la caja cuando suena la campana. Se nota que es de verdad, porque el primer golpe sale torcido. Miras el reloj. Son las doce y dos. Desde que sube despacio, Heliodoro llega tarde. Nadie en el pueblo se ha quejado.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'Presión baja: qué se ajusta primero',
      alt: 'Sin síntomas se continúa; con síntomas se retira primero lo que no protege el corazón y solo al final se baja un escalón de lo que sí protege.',
      preguntas: [
        { pregunta: '¿Hay mareo, caída, confusión o desmayo?', respuestas: [
          { cuando: 'No', hacer: 'Se continúa. El número solo no obliga a bajar nada.', tono: 'bien' },
          { cuando: 'Desmayo, o no se mantiene en pie', hacer: 'Urgencias hoy.', tono: 'alto' },
          { cuando: 'Mareo al pararse', hacer: 'Abre la lista completa de medicamentos.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Toma algo que baja la presión y no protege el corazón?', respuestas: [
          { cuando: 'Sí', hacer: 'Proponer retirarlo primero: amlodipino, nitratos sin indicación, otros antihipertensivos.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mira el líquido.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Está sin edema y bajó de peso?', respuestas: [
          { cuando: 'Sí', hacer: 'Proponer bajar el diurético, con peso diario.', tono: 'alerta' },
          { cuando: 'No, y sigue mareado', hacer: 'Bajar un escalón, no suspender, y fecha para reintentar.', tono: 'alerta' },
        ] },
      ],
      nota: 'Gori empieza por el diurético y Craciun por los antihipertensivos ajenos al corazón. Quien formula escoge según cuál pese más en esa persona.',
      fuente: 'referencias 1 y 3.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'El pulso con betabloqueador',
      alt: 'Entre 50 y 60 sin síntomas se sigue igual; por debajo de 50 con síntomas se pide electrocardiograma, se buscan otros frenos y se baja un escalón.',
      columnas: ['Pulso', '¿Síntomas?', 'Qué se hace'],
      filas: [
        ['Más de 60', 'No', 'Hay espacio para subir, si no hay congestión'],
        ['50 a 60', 'No', 'Se continúa y se vigila'],
        ['Menos de 50', 'No', 'No se sube; se consulta con quien formula'],
        ['Menos de 50', 'Mareo, desmayo o agotamiento', 'Electrocardiograma hoy, buscar digoxina o amiodarona, bajar un escalón'],
      ],
      nota: 'La tercera fila es una conducta prudente de esta clase; las fuentes describen sobre todo el caso con síntomas. Un pulso irregular también necesita electrocardiograma.',
      fuente: 'referencias 1 y 3.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Efectos que se le atribuyen al betabloqueador',
      alt: 'Por cada mil personas tratadas un año, unas 18 más sienten cansancio y unas 5 más tienen problemas sexuales.',
      eje: 'Personas de más con la molestia, por cada 1000 al año',
      barras: [
        { etiqueta: 'Cansancio', valor: 18, rotulo: '18', tono: 'alerta' },
        { etiqueta: 'Problemas sexuales', valor: 5, rotulo: '5', tono: 'normal' },
      ],
      nota: 'Comparado con placebo, en personas con infarto, hipertensión o insuficiencia cardíaca. La depresión no aumentó de forma demostrable.',
      fuente: 'referencia 5.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Un medicamento viejo también cuenta',
      texto: 'Pregunta siempre qué tomaba antes de enfermarse del corazón. Lo formulado hace diez años sigue llegando cada mes, y casi nadie lo menciona porque ya no lo ve.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer con fracción de eyección de 30 % tiene la sistólica en 94, sentada y de pie. Camina, cocina y no se marea. Su hija quiere que suspenda el sacubitrilo con valsartán. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que sin síntomas ese número no obliga a quitar un medicamento que la protege.', correcta: true, retro: 'Correcto. Una presión baja sin molestias no impide el tratamiento [3]. Le enseñas cuáles síntomas sí deben avisar.' },
        { texto: 'Que lo suspenda unos días, y lo retome cuando la sistólica pase de cien.', correcta: false, retro: 'Cada pausa sin motivo le quita protección y suele alargarse. No hay un síntoma que justifique esa pausa.' },
        { texto: 'Que tome la mitad de la dosis, por prudencia, mientras llega el próximo control.', correcta: false, retro: 'Bajar la dosis por un número que no molesta es ceder terreno sin razón. Y el cambio no lo decide la farmacia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre toma bisoprolol de 5 mg. Hoy trae el pulso en 44 y casi se desmayó en la ducha. ¿Qué es lo primero?',
      opciones: [
        { texto: 'Explicarle que el pulso bajo es el efecto que se busca y que siga igual.', correcta: false, retro: 'Eso vale entre cincuenta y sesenta, sin síntomas. Con 44 y un casi desmayo ya no es el efecto buscado.' },
        { texto: 'Enviarlo hoy a un electrocardiograma con la lista de todo lo que toma.', correcta: true, retro: 'Así es. Puede haber un bloqueo, o digoxina o amiodarona sumando su efecto [1]. La lista ahorra tiempo.' },
        { texto: 'Pedirle que suspenda el bisoprolol y vuelva a la farmacia en ocho días.', correcta: false, retro: 'Ocho días es demasiado con un casi desmayo, y la suspensión brusca puede empeorarlo. Necesita atención hoy.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Le subieron el carvedilol hace tres semanas. Dice que está agotada. También subió dos kilos y duerme con una almohada más. ¿Cómo lo lees?',
      opciones: [
        { texto: 'Es el cansancio habitual del betabloqueador, y se pasa en pocas semanas.', correcta: false, retro: 'El cansancio por betabloqueador no trae kilos ni almohadas. Con esos datos hay que pensar en otra cosa.' },
        { texto: 'Es una reacción al carvedilol, así que conviene que hoy mismo lo suspenda.', correcta: false, retro: 'Suspenderlo de golpe puede empeorarla. Quizá haya que bajar un escalón, pero eso se decide tras valorarla.' },
        { texto: 'Está acumulando líquido y su médico debe verla pronto, hoy o mañana.', correcta: true, retro: 'Correcto. Cansancio con peso y ortopnea es descompensación hasta que se demuestre otra cosa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa los frenos del pulso', texto: 'Abre la ficha del carvedilol y busca las interacciones que también bajan la frecuencia. Anota las dos que más veas en tu servicio.', boton: 'Ver carvedilol', ruta: '/vademecum/carvedilol' },
    { titulo: 'Practica con más casos', texto: 'Pon a prueba tu criterio con preguntas de farmacología del corazón y los vasos.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuál piedra sale primero?',
    enunciado: 'Una mujer de sesenta y seis años con fracción de eyección de 34 % se marea al levantarse. Toma enalapril de 10 mg cada doce horas, metoprolol succinato de 100 mg, espironolactona de 25 mg, dapagliflozina de 10 mg, furosemida de 40 mg y nifedipino de liberación prolongada de 30 mg. Presión de 102 sentada y 84 de pie. Pulso de 64. Tiene edema leve en los dos tobillos y su peso no ha cambiado.',
    pasos: [
      { titulo: 'Confirma que el síntoma es de presión', accion: 'Cae de 102 a 84 al pararse y se marea. Son 18 puntos, con síntoma.', porque: 'Es una hipotensión que se siente, y esa se trata.' },
      { titulo: 'Busca lo que no protege', accion: 'El nifedipino. Baja la presión y no trata la insuficiencia cardíaca.', porque: 'Los antihipertensivos ajenos al corazón se retiran primero [3]. Además, puede hinchar los tobillos.' },
      { titulo: 'Mira el líquido antes de tocar la furosemida', accion: 'Tiene edema leve, pero el peso está estable. No se baja todavía.', porque: 'El diurético se reduce en quien está sin congestión. Aquí hay duda, y el edema puede ser del nifedipino.' },
      { titulo: 'Deja quieto lo que protege', accion: 'Enalapril, metoprolol, espironolactona y dapagliflozina siguen igual.', porque: 'Se ajustan solo si el mareo continúa, y de a un escalón.' },
      { titulo: 'Pon la revisión', accion: 'Presión sentada y de pie, y tobillos, en una semana.', porque: 'Si el edema desaparece sin nifedipino, quizá la furosemida también sobre.' },
    ],
    conclusion: 'Una sola retirada podría resolver el mareo y el edema. Por eso se mueve una cosa y se mira qué pasa.',
  },
  practica: {
    titulo: 'La llamada por Misael',
    objetivo: [2, 4],
    enunciado: 'Misael tiene setenta años y maneja un taxi. Se marea al bajarse del carro desde hace dos semanas. Toma sacubitrilo con valsartán de 97 con 103 mg cada doce horas, bisoprolol de 5 mg, eplerenona de 25 mg, empagliflozina de 10 mg y furosemida de 40 mg cada doce horas. Presión de 98 sentado y 78 de pie. Pulso de 62. Sin edema, y pesa tres kilos menos que hace un mes. No toma nada más.',
    preguntas: ['¿Qué dato te dice cuál es la piedra?', '¿Qué propones y en qué orden?', '¿Qué le pides a Misael mientras tanto?'],
    pistas: ['No hay antihipertensivos viejos. Mira qué ha pasado con su peso.', 'Si lo primero no basta, ¿qué se baja un escalón?', 'Piensa en su trabajo.'],
    solucion: [
      'Los tres kilos menos, sin edema, con furosemida dos veces al día. Está sacando más líquido del que necesita.',
      'Primero, proponer a quien formula que baje la furosemida, con un peso de referencia y laboratorio con sodio, potasio y creatinina.',
      'Si el mareo sigue, bajar el sacubitrilo con valsartán a 49 con 51 mg por un tiempo y poner fecha para volver a subirlo.',
      'Que no maneje mientras se marea, que se levante despacio y que se pese cada mañana. Con desmayo o caída, a urgencias.',
    ],
  },
  caso: {
    titulo: 'Dos médicos y un pulso de cuarenta y seis',
    objetivo: [3],
    contexto: 'Una mujer de setenta y un años con insuficiencia cardíaca toma metoprolol succinato de 100 mg desde hace un año, con pulso habitual de 62. Hace un mes otro especialista le formuló amiodarona por una arritmia. Hoy está muy cansada y se marea. Presión de 108 sobre 66, sentada y de pie. Pulso de 46.',
    pregunta: '¿Cuál es la mejor conducta?',
    opciones: [
      { texto: 'Aconsejarle suspender hoy la amiodarona, que fue lo último que le agregaron.', correcta: false, retro: 'La sospecha es buena, pero no se suspende un antiarrítmico desde el mostrador. Además, la amiodarona tarda semanas en salir del cuerpo.' },
      { texto: 'Tranquilizarla, porque su presión es normal y no cambia al ponerse de pie.', correcta: false, retro: 'La presión está bien, pero el pulso de 46 con síntomas no. Aquí la barrera es el ritmo, no la presión.' },
      { texto: 'Aconsejarle que parta el metoprolol a la mitad y se tome el pulso en la casa.', correcta: false, retro: 'Quizá haya que bajarlo, pero antes se necesita un electrocardiograma: puede haber un bloqueo.' },
      { texto: 'Remitirla hoy para electrocardiograma, avisando que toma dos frenos del pulso.', correcta: true, retro: 'Correcto. Pulso menor de 50 con síntomas pide electrocardiograma y revisar digoxina o amiodarona [1]. Tu aviso conecta a los dos especialistas.' },
    ],
  },
  errores: [
    { error: 'Quitar el betabloqueador o el ARNI ante el primer mareo y dejar el amlodipino.', correccion: 'Es al revés. Primero sale lo que baja la presión sin proteger, después se revisa el diurético [3].' },
    { error: 'Medir la presión solo con la persona sentada.', correccion: 'El mareo de Heliodoro aparecía de pie. Mide en las dos posiciones y pregunta qué siente.' },
    { error: 'Llamar «reacción adversa» a un pulso de 56 sin síntomas.', correccion: 'Con betabloqueador es un efecto esperado. Entre 50 y 60 sin molestias se continúa [1].' },
    { error: 'Bajar una dosis y no volver a hablar del tema.', correccion: 'Toda bajada lleva fecha de reintento. La causa de hoy puede no estar en un mes.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia una presión baja que se vigila de una que se trata?', respuesta: 'Los síntomas: mareo, caída, confusión o desmayo. Sin ellos, el número solo no obliga a bajar el tratamiento.' },
    { objetivo: 2, pregunta: 'Mareo al pararse, sin edema, y toma amlodipino y furosemida. ¿Qué se revisa primero?', respuesta: 'El amlodipino y la furosemida. El primero no protege el corazón y la segunda sobra si no hay líquido. Los que alargan la vida se tocan al final.' },
    { objetivo: 3, pregunta: '¿Cuándo pide un electrocardiograma un pulso lento?', respuesta: 'Cuando está por debajo de 50 con mareo, desmayo o agotamiento. También si es irregular. Hay que buscar digoxina y amiodarona en la lista.' },
    { objetivo: 4, pregunta: '¿Con qué frecuencia cansan los betabloqueadores?', respuesta: 'En una persona más de cada 57 tratadas durante un año. Antes de culparlos, se descartan presión baja, exceso de diurético y descompensación.' },
  ],
  resumen: [
    'Un número bajo sin síntomas se vigila. Una molestia se trata.',
    'Presión baja con mareo: primero sale lo que no protege y se revisa el diurético. Lo que alarga la vida, al final [1,3].',
    'Pulso de 50 a 60 sin síntomas: se sigue. Menos de 50 con síntomas: electrocardiograma.',
    'El cansancio por betabloqueador existe y es poco frecuente [5]. Con peso en aumento es otra cosa.',
    'Se baja un escalón antes que suspender, y se anota cuándo se vuelve a intentar.',
  ],
  referencias: [GORI, PANDEY, CRACIUN, MCALISTER, KO, BRAHMBHATT],
  keywords: ['hipotensión en insuficiencia cardíaca', 'hipotensión ortostática', 'bradicardia por betabloqueador', 'fatiga', 'amlodipino', 'ginecomastia por espironolactona', 'titulación', 'desprescripción'],
};
