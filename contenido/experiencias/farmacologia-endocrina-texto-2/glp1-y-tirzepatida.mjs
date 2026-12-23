/**
 * Eduvigis y las personas de la práctica y del caso son ficticias, construidas para estudiar.
 *
 * Texto completo: Min 2025 (farmacocinética e interacciones), Nauck 2022 (tirzepatida), Willard 2020 (señal de la tirzepatida),
 *   Jalleh 2024 (vaciamiento gástrico), Nauck 2021 (agonistas de GLP-1), consenso ADA/EASD 2026. Solo resumen: Lau 2015, Buckley 2018, Gabery 2020, Shigeto 2017,
 *   SELECT, FLOW, SURPASS-CVOT.
 *
 * Cálculos propios, comprobados con un script: con una semivida de 7 días y una dosis semanal, justo antes de cada aplicación queda
 *   una dosis en el cuerpo y justo después, dos. Una dosis extra a los dos días lleva ese máximo a 2,64 dosis (32 % más). A los siete días
 *   de la primera quedan 1,61 y a los catorce, 0,80. Es un modelo de un compartimento con absorción inmediata: sirve para entender,
 *   no para decidir cuándo reiniciar.
 *
 * Diferencias entre fuentes:
 *   Shigeto 2017 discute que la vía del AMP cíclico explique todo el efecto a las concentraciones naturales de la hormona.
 *   Anticoncepción oral con tirzepatida: los estándares de la ADA piden barrera cuatro semanas; la ficha europea que recoge el
 *   vademécum del sitio no pide ajuste. La lectura cuenta las dos.
 */
import { willard, jalleh, min, lau, nauckTirz, consenso, shigeto, gabery, nauckGlp1, adaObesidad, buckley, flow, select, surpassCvot } from './fuentes.mjs';

export default {
  titulo: 'Agonistas del receptor de GLP-1 y agonista dual GIP/GLP-1: semaglutida y tirzepatida',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy vas a ver cómo una hormona que dura dos minutos se convirtió en una inyección que dura una semana. Es una de las obras de ingeniería más bonitas de la farmacología. Y tiene una consecuencia que casi no se conversa: cuando algo dura una semana, un error también dura una semana.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar cómo están hechas la semaglutida y la tirzepatida, qué señal encienden, por qué dan náuseas, y que sepas orientar a quien se aplicó una dosis de más.',
  gancho: {
    titulo: 'El lunes que parecía domingo',
    texto: 'Eduvigis tiene sesenta y tres años y teje ruanas en Guatavita. Se aplica semaglutida todos los lunes, desde hace cinco meses, para la diabetes. Esta semana el lunes fue festivo. Se la puso temprano, vio la misa por televisión y juraría que era domingo. El miércoles encontró la caja en la nevera, pensó que se le había olvidado y se la aplicó otra vez. Hoy es jueves. Llama a la farmacia con un hilo de voz. «Desde anoche no me para nada en el estómago, ni el agua. ¿Esto a qué hora se me pasa?». ¿Qué le contestas? Cuidado, porque la respuesta no se mide en horas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos mujeres miran juntas una tableta; al lado hay un pastillero y una libreta.',
      pie: 'Un calendario compartido, en papel o en el celular, evita muchas dosis repetidas.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/cadenas-de-glp1-gip-y-tirzepatida.webp', ancho: 784, alto: 575,
      credito: { fuente: 'Nauck MA, D‘Alessio DA. Cardiovasc Diabetol. 2022;21:169, figura 1', url: 'https://doi.org/10.1186/s12933-022-01604-7', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cadenas de aminoácidos dibujadas como collares de cuentas: GLP-1, GIP, exenatida y tirzepatida. En las dos hormonas naturales una flecha marca dónde corta la enzima. A la tirzepatida le cuelga una cadena de grasa.',
      pie: 'Cuatro cadenas, cuenta por cuenta. En las hormonas naturales, la flecha señala el corte de la enzima DPP-4, cerca del comienzo. La tirzepatida tiene cambiada esa zona y lleva colgada una grasa larga que se agarra de la albúmina. Los colores indican de qué hormona viene cada pedazo. Los nombres están en inglés.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/contenido-gastrico-retenido-en-endoscopia.webp', ancho: 750, alto: 440,
      credito: { fuente: 'Jalleh RJ, Plummer MP, Marathe CS, et al. J Clin Endocrinol Metab. 2024;110(1):1–15, figura 4', url: 'https://doi.org/10.1210/clinem/dgae719', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra la parte A. Se convirtió a formato web.' },
      alt: 'Barras de seis estudios de endoscopia. En todos, quienes usaban un agonista de GLP-1 tenían con más frecuencia comida retenida en el estómago que quienes no lo usaban.',
      pie: 'Seis estudios de personas a las que les hicieron una endoscopia. Las barras azules son quienes usaban un agonista de GLP-1; las grises, quienes no. Cuanto más alta la barra, más veces quedaba comida en el estómago, a pesar del ayuno. Al juntarlos, fue unas tres veces más probable. Los estudios miran hacia atrás, y los dos grupos no eran iguales.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si una hormona dura dos minutos, ¿qué le cambiarías para que durara una semana?',
      respuesta: 'Dos cosas: que la tijera no la reconozca y que tenga a qué agarrarse para no salir. Eso fue lo que hicieron.',
    },
    {
      pregunta: 'Antes de leer: si la semivida es de una semana, ¿cuánto queda de una dosis a los siete días?',
      respuesta: 'La mitad. Guarda ese número. Con él vas a poder responderle a Eduvigis.',
    },
  ],
  objetivos: [
    'Explicar los cambios químicos que alargaron la vida del GLP-1.',
    'Describir la señal que encienden en la célula beta y qué distingue a la tirzepatida.',
    'Relacionar el estómago y el cerebro con las náuseas y la saciedad.',
    'Calcular con la semivida lo que queda en el cuerpo tras una dosis de más.',
    'Orientar las situaciones que necesitan atención el mismo día.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Incretina', definicion: 'Hormona del intestino que ayuda a liberar insulina después de comer. Las dos principales son el GLP-1 y el GIP.' },
    { icono: 'Magnet', termino: 'Albúmina', definicion: 'La proteína más abundante de la sangre. Lo que se agarra de ella tarda en salir.' },
    { icono: 'Clock', termino: 'Estado estable', definicion: 'El punto en que cada semana entra lo mismo que sale. Con una semivida de siete días, a las cuatro semanas ya casi se llega.' },
    { icono: 'Split', termino: 'Agonista sesgado', definicion: 'El que enciende con más fuerza una de las señales del receptor y deja otra a media marcha [1].' },
    { icono: 'Gauge', termino: 'Taquifilaxia', definicion: 'Un efecto que se debilita cuando el estímulo no para. Le ocurre al freno del estómago [2].' },
  ],
  mapa: {
    centro: 'Una hormona rediseñada',
    ramas: [
      { titulo: 'Ingeniería', icono: 'Wrench', nodos: ['Esquiva la tijera', 'Cadena de grasa', 'Albúmina'] },
      { titulo: 'Señal', icono: 'Zap', nodos: ['AMP cíclico', 'Con glucosa alta', 'GIP y GLP-1'] },
      { titulo: 'Más allá', icono: 'Network', nodos: ['Cerebro', 'Estómago', 'Riñón y corazón'] },
      { titulo: 'Tiempo', icono: 'CalendarClock', nodos: ['Siete días', 'Se acumula', 'El error también dura'] },
    ],
  },
  secciones: [
    {
      titulo: 'De dos minutos a siete días',
      parrafos: [
        'El GLP-1 natural dura unos **dos minutos** en la sangre [3]. Con eso no se puede hacer un medicamento, a menos que quieras vivir con un suero puesto.',
        'Había dos problemas. El primero: una enzima lo corta cerca del comienzo de la cadena. El segundo: es tan pequeño que el riñón lo deja salir.',
        'Para el primero, cambiaron una sola pieza. En la semaglutida, el segundo eslabón es un aminoácido que la enzima no reconoce. Es como cambiar la chapa: la llave vieja ya no entra.',
        'Para el segundo, le colgaron una **cadena de grasa**. Esa grasa se agarra de la albúmina, que es grande y no se va por el riñón. La semaglutida viaja así, de pasajera, durante días [4]. La mitad tarda en irse casi una semana [3].',
        'La **tirzepatida** usa el mismo truco, con una cadena parecida. Su semivida es de unos cinco días. Pero la molécula parte de otro plano: se construyó sobre la cadena del GIP, y se le agregaron piezas para que también encajara en el receptor de GLP-1 [5].',
        'Al final, ninguna de las dos necesita al hígado para salir. El cuerpo las corta en pedazos, como a la proteína de la comida [3].',
      ],
    },
    {
      titulo: 'Qué pasa cuando tocan la puerta',
      parrafos: [
        'La molécula llega a la célula beta y se une a su receptor. Adentro sube un mensajero llamado **AMP cíclico**. Ese mensajero prepara la salida de la insulina: acerca los paquetes a la membrana y facilita que entre calcio.',
        'Fíjate en la palabra «prepara». Si no hay glucosa, el calcio casi no entra y los paquetes se quedan ahí. Por eso, solas, rara vez bajan el azúcar de más [6].',
        'Un matiz de honestidad. Buena parte de lo que se sabe de ese mensajero salió de laboratorios con dosis altas. A las concentraciones naturales de la hormona, parece que también participa otra vía [7].',
        '¿Y qué hace distinta a la tirzepatida? Dos cosas. Se une mejor al receptor de GIP que al de GLP-1. Y en el de GLP-1 enciende el mensajero, pero casi no llama a la proteína que **retira el receptor** de la superficie. La puerta queda más tiempo disponible [1]. Es una explicación posible de su potencia. Todavía se estudia cuánto pesa en las personas.',
      ],
    },
    {
      titulo: 'Por qué se quita el hambre, y por qué da náusea',
      parrafos: [
        'La insulina explica el azúcar. El peso se explica en otro lado: en el **cerebro**.',
        'En roedores, la semaglutida no atraviesa la barrera que protege el cerebro. Entra por unas ventanas que esa barrera deja abiertas, y llega a las zonas que deciden cuándo parar de comer [8]. La persona no lucha contra el hambre. Le llega antes la señal de «ya».',
        'En esa misma vecindad están los centros de la **náusea**. Por eso el efecto que se busca y el que molesta nacen tan cerca. La náusea aparece sobre todo al empezar y cuando sube la dosis [9]. Ahí está la razón de ir por escalones: se le da tiempo al sistema para acostumbrarse.',
        'Y está el **estómago**, que se vacía más despacio. Ese freno se va debilitando con las semanas, pero no desaparece del todo [2]. En una endoscopia, quienes usaban estos medicamentos tenían comida retenida unas tres veces más a menudo [2].',
        'De ahí la pregunta que hoy se hace antes de cualquier sedación: «¿Usa una inyección semanal para la diabetes o el peso?». Quien va a operarse **le avisa al equipo de anestesia** con tiempo. Ellos deciden si se suspende, si hace dieta líquida o si le miran el estómago con ecografía.',
      ],
    },
    {
      titulo: 'La cuenta de la semana',
      parrafos: [
        'Vamos con los números que necesita Eduvigis. No te asustes, es dividir por dos.',
        'Cuando te aplicas una dosis cada semana y la semivida es de siete días, más o menos [3], las dosis se van sumando. Queda la mitad de la primera cuando llega la segunda. Después de cuatro o cinco semanas, el cuerpo llega a un equilibrio. Justo antes de cada inyección hay **una dosis** guardada. Justo después, **dos**.',
        'Entonces, un lunes normal, Eduvigis queda con dos. El miércoles ya había bajado a poco más de una y media. Y ese día se puso otra. Quedó con unas **dos y seis décimas**. Es casi un tercio más que su máximo de siempre.',
        'Ahora la pregunta de ella: ¿a qué hora se pasa? A los siete días de la primera inyección todavía tendría más de una dosis y media. Para volver a lo que tenía un domingo cualquiera necesita **unos diez días**, contados desde el miércoles.',
        'Este cálculo es una caricatura, porque supone que todo entra de una vez. Sirve para entender, no para decidir cuándo reinicia. Pero deja una idea firme: aquí no hay un antídoto que la saque. Se cuida a la persona mientras el cuerpo hace su trabajo.',
      ],
    },
    {
      titulo: 'Interacciones raras y beneficios grandes',
      parrafos: [
        'Como no pasan por las enzimas del hígado, casi no chocan con otros medicamentos por esa vía. Chocan por el **estómago**.',
        'El ejemplo que más importa es la anticoncepción en pastillas. Con una sola dosis de tirzepatida, el pico de la hormona anticonceptiva bajó a menos de la mitad. Con semaglutida no se vio ese cambio [3]. Aquí las fuentes no coinciden. Los estándares americanos piden un método de barrera durante cuatro semanas, al iniciar y en cada aumento [10]. La ficha europea, que recoge nuestro vademécum, no pide ajustes. Ante la duda, se habla del respaldo antes de la primera dosis.',
        'La semaglutida en tableta tiene su propia rareza. Se absorbe **en el estómago**, justo donde se apoya la tableta, gracias a un acompañante que la protege del ácido [11]. Por eso pide ayuno y poca agua. Y si la persona toma levotiroxina, esta puede quedarle más alta, y conviene revisar la tiroides [3].',
        'Del otro lado están los beneficios. En personas con diabetes y enfermedad renal, la semaglutida bajó cerca de una cuarta parte los eventos graves del riñón [12]. En personas con enfermedad del corazón y exceso de peso, sin diabetes, redujo el conjunto de infartos, derrames y muertes cardiovasculares [13].',
        'La tirzepatida se comparó con dulaglutida, que ya protegía el corazón, y no fue inferior. Tampoco demostró ser superior [14].',
        'No se usan en quien tiene o tuvo en su familia un **cáncer medular de tiroides** [6]. Y un dolor fuerte en la parte alta del abdomen obliga a consultar: puede ser la vesícula o el páncreas.',
      ],
    },
    {
      titulo: 'Lo que le dijiste el jueves',
      parrafos: [
        'Vuelve al teléfono. Eduvigis pregunta a qué hora se le pasa.',
        'No le prometes una hora. Le preguntas. ¿Ha orinado hoy? «Una vez, poquito y oscuro». ¿Qué más toma? Metformina y losartán. ¿Le duele la barriga, tiene fiebre, está mareada? Al pararse, sí.',
        'Ahí está el peligro de verdad. La dosis de más no la va a tumbar sola. La puede tumbar **la deshidratación**. Con el riñón seco, la metformina se acumula y el losartán pesa más. El consenso pide vigilar el riñón cuando hay síntomas digestivos fuertes [6].',
        'Le hablas claro: «Doña Eduvigis, esto le puede durar varios días, no unas horas. Hoy la tienen que ver, porque no está reteniendo líquido. Lleve la caja, la lista de medicamentos y diga que se puso dos dosis, el lunes y el miércoles». Le pides el teléfono de su hijo y lo llamas también.',
        'Le pusieron líquidos en la vena y le frenaron las náuseas. El médico le suspendió por unos días la metformina y el losartán. Y le dijo cuándo volver a la semaglutida: el lunes siguiente no.',
        'Dos semanas después llega con una ruana doblada en el brazo. Trae también un calendario grande, de esos de almacén. Los lunes tienen una puntada de lana roja. «Cuando me la pongo, coso», te explica. «Así no le discuto a la nevera».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Tres lugares, tres efectos',
      alt: 'Esquema de los efectos: en el páncreas aumenta la insulina solo si la glucosa está alta; en el cerebro llega antes la saciedad y también la náusea; en el estómago la comida sale más despacio, sobre todo al comienzo.',
      origen: 'Semaglutida o tirzepatida en la sangre',
      nodos: [
        { dibujo: 'pancreas', titulo: 'Célula beta', efecto: 'Más insulina, si hay glucosa', texto: 'La señal amplifica, no obliga.', tono: 'bien' },
        { dibujo: 'cerebro', titulo: 'Cerebro', efecto: 'Saciedad antes, y también náusea', texto: 'Entra por zonas sin barrera completa.', tono: 'alerta' },
        { dibujo: 'intestino', titulo: 'Estómago', efecto: 'Se vacía más despacio', texto: 'El freno se debilita con las semanas.', tono: 'normal' },
      ],
      resultado: 'El beneficio y la molestia comparten vecindario. Por eso la dosis sube por escalones.',
      fuente: 'Elaborado con las referencias [2,3,6,8].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Dos semanas de Eduvigis, en dosis guardadas',
      alt: 'Gráfico de barras de la cantidad en el cuerpo. El lunes, después de su dosis, tiene dos. El miércoles, con la dosis extra, sube a dos coma seis. Una semana después de la primera quedan uno coma seis y a las dos semanas, cero coma ocho.',
      eje: 'Dosis que hay en el cuerpo',
      barras: [
        { etiqueta: 'Lunes, antes', valor: 1, rotulo: '1', tono: 'normal' },
        { etiqueta: 'Lunes, después', valor: 2, rotulo: '2', tono: 'bien' },
        { etiqueta: 'Miércoles, dosis extra', valor: 2.64, rotulo: '2,6', tono: 'alto' },
        { etiqueta: 'Lunes siguiente', valor: 1.61, rotulo: '1,6', tono: 'alerta' },
        { etiqueta: 'Dos lunes después', valor: 0.8, rotulo: '0,8', tono: 'normal' },
      ],
      referencia: { valor: 2, texto: 'Su máximo de siempre' },
      nota: 'Cálculo de esta clase con una semivida de 7 días, y sin aplicar la dosis del lunes siguiente. No sirve para decidir cuándo reiniciar.',
      fuente: 'Semivida tomada de la referencia [3].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Semaglutida y tirzepatida por dentro',
      alt: 'Tabla que compara la semaglutida inyectada, la semaglutida en tableta y la tirzepatida. Las tres duran varios días. La tableta absorbe menos del uno por ciento. Solo la tirzepatida actúa también en el receptor de GIP y reduce la anticoncepción oral.',
      columnas: ['Pregunta', 'Semaglutida inyectada', 'Semaglutida en tableta', 'Tirzepatida'],
      filas: [
        ['¿Qué receptor?', 'GLP-1', 'GLP-1', 'GIP y GLP-1'],
        ['¿Cuánto se absorbe?', 'Cerca de 89 %', 'Menos de 1 %', 'Cerca de 80 %'],
        ['¿Semivida?', 'Casi 7 días', 'Casi 7 días', 'Unos 5 días'],
        ['¿Cada cuánto?', 'Semanal', 'Diaria, en ayunas', 'Semanal'],
        ['¿Píldora anticonceptiva?', 'Sin cambio relevante', 'Sin cambio relevante', 'Baja; se ofrece respaldo'],
        ['¿Se ajusta por riñón?', 'No', 'No', 'No'],
      ],
      nota: 'La tableta es diaria porque de cada una se absorbe muy poco. Dar una cada día suaviza las diferencias de una toma a otra. Con el riñón muy dañado no se cambia la dosis, pero se vigila más.',
      fuente: 'Elaborada con las referencias [3,5,6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'No retiene líquidos: hoy, no mañana',
      texto: 'Vómito que no deja retener agua, poca orina, mareo al pararse o dolor fuerte de abdomen necesitan valoración ese mismo día. El medicamento va a seguir ahí varios días.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué hace que un agonista de GLP-1, solo, rara vez cause hipoglucemia?',
      opciones: [
        { texto: 'Que su señal prepara la insulina, pero necesita glucosa', correcta: true, retro: 'Exacto. Sin glucosa, el calcio casi no entra y los paquetes se quedan quietos.' },
        { texto: 'Que la enzima DPP-4 lo corta apenas baja la glucosa', correcta: false, retro: 'Al medicamento la enzima casi no lo corta. Para eso lo rediseñaron.' },
        { texto: 'Que viaja pegado a la albúmina y no llega al páncreas', correcta: false, retro: 'Sí llega. La albúmina lo guarda y lo va soltando poco a poco.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una persona en estado estable suspende la semaglutida. ¿Cuánto queda, más o menos, tres semanas después de la última dosis?',
      opciones: [
        { texto: 'Nada, porque ya pasaron tres semividas completas', correcta: false, retro: 'Cada semivida quita la mitad de lo que hay. Nunca llega a cero de un salto.' },
        { texto: 'Una cuarta parte de una dosis', correcta: true, retro: 'Muy bien. Arranca en dos: una a la semana, media a las dos y un cuarto a las tres.' },
        { texto: 'La misma cantidad que el primer día', correcta: false, retro: 'Si no entra más, baja a la mitad cada semana.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Una mujer de 29 años toma anticonceptivos orales y hoy inicia tirzepatida. ¿Qué no puede faltar en la conversación?',
      opciones: [
        { texto: 'Que la pastilla puede quedar más alta y dar trombos', correcta: false, retro: 'Ocurre lo contrario: la exposición baja.' },
        { texto: 'Que tome las dos a la misma hora para no olvidarlas', correcta: false, retro: 'La hora no resuelve el problema. El estómago se frena durante días.' },
        { texto: 'Que necesita un método de respaldo al comienzo', correcta: true, retro: 'Correcto. Con tirzepatida la pastilla se absorbe menos. El respaldo se acuerda antes de la primera dosis.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Compara las dos moléculas',
      texto: 'Abre la monografía de la tirzepatida y busca sus interacciones y qué hacer con una dosis olvidada.',
      boton: 'Consultar la tirzepatida', ruta: '/vademecum/tirzepatida',
    },
    {
      titulo: 'Pon a prueba lo que sabes',
      texto: 'Resuelve el examen de diabetes tipo 2 y fíjate en las preguntas donde el tiempo cambia la respuesta.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-diabetes-tipo-2',
    },
  ],
  ejemploResuelto: {
    titulo: 'La colonoscopia del viernes',
    enunciado: 'Un hombre de 59 años usa tirzepatida los domingos. El viernes tiene una colonoscopia con sedación. En la hoja de instrucciones no dice nada de la inyección. Es martes y te pregunta si debe hacer algo.',
    pasos: [
      { titulo: 'Haz la cuenta', accion: 'Del domingo al viernes van cinco días, una semivida.', porque: 'De la última dosis quedará la mitad, y también hay restos de las anteriores. El viernes seguirá teniendo medicamento.' },
      { titulo: 'Traduce el riesgo', accion: 'Le explicas que el estómago puede no estar vacío, aunque haga el ayuno.', porque: 'La comida retenida fue unas tres veces más frecuente en quienes usan estos medicamentos. La aspiración fue rara [2].' },
      { titulo: 'Pasa el dato a tiempo', accion: 'Llama contigo a la unidad de endoscopia y cuenta qué usa, qué dosis y cuándo fue la última.', porque: 'Ellos pueden pedir dieta líquida, cambiar el plan o mirar el estómago con ecografía.' },
      { titulo: 'No improvises', accion: 'No le dices que se salte dosis por su cuenta.', porque: 'La evidencia sobre cuánto tiempo suspender es limitada [2]. La decisión es del equipo.' },
    ],
    conclusion: 'Faltaban tres días, y con eso alcanzó. El peor momento para contarlo habría sido en la camilla.',
  },
  practica: {
    titulo: 'Tres llamadas', objetivo: [1, 3, 4],
    enunciado: 'Llamada uno: «Subí de escalón ayer y tengo náuseas, pero como y tomo agua». Llamada dos: «Se me olvidó la inyección de tirzepatida hace seis días». Llamada tres: «Mi hermano dice que si parto la tableta de semaglutida me dura el doble».',
    preguntas: [
      '¿Qué le dices a la primera?',
      '¿Qué averiguas con la segunda?',
      '¿Por qué partir la tableta es mala idea?',
    ],
    pistas: [
      'Busca la diferencia con Eduvigis: ¿retiene líquidos?',
      'La monografía trae una regla con número de días.',
      'Recuerda dónde se absorbe y quién la acompaña.',
    ],
    solucion: [
      'Que las náuseas son frecuentes al subir. Porciones pequeñas, comer despacio, parar al sentirse llena. Si no retiene líquidos, consulta ese día.',
      'Qué día le toca la próxima. La monografía de la tirzepatida permite aplicar la olvidada dentro de los cuatro días siguientes. Con seis, se omite y se sigue el día habitual, sin doblar.',
      'La tableta está hecha para apoyarse entera en el estómago. Su acompañante protege la molécula justo ahí. Partida, no se sabe cuánto se absorbe.',
    ],
  },
  caso: {
    titulo: '¿Y si vomita para sacarla?', objetivo: [5, 1],
    contexto: 'Un hombre se aplicó por error dos dosis de semaglutida el mismo día, hace una hora. Se siente bien. Toma también glimepirida. Pregunta si debe provocarse el vómito.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que sí, porque en la primera hora todavía se puede sacar', correcta: false, retro: 'Está debajo de la piel, no en el estómago. Vomitar solo lo deshidrata.' },
      { texto: 'Que no, que vigile su glucosa y consulte hoy mismo', correcta: true, retro: 'Correcto. Los síntomas pueden tardar y durar días. Con glimepirida hay además riesgo de hipoglucemia. Hay que valorarlo y hacer un plan.' },
      { texto: 'Que se quede tranquilo, porque sin síntomas no pasa nada', correcta: false, retro: 'La absorción es lenta. Que hoy esté bien no garantiza mañana, y toma una sulfonilurea.' },
    ],
  },
  errores: [
    { error: 'Prometer que un efecto adverso de la inyección semanal «se pasa en unas horas».', correccion: 'La semivida es de días. Los síntomas pueden durar, y hay que cuidar la hidratación mientras tanto [3].' },
    { error: 'Pensar que la tirzepatida es «semaglutida más fuerte».', correccion: 'Es otra molécula: se une a dos receptores y en el de GLP-1 enciende la señal de otra manera [1].' },
    { error: 'Subir la dosis más rápido porque la persona quiere resultados.', correccion: 'La náusea se concentra al empezar y al subir. Los escalones existen para que el cuerpo se adapte [9].' },
    { error: 'No preguntar por la inyección semanal antes de una sedación.', correccion: 'La persona puede pensar que «eso no es una pastilla» y no contarlo. El estómago puede estar lleno a pesar del ayuno [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos cambios alargaron la vida de la semaglutida?', respuesta: 'Un aminoácido que la enzima DPP-4 no reconoce y una cadena de grasa que se agarra de la albúmina.' },
    { objetivo: 2, pregunta: '¿Qué distingue la señal de la tirzepatida?', respuesta: 'Prefiere el receptor de GIP y, en el de GLP-1, enciende el AMP cíclico sin retirar tanto el receptor de la superficie.' },
    { objetivo: 3, pregunta: '¿Por qué la saciedad y la náusea aparecen juntas?', respuesta: 'Porque el medicamento llega a zonas vecinas del cerebro, y además el estómago se vacía más despacio.' },
    { objetivo: 4, pregunta: 'En estado estable, con una semivida de siete días, ¿cuántas dosis hay justo antes y justo después de inyectarse?', respuesta: 'Una antes y dos después.' },
    { objetivo: 5, pregunta: '¿Qué era lo peligroso en Eduvigis?', respuesta: 'La deshidratación, con metformina y losartán encima. Por eso necesitaba atención ese mismo día.' },
  ],
  resumen: [
    'Un aminoácido cambiado y una cadena de grasa llevaron una hormona de dos minutos a casi siete días.',
    'La señal amplifica la insulina cuando hay glucosa. La tirzepatida usa además el receptor de GIP.',
    'La saciedad y la náusea nacen en zonas vecinas. Por eso la dosis sube despacio.',
    'En estado estable hay entre una y dos dosis guardadas. Un error tarda días en irse.',
    'Si no retiene líquidos, se valora el mismo día.',
  ],
  keywords: ['semaglutida', 'tirzepatida', 'agonistas de GLP-1', 'GIP', 'semivida', 'estado estable', 'vaciamiento gástrico', 'agonismo sesgado', 'albúmina', 'anticonceptivos orales'],
  referencias: [willard, jalleh, min, lau, nauckTirz, consenso, shigeto, gabery, nauckGlp1, adaObesidad, buckley, flow, select, surpassCvot],
};
