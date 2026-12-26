/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Liu 2025 (fases del potencial de acción y corrientes), Merino 2025
 * (mecanismos de las arritmias, estados y cinética de los canales, clasificación, ivabradina,
 * verapamilo) y Szymkiewicz 2026 (caso completo). Pawlukiewicz 2020: se cita el caso de la figura.
 *
 * NO se abrieron: los insertos aprobados por el INVIMA ni las guías europeas de taquicardias.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Introducción a la unidad: electrofisiología básica y potencial de acción cardiaco',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Hoy empieza la unidad de los antiarrítmicos, y arrancamos por la electricidad del corazón. No necesitas saber leer un electrocardiograma. Vas a seguir un solo latido, paso a paso, y a mirar qué puerta se abre en cada momento. Con eso, los nombres raros de la próxima clase van a tener sentido.' },
  objetivo: 'El objetivo de esta clase es que expliques cómo se produce un latido eléctrico, por qué a veces se desordena y en qué punto actúa cada grupo de antiarrítmicos.',
  gancho: {
    titulo: 'El corazón que arrancó solo',
    texto: 'Yadira tiene 34 años y vende jugos en Valledupar. Estaba quieta, contando monedas, cuando el corazón se le disparó. No subió poco a poco: arrancó de golpe, como si alguien hubiera prendido un motor. En urgencias le contaron casi 200 latidos por minuto. Le pusieron algo en la vena y todo paró en segundos. Hoy trae una fórmula de verapamilo. «Me dijeron que era para la presión, pero yo no sufro de eso», te dice. ¿Por qué un medicamento de la presión le sirve a un corazón que se dispara?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/bradicardia-sinusal-con-betabloqueador.webp', ancho: 1400, alto: 751,
      alt: 'Electrocardiograma con latidos regulares y separados; antes de cada pico alto hay una onda pequeña.',
      pie: 'Así se ve la electricidad ordenada. Mira la onda pequeña antes de cada pico: primero las aurículas, después los ventrículos. Todos los latidos son iguales. Es de un hombre de 53 años que toma metoprolol, por eso va despacio, a 52 por minuto. No siente nada.',
      credito: { fuente: 'Bettinotti BG, Gomez JG, Sanku K, et al. Cureus. 2026;18(8):e115159, figura 4', url: 'https://doi.org/10.7759/cureus.115159', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electrocardiograma-con-magnesio-bajo.webp', ancho: 800, alto: 410,
      alt: 'Electrocardiograma en papel cuadriculado con algunos latidos que se adelantan al ritmo normal.',
      pie: 'Busca los latidos que llegan antes de tiempo. Nacen en un sitio que no debía mandar. Es de un hombre de 77 años con el magnesio casi indetectable, que tomaba omeprazol y furosemida. En él no hubo un circuito como el de Yadira. La imagen muestra otra cosa: cuando faltan sales, las células se vuelven inquietas.',
      credito: { fuente: 'Pawlukiewicz AJ, Geringer M, Dado D, et al. Cureus. 2020;12(5):e8191, figura 1', url: 'https://doi.org/10.7759/cureus.8191', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/corazon-a-doscientos-latidos.webp', ancho: 750, alto: 452,
      alt: 'Electrocardiograma con picos delgados, muy juntos y perfectamente regulares en todas las derivaciones.',
      pie: 'El corazón de una mujer de 42 años a unos 200 latidos por minuto. Los picos son delgados y van a la misma distancia. Las flechas señalan ondas pequeñas que delatan un circuito dentro del nodo. Es un caso publicado, parecido al de Yadira.',
      credito: { fuente: 'Szymkiewicz S. Cureus. 2026;18(2):e103026, figura 1', url: 'https://doi.org/10.7759/cureus.103026', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'El potasio, el sodio y el calcio salen en un examen de sangre. ¿Qué tienen que ver con el ritmo del corazón?', respuesta: 'Son la corriente. Cada latido ocurre porque esas partículas, que tienen carga eléctrica, entran y salen de las células en un orden exacto.' },
    { pregunta: 'Un antiarrítmico cambia la electricidad del corazón. ¿Podría también causar una arritmia?', respuesta: 'Sí. Es el gran límite de este grupo. Por eso conviene entender primero la electricidad, y después los medicamentos.' },
  ],
  objetivos: [
    'Describir las cinco fases del potencial de acción y la partícula que domina en cada una.',
    'Diferenciar las células que marcan el paso de las células que se contraen.',
    'Explicar los tres mecanismos por los que aparece una arritmia.',
    'Relacionar cada grupo de antiarrítmicos con el punto del latido donde actúa.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Potencial de acción', definicion: 'Cambio eléctrico que recorre una célula del corazón en cada latido. Tiene cinco fases, de la 0 a la 4 [1].' },
    { icono: 'Filter', termino: 'Canal iónico', definicion: 'Puerta de la membrana que deja pasar una partícula, como sodio, calcio o potasio. Puede estar en reposo, abierta o inactivada [2].' },
    { icono: 'Timer', termino: 'Periodo refractario', definicion: 'Tiempo en que la célula no puede volver a dispararse, porque sus canales siguen inactivados [2].' },
    { icono: 'HeartPulse', termino: 'Nodos sinusal y auriculoventricular', definicion: 'El primero marca el paso. El segundo deja pasar la señal de las aurículas a los ventrículos.' },
    { icono: 'Repeat', termino: 'Reentrada', definicion: 'Circuito en el que la señal da vueltas y vuelve a excitar el tejido. Es el mecanismo más común de arritmia [2].' },
  ],
  mapa: {
    centro: 'La electricidad de un latido',
    ramas: [
      { titulo: 'Fases', icono: 'LineChart', nodos: ['0: entra sodio', '2: entra calcio', '3: sale potasio', '4: reposo'] },
      { titulo: 'Células', icono: 'HeartPulse', nodos: ['Músculo: arranca con sodio', 'Nodos: arrancan con calcio'] },
      { titulo: 'Por qué se desordena', icono: 'Repeat', nodos: ['Automatismo', 'Actividad desencadenada', 'Reentrada'] },
      { titulo: 'Dónde frenan los medicamentos', icono: 'Pill', nodos: ['Clase I: sodio', 'Clase II: adrenalina', 'Clase III: potasio', 'Clase IV: calcio'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un latido es una ola de puertas',
      parrafos: [
        'Piensa en la ola que hace el público en un estadio. Nadie corre de un lado a otro. Cada persona se levanta, se sienta y le pasa el turno a la vecina. Lo que viaja es la señal.',
        'En el corazón pasa algo parecido. Cada célula está cargada, como una pila pequeña. En reposo, por dentro es negativa: unos **noventa milivoltios por debajo de cero** [1]. Cuando le llega la señal de la vecina, se abren puertas en su membrana, y esa carga cambia.',
        'Las puertas se llaman **canales**. Cada una deja pasar una partícula: sodio, calcio o potasio. Y cada una tiene tres estados. Puede estar cerrada y lista, abierta, o bloqueada por un rato [2].',
        'Ese tercer estado es muy importante. Mientras el canal descansa, la célula no puede dispararse otra vez. Es su **periodo refractario** [2]. Gracias a él, un latido no se monta encima del anterior.',
      ],
    },
    {
      titulo: 'Las cinco fases, contadas despacio',
      parrafos: [
        'Vamos a seguir una sola célula del ventrículo. Los libros numeran las fases de cero a cuatro. No te aprendas los números. Quédate con quién entra y quién sale.',
        '**Fase cero: el arranque.** Se abren los canales de sodio y el sodio entra de golpe. En menos de un parpadeo la célula pasa de muy negativa a positiva [1]. Es la persona que se levanta en el estadio.',
        '**Fase uno: un pequeño ajuste.** El sodio se cierra y sale un poco de potasio. La carga baja hasta cerca de cero [1].',
        '**Fase dos: la meseta.** Aquí el corazón se toma su tiempo. Entra calcio y sale potasio, casi en equilibrio [1]. Ese calcio es la orden de contraerse [2]. Sin él habría electricidad, pero no fuerza.',
        '**Fase tres: la recarga.** El calcio deja de entrar y el potasio sigue saliendo. La célula vuelve a ser negativa por dentro [1].',
        '**Fase cuatro: el reposo.** La célula espera el siguiente turno [1]. Repasemos: sodio para arrancar, calcio para apretar, potasio para recargar.',
      ],
    },
    {
      titulo: 'El jefe y el portero no usan sodio',
      parrafos: [
        'No todas las células hacen lo mismo. Hay dos lugares especiales. El **nodo sinusal** marca el paso: es el jefe. El **nodo auriculoventricular** está entre las aurículas y los ventrículos. Es el portero, y hace esperar un momento a la señal.',
        'Esas células arrancan distinto. No usan la entrada rápida de sodio. Suben despacio, con **calcio** [2]. Por eso el portero es lento, y conviene que lo sea: le da tiempo al ventrículo para llenarse.',
        'El jefe tiene además un truco. No espera a que lo llamen. Una corriente llamada If lo va cargando solo, hasta que se dispara. La ivabradina frena justamente esa corriente [2].',
        'Aquí ya aparece la pista de Yadira. El verapamilo frena los canales de calcio. En las arterias, eso baja la presión. En el portero, hace más lento el paso de la señal [2]. **Es la misma puerta, en dos lugares distintos.**',
        'Hay un detalle que ayuda a recordar todo esto. Las células de los nodos no tienen un reposo verdadero: nunca se quedan quietas esperando. Las del músculo sí. Esa diferencia explica por qué un medicamento puede frenar el pulso sin cambiar la fuerza del latido, y por qué otro puede hacer justo lo contrario.',
        'El sistema nervioso también opina. La adrenalina acelera al jefe y apura al portero. El nervio vago los calma. Por eso el pulso sube con un susto y baja cuando duermes.',
      ],
    },
    {
      titulo: 'Tres maneras de perder el orden',
      parrafos: [
        'Una arritmia aparece, sobre todo, por tres caminos [2]. El primero es el **automatismo**. Una célula que debía obedecer empieza a mandar por su cuenta, o el jefe se acelera sin razón.',
        'El segundo se llama **actividad desencadenada**. La célula termina su latido, pero queda inestable y da un salto de más. Puede pasar durante la recarga o justo después [2]. La falta de potasio o de magnesio y ciertos medicamentos favorecen esos saltos.',
        'El tercero es el más común: la **reentrada** [2]. Imagina una glorieta. Lo normal es que la señal pase y siga derecho. Pero si una entrada está cerrada y la otra es lenta, la señal da la vuelta. Cuando regresa, el tejido ya se recuperó. Entonces pasa otra vez, y otra.',
        'Así se explica que a Yadira el corazón le arrancara de golpe. La señal encontró una glorieta en el nodo auriculoventricular y se quedó girando. Y por eso también paró de golpe. **Basta cerrar la glorieta un instante** para que el circuito se rompa.',
        'En el caso publicado que ves en la imagen ocurrió eso. A la mujer le hicieron una maniobra en el cuello y no sirvió. Luego le aplicaron adenosina en la vena. El nodo se bloqueó un momento, y el ritmo volvió a ser normal [3].',
      ],
    },
    {
      titulo: 'Dónde pone la mano cada medicamento',
      parrafos: [
        'Ahora sí, los antiarrítmicos. La clasificación más conocida los reparte en cuatro clases, según la puerta que tocan.',
        '**La clase I frena el sodio.** Actúa en el arranque. La señal viaja más despacio y las células son menos excitables [2]. En el electrocardiograma, el pico alto se puede ensanchar.',
        '**La clase II frena la adrenalina.** Son los betabloqueadores. Calman al jefe y al portero, y reducen los saltos de más [2].',
        '**La clase III frena el potasio.** Actúa en la recarga. La célula tarda más en estar lista, y la glorieta se queda sin tejido disponible [2]. En el electrocardiograma se alarga un tramo que se llama **QT**.',
        '**La clase IV frena el calcio.** Son el verapamilo y el diltiazem. Trabajan sobre todo en el portero [2].',
        'Hay una regla sencilla que ordena casi todo. Las clases II y IV mandan sobre los **nodos**. Las clases I y III, sobre el **músculo** de aurículas y ventrículos [2]. La amiodarona es la excepción famosa: toca un poco de todo.',
      ],
    },
    {
      titulo: 'El mismo freno que ayuda puede hacer daño',
      parrafos: [
        'Falta una idea, y es la que más vas a usar en el mostrador. Cambiar la electricidad nunca sale gratis.',
        'Si el sodio se frena demasiado, la señal va tan lenta que se puede armar una glorieta nueva. Si la recarga se alarga demasiado, aparecen los saltos de más. **El medicamento que quita una arritmia puede causar otra.** A eso se le llama proarritmia, y tiene su propia clase en esta unidad.',
        'La velocidad del corazón también cuenta. La flecainida, de la clase I, bloquea más cuando el corazón va rápido. El sotalol, de la clase III, hace lo contrario: su efecto crece cuando va lento [2]. Por eso con sotalol preocupa tanto un pulso bajo.',
        'Volvamos a Yadira y su pregunta. Le explicas que su problema es un circuito en el portero del corazón. Que el verapamilo no es solo para la presión, y que en ella busca que la señal no se quede dando vueltas. También le tomas la presión y el pulso, porque los puede bajar.',
        'Y le haces dos preguntas más. ¿Toma un betabloqueador? ¿Alguien le habló de una vía adicional en el corazón, o de falla cardíaca? En esos casos el verapamilo puede ser peligroso [4], y habría que llamar al médico antes de entregar. Ella dice que no a todo. Se va tranquila, y con una razón que ya puede repetir.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Un latido, fase por fase',
      alt: 'El latido empieza con entrada de sodio, sigue con un ajuste, una meseta con calcio, una recarga con salida de potasio y termina en reposo.',
      hitos: [
        { cuando: 'Fase 0', titulo: 'Arranque', texto: 'Entra sodio de golpe.', tono: 'alto' },
        { cuando: 'Fase 1', titulo: 'Ajuste', texto: 'Sale un poco de potasio.', tono: 'normal' },
        { cuando: 'Fase 2', titulo: 'Meseta', texto: 'Entra calcio y sale potasio. El músculo se contrae.', tono: 'alerta' },
        { cuando: 'Fase 3', titulo: 'Recarga', texto: 'Sigue saliendo potasio.', tono: 'normal' },
        { cuando: 'Fase 4', titulo: 'Reposo', texto: 'La célula espera el siguiente turno.', tono: 'bien' },
      ],
      fuente: 'elaborado con la revisión de Liu y colaboradores [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Dos tipos de célula en el mismo corazón',
      alt: 'El músculo arranca rápido con sodio y se contrae; los nodos arrancan lento con calcio y controlan el paso.',
      columnas: ['Qué se compara', 'Músculo de aurículas y ventrículos', 'Nodos sinusal y auriculoventricular'],
      filas: [
        ['Arranca con', 'Sodio, muy rápido', 'Calcio, despacio'],
        ['Su trabajo', 'Contraerse', 'Marcar el paso y regular la entrada'],
        ['Clases que más actúan', 'I y III', 'II y IV'],
        ['Ejemplos', 'Flecainida, sotalol', 'Metoprolol, verapamilo'],
      ],
      fuente: 'documento de consenso europeo de 2025 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'De la puerta al medicamento',
      alt: 'Clase I frena sodio, clase II la adrenalina, clase III potasio y clase IV calcio, cada una con su efecto en el electrocardiograma.',
      columnas: ['Clase', 'Qué frena', 'Ejemplos', 'Qué se vigila'],
      filas: [
        ['I', 'Sodio', 'Lidocaína, flecainida, propafenona', 'Ancho del QRS, el pico alto'],
        ['II', 'Adrenalina', 'Metoprolol, bisoprolol', 'Pulso y presión'],
        ['III', 'Potasio', 'Amiodarona, sotalol, dronedarona', '**Intervalo QT**'],
        ['IV', 'Calcio', 'Verapamilo, diltiazem', 'Pulso, presión y señales de falla cardíaca'],
      ],
      nota: 'La adenosina y la digoxina quedan por fuera de las cuatro clases originales. Las verás en la próxima clase.',
      fuente: 'documento de consenso europeo de 2025 [2].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Palpitaciones que no esperan',
      texto: 'Un corazón disparado con desmayo, dolor en el pecho, ahogo o confusión va a urgencias de inmediato. No se prueba primero con una tableta ni con maniobras en la casa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un medicamento hace que el potasio tarde más en salir de la célula. ¿Qué parte del latido se alarga?',
      opciones: [
        { texto: 'La recarga, en la fase tres.', correcta: true, retro: 'La recarga depende de la salida de potasio. Si sale despacio, la célula tarda más en estar lista.' },
        { texto: 'El arranque, en la fase cero.', correcta: false, retro: 'El arranque lo hace el sodio al entrar. Un medicamento de la clase I actuaría ahí.' },
        { texto: 'Ninguna: solo cambia la fuerza de la contracción.', correcta: false, retro: 'La fuerza depende sobre todo del calcio. El potasio decide cuánto dura la recarga.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una persona cuenta que el corazón se le dispara de golpe y, minutos después, para de golpe. ¿Qué mecanismo encaja mejor?',
      opciones: [
        { texto: 'El jefe del ritmo se aceleró por la fiebre o el susto.', correcta: false, retro: 'Esa aceleración sube y baja de forma gradual. Aquí empezó y terminó como un interruptor.' },
        { texto: 'Un circuito de reentrada.', correcta: true, retro: 'La señal entra en la glorieta y arranca. Cuando el circuito se rompe, para de inmediato.' },
        { texto: 'Un exceso de calcio en la sangre.', correcta: false, retro: 'El calcio de la sangre no explica por sí solo ese comienzo y ese final tan bruscos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Mira un betabloqueador por dentro', texto: 'Interacciones, contraindicaciones y cuidados de un medicamento que frena al jefe y al portero del corazón.', boton: 'Consultar la ficha', ruta: '/vademecum/metoprolol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas sobre los medicamentos del corazón, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'De la queja al canal',
    enunciado: 'Un médico joven te pregunta por Libardo, de 58 años, con fibrilación auricular. El pulso le va a 130 en reposo. No tiene falla cardíaca. Le van a formular metoprolol y quiere entender por qué ese medicamento, y no la flecainida, sirve para bajar el pulso.',
    pasos: [
      { titulo: 'Ubica el problema', accion: 'Las aurículas están desordenadas, pero lo que se quiere corregir hoy es la velocidad de los ventrículos.', porque: 'Son dos metas distintas: ordenar el ritmo o controlar la frecuencia.' },
      { titulo: 'Busca al portero', accion: 'Señalas el nodo auriculoventricular.', porque: 'Es el que decide cuántas señales pasan a los ventrículos.' },
      { titulo: 'Nombra la puerta', accion: 'El nodo arranca con calcio, y la adrenalina lo apura [2].', porque: 'Así sabes qué clases pueden frenarlo.' },
      { titulo: 'Une puerta y clase', accion: 'Clase II, que frena la adrenalina, o clase IV, que frena el calcio.', porque: 'Las dos hacen más lento el paso por el nodo [2].' },
      { titulo: 'Explica la que no', accion: 'La flecainida frena el sodio, que manda en el músculo y no en el nodo.', porque: 'Puede ordenar la aurícula, pero sola no controla la entrada a los ventrículos.' },
    ],
    conclusion: 'No hubo que memorizar una lista. Bastó con preguntar dónde está el problema, qué puerta manda ahí y qué clase la toca.',
  },
  practica: {
    titulo: 'Un diurético y unos saltos', objetivo: [1, 3],
    enunciado: 'Nohemí tiene 66 años. Toma hidroclorotiazida y lleva cuatro días con diarrea. Siente «brincos» sueltos en el pecho, sin desmayo ni dolor. Su potasio está en 3,0. Un familiar le ofrece las tabletas de sotalol que le sobraron.',
    preguntas: ['¿Qué fase del latido depende del potasio?', '¿Qué mecanismo de arritmia puede explicar los brincos?', '¿Qué pasaría si se toma el sotalol y qué haces tú?'],
    pistas: ['Piensa en quién sale durante la recarga.', 'Son latidos sueltos, que saltan antes de tiempo.', 'El sotalol frena el mismo proceso que ya está fallando.'],
    solucion: [
      '**La recarga.** En la fase tres sale potasio y la célula vuelve al reposo [1].',
      '**Actividad desencadenada.** Con el potasio bajo, la célula queda inestable y puede dar un salto de más. Son latidos sueltos, no un circuito que gira.',
      '**No se toma.** El sotalol alarga la recarga, justo lo que ya está alterado. Le explicas que esas tabletas pueden causarle una arritmia grave. La remites hoy para corregir el potasio, tomar un electrocardiograma y revisar el diurético. Si se desmaya, va a urgencias.',
    ],
  },
  caso: {
    titulo: 'Dos frenos para el mismo portero', objetivo: [2, 4],
    contexto: 'Eliécer tiene 63 años. Toma metoprolol hace tres años por la presión. Tuvo una taquicardia parecida a la de Yadira, y otro médico le formuló verapamilo. Ese médico no supo del metoprolol. Hoy trae las dos cajas. Su pulso es de 58.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregarlo, porque son de clases distintas y no se repiten.', correcta: false, retro: 'Son de clases distintas, pero frenan el mismo lugar. El efecto se suma en los nodos.' },
      { texto: 'Pedirle que tome uno en la mañana y el otro en la noche.', correcta: false, retro: 'Separar las horas no separa los efectos. Los dos siguen actuando durante el día.' },
      { texto: 'Llamar al médico antes de entregar y contarle que ya toma metoprolol.', correcta: true, retro: 'Juntos pueden bajar demasiado el pulso o bloquear la señal. La decisión tiene que tomarse con los dos medicamentos a la vista.' },
      { texto: 'Decirle que suspenda el metoprolol desde hoy y empiece el verapamilo.', correcta: false, retro: 'Un betabloqueador no se suspende de golpe, y ese cambio no se decide en el mostrador.' },
    ],
  },
  errores: [
    { error: 'Pensar que el calcio solo sirve para la fuerza.', correccion: 'También es el arranque de los nodos [2]. Por eso el verapamilo cambia el pulso.' },
    { error: 'Creer que todas las taquicardias son iguales.', correccion: 'El mecanismo cambia el tratamiento. Un circuito en el nodo no se maneja como una fibrilación auricular.' },
    { error: 'Mirar el pulso y olvidar el potasio y el magnesio.', correccion: 'Sin esas sales la recarga se altera, y con ella el ritmo.' },
    { error: 'Suponer que un antiarrítmico solo puede mejorar el ritmo.', correccion: 'También puede causar una arritmia nueva. Se mide antes y después.' },
    { error: 'Aprender las clases como una lista suelta.', correccion: 'Primero la puerta, luego la clase. Así también entiendes los efectos adversos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué partícula inicia el latido en el músculo del ventrículo?', respuesta: 'El sodio. Entra de golpe en la fase cero.' },
    { objetivo: 1, pregunta: '¿Qué ocurre durante la meseta?', respuesta: 'Entra calcio y sale potasio, casi en equilibrio. El músculo se contrae.' },
    { objetivo: 2, pregunta: '¿Por qué el nodo auriculoventricular conduce despacio?', respuesta: 'Porque arranca con calcio, no con la entrada rápida de sodio.' },
    { objetivo: 3, pregunta: '¿Cuáles son los tres mecanismos de una arritmia?', respuesta: 'Automatismo, actividad desencadenada y reentrada. La reentrada es la más común.' },
    { objetivo: 4, pregunta: '¿Qué clases actúan sobre todo en los nodos?', respuesta: 'La II y la IV. Son los betabloqueadores, el verapamilo y el diltiazem.' },
    { objetivo: 4, pregunta: '¿Con qué pulso crece el efecto del sotalol?', respuesta: 'Con el pulso lento. Por eso una bradicardia aumenta el peligro.' },
  ],
  resumen: [
    '**Sodio para arrancar, calcio para apretar, potasio para recargar.** Ese es el orden de un latido.',
    'Los **nodos** arrancan con calcio y son lentos. El **músculo** arranca con sodio y es rápido.',
    'Una arritmia nace de una célula que manda sola, de un salto de más o de una **reentrada**, que es lo más común.',
    'Las clases II y IV frenan los nodos. Las clases I y III actúan sobre el músculo.',
    'El freno que ordena el ritmo también puede desordenarlo. Por eso se vigilan el electrocardiograma, el pulso y las sales.',
  ],
  referencias: [
    { cita: 'Liu S, Wang W, Yang Y, Huang Z. Ventricular ion channels and arrhythmias. Med Rev. 2025;5(3):231-43.', url: 'https://doi.org/10.1515/mr-2024-0085' },
    { cita: 'Merino JL, Tamargo J, Blomström-Lundqvist C, Boriani G, Crijns HJGM, Dobrev D, et al. Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the European Heart Rhythm Association of the European Society of Cardiology. Europace. 2025;27(8):euaf076.', url: 'https://doi.org/10.1093/europace/euaf076' },
    { cita: 'Szymkiewicz S. Recurrent Adenosine-Sensitive Supraventricular Tachycardia Associated With the Menstrual Cycle in a Middle-Aged Woman: A Case Report of Typical Atrioventricular Nodal Reentrant Tachycardia (AVNRT). Cureus. 2026;18(2):e103026.', url: 'https://doi.org/10.7759/cureus.103026' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Prospecto: Manidon HTA 240 mg comprimidos de liberación prolongada [Internet]. Madrid: AEMPS; 2021 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/p/58369/P_58369.html', url: 'https://cima.aemps.es/cima/dochtml/p/58369/P_58369.html' },
  ],
  keywords: ['potencial de acción cardiaco', 'fases del potencial de acción', 'electrofisiología cardiaca', 'canales iónicos del corazón', 'reentrada', 'mecanismos de las arritmias', 'clasificación de antiarrítmicos', 'nodo auriculoventricular'],
};
