/**
 * Unidad 4, clase 20. Objetivos del manejo de la EPOC y cambios de GOLD 2026.
 *
 * Fuentes: el informe GOLD 2026 completo no se pudo abrir desde aquí. Lo que se
 * atribuye a GOLD sale de dos artículos abiertos leídos completos: el de Agustí
 * y otros, escrito por autores del propio informe, y el de Cazzola y otros, que
 * lo compara con la versión de 2025. Los demás se leyeron en el resumen de
 * PubMed: PREPOCOL, la cohorte colombiana, Lin, Choi, Miravitlles, el estudio de cesación de tabaco,
 * la revisión de vacunas y la de rehabilitación. De la nota sobre GOLD 2027
 * solo se vio la ficha: no tiene resumen y no se cita su contenido.
 *
 * Cálculo propio: 76,5 menos 39,1 mililitros por año, y la resta multiplicada
 * por diez años en el ejemplo resuelto. Es aritmética, no pronóstico.
 *
 * El caso de Buitrago y los demás son ficticios.
 */
import { AGUSTI, PREPOCOL, LIN, CAZZOLA, CHOI, MIRAVITLLES, COHORTECO, GOLD27, LHS, NEUMOVAC, REHAB } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: objetivos del manejo de la EPOC y cambios de GOLD 2026',
  estiloCitas: 'vancouver',
  duracion: '20 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Hoy empieza la unidad de la EPOC, y empieza por la pregunta que casi nadie hace en voz alta: si el pulmón dañado no se repara, ¿para qué se trata? Hoy vas a responderla con dos objetivos claros. También vas a ver qué movió el informe GOLD de 2026 y por qué un solo episodio pesa más que antes.',
  },
  objetivo: 'Al terminar vas a poder explicar qué busca el tratamiento de la EPOC, qué cambió en 2026 y qué le toca hacer al químico farmacéutico desde la primera entrega.',
  gancho: {
    titulo: 'Una viga que crujió una vez',
    texto: 'En Samacá, a Buitrago le dicen el Topo. Pasó veintiocho años sacando carbón y otros tantos fumando. Tiene sesenta y seis y EPOC. En mayo se ahogó cuatro días. El médico le dio prednisolona y un antibiótico, y salió sin hospitalizarse. Hoy te pregunta si debe preocuparse. «Fue una sola vez», dice. Y luego cuenta algo que parece de otro tema: «En la mina, cuando una viga crujía, no esperábamos a que crujiera la segunda». Guarda esa frase.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Una mujer presenta unas gráficas a varias personas del equipo de salud sentadas alrededor de una mesa de reuniones.',
      pie: 'Un informe nuevo no cambia nada por sí solo. Cambia cuando el equipo se sienta a decidir qué hará distinto con sus pacientes.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/enfisema-en-cuatro-cortes-de-tomografia.webp', ancho: 1400, alto: 1282,
      credito: { fuente: 'Marchese R, Lo Nigro C, Scaduto F. J Cardiothorac Surg. 2022;17:16, figura 1', url: 'https://doi.org/10.1186/s13019-022-01756-3', licencia: 'CC BY 4.0' },
      alt: 'Cuatro cortes de tomografía de los dos pulmones con zonas negras extensas y sin trama, más amplias en la parte alta.',
      pie: 'Cuatro cortes de los pulmones de una persona con enfisema grave. Las zonas más negras son aire donde antes había tejido, y abundan en los lóbulos superiores. Ese tejido no vuelve a crecer con ningún inhalador. Es un caso extremo: no describe a toda persona con EPOC.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/torax-inflado-y-diafragma-plano-en-epoc.webp', ancho: 750, alto: 1001,
      credito: { fuente: 'Suyama K, Toyama S, Nawata Y, et al. Cureus. 2025;17(8):e91178, figura 1', url: 'https://doi.org/10.7759/cureus.91178', licencia: 'CC BY 4.0' },
      alt: 'Radiografía de tórax de frente con pulmones grandes y oscuros, diafragma aplanado señalado con flechas amarillas y un corazón estrecho.',
      pie: 'Un hombre de setenta y dos años, en Japón, con EPOC grave y oxígeno en casa. Lo hospitalizaban por su segunda exacerbación. Las flechas muestran el diafragma aplastado por tanto aire retenido. La radiografía apoya la sospecha, pero no confirma la EPOC: eso lo hace la espirometría.',
    },
  ],
  activacion: [
    { pregunta: 'Buitrago tuvo un solo episodio en el año. ¿Crees que su riesgo es bajo, intermedio o alto?', respuesta: 'Desde GOLD 2026, alto. Un episodio moderado en doce meses ya basta. Hasta 2025 se pedían dos. En la tercera sección verás en qué se apoya el cambio y quién lo discute.' },
    { pregunta: 'Si un inhalador no recupera el pulmón perdido, ¿qué puede cambiar entonces?', respuesta: 'Dos cosas que importan mucho: cuánto se ahoga hoy la persona y cuántas veces se descompensa mañana.' },
  ],
  objetivos: [
    'Explicar los dos objetivos del manejo de la EPOC: aliviar los síntomas de hoy y bajar el riesgo de mañana.',
    'Distinguir actividad de la enfermedad, estabilidad y control clínico, los conceptos que trae GOLD 2026.',
    'Justificar por qué un solo episodio moderado ya indica riesgo alto, y decir qué duda queda abierta.',
    'Reconocer qué cambió en GOLD 2026 y qué quedó igual.',
    'Ordenar las acciones que no dependen de agregar otro inhalador y que el químico farmacéutico puede empezar.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Objetivos del manejo', definicion: 'Menos síntomas y mejor vida diaria hoy. Menos exacerbaciones, menos pérdida de función y menos muertes mañana.' },
    { icono: 'Flame', termino: 'Exacerbación', definicion: 'Empeoramiento del ahogo, la tos o la flema en un plazo de hasta catorce días. Puede venir con respiración o pulso acelerados [1].' },
    { icono: 'ClipboardList', termino: 'Episodio moderado', definicion: 'El que se trató fuera del hospital con corticoide sistémico, con antibiótico o con ambos [1].' },
    { icono: 'Gauge', termino: 'Estabilidad de la enfermedad', definicion: 'Un año sin exacerbaciones, sin que empeoren los síntomas y sin una caída acelerada de la función pulmonar.' },
    { icono: 'BookOpen', termino: 'GOLD', definicion: 'La Iniciativa Global para la Enfermedad Pulmonar Obstructiva Crónica. Publica cada año un informe que orienta el diagnóstico y el tratamiento.' },
  ],
  mapa: {
    centro: 'Para qué se trata la EPOC',
    ramas: [
      { titulo: 'Hoy', icono: 'Wind', nodos: ['Menos ahogo', 'Más actividad', 'Mejor sueño y ánimo'] },
      { titulo: 'Mañana', icono: 'ShieldCheck', nodos: ['Menos exacerbaciones', 'Menos pérdida de función', 'Menos muertes'] },
      { titulo: 'Cómo se mide', icono: 'Gauge', nodos: ['Puntaje de síntomas', 'Episodios del último año', 'Espirometría'] },
      { titulo: 'Qué cambió en 2026', icono: 'RefreshCw', nodos: ['Un episodio basta', 'Estabilidad como meta', 'El cuestionario CAT ahora es CAAT', 'Dos biológicos'] },
      { titulo: 'Sin otro inhalador', icono: 'Hand', nodos: ['Dejar de fumar', 'Vacunas', 'Rehabilitación', 'Técnica'] },
    ],
  },
  secciones: [
    {
      titulo: 'Si no se cura, ¿qué se gana?',
      parrafos: [
        'La EPOC estrecha las vías de salida del aire y rompe parte de los alvéolos. Ese daño no se devuelve. Por eso mucha gente concluye que el tratamiento «no hace nada», y lo abandona. La conclusión falla porque compara con una curación que nadie prometió.',
        'El manejo busca dos cosas. La primera se nota esta semana: respirar mejor, caminar más, dormir de corrido. La segunda no se nota nunca, y por eso hay que explicarla: que no lleguen los episodios que se podían evitar. A Buitrago el inhalador le puede servir en las dos, pero él solo va a sentir una.',
        'Primero hay que saber quién la tiene. En cinco ciudades de Colombia le hicieron espirometría a gente de cuarenta años o más. La encontraron en 8,9 de cada cien personas. Solo a 2,8 de cada cien se lo había dicho un médico [2]. Es un estudio de 2008, pero la brecha se repite en el mundo: quien no tiene diagnóstico tampoco tiene tratamiento.',
        'El diagnóstico no cambió en 2026. Se confirma con espirometría después de un broncodilatador, cuando el aire que sale en el primer segundo es menos del 70 % del total. GOLD tampoco propone hacerle espirometría a todo el mundo. Propone buscar a quien ya tiene síntomas o motivos para enfermarse [1].',
        'Y los motivos no son solo el cigarrillo. Cerca de tres de cada diez personas con EPOC nunca fumaron [1]. El humo de leña, el polvo del trabajo y los problemas del nacimiento también cuentan. Pregunta por el oficio antes de preguntar por la cajetilla.',
      ],
    },
    {
      titulo: 'Tres palabras nuevas para el tablero',
      parrafos: [
        'Durante años se habló de una enfermedad «quieta» entre un episodio y otro. GOLD 2026 prefiere otra idea: actividad. Es una palabra prestada de la artritis: nombra lo que la enfermedad hace por dentro, aunque la persona se vea bien, y que el tratamiento podría frenar [1].',
        'De ahí sale la meta: estabilidad. Son tres condiciones a la vez, sostenidas en el tiempo. Ninguna exacerbación, ningún aumento de los síntomas y ninguna caída acelerada de la función [1]. Si falla una, el tratamiento se revisa.',
        'La tercera palabra es control clínico: que la enfermedad pese poco en la vida diaria, y que siga pesando poco con el paso de los meses [1]. Esa la puedes explorar en el mostrador, donde no hay espirómetro. La estabilidad completa la juzga el médico, con la espirometría en la mano.',
        '¿Es una meta alcanzable? Un estudio chino siguió a 1277 personas durante un año. Llegó a la estabilidad el 37,2 % [3]. A quienes recibían lo que GOLD propone les fue mejor que a los demás. Fue un estudio retrospectivo, así que no prueba que la guía haya sido la causa. Sí deja una idea útil: estar estable no es lo habitual, y tampoco es imposible.',
        'Conviene decirlo con franqueza. Los propios autores escriben que las dos propuestas necesitan más investigación [1]. Falta comprobar que perseguirlas cambie la vida de la gente.',
      ],
    },
    {
      titulo: 'Por qué una sola vez ya cuenta',
      parrafos: [
        'Este es el cambio que más va a moverte la práctica. Hasta 2025, un paciente era de alto riesgo si tenía dos episodios moderados en el año, o uno que lo llevara al hospital. Desde 2026 basta uno moderado [4].',
        '¿Qué convenció a los autores? Un episodio deja huella. En un ensayo de cuatro años midieron cuánto aire se perdía por año. Antes del primer episodio se perdían 39 mililitros. Después, 76 [4]. Casi el doble, y nadie lo siente ese día.',
        'Un trabajo coreano miró lejos: doce años y 1551 personas. Quienes empezaron con un solo episodio moderado tuvieron después más del doble de episodios moderados o graves. También murieron más, con un riesgo 49 % mayor que el de quienes no habían tenido ninguno [5].',
        'No todos están convencidos. Un neumólogo español, Marc Miravitlles, recuerda que esas personas son muchísimas y que la mayoría pasa el año siguiente sin otra crisis. Teme que se termine tratando de más [6]. Su propuesta es mirar a cada paciente. Las dos lecturas caben juntas: un episodio obliga a revisar, y no obliga a formular todo lo que existe.',
        'Buitrago lo entendió antes que nosotros. En el socavón, una viga que cruje una vez se apuntala. Nadie derriba la galería entera, pero tampoco se espera el segundo crujido.',
      ],
    },
    {
      titulo: 'Lo que se movió y lo que sigue en su sitio',
      parrafos: [
        'Cuando sale un informe nuevo aparecen dos reacciones: cambiarlo todo o ignorarlo. Ninguna sirve. Mira la tabla y separa lo que toca tu mostrador de lo que toca a los especialistas.',
        'Un cambio de nombre te va a confundir al principio. El cuestionario de síntomas que conocías como CAT ahora se llama CAAT: el nombre nuevo ya no habla solo de EPOC. El punto de corte, diez, es el mismo [4].',
        '¿Y en Colombia? Un grupo siguió a 9476 personas con EPOC atendidas entre 2017 y 2019. Casi nueve de cada diez recibían la fórmula de un médico general. Al comenzar, los de acción corta se formulaban mucho, y poco más de la mitad recibía uno de acción larga [7]. Es decir, a casi la otra mitad le faltaba la base. Discutir los biológicos tiene sentido después de resolver eso.',
        'Un aviso sobre las fechas. El informe de 2027 ya fue presentado en noviembre de 2026 [8]. No pudimos abrir su texto. Por eso toda esta unidad enseña la versión de 2026, y lo dice. Antes de aplicar un corte exacto, revisa si el informe vigente lo conserva.',
      ],
    },
    {
      titulo: 'Lo que más protege no siempre viene en la caja',
      parrafos: [
        'Si el paciente fuma, dejar de fumar va primero. En un ensayo con fumadores que ya tenían obstrucción, a un grupo le ofrecieron diez semanas de ayuda intensa. Catorce años y medio después habían muerto menos: 8,8 por cada mil personas al año, contra 10,4 [9]. Y eso contando a todos los invitados, no solo a los que lo lograron.',
        'Siguen las vacunas. GOLD nombra influenza, neumococo, covid, herpes zóster, tosferina para quien no la recibió en la adolescencia, y virus sincitial respiratorio [1]. Con la del neumococo hay ensayos: por cada ocho personas con EPOC vacunadas, una se libró de una exacerbación [10]. Cuáles están disponibles y cubiertas para tu paciente, consúltalo en el esquema vigente del país.',
        'Después viene la rehabilitación pulmonar: ejercicio guiado y educación durante varias semanas. Una revisión de sesenta y cinco ensayos encontró menos ahogo, menos cansancio y más capacidad para caminar [11]. Pocos medicamentos de esta unidad pueden mostrar algo parecido.',
        'Y falta lo tuyo. Los autores de GOLD escriben que revisar la técnica y la adherencia en cada contacto quizá sea la medida de mayor impacto [1]. Ninguna otra persona del equipo ve al paciente tantas veces como quien le entrega el inhalador.',
        'Nada de esto compite con los medicamentos. Los prepara. Si una persona fuma, no sabe aspirar y lleva tres meses sin salir de la casa, la mejor fórmula del mundo va a parecer un fracaso.',
        'Vuelve Buitrago. Le explicas que su episodio de mayo sí cuenta. Le pides que te muestre cómo usa el inhalador, y descubres que sopla dentro de él. Le preguntas si fuma: tres al día. Escribes una nota para su médico con esos datos y la fecha del episodio. No cambiaste ninguna fórmula. Apuntalaste la viga.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Las tres condiciones de la estabilidad',
      alt: 'Tres recuadros: ninguna exacerbación en el año, síntomas sin empeorar y función pulmonar sin caída acelerada. Las tres juntas definen la enfermedad estable.',
      nodos: [
        { icono: 'Flame', titulo: 'Exacerbaciones', efecto: 'Ninguna en el año', texto: 'Se pregunta por cada tanda de corticoide o antibiótico, no solo por hospitalizaciones.', tono: 'alerta' },
        { icono: 'Wind', titulo: 'Síntomas', efecto: 'Sin empeorar', texto: 'Se compara el puntaje de hoy con el de la visita anterior.', tono: 'normal' },
        { dibujo: 'pulmon', titulo: 'Función pulmonar', efecto: 'Sin caída acelerada', texto: 'Se necesita espirometría. No se adivina por cómo se ve la persona.', tono: 'normal' },
      ],
      resultado: 'Las tres a la vez: enfermedad estable. Si falta una, se busca la causa antes de cambiar el tratamiento.',
      nota: 'Elaboración propia con la definición de GOLD 2026 que publican sus autores [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Aire que se pierde cada año, antes y después del primer episodio',
      alt: 'Dos barras. Antes del primer episodio se pierden 39,1 mililitros por año. Después, 76,5 mililitros por año.',
      eje: 'Caída del volumen que sale en el primer segundo, en mililitros por año',
      barras: [
        { etiqueta: 'Antes del primer episodio', valor: 39.1, rotulo: '39,1 mL', tono: 'normal' },
        { etiqueta: 'Después del primer episodio', valor: 76.5, rotulo: '76,5 mL', tono: 'alto' },
      ],
      nota: 'Quien se exacerba puede ser distinto desde antes. La diferencia muestra una asociación fuerte, no toda la culpa del episodio.',
      fuente: 'Datos del ensayo UPLIFT, citados por Cazzola y otros, 2026 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'GOLD 2026 frente a lo que venía',
      alt: 'Tabla de seis asuntos con lo que se hacía antes, lo que propone GOLD 2026 y la tarea del químico farmacéutico.',
      columnas: ['Asunto', 'Antes', 'GOLD 2026', 'Qué haces tú'],
      filas: [
        ['Riesgo alto', 'Dos episodios moderados o uno grave', 'Un episodio moderado o grave en doce meses', 'Preguntar por cada tanda de corticoide o antibiótico y anotar la fecha'],
        ['Meta', 'Menos síntomas y menos riesgo', 'Además, estabilidad de la enfermedad', 'Comparar con la visita anterior'],
        ['Cuestionario', 'CAT', 'CAAT, con el mismo corte de diez', 'Reconocer los dos nombres'],
        ['Biológicos', 'Dupilumab', 'Dupilumab y mepolizumab, para pocas personas', 'Saber quién los formula y con qué requisitos'],
        ['Diagnóstico', 'Espirometría con broncodilatador', 'Igual', 'No entregar tratamiento crónico sin preguntar por la espirometría'],
        ['Inicio con corticoide y un solo broncodilatador', 'No recomendado sin asma', 'Igual', 'Avisar si lo ves en una fórmula nueva'],
      ],
      fuente: 'Agustí y otros, 2026; Cazzola y otros, 2026 [1,4].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Un episodio obliga a revisar',
      texto: 'No obliga a agregar. Antes de sumar un medicamento se comprueba lo que ya hay: diagnóstico, técnica, adherencia, tabaco y otras enfermedades.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con EPOC lleva un año sin crisis y con los mismos síntomas de siempre. Su espirometría bajó mucho más de lo esperado. ¿Cómo la describes?',
      opciones: [
        { texto: 'Está estable, porque lo que importa es que no haya tenido crisis.', correcta: false, retro: 'Las crisis son una de las tres condiciones. La función pulmonar también cuenta, y la suya cayó de más.' },
        { texto: 'Tiene control clínico, pero su enfermedad sigue activa.', correcta: true, retro: 'Eso es. Por fuera hay calma; por dentro se pierde función. Le corresponde una revisión médica.' },
        { texto: 'Está mal controlada y necesita una dosis más alta hoy mismo.', correcta: false, retro: 'Falta averiguar por qué cayó: tabaco, técnica, otra enfermedad o una espirometría mal hecha.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un señor se trató en casa con prednisona y antibiótico en marzo. No fue al hospital. ¿Cómo cuenta ese episodio en GOLD 2026?',
      opciones: [
        { texto: 'No cuenta, porque se necesitan dos episodios en el mismo año.', correcta: false, retro: 'Esa era la regla anterior. Desde 2026 basta un episodio moderado.' },
        { texto: 'Cuenta como leve, porque nunca salió de su casa.', correcta: false, retro: 'Leve sería manejarlo solo con más broncodilatador. Recibió corticoide y antibiótico: es moderado.' },
        { texto: 'Cuenta como moderado y lo ubica en riesgo alto.', correcta: true, retro: 'Correcto. Lo define el tratamiento que recibió, no el sitio donde lo pasó.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Tienes cinco minutos con un paciente que tuvo un episodio hace un mes. ¿Qué rinde más?',
      opciones: [
        { texto: 'Pedirle que use el inhalador delante de ti y preguntarle si fuma.', correcta: true, retro: 'Son dos causas frecuentes, corregibles y baratas. Además, son datos que el médico necesita.' },
        { texto: 'Explicarle los tres biológicos que se estudian para la EPOC.', correcta: false, retro: 'Interesante, pero le sirve a muy pocas personas y no es lo primero.' },
        { texto: 'Recomendarle que pida un inhalador más fuerte en la próxima cita.', correcta: false, retro: 'Nadie sabe todavía si el que tiene le está llegando al pulmón.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa qué se le entrega en un episodio', texto: 'Abre la ficha de la prednisolona y busca para qué se usa, en qué dosis viene y qué vigilar en tandas cortas.', boton: 'Ver prednisolona', ruta: '/vademecum/prednisolona' },
    { titulo: 'Entra al caso clínico de EPOC', texto: 'Antes de responder, escribe cuál es el objetivo de hoy y cuál es el de mañana para ese paciente.', boton: 'Ir al caso de EPOC', ruta: '/casos-clinicos/epoc' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuánto aire hay en juego?',
    enunciado: 'Quieres explicarle a un compañero por qué se persigue tanto la primera exacerbación. Vas a usar las cifras del ensayo UPLIFT: 39,1 mililitros perdidos por año antes del primer episodio y 76,5 después [4].',
    pasos: [
      { titulo: 'Resta', accion: '76,5 menos 39,1 da 37,4 mililitros más por año.', porque: 'La diferencia es lo que acompaña al episodio, aparte de lo que se pierde de todos modos.' },
      { titulo: 'Llévalo a diez años', accion: '37,4 por 10 son 374 mililitros.', porque: 'Es cerca de tres cuartas partes de una respiración tranquila, que mueve alrededor de medio litro.' },
      { titulo: 'Pon los límites', accion: 'Aclara que es un ejercicio: supone que el ritmo no cambia y que toda la diferencia se debe al episodio.', porque: 'Ninguna de las dos cosas está probada. Quien se exacerba pudo ser distinto desde el comienzo.' },
      { titulo: 'Tradúcelo', accion: 'Dile al paciente: «Cada crisis que evitamos es aire que usted conserva».', porque: 'Nadie decide por mililitros. La gente decide por lo que puede seguir haciendo.' },
    ],
    conclusion: 'El número sirve para dar prioridad, no para asustar. A nadie se le anuncia cuánto pulmón va a perder.',
  },
  practica: {
    titulo: 'La tejedora que «está igual»',
    objetivo: [1, 5],
    enunciado: 'Ñáñez tiene setenta y un años, teje cestos en Sandoná y cocinó con leña hasta hace poco. Recoge su broncodilatador una vez cada dos meses, aunque el frasco trae dosis para un mes. Dice que está igual. Luego cuenta que ya no va al mercado porque la subida la deja sin aire. Este año no ha tomado antibióticos ni corticoides.',
    preguntas: [
      '¿Qué objetivo del tratamiento no se está cumpliendo?',
      '¿Qué dato del retiro te preocupa y qué puede significar?',
      '¿Qué tres cosas haces hoy, sin cambiar la fórmula?',
    ],
    pistas: [
      '«Estoy igual» y «ya no voy al mercado» no caben en la misma frase.',
      'Divide las dosis entregadas entre los días que pasaron.',
      'Piensa en lo que puedes observar y en lo que debes comunicar.',
    ],
    solucion: [
      'El objetivo de hoy. Se siente igual porque dejó de hacer lo que la ahogaba. No tiene crisis registradas, así que el de mañana va mejor, por ahora.',
      'Recoge la mitad de las dosis que necesitaría. Quizá se la salta, quizá la estira por costo o quizá no la entiende. Se pregunta sin regañar.',
      'Le pides que te muestre la técnica, acuerdas una hora fija para la dosis y le mandas una nota al médico: actividad perdida, retiros incompletos y exposición al humo. De paso, propones rehabilitación y vacunas.',
      'No le subes la dosis ni le sugieres otro inhalador. Primero hay que saber qué pasa cuando usa bien el que tiene.',
    ],
  },
  caso: {
    titulo: 'El vigilante que leyó la guía anterior',
    objetivo: [3, 4],
    contexto: 'Un vigilante nocturno de cincuenta y nueve años tiene EPOC desde hace dos meses y todavía no usa inhalador de base. En agosto recibió amoxicilina y prednisona por una crisis, en consulta externa. Un amigo le mostró un resumen de 2024: «Con una crisis usted es de riesgo bajo». Te pregunta si puede dejar la cita para el otro año.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que sí, porque una sola crisis sin hospitalización se considera de riesgo bajo.', correcta: false, retro: 'Eso decía la regla anterior. Desde GOLD 2026, un episodio moderado en doce meses lo ubica en riesgo alto.' },
      { texto: 'Que se tome los dos medicamentos de agosto cada vez que se sienta mal.', correcta: false, retro: 'Repetir corticoide y antibiótico por cuenta propia suma daños y puede ocultar otra enfermedad.' },
      { texto: 'Que no la aplace: la regla cambió, y su crisis de agosto lo pone en riesgo alto.', correcta: true, retro: 'Correcto. Además le escribes la fecha, los medicamentos que recibió y que aún no tiene tratamiento de base. Ese papel vale más que el resumen.' },
    ],
  },
  errores: [
    { error: 'Decir que el tratamiento no sirve porque no cura.', correccion: 'Alivia los síntomas y evita episodios. Hay que nombrar los dos objetivos, porque el segundo no se siente.' },
    { error: 'Preguntar solo por hospitalizaciones.', correccion: 'Un episodio moderado se trata en casa, con corticoide o antibiótico. Si no preguntas por esas tandas, el riesgo queda oculto [1].' },
    { error: 'Creer que riesgo alto significa formular todo.', correccion: 'Hay expertos que advierten del exceso de tratamiento [6]. Primero se corrige lo corregible.' },
    { error: 'Descartar la EPOC porque la persona nunca fumó.', correccion: 'Cerca de tres de cada diez no fumaron. Pregunta por leña, polvo, gases y enfermedades de la infancia [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los dos objetivos del manejo de la EPOC?', respuesta: 'Aliviar los síntomas de hoy y bajar el riesgo de mañana: exacerbaciones, pérdida de función y muerte.' },
    { objetivo: 2, pregunta: '¿Qué tres condiciones definen la estabilidad de la enfermedad?', respuesta: 'Ninguna exacerbación, ningún empeoramiento de los síntomas y ninguna caída acelerada de la función pulmonar.' },
    { objetivo: 2, pregunta: '¿En qué se diferencia el control clínico de la estabilidad?', respuesta: 'El control clínico mira cuánto pesa la enfermedad en la vida diaria a lo largo del tiempo. La estabilidad exige, además, conocer la función pulmonar.' },
    { objetivo: 3, pregunta: '¿Cuándo hay riesgo alto según GOLD 2026?', respuesta: 'Con un episodio moderado o grave en los últimos doce meses. Antes se pedían dos moderados o uno grave.' },
    { objetivo: 3, pregunta: '¿Qué le critican a ese cambio?', respuesta: 'Que muchas personas con un solo episodio no tendrán otro el año siguiente, y podrían recibir tratamiento de más.' },
    { objetivo: 4, pregunta: '¿Qué es el CAAT?', respuesta: 'El cuestionario de síntomas que antes se llamaba CAT. Cambió el nombre; el corte de diez sigue igual.' },
    { objetivo: 5, pregunta: '¿Qué revisa el químico farmacéutico en cada contacto?', respuesta: 'La técnica y la adherencia. Después, tabaco, vacunas y si la persona tiene acceso a rehabilitación.' },
  ],
  resumen: [
    'El tratamiento no repara el pulmón: alivia los síntomas de hoy y evita episodios mañana.',
    'Desde GOLD 2026, un solo episodio moderado en el año indica riesgo alto. Hay quien teme que eso lleve a tratar de más.',
    'La meta se llama estabilidad: sin exacerbaciones, sin más síntomas y sin caída acelerada de la función.',
    'Dejar de fumar, vacunarse, rehabilitarse y usar bien el inhalador van antes que sumar otro medicamento.',
    'El informe de 2027 ya existe. Aquí se enseña el de 2026, con la fuente a la vista.',
  ],
  referencias: [AGUSTI, PREPOCOL, LIN, CAZZOLA, CHOI, MIRAVITLLES, COHORTECO, GOLD27, LHS, NEUMOVAC, REHAB],
  keywords: ['objetivos del manejo de la EPOC', 'GOLD 2026', 'estabilidad de la EPOC', 'exacerbación moderada', 'CAAT', 'rehabilitación pulmonar'],
};
