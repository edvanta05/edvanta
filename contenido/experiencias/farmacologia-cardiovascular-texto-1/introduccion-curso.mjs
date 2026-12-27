/**
 * Fuentes abiertas el 27-dic-2026. Eduvina y las demás personas son ficticias.
 *
 * Texto completo: Awdishu 2025 (KDIGO 2024 para farmacéuticos), RE-HOPE cualitativo 2025.
 *   El Decreto 780 se leyó para el Curso de Hipertensión de este sitio (capítulo 10).
 * Solo resumen: carga mundial 2023 (JACC), Maicao 2025, Martínez-Mardones 2019, Zhao 2026 y SECURE 2022.
 *   Por eso solo se cita lo que dice el resumen.
 * Los dos casos de las fotos: Bagheri 2025 y Hussain 2022.
 *
 * Límites que la clase dice: en Martínez-Mardones los intervalos de predicción son amplios y las
 *   medidas continuas no alcanzaron significación; en Zhao la presión sale de 3 ensayos.
 * Cálculos propios: 12,7 - 9,5 = 3,2 personas menos por cada cien en SECURE.
 */
import { gbd, maicao, rehopeCualitativo, revisiones, colaborativa, secure, awdishu, decreto780 } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: el QF frente a la enfermedad cardiovascular',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Empezamos por una mesa llena de cajas y por la persona que las mira todas juntas. Esa persona puedes ser tú. Hoy vas a ver por qué el corazón, las arterias y el riñón se estudian en compañía, y qué puede hacer un químico farmacéutico que nadie más está haciendo.' },
  objetivo: 'El objetivo de esta clase es que reconozcas tu lugar en el cuidado cardiovascular: qué detectas, qué explicas, qué informas y qué decisiones le corresponden a medicina.',
  gancho: {
    titulo: 'Tres fórmulas y una sola Eduvina',
    texto: 'Eduvina tiene 58 años y hace vasijas de barro en Ráquira. Llega con tres fórmulas de tres consultas distintas. En una dice enalapril. En otra, losartán. En la tercera, atorvastatina. Pone todo sobre el mostrador y pregunta cuál se toma primero. Cada fórmula, vista sola, está bien escrita. Vistas juntas, algo no cuadra. ¿Lo ves?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/colesterol-en-los-tendones-de-las-manos.webp', ancho: 709, alto: 391,
      alt: 'Dorso de dos manos con bultos redondeados sobre los nudillos y dedos con las articulaciones engrosadas.',
      pie: 'Las manos de una mujer de 23 años. Los bultos sobre los nudillos son colesterol acumulado en los tendones. Tenía una forma hereditaria y muy rara de colesterol alto. Casi siempre la enfermedad de las arterias avanza sin dejar una señal tan visible.',
      credito: { fuente: 'Bagheri B, Shokri F, Farzaneh AH. Case Rep Med. 2025;2025:2255274, figura 3', url: 'https://doi.org/10.1155/carm/2255274', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/stent-del-corazon-tapado-por-un-coagulo.webp', ancho: 750, alto: 713,
      alt: 'Radiografía de una arteria del corazón pintada con contraste. Dos flechas verdes señalan el tramo donde la sangre casi no pasa.',
      pie: 'La arteria coronaria derecha de un hombre de 75 años con hipertensión sin controlar y un paquete diario de cigarrillo. Las flechas señalan el tramo del stent, un tubito de malla, tapado por un coágulo diez días después de ponerlo. Sí tomaba sus medicamentos. A veces el tratamiento falla aunque la persona cumpla.',
      credito: { fuente: 'Hussain KM, Jain A, Rane RP, et al. Cureus. 2022;14(5):e25207, figura 3', url: 'https://doi.org/10.7759/cureus.25207', licencia: 'CC BY 3.0', cambios: 'Se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: 'Antes de seguir, mira otra vez las tres fórmulas de Eduvina. ¿Qué dos medicamentos hacen casi el mismo trabajo?', respuesta: 'Enalapril y losartán. Los dos frenan el mismo sistema hormonal, el que aprieta las arterias y retiene sal. Hoy verás por qué no conviene sumarlos.' },
    { pregunta: '¿Quién, además de ti, ve juntas las fórmulas de tres consultas distintas?', respuesta: 'Muchas veces, nadie. Cada consultorio conoce la suya. La farmacia es uno de los pocos lugares donde todo se encuentra.' },
  ],
  objetivos: [
    'Explicar por qué los factores de riesgo cardiovascular se cuidan en conjunto.',
    'Describir qué aporta la revisión de medicamentos y qué límites tiene esa evidencia.',
    'Reconocer una duplicidad que no se debe entregar sin consultar.',
    'Separar lo que resuelves en el mostrador de lo que decide medicina.',
  ],
  conceptos: [
    { icono: 'HeartPulse', termino: 'Enfermedad cardiovascular', definicion: 'Grupo de enfermedades del corazón y los vasos: infarto, ataque cerebrovascular, insuficiencia cardíaca y otras.' },
    { icono: 'Gauge', termino: 'Factor de riesgo modificable', definicion: 'Condición que aumenta la probabilidad de enfermar y se puede cambiar, como la presión alta, el colesterol LDL o el tabaco [1].' },
    { icono: 'ClipboardCheck', termino: 'Revisión de la medicación', definicion: 'Mirada ordenada a todo lo que la persona toma, para encontrar problemas y proponer soluciones [2].' },
    { icono: 'Copy', termino: 'Duplicidad terapéutica', definicion: 'Dos medicamentos que hacen el mismo trabajo en la misma persona, sin que nadie lo haya planeado.' },
    { icono: 'Shield', termino: 'Prevención secundaria', definicion: 'Tratamiento para evitar un segundo evento en quien ya tuvo uno, por ejemplo un infarto [3].' },
  ],
  mapa: {
    centro: 'El químico farmacéutico frente al riesgo cardiovascular',
    ramas: [
      { titulo: 'Ve', icono: 'Eye', nodos: ['Todas las fórmulas juntas', 'Lo que se compra sin fórmula', 'Quién dejó de venir'] },
      { titulo: 'Explica', icono: 'MessageCircle', nodos: ['Para qué sirve cada medicamento', 'Cómo se toma', 'Qué señales no esperan'] },
      { titulo: 'Informa', icono: 'Send', nodos: ['Duplicidades', 'Interacciones', 'Efectos adversos'] },
      { titulo: 'No decide', icono: 'Hand', nodos: ['El diagnóstico', 'La dosis', 'El cambio de medicamento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una grieta que empieza adentro',
      parrafos: [
        'Eduvina sabe algo que sirve para todo este curso. «La vasija no se rompe el día que se cae», dice. «Se rompe el día que quedó una burbuja en el barro. El golpe solo la muestra».',
        'Con las arterias pasa parecido. El infarto llega un martes, pero el daño llevaba años. La presión alta, el colesterol, el azúcar y el cigarrillo trabajan callados. Y casi nunca vienen solos.',
        'El tamaño del problema se conoce bien. Un grupo mundial calculó que en 2023 vivían con enfermedad cardiovascular unos **626 millones de personas**. En 1990 eran la mitad. Murieron cerca de diecinueve millones [1].',
        'Ahora viene la parte que da ánimo. Cerca de **ocho de cada diez** años de vida sana que se pierden por estas enfermedades se relacionan con factores que se pueden cambiar. Entre los que más pesan están la presión, la alimentación, el colesterol LDL y el aire contaminado [1].',
        'O sea que hay burbujas que se pueden sacar antes del golpe. A varias se les saca con medicamentos. Ahí empieza tu trabajo.',
        'Las burbujas, además, se juntan. Quien tiene la presión alta suele tener también el azúcar o el colesterol fuera de lugar. Por eso en este curso no vas a encontrar «el paciente de la presión». Vas a encontrar personas con varias cajas, y cada caja cambia un poco a las demás.',
      ],
    },
    {
      titulo: 'Un riesgo que depende también de dónde vives',
      parrafos: [
        'Bajemos del mundo a La Guajira. En Maicao, un equipo estudió a 273 adultos que ya estaban en programas para la presión o la diabetes. A casi diecisiete de cada cien se les calculó un riesgo alto de tener un evento cardiovascular en los diez años siguientes [4].',
        'La diabetes y la presión alta eran lo que más pesaba. También apareció algo que no sale en un examen de sangre: recibir un salario mensual se asoció con más riesgo [4]. El estudio tomó una sola foto en el tiempo, así que no puede decir qué causó qué.',
        'Quédate con la idea de fondo. La misma tableta llega a vidas muy distintas. En Santander, quienes dirigen y prestan los servicios contaron dónde se enreda el cuidado de la presión. Hablaron de recursos escasos y de zonas rurales apartadas. Y, sobre todo, de **instituciones que no se coordinan** entre ellas [5].',
        'Vuelve al mostrador. Tres consultas, tres fórmulas, cero llamadas. La falta de coordinación no es un tema de escritorio. Eduvina la trae en la mano.',
      ],
    },
    {
      titulo: '¿Y sirve que alguien revise?',
      parrafos: [
        'Es una pregunta justa, y te la van a hacer. Una revisión reunió 69 estudios con más de once mil personas atendidas fuera del hospital. En unos grupos, un farmacéutico revisaba los medicamentos. En los otros seguía la atención de siempre. Hubo **más personas con la presión, el azúcar y el colesterol controlados** donde había revisión [2].',
        'Los mismos autores ponen el freno. Los resultados cambiaban mucho de un estudio a otro. Y en varias medidas, como los milímetros de presión, el promedio no garantiza que en tu farmacia pase lo mismo [2].',
        'Un análisis de 2026 miró al farmacéutico trabajando dentro del equipo. La presión sistólica bajó unos **siete milímetros** más que con la atención habitual. Ese dato sale de tres ensayos. Con el azúcar la señal fue menos firme [6].',
        'Fíjate en lo que tienen en común. En los dos trabajos había alguien que revisaba y contaba lo que encontraba. Una observación que se queda en tu cabeza no le baja la presión a nadie.',
        '¿Y cómo se revisa? Con tres preguntas que caben en una entrega normal. «¿Para qué le dijeron que era este?». «¿Cómo lo tomó ayer?». «¿Qué ha notado desde que lo toma?». La primera muestra si entiende. La segunda, si puede cumplir. La tercera deja salir los efectos molestos.',
        'Fíjate en que ninguna se contesta con un sí. Si preguntas «¿se lo está tomando bien?», casi todo el mundo te dirá que sí. Por amabilidad, por pena o porque de verdad lo cree.',
      ],
    },
    {
      titulo: 'Menos cajas, menos huecos',
      parrafos: [
        'A veces lo que más ayuda es simplificar. Un ensayo siguió a casi dos mil quinientas personas que habían tenido un infarto. Un grupo recibió tres medicamentos juntos en una sola pastilla: ácido acetilsalicílico, ramipril y atorvastatina. El otro siguió con el tratamiento habitual [3].',
        'A los tres años, cerca de diez de cada cien personas del primer grupo habían tenido un evento grave. En el otro fueron casi trece [3]. Son unas **tres personas menos por cada cien**. Quienes tomaban la pastilla combinada también dijeron cumplir mejor.',
        'No significa que toda persona necesite una pastilla combinada. Esa gente ya había tenido un infarto, y la decisión es médica. Pero deja una pregunta útil para el mostrador: ¿este tratamiento se puede cumplir en la vida que lleva esta persona?',
        'Eduvina madruga a preparar el barro y almuerza cuando puede. Tres cajas con tres horarios son tres oportunidades de equivocarse.',
        'Pregúntale por un día suyo, no por el tratamiento. A qué hora se levanta. Dónde guarda las cajas. Qué pasa los días de feria, cuando vende en otro pueblo. Ahí suele estar la respuesta que no aparece en ninguna fórmula.',
      ],
    },
    {
      titulo: 'Lo que no cuadraba',
      parrafos: [
        'Volvamos a las fórmulas. El enalapril frena la enzima que fabrica una hormona llamada angiotensina. El losartán le tapa la puerta a esa misma hormona. **Son dos maneras de cerrar la misma llave.**',
        'Parecería que cerrar más protege más. No es así. La guía mundial del riñón, KDIGO, pide evitar esa combinación [7]. Y entre los medicamentos que suben el potasio nombra a los que frenan este sistema [7].',
        '¿Qué haces? No escoges cuál se queda. El Decreto 780 es claro: quien dispensa no cambia un medicamento ni una dosis, y ante un posible error **consulta a quien formuló antes de entregar** [8].',
        'Llamas. Das los dos nombres, las dosis, las fechas y quién escribió cada una. Preguntas cuál continúa. Resulta que el losartán era un reemplazo del enalapril, que le daba tos, y nadie se lo explicó. Se queda el losartán, lo anotas y tachan la fórmula vieja.',
        '¿Y si nadie contesta el teléfono? Pasa mucho. No entregas los dos «por si acaso». Buscas otro canal de la institución, dejas escrito el motivo y acuerdas con ella una hora de hoy para resolverlo. Y le dices algo sencillo: no debe tomar los dos juntos mientras se aclara, ni quedarse sin ninguno por su cuenta.',
        'Luego le cuentas a Eduvina para qué sirve cada caja. Ella guarda el papel y resume la clase mejor que nosotros: «O sea que usted golpea la vasija con el nudillo, a ver si suena a burbuja».',
        'Eso harás en este curso. Vas a pasar por la presión, el colesterol, el corazón que falla, las arritmias y los coágulos. En cada tema cambia el medicamento. El golpe con el nudillo es el mismo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'La revisión de medicamentos ayuda, con distinta fuerza',
      alt: 'Las posibilidades de lograr el control fueron 3,1 veces mayores en diabetes, 2,7 en hipertensión y 1,9 en colesterol alto cuando un farmacéutico revisó los medicamentos.',
      eje: 'Razón de posibilidades de lograr el control. El número 1 significa «igual que la atención habitual».',
      barras: [
        { etiqueta: 'Diabetes tipo 2', valor: 3.11, rotulo: '3,11', tono: 'bien' },
        { etiqueta: 'Hipertensión', valor: 2.73, rotulo: '2,73', tono: 'bien' },
        { etiqueta: 'Colesterol alto', valor: 1.91, rotulo: '1,91', tono: 'normal' },
      ],
      nota: 'No quiere decir «tres veces más personas». Es una razón de posibilidades, y su margen es ancho: en hipertensión el efecto en un lugar nuevo podría ir de 1,05 a 7,08.',
      fuente: 'metaanálisis de 69 estudios [2].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Enalapril y losartán en la misma bolsa',
      texto: 'Hacen el mismo trabajo. No se entregan los dos hasta hablar con quien los formuló. Tampoco le pidas a la persona que escoja uno.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Qué te toca y qué no',
      alt: 'El farmacéutico detecta, explica, consulta y registra; medicina diagnostica, fija la meta y cambia el tratamiento.',
      columnas: ['Situación', 'Lo que haces tú', 'Lo que decide medicina'],
      filas: [
        ['Dos medicamentos con el mismo trabajo', 'Detener la entrega y llamar', 'Cuál continúa'],
        ['Presión alta en el mostrador', 'Medir bien, repetir y remitir con el dato', 'Si hay hipertensión y cómo tratarla'],
        ['Compra un antiinflamatorio y toma para la presión', 'Preguntar por riñón, diuréticos y otros medicamentos', 'Cómo tratar el dolor'],
        ['Dejó de venir por su caja', 'Llamar y escuchar el motivo', 'Si el plan necesita un ajuste'],
      ],
      nota: 'La segunda columna es más larga de lo que muchos creen. Úsala completa.',
      fuente: 'elaborado con el Decreto 780 de 2016 [8] y la guía KDIGO para farmacéuticos [7]; los ejemplos son de esta clase.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Tres golpes con el nudillo',
      alt: 'Con todas las cajas a la vista se busca una duplicidad, luego un riesgo y después una barrera para cumplir.',
      preguntas: [
        { pregunta: '¿Hay dos medicamentos con el mismo trabajo?', respuestas: [
          { cuando: 'Sí', hacer: 'No entregues los dos. Llama a quien formuló.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta qué más toma, también sin fórmula.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Algo de lo que compra por su cuenta le puede hacer daño?', respuestas: [
          { cuando: 'Sí, o no estás seguro', hacer: 'Revísalo antes de vender y consulta si hace falta.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pide que te cuente cómo toma cada caja.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Puede cumplirlo en su día a día?', respuestas: [
          { cuando: 'No', hacer: 'Anota la barrera y propón simplificar a quien formula.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Entrega, explica y acuerda la próxima fecha.', tono: 'bien' },
        ] },
      ],
      fuente: 'orden propuesto por esta clase.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una persona pregunta para qué cuidarse del colesterol si su problema es la presión. ¿Qué le respondes?',
      opciones: [
        { texto: 'Que cada problema se trata por separado y hoy toca la presión.', correcta: false, retro: 'Los daños se suman en las mismas arterias. Mirar uno solo deja los otros trabajando.' },
        { texto: 'Que los dos desgastan las mismas arterias y se cuidan juntos.', correcta: true, retro: 'La presión y el colesterol LDL están entre los factores que más pesan en la carga cardiovascular.' },
        { texto: 'Que con la presión controlada el colesterol deja de importar.', correcta: false, retro: 'Bajar la presión ayuda, pero no borra el efecto del colesterol.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Tu jefe quiere decir en una cartelera: «Nuestra revisión le bajará siete milímetros la presión». ¿Qué opinas?',
      opciones: [
        { texto: 'Está bien, porque un metaanálisis encontró ese número.', correcta: false, retro: 'El promedio viene de tres ensayos con trabajo en equipo. No es una promesa para cada persona.' },
        { texto: 'Está mal, porque la revisión no sirve para la presión.', correcta: false, retro: 'Hay datos de que ayuda. Lo que falta es prudencia al anunciarlo.' },
        { texto: 'Conviene decir que puede ayudar, sin prometer una cifra.', correcta: true, retro: 'Es fiel a los datos: hay beneficio promedio y mucha variación entre lugares.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Mira un paciente completo', texto: 'Un caso de presión alta con preguntas y la explicación de cada respuesta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Mide desde dónde arrancas', texto: 'Haz este examen hoy y repítelo al terminar el curso. La diferencia es tuya.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La bolsa de don Saúl',
    enunciado: 'Don Saúl tiene 66 años y tuvo un infarto hace cuatro meses. Trae ácido acetilsalicílico, ramipril y atorvastatina. Pide, además, valsartán «que me regaló un vecino, porque es más nuevo». Dice que la atorvastatina la toma cuando se acuerda.',
    pasos: [
      { titulo: 'Junta todo', accion: 'Pones las cuatro cajas en fila y preguntas quién indicó cada una.', porque: 'El valsartán no tiene fórmula. Sin preguntar, parecería parte del tratamiento.' },
      { titulo: 'Busca la duplicidad', accion: 'Ramipril y valsartán frenan el mismo sistema. Le pides que no empiece el valsartán y avisas a su médica.', porque: 'La guía KDIGO pide evitar esa combinación [7].' },
      { titulo: 'Busca el hueco', accion: 'Preguntas qué pasa los días que olvida la atorvastatina.', porque: 'Después de un infarto, el tratamiento previene un segundo evento. Tomarlo a ratos deja una parte sin protección.' },
      { titulo: 'Propón, no cambies', accion: 'Le cuentas a la médica el olvido y le preguntas si conviene simplificar.', porque: 'En personas con infarto reciente, unir tres medicamentos se asoció con menos eventos y mejor cumplimiento [3]. La decisión es de ella.' },
      { titulo: 'Cierra con fecha', accion: 'Anotas lo que hablaron y lo citas en dos semanas.', porque: 'Lo que no queda escrito nadie lo continúa.' },
    ],
    conclusion: 'No cambiaste ningún medicamento formulado. Evitaste que empezara uno que sobraba y pusiste el olvido sobre la mesa de quien podía resolverlo.',
  },
  practica: {
    titulo: 'La hermana de Eduvina', objetivo: [3, 4],
    enunciado: 'Rosalba tiene 61 años. Trae una fórmula nueva de enalapril y pide otra caja de losartán, «porque el que tengo se me está acabando». Las dos fórmulas son de médicos distintos, con un mes de diferencia. Se siente bien. Tiene afán y pide que le entregues las dos.',
    preguntas: ['¿Qué problema ves?', '¿Qué dato te falta?', '¿Qué entregas hoy?'],
    pistas: ['Piensa en qué hace cada uno, no en cómo se llama.', 'Un mes de diferencia puede significar un reemplazo o un olvido.', 'Quien dispensa no escoge entre dos fórmulas válidas.'],
    solucion: [
      '**Una duplicidad.** Los dos frenan el mismo sistema, y la guía KDIGO pide evitar la combinación [7].',
      '**La intención.** Falta saber si el enalapril reemplaza al losartán o si el segundo médico no sabía del primero. También preguntas por el último potasio y la última creatinina.',
      '**No entregas los dos.** Llamas a quien formuló y esperas la respuesta. Si no contestan, dejas la nota, el teléfono y un plazo de hoy mismo, y le explicas a Rosalba por qué no debe tomar ambos.',
    ],
  },
  caso: {
    titulo: 'Un favor de vecinos', objetivo: 4,
    contexto: 'Hernando, de 54 años, toma amlodipino. Hoy marcó 158 sobre 94 en tu mostrador, repetida y bien tomada. Un amigo le dijo que con dos tabletas en vez de una se le arregla. No tiene dolor de pecho, dificultad para hablar ni falta de aire.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le dices que pruebe con dos tabletas y vuelva en una semana.', correcta: false, retro: 'Cambiar la dosis no te corresponde, y sin saber si se toma la primera puede ser innecesario.' },
      { texto: 'Preguntas cómo la toma, anotas las cifras y pides su cita pronto.', correcta: true, retro: 'Le das a su médico el dato que le falta: las cifras y si el tratamiento se está cumpliendo.' },
      { texto: 'Le vendes la caja, porque es normal que suba con el estrés.', correcta: false, retro: 'Dos lecturas altas bien tomadas merecen una respuesta, no una excusa.' },
      { texto: 'Lo mandas a urgencias, porque pasó de ciento cuarenta.', correcta: false, retro: 'Sin síntomas de alarma y con esas cifras necesita una cita pronta. Urgencias se reserva para señales de daño agudo.' },
    ],
  },
  errores: [
    { error: 'Revisar cada fórmula por separado, porque cada una está bien escrita.', correccion: 'Ponlas juntas. Los problemas suelen estar entre una y otra.' },
    { error: 'Escoger tú cuál de dos medicamentos se queda.', correccion: 'Consulta a quien formuló. Es lo que pide el Decreto 780 [8].' },
    { error: 'Creer que quien tuvo una complicación no se tomaba los medicamentos.', correccion: 'A veces falla el tratamiento aunque la persona cumpla. Pregunta antes de culpar.' },
    { error: 'Usar un promedio como promesa para una persona.', correccion: 'Di que puede ayudar y qué se va a medir para saberlo.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra tres factores modificables que pesan mucho en la enfermedad cardiovascular.', respuesta: 'La presión sistólica alta, la alimentación y el colesterol LDL alto. El aire contaminado también está entre los primeros.' },
    { objetivo: 2, pregunta: '¿Qué mejoró cuando un farmacéutico revisaba los medicamentos?', respuesta: 'Más personas lograron controlar la presión, el azúcar y el colesterol. El tamaño del efecto cambió mucho entre estudios.' },
    { objetivo: 3, pregunta: '¿Por qué no se suman enalapril y losartán?', respuesta: 'Porque frenan el mismo sistema. La guía KDIGO pide evitar esa combinación, y ese tipo de medicamentos puede subir el potasio.' },
    { objetivo: 4, pregunta: 'Encuentras un posible error en una fórmula. ¿Qué va primero, entregar o llamar?', respuesta: 'Llamar. La entrega espera hasta aclararlo con quien formuló.' },
  ],
  resumen: [
    'La enfermedad cardiovascular se forma en años y **buena parte de su carga se relaciona con factores que se pueden cambiar**.',
    'La farmacia es uno de los pocos lugares donde **todas las fórmulas se ven juntas**.',
    'La revisión de medicamentos **ayuda a lograr el control**, con efectos que varían entre lugares.',
    'Enalapril con losartán es una **duplicidad**: se consulta antes de entregar.',
    'Tú detectas, explicas, informas y registras. **La dosis y el cambio los decide medicina.**',
  ],
  referencias: [gbd, revisiones, secure, maicao, rehopeCualitativo, colaborativa, awdishu, decreto780],
  keywords: ['farmacología cardiovascular', 'rol del químico farmacéutico', 'revisión de la medicación', 'riesgo cardiovascular en Colombia', 'duplicidad terapéutica', 'enalapril y losartán', 'atención farmacéutica'],
};
