/**
 * Unidad 3, clase 2. Leído completo: las diez áreas de desescalamiento de
 * Richmond 2012. Leído en resumen y resultados: Popčević 2024, Alhomoud 2025,
 * Seiyad 2026 y Almaghaslah 2021. Richmond viene de urgencias psiquiátricas y
 * la clase adapta sus ideas al mostrador: se dice en la lectura. La línea 123
 * se menciona sin cita porque no se pudo abrir la norma que la regula. Yesenia
 * y el cliente del caso son ficticios.
 */
import { ALMAGHASLAH, RICHMOND, POPCEVIC, ALHOMOUD, SEIYAD } from './fuentes.mjs';

export default {
  titulo: 'Cómo calmar a un cliente agresivo: técnicas de desescalamiento y seguridad',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenido al Curso de Servicio al Cliente y Comunicación con el Paciente. Esta clase te cuida a ti. Vas a practicar cómo bajar la tensión con la voz, el cuerpo y las palabras, y también cuándo dejar de hablar y ponerte a salvo.' },
  objetivo: 'Reconocer las señales de una agresión que empieza, aplicar siete técnicas para bajarla y activar el plan de seguridad cuando hay riesgo.',
  gancho: {
    titulo: 'El puño sobre el vidrio',
    texto: 'Son las ocho de la noche y Yesenia está sola en el turno. Un hombre pide un medicamento de control especial sin fórmula. Ella dice que no. Él se acerca, sube la voz y golpea el vidrio: «¡A mí me lo vende porque me lo vende!». Hay una señora con un niño junto a la puerta. Yesenia tiene tres segundos para decidir qué hace con las manos, con la voz y con el cuerpo.',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-sala-llena.webp', ancho: 789, alto: 449, credito: { fuente: 'Almaghaslah D, Alsayari A, Alyahya SA, et al. Healthcare (Basel). 2021;9(7):854, figura 3', url: 'https://doi.org/10.3390/healthcare9070854', licencia: 'CC BY 4.0' }, alt: 'Recreación digital de una farmacia hospitalaria en cuatro vistas: personas de pie, amontonadas frente a una ventanilla, sin sillas ni sistema de turnos.', pie: 'Recreación de la sala de espera de una farmacia en Arabia Saudita [1]. Todos de pie, sin turno y sin saber cuánto falta. Aquí la tensión empieza antes de la primera palabra.' },
    { tipo: 'revista', despuesDe: 2, src: '/img/clases/servicio-sala-con-turnos.webp', ancho: 723, alto: 409, credito: { fuente: 'Almaghaslah D, Alsayari A, Alyahya SA, et al. Healthcare (Basel). 2021;9(7):854, figura 5', url: 'https://doi.org/10.3390/healthcare9070854', licencia: 'CC BY 4.0' }, alt: 'La misma farmacia rediseñada en cuatro vistas: sillas, pantalla de turnos, ventanillas separadas y espacio para silla de ruedas y niños.', pie: 'El rediseño que propuso el mismo equipo [1]: sillas, turnos en pantalla y ventanillas separadas. Es un prototipo, todavía no un resultado medido.' },
  ],
  activacion: [
    { pregunta: 'Cuando alguien te grita, ¿qué hace tu cuerpo primero?', respuesta: 'Se tensa, sube los hombros y quiere gritar o salir corriendo. Es una reacción normal. Hoy vas a practicar qué hacer en ese segundo, para que decida tu entrenamiento y no el susto.' },
    { pregunta: '¿Sabes a quién llamar y por dónde salir si las cosas se ponen feas?', respuesta: 'Si dudaste, esa es la primera tarea de la clase. El plan se escribe en un día tranquilo.' },
  ],
  objetivos: [
    'Reconocer las señales de que una persona está escalando.',
    'Aplicar siete técnicas con la voz, el cuerpo y las palabras.',
    'Decidir cuándo dejar de conversar y activar la seguridad.',
    'Hacer el cierre del incidente con reporte y apoyo al equipo.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Escalar', definicion: 'Subir de intensidad: de la molestia al reclamo, del reclamo al grito y del grito a la amenaza.' },
    { icono: 'Hand', termino: 'Desescalar', definicion: 'Bajar esa intensidad con la voz, el cuerpo y las palabras, sin usar la fuerza [2].' },
    { icono: 'Ruler', termino: 'Distancia segura', definicion: 'Espacio de al menos dos brazos entre las dos personas, con la salida libre para ambas [2].' },
    { icono: 'ShieldCheck', termino: 'Plan de seguridad', definicion: 'Acuerdo del equipo que dice quién llama, por dónde se sale y qué frase avisa que hay peligro.' },
  ],
  mapa: {
    centro: 'Bajar la tensión',
    ramas: [
      { titulo: 'Señales', icono: 'Eye', nodos: ['Voz más alta', 'Puños o mandíbula tensa', 'Se acerca demasiado', 'Repite y no escucha'] },
      { titulo: 'Cuerpo y voz', icono: 'Hand', nodos: ['Dos brazos de distancia', 'De lado, manos visibles', 'Voz baja y lenta'] },
      { titulo: 'Palabras', icono: 'Users', nodos: ['Una sola persona habla', 'Nombrar la emoción', 'Límite con respeto', 'Dos opciones'] },
      { titulo: 'Seguridad', icono: 'ShieldCheck', nodos: ['Amenaza o arma: salir', 'Frase clave del equipo', 'Llamar a emergencias'] },
      { titulo: 'Después', icono: 'ClipboardCheck', nodos: ['Acompañar', 'Reportar', 'Ajustar el plan'] },
    ],
  },
  secciones: [
    {
      titulo: 'No es parte del trabajo',
      parrafos: [
        'Empecemos con algo que quizá nadie te ha dicho: aguantar insultos no hace parte de tu oficio. Pasa mucho, eso sí. En una encuesta a 732 trabajadores de farmacias de cuatro países del sureste de Europa, más del 80 por ciento contó agresiones verbales en el último año. Cerca del 20 por ciento contó agresiones físicas [3].',
        'Otra revisión, con 42 estudios de médicos, farmacéuticos y enfermeras de Arabia Saudita, encontró lo mismo: la violencia más frecuente es la verbal [4]. No tenemos una cifra así para las droguerías de Colombia. Pero si trabajas en un mostrador, seguro ya tienes tu propia historia.',
        'La agresión casi nunca llega de golpe. Sube por escalones. Primero la persona se queja. Luego repite lo mismo, más alto. Después se acerca, señala, golpea algo. Al final amenaza. En los primeros escalones se puede conversar. En el último, ya no. Por eso la habilidad más valiosa es darte cuenta temprano.',
        'Mira cuatro señales. La voz que sube. La mandíbula o los puños apretados. El cuerpo que invade tu espacio. Y la frase que se repite sin oír lo que respondes. Con dos de ellas, cambia de plan: deja de explicar y empieza a bajar la tensión.',
        'Ojo con un error común: creer que solo agrede la gente mala. Detrás de muchos gritos hay miedo, dolor o cansancio. Entenderlo no justifica la agresión. Te sirve para no tomarla como algo personal y pensar con más claridad.',
      ],
    },
    {
      titulo: 'Lo que enciende sin querer',
      parrafos: [
        'A veces el fuego lo prende el lugar. Un equipo estudió la farmacia de dos hospitales y encontró una sala incómoda, sin sistema de turnos y con un recorrido confuso [1]. Nadie sabía cuánto faltaba ni quién seguía. En ese ambiente, cualquier respuesta corta suena a desprecio.',
        'Revisa tu local con esos ojos. ¿Se sabe quién llegó primero? ¿Hay dónde sentarse? ¿Alguien avisa si la espera se alarga? Dar un turno y un tiempo estimado es la técnica de desescalamiento más barata que existe, porque actúa antes del grito.',
        'También encendemos con frases. «Cálmese». «Eso no me toca a mí». «Ya le dije que no». Y con gestos: cruzar los brazos, voltear los ojos, mirar el celular o sonreír por nervios. La persona alterada lee el cuerpo antes que las palabras. Si tu boca dice «lo entiendo» y tus brazos dicen «váyase», les cree a los brazos.',
        'Hay un detonante que merece cuidado: la humillación. Nunca corrijas ni regañes a alguien frente a la fila. Una persona que se siente ridiculizada pelea por su dignidad, y esa pelea no la gana nadie.',
      ],
    },
    {
      titulo: 'Tres técnicas con el cuerpo y la voz',
      parrafos: [
        'Estas técnicas vienen de un consenso de expertos en urgencias psiquiátricas [2]. No nacieron en una droguería, pero se adaptan bien al mostrador. Las tres primeras no necesitan palabras.',
        'Uno: distancia. Deja al menos dos brazos entre los dos y nunca le tapes la salida, ni dejes que te tape la tuya [2]. El mostrador ayuda. Si estás por fuera, da un paso atrás y a un lado. Si te pide espacio, dáselo de una vez.',
        'Dos: postura. Ponte un poco de lado, no de frente como en un duelo. Las manos a la vista, abiertas, a la altura del pecho. Rodillas sueltas. Mira a la persona, pero sin clavarle los ojos [2]. Suelta lo que tengas en la mano, sobre todo si es un esfero o unas tijeras.',
        'Tres: voz. Baja el volumen y habla más despacio que ella. Cuesta, porque el cuerpo quiere igualar el grito. Prueba esto: suelta el aire antes de cada frase. Tu voz sale más grave y más lenta, y le das a la otra persona un ritmo para seguir.',
        'Practícalas juntas frente a un compañero. Parecen poca cosa. Pero cuando hay miedo, el cuerpo hace lo que ha repetido, y no lo que leyó una vez.',
      ],
    },
    {
      titulo: 'Cuatro técnicas con las palabras',
      parrafos: [
        'Cuatro: que hable una sola persona. Si tres empleados responden a la vez, confunden y suben el tono. Uno conversa y otro se encarga de apartar a los demás clientes y de pedir ayuda [2]. Acuérdenlo antes: por lo general, sigue quien empezó.',
        'Cinco: frases cortas, repetidas y con la emoción por delante. «Lo veo muy molesto. Quiero ayudarle». Una persona alterada procesa poca información. Dile una idea, espera y repítela las veces que haga falta. Encuentra algo en lo que puedas estar de acuerdo: «Tiene razón, esperar tanto cansa a cualquiera».',
        'Seis: límite con respeto. Describe la conducta, no a la persona. «Quiero ayudarle, y para eso necesito que no golpee el vidrio». Se dice como un hecho, sin amenaza y en el mismo tono bajo. El límite protege a los dos.',
        'Siete: dos opciones reales. Quien siente que no tiene salida empuja. «Puedo llamar a una clínica donde lo atienden esta noche, o le anoto qué necesita para traer la fórmula mañana». No prometas nada que no puedas cumplir. Una mentira para salir del paso se devuelve multiplicada.',
        '¿Qué tan probado está todo esto? Una revisión de 36 estudios encontró que casi todos coinciden en hablar con calma y escuchar con atención. También encontró que lo que más se ha medido es la confianza del personal que se entrena, y mucho menos si bajan las agresiones [5]. Vale la pena practicarlo. Y vale la pena no creer que siempre funciona.',
      ],
    },
    {
      titulo: 'Cuando hay riesgo, se acaba la conversación',
      parrafos: [
        'Hay cuatro señales que terminan el diálogo: una amenaza directa, un arma, un intento de pasar al otro lado del mostrador o un golpe a alguien. Ahí no convences a nadie. Ninguna caja vale tu integridad. Si es un robo, entrega lo que piden, no persigas y no grites.',
        'Activa el plan. Di la frase clave que el equipo acordó, por ejemplo «¿me traes la carpeta azul?». Quien la oye sabe que debe llamar a emergencias. En Colombia la línea es el 123 en la mayoría de las ciudades; confirma cuál opera en tu municipio y pégala junto al teléfono. Practiquen el plan una vez al mes, con la puerta cerrada, hasta que cada uno sepa qué le toca. Aleja a los clientes, toma tu salida y espera en un lugar seguro.',
        'Después viene la parte que casi todos se saltan. Cuando la persona se va, el cuerpo sigue alterado una hora. Para un momento, toma agua, llama a alguien. El consenso recomienda reunirse con el equipo a conversar qué funcionó y qué no [2]. No para buscar culpables. Para no quedarse solo con el susto.',
        'Y se reporta. En aquella encuesta europea, más del 90 por ciento de quienes vivieron un robo no recibió días libres ni otra ayuda del empleador [3]. Un reporte escrito ayuda a que eso cambie: fecha, hora, qué pasó, quién estaba, qué se hizo y qué se necesita. Si hubo amenaza o golpes, también va a las autoridades y al área de seguridad y salud en el trabajo.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: siete técnicas y un plan',
    intro: 'Practica en trío y sin contacto físico: una persona actúa la molestia, otra desescala y otra observa. Acuerden una palabra para detener el ejercicio. Tres minutos por ronda.',
    pasos: [
      { titulo: 'Suelta el aire y mira', icono: 'Eye', detalle: 'Antes de responder, exhala. Busca las cuatro señales: voz, puños, cercanía y repetición. Cuenta cuántas ves.', evidencia: 'Dices en voz baja cuántas señales hay.' },
      { titulo: 'Toma distancia', icono: 'Ruler', detalle: 'Da un paso atrás y a un lado. Dos brazos de espacio. Comprueba que ninguno de los dos quede encerrado.', evidencia: 'Las dos salidas están libres.' },
      { titulo: 'Acomoda cuerpo y voz', icono: 'Hand', detalle: 'De lado, manos abiertas y visibles, hombros abajo. Habla más bajo y más lento que la otra persona.', evidencia: 'Quien observa oye el cambio de volumen.' },
      { titulo: 'Nombra la emoción', icono: 'Users', detalle: '«Lo veo muy molesto. Quiero ayudarle». Una frase, una pausa. Repítela si no la oyó. Busca un punto de acuerdo.', evidencia: 'Frase de menos de diez palabras.' },
      { titulo: 'Pon el límite', icono: 'ShieldCheck', detalle: '«Para poder ayudarle necesito que no golpee el vidrio». Habla de la conducta y no de la persona. Sin amenazas.', evidencia: 'Límite dicho en el mismo tono bajo.' },
      { titulo: 'Ofrece dos opciones', icono: 'Route', detalle: 'Da dos salidas que puedas cumplir ya. Pregunta cuál prefiere y dale tiempo para elegir.', evidencia: 'La persona escoge una.' },
      { titulo: 'Decide si sigues', icono: 'AlertTriangle', detalle: 'Si aparece amenaza, arma, intento de pasar o golpe, deja de hablar. Di la frase clave, ponte a salvo y llama a emergencias.', evidencia: 'Frase clave dicha y salida tomada.' },
      { titulo: 'Cierra el incidente', icono: 'ClipboardCheck', detalle: 'Descansa, conversa con el equipo y llena el reporte el mismo día. Anota un ajuste para el plan.', evidencia: 'Reporte con seis datos y un ajuste.' },
    ],
  },
  figuras: [
    { tipo: 'grafico', despuesDe: 1, titulo: 'Agresiones en farmacias en los últimos doce meses', alt: 'Gráfico de barras: más del 80 por ciento del personal de farmacia sufrió agresión verbal y cerca del 20 por ciento, agresión física, en una encuesta de cuatro países de Europa.', eje: 'Porcentaje de 732 trabajadores, sureste de Europa', barras: [
      { etiqueta: 'Agresión verbal', valor: 80, rotulo: 'más de 80 %', tono: 'alto' },
      { etiqueta: 'Agresión física', valor: 20, rotulo: 'cerca de 20 %', tono: 'alerta' },
    ], fuente: 'Popčević y colaboradores, 2024 [3].', nota: 'Encuesta voluntaria en Croacia, Serbia, Bosnia y Herzegovina y Montenegro.' },
    { tipo: 'esquema', despuesDe: 1, titulo: 'La escalera de la agresión y qué hacer en cada escalón', alt: 'Escalera de cuatro niveles: queja, voz alta, invasión del espacio y amenaza; en los tres primeros se conversa y en el último se activa la seguridad.', nodos: [
      { icono: 'Users', titulo: 'Se queja', efecto: 'Usa LAST', texto: 'Escucha, discúlpate, soluciona.', tono: 'bien' },
      { icono: 'Gauge', titulo: 'Sube la voz', efecto: 'Baja la tuya', texto: 'Distancia, postura y emoción.', tono: 'alerta' },
      { icono: 'Hand', titulo: 'Se acerca o golpea', efecto: 'Límite y dos opciones', texto: 'Alguien más aparta a los clientes.', tono: 'alerta' },
      { icono: 'AlertTriangle', titulo: 'Amenaza o agrede', efecto: 'Deja de hablar', texto: 'Frase clave, salida y emergencias.', tono: 'alto' },
    ], resultado: 'Mientras más abajo actúes en la escalera, más opciones tienes.' },
    { tipo: 'tabla', despuesDe: 4, titulo: 'Cambia la frase, baja la tensión', alt: 'Tabla con cinco frases que escalan y su reemplazo, como cambiar cálmese por lo veo muy molesto y quiero ayudarle.', columnas: ['Sube la tensión', 'La baja'], filas: [
      ['«Cálmese»', '«Lo veo muy molesto. Quiero ayudarle»'],
      ['«Ya le dije que no»', '«Esto no puedo. Esto otro sí»'],
      ['«Si sigue así, llamo a la policía»', '«Necesito que no golpee el vidrio»'],
      ['«Usted es un grosero»', '«Con ese tono me cuesta ayudarle»'],
      ['«Espere y verá»', '«Me demoro dos minutos y vuelvo con usted»'],
    ], nota: 'Dilas en voz baja. La misma frase gritada no sirve.' },
    { tipo: 'flujo', despuesDe: 5, titulo: '¿Sigues conversando o te pones a salvo?', alt: 'Ruta de decisión: si hay arma, amenaza o golpe se activa la seguridad; si la persona no baja tras dos intentos, se pide apoyo; si baja, se ofrecen dos opciones.', preguntas: [
      { pregunta: '¿Hay arma, amenaza directa, golpe o intento de pasar?', respuestas: [{ cuando: 'Sí', hacer: 'Deja de hablar. Frase clave, salida y emergencias.', tono: 'alto' }, { cuando: 'No', hacer: 'Aplica las siete técnicas.', tono: 'normal', sigue: true }] },
      { pregunta: '¿Bajó la voz después de dos intentos?', respuestas: [{ cuando: 'Sí', hacer: 'Ofrece dos opciones y resuelve.', tono: 'bien' }, { cuando: 'No', hacer: 'Pide apoyo, aparta a los clientes y prepara tu salida.', tono: 'alerta' }] },
    ] },
    { tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Ninguna caja vale tu integridad', texto: 'Ante un robo o un arma, entrega lo que piden, no persigas y llama cuando estés a salvo.' },
  ],
  pausas: [
    { despuesDe: 2, objetivo: 1, pregunta: 'Un cliente repite tres veces lo mismo, cada vez más duro, y se inclina sobre el mostrador. ¿Qué te dice eso?', opciones: [
      { texto: 'Que está escalando y conviene cambiar de plan.', correcta: true, retro: 'Correcto. Hay tres señales: volumen, repetición y cercanía.' },
      { texto: 'Que no entendió y hay que explicarle mejor.', correcta: false, retro: 'Ya no está oyendo. Primero baja la tensión y luego explica.' },
      { texto: 'Que es su forma de ser y no hay que hacer nada.', correcta: false, retro: 'Quizá, pero las señales son las mismas y conviene actuar temprano.' },
    ] },
    { despuesDe: 4, objetivo: 2, pregunta: '¿Cuál es un límite bien puesto?', opciones: [
      { texto: '«Si me vuelve a gritar, lo saco de aquí».', correcta: false, retro: 'Es una amenaza y sube el tono.' },
      { texto: '«No sea grosero, que yo lo estoy tratando bien».', correcta: false, retro: 'Califica a la persona. Se va a defender.' },
      { texto: '«Quiero ayudarle. Necesito que no golpee el vidrio».', correcta: true, retro: 'Correcto. Habla de la conducta y deja la puerta abierta [2].' },
    ] },
    { despuesDe: 5, objetivo: 3, pregunta: 'El hombre dice: «Te espero afuera cuando salgas». ¿Qué haces?', opciones: [
      { texto: 'Le ofreces dos opciones para que se tranquilice.', correcta: false, retro: 'Ya es una amenaza directa. Las opciones eran para el escalón anterior.' },
      { texto: 'Dejas de conversar y activas el plan de seguridad.', correcta: true, retro: 'Correcto. Frase clave, lugar seguro y llamada a emergencias.' },
      { texto: 'Le respondes con firmeza para que no te vea débil.', correcta: false, retro: 'Un duelo de fuerza es justo lo que hay que evitar.' },
    ] },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Mira el riesgo antes de que pase', texto: 'Lee cómo se identifica y se controla un riesgo. Luego escribe dos cambios que harías en tu local para que nadie quede encerrado.', boton: 'Leer sobre riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Manos a la obra: plan y simulación', texto: 'Escribe tu plan de seguridad en una página y guárdalo en PDF. Graba tres minutos de simulación con las siete técnicas, sin contacto físico. Son la segunda parte de la actividad de la unidad.', boton: 'Repasar la atención', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Los tres segundos de Yesenia',
    enunciado: 'El puño acaba de caer sobre el vidrio. Yesenia suelta el aire.',
    pasos: [
      { titulo: 'Cuerpo primero', accion: 'Da un paso atrás y a un lado. Manos abiertas sobre el mostrador. Quedan más de dos brazos entre los dos.', porque: 'La distancia le da tiempo a ella y espacio a él [2].' },
      { titulo: 'Voz y emoción', accion: 'Dice bajito: «Lo veo muy angustiado. Quiero ayudarle». Espera. Lo repite.', porque: 'Una persona alterada necesita pocas palabras, repetidas [2].' },
      { titulo: 'Límite', accion: '«Este no se lo puedo entregar sin fórmula. Y necesito que no golpee el vidrio».', porque: 'Un no claro y una conducta concreta, sin insultos.' },
      { titulo: 'Dos opciones', accion: '«Puedo llamar ya a la clínica que atiende de noche, o le anoto qué traer mañana». Él se pasa la mano por la cara: es para su hermano y no sabe qué hacer.', porque: 'Al tener una salida, deja de empujar.' },
      { titulo: 'Cierre', accion: 'Llama a la clínica con él al lado. Después acompaña a la señora del niño, le escribe a la administradora y llena el reporte.', porque: 'El incidente termina cuando el equipo lo sabe y ajusta el plan.' },
    ],
    conclusion: 'Las manos abiertas, la voz abajo y el cuerpo a un lado. Si él hubiera intentado pasar, la conversación terminaba ahí. Desde esa semana, nadie cierra el turno solo.',
  },
  practica: {
    titulo: 'La fila que se colaron',
    objetivo: [1, 2, 3],
    enunciado: 'Dos clientes discuten porque uno se coló. Se gritan, están a medio metro uno del otro y la fila mira. Tú estás en caja y tu compañera, en la bodega.',
    preguntas: ['¿Qué señales ves?', '¿Quién habla y quién hace qué?', 'Escribe tu primera frase, tu límite y tus dos opciones.'],
    pistas: ['Busca volumen y distancia.', 'Una sola persona conversa.', 'No decidas quién tiene razón.'],
    solucion: ['Voz alta e invasión del espacio entre ellos. Son dos señales: hay que actuar ya.', 'Tú hablas. Tu compañera sale, aparta la fila y queda lista para llamar.', '«Los veo molestos a los dos. Quiero atenderlos rápido. Necesito que cada uno se ponga a un lado. Señor, a usted lo atiendo en esta caja, y a usted, mi compañera en la otra». Si alguno empuja, dejas de hablar y activas el plan.'],
  },
  caso: {
    titulo: 'Después del susto',
    objetivo: [4],
    contexto: 'Un cliente insultó a la auxiliar y se fue. Ella tiembla, pero dice que está bien y que hay mucha gente por atender. Nadie más vio lo que pasó.',
    pregunta: '¿Qué haces como compañero o compañera?',
    opciones: [
      { texto: 'La dejas seguir, porque trabajar la va a distraer.', correcta: false, retro: 'Queda sola con el susto y el hecho no se registra.' },
      { texto: 'La reemplazas un rato y la ayudas a llenar el reporte.', correcta: true, retro: 'Correcto. Descansa, no está sola y el equipo puede ajustar el plan.' },
      { texto: 'Le aconsejas que no le ponga tanta atención a esa gente.', correcta: false, retro: 'Quita importancia al hecho y desanima el reporte.' },
    ],
  },
  errores: [
    { error: 'Subir la voz para hacerse respetar.', correccion: 'Baja el volumen y habla más lento. El tono se contagia hacia abajo también.' },
    { error: 'Responder varios al mismo tiempo.', correccion: 'Una sola persona conversa. Las demás apartan clientes y piden ayuda [2].' },
    { error: 'Bloquear la salida para que no se vaya.', correccion: 'Nadie debe sentirse encerrado: la salida libre protege a los dos [2].' },
    { error: 'Tratar de convencer a quien ya amenaza.', correccion: 'Deja de hablar, ponte a salvo y llama a emergencias.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las cuatro señales de escalada?', respuesta: 'Voz que sube, puños o mandíbula tensos, invasión del espacio y repetición sin escuchar.' },
    { objetivo: 2, pregunta: '¿Qué distancia mínima se recomienda?', respuesta: 'Dos brazos, con la salida libre para las dos personas.' },
    { objetivo: 2, pregunta: '¿Cómo se pone un límite con respeto?', respuesta: 'Nombro la conducta, no a la persona, en tono bajo y con intención de ayudar.' },
    { objetivo: 3, pregunta: '¿Qué cuatro hechos terminan la conversación?', respuesta: 'Una amenaza directa, un arma, el intento de pasar o un golpe.' },
    { objetivo: 4, pregunta: '¿Qué seis datos lleva el reporte?', respuesta: 'Fecha, hora, qué pasó, quién estaba, qué se hizo y qué se necesita.' },
  ],
  resumen: [
    'La agresión sube por escalones: mientras antes actúes, más opciones tienes.',
    'Primero el cuerpo: dos brazos de distancia, de lado y con las manos a la vista [2].',
    'Después la voz baja, la emoción, el límite y dos opciones.',
    'Con amenaza, arma o golpe se acaba la conversación y empieza el plan.',
    'Todo incidente se conversa y se reporta el mismo día.',
  ],
  referencias: [ALMAGHASLAH, RICHMOND, POPCEVIC, ALHOMOUD, SEIYAD],
  keywords: ['cliente agresivo', 'desescalamiento verbal', 'violencia en farmacias', 'seguridad en droguería', 'plan de seguridad', 'control de la voz'],
};
