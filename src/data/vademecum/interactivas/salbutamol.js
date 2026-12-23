/**
 * ============================================================
 *  salbutamol.js — Los datos de la ficha interactiva
 *
 *  23-dic-2026. Rediseño aprobado por Karla. La ficha interactiva
 *  no repite la monografía: la presenta de otra forma. Lo que ya
 *  está en src/data/vademecum/monografias/salbutamol.js (datos
 *  clave, secciones, referencias, enlaces) lo lee el componente
 *  de allí; aquí va solo lo que el diseño añade y que no cabía en
 *  la monografía: el reloj del efecto, los tramos del umbral de
 *  uso, los pasos de la técnica, los puntos del cuerpo, la
 *  estructura química y los casos de práctica.
 *
 *  Cada dato lleva entre corchetes el número de su referencia en
 *  la monografía. Nada se escribe sin fuente.
 * ============================================================
 */

export const INTERACTIVA_SALBUTAMOL = {
  /** La frase de entrada: la misma respuesta citable del resumen. */
  entrada: 'Relaja el músculo liso de los bronquios y alivia el broncoespasmo. Es la medicación de rescate del asma leve, moderada o grave [1].',

  /** Las cuatro cifras que se leen sin desplazar la página. */
  cifras: [
    { valor: '5 minutos', etiqueta: 'Inicio del efecto' },
    { valor: '4 a 6 horas', etiqueta: 'Duración' },
    { valor: 'R03AC02', etiqueta: 'Código ATC, inhalado' },
    { valor: '13 registros', etiqueta: 'Inhalados, vigentes en Colombia' },
  ],

  /* El hero: la imagen que se abre al pulsar el inhalador. */
  escena: {
    fondo: '/img/vademecum/salbutamol/bronquio.webp',
    fondoAlt: 'Bronquio visto por dentro',
    fondoAbierto: '/img/vademecum/salbutamol/bronquio-abierto.webp',
    dispositivo: '/img/vademecum/salbutamol/inhalador.webp',
    dispositivoAlt: 'Inhalador de salbutamol sin marca',
    accion: 'Pulsar el inhalador',
    accionActiva: 'Otra vez',
  },

  /**
   * El reloj del efecto. La ficha técnica da dos tiempos: el inicio
   * a los 5 minutos y la duración de 4 a 6 horas [1]. El control
   * recorre esas 6 horas y dice qué ocurre en cada tramo.
   */
  reloj: {
    etiqueta: 'Tiempo desde la inhalación',
    minutos: 360,
    hitos: [
      { pos: 0, texto: '0' },
      { pos: 24, texto: '5 min' },
      { pos: 74, texto: '4 h' },
      { pos: 100, texto: '6 h' },
    ],
    tramos: [
      {
        hasta: 5,
        titulo: 'El fármaco llega al bronquio',
        texto: 'La dosis inhalada se deposita en la vía aérea. El efecto broncodilatador todavía no es completo: la ficha técnica sitúa el inicio de la acción a los cinco minutos [1].',
      },
      {
        hasta: 60,
        titulo: 'Broncodilatación establecida',
        texto: 'El músculo liso bronquial está relajado y el paciente respira mejor. Si a esta altura no hay alivio, la situación deja de ser un broncoespasmo que responde al rescate y pasa a ser una urgencia [1].',
      },
      {
        hasta: 240,
        titulo: 'El efecto se mantiene',
        texto: 'La broncodilatación dura entre cuatro y seis horas. Dentro de esa ventana, una nueva dosis a demanda rara vez aporta más alivio y sí más temblor, taquicardia y descenso del potasio [1].',
      },
      {
        hasta: 360,
        titulo: 'El efecto se agota',
        texto: 'Pasadas las seis horas el bronquio vuelve a su estado previo. Que el paciente necesite otra dosis justo aquí, varias veces por semana, es el dato que obliga a revisar el tratamiento de control, no a repetir el rescate [1].',
      },
    ],
  },

  /**
   * El umbral de uso. Es el indicador clínico que la ficha técnica
   * convierte en número: más de dos usos a demanda por semana
   * significan asma mal controlada [1].
   */
  umbral: {
    pregunta: '¿Cuántas veces por semana lo usa a demanda?',
    nota: 'No cuentes el uso preventivo antes del ejercicio [1].',
    maximo: 14,
    marca: 2,
    unidad: ['uso', 'usos'],
    tramos: [
      {
        hasta: 0,
        estado: 'bien',
        titulo: 'Sin necesidad de rescate',
        texto: 'Una semana sin usar el inhalador de rescate es el objetivo del tratamiento de control. Conviene comprobar igualmente que el paciente lo lleva consigo y sabe usarlo, y que el envase no está vencido ni agotado [1].',
      },
      {
        hasta: 2,
        estado: 'bien',
        titulo: 'Dentro del umbral',
        texto: 'Hasta dos usos a demanda por semana la ficha técnica no obliga a reevaluar. Aun así vale la pena preguntar en qué situaciones los necesitó: el ejercicio, la noche y el contacto con un alérgeno no significan lo mismo [1].',
      },
      {
        hasta: 6,
        estado: 'alerta',
        titulo: 'Por encima del umbral: hay que reevaluar',
        texto: 'Más de dos usos a demanda por semana indican que el asma no está controlada. La respuesta no es más rescate: es remitir para revisar el tratamiento de control, porque el uso creciente de salbutamol señala empeoramiento de la enfermedad [1].',
      },
      {
        hasta: 14,
        estado: 'grave',
        titulo: 'Uso diario: señal de riesgo',
        texto: 'Usarlo casi todos los días significa que el paciente sostiene con rescate una enfermedad que no está tratada de fondo. Además del riesgo respiratorio, el uso repetido produce hipopotasemia y exige precaución en isquemia, arritmias e insuficiencia cardiaca grave [1].',
      },
    ],
  },

  /**
   * La dosis, por situación. Sale de la tabla de posología de la
   * monografía [1]; aquí se elige la situación en vez de leer la
   * tabla entera.
   */
  dosis: {
    titulo: 'Dosis inhalada',
    subtitulo: 'Elige la situación. Cada pulsación libera 100 microgramos [1].',
    situaciones: [
      {
        t: 'Broncoespasmo agudo',
        campos: [
          { l: 'Adultos y desde 12 años', v: '100 a 200', u: 'microgramos a demanda', w: '100%' },
          { l: 'Menores de 12 años', v: '100', u: 'microgramos; hasta 200 si hace falta', w: '50%' },
        ],
      },
      {
        t: 'Antes del ejercicio',
        campos: [
          { l: 'Adultos y desde 12 años', v: '200', u: 'microgramos antes de la exposición', w: '100%' },
          { l: 'Menores de 12 años', v: '100', u: 'microgramos; hasta 200', w: '50%' },
        ],
      },
      {
        t: 'Antes de un alérgeno conocido',
        campos: [
          { l: 'Adultos y desde 12 años', v: '200', u: 'microgramos antes de la exposición', w: '100%' },
          { l: 'Menores de 12 años', v: '100', u: 'microgramos; hasta 200', w: '50%' },
        ],
      },
      {
        t: 'Límite diario',
        campos: [
          { l: 'Uso a demanda', v: '4', u: 'veces al día como máximo', w: '100%' },
          { l: 'Umbral semanal', v: '2', u: 'veces por semana: reevaluar', w: '50%' },
        ],
      },
    ],
    avisos: [
      'El uso a demanda no debe pasar de cuatro veces al día [1].',
      'Cada envase trae 200 inhalaciones: después puede seguir pulverizando sin dar la dosis, y agitarlo o pesarlo no sirve para saber si está vacío [1].',
    ],
    fuente: 'Ficha técnica de Ventolin, AEMPS [1]',
  },

  /**
   * La técnica. Cuatro pasos, con la calculadora del envase en el
   * último: 200 inhalaciones por envase [1].
   */
  tecnica: {
    titulo: 'La técnica, paso a paso',
    imagenes: [
      { src: '/img/vademecum/salbutamol/tecnica-1.webp', alt: 'Mujer usa un inhalador' },
      { src: '/img/vademecum/salbutamol/tecnica-2.webp', alt: '' },
      { src: '/img/vademecum/salbutamol/tecnica-3.webp', alt: '' },
    ],
    pasos: [
      {
        n: 1,
        t: 'Agitar',
        d: 'Agitar bien el inhalador antes de cada uso: es una suspensión, y sin agitar la pulsación puede salir con menos fármaco del que indica la etiqueta [1].',
      },
      {
        n: 2,
        t: 'Sincronizar',
        d: 'Inspirar lento y profundo y pulsar al mismo tiempo. Pulsar antes o después de empezar a inspirar deja el fármaco en la boca y en la faringe, no en el bronquio. Quien no logra coordinarlo necesita una cámara espaciadora, no una dosis mayor [1].',
      },
      {
        n: 3,
        t: 'Retener',
        d: 'Aguantar la respiración unos diez segundos antes de soltar el aire, para que las partículas se depositen en la vía aérea en vez de salir con la espiración [1].',
      },
      {
        n: 4,
        t: 'Contar',
        d: 'Llevar la cuenta de las inhalaciones usadas. El envase trae 200 y después sigue pulverizando sin dar la dosis, así que el paciente puede creer que se está tratando cuando ya no recibe fármaco [1].',
        calculadora: {
          etiqueta: 'Inhalaciones al día',
          inhalacionesPorEnvase: 200,
          maximo: 16,
          inicial: 4,
        },
      },
    ],
  },

  /**
   * Dónde se nota. Las reacciones adversas de la monografía,
   * situadas en el cuerpo. Las posiciones son del diseño.
   */
  cuerpo: {
    titulo: 'Dónde se nota',
    subtitulo: 'Toca un punto del cuerpo o elige de la lista.',
    imagen: '/img/vademecum/salbutamol/cuerpo.webp',
    imagenAlt: 'Figura del cuerpo humano con sus órganos',
    puntos: [
      {
        t: 'Bronquios',
        k: 'Efecto buscado',
        x: '50%',
        y: '31%',
        d: 'El salbutamol estimula los receptores beta-2 del músculo liso bronquial, que se relaja, y la vía aérea se abre. Es el efecto por el que se administra y el único que el paciente percibe como alivio [1].',
      },
      {
        t: 'Corazón',
        k: 'Reacción frecuente',
        x: '51%',
        y: '41%',
        d: 'La taquicardia es frecuente. Por eso la ficha técnica pide precaución en cardiopatía isquémica, arritmias e insuficiencia cardiaca grave: en esos pacientes el rescate repetido no es inocuo [1].',
      },
      {
        t: 'Manos',
        k: 'Reacción frecuente',
        x: '33%',
        y: '88%',
        d: 'El temblor fino de las manos es la reacción adversa más reconocible y la que más asusta a quien no la espera. Aparece poco después de la dosis y cede sola; avisarlo de antemano evita que el paciente abandone el tratamiento [1].',
      },
      {
        t: 'Cabeza',
        k: 'Reacción frecuente',
        x: '50%',
        y: '10%',
        d: 'La cefalea es frecuente y suele ser leve. Conviene distinguirla de la que acompaña a una crisis por falta de aire, que es otra cosa y exige atención [1].',
      },
      {
        t: 'Sangre',
        k: 'Riesgo que se vigila',
        x: '68%',
        y: '52%',
        d: 'Puede producir hipopotasemia grave, sobre todo en el broncoespasmo agudo y cuando se suma a diuréticos o corticoides. En esas combinaciones el potasio se vigila, no se supone [1].',
      },
    ],
    embarazo: 'Solo si el beneficio para la madre supera el riesgo para el feto [1].',
    lactancia: 'Probablemente pasa a la leche. No se recomienda, salvo que el beneficio supere el riesgo [1].',
    fuente: 'Ficha técnica de Ventolin, AEMPS [1]',
  },

  /* Las interacciones de la ficha técnica, en forma de suma. */
  interacciones: {
    titulo: '¿Con qué más lo toma?',
    lista: [
      {
        t: 'Propranolol',
        s: 'Betabloqueador no selectivo',
        e: 'Antagonizan su efecto',
        q: 'No suelen prescribirse juntos. En un paciente con asma, un betabloqueador no selectivo puede anular el rescate justo cuando más se necesita [1].',
        tono: 'grave',
      },
      {
        t: 'Furosemida',
        s: 'Diurético',
        e: 'Más hipopotasemia',
        q: 'Ambos bajan el potasio. Vigilar el potasio, sobre todo si además hay corticoides o el broncoespasmo es agudo [1].',
        tono: 'alerta',
      },
      {
        t: 'Prednisolona',
        s: 'Corticoide sistémico',
        e: 'Más hipopotasemia',
        q: 'La combinación es habitual en la crisis asmática y es correcta; lo que cambia es que el potasio pasa a ser un dato que se mide [1].',
        tono: 'alerta',
      },
      {
        t: 'Ipratropio',
        s: 'Anticolinérgico inhalado',
        e: 'Se usan juntos en la crisis',
        q: 'No es una interacción que obligue a separar los fármacos: en la crisis se emplean asociados. La ficha técnica no describe aquí un problema de seguridad [1].',
        tono: 'bien',
      },
    ],
    nota: 'Estas son las de la ficha de salbutamol. Para otras combinaciones, consulta la ficha técnica completa [1].',
  },

  /* En el mostrador: Minnesota y tres situaciones de práctica. */
  mostrador: {
    titulo: 'En el mostrador',
    subtitulo: 'Atención farmacéutica con el modelo de Minnesota [3].',
    minnesota: [
      { t: 'Indicación', d: 'Rescate del broncoespasmo o prevención por ejercicio [1]' },
      { t: 'Efectividad', d: 'Alivio en minutos [1]' },
      { t: 'Seguridad', d: 'Frecuencia de uso, potasio y corazón [1]' },
      { t: 'Adherencia', d: 'Técnica correcta, con cámara si hace falta [1]' },
    ],
    casos: [
      {
        q: 'Una paciente retira su cuarto inhalador de rescate en dos meses. No usa ningún otro tratamiento para el asma.',
        opciones: [
          { t: 'Problema de efectividad', ok: true },
          { t: 'Problema de seguridad', ok: false },
          { t: 'Problema de adherencia', ok: false },
        ],
        explica: 'El rescate funciona, pero falta el tratamiento de control: la enfermedad no está tratada de fondo. Corresponde remitir para revisar el tratamiento, no dispensar otro inhalador sin más [1,3].',
      },
      {
        q: 'Un paciente pulsa el inhalador y después, por separado, toma aire.',
        opciones: [
          { t: 'Problema de efectividad', ok: false },
          { t: 'Problema de seguridad', ok: false },
          { t: 'Problema de adherencia', ok: true },
        ],
        explica: 'El fármaco es el correcto y la dosis también; lo que falla es la administración, y con ella la dosis que llega al bronquio. Se enseña la sincronización o se usa una cámara espaciadora [1,3].',
      },
      {
        q: 'Un paciente con insuficiencia cardiaca usa el rescate a diario y además toma furosemida.',
        opciones: [
          { t: 'Problema de efectividad', ok: false },
          { t: 'Problema de seguridad', ok: true },
          { t: 'Problema de adherencia', ok: false },
        ],
        explica: 'Aquí el riesgo es la hipopotasemia que suman el salbutamol y el diurético, sobre un corazón que ya está comprometido. Se vigila el potasio y se avisa al prescriptor [1,3].',
      },
    ],
    entrevista: {
      titulo: 'Entrevista y plan',
      subtitulo: 'Marca lo que ya hiciste y copia el registro.',
      puntos: [
        'Pregunté cuántas veces a la semana lo usa a demanda',
        'Pregunté si lo usa de noche',
        'Le pedí que me mostrara cómo lo usa',
        'Revisé si lleva tratamiento de control',
        'Registré cuántos inhaladores retira al mes',
        'Registré el estado de cada problema detectado',
      ],
    },
  },

  /* La ciencia: lo que la monografía cuenta en prosa, por pestañas. */
  ciencia: {
    titulo: 'La ciencia',
    estructura: {
      formula: 'C₁₃H₂₁NO₃, 239,3 g/mol',
      alt: 'Estructura química del salbutamol',
      partes: [
        {
          t: 'Terc-butilo',
          d: 'Un grupo grande unido al nitrógeno: a mayor tamaño del sustituyente, más selectividad por el receptor beta y alta afinidad por el beta-2. Es lo que separa al salbutamol de la adrenalina, que estimula también los receptores alfa [5].',
        },
        {
          t: 'Hidroxilo beta',
          d: 'Forma el puente de hidrógeno con el receptor. La configuración importa: la forma activa es la R, y la mezcla racémica que se comercializa contiene la mitad de fármaco activo [5].',
        },
        {
          t: 'Hidroximetilo',
          d: 'Reemplaza uno de los hidroxilos del catecol. Ese cambio hace que el salbutamol resista a la catecol-O-metiltransferasa, y por eso dura horas en vez de minutos y puede inhalarse en lugar de inyectarse [5].',
        },
      ],
      fuente: 'Estructura y actividad [5]',
    },
    mecanismo: {
      pasos: ['Salbutamol', 'Receptor beta-2 del bronquio', 'El músculo liso se relaja', 'Entra más aire'],
      texto: 'Es un agonista selectivo de los receptores beta-2 adrenérgicos del músculo liso bronquial. La selectividad no es absoluta: a dosis altas o repetidas también estimula receptores beta del corazón y del músculo esquelético, y de ahí vienen la taquicardia y el temblor [1].',
      fuente: 'Ficha técnica de Ventolin, AEMPS [1]',
    },
    cinetica: [
      ['Inicio del efecto', '5 minutos [1]'],
      ['Duración', '4 a 6 horas [1]'],
      ['Presentación', 'Suspensión para inhalación, 100 microgramos por pulsación [1]'],
    ],
    evidencia: {
      titulo: 'El umbral que decide',
      texto: 'La ficha técnica convierte la frecuencia de uso en un indicador clínico: no describe solo cómo se administra el fármaco, sino cuándo su uso deja de ser tratamiento y pasa a ser un signo de enfermedad no controlada [1].',
      barras: [
        { t: 'Máximo a demanda por día', v: '4 veces', w: '100%' },
        { t: 'Umbral semanal para reevaluar', v: '2 veces', w: '50%' },
      ],
    },
    regulatorio: [
      ['Colombia, inhalado', '13 registros vigentes con R03AC02 [2]'],
      ['Colombia, sistémico', '2 registros vigentes con R03CC02 [2]'],
      ['España', 'Ventolin 100 microgramos por inhalación [1]'],
    ],
  },

  /* Autoevaluación, con la pregunta de la monografía. */
  prueba: {
    titulo: 'Ponte a prueba',
    pregunta: 'Un paciente usa el salbutamol a demanda 5 veces por semana. ¿Qué indica la ficha técnica?',
    opciones: [
      { t: 'Que debe ser reevaluado: su asma no está bien controlada', ok: true },
      { t: 'Que la dosis es correcta y basta con repetir la dispensación', ok: false },
      { t: 'Que debe pasar a la presentación sistémica', ok: false },
    ],
    acierto: 'Correcto. Más de dos usos a demanda por semana obligan a reevaluar: el uso creciente del rescate indica que la enfermedad está empeorando [1].',
    error: 'Todavía no. La ficha técnica fija el umbral en dos usos a demanda por semana; por encima de ahí hay que revisar el control del asma, no el rescate [1].',
  },

  /* Lo que sigue: clases, curso, casos y material para el paciente. */
  sigue: {
    titulo: 'Sigue aprendiendo',
    clases: [
      ['SABA y SAMA: uso de rescate y riesgos del sobreuso', '/curso-de-farmacoterapia-del-asma-y-la-epoc/clase/saba-y-sama-salbutamol-e-ipratropio-uso-de-rescate-y-riesgos'],
      ['Agonistas beta-2: SABA y LABA', '/curso-de-farmacologia-respiratoria/clase/agonistas-beta-2-saba-y-laba-salbutamol-formoterol'],
      ['Ficha: salbutamol inhalado', '/curso-de-farmacoterapia-del-asma-y-la-epoc/clase/ficha-salbutamol-sulfato-inhalado'],
      ['Caso: paciente que solo usa salbutamol', '/curso-de-farmacoterapia-del-asma-y-la-epoc/clase/caso-paciente-con-asma-que-solo-usa-salbutamol-y-presenta'],
    ],
    curso: {
      titulo: 'Farmacoterapia del Asma y la EPOC',
      detalle: '38 clases, 20 horas',
      url: '/curso-de-farmacoterapia-del-asma-y-la-epoc',
    },
    casos: [
      ['Asma', '/casos-clinicos/asma'],
      ['EPOC', '/casos-clinicos/epoc'],
      ['Bronquiolitis', '/casos-clinicos/bronquiolitis'],
    ],
    paciente: [
      ['Salbutamol: para qué sirve y cómo usarlo', '/articulos/salbutamol-para-que-sirve'],
      ['Comunidad de asma', '/comunidades/asma'],
    ],
  },
};

export default INTERACTIVA_SALBUTAMOL;
