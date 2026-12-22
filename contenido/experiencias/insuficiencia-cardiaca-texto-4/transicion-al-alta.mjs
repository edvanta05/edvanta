/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (qué debe tener un alta,
 *     cuándo empezar cada familia), Alexandrino 2026 (congestión residual y peso),
 *     Zavaleta-Monestel 2024 (errores en la transición), EMPULSE 2022, DAPA ACT HF
 *     2025, Duggan 2026 (dosis y precauciones) y el caso clínico de Kurisu 2026.
 *   Solo el resumen: STRONG-HF 2022 y Gargani 2015.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas.
 *
 * Contradicción que se explica en la clase: DAPA ACT HF, el ensayo más grande de un
 * iSGLT2 iniciado en el hospital, no fue significativo a los dos meses (0,86;
 * 0,68-1,08), mientras que el metaanálisis de los mismos autores sí (0,71;
 * 0,54-0,93).
 *
 * Cálculos propios. STRONG-HF: 23,3 − 15,2 = 8,1 puntos; 100 ÷ 8,1 = 12,3, que se
 * redondea hacia arriba a 13. Ejemplo: 73,3 − 71,2 = 2,1 kg. Zoila: 66,9 − 61,4 =
 * 5,5 kg en el hospital; 61,4 + 0,3 = 61,7 kg el día 5.
 */
import { ALEXANDRINO, CRACIUN, DAPAACT, DUGGAN, EMPULSE, GARGANI, KURISU, STRONG, ZAVALETA } from './fuentes.mjs';

export default {
  titulo: 'Transición al alta: optimización de la terapia fundamental, iSGLT2 intrahospitalario y seguimiento temprano',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. ¿Alguna vez te has trasteado? Entonces ya sabes lo que pasa: lo que se pierde nunca es lo grande. Se pierde la caja pequeña que nadie marcó. Hoy alguien sale del hospital con dos bolsas de medicamentos, y una de esas bolsas puede devolverla en una semana.' },
  objetivo: 'El objetivo de esta clase es que puedas revisar una salida del hospital, encontrar lo que sobra y lo que falta en la lista, y dejar a la persona con un plan que se pueda cumplir desde la primera noche.',
  gancho: {
    titulo: 'Dos bolsas y un taxi',
    texto: 'Zoila tiene sesenta y ocho años y una empresa de trasteos en Pereira. Lleva siete días hospitalizada por insuficiencia cardíaca, con una fracción de eyección de 28 %, y hoy viernes le dieron la salida. Son las cuatro. El taxi espera con el motor prendido. En la mano derecha trae la bolsa nueva: sacubitrilo con valsartán, metoprolol succinato, espironolactona y furosemida. En la izquierda, la bolsa con la que llegó: enalapril, metoprolol tartrato, furosemida y una caja de aromática de regaliz «para la garganta». «Entonces me tomo todo esto, ¿cierto?», pregunta. Y levanta las dos.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/pacientes.webp', ancho: 1000, alto: 667,
      alt: 'Una profesional de bata blanca explica algo en una tableta a tres personas sentadas alrededor de una mesa.',
      pie: 'Explica el plan de salida también a quien va a estar en la casa. Quien cocina, compra o acompaña necesita saber qué cambió.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/lineas-b-en-ecografia-pulmonar.webp', ancho: 750, alto: 648,
      credito: { fuente: 'Marzec M. Cureus. 2025;17(12):e98261, figura 2', url: 'https://doi.org/10.7759/cureus.98261', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Seis imágenes de ecografía del pulmón. En las de arriba, flechas azules señalan rayas verticales brillantes; en las del centro, flechas rojas señalan zonas oscuras de líquido.',
      pie: 'Las rayas verticales que señalan las flechas azules se llaman líneas B: aparecen cuando el pulmón guarda líquido. Las flechas rojas marcan líquido por fuera del pulmón. Es un hombre de 65 años con insuficiencia cardíaca y cirrosis, recién llegado. También tenía otra enfermedad que le bajaba el oxígeno, así que las líneas no lo explican todo.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/radiografia-congestion-ingreso-y-tres-semanas.webp', ancho: 1400, alto: 656,
      credito: { fuente: 'Kurisu S, Fujiwara H. Cureus. 2026;18(9):e116676, figura 1', url: 'https://doi.org/10.7759/cureus.116676', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Dos radiografías de tórax de la misma persona. En la A los pulmones se ven velados de blanco y hay flechas rojas a la derecha; en la B se ven más oscuros y limpios.',
      pie: 'El mismo hombre de 94 años, al llegar y tres semanas después. Tomaba desde hacía más de diez años un producto herbal con regaliz. Se lo suspendieron, le dieron diurético y potasio, y bajó de 73 a 68 kilos. Las flechas señalan una calcificación vieja, no el líquido. Un solo caso no prueba cuánto pesó cada cosa.',
    },
  ],
  activacion: [
    { pregunta: '¿Qué dos medicamentos de las bolsas de Zoila no pueden encontrarse?', respuesta: 'El enalapril de la casa y el sacubitrilo con valsartán del hospital. Juntos aumentan el riesgo de angioedema. En la segunda parte vemos qué más se repite.' },
    { pregunta: 'De las cuatro familias que le corresponden con 28 %, ¿cuál no aparece en ninguna bolsa?', respuesta: 'El inhibidor de SGLT2. Ahí hay una pregunta para el médico: ¿fue una decisión o un olvido?' },
  ],
  objetivos: [
    'Conciliar la lista de salida con lo que hay en la casa y detectar duplicados y omisiones.',
    'Reconocer las señales de que alguien sale todavía congestionado.',
    'Explicar qué se sabe de iniciar un iSGLT2 y las otras familias en el hospital.',
    'Construir un plan de seguimiento con peso, exámenes, citas y señales de alarma.',
  ],
  conceptos: [
    { icono: 'Repeat', termino: 'Conciliación', definicion: 'Comparar lo que la persona tomaba, lo que recibió y lo que debe tomar desde hoy. Cada diferencia tiene que tener una razón.' },
    { icono: 'Scale', termino: 'Peso de referencia', definicion: 'El peso con el que sale sin líquido de más. Es la vara para medir los días siguientes [1].' },
    { icono: 'Droplets', termino: 'Congestión residual', definicion: 'Líquido que todavía queda al salir, aunque ya no se vea edema. Aumenta el riesgo de volver [2].' },
    { icono: 'CalendarClock', termino: 'Ventana temprana', definicion: 'Las primeras semanas en la casa. Es cuando más se pierde el hilo, y cuando más rinde una llamada.' },
  ],
  mapa: {
    centro: 'Una salida que aguanta',
    ramas: [
      { titulo: 'La lista', icono: 'ClipboardList', nodos: ['Sigue, cambia o se fue', 'Una razón por cada cambio'] },
      { titulo: 'El líquido', icono: 'Scale', nodos: ['Peso de referencia', 'Diurético oral ya probado'] },
      { titulo: 'La base', icono: 'Layers', nodos: ['Cuatro familias en dosis bajas', 'iSGLT2 antes de salir'] },
      { titulo: 'Las citas', icono: 'CalendarClock', nodos: ['Llamada en los primeros días', 'Consulta y examen en 1 a 2 semanas'] },
      { titulo: 'La vida', icono: 'Users', nodos: ['¿Quién compra?', '¿Quién acompaña?', '¿A quién se llama?'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que se pierde en un trasteo',
      parrafos: [
        'Le pides al taxista diez minutos. A Zoila le pides que te cuente cómo hace para que no se le pierda nada cuando mueve una casa entera. Ni lo piensa. «Todo va en caja, y toda caja va marcada. Lo que no tiene letrero aparece roto o no aparece».',
        'Su salida no tiene letreros. Y no es la única. Una revisión sobre el trabajo del farmacéutico en esta enfermedad calcula que **hasta siete de cada diez personas sufren cambios que nadie quiso hacer en sus medicamentos cuando pasan del hospital a la casa** [3]. Cerca de un tercio de esos cambios termina mal.',
        'Casi ninguno es un error grande. Son cosas sin marcar. Una pastilla que se suspendió en el hospital y sigue en el cajón de la cocina. Una que cambió de nombre. Una que hacía falta y nadie escribió.',
        'Entonces haces lo que ella haría. Pones tres hojas sobre el mostrador y las marcas con resaltador: «sigue», «cambia» y «se fue». Y vacías las dos bolsas en el centro.',
      ],
    },
    {
      titulo: 'Sigue, cambia, se fue',
      parrafos: [
        'La primera caja que levantas es la de enalapril. Le explicas que el sacubitrilo con valsartán vino a reemplazarlo. No a acompañarlo. **Juntos pueden hinchar la lengua y la garganta** [1]. Su última tableta fue la noche antes del ingreso, así que las treinta y seis horas de espera pasaron hace rato. El enalapril va a la hoja «se fue», y de ahí al punto de recolección de medicamentos vencidos.',
        'La segunda es más tramposa. En una bolsa hay metoprolol tartrato y en la otra, metoprolol succinato. Zoila lee «metoprolol» en las dos y no ve problema. Si toma ambos, recibe dos betabloqueadores. El del hospital es el que tiene respaldo en esta enfermedad. El viejo también se fue.',
        'La furosemida sigue, pero cambia. Antes tomaba cuarenta. Ahora son cuarenta en la mañana y veinte después de almuerzo. Lo escribes grande, porque la tableta es idéntica y nadie notaría la diferencia.',
        'Queda la aromática. «Eso es natural», dice ella. Y ahí está una de las pistas. En el hospital le encontraron el potasio en tres con uno, y nadie supo por qué. El regaliz hace que el riñón guarde sal y bote potasio. Hay un caso publicado de un hombre que se descompensó después de tomarlo por años, y mejoró cuando se lo quitaron, con diurético y potasio [4]. **No se puede asegurar que en ella haya sido eso. Sí se puede quitar.**',
      ],
    },
    {
      titulo: '¿De verdad está seca?',
      parrafos: [
        'Zoila perdió cinco kilos y medio. Los tobillos le volvieron a aparecer. Eso tranquiliza, pero no alcanza. **Que el edema desaparezca no significa que el líquido se haya ido del todo** [1].',
        'Más de la mitad de las personas de un ensayo grande salieron con algo de congestión todavía [2]. Y eso pesa. En un estudio pequeño, de cien personas, miraron los pulmones con ecografía antes del alta. Quienes conservaban muchas líneas de líquido reingresaron más en los seis meses siguientes [5].',
        'En el mostrador no tienes ecógrafo. Tienes tres preguntas. ¿Anoche durmió acostada? ¿Ya probó el diurético por la boca, o hasta hoy fue por la vena? ¿Con cuánto pesó esta mañana? La segunda importa más de lo que parece. El paso de la vena a la tableta puede fallar, y es mejor que falle con una enfermera cerca [1].',
        'Ella durmió acostada las dos últimas noches y lleva dos días con tabletas. Pesó sesenta y uno con cuatro. Ese número no estaba en ningún papel. Lo escribes en las tres hojas. **De aquí en adelante, es la vara con la que se mide todo.**',
      ],
    },
    {
      titulo: 'La cuarta caja',
      parrafos: [
        'Ahora cuentas las familias. Sacubitrilo con valsartán, betabloqueador, espironolactona. Van tres. Falta el inhibidor de SGLT2. Buscas en la epicrisis una razón: filtración baja, infección, diabetes tipo 1. No hay ninguna. Nadie dijo que no. Simplemente nadie dijo.',
        'La guía europea de 2026 recomienda empezarlo en el hospital, después de estabilizar a la persona [1]. ¿Con qué respaldo? Vale la pena contarlo con las dos caras. En un ensayo con quinientas treinta personas, la empagliflozina se inició hacia el tercer día. A los noventa días hubo más gente con beneficio que con placebo [6].',
        'Después vino uno mucho más grande, con dapagliflozina y dos mil cuatrocientas personas. **Ese no alcanzó significancia.** A los dos meses, once de cada cien habían empeorado o muerto por el corazón, frente a trece con placebo. La diferencia pudo ser azar [7]. Cuando los autores juntaron todos los ensayos hechos en hospitales, el beneficio volvió a aparecer, también en muerte [7].',
        'Así que no es una carrera contra el reloj de esta tarde. Es una razón para no dejarlo en el aire. Lo que no se empieza antes de salir se va aplazando: para el control, para el otro mes, para cuando haya cita. Llamas al piso. «Se nos pasó», contesta la residente. En diez minutos hay fórmula: dapagliflozina, diez miligramos al día, la misma dosis para empezar y para seguir [8].',
      ],
    },
    {
      titulo: 'Rápido, pero con alguien mirando',
      parrafos: [
        'Las cuatro familias salen en dosis bajas. ¿Y ahora qué? Un ensayo con mil setenta y ocho personas probó dos caminos. En uno, el cuidado de siempre. En el otro, llegar a las dosis plenas en dos semanas, con cuatro controles en los dos primeros meses [9].',
        'A los seis meses, murieron o reingresaron veintitrés de cada cien con el cuidado de siempre. Con el plan rápido, quince. Con esos números, **trece personas tienen que seguir el plan rápido para que una evite morir o volver al hospital**. Es tanto que pararon el ensayo antes de tiempo.',
        'No fue gratis. Cuarenta y uno de cada cien tuvieron algún efecto adverso, frente a veintinueve. Los graves fueron iguales [9]. La lección no es «suban rápido». Es «suban rápido porque alguien los va a mirar la otra semana». Sin citas, ese plan no existe.',
        'También hay un orden para los frenos. El betabloqueador no se empieza ni se sube mientras haya congestión, y la espironolactona depende del potasio y del riñón [1]. Todo lo demás espera a que haya quien mida.',
        'La epicrisis de Zoila dice «control por consulta externa». No dice cuándo. Llamas otra vez. Queda para el jueves, a los seis días, con potasio y creatinina dos días antes.',
      ],
    },
    {
      titulo: 'El letrero en la nevera',
      parrafos: [
        'La última hoja es para la casa. Zoila no quiere un folleto. Quiere un letrero, como los de sus cajas. Lo hacen entre los dos, y cabe en media página.',
        'Pesarse cada mañana, después de orinar y antes del café. Llamar si sube dos kilos en pocos días, si vuelve a necesitar más almohadas o si se marea al pararse. Ese número no salió de la nada. Las personas que terminaron reingresando habían ganado en promedio cerca de dos kilos [2]. Pero más de la mitad gana muy poco. **Por eso el peso avisa y las almohadas también.**',
        'El letrero termina con un nombre y un teléfono. No «consulte a su médico». Un nombre propio. Y le haces la pregunta que decide si todo esto sirve: «¿Quién va a ir por la dapagliflozina el lunes?». Se queda callada. Vive sola. Queda anotado que su sobrino la recoge, y que tú la llamas el miércoles.',
        'La llamas. Pesa sesenta y uno con siete. Durmió acostada. Y confiesa algo. El sábado abrió el cajón de la cocina y encontró otra caja de enalapril, sin empezar. «¿Y qué hizo?», le preguntas, y contienes la respiración. «Pues lo que se hace», contesta. «Le puse letrero. Dice “no es de esta casa”. Y la mandé con el sobrino».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Las tres hojas de Zoila',
      alt: 'Dos medicamentos de la casa salen de la lista, uno cambia de dosis, dos se agregan en el hospital y uno estaba omitido.',
      columnas: ['En la casa', 'En la fórmula de salida', 'Hoja', 'Qué se le dice'],
      filas: [
        ['Enalapril', 'Sacubitrilo con valsartán', 'Se fue', 'Lo reemplaza. Nunca los dos juntos'],
        ['Metoprolol tartrato', 'Metoprolol succinato', 'Se fue', 'Mismo nombre, otra sal. Queda el succinato'],
        ['Furosemida 40 mg en la mañana', 'Furosemida 40 mg en la mañana y 20 mg después de almuerzo', 'Cambia', 'La tableta es igual; las tomas no'],
        ['No tomaba', 'Espironolactona', 'Nueva', 'Pide potasio y creatinina en pocos días'],
        ['No tomaba', 'No aparecía el iSGLT2', 'Faltaba', 'Se consultó: era un olvido'],
        ['Aromática de regaliz', 'Nadie preguntó', 'Se fue', 'Puede retener sal y bajar el potasio'],
      ],
      nota: 'Las dosis son las de este caso inventado. No sirven como pauta para otra persona.',
      fuente: 'referencias 1 y 4; elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Subir rápido: lo que se gana y lo que cuesta',
      alt: 'Con el plan rápido mueren o reingresan menos personas. Hay más efectos adversos, pero los graves son casi iguales.',
      eje: 'De cada 100 personas',
      barras: [
        { etiqueta: 'Murió o reingresó: plan rápido', valor: 15.2, rotulo: '15,2', tono: 'bien' },
        { etiqueta: 'Murió o reingresó: cuidado usual', valor: 23.3, rotulo: '23,3', tono: 'alto' },
        { etiqueta: 'Efecto adverso: plan rápido', valor: 41, rotulo: '41', tono: 'alerta' },
        { etiqueta: 'Efecto adverso: cuidado usual', valor: 29, rotulo: '29', tono: 'normal' },
        { etiqueta: 'Adverso grave: plan rápido', valor: 16, rotulo: '16', tono: 'alerta' },
        { etiqueta: 'Adverso grave: cuidado usual', valor: 17, rotulo: '17', tono: 'normal' },
      ],
      nota: 'La muerte y el reingreso se midieron a 180 días. El ensayo no incluyó a mayores de 85 años y se detuvo antes de lo planeado, lo que puede agrandar el beneficio.',
      fuente: 'referencia 9.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'Los primeros dos meses en la casa',
      alt: 'La lista se concilia antes de salir, hay contacto en los primeros días, consulta con exámenes en una o dos semanas y controles seguidos hasta los dos meses.',
      hitos: [
        { cuando: 'Antes de salir', titulo: 'Lista, peso y citas', texto: 'Diurético oral ya probado, peso escrito y cita con fecha.', tono: 'normal' },
        { cuando: 'Primeros días', titulo: 'Una llamada', texto: '¿Consiguió todo? ¿Cuánto pesa? ¿Se marea? ¿Qué más encontró en el cajón?', tono: 'alerta' },
        { cuando: 'Una a dos semanas', titulo: 'Consulta y exámenes', texto: 'Presión, pulso, potasio y creatinina. Se ajusta el diurético y se sube lo que se pueda.', tono: 'bien' },
        { cuando: 'Hasta los dos meses', titulo: 'Controles seguidos', texto: 'El plan rápido estudiado tuvo cuatro visitas en este tiempo.', tono: 'bien' },
      ],
      fuente: 'referencias 1 y 9.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', dato: '13 personas',
      titulo: 'El precio de una buena agenda',
      texto: 'Son las que deben seguir el plan rápido y vigilado para que una evite morir o reingresar en seis meses. Sale de restar 15,2 de 23,3 y dividir 100 entre el resultado.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre sale con bisoprolol en la fórmula. En su casa tiene carvedilol, y la epicrisis no lo menciona. ¿Qué haces?',
      opciones: [
        { texto: 'Le indicas los dos, porque son de marcas distintas y ninguno está prohibido.', correcta: false, retro: 'Son dos betabloqueadores. Juntos pueden bajar demasiado el pulso y la presión. Que tengan nombres distintos es justo la trampa.' },
        { texto: 'Confirmas con el hospital si el bisoprolol reemplaza al carvedilol y lo dejas escrito.', correcta: true, retro: 'Correcto. Lo más probable es que sí, pero la epicrisis no lo dice. Una llamada convierte una suposición en una instrucción.' },
        { texto: 'Le dices que siga con el carvedilol, porque ya estaba acostumbrado a tomarlo.', correcta: false, retro: 'Eso anula una decisión del hospital sin conocer la razón. Quizás lo cambiaron por presión baja o por el pulmón.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien comenta: «El ensayo grande de dapagliflozina en el hospital no fue significativo, así que no vale la pena». ¿Qué respondes?',
      opciones: [
        { texto: 'Que tiene razón, y que es mejor esperar seis meses para empezarla.', correcta: false, retro: 'Ese ensayo no mostró daño y midió solo dos meses. El beneficio a largo plazo fuera del hospital está bien demostrado.' },
        { texto: 'Que ese ensayo está equivocado, porque otros más pequeños sí fueron positivos.', correcta: false, retro: 'No está equivocado: su resultado es incierto. Se lee junto con los demás, no se borra.' },
        { texto: 'Que solo no convence, pero al sumarlo a los otros el beneficio aparece.', correcta: true, retro: 'Eso es lo que muestran los mismos autores [7]. Además, lo que no se empieza antes de salir suele quedarse sin empezar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Prepara la explicación', texto: 'Revisa la dapagliflozina: en qué casos se pausa y qué se le cuenta a la persona antes de la primera dosis.', boton: 'Ver dapagliflozina', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'Practica el acompañamiento', texto: 'El examen de atención farmacéutica trae entrevistas, conciliación y seguimiento. Es lo que hiciste hoy con Zoila.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La llamada del cuarto día',
    enunciado: 'Un hombre de 75 años salió del hospital el lunes con un peso de 71,2 kilos. Lo llamas el viernes. Pesa 73,3. «Me siento bien, solo un poquito lleno», dice. Anoche usó dos almohadas; en el hospital dormía con una. Toma todo lo que le formularon, menos la furosemida de la tarde: «es que salgo a jugar dominó».',
    pasos: [
      { titulo: 'Resta', accion: '73,3 menos 71,2: subió 2,1 kilos en cuatro días.', porque: 'Es lo que en promedio habían ganado las personas que terminaron reingresando [2].' },
      { titulo: 'Busca una segunda señal', accion: 'Pasó de una almohada a dos.', porque: 'El peso puede engañar por la ropa o la báscula. Dos señales que apuntan al mismo lado ya no son casualidad.' },
      { titulo: 'Encuentra el porqué', accion: 'No toma la dosis de la tarde porque sale a jugar.', porque: 'Si solo reportas el peso, le subirán el diurético. El problema no es la dosis: es la hora.' },
      { titulo: 'Avisa hoy', accion: 'Llamas al equipo con las tres cosas: peso, almohadas y la dosis que se salta. Preguntas si puede tomarla al mediodía.', porque: 'Es viernes. Esperar al control del jueves le regala seis días al líquido.' },
      { titulo: 'Deja la salida de emergencia', accion: 'Le repites que con ahogo en reposo va a urgencias, sin llamar a nadie.', porque: 'Un plan sin alarma se queda corto justo la noche en que hace falta.' },
    ],
    conclusion: 'Se está descompensando, y se sabe por qué. Mover una pastilla de la tarde al mediodía, si el equipo está de acuerdo, puede evitar una hospitalización.',
  },
  practica: {
    titulo: 'La epicrisis de tres renglones',
    objetivo: [1, 4],
    enunciado: 'Una mujer de 62 años, con fracción de eyección de 30 %, trae esta salida: «Bisoprolol 2,5 mg al día. Valsartán 80 mg cada 12 horas. Espironolactona 25 mg al día. Furosemida según necesidad. Control en su centro de salud». En la casa tiene losartán, ibuprofeno para las rodillas y nada más. No recuerda su peso de hoy.',
    preguntas: ['¿Qué repite, qué estorba y qué falta en los medicamentos?', '¿Qué cuatro datos le faltan al plan?', '¿Qué frase cambiarías primero y cómo quedaría?'],
    pistas: ['Valsartán y losartán pertenecen a la misma familia.', 'Cuenta las cuatro familias.', '«Según necesidad» no le dice a nadie qué hacer un domingo.'],
    solucion: [
      'Se repite el bloqueo: losartán y valsartán no van juntos. El ibuprofeno estorba, porque retiene líquido y daña el riñón. Falta un iSGLT2, y hay que preguntar por qué no está.',
      'Faltan el peso de referencia, la fecha del potasio y la creatinina, la fecha de la cita y a quién llamar.',
      'La de la furosemida. Por ejemplo: «una tableta en la mañana; si sube dos kilos o necesita más almohadas, llame ese día al número tal». La dosis y la regla las define su médico.',
      'Al ibuprofeno no basta con quitarlo. Le duelen las rodillas, así que alguien tiene que ofrecerle otra cosa.',
    ],
  },
  caso: {
    titulo: 'Tobillos perfectos',
    objetivo: [2, 4],
    contexto: 'Un hombre de 70 años sale hoy. Ya no tiene edema y quiere irse. Hasta esta mañana recibió furosemida por la vena; la primera tableta se la dieron hace una hora. Anoche durmió sentado «porque la cama es muy dura». La nota dice: «sin congestión, alta».',
    pregunta: '¿Qué le comentas al equipo antes de que se vaya?',
    opciones: [
      { texto: 'Nada, porque la desaparición del edema demuestra que ya no tiene líquido.', correcta: false, retro: 'El edema puede irse y quedar líquido en el pulmón [1]. Dormir sentado es una pista que no se explica solo con la cama.' },
      { texto: 'Que durmió sentado y que nadie ha visto si responde al diurético oral.', correcta: true, retro: 'Correcto. Son dos datos que quizás no conocen. Tal vez decidan observarlo un día más o examinarlo de nuevo. Es su decisión, pero con la información completa.' },
      { texto: 'Que salga con el doble de furosemida oral, para compensar la que le quitaron.', correcta: false, retro: 'Sería tratar a ciegas. Primero se confirma si está congestionado, y después se ajusta la dosis.' },
      { texto: 'Que aplacen todas las familias hasta el control, para no confundir los síntomas.', correcta: false, retro: 'La hospitalización es el momento de iniciarlas o retomarlas [1]. Aplazarlas no aclara si tiene líquido.' },
    ],
  },
  errores: [
    { error: 'Entregar la fórmula de salida sin preguntar qué hay en la casa.', correccion: 'Pide que traigan la bolsa o que manden una foto del cajón. Ahí están los duplicados.' },
    { error: 'Creer que sin edema ya no hay congestión.', correccion: 'Pregunta cómo duerme, cuánto pesa y si ya probó el diurético por la boca [1].' },
    { error: 'Callar cuando falta una familia, por no incomodar.', correccion: 'Pregunta si fue decisión u olvido. Es una frase corta, y a veces la respuesta es «se nos pasó».' },
    { error: 'Escribir «control por consulta externa» y darlo por hecho.', correccion: 'Una cita tiene fecha. Lo recomendado es contacto en los primeros días y revisión en una a dos semanas [1].' },
    { error: 'No preguntar por aguas, aromáticas y productos naturales.', correccion: 'Algunas cambian la sal y el potasio, como el regaliz [4]. Pregúntalo con la misma naturalidad que lo demás.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres hojas ayudan a conciliar una salida?', respuesta: '«Sigue», «cambia» y «se fue». Lo que no cabe en ninguna es una pregunta para el hospital.' },
    { objetivo: 2, pregunta: 'Nombra dos señales de congestión en alguien que ya no tiene edema.', respuesta: 'Necesitar más almohadas o dormir sentado, y un peso que vuelve a subir. En el hospital también se ve con ecografía del pulmón.' },
    { objetivo: 3, pregunta: '¿Qué mostró el ensayo grande de dapagliflozina en el hospital?', respuesta: 'Una diferencia que pudo ser azar a los dos meses: 10,9 % frente a 12,7 %. Al reunir todos los ensayos, el beneficio sí fue claro.' },
    { objetivo: 3, pregunta: '¿Qué familia no se inicia mientras haya congestión?', respuesta: 'El betabloqueador. Si ya lo tomaba, se mantiene, salvo choque o mala perfusión grave.' },
    { objetivo: 4, pregunta: '¿Cuándo se llama y cuándo se revisa a quien acaba de salir?', respuesta: 'Se llama en los primeros días y se revisa en una a dos semanas, con potasio y creatinina.' },
  ],
  resumen: [
    'Todo cambio en la lista necesita un letrero: sigue, cambia o se fue.',
    'Sin edema no quiere decir sin líquido. Pregunta por el peso, las almohadas y la tableta de diurético.',
    'Las cuatro familias se empiezan o se retoman en el hospital, si nada lo impide [1].',
    'Subir rápido evita muertes y reingresos cuando hay citas para vigilar [9].',
    'El plan termina con un nombre y un teléfono, no con «consulte a su médico».',
  ],
  referencias: [CRACIUN, ALEXANDRINO, ZAVALETA, KURISU, GARGANI, EMPULSE, DAPAACT, DUGGAN, STRONG],
  keywords: ['alta hospitalaria insuficiencia cardíaca', 'conciliación de medicamentos', 'iSGLT2 intrahospitalario', 'STRONG-HF', 'congestión residual', 'peso de referencia', 'seguimiento temprano', 'reingreso', 'regaliz y potasio'],
};
