/**
 * El caso de Audelino es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 publicado en AJRCCM (Reddel
 *     2026), con su figura 4 y su tabla 2. El informe completo de GINA no se abrió.
 * Solo resumen: O'Byrne 2018 (SYGMA 1), Beasley 2019 (Novel START), Crossingham
 *   2021 (Cochrane), Sobieraj 2018, Papi 2022 (MANDALA) y LaForce 2025 (BATURA).
 * De Chua 2012 y Jain 2026 se usan las figuras, sus leyendas y sus resúmenes.
 *
 * Diferencia entre fuentes: en SYGMA 1, usar budesonida con formoterol a
 * necesidad previno crisis tan bien como el corticoide diario, pero dejó menos
 * semanas de buen control (34,4 frente a 44,4 %). La clase lo dice.
 *
 * Dosis: 160/4,5 µg es la dosis liberada y 200/6 µg la medida del mismo
 * inhalador (tabla 2 de GINA). La clase 15 lo desarrolla.
 *
 * Cálculos propios: 109 − 52 = 57 crisis menos por cada 1.000 personas;
 * 57 ÷ 340 µg = 17 % (coincide con el artículo).
 */
import { GINA, CROSSINGHAM, SYGMA1, NOVEL, SOBIERAJ, MANDALA, BATURA } from './fuentes.mjs';

export default {
  titulo: 'Vías 1 y 2 de GINA 2026 en adultos y adolescentes: pasos 1 a 5',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: '¡Bienvenida, bienvenido! Sigues en el Curso de Farmacoterapia del Asma y la EPOC, y hoy hay mapa. GINA dibujó el tratamiento del asma como una montaña con dos caminos y cinco paradas. Muchos profesionales se pierden ahí porque intentan aprenderse diez casillas. No hace falta. Si entiendes en qué se diferencian los caminos, las casillas se recuerdan solas.' },
  objetivo: 'El objetivo de esta clase es que puedas ubicar a cualquier adulto o adolescente con asma en su vía y en su paso, que expliques por qué se prefiere la primera y que detectes cuándo alguien está caminando por las dos a la vez.',
  gancho: {
    titulo: '«¿Y el azul?»',
    texto: 'Audelino guía caminantes en Güicán, al pie de la sierra nevada. Tiene treinta y ocho años y asma desde muchacho. Siempre ha cargado un solo remedio, el salbutamol, en el bolsillo izquierdo de la ruana. Hoy trae una fórmula distinta: budesonida con formoterol, una inhalación cuando la necesite. Nada más. La lee dos veces, voltea el papel por si hay algo atrás y te mira preocupado. «Aquí falta el azul», dice. «Yo a esa montaña no subo sin el azul».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica de bata blanca le explica a un hombre cómo organizar su tratamiento.',
      pie: 'Cuando a alguien le cambian un remedio de toda la vida, lo primero que necesita no es una dosis. Es una razón.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/esputo-eosinofilos-y-cristales.webp', ancho: 668, alto: 483,
      alt: 'Muestra de esputo al microscopio con varias células de grano rojizo y un cristal oscuro y alargado, señalado con una flecha.',
      pie: 'Esputo de una persona con asma y alergia a un hongo. Las células llenas de granos rojizos son eosinófilos. La flecha señala un cristal con forma de aguja, hecho con una proteína que esas células dejan al romperse. Esto es lo que el salbutamol no toca y el corticoide sí.',
      credito: { fuente: 'Chua JC, Douglass JA, Gillman A, et al. PLoS One. 2012;7(8):e42549, figura 3', url: 'https://doi.org/10.1371/journal.pone.0042549', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el segundo de los dos campos de la figura.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/inhaladores-particulas-microscopio.webp', ancho: 1400, alto: 776,
      alt: 'Seis imágenes de microscopio electrónico, marcadas de la A a la F. Las tres primeras muestran gotas redondeadas sobre una superficie; las tres últimas, granos de polvo de bordes irregulares.',
      pie: 'Lo que sale de dos clases de inhalador, visto con microscopio electrónico. De la A a la C, presurizados: gotas redondeadas. De la D a la F, polvo seco: granos sueltos que la persona tiene que levantar con su propia inspiración. Son productos con tres medicamentos para la EPOC, de un estudio pequeño con apoyo de una farmacéutica. Sirven para entender por qué la técnica cambia con el aparato.',
      credito: { fuente: 'Jain GK, Mishra A, Chandra N, et al. Cureus. 2026;18(9):e116954, figura 1', url: 'https://doi.org/10.7759/cureus.116954', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se redujo y se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si para una caminata larga puedes escoger entre un morral con todo adentro o dos morrales que debes cargar juntos, ¿cuál se queda más fácil en la casa?',
      respuesta: 'El segundo de los dos. Sobre todo si es el que no se nota cuando falta. En el asma, ese morral olvidado suele ser el corticoide.',
    },
    {
      pregunta: 'Alguien usa salbutamol y se siente mejor en cinco minutos. ¿Qué pasó con la inflamación de sus bronquios?',
      respuesta: 'Nada. El músculo se soltó y el aire pasa. La pared sigue inflamada, y la persona no tiene cómo saberlo.',
    },
  ],
  objetivos: [
    'Diferenciar la vía 1 de la vía 2 por el inhalador de alivio que usa cada una.',
    'Ubicar un tratamiento en su paso, del 1 al 5, en las dos vías.',
    'Explicar con datos por qué GINA prefiere la vía 1.',
    'Detectar fórmulas que mezclan las dos vías.',
    'Describir cuándo se sube, cuándo se baja y qué se revisa antes.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'Alivio antiinflamatorio', definicion: 'Inhalador que abre el bronquio y, en la misma inhalación, entrega un corticoide. En inglés, AIR [1].' },
    { icono: 'Route', termino: 'Vía 1', definicion: 'La preferida. Un corticoide en dosis baja con formoterol es el alivio en todos los pasos, y también el mantenimiento cuando hace falta [1].' },
    { icono: 'Split', termino: 'Vía 2', definicion: 'La alternativa. El alivio es salbutamol, solo o acompañado de corticoide. El mantenimiento, si lo hay, va en otro inhalador [1].' },
    { icono: 'RefreshCw', termino: 'MART', definicion: 'Usar el mismo inhalador de corticoide con formoterol todos los días y también para aliviar. Son los pasos 3 a 5 de la vía 1 [1].' },
    { icono: 'Layers', termino: 'Paso', definicion: 'Nivel de tratamiento, del 1 al 5. Se sube o se baja sin cambiar de vía [1].' },
  ],
  mapa: {
    centro: 'Asma desde los 12 años',
    ramas: [
      { titulo: 'Vía 1, preferida', icono: 'ShieldCheck', nodos: ['Alivio: corticoide con formoterol', 'Un solo inhalador', 'Pasos 1 y 2: solo a necesidad', 'Pasos 3 a 5: MART'] },
      { titulo: 'Vía 2, alternativa', icono: 'Split', nodos: ['Alivio: salbutamol, mejor con corticoide', 'Casi siempre dos inhaladores', 'Depende de la adherencia'] },
      { titulo: 'Nunca', icono: 'XCircle', nodos: ['Salbutamol como único tratamiento', 'Formoterol de alivio sobre otro LABA'] },
      { titulo: 'Moverse', icono: 'Layers', nodos: ['Antes de subir: técnica y adherencia', 'Bajar tras 3 meses de buen control', 'Siempre queda corticoide'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué el azul se quedó solo',
      parrafos: [
        'Durante décadas, a quien tenía pocos síntomas se le daba salbutamol y nada más. Parecía sensato: poco problema, poco remedio. Audelino es hijo de esa época.',
        'El salbutamol suelta el músculo del bronquio, y lo hace en minutos. Pero el asma no es solo un músculo apretado. La pared está inflamada, y ahí el salbutamol no hace nada. Peor todavía: usarlo de forma regular, aunque sea por una o dos semanas, vuelve los bronquios más irritables y hace que el propio salbutamol funcione menos [1].',
        'Por eso, desde 2019, GINA pide que **nadie con asma se trate solo con salbutamol**. Todos los adultos y adolescentes deben recibir un corticoide inhalado, aunque tengan síntomas de vez en cuando [1].',
        'Aquí aparece el problema práctico. El corticoide no se siente. Si le das a alguien dos inhaladores, uno que alivia y otro que «no hace nada», ya sabes cuál se va a acabar primero. La solución fue meter los dos en el mismo aparato.',
      ],
    },
    {
      titulo: 'Un morral o dos morrales',
      parrafos: [
        'Piénsalo como lo haría Audelino. Hay una montaña, que es el control del asma, y dos caminos para subirla. Lo que los distingue no es la altura. Es **lo que llevas en la mano cuando te falta el aire**.',
        'En la **vía 1** llevas un solo morral. El alivio es un corticoide en dosis baja junto con formoterol, un broncodilatador de acción larga que también empieza rápido. Cada vez que la persona se alivia, se desinflama un poco. Si empeora y usa más, recibe más corticoide justo cuando lo necesita [1].',
        'En la **vía 2** llevas dos. En una mano el alivio, que es salbutamol. En la otra, el mantenimiento con corticoide. Funciona, siempre que nadie deje un morral en la casa. Y para no quedarse sin protección, GINA prefiere que el salbutamol también venga acompañado: en una combinación con corticoide, donde exista, o con los dos inhaladores usados uno detrás del otro [1].',
        'GINA prefiere la primera vía. La segunda es la alternativa cuando la primera no está disponible, y antes de escogerla pide preguntarse algo muy concreto: ¿esta persona de verdad va a usar su mantenimiento todos los días? [1].',
      ],
    },
    {
      titulo: 'Cinco paradas en el mismo camino',
      parrafos: [
        'Recorramos la vía 1 con el inhalador de Audelino, budesonida con formoterol. En la caja puede decir ciento sesenta y cuatro coma cinco, o puede decir doscientos y seis. Es el mismo. La próxima clase cuenta por qué.',
        '**Pasos 1 y 2:** una inhalación cuando la necesite. Sin horario. **Paso 3:** una inhalación dos veces al día, o una sola vez, y una más cuando la necesite. **Paso 4:** dos inhalaciones dos veces al día, y una más cuando la necesite [1]. ¿Notas lo que no cambió? El aparato, la técnica y la dosis de cada inhalación.',
        '**Paso 5:** sigue lo anterior y la persona va donde un especialista. Allí se estudia qué tipo de asma tiene, se piensa en agregar un antimuscarínico de acción larga o un biológico, y a veces se prueba una dosis alta de mantenimiento [1].',
        'En la vía 2 las paradas son parecidas, con otras piezas. En el paso 1, corticoide cada vez que se usa salbutamol. En el 2, corticoide en dosis baja todos los días. En el 3 y el 4, corticoide con un broncodilatador de acción larga, primero en dosis baja y luego media. El 5 es el mismo especialista [1].',
        'La formulación de alivio con budesonida se puede usar también antes de hacer ejercicio [1]. A un hombre que sube montañas ese dato le cambia el día.',
      ],
    },
    {
      titulo: '«¿Y eso quién lo probó?»',
      parrafos: [
        'La pregunta es de Audelino, y es excelente. Le están quitando algo que le sirve desde hace veinte años.',
        'Se probó con miles de personas. Una revisión Cochrane juntó los ensayos en asma leve. De cada mil personas con solo un broncodilatador rápido, ciento nueve tuvieron una crisis con corticoides en el año. Con budesonida y formoterol a necesidad, cincuenta y dos [2]. **Menos de la mitad.**',
        'Otro ensayo comparó directamente con salbutamol a necesidad. Las crisis de todo tipo bajaron a la mitad, y las graves fueron nueve en un grupo y veintitrés en el otro [3].',
        '¿Y frente a tomar el corticoide todos los días? Aquí hay que ser francos. En uno de los estudios más grandes, las crisis graves fueron parecidas, y la dosis de corticoide fue apenas la sexta parte. Pero quienes lo usaban a diario tuvieron más semanas con los síntomas bien controlados: cuarenta y cuatro de cada cien, contra treinta y cuatro [4]. Es un punto a favor del diario. Y eso fue dentro de un ensayo. En la vida real, el corticoide diario se olvida con facilidad.',
        'En los pasos siguientes el resultado se repite. Usar el mismo inhalador para mantener y aliviar redujo las crisis frente a la combinación fija con salbutamol, incluso cuando la combinación llevaba más corticoide [5].',
        'La vía 2 también mejoró. Dos ensayos con salbutamol y budesonida en un solo aparato encontraron menos crisis graves que con salbutamol solo, uno en asma moderada o grave y otro en asma leve [6,7]. Son menos estudios, casi sin adolescentes, y nadie ha comparado de frente las dos clases de alivio [1].',
      ],
    },
    {
      titulo: 'Subir, bajar y no mezclar',
      parrafos: [
        'Se sube cuando el asma no está controlada o hubo una crisis, y solo **después de revisar la técnica, la adherencia y lo que esté empeorando el asma** [1]. Se baja con calma, tras unos tres meses de buen control, y nunca hasta quedar sin corticoide [1].',
        'El error que más vas a ver en un mostrador es otro: gente que camina por las dos vías al tiempo. La fórmula nueva dice budesonida con formoterol a necesidad, y en la casa siguen usando el salbutamol de siempre. Así el alivio vuelve a ser alivio sin corticoide, y la vía 1 deja de existir sin que nadie lo decida.',
        'Hay una mezcla más delicada. Si el mantenimiento diario lleva salmeterol, vilanterol u otro broncodilatador largo que no sea formoterol, **el alivio no puede ser formoterol con corticoide**. No hay estudios que muestren que sirva ni que sea seguro. A esa persona le corresponde salbutamol, ojalá con corticoide [1].',
        'También conviene vigilar el cambio de aparato. Un polvo seco pide una inspiración fuerte. Un presurizado pide aire lento, y con espaciador. Quien pasa de uno a otro sin que le enseñen puede quedarse sin medicamento aunque el frasco baje.',
      ],
    },
    {
      titulo: 'Un solo bolsillo',
      parrafos: [
        '«A ver si entendí», dice Audelino. «Este abre como el azul, y además cura por dentro». Cura no es la palabra, le aclaras: desinflama mientras lo use. Pero la idea es esa.',
        'Le quedan dos dudas. Si le falta el aire en el páramo, ¿alcanza a tiempo? Sí: el formoterol empieza en minutos. ¿Puede ponerse una antes de la subida? También. ¿Y el azul? Le propones que consulte con su médico y no cargue los dos, porque con dos en la ruana la mano se va a ir sola al de siempre.',
        'Le dejas tres instrucciones escritas. Llevarlo consigo, no en la casa. Una inhalación, unos minutos de espera, y otra si hace falta. Y consulta inmediata si empeora rápido o si pasa de doce en un mismo día [1].',
        'Baja en abril, con las lluvias. Usó el inhalador casi a diario en marzo y se despertó tres veces. La médica revisa cómo inhala, lo encuentra bien y lo pasa al paso 3: una en la mañana, una en la noche y la de siempre cuando la necesite. Audelino espera otra caja. Le entregas la misma. «¿Subí de paso y no cambió nada?», pregunta. Se mete el inhalador en el bolsillo izquierdo, donde vivía el azul. «Así sí se puede caminar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Las dos vías, paso a paso',
      alt: 'Tabla de los pasos 1 a 5 desde los 12 años. La vía 1 usa budesonida con formoterol a necesidad y luego como mantenimiento y alivio. La vía 2 usa salbutamol con corticoide y un mantenimiento aparte.',
      columnas: ['Paso', 'Vía 1, preferida', 'Vía 2, alternativa'],
      filas: [
        ['1', '1 inhalación a necesidad', 'Corticoide en dosis baja cada vez que se usa salbutamol'],
        ['2', '1 inhalación a necesidad', 'Corticoide en dosis baja todos los días'],
        ['3', '1 inhalación 2 veces al día (o 1 vez) + 1 a necesidad', 'Corticoide en dosis baja + LABA todos los días'],
        ['4', '2 inhalaciones 2 veces al día + 1 a necesidad', 'Corticoide en dosis media + LABA todos los días'],
        ['5', 'Remitir. Considerar LAMA, biológico o prueba con dosis alta', 'Remitir. Considerar LAMA, biológico o prueba con dosis alta'],
        ['Alivio en todos', 'El mismo inhalador', 'Salbutamol con corticoide; salbutamol solo si no hay otro'],
      ],
      nota: 'Vía 1 con budesonida-formoterol 160/4,5 µg liberados, que son 200/6 µg medidos. Los pasos los define quien formula.',
      fuente: 'Elaborada con el resumen oficial de GINA 2026, figura 4 y tabla 2 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Un año, mil personas con asma leve',
      alt: 'Gráfico de barras: de cada mil personas con solo broncodilatador rápido, 109 tuvieron una crisis con corticoides; con budesonida y formoterol a necesidad, 52.',
      eje: 'Personas de cada 1.000 con una crisis que necesitó corticoides',
      barras: [
        { etiqueta: 'Broncodilatador rápido solo', valor: 109, rotulo: '109', tono: 'alto' },
        { etiqueta: 'Budesonida con formoterol, a necesidad', valor: 52, min: 40, max: 68, rotulo: '52', tono: 'bien' },
      ],
      nota: 'Dos ensayos, 2.997 personas, certeza alta. La línea muestra entre qué valores está el resultado real con 95 % de confianza.',
      fuente: 'Crossingham et al., revisión Cochrane, 2021 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Esta fórmula mezcla los dos caminos?',
      alt: 'Flujo de dos preguntas: primero con qué se alivia la persona y después qué broncodilatador lleva el mantenimiento, para detectar mezclas de las dos vías.',
      preguntas: [
        { pregunta: '¿Con qué se alivia de verdad?', respuestas: [
          { cuando: 'Solo con salbutamol, sin ningún corticoide', hacer: 'Está sin protección. Avisa a quien formula.', tono: 'alto' },
          { cuando: 'Con corticoide y formoterol', hacer: 'Va por la vía 1. Mira el mantenimiento.', sigue: true, tono: 'normal' },
          { cuando: 'Con salbutamol, y tiene corticoide aparte', hacer: 'Va por la vía 2. Comprueba que use el corticoide.', tono: 'alerta' },
        ] },
        { pregunta: '¿Qué lleva su inhalador de todos los días?', respuestas: [
          { cuando: 'El mismo corticoide con formoterol, o ninguno', hacer: 'Coherente. Confirma que no siga usando salbutamol.', tono: 'bien' },
          { cuando: 'Salmeterol, vilanterol u otro LABA', hacer: 'Mezcla sin estudios que la respalden. Llama antes de entregar.', tono: 'alto' },
        ] },
      ],
      nota: 'Pide ver los inhaladores. La fórmula dice una cosa y el bolsillo, a veces, otra.',
      fuente: 'Elaborado con la referencia 1.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'Mira la mano, no la escalera',
      texto: 'Para saber en qué vía va una persona, pregunta con qué se alivia. Si es formoterol con corticoide, es la vía 1. Si es salbutamol, la vía 2. El paso viene después.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una profesora usa fluticasona con salmeterol cada mañana y cada noche, y salbutamol cuando se ahoga. ¿En qué vía está?',
      opciones: [
        { texto: 'En la 2, porque se alivia con salbutamol', correcta: true, retro: 'Correcto. El alivio define la vía. Y hay que comprobar que el mantenimiento se use a diario, porque el alivio no la protege.' },
        { texto: 'En la 1, porque usa corticoide a diario', correcta: false, retro: 'Las dos vías pueden llevar corticoide diario. Lo que cambia es con qué se alivia.' },
        { texto: 'En ninguna, porque tiene dos inhaladores', correcta: false, retro: 'Dos inhaladores es lo habitual en la vía 2. No es un error por sí mismo.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'La fórmula dice «budesonida-formoterol 160/4,5: dos inhalaciones en la mañana, dos en la noche y una cuando la necesite». ¿Qué paso es?',
      opciones: [
        { texto: 'El paso 2, porque es solo un inhalador', correcta: false, retro: 'El número de aparatos no marca el paso. En la vía 1 siempre es uno.' },
        { texto: 'El paso 3, porque hay mantenimiento diario', correcta: false, retro: 'Hay mantenimiento desde el paso 3, pero ese es de una inhalación por toma.' },
        { texto: 'El paso 4, porque son dos en cada toma', correcta: true, retro: 'Eso es. Dos inhalaciones dos veces al día, más las de alivio: MART en dosis media.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué frase resume con honestidad la evidencia en asma leve?',
      opciones: [
        { texto: 'A necesidad controla mejor los síntomas que el corticoide diario', correcta: false, retro: 'Fue al revés: con el corticoide diario hubo más semanas de buen control.' },
        { texto: 'A necesidad previene crisis como el diario, con mucho menos corticoide', correcta: true, retro: 'Así es. Y frente al broncodilatador rápido solo, las crisis bajan a la mitad.' },
        { texto: 'A necesidad sirve únicamente a quien tiene eosinófilos altos', correcta: false, retro: 'El beneficio en crisis se vio con inflamación alta y con inflamación baja.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: '¿En qué vía está cada persona?',
      texto: 'El examen de asma y EPOC trae fórmulas para clasificar. Respóndelo diciendo primero la vía y después el paso.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-asma-y-epoc',
    },
    {
      titulo: 'Compara los dos alivios',
      texto: 'Vuelve a la ficha del salbutamol y busca qué parte del asma se queda sin tratar cuando se usa solo.',
      boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol',
    },
  ],
  ejemploResuelto: {
    titulo: 'La bolsa de una estudiante de enfermería',
    enunciado: 'Una estudiante de 20 años saca tres inhaladores. Vilanterol con fluticasona, una vez al día. Budesonida con formoterol, «para cuando me ahogo, me lo dio mi primo». Y salbutamol, «por si acaso». Pregunta cuál debe usar en una crisis.',
    pasos: [
      { titulo: 'Reconoce el mantenimiento', accion: 'Vilanterol con fluticasona es un corticoide con un LABA que no es formoterol.', porque: 'Eso la ubica en la vía 2. Su alivio tiene que corresponder a esa vía.' },
      { titulo: 'Mira el alivio que está usando', accion: 'Usa formoterol con budesonida sobre un mantenimiento con vilanterol.', porque: 'Son dos broncodilatadores largos distintos juntos. GINA no lo recomienda porque nadie ha mostrado que sirva ni que sea seguro.' },
      { titulo: 'Da la respuesta de hoy', accion: 'Mientras la valoran, para aliviarse le corresponde el salbutamol, y no suspende su inhalador diario.', porque: 'Es el alivio coherente con lo que tiene formulado.' },
      { titulo: 'Abre la conversación de fondo', accion: 'Preguntas cada cuánto se ahoga y le mandas la lista completa al médico.', porque: 'Si se alivia seguido, no está controlada. Quizá le convenga pasar del todo a la vía 1, con un solo inhalador.' },
      { titulo: 'Cierra el préstamo', accion: 'Le pides que no use el inhalador de su primo y le explicas por qué.', porque: 'El problema no es el medicamento. Es que nadie sabía que lo estaba usando.' },
    ],
    conclusion: 'Tres inhaladores correctos por separado formaban un tratamiento sin sentido. La vía sirve para ver eso.',
  },
  practica: {
    titulo: 'Tres fórmulas en la misma mañana', objetivo: [1, 2, 4],
    enunciado: 'Llegan tres personas adultas con asma. A: budesonida-formoterol 160/4,5, una inhalación a necesidad. B: beclometasona todos los días y salbutamol a necesidad. C: budesonida-formoterol 160/4,5, una inhalación dos veces al día, y «salbutamol a necesidad».',
    preguntas: [
      '¿En qué vía y en qué paso está cada una?',
      '¿Cuál de las tres te hace levantar el teléfono?',
      '¿Qué le preguntas a la persona B antes de que se vaya?',
    ],
    pistas: [
      'Empieza por el alivio y solo después mira el mantenimiento.',
      'Una de las fórmulas empieza en una vía y termina en la otra.',
      'La vía 2 se sostiene en una costumbre diaria.',
    ],
    solucion: [
      'A: vía 1, pasos 1 y 2, que comparten el mismo tratamiento. B: vía 2, paso 2.',
      'C es la mezcla: el mantenimiento parece paso 3 de la vía 1, pero el alivio es de la vía 2. Llamas para preguntar si la intención era MART. No es peligroso esta noche, pero pierde la ventaja de que el alivio lleve corticoide.',
      'A la persona B le preguntas cuántos días de la última semana usó la beclometasona y cuántos frascos de salbutamol lleva en el año. Si el corticoide se le olvida, está tratándose solo con salbutamol.',
      'En los tres casos miras la técnica con el inhalador que tienen en la mano.',
    ],
  },
  caso: {
    titulo: 'La reunión del comité', objetivo: [3, 5],
    contexto: 'El comité de farmacia discute si los adultos con asma leve deben recibir budesonida con formoterol a necesidad. Un colega se opone: «Es un gasto. Si solo tienen síntomas dos veces al mes, con salbutamol les basta, y si empeoran subimos». Te piden opinión.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que tiene razón: con dos síntomas al mes el riesgo de una crisis grave es mínimo', correcta: false, retro: 'Entre las muertes por asma hay muchas personas con pocos síntomas. Pocos síntomas no equivalen a poco riesgo.' },
      { texto: 'Que se formule el corticoide diario y se quite el salbutamol a todos', correcta: false, retro: 'El corticoide diario es una opción válida, pero la persona necesita algo que la alivie rápido. Quitarlo la deja sin salida.' },
      { texto: 'Que el salbutamol solo deja el doble de crisis, y cada una cuesta corticoides y urgencias', correcta: true, retro: 'Correcto. Ciento nueve contra cincuenta y dos por cada mil. El costo de la caja se compara con el de la crisis que evita. La decisión final depende de lo que haya disponible.' },
    ],
  },
  errores: [
    { error: 'Dejar salbutamol como único tratamiento porque «el asma es leve».', correccion: 'Todo adulto o adolescente con asma necesita corticoide inhalado, aunque sea solo dentro del alivio [1].' },
    { error: 'Creer que subir de paso obliga a cambiar de inhalador.', correccion: 'En la vía 1 cambia el número de inhalaciones. El aparato, la técnica y la dosis de cada una siguen iguales [1].' },
    { error: 'Usar formoterol con corticoide como alivio de quien toma salmeterol o vilanterol.', correccion: 'No hay estudios que lo respalden. Le corresponde salbutamol, mejor con corticoide [1].' },
    { error: 'Entregar la fórmula nueva sin preguntar por los inhaladores viejos.', correccion: 'El salbutamol que quedó en casa puede deshacer la vía 1. Pregunta qué va a llevar en el bolsillo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pregunta te dice en qué vía va una persona?', respuesta: '¿Con qué se alivia? Formoterol con corticoide es la vía 1; salbutamol, la vía 2.' },
    { objetivo: 2, pregunta: 'En la vía 1, ¿qué diferencia hay entre el paso 1 y el 2?', respuesta: 'Ninguna en el tratamiento: los dos son una inhalación a necesidad, sin horario.' },
    { objetivo: 3, pregunta: '¿Cuántas crisis hubo por cada mil personas con cada alivio en asma leve?', respuesta: 'Ciento nueve con broncodilatador rápido solo y cincuenta y dos con budesonida y formoterol a necesidad.' },
    { objetivo: 4, pregunta: '¿Por qué no se combina el alivio con formoterol y un mantenimiento con salmeterol?', respuesta: 'Porque no hay estudios que muestren que funcione ni que sea seguro.' },
    { objetivo: 5, pregunta: '¿Qué se revisa antes de subir de paso?', respuesta: 'La técnica, la adherencia y lo que esté empeorando el asma: humo, rinitis, otros medicamentos o un diagnóstico equivocado.' },
  ],
  resumen: [
    'Dos vías y cinco pasos. La vía la define el alivio.',
    'La vía 1 usa un solo inhalador, con corticoide y formoterol, en todos los pasos. Es la preferida.',
    'En asma leve, aliviarse con corticoide y formoterol deja la mitad de crisis que un broncodilatador rápido solo.',
    'La vía 2 es válida si el corticoide se usa de verdad y, ojalá, si el salbutamol también va acompañado.',
    'Subir exige revisar primero. Bajar exige paciencia y nunca deja a la persona sin corticoide.',
  ],
  referencias: [GINA, CROSSINGHAM, NOVEL, SYGMA1, SOBIERAJ, MANDALA, BATURA],
  keywords: ['GINA 2026', 'vía 1', 'vía 2', 'pasos del tratamiento del asma', 'budesonida-formoterol', 'alivio antiinflamatorio', 'asma en adolescentes', 'salbutamol'],
};
