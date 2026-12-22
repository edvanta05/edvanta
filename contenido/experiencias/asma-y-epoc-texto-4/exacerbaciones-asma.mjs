/**
 * Unidad 4, clase 24. Exacerbaciones del asma: manejo inicial y alta segura.
 *
 * Fuentes: los niveles de gravedad, las dosis de los inhaladores, la meta de
 * oxígeno, los criterios de alta y el seguimiento salen del resumen ejecutivo
 * oficial y abierto de GINA 2026, leído completo. La dosis de prednisona sale de
 * Kostakou y otros, también leído completo: el resumen de GINA no la trae, ni
 * tampoco los días de tratamiento. De las revisiones Cochrane, de Perrin, de
 * Waljee, de Price y del estudio colombiano de saturación se leyó el resumen.
 *
 * Cambios que sorprenden a quien estudió antes: GINA 2026 da oxígeno solo por
 * debajo de 92 %, con meta de 92 a 95 %, y baja las dosis de salbutamol.
 *
 * Cálculo propio: microgramos de salbutamol e ipratropio en la primera hora.
 * El caso de Sarria y los demás son ficticios.
 */
import { GINA, KOSTAKOU, OXIMETRIA, CAMARAS, IPRATROPIO, PERRIN, TEMPRANO, REGIMENES, WALJEE, PRICE, MAGNESIO, RECAIDA } from './fuentes.mjs';

export default {
  titulo: 'Exacerbaciones del asma: manejo inicial, corticoide oral y alta segura',
  estiloCitas: 'vancouver',
  duracion: '22 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Hoy la clase va contra el reloj. Vas a reconocer qué tan grave es una crisis de asma con lo que ves y oyes. Después vas a seguir la primera hora de tratamiento. Y vas a terminar donde muchas historias se dañan: en la fórmula con la que la persona vuelve a su casa.',
  },
  objetivo: 'Al terminar vas a poder clasificar una crisis de asma, saber qué se hace en la primera hora y revisar que la salida de urgencias no deje a la persona sin protección.',
  gancho: {
    titulo: '«Ya no me suena»',
    texto: 'Sarria lleva paquetes en bicicleta por Bogotá. Tiene veintiséis años y asma. A las once de la mañana entra empujando la puerta con el hombro. Se sienta, apoya las manos en las rodillas y habla de a dos palabras: «Hoy… muy mal». Hace una hora le silbaba el pecho y se aplicó salbutamol sin contar. El amigo que la trae sonríe aliviado. «Menos mal ya no le suena». Tú no sonríes. En un pecho que lucha por respirar, el silencio puede ser la peor noticia.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Un equipo con uniforme revisa y escanea medicamentos en el depósito de un servicio farmacéutico.',
      pie: 'Una crisis se atiende mejor donde ya se decidió qué hacer. ¿Hay cámara espaciadora, pulsioxímetro y un número de urgencias a la vista en tu servicio?',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/aire-fuera-del-pulmon-en-crisis-de-asma.webp', ancho: 662, alto: 661,
      credito: { fuente: 'Derry J, Bandara H. Respirol Case Rep. 2025;13(3):e70156, figura 1', url: 'https://doi.org/10.1002/rcr2.70156', licencia: 'CC BY 4.0' },
      alt: 'Radiografía de tórax de frente con flechas que señalan líneas de aire en la base del cuello y junto al borde derecho del corazón.',
      pie: 'Un hombre de veintitrés años con asma y dolor fuerte detrás del esternón. Las flechas marcan aire donde no debería haberlo: en el cuello y junto al corazón. Se escapó del pulmón durante la crisis. Es raro, y a las cuatro semanas había desaparecido. El dolor en el pecho no es parte normal de una crisis.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pulmon-colapsado-en-crisis-de-asma.webp', ancho: 750, alto: 750,
      credito: { fuente: 'Kent M, Prajapati B, Isles C. Cureus. 2025;17(10):e95725, figura 1', url: 'https://doi.org/10.7759/cureus.95725', licencia: 'CC BY 4.0' },
      alt: 'Radiografía de tórax de frente en la que un lado aparece más oscuro y sin trama pulmonar en el borde.',
      pie: 'Una mujer de setenta y nueve años con asma. La trataron como una crisis y empeoró. Tenía un neumotórax, aire alrededor del pulmón, que no se había visto en la primera lectura. Cuando un tratamiento correcto no funciona, hay que volver a preguntar qué está pasando.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electrocardiograma-por-veinte-tabletas-de-salbutamol.webp', ancho: 750, alto: 413,
      credito: { fuente: 'Aslam SM, Shyllesh H A, Siddarth TS V, et al. Cureus. 2025;17(10):e95282, figura 1', url: 'https://doi.org/10.7759/cureus.95282', licencia: 'CC BY 4.0' },
      alt: 'Electrocardiograma de doce derivaciones con latidos muy seguidos.',
      pie: 'El corazón de una mujer joven que se tomó veinte tabletas de salbutamol para quitarse los silbidos. Tuvo una convulsión, el potasio en 2,85 y el lactato en 6,3. Se recuperó. Fueron tabletas, no inhalaciones, y una cantidad enorme. Aun así, el salbutamol tiene un límite.',
    },
  ],
  activacion: [
    { pregunta: 'A Sarria dejó de silbarle el pecho y habla de a dos palabras. ¿Mejoró?', respuesta: 'No. Para que suene, el aire tiene que pasar. Un pecho en silencio en alguien que se ahoga indica que casi no entra aire.' },
    { pregunta: 'En urgencias le darán un corticoide. ¿En cuánto tiempo esperas que respire mejor gracias a él?', respuesta: 'En horas, no en minutos. No es broncodilatador. Por eso se da temprano y no reemplaza al salbutamol.' },
  ],
  objetivos: [
    'Clasificar una crisis de asma como leve, moderada, grave o potencialmente mortal con signos sencillos.',
    'Describir el broncodilatador, el ipratropio y el oxígeno de la primera hora según la gravedad.',
    'Explicar por qué el corticoide sistémico se da pronto, por boca si se puede, y qué cuidados pide.',
    'Reconocer otras causas de ahogo que se disfrazan de asma, en especial la anafilaxia.',
    'Verificar que el alta incluya un tratamiento con corticoide inhalado, un plan escrito y una cita cercana.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Crisis de asma', definicion: 'Empeoramiento de los síntomas y de la función pulmonar que pide cambiar el tratamiento. También se le dice exacerbación.' },
    { icono: 'Eye', termino: 'Tórax silencioso', definicion: 'Persona con mucho ahogo a la que casi no se le oye el paso del aire. Es signo de crisis grave [1].' },
    { icono: 'Gauge', termino: 'Flujo pico', definicion: 'La mayor velocidad con que alguien sopla. Se compara con su mejor marca. Por encima del 70 % la crisis suele ser leve.' },
    { icono: 'Activity', termino: 'Saturación', definicion: 'Porcentaje de hemoglobina que lleva oxígeno, según el sensor del dedo. Baja con la altura sobre el mar, incluso en gente sana.' },
    { icono: 'ShieldCheck', termino: 'Terapia MART', definicion: 'Un solo inhalador de corticoide con formoterol para todos los días y para el alivio. GINA lo prefiere después de una crisis en adultos [1].' },
  ],
  mapa: {
    centro: 'Crisis de asma',
    ramas: [
      { titulo: 'Mirar', icono: 'Eye', nodos: ['Cómo habla', 'Cómo se sienta', 'Saturación y flujo pico'] },
      { titulo: 'Descartar', icono: 'Search', nodos: ['Anafilaxia', 'Neumotórax', 'Neumonía', 'Corazón'] },
      { titulo: 'Primera hora', icono: 'Timer', nodos: ['Salbutamol con cámara', 'Ipratropio si no es leve', 'Oxígeno si baja de 92 %'] },
      { titulo: 'Corticoide', icono: 'Pill', nodos: ['En la primera hora', 'Por boca', 'Pocos días'] },
      { titulo: 'Alta', icono: 'DoorOpen', nodos: ['Corticoide inhalado siempre', 'Plan escrito', 'Cita en 2 a 7 días'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuando el silencio no es descanso',
      parrafos: [
        'Sube con Sarria una loma de las duras. Al comienzo se oye la cadena, la respiración, el esfuerzo. Si de pronto deja de sonar y la bicicleta todavía va por la mitad, no es que la loma se acabó. Es que ya no pedalea.',
        'En una crisis de asma los músculos de la respiración pedalean así. Los bronquios se cierran, se hinchan y se llenan de moco. El silbido es aire que todavía pasa por un sitio estrecho. Cuando el paso se cierra casi del todo, el silbido desaparece. Y cuando los músculos se cansan, la respiración se hace más lenta. Quien no sabe, ve calma.',
        'Por eso no te fíes del sonido. Mira a la persona. ¿Dice frases completas o de a palabras? ¿Se puede acostar o necesita estar sentada? ¿Usa los músculos del cuello? ¿Está despierta y te sigue la conversación?',
        'Hay un dato que engaña incluso en el hospital. En una crisis, la persona respira rápido y bota mucho dióxido de carbono. Si el valor sale «normal», quizá ya se está cansando. Si sube, es una emergencia [2].',
      ],
    },
    {
      titulo: 'Cuatro niveles y una pregunta previa',
      parrafos: [
        'GINA 2026 ordena las crisis en cuatro niveles: leve, moderada, grave y potencialmente mortal. Basta un solo signo grave para clasificarla como grave [1]. La tabla te los muestra juntos.',
        'Un punto que confunde: la gravedad de la crisis no es la gravedad del asma. Una persona con asma leve puede llegar al borde de la muerte un domingo cualquiera.',
        'Antes de tratar, hazte una pregunta: ¿seguro que es asma? Un pulmón colapsado, una neumonía, un coágulo o un corazón que falla también ahogan [1]. La que menos espera es la anafilaxia. Si hay ronchas, labios hinchados, vómito o mareo después de una picadura, un alimento o un medicamento, lo primero es la adrenalina en el muslo. El salbutamol viene después.',
        'Y un aviso para quien trabaja en las alturas. La saturación baja a medida que se sube. En adultos colombianos medidos entre el nivel del mar y los 3030 metros, la altura fue lo que más la explicó, incluso en los sanos [3]. Un 91 % no significa lo mismo en Bogotá que en Santa Marta. Tampoco lo descartes: suma ese número a lo que ves. Además, en pieles oscuras el sensor puede marcar de más [1].',
      ],
    },
    {
      titulo: 'La primera hora',
      parrafos: [
        'El salbutamol abre el camino. En una crisis moderada, GINA propone de cuatro a seis inhalaciones con cámara. En una grave, de seis a diez. Se puede repetir hasta tres veces, con veinte o treinta minutos entre una y otra, mirando cada vez si hace falta [1].',
        'Se dispara una inhalación, se respira de la cámara y luego se dispara la siguiente. Nunca varias juntas. Quien está muy ahogado puede respirar normal dentro de la cámara, sin sostener el aire. El nebulizador no es más fuerte: en adultos y niños, la cámara dio resultados parecidos [4].',
        'Si la crisis no es leve, se suma ipratropio en la primera o segunda hora. En adultos, esa pareja evitó hospitalizaciones: de 231 por cada mil se pasó a unas 166. El beneficio apareció en los casos graves [5].',
        'Ahora un cambio que muchos servicios no han hecho. Las dosis de salbutamol de 2026 son más bajas que las de antes. En exceso acelera el corazón, baja el potasio y sube el ácido láctico. Ese ácido obliga a respirar más rápido, y alguien puede leerlo como más asma y dar todavía más salbutamol [1].',
        'El oxígeno también se mide. Se da por debajo de 92 %, y la meta va de 92 a 95 % [1]. En un ensayo con crisis graves, el oxígeno a chorro subió el dióxido de carbono en el 44 % de las personas. Con oxígeno ajustado, en el 19 % [6].',
      ],
    },
    {
      titulo: 'El corticoide: pronto, por boca y por poco tiempo',
      parrafos: [
        'El corticoide baja la hinchazón de la pared. No relaja el músculo, así que nadie va a respirar mejor en diez minutos por él. ¿Entonces para qué el afán? Porque lo que se da ahora se nota dentro de unas horas. En los ensayos, darlo en la primera hora evitó una hospitalización por cada ocho personas [7].',
        'GINA lo pide en todas las crisis, menos en las leves. Por boca sirve igual que por la vena, si la persona puede tragar [1]. La dosis habitual en adultos es de 40 miligramos de prednisona al día [2].',
        '¿Cuántos días? Pocos. Una revisión que comparó tandas largas y cortas no encontró diferencias convincentes, aunque los estudios eran pequeños [8]. La persona debe salir con el número de días escrito. Lo que no puede hacer es guardar las pastillas que sobren para la próxima vez.',
        'Ahí hay un daño que se subestima. En un estudio con más de millón y medio de adultos, una tanda corta se asoció con cinco veces más infecciones graves de la sangre en el mes siguiente. También con más trombosis y fracturas [9]. Son eventos poco comunes. Pero las tandas se acumulan: desde unas cuatro en la vida empiezan a verse efectos duraderos [10].',
        'Dos cosas más. El magnesio por la vena es para la crisis grave que no responde, y se pone en urgencias [1,11]. Y el antibiótico no va de rutina: la mayoría de las crisis no son bacterianas [1].',
      ],
    },
    {
      titulo: 'La salida: donde se gana o se pierde la siguiente crisis',
      parrafos: [
        'Entre doce y dieciséis de cada cien personas que salen de urgencias recaen en las dos semanas siguientes. Con una tanda corta de corticoide, las recaídas de la primera semana bajaron a menos de la mitad [12]. Esa tanda apaga el incendio. No evita el próximo.',
        '¿Quién se puede ir? Quien lleva una o dos horas desde el último salbutamol y sigue como una crisis leve. Con 92 % o más sin oxígeno, con flujo pico por encima del 70 % y con condiciones en su casa para seguir el tratamiento [1].',
        'La condición que no se negocia es esta: nadie sale sin un corticoide inhalado. GINA prefiere empezar la terapia MART, por lo general con dos inhalaciones en la mañana, dos en la noche y una más cuando haga falta. Si necesita más de doce en un día, consulta [1].',
        'El alivio se usa cuando hace falta, no por horario. Además debe llevar un plan de acción escrito y una cita entre dos y siete días después [1]. Si esa cita no existe, ayuda a conseguirla antes de que cruce la puerta.',
      ],
    },
    {
      titulo: 'Sarria, de vuelta',
      parrafos: [
        'Volvamos a las once y cinco. Sarria habla de a dos palabras, está inclinada hacia adelante y satura 88 %. Incluso para Bogotá, es bajo. Un solo signo bastaba y ella tiene tres: es una crisis grave.',
        'Pides a un compañero que llame a la línea de emergencias. La dejas sentada. Con la cámara del servicio y según el protocolo, le das salbutamol, una inhalación a la vez, mientras llega la ambulancia. No la mandas en taxi con el amigo. No la acuestas. Anotas la hora y cuántas inhalaciones recibió [1].',
        'En el hospital le dan ipratropio, prednisona y oxígeno con medida. Sale al otro día. Regresa a tu farmacia con la fórmula, y tú buscas primero lo que falta. Trae prednisona y salbutamol. No trae corticoide inhalado. Llamas, y el médico agrega budesonida con formoterol.',
        'Ella te cuenta que en el último año compró cinco salbutamoles. «Es que con eso subía las lomas», dice. Ahora entiende que pedaleaba con el freno puesto.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Qué tan grave es',
      alt: 'Tabla de los cuatro niveles de una crisis de asma con lo que se ve, la saturación, el flujo pico y el sitio de atención.',
      columnas: ['Nivel', 'Lo que ves', 'Saturación', 'Flujo pico', 'Dónde se atiende'],
      filas: [
        ['Leve, si cumple todo', 'Dice frases completas y puede acostarse', '94 % o más', 'Más del 70 %', 'Consulta o farmacia con plan, y control pronto'],
        ['Moderada', 'Habla en frases cortas, prefiere estar sentada, tranquila', '92 % o más', 'Entre 50 y 70 %', 'Servicio de salud, con vigilancia'],
        ['Grave, con un solo signo', 'Palabras sueltas, no puede beber ni acostarse, usa el cuello, tórax silencioso', 'Menos de 92 %', 'Menos del 50 %', 'Urgencias, en ambulancia'],
        ['Potencialmente mortal', 'Somnolencia, confusión, labios azules', 'Muy baja', 'No se mide', 'Emergencia y cuidado intensivo'],
      ],
      nota: 'La saturación se ajusta a la altura de la ciudad. La última columna es orientación nuestra para la farmacia.',
      fuente: 'GINA 2026 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Oxígeno a chorro o con medida',
      alt: 'Dos barras: el dióxido de carbono subió en el 44 % de las personas con oxígeno a alta concentración y en el 19 % con oxígeno ajustado.',
      eje: 'Personas en que subió el dióxido de carbono en una hora, por cada cien',
      barras: [
        { etiqueta: 'Oxígeno a alta concentración', valor: 44, rotulo: '44 %', tono: 'alto' },
        { etiqueta: 'Oxígeno ajustado a la saturación', valor: 19, rotulo: '19 %', tono: 'bien' },
      ],
      nota: 'Fueron 106 personas con crisis graves, sin EPOC. El oxígeno no se niega: se ajusta.',
      fuente: 'Perrin y otros, 2011 [6].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'De la puerta de urgencias a la primera semana',
      alt: 'Seis momentos: los primeros minutos, la primera hora, la revisión a la hora, antes de salir, las dos semanas y el control.',
      hitos: [
        { cuando: 'Primeros minutos', titulo: 'Mirar y clasificar', texto: 'Habla, postura, saturación. Descartar anafilaxia. Empezar el broncodilatador mientras se termina de evaluar.', tono: 'alto' },
        { cuando: 'Primera hora', titulo: 'Abrir y desinflamar', texto: 'Salbutamol con cámara, ipratropio si no es leve y corticoide por boca.', tono: 'alerta' },
        { cuando: 'A la hora', titulo: 'Volver a medir', texto: 'Si empeora o no responde, se busca otra causa y se sube el nivel de atención.', tono: 'alerta' },
        { cuando: 'Antes de salir', titulo: 'Lista de alta', texto: 'Corticoide inhalado, técnica, plan escrito y días exactos de prednisona.', tono: 'normal' },
        { cuando: '2 a 7 días', titulo: 'Primera cita', texto: 'Se revisa por qué ocurrió y se ajusta el tratamiento de base.', tono: 'normal' },
        { cuando: 'Semanas siguientes', titulo: 'Prevenir la próxima', texto: 'Menos salbutamol, más corticoide inhalado, tabaco y desencadenantes.', tono: 'bien' },
      ],
      nota: 'Tiempos de GINA 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Pecho en silencio, persona agotada',
      texto: 'Si deja de silbar pero sigue ahogada, somnolienta o confundida, es una emergencia. Se llama a la ambulancia; no se espera a ver si mejora.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 4],
      pregunta: 'Un joven con asma comió camarones hace diez minutos. Tiene ronchas, los labios hinchados y silbidos. ¿Qué va primero?',
      opciones: [
        { texto: 'Salbutamol con cámara, de seis a diez inhalaciones.', correcta: false, retro: 'Abre los bronquios, pero no detiene la anafilaxia. Va después de la adrenalina.' },
        { texto: 'Adrenalina en el muslo y llamar a emergencias.', correcta: true, retro: 'Hay piel, labios y bronquios comprometidos tras un alimento: es una anafilaxia.' },
        { texto: 'Prednisona por boca y observarlo una hora.', correcta: false, retro: 'El corticoide tarda horas. En una anafilaxia ese tiempo no existe.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Tras muchas dosis seguidas de salbutamol, una mujer respira rápido y tiembla, pero su pecho suena limpio y satura 97 %. ¿Qué piensas?',
      opciones: [
        { texto: 'Que puede ser exceso de salbutamol y no más asma.', correcta: true, retro: 'El ácido láctico obliga a respirar rápido. Más salbutamol lo empeoraría. Se avisa al médico y se mide.' },
        { texto: 'Que le faltan más dosis, porque aún respira rápido.', correcta: false, retro: 'El pecho suena limpio y satura bien. La respiración rápida puede venir del propio medicamento.' },
        { texto: 'Que ya está bien y se puede ir a su casa sin control.', correcta: false, retro: 'Todavía tiene signos que explicar: temblor y respiración rápida.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Una persona sale de urgencias con prednisona por cinco días y salbutamol. ¿Qué le falta para estar protegida?',
      opciones: [
        { texto: 'Un antibiótico, por si la crisis fue por una infección.', correcta: false, retro: 'No se usa de rutina. La mayoría de las crisis de asma no son bacterianas.' },
        { texto: 'Una segunda caja de salbutamol, por si la primera se acaba.', correcta: false, retro: 'Más alivio sin tratamiento de base es justo el camino a otra crisis.' },
        { texto: 'Un inhalador con corticoide para todos los días y una cita.', correcta: true, retro: 'La prednisona termina en unos días. Lo que previene la siguiente crisis es el corticoide inhalado.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Revisa la prednisona antes de entregarla', texto: 'Busca en su ficha las advertencias para diabetes, infecciones y estómago. Escoge las dos que le dirías a cualquier persona.', boton: 'Ver prednisona', ruta: '/vademecum/prednisona' },
    { titulo: 'Atiende una crisis de principio a fin', texto: 'En el caso clínico de asma, clasifica la gravedad antes de mirar el tratamiento.', boton: 'Ir al caso de asma', ruta: '/casos-clinicos/asma' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuánto recibe alguien en la primera hora?',
    enunciado: 'Un adulto tiene una crisis moderada. El protocolo del servicio sigue a GINA: salbutamol de 100 microgramos, de cuatro a seis inhalaciones, e ipratropio de 20 microgramos, cuatro inhalaciones. Se puede repetir hasta tres veces, según la respuesta [1].',
    pasos: [
      { titulo: 'Salbutamol por ronda', accion: '4 por 100 son 400 microgramos. 6 por 100 son 600 microgramos.', porque: 'El rango existe para ajustar, no para dar siempre el máximo.' },
      { titulo: 'Ipratropio por ronda', accion: '4 por 20 son 80 microgramos.', porque: 'Son dos inhaladores distintos o uno combinado. Hay que leer cuánto trae cada inhalación.' },
      { titulo: 'Si hicieron falta tres rondas', accion: 'Entre 1200 y 1800 microgramos de salbutamol, y 240 de ipratropio.', porque: 'Es el techo de esa primera etapa, no la meta. Si con una ronda basta, no se da la segunda.' },
      { titulo: 'Registra', accion: 'Anota la hora, el número de inhalaciones y cómo respondió.', porque: 'Quien reciba a la persona después necesita saber cuánto salbutamol lleva encima.' },
    ],
    conclusion: 'Contar inhalaciones parece un detalle en plena urgencia. Es lo que separa tratar una crisis de intoxicar a alguien que ya respiraba mejor.',
  },
  practica: {
    titulo: 'La fórmula del panadero',
    objetivo: [3, 5],
    enunciado: 'Guarnizo hornea pan en Pitalito y tiene asma desde los quince. Anoche lo atendieron por una crisis moderada. Trae la salida: prednisona de 50 miligramos «hasta sentirse mejor», amoxicilina por siete días y salbutamol, dos inhalaciones cada seis horas. No hay más. Dice que se siente bien y que hoy trabaja. Es la tercera prednisona del año.',
    preguntas: [
      '¿Qué falta en esta fórmula?',
      '¿Qué instrucciones te preocupan y por qué?',
      '¿Qué significa que sea la tercera tanda del año?',
      '¿Qué le dices hoy, mientras se resuelve?',
    ],
    pistas: [
      'Busca el medicamento que evita la siguiente crisis.',
      'Lee la palabra «hasta» con desconfianza.',
      'Un alivio por horario esconde cuánto lo necesita de verdad.',
    ],
    solucion: [
      'Falta un tratamiento con corticoide inhalado, un plan de acción escrito y una cita en los próximos días [1].',
      'La prednisona sin número de días: puede suspenderla mañana o tomarla un mes. El salbutamol cada seis horas: debe usarse cuando haga falta. La amoxicilina, sin una razón anotada: hay que preguntarla, porque no va de rutina.',
      'Que su asma no está controlada y que se acerca a una exposición con efectos duraderos [10]. Necesita una revisión del tratamiento de base, no otra tanda.',
      'Llamas a quien formuló con esas tres preguntas. A Guarnizo le explicas cómo tomar la prednisona hoy, le revisas la técnica y le dices cuándo volver a urgencias: si habla con dificultad, si el alivio le dura menos de lo habitual o si no puede acostarse. Le preguntas también si la harina le dispara los síntomas.',
    ],
  },
  caso: {
    titulo: 'La crisis que no cedía',
    objetivo: [1, 4],
    contexto: 'Un ayudante de construcción de treinta y un años, con asma, lleva una hora en observación. Recibió tres rondas de salbutamol con ipratropio y prednisona. Sigue muy ahogado. Desde hace diez minutos le duele el lado derecho del pecho, y en ese lado casi no se oye el aire. Te piden más salbutamol para nebulizar.',
    pregunta: '¿Qué planteas al equipo?',
    opciones: [
      { texto: 'Preparar una dosis doble, porque las crisis graves necesitan más salbutamol.', correcta: false, retro: 'Sin respuesta tras tres rondas, y con dolor de un solo lado, hay que dudar del diagnóstico antes de dar más.' },
      { texto: 'Cambiar la prednisona por hidrocortisona en la vena, que actúa de inmediato.', correcta: false, retro: 'Por la vena no actúa más rápido, y ningún corticoide es broncodilatador.' },
      { texto: 'Avisar que hay dolor y menos ruido en un lado: puede ser un neumotórax.', correcta: true, retro: 'Correcto. Un pulmón colapsado no se abre con salbutamol. Hay que valorarlo ya, como le pasó a la mujer de la radiografía.' },
    ],
  },
  errores: [
    { error: 'Tranquilizarse porque ya no silba.', correccion: 'Si sigue ahogada, el silencio indica que casi no entra aire. Es un signo de gravedad [1].' },
    { error: 'Esperar a que el salbutamol falle para dar el corticoide.', correccion: 'En las crisis que no son leves se da en la primera hora, porque tarda en actuar [1,7].' },
    { error: 'Poner oxígeno a todo el que llega con asma.', correccion: 'Se da por debajo de 92 % y se ajusta. En exceso puede subir el dióxido de carbono [6].' },
    { error: 'Guardar la prednisona que sobró «para la próxima».', correccion: 'Cada tanda suma riesgo y puede tapar una crisis que necesita atención. Se toma como se formuló y no se reserva.' },
    { error: 'Salir de urgencias solo con salbutamol.', correccion: 'El alta incluye un tratamiento con corticoide inhalado. Sin él, la siguiente crisis ya empezó [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué signos vuelven grave una crisis?', respuesta: 'Hablar en palabras sueltas, no poder beber o acostarse, usar los músculos del cuello, saturar menos de 92 %, tener el tórax silencioso o un flujo pico por debajo del 50 %. Basta uno.' },
    { objetivo: 1, pregunta: '¿Por qué la saturación se interpreta con la altura?', respuesta: 'Porque baja al subir sobre el nivel del mar, también en gente sana. El número se suma a lo que ves en la persona.' },
    { objetivo: 2, pregunta: '¿Cómo se da el salbutamol en una crisis?', respuesta: 'Con cámara, una inhalación a la vez. De cuatro a seis en la moderada y de seis a diez en la grave, hasta tres rondas según la respuesta.' },
    { objetivo: 3, pregunta: '¿Por qué se da pronto el corticoide si no abre el bronquio?', respuesta: 'Porque tarda horas en desinflamar. Darlo en la primera hora evita hospitalizaciones.' },
    { objetivo: 4, pregunta: '¿Qué harías si hay ronchas y labios hinchados?', respuesta: 'Pensar en anafilaxia: adrenalina en el muslo y emergencias. El salbutamol va después.' },
    { objetivo: 5, pregunta: '¿Qué cuatro cosas revisas en la salida?', respuesta: 'Corticoide inhalado, días exactos de prednisona, plan de acción escrito y cita entre dos y siete días.' },
  ],
  resumen: [
    'Mira cómo habla y cómo se sienta. Un pecho en silencio con ahogo es una emergencia.',
    'Primera hora: salbutamol con cámara, ipratropio si no es leve, corticoide por boca y oxígeno solo si hace falta.',
    'Más salbutamol no siempre es mejor. En exceso acelera el corazón y simula más asma.',
    'Si el tratamiento correcto no funciona, vuelve a preguntar si de verdad es asma.',
    'Nadie sale sin corticoide inhalado, plan escrito y una cita en la primera semana.',
  ],
  referencias: [GINA, KOSTAKOU, OXIMETRIA, CAMARAS, IPRATROPIO, PERRIN, TEMPRANO, REGIMENES, WALJEE, PRICE, MAGNESIO, RECAIDA],
  keywords: ['crisis de asma', 'exacerbación del asma', 'salbutamol con cámara', 'prednisona en asma', 'alta de urgencias por asma', 'GINA 2026'],
};
