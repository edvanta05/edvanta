/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo: Craciun 2026 (dosis, precauciones) y YAU (inicio según
 *     filtración, hongos, cetoacidosis, cirugía, diurético).
 *   Solo el resumen: DAPA-HF, EMPEROR-Reduced, DELIVER, EMPEROR-Preserved, el
 *     metaanálisis de cinco ensayos, EMPULSE y Berg 2021.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas.
 *
 * Las cifras coinciden con las clases de iSGLT2 del curso de diabetes, que tratan
 * el mecanismo renal y la seguridad con detalle. Aquí el ángulo es la persona con
 * insuficiencia cardíaca, tenga diabetes o no.
 *
 * Diferencias entre fuentes: filtración para empezar mayor de 25 (Sharma 2022) o
 * desde 20 (Yau y las guías renales citadas en el otro curso); pausa antes de
 * cirugía de dos a cuatro días.
 *
 * Cálculos propios: DAPA-HF, 21,2 − 16,3 = 4,9 puntos; 100 ÷ 4,9 = 20,4, que se
 * redondea hacia arriba a 21. EMPEROR-Reduced, 24,7 − 19,4 = 5,3; 100 ÷ 5,3 = 19.
 */
import { BERG, CRACIUN, DAPAHF, DELIVER, EMPEROR_P, EMPEROR_R, EMPULSE, META5, YAU } from './fuentes.mjs';

export default {
  titulo: 'Inhibidores de SGLT2 en IC: dapagliflozina y empagliflozina',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. En la clase de hoy hay una profesora que no se cree nada si no le muestran las cuentas. Tiene razón. Vamos a hacerlas con ella, con números que caben en un tablero, para responder por qué un medicamento para el azúcar termina en la bolsa de alguien que no tiene azúcar.' },
  objetivo: 'El objetivo de esta clase es que puedas explicarle este medicamento a una persona con insuficiencia cardíaca, con o sin diabetes, y decirle con claridad cuándo se toma, cuándo se pausa y qué señales no se dejan pasar.',
  gancho: {
    titulo: 'La devolución',
    texto: '«Vengo a devolver esto. Se equivocaron de paciente». Nelly pone sobre el mostrador una caja sellada de dapagliflozina. Tiene cuarenta y ocho años y enseña matemáticas en un colegio de Sincelejo. Hace un mes le encontraron una fracción de eyección de 33 %. Buscó el nombre en el celular y leyó «diabetes». Trae su último examen para demostrarlo: glucosa de ochenta y nueve. «Yo no soy diabética. Y no me voy a tomar una pastilla para una enfermedad que no tengo». Mira el reloj. Tiene clase con noveno a las once.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una joven con uniforme azul escribe en un cuaderno, junto a unos libros y un modelo de moléculas.',
      pie: 'Haz la cuenta tú antes de que te la pidan. Quien pregunta por los números está tratando de decidir, y una buena cuenta convence más que un «hágame caso».',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/pulmon-congestivo-en-tomografia.webp', ancho: 750, alto: 210,
      credito: { fuente: 'Suciadi LP, William Y, Jorizal P, et al. Cureus. 2021;13(5):e15120, figura 2', url: 'https://doi.org/10.7759/cureus.15120', licencia: 'CC BY 3.0', cambios: 'Recorte: paneles A, B y C.' },
      alt: 'Tres cortes de tomografía del tórax: un corazón agrandado y dos pulmones con líneas blancas engrosadas.',
      pie: 'Así se ve lo que se quiere evitar. En A, el corazón agrandado. En B y C, las paredes finas que separan el pulmón aparecen gruesas, porque se llenaron de líquido. Una hospitalización por insuficiencia cardíaca suele empezar aquí.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/vena-cava-llena-en-ecografia.webp', ancho: 635, alto: 205,
      credito: { fuente: 'Koratala A, Ibrahim M, Gudlawar S. POCUS J. 2024;9(1):16–9, figura 1', url: 'https://doi.org/10.24908/pocus.v9i1.16985', licencia: 'CC BY 4.0', cambios: 'Recorte: imágenes superiores.' },
      alt: 'Ecografía de la vena cava inferior, que aparece como una banda oscura y ancha de cerca de tres centímetros.',
      pie: 'La banda oscura es la vena cava de un hombre de cincuenta y tres años con fracción de eyección reducida, en diálisis. Mide cerca de tres centímetros: está repleta de líquido. Antes de sumar o quitar un medicamento que hace orinar, alguien tiene que saber si la persona está llena o seca.',
    },
  ],
  activacion: [
    { pregunta: '¿Qué le dirías a Nelly antes de que guarde la caja y se vaya?', respuesta: 'Que no hubo error de paciente. Este medicamento se estudió en personas con insuficiencia cardíaca, y muchas no tenían diabetes. Les sirvió igual.' },
    { pregunta: 'Si este medicamento saca azúcar por la orina, ¿a Nelly se le puede bajar demasiado?', respuesta: 'Es muy poco probable. Solo deja salir una parte, y el cuerpo compensa. En el ensayo con dapagliflozina no hubo más bajones de azúcar que con placebo.' },
  ],
  objetivos: [
    'Explicar por qué se usa en insuficiencia cardíaca aunque la persona no tenga diabetes.',
    'Interpretar una reducción de riesgo y convertirla en un número que se pueda contar.',
    'Reconocer la dosis, el momento de inicio y el cambio de creatinina que se espera.',
    'Decidir cuándo se pausa, qué se hace con los hongos y con el diurético, y cuándo se remite.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'SGLT2', definicion: 'Transportador del riñón que devuelve a la sangre la glucosa y el sodio ya filtrados. Al frenarlo, los dos salen en la orina [1].' },
    { icono: 'Calculator', termino: 'Número necesario a tratar', definicion: 'Cuántas personas deben tomar un medicamento, durante un tiempo dado, para que una evite el problema. Mientras más pequeño, mejor.' },
    { icono: 'AlertTriangle', termino: 'Cetoacidosis', definicion: 'Acumulación de ácidos cuando el cuerpo quema grasa sin suficiente insulina. Con este medicamento puede ocurrir con glucosa casi normal. Es infrecuente [2].' },
    { icono: 'Bug', termino: 'Micosis genital', definicion: 'Infección por hongos en los genitales, con picazón y enrojecimiento. Aparece más con este medicamento, sobre todo en los primeros meses [1].' },
  ],
  mapa: {
    centro: 'iSGLT2 en el corazón',
    ramas: [
      { titulo: 'Para quién', icono: 'Users', nodos: ['Con diabetes tipo 2 o sin ella', 'Con FEVI baja o conservada'] },
      { titulo: 'Cuánto', icono: 'Pill', nodos: ['10 mg al día', 'Sin escalera de dosis'] },
      { titulo: 'Qué evita', icono: 'ShieldCheck', nodos: ['Hospitalizaciones', 'Muertes cardiovasculares'] },
      { titulo: 'Qué se espera', icono: 'LineChart', nodos: ['La creatinina sube un poco', 'Se orina algo más'] },
      { titulo: 'Se pausa', icono: 'Clock', nodos: ['Ayuno o vómito', 'Cirugía mayor'] },
      { titulo: 'No se usa', icono: 'XCircle', nodos: ['Diabetes tipo 1', 'Embarazo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un nombre que se quedó corto',
      parrafos: [
        'La caja no está equivocada. Lo que se quedó viejo es la etiqueta mental. Estos medicamentos nacieron para bajar la glucosa. Mientras se vigilaba que no hicieran daño al corazón, apareció algo que nadie estaba buscando: menos gente llegaba al hospital con insuficiencia cardíaca.',
        'La pregunta siguiente fue atrevida. ¿Y si el beneficio no dependía de la glucosa? Para saberlo había que dárselo a personas que no tuvieran diabetes.',
        'Eso hizo un ensayo con dapagliflozina. Reunió a cuatro mil setecientas cuarenta y cuatro personas con fracción de eyección reducida, con diabetes y sin ella. **El resultado fue parecido en los dos grupos** [3]. Un año después, otro ensayo con empagliflozina encontró lo mismo [4]. Después se probaron en personas con la fracción de eyección por encima de cuarenta por ciento, y también ayudaron [5,6].',
        'Le giras la pantalla a Nelly para que lea esa línea. La lee dos veces. «O sea que aquí no es para el azúcar». No. Aquí es para el corazón. Es la cuarta familia de la terapia fundamental, y le corresponde a ella tanto como a su vecina que sí tiene diabetes.',
        'Le queda una duda, y es buena. «¿No se me va a ir el azúcar al piso?». En ese ensayo los bajones de azúcar fueron igual de raros con el medicamento que con placebo [3]. El riñón deja escapar una parte de la glucosa, y el hígado fabrica la que falta. Otra cosa es quien además usa insulina o una sulfonilurea. Esa persona sí necesita que alguien le revise las dosis.',
      ],
    },
    {
      titulo: 'Las cuentas en el tablero',
      parrafos: [
        '«Bueno. ¿Y cuánto sirve?». Es la mejor pregunta del día.',
        'Durante año y medio, de cada cien personas con placebo, unas veintiuna empeoraron o murieron por causa del corazón. De cada cien con dapagliflozina, unas dieciséis [3]. Hay dos maneras honestas de decirlo. La primera es que el riesgo bajó cerca de una cuarta parte. La segunda es que hubo **cinco personas menos por cada cien**.',
        'La primera suena más grande. La segunda se entiende mejor. Nelly prefiere la segunda, y sola llega a la tercera. «Si son casi cinco por cada cien, entonces hay que tratar a unas veinte para que una se salve de eso». Con los decimales completos da veintiuna. Es el número necesario a tratar, y ella lo sacó de cabeza.',
        '«Un poquito más de medio salón», dice.',
        'Falta decirle lo que esa cuenta no dice. No se sabe cuál de las veintiuna será la afortunada. Y las otras veinte no pierden el tiempo: siguen protegidas del mismo riesgo mientras lo tomen. Al reunir cinco ensayos, con casi veintidós mil personas, las muertes cardiovasculares bajaron trece por ciento [7]. No es un milagro. Es una ventaja que se suma a las otras tres.',
      ],
    },
    {
      titulo: 'Diez miligramos, y ya',
      parrafos: [
        'Las otras familias obligan a subir escalones. Se empieza con poquito, se mide, se aumenta y se vuelve a medir. Esta no. La dosis de entrada y la de llegada son la misma: diez miligramos una vez al día, tanto de dapagliflozina como de empagliflozina [2]. Se toma con comida o sin ella.',
        'Además baja poco la presión. Eso la vuelve muy útil para quien llega con noventa y ocho de sistólica y no aguanta otra cosa. A veces es la primera que se puede empezar.',
        'Y actúa pronto. En el ensayo con dapagliflozina la diferencia ya era clara **a los veintiocho días** [8]. Ese dato cambia la conversación con quien quiere «esperar a la próxima cita» dentro de tres meses.',
        '¿Se puede empezar en el hospital? Sí, cuando la persona ya está estable. En un ensayo se inició empagliflozina hacia el tercer día de hospitalización, y a los noventa días había más personas con beneficio que con placebo [9]. Si alguien sale de alta por insuficiencia cardíaca y no la trae en la fórmula, vale la pena preguntar si fue una decisión o un olvido.',
      ],
    },
    {
      titulo: 'Por qué ayuda, hasta donde se sabe',
      parrafos: [
        'Nelly no suelta. «¿Y cómo lo hace?». Aquí la respuesta honesta es corta. **No se sabe del todo.** Se sabe lo que pasa en el riñón. Al frenar ese transportador, salen por la orina glucosa y sodio, y algo de agua. También baja la presión dentro del filtro [1].',
        'Pero la cantidad de líquido es pequeña para explicar tanto. Se han propuesto efectos sobre la inflamación, la energía de las células y otros caminos. Ninguno ha ganado la discusión.',
        'Lo del filtro tiene una consecuencia que verás en los exámenes. En las primeras semanas la creatinina sube un poco. Asusta, y no debería. Con el tiempo ocurre lo contrario: en el ensayo con empagliflozina, la filtración cayó medio punto al año, frente a más de dos puntos con placebo [4]. Un pequeño escalón al comienzo, y luego una pendiente más suave.',
        'Se puede empezar con una filtración desde veinte [1]. Una subida de creatinina de hasta treinta por ciento se acepta. Si pasa de ahí, se busca otra causa, y la primera que hay que descartar es que la persona esté deshidratada.',
      ],
    },
    {
      titulo: 'La hoja de instrucciones que nadie le dio',
      parrafos: [
        'La molestia más común da pena contarla. Como la orina lleva glucosa, los hongos encuentran comida. Hay picazón, enrojecimiento, a veces flujo. Pasa entre dos y cuatro veces más que con placebo, casi siempre en los primeros meses. Se trata, muchas veces con una sola dosis de antimicótico, y **no hay que suspender el medicamento** [1]. Dilo antes. Quien no lo sabe, lo suspende en silencio.',
        'Lo segundo es el agua. Este medicamento y la furosemida se potencian. Si la persona ya no está hinchada y empieza a marearse, quizá le sobra diurético, no iSGLT2. El médico puede bajarlo [1].',
        'Lo tercero es saber cuándo parar. Con vómito, diarrea o ayuno largo, se pausa y se retoma uno o dos días después de volver a comer y beber normal. Antes de una cirugía mayor se suspende unos tres días, y lo confirma el equipo que opera [1]. La razón es la cetoacidosis. Es rara, y más todavía en quien no tiene diabetes, pero grave.',
        'Y lo cuarto es a quién no dárselo. En la diabetes tipo 1 no se usa para tratar la insuficiencia cardíaca, porque ahí el riesgo de cetoacidosis es mucho mayor [2]. Tampoco en el embarazo. Nelly tiene cuarenta y ocho años. La pregunta se le hace igual, con naturalidad.',
      ],
    },
    {
      titulo: 'La tarea de noveno',
      parrafos: [
        'Faltan veinte minutos para las once. Nelly abre la caja que venía a devolver.',
        'No se la toma ahí. Primero quiere escribir. Saca un marcador y anota en la tapa tres cosas: «10 mg, en la mañana». «Si vomito, paro y llamo». «Creatinina en un mes: 0,8 es la de hoy». Luego levanta la cabeza. «¿Y esto hasta cuándo?». Mientras le sirva y lo tolere, le explicas. No es un tratamiento de treinta días. Es parte de las cuatro familias que sostienen el resultado [2].',
        'En agosto regresa por la caja número cinco. La creatinina subió a 0,9 y se quedó ahí. Tuvo picazón en la tercera semana, la contó, la trataron y siguió. Ya sube al segundo piso del colegio sin detenerse en el descanso.',
        'Trae una hoja impresa. Es un ejercicio para noveno: «En un estudio, 21,2 de cada 100 personas empeoraron sin el medicamento y 16,3 con él. ¿A cuántas hay que tratar para ayudar a una?». Al final de la hoja, con lapicero rojo, un estudiante había escrito: «Profe, ¿y usted sí se la toma?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'El mismo beneficio con la fracción de eyección baja y con la alta',
      alt: 'En los cuatro ensayos el riesgo quedó por debajo de 1, con cifras parecidas en fracción de eyección reducida y conservada.',
      eje: 'Riesgo de empeorar o morir por el corazón, comparado con placebo; 1 significa igual',
      barras: [
        { etiqueta: 'Dapagliflozina, FEVI reducida', valor: 0.74, min: 0.65, max: 0.85, rotulo: '0,74', tono: 'bien' },
        { etiqueta: 'Empagliflozina, FEVI reducida', valor: 0.75, min: 0.65, max: 0.86, rotulo: '0,75', tono: 'bien' },
        { etiqueta: 'Dapagliflozina, FEVI mayor de 40 %', valor: 0.82, min: 0.73, max: 0.92, rotulo: '0,82', tono: 'bien' },
        { etiqueta: 'Empagliflozina, FEVI mayor de 40 %', valor: 0.79, min: 0.69, max: 0.90, rotulo: '0,79', tono: 'bien' },
      ],
      referencia: { valor: 1, texto: 'Igual que el placebo' },
      nota: 'Cada ensayo tuvo su propio placebo y su propia duración. No sirve para decir que uno de los dos medicamentos sea mejor.',
      fuente: 'referencias 3, 4, 5 y 6.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Los primeros meses, sin sorpresas',
      alt: 'El beneficio aparece en el primer mes, la creatinina sube un poco al comienzo y los hongos se concentran en los primeros meses.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Dosis completa', texto: '10 mg al día. No hay que subirla [2].', tono: 'bien' },
        { cuando: 'Primeras semanas', titulo: 'Más orina', texto: 'Se revisa el peso y el mareo. Si está seco, se consulta por el diurético.', tono: 'alerta' },
        { cuando: 'Día 28', titulo: 'Ya se nota la diferencia', texto: 'Menos personas empeoran que con placebo [8].', tono: 'bien' },
        { cuando: 'Primer mes', titulo: 'Creatinina', texto: 'Se revisa sobre todo en quien tiene más riesgo. Hasta 30 % de aumento se acepta [1].', tono: 'normal' },
        { cuando: 'Primeros meses', titulo: 'Picazón', texto: 'Es cuando aparecen los hongos. Se tratan y se sigue.', tono: 'alerta' },
      ],
      nota: 'Si aparece vómito, dolor de abdomen o respiración agitada en cualquier momento, va a urgencias aunque la glucosa esté normal.',
      fuente: 'referencias 1, 2 y 8.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué hacer en cada situación',
      alt: 'Los hongos y un pequeño aumento de creatinina no obligan a suspender; el vómito, la cirugía y el malestar grave sí piden pausar o remitir.',
      columnas: ['Lo que te cuentan', 'Qué puede ser', 'Qué se hace'],
      filas: [
        ['«Me pica allá abajo»', 'Hongos', 'Tratar y seguir. Reforzar la higiene. Remitir si se repite o hay fiebre'],
        ['«Me mareo al pararme»', 'Le sobra diurético', 'Revisar peso y edema, y consultar si se baja la furosemida'],
        ['«Llevo dos días vomitando»', 'Riesgo de deshidratación y cetoacidosis', 'Pausar y llamar. Retomar 24 a 48 horas después de comer normal'],
        ['«Me operan el jueves»', 'Ayuno y estrés', 'Suspender unos tres días antes, confirmado por el equipo que opera'],
        ['«Vomito, me duele la barriga y respiro rápido»', 'Cetoacidosis', 'Urgencias ya. Decir allá que toma este medicamento y pedir cetonas'],
      ],
      nota: 'Las recomendaciones para cirugía van de dos a cuatro días. Sigue la que indique el equipo tratante.',
      fuente: 'referencias 1 y 2.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '21 personas',
      titulo: 'La cuenta de Nelly',
      texto: 'Son las que deben tomar dapagliflozina durante año y medio para que una evite empeorar o morir por el corazón. La cuenta sale de restar 16,3 de 21,2 y dividir 100 entre el resultado.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En el ensayo con empagliflozina, el problema ocurrió en 24,7 de cada 100 con placebo y en 19,4 de cada 100 con el medicamento, durante 16 meses. ¿Cómo lo cuentas bien?',
      opciones: [
        { texto: 'Que de cada cien personas tratadas, unas cinco menos empeoraron o murieron.', correcta: true, retro: 'Eso es: 24,7 menos 19,4 da 5,3. Si divides 100 entre 5,3, hay que tratar a unas 19 personas durante ese tiempo.' },
        { texto: 'Que el medicamento evita el problema en veinticinco de cada cien personas.', correcta: false, retro: 'El 25 % es la reducción relativa: una cuarta parte del riesgo que había. En personas, son cinco de cada cien.' },
        { texto: 'Que diecinueve de cada cien personas se curan gracias al medicamento.', correcta: false, retro: 'El 19,4 es quienes empeoraron a pesar de tomarlo. Y aquí nadie se cura: el riesgo baja.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un hombre sin diabetes toma empagliflozina por insuficiencia cardíaca. Lleva un día con vómito y diarrea y no retiene ni el agua. ¿Qué le indicas?',
      opciones: [
        { texto: 'Que siga igual, porque sin diabetes este medicamento no tiene riesgos.', correcta: false, retro: 'El riesgo de cetoacidosis es bajo sin diabetes, pero la deshidratación es real hoy mismo. Y con el riñón seco, los otros medicamentos también pesan.' },
        { texto: 'Que duplique la dosis cuando mejore, para recuperar los días que perdió.', correcta: false, retro: 'Las dosis perdidas no se recuperan. Diez miligramos es la dosis, siempre.' },
        { texto: 'Que la pause, que lo valoren hoy y que la retome cuando coma normal.', correcta: true, retro: 'Correcto. Se retoma uno o dos días después de comer y beber bien [1]. En la valoración también se revisan el diurético y los que suben el potasio.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Lee las indicaciones completas', texto: 'Abre la dapagliflozina y cuenta para cuántas enfermedades se usa hoy. Es la respuesta corta para quien llega a devolverla.', boton: 'Ver dapagliflozina', ruta: '/vademecum/dapagliflozina' },
    { titulo: 'Explícalo con un caso', texto: 'Resuelve casos de insuficiencia cardíaca y decide a quién le falta esta familia.', boton: 'Resolver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'Mareo a las tres semanas',
    enunciado: 'Un hombre de setenta años con fracción de eyección de 28 % empezó empagliflozina hace tres semanas. Bajó 3 kilos. Toma furosemida 80 mg al día, sacubitrilo con valsartán, bisoprolol y espironolactona. Hoy tiene presión de 94 sobre 58 y se marea al levantarse. No tiene edema ni ahogo. La creatinina pasó de 1,2 a 1,5.',
    pasos: [
      { titulo: 'Decide si está lleno o seco', accion: 'Sin edema, sin ahogo, con 3 kilos menos y mareo de pie: parece seco.', porque: 'La misma creatinina alta significa cosas opuestas en alguien congestionado y en alguien deshidratado.' },
      { titulo: 'Calcula el aumento', accion: '0,3 dividido entre 1,2 da 0,25: subió 25 %.', porque: 'Está dentro del 30 % que se acepta al comenzar [1]. El número solo no obliga a suspender nada.' },
      { titulo: 'Busca qué sobra', accion: 'La furosemida estaba calculada para cuando estaba hinchado.', porque: 'El iSGLT2 aumenta la orina cuando se junta con un diurético de asa [1]. La furosemida alivia, pero no es de las cuatro familias.' },
      { titulo: 'Llama hoy', accion: 'Cuentas el peso, la presión de pie, la creatinina y la ausencia de edema. Preguntas si conviene reducir la furosemida.', porque: 'Con mareo y presión de 94 puede caerse. No es para la próxima cita.' },
      { titulo: 'Cuida lo que protege', accion: 'Aclaras que las cuatro familias siguen, mientras el médico no diga otra cosa.', porque: 'La reacción usual es quitar «lo último que le pusieron». Aquí sería quitar lo equivocado.' },
    ],
    conclusion: 'Le sobra diurético. La propuesta es revisar la furosemida, no la empagliflozina, con control de peso, presión y creatinina en pocos días.',
  },
  practica: {
    titulo: 'Tres personas en la fila',
    objetivo: [1, 3],
    enunciado: 'Las tres tienen insuficiencia cardíaca y traen una fórmula de dapagliflozina 10 mg al día. Ana no tiene diabetes y su fracción de eyección es de 55 %. Bruno tiene diabetes tipo 1 y usa insulina desde los doce años. Celia tiene diabetes tipo 2, fracción de eyección de 30 % y filtración de 24.',
    preguntas: ['¿A quién le entregas sin dudas sobre la indicación?', '¿Con quién detienes la entrega y llamas?', '¿Qué le explicas a Celia sobre su próximo examen de creatinina?'],
    pistas: ['La fracción de eyección alta no la excluye.', 'Hay un tipo de diabetes en el que no se usa para el corazón.', 'Compara la filtración de Celia con el límite para empezar.'],
    solucion: [
      'A Ana y a Celia. Ana no necesita tener diabetes ni fracción de eyección baja para beneficiarse [5]. Celia filtra más de 20.',
      'Con Bruno. En diabetes tipo 1 no se usa para la insuficiencia cardíaca, por el riesgo de cetoacidosis [2]. Llamas antes de entregar.',
      'A Celia le dices que puede subir un poco en las primeras semanas y que eso se espera. Con esa filtración, el control al mes no se aplaza.',
      'A las dos que la llevan les explicas los hongos y las reglas para pausar. A Celia le recuerdas además que no suspenda sus otros medicamentos para el azúcar.',
    ],
  },
  caso: {
    titulo: 'La vecina opina',
    objetivo: [1, 4],
    contexto: 'Una mujer de sesenta y dos años, sin diabetes, con fracción de eyección de 35 %, dejó la dapagliflozina hace una semana. Tuvo picazón genital y una vecina enfermera le dijo que eso era «por estar tomando cosas de diabéticos». La picazón sigue. No tiene fiebre ni dolor.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Que hizo bien, y que espere la cita de control para ver si la cambian por otra.', correcta: false, retro: 'Perdería semanas de protección por algo que se trata en días. El beneficio de este medicamento aparece pronto, y también se pierde al dejarlo.' },
      { texto: 'Que la retome hoy y se aguante la picazón, porque se quita con el tiempo.', correcta: false, retro: 'La infección existe y hay que tratarla. Pedirle que se aguante es la forma más segura de que la vuelva a dejar.' },
      { texto: 'Que se trate la infección y consulte para retomarla pronto, porque es para su corazón.', correcta: true, retro: 'Correcto. Los hongos se tratan y no obligan a suspender [1]. Y se corrige la idea de fondo: no necesita tener diabetes para que le sirva [3].' },
      { texto: 'Que se haga una prueba de glucosa, porque la picazón demuestra que sí es diabética.', correcta: false, retro: 'Con este medicamento la orina lleva glucosa siempre, aunque la sangre esté normal. La picazón no demuestra nada sobre diabetes.' },
    ],
  },
  errores: [
    { error: 'Decirle a alguien sin diabetes que la fórmula está equivocada.', correccion: 'Se usa en insuficiencia cardíaca con diabetes tipo 2 o sin ella [3,4]. Pregunta primero para qué se la formularon.' },
    { error: 'Buscar la dosis para ir subiéndola.', correccion: 'Son 10 mg al día desde el comienzo [2]. Más no protege más.' },
    { error: 'Suspenderla por un aumento pequeño de creatinina.', correccion: 'Hasta 30 % se acepta. Si es más, busca deshidratación y otros medicamentos [1].' },
    { error: 'Callar lo de los hongos para no incomodar.', correccion: 'Avísalo en la primera entrega y con naturalidad. Lo que se anuncia se consulta, lo que sorprende se abandona.' },
    { error: 'Prometer que reemplaza a las otras tres familias o al diurético.', correccion: 'Se suma. Las cuatro actúan por caminos distintos, y el diurético se ajusta según el líquido que haya.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Alguien sin diabetes quiere devolverla. ¿Qué le dices en una frase?', respuesta: 'Que en insuficiencia cardíaca se usa para el corazón, y que sirvió igual en quienes tenían diabetes y en quienes no.' },
    { objetivo: 2, pregunta: 'El problema pasó de 21,2 a 16,3 por cada cien. ¿Cuál es el número necesario a tratar?', respuesta: 'La diferencia es 4,9. Cien dividido entre 4,9 da 20,4, que se redondea a 21 personas durante año y medio.' },
    { objetivo: 3, pregunta: '¿Cuál es la dosis y qué pasa con la creatinina?', respuesta: 'Diez miligramos al día, sin escalera. La creatinina puede subir un poco al comienzo, hasta 30 %, y después el riñón se deteriora más despacio.' },
    { objetivo: 4, pregunta: '¿En qué situaciones se pausa?', respuesta: 'Con vómito, diarrea o ayuno prolongado, y unos tres días antes de una cirugía mayor. Se retoma uno o dos días después de comer y beber normal.' },
    { objetivo: 4, pregunta: '¿Qué síntomas van a urgencias aunque la glucosa esté normal?', respuesta: 'Vómito con dolor de abdomen, respiración rápida o mucho decaimiento. Puede ser una cetoacidosis: hay que decir que toma este medicamento y pedir cetonas.' },
  ],
  resumen: [
    'Se usa para el corazón, con diabetes tipo 2 o sin ella, y con cualquier fracción de eyección [7].',
    'Cinco personas menos por cada cien empeoraron en año y medio: hay que tratar a 21 para ayudar a una [3].',
    'Diez miligramos al día, sin subir. La diferencia se ve desde el primer mes.',
    'Los hongos se tratan y se sigue. Con vómito, ayuno o cirugía, se pausa.',
    'Si hay mareo sin hinchazón, revisa el diurético antes de culpar al iSGLT2.',
  ],
  referencias: [YAU, CRACIUN, DAPAHF, EMPEROR_R, DELIVER, EMPEROR_P, META5, BERG,
    EMPULSE],
  keywords: ['dapagliflozina insuficiencia cardíaca', 'empagliflozina insuficiencia cardíaca', 'iSGLT2 sin diabetes', 'número necesario a tratar', 'cetoacidosis', 'micosis genital', 'creatinina', 'FEVI reducida', 'terapia fundamental'],
};
