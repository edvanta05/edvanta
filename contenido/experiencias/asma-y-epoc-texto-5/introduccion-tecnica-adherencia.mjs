/**
 * El caso de Quimbayo es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 (Reddel 2026), recomendaciones
 *     de GOLD 2026 para atención primaria (Agustí 2026) y Rigby 2024. Los
 *     informes completos de GINA y GOLD no se abrieron.
 * Solo resumen: Sanchis 2016, Valladales-Restrepo 2023, Cazzola 2026 (los
 *   apartados de seguimiento se leyeron en el texto) y Xie 2026.
 * De Islam 2021 y Maazoui 2023 se usan las figuras, sus leyendas y el relato
 * del caso.
 *
 * El gráfico junta dos poblaciones distintas y la nota lo dice.
 *
 * Cálculos propios: 120 inhalaciones ÷ 4 al día = 30 días; 90 − 30 = 60 días
 * sin medicamento; 60 ÷ 90 = dos de cada tres.
* Práctica: 60 dosis ÷ 2 al día = 30 días; 4 frascos × 30 = 120 días de
 * 180, un 67 %.
 */
import { RIGBY, GINA, GOLD_AP, SANCHIS, COLOMBIA_EPOC, GOLD, XIE } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: técnica, adherencia, prevención y seguimiento',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenida, bienvenido a la última unidad del Curso de Farmacoterapia del Asma y la EPOC. Ya sabes escoger el medicamento. Ahora falta la parte que nadie ve en la fórmula: que llegue al bronquio, que llegue todos los días, que nada lo estorbe y que alguien vuelva a mirar. No necesitas aparatos. Con un inhalador vacío en la mano y ganas de preguntar, alcanza.' },
  objetivo: 'El objetivo de esta clase es que veas el camino completo entre una fórmula y un bronquio, que sepas qué revisar antes de que alguien suba un tratamiento y que reconozcas cuándo el problema no es ese camino, sino el diagnóstico.',
  gancho: {
    titulo: 'Tres fórmulas y la misma tos',
    texto: 'Quimbayo arregla bicicletas en Duitama. Tiene cuarenta y ocho años, asma desde joven y un orden de relojero. Pone sobre tu mostrador tres fórmulas, una al lado de la otra, por fecha. La de febrero, dosis baja. La de junio, dosis media. La de hoy, dosis alta. «Cada una vale más que la anterior», dice. «Y la tos es la misma. Yo quería preguntarle una cosa antes de pagar: ¿esta sí es la buena?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Un grupo de personas adultas conversa sentado durante un taller sobre su salud.',
      pie: 'Esta unidad ocurre en conversaciones. Lo que una persona cuenta de su inhalador casi nunca está escrito en la fórmula.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/arbol-bronquial-reconstruido-en-computador.webp', ancho: 775, alto: 900,
      alt: 'Modelo gris oscuro de la tráquea y los bronquios, que se dividen en ramas cada vez más delgadas.',
      pie: 'La vía aérea de una persona de cincuenta años, reconstruida en computador. Arriba, la garganta y la tráquea. Después, bronquios que se parten en dos una y otra vez. El modelo se hizo para calcular dónde caen las partículas que se respiran. Muestra el recorrido, y no cuánto medicamento llega en un paciente.',
      credito: { fuente: 'Islam MS, Larpruenrudee P, Saha SC, et al. Phys Fluids (1994). 2021;33(8):081911, figura 1', url: 'https://doi.org/10.1063/5.0061627', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el modelo de la vía aérea.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/estrechez-de-traquea-tratada-como-asma.webp', ancho: 705, alto: 372,
      alt: 'Dos imágenes de tomografía del cuello y el tórax vistas de lado. Unas flechas rojas señalan dos sitios donde la tráquea se angosta.',
      pie: 'Tomografía de una mujer de treinta y nueve años que nunca fumó. Llevaba meses con corticoide inhalado por un asma supuesta. Las flechas marcan dos sitios donde la tráquea se estrecha. No la causó ningún medicamento y ningún inhalador la podía abrir. Mejoró cuando le pusieron un soporte en la tráquea. Es un solo caso y es raro.',
      credito: { fuente: 'Maazoui S, Znegui T, Touil A, et al. Pan Afr Med J. 2023;44:9, figura 1', url: 'https://doi.org/10.11604/pamj.2023.44.9.36078', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Un medicamento sale de la fábrica en perfecto estado. ¿Cuántas cosas pueden fallar antes de que llegue al bronquio de alguien?',
      respuesta: 'Que no se consiga, que no se use, que se use vacío, que se use mal, que el humo pese más que el remedio. Guarda tu lista. La vas a completar en la lectura.',
    },
    {
      pregunta: 'Cuando un tratamiento no sirve, ¿qué se cambia primero en los sitios donde has trabajado o practicado?',
      respuesta: 'Muchas veces, el medicamento. Es lo más rápido de escribir. Las guías piden otra cosa antes, y es lo que vas a practicar en toda la unidad.',
    },
  ],
  objetivos: [
    'Describir los cuatro eslabones entre la fórmula y el bronquio.',
    'Calcular cuántos días dura un inhalador y compararlo con lo retirado.',
    'Reconocer lo que se revisa antes de subir un tratamiento.',
    'Identificar señales de que el diagnóstico debe revisarse.',
  ],
  conceptos: [
    { icono: 'Hand', termino: 'Técnica inhalatoria', definicion: 'La serie de movimientos con que una persona carga, dispara e inhala su medicamento. Se aprende, y también se olvida en uno o dos meses [1].' },
    { icono: 'CalendarClock', termino: 'Adherencia', definicion: 'Qué tanto coincide lo que la persona hace con lo que acordó con su equipo de salud. No es obediencia: hay razones detrás.' },
    { icono: 'ShieldCheck', termino: 'Prevención', definicion: 'Lo que evita la próxima crisis sin ser broncodilatador: vacunas, aire sin humo y ayuda para dejar de fumar.' },
    { icono: 'RefreshCw', termino: 'Seguimiento', definicion: 'Volver a mirar en una fecha acordada, con los mismos datos, para saber si lo que se hizo funcionó.' },
    { icono: 'Gauge', termino: 'Contador de dosis', definicion: 'La ventanita que dice cuántas inhalaciones quedan. No todos los aerosoles la traen [1].' },
  ],
  mapa: {
    centro: 'De la fórmula al bronquio',
    ramas: [
      { titulo: 'Que llegue', icono: 'Wind', nodos: ['El dispositivo que puede usar', 'Técnica vista, no contada'] },
      { titulo: 'Que se use', icono: 'CalendarClock', nodos: ['Días que dura', 'Días que pasaron', 'La razón'] },
      { titulo: 'Que nada lo estorbe', icono: 'ShieldCheck', nodos: ['Humo', 'Virus y vacunas', 'Aire del trabajo'] },
      { titulo: 'Que alguien vuelva', icono: 'RefreshCw', nodos: ['Fecha', 'Mismos datos', 'Decisión'] },
      { titulo: '¿Y si no es eso?', icono: 'Search', nodos: ['Confirmar el diagnóstico', 'Remitir'] },
    ],
  },
  secciones: [
    {
      titulo: 'La fuerza está en el pedal, el problema en la cadena',
      parrafos: [
        '«Dígame algo», le pides a Quimbayo. «¿Usted ha visto a alguien pedalear durísimo y que la bicicleta no ande?». Se ríe. «Todos los días. Es la cadena. El de encima hace fuerza, pero la fuerza no llega a la rueda».',
        'Eso es lo que muestran las tres fórmulas. Alguien ha pedaleado cada vez más duro: dosis baja, media, alta. Nadie ha mirado la cadena.',
        'Entre una fórmula y un bronquio hay cuatro eslabones. **Que el medicamento llegue, que se use, que nada lo estorbe y que alguien vuelva a mirar.** Son la técnica, la adherencia, la prevención y el seguimiento. Basta con que uno se suelte.',
        'Las dos guías mundiales lo ponen por escrito. GINA, la del asma, pide revisar lo básico antes de cualquier aumento: si inhala bien, con qué frecuencia usa el corticoide, si los síntomas son de verdad por asma y qué la está empeorando [2]. En la EPOC, un resumen de GOLD para atención primaria va más lejos. Dice que revisar técnica y adherencia es, probablemente, la acción que más pesa por sí sola. Y pide hacerlo en cada encuentro, también en urgencias [3].',
      ],
    },
    {
      titulo: 'Primer eslabón: que llegue',
      parrafos: [
        'Le alcanzas un inhalador de práctica. «Muéstreme cómo lo hace en la casa». Agita, bota el aire, dispara al empezar a inhalar, sostiene. Está bien hecho. Un mecánico respeta los pasos.',
        'No es lo habitual. Al reunir cuatro décadas de estudios donde alguien entrenado miraba, **menos de un tercio de las personas lo hacía correctamente** [4]. Lo más desalentador es otra cosa: entre los primeros veinte años y los últimos veinte no hubo mejora. Los aparatos cambiaron mucho y la enseñanza, poco.',
        'Quien aprendió tampoco queda graduado. La técnica puede dañarse en uno o dos meses [1]. Es como la tensión de los frenos, que se afloja con el uso. Por eso no basta con haber enseñado una vez, al entregar el primer frasco.',
        'Que Quimbayo inhale bien no cierra el caso. Solo te dice que el daño está en otro lado.',
      ],
    },
    {
      titulo: 'Segundo eslabón: que se use',
      parrafos: [
        '«¿Cada cuánto compra el frasco?». Contesta con orgullo: «Me rinde. Uno me dura tres meses».',
        'Haz la cuenta con él, en voz alta. El frasco trae ciento veinte inhalaciones. La fórmula dice dos en la mañana y dos en la noche. Son cuatro al día. **Ciento veinte entre cuatro da treinta días.** Pero han pasado noventa.',
        'Hay dos explicaciones posibles. O se salta dos de cada tres dosis, o inhala un frasco que ya se acabó. Le pides el que está usando y buscas la ventanita del contador. Está en cero. Él lo agita junto a tu oreja. «Pero suena. Y sale el chorro».',
        'Sale el chorro, sí. Lo que ya no se puede asegurar es que traiga medicamento. La primera instrucción de una buena técnica es mirar ese contador [1], y no todos los aerosoles lo tienen. Cuando falta, se anota en el frasco la fecha en que se acaba.',
        'Quimbayo no se saltó un solo día. Durante dos de cada tres meses inhaló, con disciplina y con buena técnica, un aerosol del que nadie sabe qué salía.',
        'En Colombia se midió la adherencia en quinientas personas con EPOC de ochenta y cuatro ciudades. **Poco más de la mitad la tenía buena** [5]. El resto no son personas descuidadas. Cada una tiene su historia, y a ese eslabón le vamos a dedicar una clase entera.',
      ],
    },
    {
      titulo: 'Tercer eslabón: que no le caiga arena',
      parrafos: [
        '«A una cadena buena, échele arena y verá cuánto dura», dice él. Al bronquio también le echan arena: el humo, los virus, el aire del trabajo.',
        'Los virus respiratorios son lo que más crisis de asma desata, y por eso las vacunas entran en el plan [2]. En la EPOC se recomiendan contra la influenza, el neumococo, el virus sincitial respiratorio, el virus de la covid y el herpes zóster [3]. Aquí todavía no decimos cuál le toca a quién. En la clase de prevención verás quién gana más con cada una, y qué tan seguras son las pruebas.',
        'Y está el cigarrillo. Ningún inhalador compite con alguien que fuma a diario. Dejarlo es parte del tratamiento, con acompañamiento y con medicamentos que ayudan.',
        'Quimbayo no fuma. Pero limpia las piezas con un disolvente, en un taller de dos metros con la puerta cerrada por el frío. Te lo guardas. Es un grano de arena, y hay que preguntarle si los domingos tose menos.',
      ],
    },
    {
      titulo: 'Cuarto eslabón: que alguien vuelva a mirar',
      parrafos: [
        'Nadie vuelve a probar una bicicleta con solo mirarla. Se sube, da la vuelta a la manzana y escucha. Con el tratamiento pasa igual: cada cambio termina en una revisión [2].',
        'Tras una crisis de asma, la cita es pronto: entre dos y siete días en los adultos [2]. Tras una crisis de EPOC se propone una visita dentro del primer mes y otra hacia los tres o cuatro meses [6].',
        '¿Sirve de algo que lo haga la farmacia? Un análisis reciente juntó dieciocho ensayos, con más de cuatro mil personas. Con acompañamiento farmacéutico mejoraron la técnica y la adherencia, y hubo **menos visitas a urgencias y menos hospitalizaciones** [7]. En cambio, los cuestionarios de ahogo y de calidad de vida casi no se movieron. Los propios autores piden estudios mejores. Es una buena noticia con letra pequeña, y así hay que contarla.',
        'Queda una posibilidad que ningún eslabón explica. A veces la cadena está perfecta y **la bicicleta era otra**. A una mujer la trataron meses por asma, y lo que tenía era una tráquea estrecha. Si todo se hace bien y nada cambia, el diagnóstico se revisa. Se remite antes si algo no encaja: un ruido que se oye al meter el aire, fiebre, pérdida de peso, o que nunca se haya hecho una espirometría.',
      ],
    },
    {
      titulo: 'Antes de pagar la tercera',
      parrafos: [
        'Vuelve a su pregunta. «¿Esta sí es la buena?». La respuesta honesta es que no se sabe, porque la segunda nunca se probó completa.',
        'Llamas a quien la formuló. Le das tres datos: técnica correcta, contador en cero, un frasco cada tres meses en vez de uno cada mes. Ella detiene el aumento. Prefiere saber qué hace la dosis media cuando de verdad hay dosis. Tú no cambiaste nada por tu cuenta. Le pasaste la pieza que faltaba.',
        'Con Quimbayo acuerdas cuatro cosas, una por eslabón. Marcar en el frasco la fecha en que se acaba. Retirar el siguiente antes de ese día. Lavar las piezas afuera, con la puerta abierta. Y volver en un mes, con el frasco en el bolsillo. Quedan claras las alarmas: si se ahoga, si el alivio le dura poco o si despierta en la noche, no espera la cita.',
        'La revisión antes de subir es una regla de GINA para todas las edades [2]. Pero lo que él se lleva es otra cosa. Guarda la fórmula nueva en el cuaderno, sin usar, y saca un marcador grueso del delantal.',
        '«Vea, pues», dice mientras escribe la fecha en el frasco. «Yo pedaleando y pedaleando, y la cadena suelta».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Los cuatro eslabones',
      alt: 'Esquema con cuatro eslabones entre la fórmula y el bronquio: técnica, adherencia, prevención y seguimiento, con la pregunta que resuelve cada uno.',
      origen: 'Una fórmula bien escrita',
      nodos: [
        { icono: 'Hand', titulo: 'Técnica', efecto: 'Que llegue', texto: 'Pregunta clave: «¿me muestra cómo lo usa?».', tono: 'normal' },
        { icono: 'CalendarClock', titulo: 'Adherencia', efecto: 'Que se use', texto: 'Pregunta clave: «¿cuánto le dura el inhalador?».', tono: 'normal' },
        { icono: 'ShieldCheck', titulo: 'Prevención', efecto: 'Que nada lo estorbe', texto: 'Pregunta clave: «¿qué respira en la casa y en el trabajo?».', tono: 'normal' },
        { icono: 'RefreshCw', titulo: 'Seguimiento', efecto: 'Que alguien vuelva', texto: 'Pregunta clave: «¿qué día nos vemos?».', tono: 'normal' },
      ],
      resultado: 'Si uno se suelta, subir la dosis no lo arregla.',
      nota: 'Cada eslabón tiene su clase en esta unidad.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Dos eslabones, en cien personas',
      alt: 'Gráfico de barras: 31 de cada 100 personas mostraron una técnica correcta y 57 de cada 100 personas con EPOC en Colombia tuvieron buena adherencia.',
      eje: 'De cada 100 personas',
      barras: [
        { etiqueta: 'Técnica correcta', valor: 31, rotulo: '31', tono: 'alerta' },
        { etiqueta: 'Buena adherencia, EPOC en Colombia', valor: 56.6, rotulo: '57', tono: 'normal' },
      ],
      nota: 'Son dos estudios con personas distintas: la técnica viene de 144 artículos de varios países, en asma y EPOC. No se pueden restar ni combinar.',
      fuente: 'Sanchis et al., 2016 [4]; Valladales-Restrepo et al., 2023 [5].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'La revisión de Quimbayo, en una hoja',
      alt: 'Tabla con los cuatro eslabones, lo que se encontró en Quimbayo y lo que se acordó.',
      columnas: ['Eslabón', 'Qué se encontró', 'Qué se acordó'],
      filas: [
        ['Técnica', 'Correcta, vista', 'Mirarla otra vez en un mes'],
        ['Adherencia', 'Frasco de 30 días usado 90; contador en cero', 'Escribir en el frasco cuándo se acaba'],
        ['Prevención', 'No fuma; disolvente en un cuarto cerrado', 'Lavar piezas afuera; preguntar por los domingos'],
        ['Seguimiento', 'Tres aumentos sin revisión', 'Llamada a la médica y cita en un mes'],
      ],
      nota: 'Lo encontrado se le cuenta a quien formula. La decisión de subir o esperar es suya.',
      fuente: 'Orden de la revisión según el resumen de GINA 2026 [2].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Que suene no quiere decir que haya dosis',
      texto: 'Un aerosol puede seguir sonando y botando chorro después de la última dosis contada. Mira el contador. Si no tiene, divide las inhalaciones que trae entre las que se usan al día y escribe la fecha en el frasco.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer inhala perfecto frente a ti y sigue con síntomas. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que ese eslabón está bien y falta mirar los otros', correcta: true, retro: 'Eso es. Una buena técnica descarta una causa, no todas. Sigues con los días de uso, el humo y el diagnóstico.' },
        { texto: 'Que el medicamento es débil y conviene pedir otro', correcta: false, retro: 'Todavía no sabes si lo usa a diario ni qué respira. Es pedalear más duro sin ver la cadena.' },
        { texto: 'Que finge usarlo bien cuando alguien la observa', correcta: false, retro: 'No hay ninguna razón para pensarlo. Se le pregunta sin acusar.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un inhalador trae 60 dosis y se usa una cada doce horas. ¿Cada cuánto se debe retirar?',
      opciones: [
        { texto: 'Cada sesenta días', correcta: false, retro: 'Sería así con una dosis diaria. Cada doce horas son dos al día.' },
        { texto: 'Cada quince días', correcta: false, retro: 'Eso daría cuatro dosis al día. Son dos.' },
        { texto: 'Cada treinta días', correcta: true, retro: 'Correcto. Sesenta entre dos da treinta. Con ese número ya puedes leer el historial de entregas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estas personas necesita que se revise el diagnóstico antes que nada?',
      opciones: [
        { texto: 'Una que retira la mitad de los frascos y tose de noche', correcta: false, retro: 'Ahí hay un eslabón suelto y a la vista. Se empieza por él.' },
        { texto: 'Una que lo hace todo bien y silba al meter el aire', correcta: true, retro: 'Correcto. El ruido al meter el aire apunta a la garganta o la tráquea. Se remite.' },
        { texto: 'Una que mejoró con el inhalador y volvió a fumar', correcta: false, retro: 'Si mejoró, el tratamiento apunta bien. Lo que hay que trabajar es el cigarrillo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Practica con una persona que no mejora',
      texto: 'Abre el caso de asma. Antes de leer las opciones de tratamiento, escribe qué eslabón revisarías primero.',
      boton: 'Ir al caso de asma', ruta: '/casos-clinicos/asma',
    },
    {
      titulo: 'Mide con qué llegas a la unidad',
      texto: 'Resuelve el examen de atención farmacéutica y marca las preguntas de adherencia y seguimiento. Vuelve a ellas cuando termines la unidad.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'La misma cadena, con EPOC',
    enunciado: 'Una mujer de 70 años con EPOC usa tiotropio en cápsulas para inhalar, una al día. Acaba de salir del hospital por una crisis. La nieta cuenta que las cápsulas «se las toma con agua, juiciosa». Trae una caja de 30 que lleva 28 días. No fuma desde hace doce años. Le sugirieron pedir «algo más fuerte».',
    pasos: [
      { titulo: 'Empieza por ver', accion: 'Le pides que te muestre cómo la usa. La saca y se la lleva a la boca.', porque: 'Las cápsulas para inhalar se pueden tragar por error [1]. En el estómago no hacen su trabajo.' },
      { titulo: 'Cuenta los días', accion: 'Treinta cápsulas, una al día, veintiocho días. Coincide.', porque: 'Es puntual. La adherencia está bien y la vía está mal. Mirar solo las entregas habría dado un «todo en orden».' },
      { titulo: 'Busca la arena', accion: 'No fuma. Preguntas por leña y por vacunas: cocina con gas y no recuerda ninguna vacuna.', porque: 'Tras una crisis se revisan las vacunas recomendadas en EPOC [3].' },
      { titulo: 'Avisa', accion: 'Llamas a quien formula: «se tomó las cápsulas; nunca las inhaló». Piden comprobar si su inspiración alcanza para ese aparato.', porque: 'No hizo falta algo más fuerte. El primero no se había estrenado.' },
      { titulo: 'Pon fecha', accion: 'Le enseñas, te lo muestra de vuelta, y se ven en una semana. La visita médica queda para dentro del mes.', porque: 'Después de una crisis de EPOC se propone una revisión en el primer mes [6].' },
    ],
    conclusion: 'Quimbayo inhalaba bien un frasco vacío. Ella tenía el frasco lleno y no inhalaba. Dos eslabones distintos y el mismo resultado.',
  },
  practica: {
    titulo: 'Seis meses de entregas', objetivo: [1, 2, 3],
    enunciado: 'Un celador de 55 años con asma usa un inhalador de 60 dosis, una en la mañana y otra en la noche. En los últimos seis meses, unos 180 días, retiró cuatro. Pide que le digan al médico que «la dosis se quedó corta». Trabaja turnos de noche. No lo has visto inhalar.',
    preguntas: [
      '¿Cuántos días alcanzan a cubrir cuatro inhaladores?',
      '¿Qué eslabón parece suelto y qué te falta por mirar?',
      '¿Qué le dirías a él y qué le dirías al médico?',
    ],
    pistas: [
      'Primero calcula cuánto dura uno.',
      'Compara los días cubiertos con los 180 que pasaron.',
      'Con turnos de noche, «mañana» y «noche» pueden no significar nada claro.',
    ],
    solucion: [
      'Sesenta dosis entre dos al día dan treinta días por inhalador. Cuatro cubren 120 de 180 días. Es un 67 %, dos de cada tres.',
      'Parece suelto el uso diario. Falta ver la técnica, preguntar por humo y polvo, y entender cómo organiza las dosis cuando duerme de día.',
      'A él: «Con lo que retiró le faltaron unos sesenta días de remedio. ¿Cómo hace con las dosis cuando le toca turno?». Y buscan juntos dos momentos que se repitan, como al llegar y al salir del trabajo.',
      'Al médico: «Retiró cuatro de seis; técnica por verificar; turnos nocturnos. Sugiero revisar esto antes de subir la dosis». Con números y sin quejas del paciente.',
    ],
  },
  caso: {
    titulo: 'La fórmula de dosis alta que ya está paga', objetivo: 3,
    contexto: 'Una profesora de 36 años trae una fórmula nueva, con más corticoide. Tose casi todas las noches. Al mostrarte su técnica, dispara el aerosol con la boca abierta y lejos, después de haber llenado los pulmones. La farmacia ya facturó el inhalador nuevo.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se lo entregas, porque la fórmula es válida y ella está con síntomas todas las noches', correcta: false, retro: 'Si se lo lleva sin más, inhalará mal una dosis mayor. Faltó decir lo que viste.' },
      { texto: 'Le corriges la técnica, llamas a quien formula y acuerdan si se espera o se entrega', correcta: true, retro: 'Correcto. Hoy no se queda sin tratamiento, y quien formula decide con el dato que le faltaba. La factura se puede arreglar.' },
      { texto: 'No se lo entregas y le dices que siga con la dosis anterior, ahora bien inhalada', correcta: false, retro: 'La idea clínica puede ser buena, pero la decisión no es tuya. Se llama primero.' },
    ],
  },
  errores: [
    { error: 'Preguntar «¿sabe usarlo?» y seguir de largo.', correccion: 'Casi todo el mundo dice que sí. Se pide que lo muestre.' },
    { error: 'Dar por adherente a quien no se salta un día.', correccion: 'Quimbayo no se saltó ninguno y llevaba dos meses con el contador en cero. Se comparan días y frascos.' },
    { error: 'Pedir una dosis mayor como primera respuesta.', correccion: 'GINA pide revisar técnica, uso, diagnóstico y factores que empeoran antes de cualquier aumento [2].' },
    { error: 'Seguir corrigiendo eslabones cuando todos están bien.', correccion: 'Si todo se hace bien y nada cambia, se revisa el diagnóstico y se remite.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los cuatro eslabones entre la fórmula y el bronquio?', respuesta: 'Técnica, adherencia, prevención y seguimiento: que llegue, que se use, que nada lo estorbe y que alguien vuelva a mirar.' },
    { objetivo: 2, pregunta: 'Un aerosol de 120 inhalaciones se usa cuatro veces al día. ¿Cuánto dura?', respuesta: 'Treinta días. Si a la persona le dura más, o se salta dosis o lo usa vacío.' },
    { objetivo: 3, pregunta: '¿Qué pide GINA revisar antes de subir un tratamiento?', respuesta: 'La técnica, con qué frecuencia se usa el corticoide, si los síntomas son por asma y qué factores se pueden corregir.' },
    { objetivo: 3, pregunta: 'Encontraste el eslabón suelto. ¿Quién decide si se frena el aumento?', respuesta: 'Quien formula. La farmacia le entrega el dato a tiempo.' },
    { objetivo: 4, pregunta: '¿Cuándo hay que dudar del diagnóstico?', respuesta: 'Cuando todo se hace bien y nada cambia, cuando el ruido es al meter el aire, si hay fiebre o pérdida de peso, o si nunca hubo espirometría.' },
  ],
  resumen: [
    'Entre la fórmula y el bronquio hay cuatro eslabones: técnica, adherencia, prevención y seguimiento.',
    'Antes de subir un tratamiento se revisan los cuatro, en asma y en EPOC.',
    'Dividir las dosis del envase entre las dosis del día dice cuánto debe durar. Compararlo con lo retirado descubre mucho.',
    'La técnica se ve con los ojos, se corrige y se vuelve a mirar, porque se olvida.',
    'Si todo está bien y nada mejora, se revisa el diagnóstico.',
  ],
  referencias: [RIGBY, GINA, GOLD_AP, SANCHIS, COLOMBIA_EPOC, GOLD, XIE],
  keywords: ['técnica inhalatoria', 'adherencia a inhaladores', 'seguimiento farmacoterapéutico', 'contador de dosis', 'revisión antes de subir el tratamiento', 'GINA 2026', 'GOLD 2026', 'atención farmacéutica en asma y EPOC'],
};
