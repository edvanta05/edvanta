/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026, Michos 2026, Khan 2024,
 *     Mittal 2024, Rico-Fontalvo 2023 (consenso colombiano) y Gaba 2020 (caso e
 *     imágenes).
 *   Solo el resumen: Lapi 2013.
 *
 * NO se pudo abrir la guía ESC de 2026. No se citan normas ni plazos colombianos
 * de farmacovigilancia: la clase pide usar el canal de cada institución.
 *
 * Diferencias entre fuentes. Con potasio de 5,5 a 5,9, Michos baja un escalón el
 * antagonista de la aldosterona y lo suspende desde 6,0. Aquí el médico lo
 * suspende unos días con 5,9 porque el riñón está empeorando: es una decisión
 * clínica del caso y así se explica. Lapi es observacional: vio más daño renal
 * con la combinación de tres (diurético, IECA o ARA-II y antiinflamatorio) y no
 * con la de dos; no incluyó sacubitrilo con valsartán.
 *
 * El caso es ficticio. Cálculos propios: 2,1 − 1,5 = 0,6; 0,6 ÷ 1,5 = 40 %.
 * CKD-EPI 2021, hombre de 68 años: creatinina 1,5 → 50; 2,1 → 34; 1,6 → 47.
 * Diclofenaco 50 mg cada 8 horas por 9 días: 27 tabletas. Peso 74,6 − 73,2 = 1,4.
 */
import { CRACIUN, GABA, KHAN, LAPI, MICHOS, MITTAL, RICO } from './fuentes.mjs';

export default {
  titulo: 'Caso: hiperpotasemia y creatinina en ascenso en un paciente con FEVI reducida en Cali',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Cerramos la unidad con un caso completo. Hay dos números que suben, una hija asustada y un hombre que quiere bailar. Vas a acompañarlos desde el mostrador hasta la pista.' },
  objetivo: 'El objetivo de esta clase es que integres lo aprendido en la unidad: reconocer una urgencia, encontrar la causa, ajustar lo necesario sin desmontar el tratamiento y dejar escrito el regreso.',
  gancho: {
    titulo: 'Los zapatos blancos',
    texto: 'Eusebio entra a la farmacia en Cali con una bolsa de tela. Adentro van unos zapatos blancos, recién embetunados. Tiene sesenta y ocho años y baila salsa desde antes de que la salsa tuviera ese nombre. Detrás viene Yamileth, su hija, con otra bolsa. En esa vienen todas las cajas de medicamentos. La vuelca sobre el mostrador. «Se acabó», dice. «Mire estos exámenes. Potasio de 5,9. La creatinina, de 1,5 a 2,1. Las pastillas del corazón le están matando los riñones. Vengo a que me las reciba todas». Eusebio mira los zapatos. «Yo tengo presentación el veintiocho de diciembre», murmura.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre mayor sentado en un balcón consulta su celular; al lado hay un pastillero y un tensiómetro.',
      pie: 'Lo que está sobre la mesa se ve. Lo que se tomó para la rodilla hay que preguntarlo.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/pulso-de-veinte-con-potasio-alto.webp', ancho: 800, alto: 540,
      credito: { fuente: 'Gaba S, Jesrani G, Gupta S, et al. Cureus. 2020;12(8):e9858, figura 1', url: 'https://doi.org/10.7759/cureus.9858', licencia: 'CC BY 3.0', cambios: 'Recorte: solo el trazado.' },
      alt: 'Electrocardiograma con latidos muy separados, casi sin actividad entre uno y otro.',
      pie: 'Un hombre de setenta años, hipertenso, que tomaba telmisartán. Una semana de diclofenaco comprado sin fórmula le subió el potasio a 6,6 y le bajó el pulso a veinte. Se desmayó dos veces [3].',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/ondas-t-picudas-tras-el-tratamiento.webp', ancho: 800, alto: 403,
      credito: { fuente: 'Gaba S, Jesrani G, Gupta S, et al. Cureus. 2020;12(8):e9858, figura 3', url: 'https://doi.org/10.7759/cureus.9858', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma del mismo hombre con latidos más seguidos y ondas altas y puntiagudas.',
      pie: 'El mismo hombre después de las primeras medidas. El pulso ya volvió, pero quedan ondas altas y en punta. Necesitó una diálisis. Días después, su creatinina bajó de 2,9 a 1,6 [3].',
    },
  ],
  activacion: [
    { pregunta: 'Con lo que viste en la unidad, ¿un potasio de 5,9 con la creatinina en ascenso puede esperar al próximo control?', respuesta: 'No. Cada número por separado ya pediría actuar pronto. Juntos significan que el riñón está botando menos potasio y que puede seguir subiendo. Se atiende hoy.' },
    { pregunta: 'Yamileth quiere devolver todas las cajas. ¿Qué le preguntarías antes de contestar?', respuesta: 'Qué cambió en las últimas semanas. Los medicamentos del corazón llevan meses iguales. Algo nuevo tuvo que mover los números.' },
  ],
  objetivos: [
    'Decidir la urgencia de un potasio alto que viene con deterioro del riñón.',
    'Encontrar los desencadenantes que no están en la fórmula.',
    'Justificar qué se suspende, qué se ajusta y qué continúa.',
    'Planear la reintroducción y documentar el evento adverso.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Desencadenante', definicion: 'Lo que rompió un equilibrio que se mantenía. Suele ser lo último que cambió, y a menudo no tiene fórmula.' },
    { icono: 'Layers', termino: 'Triple combinación', definicion: 'Un diurético, un medicamento que abre la salida del filtro del riñón y un antiinflamatorio. Juntos aumentan el riesgo de daño renal [1].' },
    { icono: 'RefreshCw', termino: 'Plan de regreso', definicion: 'Orden, dosis y fechas para volver a dar lo que se suspendió.' },
    { icono: 'FileText', termino: 'Reporte de evento adverso', definicion: 'Relato ordenado de lo que pasó con un medicamento, enviado por el canal de farmacovigilancia de la institución.' },
  ],
  mapa: {
    centro: 'Potasio 5,9 y creatinina 2,1',
    ramas: [
      { titulo: 'Hoy', icono: 'AlertTriangle', nodos: ['Electrocardiograma', 'Repetir el potasio', 'Fuera el desencadenante'] },
      { titulo: 'Se frena', icono: 'Settings', nodos: ['Espironolactona: pausa', 'ARNI: un escalón menos'] },
      { titulo: 'Sigue', icono: 'CheckCircle2', nodos: ['Betabloqueador', 'iSGLT2, si no está seco'] },
      { titulo: 'Regresa', icono: 'RefreshCw', nodos: ['Un cambio por vez', 'Laboratorio en cada paso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero la persona, después las cajas',
      parrafos: [
        'Yamileth espera que recibas la bolsa. Tú le ofreces una silla a Eusebio.',
        'Antes de discutir causas hay que saber si hay tiempo. Le preguntas por debilidad en las piernas, palpitaciones, desmayos. Ninguno, aunque anda «sin son» desde el lunes. Le mides la presión: ciento dos sobre sesenta y cuatro. El pulso, cincuenta y ocho, parejo. No tiene vómito ni diarrea, y orina, dice, «menos que antes».',
        'Ahora los exámenes, que son de esta mañana. La creatinina subió seis décimas sobre 1,5. Es un **cuarenta por ciento**. Su filtración pasó de unos cincuenta a unos treinta y cuatro. Y el potasio está en 5,9.',
        'Un 5,9 aislado, en alguien estable, se podría manejar con un ajuste y un control en pocos días. Aquí no. El riñón es la salida del potasio, y esa salida **se está cerrando**. Mañana el número puede ser otro. Le explicas a Yamileth que su papá necesita un electrocardiograma y otra muestra hoy mismo [2]. «¿Tan grave es?», pregunta. «Lo bastante para ir ya», le dices. «Y a tiempo para que salga bien».',
      ],
    },
    {
      titulo: 'Lo que no venía en la bolsa',
      parrafos: [
        'Mientras ella llama un taxi, revisas las cajas. Sacubitrilo con valsartán de cuarenta y nueve con cincuenta y uno. Bisoprolol de cinco. Espironolactona de veinticinco. Dapagliflozina de diez. Furosemida de veinte. Todas llevan seis meses en la misma dosis. Hace cuarenta días el potasio era de 4,6.',
        'Entonces no fueron ellas solas. Algo más entró a la pista.',
        '«¿Qué hay de nuevo en este mes?», preguntas. Yamileth responde primero. Ella le compró una sal especial, **sal para el corazón**, porque quería cuidarlo. La busca en el celular y te muestra la foto. El primer ingrediente es cloruro de potasio. Se tapa la boca con la mano.',
        'Eusebio espera a que ella salga a buscar el taxi. Se inclina sobre el mostrador. «Lo mío es peor», susurra. Los ensayos para la Feria le inflamaron la rodilla. Un compañero le pasó diclofenaco de cincuenta. Se ha tomado tres al día durante nueve días. «No le diga a la niña».',
        'Ahí está. El antiinflamatorio encoge la entrada de sangre al filtro del riñón, justo cuando el sacubitrilo con valsartán le tiene abierta la salida. Con un diurético encima, el filtro se queda sin fuerza. En un estudio con casi medio millón de personas hipertensas, ese trío aumentó el daño renal en un **treinta y uno por ciento**. En los primeros treinta días, el aumento fue de ochenta y dos por ciento [1].',
      ],
    },
    {
      titulo: 'La bolsa que no se devuelve',
      parrafos: [
        'Yamileth vuelve. Tienes dos minutos y una decisión delicada. Le dices a Eusebio, mirándolo a los ojos, que el médico tiene que saber lo de la rodilla. Él cierra los ojos y se lo cuenta. Ella no grita. Se sienta en la silla que quedó libre y le dice: «Papá, por Dios».',
        'Después vuelve a la bolsa. «Pero igual se las quito todas, ¿no?». Es la pregunta de toda la unidad. Le contestas con lo que ella vio. Hace un año él no podía subir al segundo piso. Hoy ensaya. Eso lo hicieron esas cajas.',
        'Quitarlas todas parece prudente y puede hacer que el corazón empeore [4]. Lo que se quita hoy, sin preguntarle a nadie, es la sal y el diclofenaco. **Lo demás lo decide el médico, una por una**, con el examen en la mano.',
        'Le escribes una nota para que la lleve. Van los dos exámenes con fechas, la presión, el pulso, las cinco cajas con sus dosis y los dos productos sin fórmula. Al final pones dos preguntas: qué se suspende hoy y cuándo se vuelve a revisar. Llamas a urgencias y avisas que va en camino.',
      ],
    },
    {
      titulo: 'Una por una',
      parrafos: [
        'El electrocardiograma sale sin cambios. La segunda muestra confirma 5,9. El médico de turno te devuelve la llamada, y repasan la lista juntos.',
        'La **espironolactona** se suspende por unos días. Con 5,9 y el riñón estable quizá habría bastado con la mitad, porque el límite para parar suele ser 6,0 [5]. Pero el riñón no está estable, y el médico prefiere no esperar a que lo cruce.',
        'El **sacubitrilo con valsartán** baja un escalón. Un consenso propone ajustarlo cuando la creatinina sube más de treinta por ciento, y suspenderlo desde cincuenta [6]. Eusebio va en cuarenta.',
        'El **bisoprolol** y la **dapagliflozina** siguen. Ninguno es responsable del potasio, y él come y bebe normal. La **furosemida** también sigue: el diclofenaco le hizo retener líquido, pesa un kilo y medio de más y ayuda a botar potasio.',
        'Lo dejan en observación esa noche y repiten el potasio. Al otro día, 5,4. A las cuarenta y ocho horas, 5,1. No hizo falta un quelante. Cuando se quita la causa, a veces el cuerpo hace el resto.',
      ],
    },
    {
      titulo: 'El camino de vuelta',
      parrafos: [
        'Aquí es donde muchos casos terminan mal, y no por el potasio. Terminan mal porque nadie vuelve a encender lo que se apagó.',
        'Tú llevas la cuenta. A los diez días, el potasio está en 4,7 y la creatinina en 1,6. El médico devuelve primero el sacubitrilo con valsartán a su dosis anterior. Una semana después hay otro laboratorio, y sigue igual. Entonces regresa la espironolactona, con doce y medio, porque el potasio ya está por debajo de 5,5 y el riñón se recuperó [5]. A la semana marca 4,9. **Se movió una sola cosa cada vez**, y cada una con su examen.',
        'Queda la rodilla, que fue donde empezó todo. Decirle «no tome nada» lo devuelve al compañero del diclofenaco. Lo ven en ortopedia y en fisioterapia. Le formulan otro analgésico y una rodillera. En su teléfono queda una nota: nada de antiinflamatorios por boca, aunque los regale un amigo.',
        'También haces el reporte. Escribes qué tomó, cuánto tiempo, qué cambió en los exámenes, qué se hizo y cómo terminó. Lo mandas por el canal de farmacovigilancia de tu institución. El consenso colombiano pone los antiinflamatorios y los suplementos de potasio entre lo que más empuja este problema [7]. Cada reporte ayuda a que se note.',
      ],
    },
    {
      titulo: 'El veintiocho',
      parrafos: [
        'El veintiocho de diciembre, Eusebio está en la tarima. Yamileth te manda un video. La fisioterapeuta le permitió una canción. El médico, con los exámenes en orden, dijo que bueno. El ejercicio con acompañamiento también es parte del tratamiento [4], y nadie dijo que tuviera que ser en una caminadora.',
        'Esperabas un número de esos que sacan chispas. Suena un bolero. Eusebio casi no levanta los pies. Gira despacio, con una mano en la espalda de su pareja y la otra en el aire, y la gente se para igual.',
        'Debajo del video hay un audio de él. «Dígale a la doctora de las cajas», grita sobre la música, sin saber si eres doctora, doctor o qué. «Dígale que la salsa rápida la dejé para marzo, que me toca control el catorce».',
        'Y al fondo se oye a Yamileth: «Y dile que la sal la boté, papá».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Cuatro empujones en la misma dirección',
      alt: 'El diclofenaco, la sal de potasio, la espironolactona y el sacubitrilo con valsartán se suman: entra más potasio y sale menos.',
      origen: 'Un equilibrio que llevaba seis meses estable',
      nodos: [
        { icono: 'Flame', titulo: 'Diclofenaco', efecto: 'Nuevo', texto: 'Llega menos sangre al filtro. Se retienen agua, sal y potasio.', tono: 'alto' },
        { icono: 'Package', titulo: 'Sal de potasio', efecto: 'Nueva', texto: 'Entra más potasio con cada comida.', tono: 'alto' },
        { icono: 'Pill', titulo: 'Espironolactona', efecto: 'De siempre', texto: 'Hace que el riñón guarde potasio.', tono: 'normal' },
        { icono: 'Route', titulo: 'Sacubitrilo con valsartán', efecto: 'De siempre', texto: 'Abre la salida del filtro y frena la aldosterona.', tono: 'normal' },
      ],
      resultado: 'Los dos de siempre protegen el corazón. Los dos nuevos no hacían falta. Se empieza por ellos.',
      nota: 'El estudio de la triple combinación incluyó IECA y ARA-II. El sacubitrilo con valsartán contiene un ARA-II, así que el razonamiento es el mismo.',
      fuente: 'referencias 1, 4 y 7.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué se decidió con cada caja',
      alt: 'Se eliminan la sal y el diclofenaco, se pausa la espironolactona, baja el sacubitrilo con valsartán y los demás continúan.',
      columnas: ['Producto', 'Ese día', 'Por qué', 'Regreso'],
      filas: [
        ['Diclofenaco, 50 mg cada 8 horas', 'Fuera', 'Daña el filtro y retiene potasio', 'Ninguno'],
        ['Sal con cloruro de potasio', 'Fuera', 'Suma potasio en cada comida', 'Ninguno'],
        ['Espironolactona, 25 mg', 'Pausa', 'Potasio de 5,9 con riñón empeorando', '12,5 mg, tras dos controles buenos'],
        ['Sacubitrilo con valsartán, 49/51 mg', 'Baja a 24/26 mg', 'Creatinina 40 % más alta', '49/51 mg a los diez días'],
        ['Bisoprolol, 5 mg', 'Sigue', 'Pulso de 58 sin síntomas', 'No aplica'],
        ['Dapagliflozina, 10 mg', 'Sigue', 'Come y bebe bien; no sube el potasio', 'No aplica'],
        ['Furosemida, 20 mg', 'Sigue', 'Retuvo líquido con el diclofenaco', 'Se revisa con el peso'],
      ],
      nota: 'Son las decisiones del médico en este caso ficticio. Si Eusebio tuviera vómito o estuviera seco, la furosemida y la dapagliflozina también se habrían pausado.',
      fuente: 'elaborada con las referencias 4, 5 y 6.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Treinta días de Eusebio',
      alt: 'El potasio baja de 5,9 a 4,7 en diez días al quitar la causa, y el tratamiento regresa paso a paso con un laboratorio en cada uno.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Potasio 5,9 y creatinina 2,1', texto: 'Electrocardiograma, segunda muestra y fuera los dos productos nuevos.', tono: 'alto' },
        { cuando: 'Día 3', titulo: 'Potasio 5,1', texto: 'Sale a la casa con una hoja de cambios.', tono: 'alerta' },
        { cuando: 'Día 10', titulo: 'Potasio 4,7 y creatinina 1,6', texto: 'El sacubitrilo con valsartán vuelve a su dosis.', tono: 'normal' },
        { cuando: 'Día 17', titulo: 'Examen sin cambios', texto: 'Regresa la espironolactona, con 12,5 mg.', tono: 'normal' },
        { cuando: 'Día 24', titulo: 'Potasio 4,9', texto: 'Las cuatro familias están de vuelta.', tono: 'bien' },
        { cuando: 'Día 30', titulo: 'Reporte cerrado', texto: 'Se anota cómo terminó y se programa el control mensual.', tono: 'bien' },
      ],
      nota: 'Caso ficticio. Los tiempos reales los define quien formula, según cada resultado.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Pregunta sin la familia, y sin regaño',
      texto: 'Mucha gente esconde lo que toma por miedo a que la regañen. Una pregunta en voz baja, a solas, vale más que diez en público.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Antes de saber la causa, ¿por qué el caso de Eusebio no puede esperar unos días?',
      opciones: [
        { texto: 'Porque a esa edad cualquier potasio por encima de cinco es una urgencia.', correcta: false, retro: 'La edad sola no lo decide. Un 5,2 estable se vigila. Lo que apura es la combinación.' },
        { texto: 'Porque el riñón, que elimina el potasio, también está empeorando.', correcta: true, retro: 'Correcto. Un 5,9 con creatinina 40 % más alta puede ser mucho más mañana. Necesita electrocardiograma y otra muestra hoy.' },
        { texto: 'Porque con la presión en ciento dos puede desmayarse en cualquier momento.', correcta: false, retro: 'Con insuficiencia cardíaca, 102 sin mareo es una presión aceptable. No es ese el dato que apura.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál pregunta tiene más probabilidad de descubrir un desencadenante?',
      opciones: [
        { texto: '«¿Está tomando los medicamentos tal como se los formularon?».', correcta: false, retro: 'Sirve para la adherencia. Pero quien toma algo sin fórmula puede responder que sí con toda sinceridad.' },
        { texto: '«¿Tiene alguna otra enfermedad que yo deba saber hoy?».', correcta: false, retro: 'Es útil para la historia. No nombra lo que cambió en las últimas semanas.' },
        { texto: '«¿Qué ha tomado o cambiado este mes, aunque no sea de fórmula?».', correcta: true, retro: 'Así es. Señala un tiempo y abre la puerta a lo que nadie considera medicamento: sales, polvos, pastillas prestadas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Día diez: potasio de 4,7 y creatinina de 1,6. El médico quiere volver a la dosis de siempre. ¿Qué propones?',
      opciones: [
        { texto: 'Devolver un medicamento, medir a la semana, y después devolver el otro.', correcta: true, retro: 'Correcto. Si el potasio vuelve a subir, sabrás cuál fue. Y ninguno se queda olvidado.' },
        { texto: 'Devolver los dos hoy mismo, ya que los dos números están normales.', correcta: false, retro: 'Los dos suben el potasio. Si algo sale mal, no sabrás cuál lo hizo, y el salto será mayor.' },
        { texto: 'Dejar fuera la espironolactona, porque ya dio problemas una vez.', correcta: false, retro: 'El problema lo trajeron la sal y el diclofenaco. Sin ellos, merece otra oportunidad con dosis baja.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira el diclofenaco con otros ojos', texto: 'Abre la ficha y busca tres advertencias: corazón, riñón y presión. Piensa cómo se las explicarías a Eusebio.', boton: 'Ver diclofenaco', ruta: '/vademecum/diclofenaco' },
    { titulo: 'Practica la farmacovigilancia', texto: 'Un buen reporte tiene orden. Comprueba lo que sabes sobre causalidad, gravedad y seguimiento.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'Cómo se arma la nota de Eusebio',
    enunciado: 'Tienes cinco minutos antes del taxi. Quien lo reciba en urgencias no conoce a Eusebio. ¿Qué va en la nota y en qué orden?',
    pasos: [
      { titulo: 'El motivo, en una línea', accion: '«Hombre de 68 años, fracción de eyección de 30 %. Potasio 5,9 y creatinina de 1,5 a 2,1 en cuarenta días».', porque: 'Quien lee sabe de inmediato qué es lo urgente.' },
      { titulo: 'El cálculo', accion: '«Aumento de 40 %. Filtración estimada: de 50 a 34».', porque: 'Evita que alguien piense que 2,1 es su valor de siempre.' },
      { titulo: 'Lo nuevo', accion: '«Diclofenaco 50 mg cada 8 horas por 9 días. Sal con cloruro de potasio hace un mes».', porque: 'Es la información que no está en ninguna historia, y cambia el tratamiento.' },
      { titulo: 'Lo de siempre', accion: 'Las cinco cajas, con dosis y con la hora de la última toma.', porque: 'Con eso se decide medicamento por medicamento.' },
      { titulo: 'Lo que encontraste', accion: '«Presión 102 sobre 64, pulso 58 regular, sin vómito ni diarrea, orina menos. Peso: 74,6; usual, 73,2».', porque: 'Dice que no está seco. Eso orienta qué hacer con el diurético.' },
      { titulo: 'Las preguntas', accion: '«¿Qué se suspende hoy? ¿Qué se ajusta? ¿Cuándo se repiten los exámenes y quién los revisa?».', porque: 'La respuesta es el plan de regreso, y empieza aquí.' },
    ],
    conclusion: 'Seis líneas. Ninguna dice «suspender todo». La última pregunta es la que salva el tratamiento.',
  },
  practica: {
    titulo: 'El reporte que faltaba',
    objetivo: [2, 4],
    enunciado: 'Te toca escribir el reporte del evento de Eusebio para farmacovigilancia. Usa los datos del caso: diclofenaco de 50 mg cada 8 horas por 9 días; potasio de 4,6 a 5,9; creatinina de 1,5 a 2,1; suspensión del diclofenaco y de la sal; potasio de 4,7 y creatinina de 1,6 al día diez.',
    preguntas: ['¿Cuál es el medicamento sospechoso principal y cuáles son los que contribuyeron?', '¿Qué datos apoyan que el diclofenaco tuvo que ver?', '¿Qué otra explicación tienes que dejar escrita?'],
    pistas: ['Piensa en qué empezó antes de que cambiaran los exámenes.', 'Mira qué pasó al suspenderlo.', 'No fue lo único que se retiró ese día.'],
    solucion: [
      'Sospechoso principal: diclofenaco. Contribuyeron la espironolactona y el sacubitrilo con valsartán. La sal de potasio se reporta como producto concomitante.',
      'El tiempo: nueve días de uso antes del examen. La mejoría al retirarlo. Y que el efecto es conocido: hay casos publicados casi iguales [3].',
      'Que la sal también se retiró el mismo día, así que no se puede separar cuánto puso cada uno. Eso no debilita el reporte. Lo hace honesto.',
      'Anota la gravedad: necesitó una noche de observación. Y el desenlace: se recuperó, con creatinina de 1,6.',
      'Se envía por el canal de farmacovigilancia de tu institución, sin el nombre completo ni datos que lo identifiquen de más.',
    ],
  },
  caso: {
    titulo: 'Dos meses después, el mismo mostrador',
    objetivo: [1, 3],
    contexto: 'Eusebio vuelve en febrero. Toma otra vez las cuatro familias, con espironolactona de 12,5 mg. Hoy trae un examen de rutina: potasio de 5,3 y creatinina de 1,6, igual que en diciembre. No tiene síntomas. No toma antiinflamatorios y no volvió a usar la sal. Yamileth ya viene abriendo la bolsa.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que vayan a urgencias otra vez, porque ya sabemos cómo puede terminar.', correcta: false, retro: 'No es la misma situación. El potasio es más bajo, el riñón está estable y no hay un desencadenante.' },
      { texto: 'Que suspenda la espironolactona definitivamente, porque es la segunda vez.', correcta: false, retro: 'Con 5,3 no hay que suspenderla. Se mantiene, no se sube, y se vigila [2].' },
      { texto: 'Que siga igual, repita el potasio pronto y revisemos qué más puede subirlo.', correcta: true, retro: 'Correcto. Hasta 5,5 se mantiene y se vigila [2]. Avisas a su médico y dejas la fecha del próximo examen. Si llegara a 5,5, se ajusta.' },
      { texto: 'Que baje el sacubitrilo con valsartán a la mitad, para prevenir otra crisis.', correcta: false, retro: 'No hay una razón para hacerlo. La creatinina no se ha movido y el potasio está en rango de vigilancia.' },
    ],
  },
  errores: [
    { error: 'Culpar a los medicamentos que llevan meses en la misma dosis.', correccion: 'Si algo cambió de pronto, busca qué entró de pronto. Pregunta por lo que no tiene fórmula.' },
    { error: 'Recibir la bolsa y suspender todo para dar tranquilidad.', correccion: 'Se retira el desencadenante y se decide uno por uno. Quitar todo puede empeorar el corazón [4].' },
    { error: 'Dar el alta sin fecha para reiniciar la espironolactona.', correccion: 'La pausa sin fecha se vuelve definitiva. Escribe qué valor permite volver y cuándo se mide.' },
    { error: 'Prohibir el diclofenaco y no ofrecer nada para el dolor.', correccion: 'El dolor busca salida. Consigue una valoración y una alternativa antes de que otro amigo le regale pastillas.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Potasio de 5,9 y creatinina 40 % más alta. ¿Cuándo se atiende y qué se pide?', respuesta: 'El mismo día. Electrocardiograma y repetición del potasio y la creatinina, con la lista completa de lo que toma.' },
    { objetivo: 2, pregunta: '¿Qué dos productos sin fórmula rompieron el equilibrio de Eusebio?', respuesta: 'El diclofenaco, que redujo la sangre que llega al filtro del riñón, y la sal sustituta con cloruro de potasio.' },
    { objetivo: 3, pregunta: '¿Por qué siguieron el bisoprolol y la dapagliflozina?', respuesta: 'Porque no eran la causa del potasio alto, protegen el corazón y él no estaba deshidratado ni con el pulso lento con síntomas.' },
    { objetivo: 4, pregunta: '¿En qué orden regresó el tratamiento?', respuesta: 'Primero el sacubitrilo con valsartán a su dosis y, tras otro laboratorio, la espironolactona en dosis baja. Un cambio por vez.' },
    { objetivo: 4, pregunta: '¿Qué lleva un buen reporte de evento adverso?', respuesta: 'El medicamento y la dosis, cuánto tiempo se usó, qué cambió, qué se hizo, cómo terminó y qué otras explicaciones existen.' },
  ],
  resumen: [
    'Potasio alto con riñón empeorando se atiende hoy, aunque la persona se sienta bien.',
    'La causa suele ser lo nuevo y lo que no tiene fórmula: un antiinflamatorio, una sal, un suplemento [1,7].',
    'Se retira el desencadenante y se decide medicamento por medicamento. Nunca todo a la vez.',
    'Cada pausa lleva fecha de regreso, y se devuelve una cosa cada vez con su examen.',
    'El dolor que empezó todo también necesita tratamiento. Y el evento, un reporte.',
  ],
  referencias: [LAPI, KHAN, GABA, CRACIUN, MICHOS, MITTAL, RICO],
  keywords: ['caso clínico de insuficiencia cardíaca', 'hiperpotasemia', 'creatinina en ascenso', 'diclofenaco e insuficiencia cardíaca', 'sal de potasio', 'espironolactona', 'daño renal agudo', 'farmacovigilancia'],
};
