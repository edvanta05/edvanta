/**
 * Clase 25. Sixta, Hildebrando y las demás personas son ficticias.
 *
 * Texto completo: Demiselle 2026 (crisis hipertensivas en el paciente crítico; compara ESC y guía estadounidense, y trae dosis y metas),
 *   Giacona 2026 y Brown 2026 (AHA/ACC 2025).
 * Solo resumen: Patel 2016, Grossman 1996 (nifedipino sublingual), Bress 2024 (declaración de la AHA) y Anderson 2023.
 * Las dosis por vena son de uso hospitalario y se copiaron de Demiselle 2026. No se comprobó qué fármacos intravenosos hay en Colombia.
 */
import { demiselle, giacona, brown, patel, bress, anderson, grossman } from './fuentes.mjs';

export default {
  titulo: 'Crisis hipertensivas: emergencia hipertensiva frente a hipertensión grave sin daño agudo de órgano',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy vas a ver dos presiones casi iguales que piden cosas opuestas. A una persona hay que mandarla a urgencias en minutos. A la otra, sentarla, escucharla y no apurarse. Saber cuál es cuál puede salvarle la vida a la primera y evitarle un daño a la segunda.' },
  objetivo: 'El objetivo de esta clase es que, frente a una presión muy alta, sepas reconocer si hay daño agudo en un órgano, qué hacer en cada caso y qué no hacer nunca, aunque te lo pidan.',
  gancho: {
    titulo: 'Dos tensiómetros en el muelle',
    texto: 'Son las diez de la mañana en Capurganá. Sixta, de cincuenta y ocho años, enseña a bucear. Entra riéndose, con el pelo mojado: lleva cinco días sin pastillas porque la lancha no ha llegado. Marca 198 sobre 112. Detrás viene Hildebrando, de sesenta y uno, pálido y encorvado. Hace veinte minutos sintió «como si le rasgaran la espalda». Marca 204 sobre 118. Una turista te apremia: «¡Deles algo debajo de la lengua, a los dos!».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional de la salud le toma la presión a un hombre sentado y lo observa mientras espera el resultado.',
      pie: 'Con una cifra muy alta, lo que más ayuda no está en la pantalla. Está en la cara, en la voz y en lo que la persona cuenta.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/aorta-con-la-pared-rasgada-en-tomografia.webp', ancho: 750, alto: 455, credito: { fuente: 'Bissell CT, Rankin K. Cureus. 2025;17(11):e97346, figura 1', url: 'https://doi.org/10.7759/cureus.97346', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Tomografía del tórax. Una flecha señala una línea delgada que divide en dos el interior de una arteria grande.',
      pie: 'Aorta con la pared interna rasgada. La flecha señala el colgajo que divide la arteria en dos canales. En este paciente coincidió con el uso recreativo de ketamina. El dolor suele ser brusco y desgarrante, y cada minuto con la presión alta puede agrandar la rotura.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/retina-inflamada-por-presion-muy-alta.webp', ancho: 794, alto: 312, credito: { fuente: 'Gabison S, Khellaf R, Arndt C, et al. BMC Ophthalmol. 2026;26:236, figura 1', url: 'https://doi.org/10.1186/s12886-026-04791-z', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B. Se convirtió a formato web.' },
      alt: 'Dos fotografías del fondo del ojo, anaranjadas. En ambas, el disco del nervio se ve borroso y hay depósitos claros en forma de estrella.',
      pie: 'Fondo de los dos ojos de un niño con presión muy alta por una enfermedad de la arteria del riñón. El nervio está hinchado y hay líquido en forma de estrella. A los seis meses de tratamiento había mejorado mucho. El ojo deja ver, sin cortar nada, un daño que también ocurre en otros órganos.',
    },
  ],
  activacion: [
    {
      pregunta: 'Sin pensarlo mucho: ¿a cuál de los dos atiendes primero? ¿Y por qué, si tienen casi la misma cifra?',
      respuesta: 'A Hildebrando. El número es parecido, pero él tiene un dolor nuevo y brusco. Esa diferencia es toda la clase.',
    },
    {
      pregunta: '¿Por qué un buzo que lleva rato en el fondo no puede salir disparado a la superficie?',
      respuesta: 'Porque el cuerpo se acomodó a la presión de abajo, y un cambio brusco lo lesiona aunque arriba esté el aire. Guarda esa idea.',
    },
  ],
  objetivos: [
    'Separar una emergencia hipertensiva de una presión muy alta sin daño agudo.',
    'Buscar en pocos minutos señales de daño en el cerebro, el corazón, la aorta, el pulmón, el ojo y el riñón.',
    'Explicar por qué no se baja de golpe la presión de quien no tiene daño agudo.',
    'Reconocer con qué rapidez y hasta dónde se baja en cada emergencia, en el hospital.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Emergencia hipertensiva', definicion: 'Presión muy alta con daño agudo en un órgano: cerebro, corazón, aorta, pulmón, retina o riñón [1].' },
    { icono: 'Gauge', termino: 'Hipertensión grave', definicion: 'Más de 180 de sistólica, o más de 120 de diastólica, sin daño agudo. Antes la llamaban urgencia hipertensiva [2].' },
    { icono: 'Microscope', termino: 'Hipertensión maligna', definicion: 'Emergencia en la que se dañan de golpe los vasos más pequeños, sobre todo en el ojo y el riñón [1].' },
    { icono: 'Activity', termino: 'Autorregulación', definicion: 'Capacidad del cerebro de mantener su riego estable aunque cambie la presión. Falla cuando el cambio es muy grande o muy rápido.' },
  ],
  mapa: {
    centro: 'Más de 180 o de 120',
    ramas: [
      { titulo: 'Buscar daño', icono: 'Search', nodos: ['Pecho o espalda', 'Fuerza, habla, visión', 'Ahogo', 'Confusión'] },
      { titulo: 'Con daño', icono: 'AlertTriangle', nodos: ['Llamar y trasladar', 'Fármaco por vena', 'Meta según el órgano'] },
      { titulo: 'Sin daño', icono: 'ShieldCheck', nodos: ['Reposo y repetir', 'Buscar la causa', 'Volver a su tratamiento', 'Cita en días'] },
      { titulo: 'Nunca', icono: 'Shuffle', nodos: ['Nada bajo la lengua', 'Doblar la dosis', 'Perseguir el número'] },
    ],
  },
  secciones: [
    {
      titulo: 'El número no lo dice todo',
      parrafos: [
        'La turista vio dos cifras parecidas y pensó en un solo problema. Tú ves dos personas. Lo que separa una **emergencia** de una presión muy alta no es el número. Es si un órgano se está dañando **en este momento** [1,2].',
        'El corte para hablar de presión muy alta es de más de 180 de sistólica. En la diastólica las guías difieren: la estadounidense dice más de 120 y la ESC, más de 110 [1]. Pero hay gente que se daña con menos, si la presión subió rápido. Y hay gente que lleva años en 190 y hoy no tiene ninguna lesión nueva. Importa más la velocidad de la subida que el valor exacto [1].',
        'Por eso la guía estadounidense de 2025 cambió el nombre. Ya no habla de «urgencia hipertensiva», una expresión que ponía a correr a todo el mundo. Ahora dice **hipertensión grave** [2]. Es seria y hay que resolverla. Se resuelve con calma, en días, con tabletas. Y es lo más frecuente: en un estudio de urgencias en Italia, solo una de cada cuatro personas que llegaban con la presión muy alta tenía una emergencia verdadera [1].',
      ],
    },
    {
      titulo: 'Tres minutos para buscar el daño',
      parrafos: [
        'Hildebrando primero. Lo sientas y le hablas mientras lo miras. ¿Dónde duele? «En el pecho, y se me fue para atrás». ¿Fue de golpe? «Como un rayo». Le tomas los dos pulsos a la vez y uno casi no se siente. Un dolor que se desplaza y unos pulsos distintos hacen pensar en la **aorta** [1]. Ya sabes suficiente. Pides el traslado en la lancha ambulancia y no lo dejas solo.',
        'El recorrido es el mismo para cualquiera, de la cabeza hacia los pies. **Cabeza**: dolor fuerte distinto a los de siempre, visión borrosa, confusión, convulsión. **Cara y brazos**: boca torcida, debilidad de un lado, habla enredada. **Pecho**: dolor, ahogo, no poder acostarse. **Espalda**: dolor desgarrante. **Embarazo o parto reciente**: con cualquier síntoma, urgencias.',
        'Un solo sí basta. No se espera a que repose ni se repite la medida diez veces. Tampoco se le da su pastilla «mientras llega la ambulancia», porque la presión que le conviene depende del órgano que se está dañando. Y eso solo lo puede saber el hospital.',
        '¿Y si todo da no? Queda una duda honesta. Hay daños que no se sienten, como los del riñón y la retina. Por eso el médico mira el fondo del ojo y pide creatinina, orina, hemograma y electrocardiograma [1]. En tu mostrador no puedes descartarlos. Lo que sí puedes es conseguir que alguien la valore **hoy mismo**, sin sirenas.',
      ],
    },
    {
      titulo: 'Hildebrando, camino al hospital',
      parrafos: [
        'En el hospital la regla es bajar la presión **pronto, por la vena y hasta un punto distinto en cada caso** [1]. Con la aorta rasgada se busca una sistólica de menos de 120 y un pulso entre 60 y 80, y se empieza por el esmolol, que frena los latidos [1]. Cada latido fuerte jala del desgarro.',
        'Con el pulmón lleno de líquido se busca menos de 140, con nitroglicerina y un diurético. Con el cerebro hinchado por la presión, bajar cerca de una **cuarta parte en la primera hora**, y no más [1]. Con un sangrado en el cerebro, entre 130 y 140, sin caídas bruscas [1,3].',
        'El más sorprendente es el derrame por un coágulo. Ahí muchas veces la presión **no se toca**, salvo que pase de 220 sobre 120 o que vayan a disolver el coágulo [1]. La parte del cerebro que se está quedando sin sangre depende de esa presión para sobrevivir. Imagina lo que le haría una pastilla dada en la calle, por ayudar. Tu aporte vale más que esa pastilla: la hora exacta en que empezó, la lista de lo que toma y, sobre todo, si usa anticoagulantes.',
      ],
    },
    {
      titulo: 'Sixta no puede salir a la superficie de golpe',
      parrafos: [
        'Vuelves con ella. Le hiciste las mismas preguntas y todas dieron no. Camina, habla, bromea, ve bien. La dejas sentada y en silencio. A los diez minutos marca 192 sobre 108. «Póngame algo rápido», pide, «que tengo clase a las doce».',
        'Le contestas con su propio oficio. «¿Qué le pasa a un alumno que sube de veinte metros sin parar?». Se pone seria. «Se lesiona. Hay que subir despacio, con paradas, aunque tenga ganas de aire». Sus arterias llevan tiempo acomodadas a la presión alta. Si bajan de golpe, el cerebro, el corazón y el riñón pueden quedarse cortos de sangre. **La prisa es la que hace el daño**.',
        'No es una idea bonita, hay datos. Un estudio comparó a 852 personas con la presión así y sin emergencia, enviadas a la casa, con 426 parecidas que mandaron al hospital. A los seis meses, el **0,9 %** de cada grupo había tenido un infarto, una angina grave o un derrame [4]. El viaje a urgencias no cambió nada. En los hospitales, a cerca de una de cada tres personas con la presión alta y sin síntomas le dan algo solo por la cifra [5]. ¿Les va mejor? En 66.140 personas mayores hospitalizadas por otras causas, tratar la cifra con fuerza se asoció con más complicaciones: 8,7 contra 6,9 %. Fue peor con fármacos por la vena [6]. No fue un sorteo, así que no prueba la causa. Pero nadie ha mostrado que bajarla rápido ayude [1].',
      ],
    },
    {
      titulo: 'Nada debajo de la lengua',
      parrafos: [
        'La turista insiste: a su papá le daban una cápsula de nifedipino bajo la lengua. Se hizo durante años y a muchos les bajaba el número en minutos. También hubo derrames, infartos, desmayos y muertes. En 1996 una revisión pidió **abandonar esa costumbre** [7]. Curiosamente, bajo la lengua casi no se absorbe: la gente se la tragaba.',
        'Hoy la guía estadounidense aconseja no dar fármacos por la vena ni tabletas de acción corta solo para arreglar una cifra en alguien sin daño agudo [2,3]. La tableta de captopril «para que no se vaya así» entra en la misma bolsa. Tampoco se dobla la dosis de lo que ya toma.',
        'Lo que sí se hace es menos vistoso. Primero, buscar **por qué subió**: olvido, falta de medicamento, dolor, susto, un antiinflamatorio, un descongestivo, una clonidina suspendida de golpe. Después, volver a su tratamiento o ajustarlo ese mismo día con un médico, y verla otra vez en pocos días [1,2].',
      ],
    },
    {
      titulo: 'Subir con paradas',
      parrafos: [
        'Con Sixta la causa estaba dicha desde la puerta: la lancha. Llamas a la médica del puesto de salud y la valora esa mañana. Confirma que no hay daño y ordena retomar su valsartán con amlodipino, la dosis de siempre. Había una caja en el puesto de Acandí y llegó en la tarde.',
        'Le anotas sus paradas, como en la tabla de buceo. Hoy, descanso y su tableta. Nada de clase al mediodía. Mañana, presión. En tres días, otra vez, con la médica. «Y si hoy le duele el pecho, se le nubla la vista, se le duerme un lado o le falta el aire, eso ya es otra inmersión. Se va a urgencias». A los tres días tenía 164 sobre 96. Al mes, 132 sobre 80. Nadie la bajó en un día, y ese era el plan [2].',
        'De Hildebrando supiste por su hijo. Llegó en lancha rápida, lo operaron en Montería y está caminando. «Que gracias por no haberle dado nada», mandó a decir. Sixta pegó en el muelle un letrero nuevo, junto al de las botellas: guardar pastillas para quince días. La lancha no siempre llega.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'Más de 180, o más de 120: ¿y ahora?',
      alt: 'Flujo para actuar ante una presión muy alta: primero síntomas de daño agudo, luego embarazo, luego repetir la medida y buscar la causa.',
      preguntas: [
        { pregunta: '¿Dolor de pecho o espalda, ahogo, debilidad, habla enredada, visión borrosa, confusión o convulsión?', respuestas: [
          { cuando: 'Sí', hacer: 'Emergencia. Llama y traslada. No des nada.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Está en embarazo o tuvo un bebé hace poco?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias, aunque se sienta bien.', tono: 'alto' },
          { cuando: 'No', hacer: 'Reposo y repite la medida.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Sigue en más de 180 o de 120?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica hoy. Busca la causa. Tabletas, no prisa.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Revisa el tratamiento y cita en pocos días.', tono: 'normal' },
        ] },
      ],
      nota: 'La valoración el mismo día es una propuesta de esta clase para el servicio farmacéutico: ahí no se puede descartar un daño que no da síntomas.',
      fuente: 'Adaptado de las referencias [1,2].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'En el hospital: cuánto y qué tan rápido',
      alt: 'Tabla con la meta de presión y el fármaco que suele usarse en seis emergencias hipertensivas.',
      columnas: ['Órgano', 'Meta', 'Suele usarse'],
      filas: [
        ['Aorta rasgada', 'Menos de 120 y pulso de 60 a 80, de inmediato', 'Esmolol primero'],
        ['Edema de pulmón', 'Menos de 140; baja 25 % en la primera hora', 'Nitroglicerina y diurético de asa'],
        ['Cerebro hinchado por la presión', 'Baja 25 % en la primera hora; normal en 24 a 48 horas', 'Nicardipina o labetalol'],
        ['Sangrado cerebral', '130 a 140, empezando en 2 horas', 'Nicardipina o labetalol'],
        ['Derrame por coágulo', 'No tocar hasta 220/120; menos de 185/110 si van a disolverlo', 'Labetalol o nicardipina'],
        ['Hipertensión maligna', 'Media: baja 20 a 25 % en 24 horas', 'Nicardipina o labetalol'],
      ],
      nota: 'Metas de presión sistólica, salvo donde se indica. Es información para entender el traslado, no para tratar fuera del hospital.',
      fuente: 'Datos de las referencias [1,3].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Fármacos por vena que vas a oír nombrar',
      alt: 'Tabla con dosis intravenosa y precaución principal de nicardipina, labetalol, esmolol y nitroglicerina.',
      columnas: ['Fármaco', 'Dosis por vena', 'Cuidado'],
      filas: [
        ['Nicardipina', '5 a 15 mg por hora', 'Acelera el pulso; no en falla hepática avanzada'],
        ['Labetalol', 'Bolo de 0,25 a 0,5 mg/kg; luego 2 a 4 mg por minuto', 'No en asma, pulso lento ni bloqueo'],
        ['Esmolol', 'Bolo de 0,5 a 1 mg/kg; luego 50 a 300 µg/kg por minuto', 'Baja el pulso y la fuerza del corazón'],
        ['Nitroglicerina', '5 a 200 µg por minuto', 'No en infarto del ventrículo derecho'],
      ],
      nota: 'Solo con monitor, en urgencias o cuidado intensivo.',
      fuente: 'Datos de la referencia [1].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Qué pasa si la bajan de golpe',
      alt: 'Esquema de las consecuencias de bajar rápido una presión alta de tiempo atrás: menos sangre al cerebro, al corazón y al riñón.',
      origen: 'Arterias acomodadas a una presión alta',
      nodos: [
        { icono: 'Activity', titulo: 'Cerebro', efecto: 'Menos riego', texto: 'Mareo, desmayo o derrame.', tono: 'alto' },
        { icono: 'Gauge', titulo: 'Corazón', efecto: 'Menos riego', texto: 'Dolor de pecho o infarto.', tono: 'alto' },
        { icono: 'Droplets', titulo: 'Riñón', efecto: 'Filtra menos', texto: 'Sube la creatinina.', tono: 'alerta' },
      ],
      resultado: 'Sin daño agudo, bajar la presión en días cuida más que bajarla en minutos.',
      fuente: 'Elaborado con las referencias [1,6,7].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Tres cosas que no se hacen',
      texto: 'No se da nada debajo de la lengua. No se dobla la dosis. No se deja a nadie solo esperando «a ver si baja» cuando ya hay un síntoma de daño.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Tres personas entran juntas. ¿Cuál tiene una emergencia hipertensiva?',
      opciones: [
        { texto: 'La que tiene 214 sobre 116 y vino por sus pastillas', correcta: false, retro: 'Es la cifra más alta. Sin una señal de daño agudo, es hipertensión grave y se maneja sin prisa.' },
        { texto: 'La que tiene 188 sobre 122 y no se puede acostar del ahogo', correcta: true, retro: 'Correcto. No poder acostarse por ahogo hace pensar en líquido en el pulmón. Va a urgencias ya.' },
        { texto: 'La que tiene 196 sobre 104 y está nerviosa por un examen', correcta: false, retro: 'El susto sube la presión. Reposo, repetir, y buscar otras causas con ella tranquila.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con 192 sobre 110 dice que está bien, «solo que desde la mañana se me caen las cosas de la mano izquierda». ¿Qué haces?',
      opciones: [
        { texto: 'Le das su antihipertensivo y la mides en media hora', correcta: false, retro: 'Bajarle la presión podría quitarle sangre a un cerebro que ya está sufriendo. Y se pierden minutos.' },
        { texto: 'La citas para mañana, porque dice que se siente bien', correcta: false, retro: 'Lo contó casi sin darle importancia, y es la frase que más pesa.' },
        { texto: 'Activas urgencias: esa mano es una señal de derrame', correcta: true, retro: 'Así es. Anota la hora en que empezó, porque de ella depende el tratamiento.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'El esposo de una mujer con 194 sobre 106, sin síntomas, te reclama: «Si no la baja ya, le va a dar algo». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que bajarla de golpe es lo que puede causarle el daño', correcta: true, retro: 'Muy bien. Y le dices el plan: la valoran hoy, retoma sus tabletas y vuelve en pocos días.' },
        { texto: 'Que a esa cifra no le pasa nada y puede irse tranquila', correcta: false, retro: 'No hay emergencia, pero tampoco se ignora. Necesita valoración y una cita cercana.' },
        { texto: 'Que tiene razón y que le vas a dar un captopril ahora', correcta: false, retro: 'Darías una tableta para calmar al esposo, no para cuidar a la paciente.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Decide con el reloj andando',
      texto: 'Abre el caso de crisis hipertensiva. Tienes un minuto para decir si hay daño agudo antes de leer el resto.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/crisis-hipertensiva',
    },
    {
      titulo: 'Entrena el ojo para el derrame',
      texto: 'Resuelve el caso de ACV isquémico y fíjate qué hicieron con la presión, y por qué.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/acv-isquemico',
    },
  ],
  ejemploResuelto: {
    titulo: 'La clonidina que se acabó el domingo',
    enunciado: 'Ezequiela, de 64 años, vende arepas en Lorica. Marca 206 sobre 114. Está temblorosa, sudando un poco y con palpitaciones. No tiene dolor de pecho ni de espalda, ve bien, habla claro y mueve todo igual. Respira tranquila acostada. Toma clonidina, amlodipino y losartán. La clonidina se le acabó hace dos días. A los diez minutos de reposo, 200 sobre 112.',
    pasos: [
      { titulo: 'Busca daño antes que número', accion: 'Recorres cabeza, cara, brazos, pecho y espalda. Todo está bien.', porque: 'La cifra asusta. Lo que decide es si un órgano sufre.' },
      { titulo: 'Busca la causa', accion: 'Clonidina suspendida hace dos días.', porque: 'Cortarla de golpe hace rebotar la presión y el pulso. Encaja con el temblor y las palpitaciones.' },
      { titulo: 'Decide el lugar', accion: 'Valoración médica ahora, acompañada.', porque: 'No hay daño visible, pero un rebote puede seguir subiendo, y retomar la clonidina necesita una orden y vigilancia.' },
      { titulo: 'Frena la mala idea', accion: 'No le das una tableta prestada ni doblas el losartán.', porque: 'Tapar el rebote con otra cosa puede bajarla de golpe cuando la clonidina vuelva.' },
      { titulo: 'Evita la próxima', accion: 'Anotas que la clonidina nunca se puede agotar, y avisas a quien la formula.', porque: 'Si se le olvida o se le acaba con frecuencia, quizá no es un buen fármaco para ella.' },
    ],
    conclusion: 'Tenía hipertensión grave por rebote, sin daño agudo. La pista no la dio el tensiómetro. La dio la pregunta de qué se le había acabado.',
  },
  practica: {
    titulo: 'La noche de la fiesta patronal', objetivo: [1, 2, 4],
    enunciado: 'Es de noche en San Pelayo y hay fiesta. Llegan dos personas. Farides, de 45 años, marca 186 sobre 124. Desde ayer tiene un dolor de cabeza que no se le quita, vio borroso toda la tarde y está lenta para contestar. Ildefonso, de 70 años, marca 202 sobre 98. Le duele la rodilla, toma naproxeno hace una semana y no ha tomado su tratamiento hoy. Conversa, camina y ve bien.',
    preguntas: [
      '¿Quién tiene una emergencia y qué órgano parece afectado?',
      '¿Qué haces con cada persona en los primeros cinco minutos?',
      'En el hospital, ¿cuánto se bajaría la presión de Farides en la primera hora?',
    ],
    pistas: [
      'La sistólica más alta no es la respuesta.',
      'Una persona necesita una ambulancia y la otra, una silla.',
      'Piensa en el cerebro hinchado por la presión.',
    ],
    solucion: [
      'Farides. El dolor que no cede, la visión borrosa y la lentitud apuntan al cerebro, por encefalopatía o por otro daño que hay que buscar.',
      'A Farides la acompañas, pides el traslado, anotas desde cuándo tiene los síntomas y no le das nada. A Ildefonso lo sientas y le repites la medida. Le explicas que el naproxeno y la toma perdida la suben, y consigues que lo valoren hoy. No le das una dosis extra.',
      'Cerca de una cuarta parte en la primera hora, por la vena y con monitor, para llegar a lo normal en 24 a 48 horas [1].',
    ],
  },
  caso: {
    titulo: 'El turno de urgencias que quiere el número bonito', objetivo: [3, 4],
    contexto: 'Trabajas en un hospital de Tuluá. Ursulina, de 77 años, está hospitalizada por una infección en la piel. A las dos de la mañana marca 188 sobre 90. Está despierta por el dolor, sin otros síntomas. En la orden dice: «Labetalol por vena si la sistólica pasa de 180». No recibió su amlodipino al ingresar porque nadie lo escribió.',
    pregunta: '¿Qué le planteas al médico de turno?',
    opciones: [
      { texto: 'Aplicar el labetalol y volver a medir en una hora, como dice la orden', correcta: false, retro: 'No hay daño agudo. En personas mayores hospitalizadas, tratar así se asoció con más complicaciones.' },
      { texto: 'No hacer nada, porque en el hospital la presión siempre sube un poco', correcta: false, retro: 'Hay dos cosas por corregir: el dolor y un medicamento que se perdió en el ingreso.' },
      { texto: 'Tratar el dolor, devolverle su amlodipino y revisar esa orden', correcta: true, retro: 'Exacto. Encontraste las dos causas. La orden de «si pasa de 180» trata un número y no a Ursulina.' },
    ],
  },
  errores: [
    { error: 'Decidir la emergencia por la cifra más alta.', correccion: 'La decide el daño agudo en un órgano [1]. Con 188 y ahogo hay más peligro que con 214 y ningún síntoma.' },
    { error: 'Dar nifedipino o captopril «para que no se vaya así».', correccion: 'Con el nifedipino de acción corta hubo derrames, infartos y muertes [7]. Sin daño agudo se usan tabletas de acción larga y tiempo.' },
    { error: 'Bajar la presión de quien parece tener un derrame.', correccion: 'En el derrame por coágulo muchas veces no se toca [1]. Se traslada y se anota la hora de inicio.' },
    { error: 'Mandar a la casa sin fecha a quien no tiene síntomas.', correccion: 'No es emergencia, pero necesita valoración, su tratamiento y un control cercano [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué separa la emergencia hipertensiva de la hipertensión grave?', respuesta: 'El daño agudo en un órgano. La cifra puede ser la misma.' },
    { objetivo: 2, pregunta: 'Haz el recorrido de señales de la cabeza a la espalda.', respuesta: 'Dolor de cabeza distinto, visión borrosa, confusión o convulsión; cara torcida, debilidad o habla enredada; dolor de pecho o ahogo; dolor desgarrante en la espalda.' },
    { objetivo: 3, pregunta: 'Explica con el buceo por qué no se baja de golpe.', respuesta: 'El cuerpo se acomodó a la presión alta. Un cambio brusco deja sin riego al cerebro, al corazón y al riñón. Se sube con paradas.' },
    { objetivo: 4, pregunta: '¿En qué emergencia se busca menos de 120 y pulso de 60 a 80?', respuesta: 'En la aorta rasgada, empezando por el esmolol.' },
    { objetivo: 4, pregunta: '¿Cuándo se deja quieta la presión en un derrame por coágulo?', respuesta: 'Cuando no van a disolver ni retirar el coágulo y no pasa de 220 sobre 120.' },
  ],
  resumen: [
    'La emergencia la define el daño agudo de un órgano, no la cifra.',
    'Dolor de pecho o espalda, ahogo, debilidad, habla enredada, visión borrosa o confusión: urgencias, sin dar nada.',
    'Sin daño agudo se busca la causa, se retoma el tratamiento por boca y se controla en días.',
    'Bajar de golpe puede causar el derrame que se quería evitar.',
    'En el hospital, cada órgano tiene su meta y su velocidad.',
  ],
  referencias: [demiselle, giacona, brown, patel, bress, anderson, grossman],
  keywords: ['crisis hipertensiva', 'emergencia hipertensiva', 'hipertensión grave', 'urgencia hipertensiva', 'nifedipino sublingual', 'presión de 200', 'disección de aorta', 'cuándo ir a urgencias por la presión'],
};
