/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (dosis y ritmo de la
 *     guía ESC de 2026), Gori 2026, Pandey 2026
 *     y los casos de Asri 2025 y Roger 2026 (imágenes).
 *   Solo el resumen: STRONG-HF, Rosano 2021 y BIOSTAT-CHF.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas.
 *
 * Diferencias entre fuentes: Craciun recoge aumentos cada una o dos semanas;
 * Pandey usa dos a cuatro semanas para el sacubitrilo con valsartán, y de cuatro
 * a seis en personas frágiles; Gori organiza controles a las 2, 4, 6, 9 y 12
 * semanas. STRONG-HF llegó a la dosis plena en dos semanas. El ensayo
 * TITRATION, con pocas semanas de diferencia, ya se cuenta en la clase 8.
 *
 * Cálculos propios: bisoprolol 1,25 → 2,5 → 5 → 10 son tres aumentos, 6 semanas
 * con dos entre cada uno. Carvedilol 3,125 → 6,25 → 12,5 → 25: tres aumentos.
 * Sacubitrilo con valsartán: dos aumentos, 4 semanas. Uno por mes: la cuarta
 * caja se abre al empezar el cuarto mes, tres meses después de la primera.
 */
import { ASRI, BIOSTAT, CRACIUN, GORI, PANDEY, ROSANO, STRONG } from './fuentes.mjs';

export default {
  titulo: 'Secuenciación y titulación de la terapia fundamental: inicio simultáneo o escalonado y metas de dosis',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Una hermana preocupada, un almanaque y cuatro cajas. De esa escena sale la clase de hoy: qué se empieza primero, qué puede ir junto, cada cuánto se sube y hasta dónde.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué las cuatro familias suelen empezar juntas en dosis bajas, reconocer cuándo no conviene y seguir el camino de cada dosis hasta su meta.',
  gancho: {
    titulo: 'Una caja por mes',
    texto: 'Dennis trae un almanaque de la ferretería. En enero escribió «sacubitrilo». En febrero, «bisoprolol». En marzo, «la del potasio». En abril, «la otra». Su hermano Harlin tiene cuarenta y cinco años y entrena a los niños de una escuela de fútbol en Turbo. Salió del hospital hace tres días con una fracción de eyección de 26 % y cuatro medicamentos nuevos para empezar el mismo día. «Cuatro de una vez me lo tumban», dice ella. «Entonces lo organicé: uno por mes, para ver cuál le cae mal». Harlin, sentado en la banca, no dice nada. Se ve que esa discusión ya la perdió en la casa.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/cuidadores-hija-y-mama.webp', ancho: 440, alto: 440,
      alt: 'Dos mujeres de una misma familia conversan en casa sobre el cuidado de la salud.',
      pie: 'Quien cuida suele tomar decisiones que nadie le ha preguntado. Conviene oírlas antes de corregirlas.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/ventriculo-dilatado-con-fevi-de-16.webp', ancho: 798, alto: 278,
      credito: { fuente: 'Asri N, Abdul-Razak S, Mokhtar MF, et al. Eur Heart J Case Rep. 2025;9(7):ytaf306, figura 2', url: 'https://doi.org/10.1093/ehjcr/ytaf306', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitó el texto inferior.' },
      alt: 'Dos ecocardiogramas del mismo corazón; una flecha señala el ventrículo izquierdo, grande y redondo, en los dos.',
      pie: 'Una mujer de cuarenta años, tres meses después de su parto. La flecha señala el ventrículo izquierdo, muy dilatado: su fracción de eyección era de 16 %. Le empezaron las cuatro familias juntas, en dosis bajas, y a los tres meses estaba en 56 % [2]. Un caso no prueba que el orden lo explique. Su enfermedad, además, a veces se recupera.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/torax-con-corazon-grande-y-derrames.webp', ancho: 661, alto: 508,
      credito: { fuente: 'Roger D, Shaker W, Siddiqi Z, et al. Clin Case Rep. 2026;14(8):e73273, figura 1', url: 'https://doi.org/10.1002/ccr3.73273', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografía de tórax con el corazón grande y las bases de los dos pulmones borradas por líquido, más la derecha.',
      pie: 'Un hombre de sesenta y nueve años con infarto, una válvula enferma y fracción de eyección de 25 a 30 %. El corazón ocupa más de lo debido y hay líquido en las dos bases, sobre todo a la derecha. A alguien así primero se le saca el líquido y se le estabiliza. El betabloqueador espera.',
    },
  ],
  activacion: [
    { pregunta: 'Si empiezas cuatro medicamentos el mismo día y aparece un mareo, ¿cómo sabes cuál fue?', respuesta: 'Casi siempre se puede deducir, porque cada uno tiene su huella: el pulso habla del betabloqueador, el potasio del antagonista de la aldosterona, la presión del sacubitrilo con valsartán. Por eso se mide después de empezar.' },
    { pregunta: '¿Qué pierde alguien que espera tres meses para completar las cuatro familias?', respuesta: 'La protección de las que aún no toma, justo en los meses en que es más fácil volver al hospital.' },
  ],
  objetivos: [
    'Explicar por qué se prefiere empezar pronto las cuatro familias en dosis bajas.',
    'Reconocer a la persona que necesita otro orden y decir qué va primero en su caso.',
    'Ubicar la dosis de inicio, los escalones y la meta de cada familia.',
    'Convertir una fórmula en un calendario con aumentos, laboratorios y responsable.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Inicio simultáneo', definicion: 'Las cuatro familias empiezan el mismo día o en pocos días, todas en dosis baja.' },
    { icono: 'Layers', termino: 'Inicio escalonado', definicion: 'Se empieza por una o dos y las demás entran después, en un orden pensado para esa persona.' },
    { icono: 'LineChart', termino: 'Escalón', definicion: 'Cada aumento de dosis. En el betabloqueador y en el sacubitrilo con valsartán suele ser el doble de la anterior.' },
    { icono: 'Target', termino: 'Dosis máxima tolerada', definicion: 'La más alta que la persona aguanta bien. Si no llega a la meta, esta es la suya, y se conserva.' },
  ],
  mapa: {
    centro: 'Empezar y subir las cuatro familias',
    ramas: [
      { titulo: 'Juntas', icono: 'Users', nodos: ['Persona estable y sin congestión', 'Presión, pulso y potasio con espacio', 'Alguien que la controle'] },
      { titulo: 'En otro orden', icono: 'Shuffle', nodos: ['Presión baja: iSGLT2 primero', 'Congestión: betabloqueador después', 'Potasio alto: el antagonista espera'] },
      { titulo: 'Subir', icono: 'LineChart', nodos: ['Cada una o dos semanas', 'Un escalón, un control'] },
      { titulo: 'Sin escalones', icono: 'CheckCircle2', nodos: ['iSGLT2: 10 mg desde el inicio'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que el almanaque no muestra',
      parrafos: [
        'No le digas a Dennis que está equivocada. Pensó con lógica: si meto una cosa a la vez, sabré cuál hace daño. Durante años los médicos hicieron algo parecido.',
        'Pero cuenta con ella los cuadritos. La cuarta caja se abre en abril. Son tres meses con el corazón de Harlin protegido a medias. Y como la primera también hay que subirla, y la segunda, el plan completo se va hasta el segundo semestre.',
        'La revisión que recoge la guía europea de 2026 propone lo contrario: **llegar pronto a las cuatro familias en dosis que la persona tolere** y aumentarlas cada una o dos semanas con control [1]. La razón es que cada familia protege por un camino distinto. La que falta no la reemplaza ninguna de las otras, por alta que esté.',
        'Hay una parte incómoda que también se debe contar. Nadie ha demostrado cuál es el mejor orden en quien tiene varias dificultades a la vez. La misma revisión lo reconoce entre las preguntas pendientes [1]. Lo que está claro es que esperar por costumbre no ayuda.',
      ],
    },
    {
      titulo: 'Todos trotan',
      parrafos: [
        'Harlin habla por primera vez cuando le preguntas cómo empieza un entrenamiento. «Todos trotando», responde. ¿Y no sería más seguro que calentara uno, y la otra semana el siguiente? Se ríe. «Profe, así no jugamos nunca».',
        'Es la idea. Nadie arranca corriendo a toda velocidad. Trotan los once, suave, mirando si alguno cojea. **Lo que da seguridad es la dosis baja y el ojo encima, no la fila.**',
        'Ahora bien, para trotar hay que estar en condiciones. Le preguntas y mides. Presión de ciento doce sobre setenta, sin mareo al pararse. Pulso de ochenta y ocho. El examen de la salida dice potasio de 4,3 y riñón normal. Duerme acostado y no tiene los pies hinchados.',
        'Con esos datos, Harlin está en el grupo de menor riesgo. En una persona así, casi siempre se pueden empezar las cuatro en paralelo, a dosis bajas [1]. Es lo que hizo el equipo del hospital. Lo que les faltó fue explicarlo.',
      ],
    },
    {
      titulo: 'Los que calientan aparte',
      parrafos: [
        'No todo el mundo puede salir a la cancha igual. Un documento europeo describió nueve perfiles según el pulso, la presión, el riñón, el potasio y la congestión, para acomodar el tratamiento a cada uno [3]. No hace falta memorizarlos. Hace falta una pregunta: ¿qué es lo que más limita hoy a esta persona?',
        'Si es la **congestión**, primero se saca el líquido. El betabloqueador se empieza o se aumenta cuando la persona ya no está encharcada [1]. Los demás no tienen por qué esperar.',
        'Si es la **presión baja**, el iSGLT2 y el antagonista de la aldosterona casi no la mueven, así que suelen ir adelante. El betabloqueador puede entrar en dosis baja si el pulso está alto. El sacubitrilo con valsartán llega de último, en la dosis más pequeña [1].',
        'Si es el **potasio**, el que espera es el antagonista de la aldosterona. El iSGLT2 no depende de ese número y puede empezar [1]. Si es el **riñón**, se avanza con dosis bajas y laboratorio temprano. Y en alguien muy frágil conviene mover una sola cosa cada vez [1].',
        'Fíjate en lo que se repite. El obstáculo detiene a una familia. **Nunca a las cuatro.**',
      ],
    },
    {
      titulo: 'Escalón por escalón',
      parrafos: [
        'Dennis quiere saber cuánto falta para «la dosis de verdad». Es una pregunta excelente, y se contesta con el almanaque en la mano.',
        'El iSGLT2 ya llegó: diez miligramos desde el primer día. La espironolactona empezó en veinticinco, que ya está dentro de su rango; si el potasio lo permite, puede pasar a cincuenta.',
        'El sacubitrilo con valsartán tiene tres presentaciones, así que son dos subidas. El bisoprolol sube de 1,25 a 2,5, luego a cinco y después a diez. Son tres. Con dos semanas entre una y otra, el bisoprolol tarda **seis semanas como mínimo** en llegar a su meta.',
        '¿Se pueden subir los dos el mismo día? En el ensayo más intensivo se hizo casi todo en dos semanas, con visitas muy seguidas [4]. En la consulta de todos los días es más llevadero alternarlos. Así, si aparece un mareo, sabes qué cambió.',
        'Tampoco hay una velocidad única. Un consenso reciente deja de dos a cuatro semanas entre los escalones del sacubitrilo con valsartán, y las estira de cuatro a seis en personas mayores o frágiles [5]. Se sube al ritmo en que alguien pueda mirar.',
      ],
    },
    {
      titulo: 'Un aumento, un control',
      parrafos: [
        'Cada escalón deja una pregunta pendiente. La presión, el potasio y la creatinina se revisan una o dos semanas después de empezar y de cada aumento del sacubitrilo con valsartán [1]. El pulso y el peso, cada vez que se toca el betabloqueador. El potasio, a la semana de iniciar la espironolactona.',
        'En el ensayo que mejor probó este camino, a los noventa días la mitad de las personas tomaba la dosis plena del betabloqueador y del freno de la angiotensina. Con el cuidado habitual lo lograron entre dos y cuatro de cada cien [4]. No eran personas distintas. **Eran las mismas, con cita.**',
        'Ahí está el problema de Harlin. Vive en Turbo, y su control de cardiología es en Medellín, dentro de tres meses. A ese ritmo la dosis se queda dormida.',
        'Entonces preguntas qué hay cerca. Hay un médico general que lo puede ver cada dos semanas. Hay un laboratorio que saca potasio y creatinina. Y estás tú, para tomarle presión y pulso los sábados, antes del entrenamiento. Se lo escribes a la cardióloga y ella responde con un plan por escaleras: qué se sube, con qué datos y cuándo hay que llamarla.',
      ],
    },
    {
      titulo: 'El almanaque, corregido',
      parrafos: [
        'Le devuelves a Dennis su almanaque. Pero antes le preguntas algo que venía asomándose desde el principio. «¿Por qué tienes tanto miedo de que lo tumben?». Baja la voz. Su papá murió en un hospital, hace ocho años, el mismo día en que le cambiaron todos los remedios. Nadie les explicó nada. Ella se prometió que con Harlin iba a estar pendiente.',
        'Eso no se responde con un ensayo. Se responde dándole un trabajo de verdad. Le entregas la libreta. Ella anotará presión, pulso y peso cada mañana. Y se aprende las tres señales que no esperan al sábado: un desmayo, la lengua o los labios hinchados, un pulso por debajo de cincuenta con malestar.',
        'Después corrigen los meses. En enero van las cuatro. En el segundo cuadrito, el laboratorio. En el tercero, la primera subida. Dennis mira la hoja llena de colores y la compara con la suya. «Es más enredado», dice. Lo piensa. «Pero aquí no estoy esperando que algo salga mal. Estoy mirando».',
        'A las diez semanas, Harlin toma la dosis completa del sacubitrilo con valsartán y cinco miligramos de bisoprolol. Se quedó ahí un tiempo, porque su pulso ya va en sesenta y dos. No es un fracaso: la meta orienta, y cada persona llega hasta donde tolera [1]. Los sábados llega a la farmacia con el silbato puesto. Detrás de él viene Dennis, con la libreta. Ella no juega, pero no falta a un entrenamiento.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Qué limita hoy a esta persona?',
      alt: 'La congestión, la presión baja y el potasio alto cambian el orden, pero ninguno de los tres detiene a las cuatro familias.',
      preguntas: [
        { pregunta: '¿Tiene líquido acumulado?', respuestas: [
          { cuando: 'Sí', hacer: 'Primero el diurético. El betabloqueador espera a que esté seca.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mira la presión.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La sistólica está por debajo de 100?', respuestas: [
          { cuando: 'Sí', hacer: 'iSGLT2 y antagonista de la aldosterona adelante. ARNI o IECA al final, en la dosis mínima.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mira el potasio.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El potasio pasa de 5,0?', respuestas: [
          { cuando: 'Sí', hacer: 'El antagonista de la aldosterona espera. El iSGLT2 puede empezar.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Las cuatro en dosis baja, con control a la semana.', tono: 'bien' },
        ] },
      ],
      nota: 'Orienta la conversación; el orden lo define quien formula. Con desmayo, choque o ahogo en reposo no se titula: se remite.',
      fuente: 'referencias 1 y 3.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'De la primera dosis a la meta',
      alt: 'El iSGLT2 ya empieza en su meta; el ARNI necesita dos aumentos y los betabloqueadores, tres o más.',
      columnas: ['Medicamento', 'Inicio', 'Escalones usuales', 'Meta'],
      filas: [
        ['Sacubitrilo con valsartán', '24/26 o 49/51 mg cada 12 horas', '24/26 · 49/51 · 97/103', '97/103 mg cada 12 horas'],
        ['Enalapril, si no hay ARNI', '2,5 mg cada 12 horas', '2,5 · 5 · 10', '10 a 20 mg cada 12 horas'],
        ['Bisoprolol', '1,25 mg al día', '1,25 · 2,5 · 5 · 10', '10 mg al día'],
        ['Carvedilol', '3,125 mg cada 12 horas', '3,125 · 6,25 · 12,5 · 25', '25 mg cada 12 horas'],
        ['Metoprolol succinato', '12,5 a 25 mg al día', '25 · 50 · 100 · 200', '200 mg al día'],
        ['Espironolactona', '12,5 a 25 mg al día', '25 · 50', '25 a 50 mg al día'],
        ['Dapagliflozina o empagliflozina', '10 mg al día', 'Ninguno', '10 mg al día'],
      ],
      nota: 'Inicio y meta salen de la revisión alineada con la guía de 2026. Los escalones resultan de duplicar la dosis anterior. El carvedilol puede llegar a 50 mg cada 12 horas en algunas personas de más de 85 kilos.',
      fuente: 'referencias 1 y 5.',
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Personas con la dosis plena a los noventa días',
      alt: 'Con visitas frecuentes, entre 49 y 84 de cada 100 tomaban la dosis plena; con el cuidado habitual, 2, 4 y 46 según la familia.',
      eje: 'Personas en dosis plena, por cada 100',
      barras: [
        { etiqueta: 'IECA, ARA-II o ARNI, plan intensivo', valor: 55, rotulo: '55', tono: 'bien' },
        { etiqueta: 'IECA, ARA-II o ARNI, habitual', valor: 2, rotulo: '2', tono: 'alerta' },
        { etiqueta: 'Betabloqueador, plan intensivo', valor: 49, rotulo: '49', tono: 'bien' },
        { etiqueta: 'Betabloqueador, habitual', valor: 4, rotulo: '4', tono: 'alerta' },
        { etiqueta: 'Antagonista de la aldosterona, plan intensivo', valor: 84, rotulo: '84', tono: 'bien' },
        { etiqueta: 'Antagonista de la aldosterona, habitual', valor: 46, rotulo: '46', tono: 'alerta' },
      ],
      nota: 'Todas habían estado hospitalizadas por insuficiencia cardíaca. El ensayo no incluyó un plan con iSGLT2.',
      fuente: 'referencia 4.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'Un calendario posible para Harlin',
      alt: 'Las cuatro familias empiezan el mismo día, el laboratorio llega a la semana y las dosis suben por turnos cada dos semanas.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Las cuatro, en dosis baja', texto: 'Presión, pulso y peso anotados desde la primera mañana.', tono: 'bien' },
        { cuando: 'Semana 1', titulo: 'Potasio y creatinina', texto: 'Sin este resultado no se sube nada.', tono: 'alerta' },
        { cuando: 'Semana 2', titulo: 'Sube el sacubitrilo con valsartán', texto: 'A 49/51 mg. Nuevo laboratorio una o dos semanas después.', tono: 'normal' },
        { cuando: 'Semana 4', titulo: 'Sube el bisoprolol', texto: 'A 2,5 mg, si no hay congestión y el pulso lo permite.', tono: 'normal' },
        { cuando: 'Semana 6', titulo: 'Sacubitrilo con valsartán en la meta', texto: 'A 97/103 mg, con laboratorio después.', tono: 'normal' },
        { cuando: 'Semana 8', titulo: 'Bisoprolol a 5 mg', texto: 'Se revisa el pulso antes de pensar en 10 mg.', tono: 'normal' },
      ],
      nota: 'Es un ejemplo para una persona estable, con las cifras de las referencias. No es un protocolo: cada paso lo ordena quien formula.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Subir sin adelantarse',
      texto: 'Antes de un escalón, mira el dato que dejó pendiente el escalón anterior. Si ese resultado no existe, lo que toca hoy es el laboratorio, no la dosis.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer sale del hospital con las cuatro familias en dosis baja. Está seca, con buena presión y potasio de 4,4. Te pide consejo: quiere empezar solo una para «no cargar el cuerpo». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que empiece por la más fuerte y agregue otra cuando la tolere bien.', correcta: false, retro: 'Es el camino de Dennis. Deja sin cubrir tres caminos distintos del daño, y ninguna familia es «la más fuerte» que reemplace a otra.' },
        { texto: 'Que son dosis pequeñas y cada una cubre algo que las otras no.', correcta: true, retro: 'Correcto. En alguien estable casi siempre se pueden empezar en paralelo [1]. La seguridad la dan la dosis baja y el control de la próxima semana.' },
        { texto: 'Que duplique la primera para compensar las que deja en la caja.', correcta: false, retro: 'Subir una no reemplaza a las otras y aumenta los efectos adversos. Dosis bajas de las cuatro suelen ser mejor plan.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre tiene la sistólica en 94, sin mareo, pulso de 84, potasio de 4,5 y nada de edema. Aún no toma ninguna de las cuatro. ¿Por dónde es razonable empezar?',
      opciones: [
        { texto: 'Por el sacubitrilo con valsartán, que es el que más protege el corazón.', correcta: false, retro: 'Es el que más baja la presión. En él llega de último y en la dosis mínima [1].' },
        { texto: 'Por ninguna, hasta que la presión sistólica pase de cien por sí sola.', correcta: false, retro: 'Una presión baja sin síntomas no impide tratar. Esperar lo deja sin protección por un número que no lo molesta.' },
        { texto: 'Por el iSGLT2 y la espironolactona, que casi no bajan la presión.', correcta: true, retro: 'Eso es. Y con el pulso en 84, el betabloqueador en dosis baja puede ser el siguiente [1].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Hace dos semanas subieron el sacubitrilo con valsartán. Hoy toca el siguiente aumento, pero la persona no se hizo el laboratorio. Se siente bien. ¿Qué propones?',
      opciones: [
        { texto: 'Conseguir hoy el potasio y la creatinina, y subir con ese resultado.', correcta: true, retro: 'Así es. El escalón anterior dejó una pregunta abierta. Un potasio alto puede no sentirse.' },
        { texto: 'Subir de una vez, y pedir el laboratorio después del nuevo aumento.', correcta: false, retro: 'Si el potasio ya venía alto, el aumento lo empuja más. Y no sabrás cuál de los dos escalones lo causó.' },
        { texto: 'Regresar a la dosis de antes, porque no hay control que la respalde.', correcta: false, retro: 'No hay ningún dato que obligue a bajar. Falta información, y eso se resuelve con un examen.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira los escalones del metoprolol', texto: 'En la ficha, separa las dosis para la presión alta de las que se usan en la insuficiencia cardíaca. No son las mismas.', boton: 'Ver metoprolol', ruta: '/vademecum/metoprolol' },
    { titulo: 'Arma un plan completo', texto: 'Practica con casos de insuficiencia cardíaca en los que hay que decidir qué va primero y qué puede esperar.', boton: 'Resolver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuándo llegaría a su meta?',
    enunciado: 'Una mujer de cincuenta y cuatro años empieza hoy carvedilol de 3,125 mg cada doce horas y sacubitrilo con valsartán de 24 con 26 mg cada doce horas. Está estable. Su médica planea un aumento cada dos semanas, alternando los dos. Te pregunta cuánto va a durar «esta subidera».',
    pasos: [
      { titulo: 'Cuenta los escalones del carvedilol', accion: 'De 3,125 a 6,25, a 12,5 y a 25. Son tres aumentos.', porque: 'Cada escalón es el doble del anterior, y la meta es ocho veces la primera dosis.' },
      { titulo: 'Cuenta los del otro', accion: 'De 24 con 26 a 49 con 51, y a 97 con 103. Son dos aumentos.', porque: 'Solo hay tres presentaciones.' },
      { titulo: 'Suma', accion: 'Tres más dos son cinco aumentos. Con dos semanas entre cada uno, el quinto cae en la semana diez.', porque: 'El primero ocurre en la semana dos, así que cinco por dos da diez.' },
      { titulo: 'Agrega los controles', accion: 'Laboratorio una o dos semanas después de cada aumento del sacubitrilo con valsartán. Pulso y peso antes de cada aumento del carvedilol.', porque: 'Cada familia deja una huella distinta [1,6].' },
      { titulo: 'Díselo bien', accion: '«Unas diez semanas si todo va parejo. Si el cuerpo pide pausa, se hace la pausa y no se pierde lo ganado».', porque: 'Quien conoce el largo del camino no se asusta con cada cambio.' },
    ],
    conclusion: 'Diez semanas es el plan, no una promesa. Si se queda en 12,5 mg de carvedilol, esa es su dosis máxima tolerada, y protege.',
  },
  practica: {
    titulo: 'Dos fórmulas, dos órdenes',
    objetivo: [2, 3],
    enunciado: 'Dos personas empiezan tratamiento. Miladis tiene cincuenta años, sistólica de 124, pulso de 92, potasio de 4,2, riñón normal y está seca. Don Saúl tiene setenta y nueve, camina con bastón, sistólica de 102, pulso de 66, potasio de 5,2 y una filtración de 38. Tampoco tiene edema.',
    preguntas: ['¿A quién se le podrían empezar las cuatro familias juntas?', '¿Cuál familia espera en el caso de don Saúl, y cuál puede arrancar?', '¿Cada cuánto subirías en cada uno?'],
    pistas: ['Compara a cada uno con el perfil de menor riesgo.', 'Busca primero el dato que más limita.', 'En una persona frágil se mueve una sola cosa cada vez.'],
    solucion: [
      'A Miladis. Presión, pulso, potasio y riñón dejan espacio, y no está congestionada.',
      'En don Saúl espera el antagonista de la aldosterona, porque el potasio pasa de 5,0. El iSGLT2 puede arrancar: ni el potasio ni una filtración de 38 lo impiden.',
      'El betabloqueador puede entrar en dosis baja, con cuidado por el pulso de 66. El ARNI o el IECA, en la dosis mínima y con laboratorio temprano, porque pueden subir el potasio.',
      'En Miladis, cada una o dos semanas. En don Saúl, un cambio cada vez y escalones más separados: un consenso habla de cuatro a seis semanas en personas mayores y frágiles [5].',
      'El orden lo decide quien formula. Tú le llevas los datos y la pregunta.',
    ],
  },
  caso: {
    titulo: 'El betabloqueador y las tres almohadas',
    objetivo: [2, 4],
    contexto: 'Un hombre de sesenta y dos años con fracción de eyección de 30 % recibió ayer la fórmula completa: sacubitrilo con valsartán, bisoprolol, espironolactona y dapagliflozina, todas en dosis de inicio, y furosemida. Presión de 118 sobre 72, pulso de 96, potasio de 4,4. Tiene edema hasta la rodilla y duerme casi sentado. No se ahoga en reposo. No ha empezado nada.',
    pregunta: '¿Qué le planteas a quien formuló?',
    opciones: [
      { texto: 'Que las cuatro esperen hasta que se le quite toda la hinchazón de las piernas.', correcta: false, retro: 'La congestión frena al betabloqueador, no a las demás. Esperar con todo es el error que más tiempo cuesta.' },
      { texto: 'Empezar hoy el diurético y las otras tres, y dejar el bisoprolol para cuando esté seco.', correcta: true, retro: 'Correcto. El betabloqueador se empieza sin congestión importante [1]. Pides control en pocos días, con peso, y la fecha para sumarlo.' },
      { texto: 'Empezar solo por el bisoprolol, ya que tiene el pulso en noventa y seis.', correcta: false, retro: 'Ese pulso es probablemente un esfuerzo por compensar. Frenarlo ahora, con tanto líquido, puede descompensarlo.' },
      { texto: 'Empezar las cuatro hoy mismo, porque la presión y el potasio lo permiten.', correcta: false, retro: 'Dos datos lo permiten, el tercero no. Con edema hasta la rodilla y durmiendo sentado, el betabloqueador debe esperar unos días.' },
    ],
  },
  errores: [
    { error: 'Empezar una familia, llevarla al tope y solo entonces pensar en la siguiente.', correccion: 'Las cuatro pronto y en dosis bajas. Después se suben por turnos [1].' },
    { error: 'Detener todo el tratamiento porque uno de los medicamentos encontró un obstáculo.', correccion: 'El potasio alto detiene al antagonista de la aldosterona. La congestión, al betabloqueador. Los demás siguen.' },
    { error: 'Duplicar la dapagliflozina o la empagliflozina «para completar la titulación».', correccion: 'En la insuficiencia cardíaca su dosis es de 10 mg desde el primer día [1]. No tiene escalones.' },
    { error: 'Bajar a la primera dosis a quien no llegó a la meta.', correccion: 'Se deja en la más alta que tolere. Pasar de la mitad de la meta se asoció con resultados parecidos a los de la dosis completa [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué no conviene empezar una familia por mes?', respuesta: 'Porque deja varios meses sin protección por los caminos que faltan. Las dosis bajas de las cuatro, con control, protegen antes.' },
    { objetivo: 2, pregunta: 'Presión baja sin síntomas: ¿qué familias suelen ir adelante?', respuesta: 'El iSGLT2 y el antagonista de la aldosterona, que casi no bajan la presión. El betabloqueador en dosis baja si el pulso está alto, y el ARNI o el IECA al final.' },
    { objetivo: 3, pregunta: '¿Cuántos aumentos separan 1,25 mg de bisoprolol de su meta?', respuesta: 'Tres: a 2,5, a 5 y a 10 mg. Con dos semanas entre cada uno, son seis semanas.' },
    { objetivo: 4, pregunta: '¿Qué dato se necesita antes de subir otra vez el sacubitrilo con valsartán?', respuesta: 'Presión y síntomas, y el potasio y la creatinina tomados una o dos semanas después del aumento anterior.' },
  ],
  resumen: [
    'En una persona estable y sin congestión, las cuatro familias suelen empezar juntas en dosis bajas [1].',
    'Si algo la limita, cambia el orden. El obstáculo detiene a una familia, no a las cuatro.',
    'Se sube cada una o dos semanas, por turnos, y más despacio en personas frágiles.',
    'El iSGLT2 no tiene escalones. El betabloqueador es el que más tiene.',
    'Cada aumento necesita su control. Sin resultado, no hay siguiente escalón.',
  ],
  referencias: [CRACIUN, ASRI, ROSANO, STRONG, PANDEY, GORI, BIOSTAT],
  keywords: ['secuenciación de la terapia', 'titulación', 'inicio simultáneo', 'dosis objetivo', 'sacubitrilo valsartán dosis', 'bisoprolol dosis', 'insuficiencia cardíaca', 'STRONG-HF'],
};
