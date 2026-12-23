/**
 * El caso de Hortensio es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Fuentes abiertas el 22 y 23-dic-2026 desde PubMed y PubMed Central.
 * Texto completo: Williams 2015 (PATHWAY-2), Brown 2016 (PATHWAY-3), Brie 2026 (qué dice ESC 2024 y qué coincide con
 *   AHA/ACC 2025), Cameron 2025, Fuchs 2025, y los informes de caso de las dos fotos.
 * Solo resumen: Lee 2025 (amilorida y espironolactona) y Musini 2015 (Cochrane, diuréticos de asa).
 * No se abrió la guía ESC 2024 ni una ficha técnica: la red del entorno bloquea esos sitios.
 *
 * Coherencia con el curso de Insuficiencia Cardíaca: allí los cortes de potasio para ajustar la espironolactona son los
 *   mismos que aquí (más de 5,5 se reduce; 6,0 o más se suspende). Cambia el corte para EMPEZAR: en hipertensión
 *   resistente la guía ESC 2024 pide potasio de 4,5 o menos y filtración de 30 o más.
 *
 * Diferencias entre fuentes:
 *   Dosis: en hipertensión resistente se estudió 25-50 mg. La monografía del vademécum cita dosis más altas de ficha técnica.
 *   Filtración: ESC 2024 acepta desde 30; PATHWAY-2 no incluyó a nadie por debajo de 45.
 */
import { fuchs, brie, pathway2, cameron, diribe, amilorida, pathway3, asa } from './fuentes.mjs';

export default {
  titulo: 'Antagonistas de mineralocorticoides, otros ahorradores de potasio y diuréticos de asa',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy entramos por la puerta de atrás de un restaurante de carretera, a la hora del almuerzo. Hay una fila de papelitos con pedidos, un cocinero que no para y un dolor que le da pena contar.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar por qué la espironolactona es el cuarto medicamento preferido, revisar lo que hay que mirar antes de darla, reconocer sus dos problemas principales, y saber cuándo la amilorida o un diurético de asa hacen mejor el trabajo.',
  gancho: {
    titulo: 'Lo que no le contó a nadie',
    texto: 'Hortensio cocina en un restaurante a la salida de Supía, en Caldas. Tiene cincuenta y nueve años. Toma losartán, amlodipino y clortalidona, y hace cinco semanas le sumaron espironolactona de 25 miligramos. Con ella, por fin, la presión le bajó: de 151 a 131 en la casa. Hoy viene por otra cosa. Le formularon un antibiótico para una infección urinaria, trimetoprim con sulfametoxazol. Mientras lo buscas, baja la voz. «Hace días me duele aquí», y se señala la tetilla. «Está como hinchada. Yo dejé esa pastilla el lunes. ¿Será cáncer?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un hombre con bata blanca lee la caja de un medicamento frente a unos estantes.',
      pie: 'Hortensio vino por un antibiótico. En la misma visita aparecieron una molestia, un abandono y una interacción.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/nodulo-suprarrenal-en-tomografia.webp', ancho: 800, alto: 564, credito: { fuente: 'Chand R, Tandukar S, Asmil S, et al. Cureus. 2020;12(8):e9599, figura 1', url: 'https://doi.org/10.7759/cureus.9599', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tomografía del abdomen en blanco y negro. Una flecha amarilla señala una masa pequeña y redondeada junto al riñón izquierdo.',
      pie: 'La flecha señala un nódulo de casi 16 milímetros en la glándula suprarrenal izquierda de una mujer de 71 años en diálisis. Fabricaba aldosterona por su cuenta: la tenía diez veces por encima de lo normal. Un nódulo así puede estar detrás de una hipertensión difícil, aunque a ella no se la encontraron por eso.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electro-con-trimetoprim-y-eplerenona.webp', ancho: 797, alto: 344, credito: { fuente: 'Diribe N, Le J. Clin Pract Cases Emerg Med. 2019;3(3):282–5, figura 1', url: 'https://doi.org/10.5811/cpcem.2019.5.43118', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma de doce derivaciones con pocos latidos, anchos y muy separados entre sí. Después de cada uno sube una onda alta y en punta.',
      pie: 'Hombre de 51 años con el riñón enfermo que tomaba eplerenona y carvedilol. Una semana antes le formularon trimetoprim con sulfametoxazol para un oído. Se desmayó: el corazón le iba a 39 por minuto y el potasio estaba en 8,6. Se recuperó. No fue solo el antibiótico, fue la suma.',
    },
  ],
  activacion: [
    {
      pregunta: 'En un restaurante quieres que salgan menos platos salados. ¿Prefieres quitar el pedido o apagar la hornilla?',
      respuesta: 'Las dos sirven. Si quitas el pedido, los platos que ya iban en camino alcanzan a salir. Si apagas la hornilla, el efecto es más directo. Así se diferencian la espironolactona y la amilorida.',
    },
    {
      pregunta: 'El losartán y la espironolactona juntos, ¿hacia dónde empujan el potasio?',
      respuesta: 'Hacia arriba, los dos. Por eso la pareja sirve y a la vez necesita exámenes con fecha.',
    },
  ],
  objetivos: [
    'Explicar cómo actúan la espironolactona y la amilorida.',
    'Justificar por qué la espironolactona es el cuarto medicamento preferido.',
    'Verificar potasio, filtración e interacciones antes de empezar y durante el tratamiento.',
    'Reconocer la ginecomastia y proponer alternativas.',
    'Decidir cuándo tiene sentido un diurético de asa en la hipertensión.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Aldosterona', definicion: 'Hormona de la glándula suprarrenal. Le ordena al riñón guardar sodio y botar potasio.' },
    { icono: 'XCircle', termino: 'Antagonista de mineralocorticoides', definicion: 'Bloquea el receptor de la aldosterona. Se abrevia ARM. Son la espironolactona, la eplerenona y la finerenona [1].' },
    { icono: 'ShieldCheck', termino: 'Amilorida', definicion: 'Cierra directamente el canal por donde entra el sodio. No toca las hormonas [2].' },
    { icono: 'Users', termino: 'Ginecomastia', definicion: 'Crecimiento o dolor de la mama en un hombre. La espironolactona puede causarla [2].' },
    { icono: 'Droplets', termino: 'Diurético de asa', definicion: 'El más brusco de los diuréticos. En hipertensión se reserva para casos especiales [2].' },
  ],
  mapa: {
    centro: 'Al final del riñón',
    ramas: [
      { titulo: 'Quita la orden', icono: 'ClipboardList', nodos: ['Espironolactona', 'Eplerenona, si duele la mama'] },
      { titulo: 'Cierra el canal', icono: 'ShieldCheck', nodos: ['Amilorida', 'No toca las hormonas'] },
      { titulo: 'Antes de empezar', icono: 'FlaskConical', nodos: ['Potasio de 4,5 o menos', 'Filtración de 30 o más'] },
      { titulo: 'Controles', icono: 'CalendarClock', nodos: ['Semana 1 a 2', 'Semana 4', 'Cada 3 a 6 meses'] },
      { titulo: 'Asa', icono: 'Droplets', nodos: ['Filtración menor de 30', 'Líquido de más'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los papelitos del riel',
      parrafos: [
        'En la cocina de Hortensio hay un riel de metal. La mesera cuelga un papel con el pedido y él lo prepara. Si nadie cuelga papeles, no salen platos.',
        'La **aldosterona** es quien cuelga los papeles. Cada uno dice lo mismo: guarde sodio, bote potasio. En la última parte del riñón, la célula lee la orden y abre más canales para que entre la sal. Con la sal entra agua, y la presión sube.',
        'La **espironolactona** arranca el papel. Se pone en el lugar donde la aldosterona cuelga la orden, y la célula no la lee [1]. Los canales que ya estaban abiertos siguen ahí un rato. Por eso este medicamento no se juzga en tres días. En el ensayo principal esperaron seis semanas antes de subir la dosis [3].',
        'La **amilorida** va por otro lado. Deja el papel colgado y apaga la hornilla: cierra el canal del sodio [2]. Es más directa y no se mete con las hormonas. Ese detalle va a importarle mucho a Hortensio.',
        'En los dos casos, si entra menos sodio, sale menos potasio. Se queda. **Es su mejor virtud y su mayor peligro.**',
      ],
    },
    {
      titulo: 'La cuarta que ganó',
      parrafos: [
        'Cuando tres medicamentos no alcanzan, la sospecha principal es que todavía sobra sal. Los médicos lo pensaban desde hacía años. Había que demostrarlo.',
        'Lo hicieron en el Reino Unido, con personas que ya tomaban tres. Les sumaron, por turnos de doce semanas, espironolactona, doxazosina, bisoprolol y placebo. Ganó la espironolactona. Con ella, **cincuenta y ocho de cada cien** quedaron con la presión de la casa controlada, más que con cualquiera de los otros [3].',
        'Hubo otra pista. Mientras más baja estaba la renina, mejor funcionó [3]. Una renina baja es el riñón diciendo «aquí hay sal de sobra». Todavía no se recomienda escoger el cuarto medicamento con ese examen [2], pero explica por qué ganó.',
        'La guía europea de 2024 la propone de primera en ese paso, en dosis bajas. La de Estados Unidos de 2025 también se inclina por esta familia [2]. Se empieza con 12,5 o 25 miligramos y se puede llegar a 50 después de cuatro a seis semanas [2].',
        'A veces hay algo más: la suprarrenal fabrica aldosterona sin que nadie se la pida. Es el **aldosteronismo primario**, y aparece en once a veinte de cada cien personas con hipertensión resistente [2]. La guía estadounidense pide buscarlo en ellas y en quienes tienen el potasio bajo, aunque tomen un diurético [4]. El examen se hace antes de empezar la espironolactona, porque ella altera el resultado [4].',
      ],
    },
    {
      titulo: 'Dos números y una lista',
      parrafos: [
        'Antes de la primera tableta se miran dos números. El potasio: la guía europea la acepta con **cuatro y medio o menos**. La filtración: **treinta o más** [2]. Entre treinta y cuarenta y cinco se va con más cuidado, porque el ensayo que la hizo famosa no incluyó a nadie por debajo de cuarenta y cinco [2].',
        'Después vienen las fechas. Potasio y creatinina a la primera o segunda semana, a la cuarta, y luego cada tres a seis meses [2]. Si el potasio pasa de 5,5, se baja la dosis. Si llega a seis, o la creatinina sube más de treinta por ciento, se suspende [2]. Con seis o más, además, la persona va hoy a que la vean.',
        '¿Se cumplen esos controles? No siempre, y se nota. En Canadá, cuando la espironolactona se puso de moda para el corazón, las hospitalizaciones por potasio alto en personas mayores que tomaban un IECA **se multiplicaron por más de cuatro** [2]. El medicamento era el mismo de los ensayos. Lo que faltaba era quién mirara.',
        'Y queda la lista. Suben el potasio los antiinflamatorios, los suplementos, la «sal» hecha con potasio y un antibiótico que casi nadie sospecha: el **trimetoprim** [2]. En el riñón hace algo parecido a la amilorida: frena la entrada del sodio y el potasio se queda [5]. ¿Recuerdas qué venía a comprar Hortensio?',
        'Por último, los días malos. Con vómito, diarrea o deshidratación, la espironolactona se detiene y se pregunta cuándo volver [2]. Eso se explica el primer día, no el día de la diarrea.',
      ],
    },
    {
      titulo: 'El dolor que da pena',
      parrafos: [
        'La espironolactona no solo se cuelga donde va la aldosterona. También se mete en el lugar de otras hormonas, las sexuales. En algunos hombres la mama crece y duele. En un ensayo grande de insuficiencia cardíaca le pasó a **uno de cada diez**, con dosis cercanas a 25 miligramos. Con dosis más altas es más frecuente [2].',
        'No es grave, pero incomoda, da vergüenza y termina en abandono callado. Por eso se avisa al empezar, con naturalidad: «Si nota la mama hinchada o le duele, cuénteme. Tiene arreglo y no la suspenda solo».',
        '¿Qué arreglo? La **eplerenona** casi no toca las otras hormonas. A cambio, baja menos la presión y muchas veces hay que darla dos veces al día [2]. La **amilorida** no las toca nada. En Corea la compararon con la espironolactona en ciento dieciocho personas con hipertensión resistente. A las doce semanas, las dos bajaron la presión casi lo mismo [6]. Es un ensayo pequeño y corto. Aun así, abrió una puerta.',
        'La amilorida tiene además otro oficio: acompañar a la tiazida. En cuatrocientas cuarenta y una personas, juntar media dosis de cada una bajó la presión más que la hidroclorotiazida sola. El azúcar no empeoró y el potasio quedó casi quieto [7].',
        'Sobre la **finerenona**: protege el riñón y el corazón en personas con diabetes tipo 2 y enfermedad renal. Para la hipertensión no está aprobada en Europa [2]. No es un reemplazo automático.',
      ],
    },
    {
      titulo: 'Cuando hace falta el balde',
      parrafos: [
        'Los diuréticos de asa son otra cosa. La furosemida, la bumetanida y la torasemida no recogen gotas: vacían baldes. Sirven cuando hay líquido de más, como en una insuficiencia cardíaca con las piernas hinchadas.',
        'Para la presión sola convencen poco. Una revisión encontró nueve ensayos con cuatrocientas sesenta personas en total. Bajaron la presión unos ocho puntos, y los propios autores creen que esa cifra está inflada [8]. Nadie midió si evitan infartos o derrames.',
        'Hay una razón de horario. El efecto de la furosemida se acaba en unas horas; la monografía del vademécum habla de tres a seis. El resto del día el riñón se dedica a recuperar la sal que perdió. Una tableta en la mañana deja la tarde y la noche sin cubrir.',
        '¿Cuándo sí? Cuando la filtración baja de treinta, y sobre todo si hay hinchazón [2]. Ahí las tiazidas pierden fuerza, aunque la clortalidona aguanta más de lo que se creía. Los de asa botan potasio y magnesio, y con dosis altas pueden dañar el oído [1].',
        'Un aviso para el mostrador. Si alguien toma furosemida «para la presión», con el riñón bien y sin hinchazón, pregunta para qué se la formularon. A veces la razón ya se olvidó.',
      ],
    },
    {
      titulo: 'Una llamada, tres arreglos',
      parrafos: [
        'Hortensio espera tu respuesta. Primero, el miedo. «Lo más probable es que sea la pastilla de la presión», le dices. «Aun así, el médico tiene que mirarlo». Un bulto duro, de un solo lado o con secreción se estudia siempre, tome lo que tome.',
        'Segundo, el antibiótico. Todavía toma losartán y dejó la espironolactona hace apenas unos días. Sumar trimetoprim puede empujarle el potasio [2]. No se lo entregas sin llamar.',
        'Tercero, la pastilla que dejó. Funcionaba. Pero no la retoma por su cuenta ni se queda sin nada.',
        'Al médico le cuentas las tres cosas en un minuto. Cambia el antibiótico. Pide potasio y creatinina para el otro día. Y se da cuenta de algo: a Hortensio nunca le buscaron el aldosteronismo. Decide aprovechar que la espironolactona ya está suspendida. Lo deja unas semanas con sus otros tres medicamentos, pide el examen y promete escoger después el reemplazo.',
        'El potasio salió en 4,4 y la aldosterona, normal. Entonces le formuló amilorida. Tres meses más tarde la mama ya no le dolía y la presión estaba en 132. Ese día te llevó un almuerzo en portacomidas. Encima venía un papelito de los del riel, escrito con letra apurada: «Mesa uno. Bajo en sal. Para quien preguntó».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Quitar el pedido o apagar la hornilla',
      alt: 'Esquema de la última parte del riñón: la aldosterona da la orden de guardar sodio, la espironolactona impide leerla, la amilorida cierra el canal por donde entra el sodio y, en los dos casos, el potasio se queda.',
      origen: 'La aldosterona ordena: guarde sodio, bote potasio',
      nodos: [
        { icono: 'ClipboardList', titulo: 'Se bloquea la orden', efecto: 'Espironolactona, eplerenona', texto: 'La célula no la lee. El efecto crece con las semanas.', tono: 'normal' },
        { icono: 'ShieldCheck', titulo: 'Se cierra el canal', efecto: 'Amilorida', texto: 'El sodio no entra. No toca las hormonas.', tono: 'normal' },
        { icono: 'AlertTriangle', titulo: 'El potasio se queda', efecto: 'Con las dos', texto: 'Más si hay un IECA, un ARA-II o el riñón filtra poco.', tono: 'alerta' },
      ],
      resultado: 'Dos caminos distintos para lo mismo. Si uno molesta, el otro puede servir. El examen de potasio no se perdona con ninguno.',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'El cuarto medicamento, a prueba',
      alt: 'Gráfico de barras con lo que bajó la presión sistólica medida en casa con cada tratamiento: espironolactona 12,8 puntos, doxazosina 8,7, bisoprolol 8,3 y placebo 4,1.',
      eje: 'Puntos que bajó la presión sistólica en casa, desde el comienzo',
      barras: [
        { etiqueta: 'Espironolactona', valor: 12.8, rotulo: '12,8', tono: 'bien' },
        { etiqueta: 'Doxazosina', valor: 8.7, rotulo: '8,7', tono: 'normal' },
        { etiqueta: 'Bisoprolol', valor: 8.3, rotulo: '8,3', tono: 'normal' },
        { etiqueta: 'Placebo', valor: 4.1, rotulo: '4,1', tono: 'alerta' },
      ],
      nota: 'Personas que ya tomaban tres medicamentos. Promedio de las doce semanas de cada turno. El ensayo no midió infartos ni derrames.',
      fuente: 'PATHWAY-2, tabla 2 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Puede empezar espironolactona?',
      alt: 'Flujo para revisar una fórmula nueva de espironolactona en hipertensión: potasio, filtración, otros medicamentos que suben el potasio y fecha del primer control.',
      preguntas: [
        { pregunta: '¿Tiene potasio y creatinina recientes?', respuestas: [
          { cuando: 'No', hacer: 'Pide el examen antes de la primera tableta.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Míralos.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Potasio de 4,5 o menos y filtración de 30 o más?', respuestas: [
          { cuando: 'No', hacer: 'Llama. La guía europea no la recomienda así.', tono: 'alto' },
          { cuando: 'Sí, pero filtra entre 30 y 44', hacer: 'Dosis de inicio más baja y control más cercano. Coméntalo.', sigue: true, tono: 'alerta' },
          { cuando: 'Sí, las dos', hacer: 'Mira la lista de medicamentos.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Toma algo más que suba el potasio?', respuestas: [
          { cuando: 'Trimetoprim, suplemento o sal de potasio', hacer: 'Se resuelve antes de empezar.', tono: 'alto' },
          { cuando: 'Antiinflamatorio frecuente', hacer: 'Busca con el médico otra opción para el dolor.', tono: 'alerta' },
          { cuando: 'Solo su IECA o su ARA-II', hacer: 'Se puede. Deja escrita la fecha del control de la semana 1 a 2.', tono: 'bien' },
        ] },
      ],
      nota: 'Es para hipertensión resistente. En insuficiencia cardíaca los cortes para empezar son otros.',
      fuente: 'Elaborado con la referencia [2], que resume la guía ESC 2024.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Los del final y los de asa',
      alt: 'Tabla que compara espironolactona, eplerenona, amilorida y furosemida según su lugar en la hipertensión, lo que le hacen al potasio y su molestia característica.',
      columnas: ['Medicamento', 'Su lugar en hipertensión', 'Potasio', 'Molestia propia'],
      filas: [
        ['Espironolactona', 'Cuarto fármaco, 12,5 a 50 mg', 'Sube', 'Dolor o crecimiento de la mama'],
        ['Eplerenona', 'Si la anterior no se tolera', 'Sube', 'Menos potente'],
        ['Amilorida', 'Alternativa, o junto a la tiazida', 'Sube', 'Pocas; vigilar potasio'],
        ['Furosemida', 'Filtración menor de 30 o hinchazón', 'Baja', 'Dura pocas horas; magnesio bajo'],
      ],
      nota: 'La disponibilidad de eplerenona y amilorida cambia según el país y el momento. Averíguala antes de proponerlas.',
      fuente: 'Elaborada con las referencias [1,2,6].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Ojo al antibiótico',
      texto: 'Trimetoprim más espironolactona, o más un IECA o un ARA-II, puede subir el potasio en pocos días. Si ves esa mezcla, llama antes de entregar.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer empezó espironolactona hace cinco días. Su presión pasó de 150 a 148. «Esto no sirve», te dice. ¿Qué le contestas?',
      opciones: [
        { texto: 'Que tome dos tabletas hasta que le empiece a bajar', correcta: false, retro: 'Doblarla sola es la forma más rápida de llegar a un potasio alto. La dosis la sube quien formula.' },
        { texto: 'Que su efecto tarda semanas y se juzga más adelante', correcta: true, retro: 'Así es. En el ensayo principal esperaron seis semanas para subir la dosis. Mientras tanto, que no falte al control de potasio.' },
        { texto: 'Que la deje, porque a ella no le está funcionando', correcta: false, retro: 'Cinco días no alcanzan para saberlo. Bloquea una orden, y lo que ya estaba en marcha tarda en apagarse.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Fórmula nueva de espironolactona para hipertensión resistente. El potasio está en 5,0 y la filtración en 58. ¿Qué haces?',
      opciones: [
        { texto: 'Llamar, porque el potasio pasa del corte para empezar', correcta: true, retro: 'Correcto. La guía europea pide 4,5 o menos. Quizá haya algo que lo esté subiendo y se pueda quitar.' },
        { texto: 'Entregar, porque la filtración está por encima de 30', correcta: false, retro: 'Una de las dos condiciones se cumple. La otra no, y es la que más preocupa.' },
        { texto: 'Entregar la mitad de la dosis y avisar en un mes', correcta: false, retro: 'No te toca cambiar la dosis. Y un mes sin control, con ese punto de partida, es mucho tiempo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Un hombre con filtración de 88 y sin hinchazón toma furosemida una vez al día «para la presión». Marca 150 en las noches. ¿Qué explicación tiene más sentido?',
      opciones: [
        { texto: 'Que la furosemida le está subiendo la presión de noche', correcta: false, retro: 'No la sube. El problema es que a esa hora ya no está actuando.' },
        { texto: 'Que con ese riñón necesita el doble de furosemida', correcta: false, retro: 'Más dosis en la mañana tampoco cubre la noche, y le haría perder más potasio.' },
        { texto: 'Que el efecto se acaba pronto y la noche queda sin cubrir', correcta: true, retro: 'Eso es. Con el riñón sano y sin líquido de más, una tiazida suele encajar mejor. Se le pregunta a quien la formuló.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Compara las dosis',
      texto: 'En la monografía de la espironolactona vas a ver dosis distintas según la enfermedad. Busca cuál corresponde a cada uso y qué exámenes pide.',
      boton: 'Ver la espironolactona', ruta: '/vademecum/espironolactona',
    },
    {
      titulo: 'Un riñón que filtra menos',
      texto: 'Resuelve el caso de enfermedad renal crónica pensando en qué diurético le sirve y cuál lo pondría en riesgo.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica',
    },
  ],
  ejemploResuelto: {
    titulo: 'El examen de la segunda semana',
    enunciado: 'Una mujer de 66 años toma valsartán, amlodipino e indapamida. Hace doce días empezó espironolactona de 25 mg. Al comenzar, su potasio era 4,3 y su creatinina 0,9. Hoy trae 5,6 y 1,1. Se siente bien. Compra ibuprofeno cada semana para la espalda.',
    pasos: [
      { titulo: 'Ubica el potasio', accion: '5,6 pasa de 5,5 y no llega a 6,0.', porque: 'En ese rango se baja la dosis. No es la zona de suspender y correr, pero tampoco de esperar.' },
      { titulo: 'Mide el cambio de creatinina', accion: '(1,1 − 0,9) ÷ 0,9 = 22 %.', porque: 'El límite para suspender es un aumento mayor de 30 %. Está por debajo, y se vigila.' },
      { titulo: 'Busca al cómplice', accion: 'El ibuprofeno semanal sube el potasio y le exige al riñón.', porque: 'Quitarlo puede resolver parte del problema.' },
      { titulo: 'Descarta la urgencia', accion: 'Preguntas por debilidad, palpitaciones y desmayo, y le tomas el pulso.', porque: 'Un potasio alto con síntomas cambia el plan: va hoy.' },
      { titulo: 'Avisa hoy', accion: 'Informas los dos números, el ibuprofeno y preguntas por la dosis nueva y la fecha del siguiente examen.', porque: 'El cambio de dosis lo define quien formula. Tu trabajo es que lo sepa a tiempo.' },
    ],
    conclusion: 'El mismo potasio se interpreta distinto con síntomas o sin ellos, y con ibuprofeno o sin él. El número abre la conversación.',
  },
  practica: {
    titulo: 'La mezcla de Práxedes', objetivo: [3, 5],
    enunciado: 'Práxedes, de 71 años, tiene hipertensión y enfermedad renal, con filtración de 26. Toma enalapril, amlodipino e hidroclorotiazida de 25 mg. Tiene los pies hinchados hasta la mitad de la pierna. Su presión es de 158 sobre 82 y el potasio de 5,1. Trae una fórmula nueva: espironolactona 25 mg.',
    preguntas: [
      '¿Qué dos datos hacen dudar de la espironolactona?',
      '¿Qué diurético encaja mejor en su situación y por qué?',
      '¿Qué señales le pedirías vigilar mientras responden?',
    ],
    pistas: [
      'Compara sus dos números con los cortes de la guía europea.',
      'Piensa en una filtración menor de treinta y en la hinchazón.',
      'El riñón y el corazón también pueden explicar unos pies hinchados.',
    ],
    solucion: [
      'La filtración de 26, por debajo de 30, y el potasio de 5,1, por encima de 4,5. Con enalapril encima, el riesgo de potasio alto es grande. Se llama antes de entregar.',
      'Uno de asa, porque filtra menos de 30 y tiene líquido de más. También se puede preguntar por clortalidona con control cercano. La hidroclorotiazida que toma probablemente aporta poco.',
      'Ahogo al acostarse, aumento de peso en pocos días, orinar mucho menos, debilidad o palpitaciones. Cualquiera de esas la lleva a urgencias.',
      'Al médico le envías los dos números, los pies hinchados y la pregunta concreta: «¿Consideraría un diurético de asa en lugar de la espironolactona?».',
    ],
  },
  caso: {
    titulo: 'La diarrea del fin de semana', objetivo: [3, 2],
    contexto: 'Es domingo. Te llama la hija de un hombre de 70 años que toma telmisartán, clortalidona y espironolactona. Lleva dos días con diarrea, casi no orina y está muy débil. «Le di suero y sus pastillas, para que no se le suba la presión», cuenta.',
    pregunta: '¿Qué le indicas?',
    opciones: [
      { texto: 'Que siga igual y lleve los exámenes el lunes a su médico', correcta: false, retro: 'Orina poco y está débil: el riñón puede estar fallando y el potasio subiendo. El lunes es tarde.' },
      { texto: 'Que no le dé más esas pastillas hoy y lo lleve a urgencias', correcta: true, retro: 'Correcto. Está deshidratado, con tres medicamentos que en ese estado hacen daño. Necesita potasio y creatinina ya, y allá deciden cuándo retomarlos.' },
      { texto: 'Que cambie el suero por jugo de naranja, para reponerlo', correcta: false, retro: 'El jugo trae bastante potasio, justo lo que puede estarle sobrando. Y demora la atención.' },
    ],
  },
  errores: [
    { error: 'Agregar espironolactona sin un potasio reciente.', correccion: 'Primero el potasio y la filtración. La guía europea pide 4,5 o menos y 30 o más [2].' },
    { error: 'Entregar trimetoprim sin mirar qué más toma la persona.', correccion: 'Con espironolactona, un IECA o un ARA-II puede subir el potasio [2]. Se consulta otra opción.' },
    { error: 'No preguntar por la mama porque da pena.', correccion: 'Se avisa desde el primer día. Le pasa a cerca de uno de cada diez hombres y hay alternativas [2].' },
    { error: 'Usar furosemida como el diurético de siempre para la presión.', correccion: 'Sirve si hay hinchazón o el riñón filtra menos de 30 [2]. Para lo demás, una tiazida cubre mejor el día.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la amilorida no hace crecer la mama y la espironolactona sí?', respuesta: 'Porque la amilorida cierra el canal del sodio y no se une a receptores de hormonas. La espironolactona también ocupa los de las hormonas sexuales.' },
    { objetivo: 2, pregunta: '¿Qué mostró PATHWAY-2, y qué no?', respuesta: 'Que, como cuarto medicamento, la espironolactona bajó la presión más que la doxazosina y el bisoprolol. No midió si evita infartos o derrames.' },
    { objetivo: 3, pregunta: '¿Cuándo son los controles de potasio y creatinina?', respuesta: 'Antes de empezar, a la semana o dos, a la cuarta semana y después cada tres a seis meses. También si cambia la dosis o se enferma.' },
    { objetivo: 4, pregunta: 'Un hombre con espironolactona tiene un bulto duro en una sola mama. ¿Le dices que es la pastilla?', respuesta: 'No. Puede serlo, pero un bulto duro y de un solo lado se estudia. Se remite.' },
    { objetivo: 5, pregunta: '¿Cuáles son las dos situaciones en las que un diurético de asa tiene sentido en hipertensión?', respuesta: 'Cuando la filtración baja de treinta y cuando hay líquido de más.' },
  ],
  resumen: [
    'La espironolactona bloquea la orden de la aldosterona. La amilorida cierra el canal. Las dos guardan potasio.',
    'Como cuarto medicamento, la espironolactona fue la que más bajó la presión.',
    'Para empezar: potasio de 4,5 o menos y filtración de 30 o más. Después, controles con fecha.',
    'El dolor en la mama tiene arreglo: eplerenona o amilorida. Que nadie la deje en silencio.',
    'Los de asa son para poca filtración o líquido de más. Para la presión sola se quedan cortos.',
  ],
  referencias: [fuchs, brie, pathway2, cameron, diribe, amilorida, pathway3, asa],
  keywords: ['espironolactona', 'eplerenona', 'amilorida', 'hipertensión resistente', 'PATHWAY-2', 'ginecomastia', 'potasio alto', 'furosemida en hipertensión', 'trimetoprim'],
};
