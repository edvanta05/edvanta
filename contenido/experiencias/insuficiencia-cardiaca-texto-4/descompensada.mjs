/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (valoración, causas,
 *     diurético, resistencia), Wu 2024 (dosis intravenosa y respuesta), Alexandrino
 *     2026, DOSE 2011, REPORT-HF 2022, Twiner 2022 (nitroglicerina), Zanza 2023
 *     (oxígeno), Ahmad 2024 (dobutamina y milrinona) y Masarone 2022 (levosimendán).
 *   Solo el resumen: Javaloyes 2019, ADVOR 2022, GALACTIC 2019 y DOREMI 2021.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas. Las dosis salen
 * de las revisiones citadas y se contrastan con el protocolo del hospital. No se da
 * dosis de inicio de dobutamina ni de milrinona porque no hay una fuente abierta que
 * la fije con claridad.
 *
 * Diferencias entre fuentes: para quien ya tomaba furosemida, Wu dice de una a dos
 * veces la dosis oral del día; Alexandrino, de dos a dos veces y media. DOSE comparó
 * una vez contra dos y media, sin diferencia en el resultado principal.
 *
 * Cálculos propios. Plinio: 40 mg orales al día por 1 y por 2 = 40 a 80 mg.
 * Diuresis: 420 mL ÷ 6 h = 70 mL por hora. Ejemplo: 40 × 2 = 80 mg al día; 80 a
 * 160 mg; 120 mg ÷ 4 mg por minuto = 30 minutos; 480 mL ÷ 6 h = 80 mL por hora.
 * Javaloyes: 76,0 + 17,1 = 93,1 % húmedos. DOREMI: 49 % frente a 54 %.
 */
import { ADVOR, AHMAD, ALEXANDRINO, CRACIUN, DOREMI, DOSE, GALACTIC, JAVALOYES, MASARONE, REPORTHF, TWINER, WU, ZANZA } from './fuentes.mjs';

export default {
  titulo: 'IC descompensada: perfiles clínicos, desencadenantes, diuréticos intravenosos, vasodilatadores e inotrópicos',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy te toca turno de noche. Son las dos y diez de la mañana en un hospital de Barrancabermeja, suena el teléfono de la farmacia y al otro lado piden furosemida intravenosa. Antes de alistar la ampolla vas a hacer una pregunta que cambia la noche: ¿cómo tiene las manos?' },
  objetivo: 'El objetivo de esta clase es que puedas ubicar a una persona descompensada por su congestión y su perfusión, revisar la dosis intravenosa del diurético y reconocer cuándo un vasodilatador o un inotrópico hace más daño que bien.',
  gancho: {
    titulo: 'La ronda de las dos',
    texto: 'Plinio llega a urgencias con el uniforme puesto y la linterna todavía encendida. Tiene sesenta y nueve años, una fracción de eyección de 30 % y cuida de noche un patio de contenedores. No puede acostarse. Se sienta en el borde de la camilla, con las manos en las rodillas, y habla de a tres palabras. Tiene la presión en 168 sobre 96, respira veintiocho veces por minuto y el oxígeno marca 87 %. Tiene las piernas hinchadas hasta las rodillas. La orden dice: «furosemida 20 mg intravenosos y nitroglicerina en infusión». En tu pantalla aparece su última fórmula: furosemida oral, 40 mg cada mañana. Algo no cuadra. Quizás dos cosas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica.webp', ancho: 1920, alto: 768,
      alt: 'Tres profesionales de la salud de pie, con tabletas en la mano, en el pasillo de un hospital.',
      pie: 'En una descompensación, la farmacia no llega al final con la ampolla. Llega al principio, con las preguntas.',
    },
    {
      tipo: 'revista', despuesDe: 1,
      src: '/img/clases/pulmon-con-edema-y-sin-edema.webp', ancho: 750, alto: 300,
      credito: { fuente: 'Omodara AB, Mahar N, Milorde Attolico A, et al. Cureus. 2026;18(1):e102699, figura 4', url: 'https://doi.org/10.7759/cureus.102699', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Dos radiografías de tórax de la misma persona. La A tiene flechas rojas sobre marcas blancas que llegan hasta la parte alta de los pulmones; la B es más limpia.',
      pie: 'Es el mismo hombre de 60 años. En A, minutos después de un cateterismo del corazón, el líquido marca los pulmones hasta las puntas; las flechas lo señalan. En B, dos meses antes, están limpios. La placa muestra que hay líquido. No dice por qué llegó ni cuánto diurético necesita.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/escala-de-piel-moteada.webp', ancho: 600, alto: 380,
      credito: { fuente: 'Ait-Oufella H, Bourcier S, Alves M, et al. Ann Intensive Care. 2013;3:31, figura 1', url: 'https://doi.org/10.1186/2110-5820-3-31', licencia: 'CC BY 2.0', cambios: '' },
      alt: 'A la izquierda, dibujo de una pierna con anillos numerados del 1 al 5 desde la rodilla. A la derecha, la foto de una pierna con manchas violáceas en forma de red.',
      pie: 'Esa red de manchas violáceas aparece cuando a la piel le llega poca sangre. El dibujo cuenta hasta dónde se extiende desde la rodilla. Las personas de este estudio tenían un choque por infección, no por el corazón, así que la escala no se traslada tal cual. La lección sí: levanta la sábana y mira las rodillas.',
    },
  ],
  activacion: [
    { pregunta: '¿Por qué importa cómo tiene las manos alguien que se está ahogando?', respuesta: 'Porque unas manos frías avisan que a los órganos les llega poca sangre. Esa persona no necesita lo mismo que alguien con las manos calientes.' },
    { pregunta: 'Plinio toma 40 mg de furosemida por la boca. ¿20 mg por la vena es prudencia o es poco?', respuesta: 'Es poco para quien ya la usaba. Lo vamos a revisar con números en la tercera parte.' },
  ],
  objetivos: [
    'Clasificar a una persona descompensada según su congestión y su perfusión.',
    'Buscar qué la descompensó mientras se trata, y no después.',
    'Verificar la dosis intravenosa de furosemida y juzgar la respuesta a las seis horas.',
    'Reconocer cuándo está contraindicado un vasodilatador y qué se espera de un inotrópico.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Congestión', definicion: 'Líquido que se represa: ahogo, venas del cuello llenas, piernas hinchadas. A quien la tiene se le llama «húmedo» [1].' },
    { icono: 'Thermometer', termino: 'Perfusión', definicion: 'La sangre que de verdad llega a los órganos. Si falta, hay manos frías, confusión y poca orina. A esa persona se le llama «fría» [1].' },
    { icono: 'Gauge', termino: 'Vasodilatador', definicion: 'Abre las venas y las arterias para que el corazón empuje contra menos resistencia. La nitroglicerina intravenosa es el más usado.' },
    { icono: 'Zap', termino: 'Inotrópico', definicion: 'Medicamento intravenoso que obliga al corazón a exprimir con más fuerza. Compra tiempo, y lo cobra en consumo de oxígeno y arritmias [2].' },
  ],
  mapa: {
    centro: 'Dos preguntas al llegar',
    ramas: [
      { titulo: 'Húmedo y caliente', icono: 'Droplets', nodos: ['El más frecuente', 'Diurético por la vena', 'Vasodilatador si la presión está alta'] },
      { titulo: 'Húmedo y frío', icono: 'Snowflake', nodos: ['El más peligroso', 'Primero, recuperar la perfusión', 'Inotrópico, con vigilancia'] },
      { titulo: 'Seco', icono: 'Sun', nodos: ['El diurético puede empeorarlo', 'Buscar otra explicación'] },
      { titulo: 'En todos', icono: 'Search', nodos: ['¿Qué lo descompensó?', '¿Qué tomó y qué no?'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro puertas',
      parrafos: [
        'Un vigilante no revisa el patio al azar. Plinio tiene cuatro puertas y las recorre en el mismo orden cada noche. Tú también vas a tener cuatro, y para saber en cuál estás bastan dos preguntas.',
        'La primera: ¿está húmedo o seco? Es decir, ¿se le represó el líquido? Se ve en el ahogo al acostarse, las piernas hinchadas y las venas del cuello. La segunda: ¿está caliente o frío? Es decir, ¿le llega sangre a los órganos? **Se toca en las manos, y se nota en la orina y en la cabeza**: poca orina y confusión hablan de una perfusión pobre [1].',
        'Cruza las dos respuestas y salen los cuatro perfiles. No aparecen por igual. En once mil doscientas sesenta y una personas atendidas en urgencias en España, setenta y seis de cada cien llegaron húmedas y calientes. Diecisiete, húmedas y frías. Seis, secas y calientes. Y ni una de cada cien, seca y fría [3].',
        'La enfermera contesta por el teléfono: «Calientes. Y sudadas». Plinio está en la primera puerta, la de la mayoría. La que más miedo da es la segunda. **Quien tiene las manos frías murió más en el año que siguió** [3]. En un momento vas a conocer a alguien que está ahí.',
      ],
    },
    {
      titulo: 'Lo que pasó antes de las dos',
      parrafos: [
        'Mientras alistan el oxígeno, alguien tiene que hacer la otra pregunta. ¿Por qué hoy? Si no se contesta, Plinio volverá en un mes.',
        'La lista de sospechosos es conocida. Un infarto, una presión descontrolada, una fibrilación auricular nueva, una infección, una anemia, un antiinflamatorio, un tratamiento abandonado. **Y suele haber más de uno** [1]. En un registro de cuarenta y cuatro países, la causa más frecuente en quien ya tenía la enfermedad fue esa última: dejar el tratamiento o la dieta [4].',
        'Dicho así, suena a descuido. Vas a la camilla y se lo preguntas de otra manera. «Don Plinio, ¿en qué momentos le queda difícil tomarla?». Él mira a su hija y baja la voz. En el patio no hay baño. El que usa está a seis minutos, y no puede dejar la puerta sola. Las noches de turno no toma la pastilla que lo hace orinar. Lleva nueve turnos seguidos.',
        'No era descuido. Era una garita sin baño. Lo anotas con esas palabras, porque eso también se trata: con otro horario, con otra conversación. Pero primero, el aire. **El oxígeno se da cuando falta, no por costumbre** [1]. Con ochenta y siete por ciento, a él le falta [5].',
      ],
    },
    {
      titulo: 'La ampolla que se quedó corta',
      parrafos: [
        'Primera cosa que no cuadra: los veinte miligramos. ¿Por qué por la vena y no por la boca? Porque con el intestino hinchado la tableta se absorbe tarde y mal. De la furosemida oral llega cerca de la mitad, y nadie sabe de antemano qué mitad [6].',
        'Además, esta familia funciona como un interruptor. Mientras la dosis no alcance un umbral, casi no pasa nada. Una guía práctica de 2024 lo resume así. **A quien no la usaba se le dan al menos veinte a cuarenta miligramos. A quien ya la tomaba, entre una y dos veces su dosis oral de todo el día** [6]. Para Plinio, de cuarenta a ochenta.',
        'Una revisión de 2026 propone empezar más alto, entre dos y dos veces y media [7]. ¿Quién tiene razón? Un ensayo con trescientas ocho personas comparó esos dos extremos. A los tres días no hubo diferencia clara en el alivio global ni en la creatinina. La dosis alta sacó más líquido y alivió algo más el ahogo, con más subidas pasajeras de creatinina [8]. Tampoco importó si se daba en bolos o en infusión.',
        'Con eso llamas al médico. No le dices que se equivocó. Le dices: «Él toma cuarenta orales al día. ¿Quieres que empecemos en cuarenta o en ochenta?». Hay un silencio corto. «Ochenta», contesta.',
        'Se pone despacio. **Muy rápida o en dosis muy alta, la furosemida puede dañar el oído**, y con más de ochenta miligramos se prefiere la infusión [6].',
      ],
    },
    {
      titulo: 'La pregunta incómoda',
      parrafos: [
        'La segunda cosa que no cuadra es la nitroglicerina. En principio tiene sentido. Con una presión de ciento sesenta y ocho, abrir los vasos alivia al corazón en minutos. Se empieza con cinco a diez microgramos por minuto y se sube cada cinco a diez minutos [9].',
        'Pero hay algo que no está en la fórmula y nadie ha preguntado. Esperas a que la hija salga por un café. «¿Ha tomado sildenafil o algo parecido en estos dos días?». Plinio se ríe por primera vez en la noche, y se ahoga. Ayer. Media azul.',
        '**La nitroglicerina no se da si la persona tomó sildenafil o tadalafil en las últimas veinticuatro a cuarenta y ocho horas** [9]. Juntas pueden tumbar la presión de una forma peligrosa. Tampoco se da con la sistólica por debajo de noventa, ni en un infarto del ventrículo derecho, que vive de la sangre que le llega [9].',
        '¿Pierde algo Plinio sin ella? Alivio rápido, quizás. No años. Un ensayo con setecientas ochenta y ocho personas comparó una estrategia intensa, con varios vasodilatadores en parche y por la boca, con el cuidado habitual. A seis meses no hubo menos muertes ni menos reingresos. Hubo más dolor de cabeza y más presión baja [10]. **Es una herramienta para el síntoma, y para quien tiene la presión alta.** Nada más.',
      ],
    },
    {
      titulo: 'La cama cuatro',
      parrafos: [
        'A las cuatro suena otra vez. Briceida, setenta y cuatro años, fracción de eyección de 20 %. También se ahoga y también está hinchada. Pero tiene las manos heladas, la presión en ochenta y dos sobre cincuenta y ocho y confunde a su nieto con su hermano. Está húmeda y fría.',
        'Es la segunda puerta, y casi todo lo anterior se voltea. La nitroglicerina está prohibida. El diurético solo no alcanza, porque al riñón no le llega qué filtrar. Aquí se piensa en un inotrópico: **un medicamento que obliga al corazón a exprimir más, por unas horas o unos días** [2].',
        'La dobutamina se va rápido. Si causa una arritmia, su efecto desaparece en cinco a diez minutos al suspenderla. La milrinona se prefiere cuando la persona no puede soltar su betabloqueador, porque actúa por otro camino. Y el levosimendán deja un rastro que dura más de una semana [2,11]. ¿Cuál es mejor? En un ensayo con ciento noventa y dos personas en choque, la milrinona y la dobutamina terminaron igual [12].',
        'Lo que las tres comparten es el precio. Hacen gastar más oxígeno a un músculo que ya no tiene, y pueden disparar arritmias [2]. Por eso no se ponen «para ayudarle un poquito» a alguien con las manos calientes. A Briceida se la llevan a cuidado intensivo, con monitor. Tú mandas su lista de medicamentos con una línea subrayada: carvedilol, última dosis a las ocho de la noche.',
      ],
    },
    {
      titulo: 'A las ocho y media',
      parrafos: [
        'Vuelves a Plinio. Han pasado seis horas y en la bolsa hay cuatrocientos veinte mililitros. Suena bien, hasta que divides. Son setenta por hora. **Menos de cien por hora a las seis horas significa que la dosis no alcanzó: se duplica, no se espera a mañana** [6]. Repetir varios días la misma dosis que no sirve solo alarga la hospitalización [1].',
        'Si ni así responde, se suma otro diurético que trabaje en otra parte del riñón. Con acetazolamida por tres días, cuarenta y dos de cada cien personas quedaron sin congestión, frente a treinta con placebo [13]. Las muertes y los reingresos no cambiaron. Y hay que mirar el potasio y el sodio a diario.',
        'Con ciento sesenta miligramos en infusión, Plinio orina de verdad. Al mediodía ya habla con frases completas. La primera es para reclamar su linterna.',
        'Antes de irte le dejas una nota al equipo de la mañana. No lleva dosis. Dice: «Trabaja de noche. No tiene baño cerca. Hablar del horario de la furosemida antes del alta». Al salir, él te detiene con la mano. Está tibia y seca. «Usted también hace ronda», te dice.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Con qué perfil llega la gente a urgencias',
      alt: 'La gran mayoría llega húmeda y caliente; una de cada seis, húmeda y fría; los perfiles secos son poco frecuentes.',
      eje: 'De cada 100 personas con insuficiencia cardíaca descompensada',
      barras: [
        { etiqueta: 'Húmedo y caliente', valor: 76.0, rotulo: '76,0', tono: 'normal' },
        { etiqueta: 'Húmedo y frío', valor: 17.1, rotulo: '17,1', tono: 'alto' },
        { etiqueta: 'Seco y caliente', valor: 6.0, rotulo: '6,0', tono: 'normal' },
        { etiqueta: 'Seco y frío', valor: 0.9, rotulo: '0,9', tono: 'alto' },
      ],
      nota: 'Son 11.261 personas de 41 servicios de urgencias en España. En otros hospitales la proporción puede ser distinta.',
      fuente: 'referencia 3.',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Alcanzó la dosis de furosemida?',
      alt: 'Se elige la primera dosis según el uso previo, se mide la orina a las seis horas y se duplica si es menos de cien mililitros por hora.',
      preguntas: [
        { pregunta: '¿Tomaba furosemida en la casa?', respuestas: [
          { cuando: 'No', hacer: 'Al menos 20 a 40 mg por la vena', tono: 'normal', sigue: true },
          { cuando: 'Sí', hacer: 'De 1 a 2 veces su dosis oral de todo el día, por la vena', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Cuánto orinó por hora en las primeras seis?', respuestas: [
          { cuando: '100 mL por hora o más', hacer: 'Repetir esa dosis cada 8 a 12 horas y revisar potasio, sodio y creatinina', tono: 'bien' },
          { cuando: 'Menos de 100 mL por hora', hacer: 'Duplicar la dosis y volver a medir', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Sigue sin responder con dosis altas?', respuestas: [
          { cuando: 'Sí, y las manos están calientes', hacer: 'El equipo considera sumar otro diurético, como acetazolamida', tono: 'alerta' },
          { cuando: 'Sí, y las manos están frías', hacer: 'El problema es la perfusión: cuidado intensivo', tono: 'alto' },
        ] },
      ],
      fuente: 'referencias 1, 6 y 13. El tope diario citado es de 400 a 600 mg de furosemida.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Lo que se pone por la vena, y lo que hay que preguntar antes',
      alt: 'Cada medicamento intravenoso tiene un perfil para el que sirve y una pregunta que se hace antes de prepararlo.',
      columnas: ['Medicamento', 'Para quién', 'Lo que recoge la literatura', 'Pregunta antes de prepararlo'],
      filas: [
        ['Furosemida', 'Húmedo', '20 a 40 mg si no la usaba; 1 a 2 veces la dosis oral diaria si ya la usaba', '¿Cuánto tomaba al día?'],
        ['Nitroglicerina', 'Húmedo y caliente, con la presión alta', 'Inicio de 5 a 10 mcg por minuto; se sube cada 5 a 10 minutos', '¿Sildenafil o tadalafil en 48 horas? ¿Sistólica menor de 90?'],
        ['Dobutamina', 'Húmedo y frío', 'Efecto corto; se retira de a 1 mcg por kilo y minuto cada 6 a 24 horas', '¿Tiene arritmias? ¿Toma betabloqueador?'],
        ['Milrinona', 'Húmedo y frío, con betabloqueador', 'A dosis altas dilata los vasos y puede bajar la presión', '¿Cuál es su presión ahora?'],
        ['Levosimendán', 'Casos elegidos', '0,1 a 0,2 mcg por kilo y minuto; efecto de 10 a 14 días', '¿Sistólica menor de 70? ¿Depuración menor de 30? ¿Estenosis valvular grave?'],
      ],
      nota: 'La dosis de inicio de los inotrópicos la fija el protocolo del servicio. No todos estos medicamentos están disponibles en todos los hospitales.',
      fuente: 'referencias 2, 6, 9 y 11.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Sildenafil y nitroglicerina no se encuentran',
      texto: 'Pregúntalo siempre, a solas y sin rodeos, antes de cualquier nitrato. Casi nunca está en la fórmula, y la caída de la presión puede ser grave.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer descompensada tiene edema hasta los muslos, las manos frías, está somnolienta y su presión es de 86 sobre 60. ¿En qué puerta está?',
      opciones: [
        { texto: 'Húmeda y caliente, porque la hinchazón es lo que más se nota.', correcta: false, retro: 'La hinchazón responde la primera pregunta. La segunda la contestan las manos frías, la somnolencia y la presión: le falta perfusión.' },
        { texto: 'Húmeda y fría, y necesita que la valore cuidado intensivo.', correcta: true, retro: 'Correcto. Hay líquido y hay mala perfusión. Es el perfil con más riesgo, y el diurético solo no lo resuelve.' },
        { texto: 'Seca y fría, porque la presión baja indica que le falta líquido.', correcta: false, retro: 'La presión baja no significa poco líquido. Con edema hasta los muslos está llena; lo que falla es la bomba.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Piden nitroglicerina para un hombre con edema pulmonar y presión de 172 sobre 98. Tomó tadalafil anoche. ¿Qué respondes?',
      opciones: [
        { texto: 'Que se puede dar, si se empieza con la mitad de la dosis y se vigila.', correcta: false, retro: 'El problema no es la dosis de nitrato. Es la combinación: la presión puede desplomarse aun con poco.' },
        { texto: 'Que se cambie por un parche de nitroglicerina, que actúa más despacio.', correcta: false, retro: 'Es el mismo medicamento por otra vía. La contraindicación es igual.' },
        { texto: 'Que hoy no se puede dar, y que lo sepa todo el turno, no solo tú.', correcta: true, retro: 'Eso es. Pasaron menos de 48 horas [9]. Lo dejas escrito para que nadie la pida de nuevo a las seis de la mañana.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la furosemida', texto: 'Mira la monografía completa: presentaciones, velocidad de administración y qué se vigila en la sangre.', boton: 'Ver furosemida', ruta: '/vademecum/furosemida' },
    { titulo: 'Ponte a prueba en urgencias', texto: 'El examen avanzado de cardiología aguda trae situaciones como las de Plinio y Briceida, con el reloj corriendo.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-cardiologia-aguda' },
  ],
  ejemploResuelto: {
    titulo: 'La orden de 40 miligramos',
    enunciado: 'Una mujer de 66 años toma furosemida 40 mg dos veces al día. Llega húmeda y caliente, con 6 kilos de más. La orden dice «furosemida 40 mg intravenosos». Seis horas después de la primera dosis que finalmente se acordó, ha orinado 480 mL.',
    pasos: [
      { titulo: 'Suma el día completo', accion: '40 mg por dos tomas son 80 mg al día.', porque: 'La cuenta se hace con la dosis de todo el día, no con una sola toma [6]. Es el error más común.' },
      { titulo: 'Calcula el intervalo', accion: 'De 1 a 2 veces 80 mg: entre 80 y 160 mg por la vena.', porque: 'La orden de 40 mg es la mitad del mínimo. Llamas antes de alistarla.' },
      { titulo: 'Cuida la velocidad', accion: 'Se acuerdan 120 mg. A un máximo de 4 mg por minuto, se pasan en 30 minutos o más.', porque: 'Son más de 80 mg, así que se prefiere la infusión. Rápido, puede dañar el oído [6].' },
      { titulo: 'Juzga a las seis horas', accion: '480 mL entre 6 horas son 80 mL por hora.', porque: 'Está por debajo de 100. El número total engaña; el promedio por hora no.' },
      { titulo: 'Propón el siguiente paso', accion: 'Duplicar la dosis, y pedir potasio, sodio y creatinina.', porque: 'Esperar hasta mañana con una dosis que no alcanzó alarga la congestión [1].' },
    ],
    conclusion: 'La orden inicial era la mitad del mínimo. Y la respuesta a las seis horas pide duplicar, no esperar.',
  },
  practica: {
    titulo: 'La hoja del turno',
    objetivo: [1, 2],
    enunciado: 'Recibes tres notas de urgencias. Uno: hombre de 71 años, ahogado, piernas hinchadas, manos tibias, presión de 150 sobre 88; empezó diclofenaco hace diez días. Dos: mujer de 80 años, sin edema, sin ahogo al acostarse, mareada, con la boca seca y la presión en 94 sobre 60; hace una semana le duplicaron la furosemida. Tres: hombre de 63 años, ahogado, sudoroso y frío, con dolor en el pecho desde hace una hora.',
    preguntas: ['¿En qué puerta está cada persona?', '¿Qué pudo descompensar o desequilibrar a cada una?', '¿A quién no le alistarías furosemida, aunque la pidan?'],
    pistas: ['Contesta primero húmedo o seco, y luego caliente o frío.', 'En dos de los casos, la pista está en un medicamento.', 'Un dolor en el pecho cambia el orden de todo.'],
    solucion: [
      'El primero está húmedo y caliente. La segunda, seca; la presión baja y el mareo se explican por falta de líquido. El tercero está frío, y por el ahogo hay que pensar que también húmedo.',
      'Al primero, el diclofenaco, que hace retener sal y agua. A la segunda, el exceso de diurético. Al tercero, probablemente un infarto: es la primera sospecha y no espera [1].',
      'A la segunda. Está seca, y más furosemida la empeora. Llamas para contar que la dosis se duplicó hace una semana.',
      'Con el tercero lo urgente es el electrocardiograma y el equipo de urgencias. La furosemida puede venir después; el diagnóstico no.',
    ],
  },
  caso: {
    titulo: 'El inotrópico de cortesía',
    objetivo: [3, 4],
    contexto: 'Un hombre de 58 años con fracción de eyección de 25 % lleva dos días hospitalizado. Tiene edema y ahogo, manos calientes, presión de 118 sobre 74 y está despierto. En la casa tomaba furosemida 80 mg al día. Aquí recibe 40 mg por la vena una vez al día y orina poco. Proponen dobutamina «para empujar el riñón».',
    pregunta: '¿Qué le planteas al equipo?',
    opciones: [
      { texto: 'Que se inicie la dobutamina, porque lleva dos días sin responder al tratamiento.', correcta: false, retro: 'Está caliente y despierto: le llega sangre a los órganos. Un inotrópico le sumaría riesgo de arritmia sin resolver la causa [2].' },
      { texto: 'Que se suspenda la furosemida, porque ya demostró que en él no funciona.', correcta: false, retro: 'No ha demostrado eso. Recibe la mitad de lo que tomaba en un día. No se puede llamar resistencia a una dosis que no llegó al umbral.' },
      { texto: 'Que la furosemida está por debajo de lo que tomaba y que se ajuste con la orina de seis horas.', correcta: true, retro: 'Correcto. Le corresponden entre 80 y 160 mg por la vena [6]. Con esa dosis se mide la orina, y solo entonces se habla de resistencia.' },
      { texto: 'Que se pase a furosemida oral en dosis alta, para que el efecto le dure todo el día.', correcta: false, retro: 'Con congestión, la absorción es lenta e impredecible. La vía oral es para cuando ya esté descongestionado.' },
    ],
  },
  errores: [
    { error: 'Dar la misma dosis baja de furosemida a quien nunca la ha tomado y a quien la toma a diario.', correccion: 'Pregunta cuánto toma en todo el día. Por la vena se empieza con una a dos veces esa cantidad [6].' },
    { error: 'Mirar solo la hinchazón y no tocar las manos.', correccion: 'La congestión y la perfusión son dos preguntas. Con las manos frías cambia el tratamiento y también el lugar donde debe estar.' },
    { error: 'Entregar un nitrato sin preguntar por sildenafil o tadalafil.', correccion: 'Se pregunta siempre y en privado. Si lo tomó en las últimas 24 a 48 horas, no se da [9].' },
    { error: 'Usar un inotrópico porque el diurético «va lento».', correccion: 'Es para quien tiene mala perfusión. Aumenta el gasto de oxígeno y el riesgo de arritmias [2].' },
    { error: 'Escribir «no adherente» y pasar a otra cosa.', correccion: 'Averigua qué lo impide: un turno, un baño, el costo, un efecto adverso. Esa respuesta evita la próxima hospitalización.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las dos preguntas que ubican a una persona descompensada?', respuesta: 'Si está húmeda o seca, es decir, si tiene congestión. Y si está caliente o fría, es decir, si le llega sangre a los órganos.' },
    { objetivo: 2, pregunta: '¿Cuál fue la causa más frecuente en quienes ya tenían la enfermedad, y cómo se pregunta?', respuesta: 'Dejar el tratamiento o la dieta. Se pregunta sin acusar: «¿en qué momentos le queda difícil tomarla?».' },
    { objetivo: 3, pregunta: 'Alguien toma furosemida 40 mg cada doce horas. ¿Con cuánto se empieza por la vena?', respuesta: 'Toma 80 mg al día, así que entre 80 y 160 mg. Si pasa de 80, se prefiere la infusión.' },
    { objetivo: 3, pregunta: 'A las seis horas ha orinado 540 mL. ¿Alcanzó?', respuesta: 'Son 90 mL por hora, menos de 100. No alcanzó: se propone duplicar la dosis.' },
    { objetivo: 4, pregunta: '¿A quién le sirve un inotrópico y qué precio tiene?', respuesta: 'A quien está frío, con mala perfusión, por horas o días. Hace gastar más oxígeno al corazón y puede provocar arritmias.' },
  ],
  resumen: [
    'Dos preguntas abren cuatro puertas: húmedo o seco, caliente o frío.',
    'La causa se busca mientras se trata. A veces es una garita sin baño.',
    'Por la vena, de una a dos veces la dosis oral de todo el día. A las seis horas se mide, y si no alcanzó, se duplica [6].',
    'La nitroglicerina alivia a quien tiene la presión alta. Nunca con sildenafil reciente.',
    'El inotrópico es para las manos frías, con monitor y por poco tiempo.',
  ],
  referencias: [CRACIUN, AHMAD, JAVALOYES, REPORTHF, ZANZA, WU, ALEXANDRINO, DOSE, TWINER, GALACTIC, MASARONE, DOREMI, ADVOR],
  keywords: ['insuficiencia cardíaca descompensada', 'perfil húmedo y frío', 'furosemida intravenosa', 'sodio urinario', 'nitroglicerina intravenosa', 'dobutamina', 'milrinona', 'levosimendán', 'choque cardiogénico', 'desencadenantes'],
};
