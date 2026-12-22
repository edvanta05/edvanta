/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026, Abdin 2025, Stolfo 2025,
 *     Lomeli 2024, Jaarsma 2021 y los casos de Kusunoki, Patel 2021, Medford 2023 y
 *     Elnour 2026 (imágenes).
 *   Solo el resumen: Lapi 2013, Schmidt 2023, Machado 2014, PANDA II y Kurisu 2026.
 *
 * Cálculos propios: filtración con CKD-EPI 2021 en un hombre de 72 años:
 * creatinina 1,5, 49; creatinina 2,0, 35. Peso: 77 − 71 = 6 kg.
 *
 * El potasio de 5,6 se maneja con los mismos rangos de la clase de hiperpotasemia
 * (unidad 3): entre 5,5 y 5,9 se ajusta y se repite; desde 6,0 se suspende por un
 * tiempo. Las dosis del caso son un ejemplo y las decide el equipo tratante.
 *
 * NO se abrieron las fichas técnicas. Cosme, su hija y el hospital son ficticios.
 */
import { ABDIN, CRACIUN, ELNOUR, JAARSMA, KURISU, KUSUNOKI, LAPI, LOMELI, MACHADO, MEDFORD, PANDA2, PATEL, SCHMIDT, STOLFO } from './fuentes.mjs';

export default {
  titulo: 'Caso integrador: hombre de 72 años en Bogotá reingresado por IC descompensada, con polifarmacia, ERC y automedicación',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Con este caso cierras la unidad. Vas a encontrar todo lo que viste, pero revuelto, como llega en la vida: un reingreso, un riñón cansado, un dolor de rodilla y una bolsa que nadie había abierto. Tu tarea es averiguar qué pasó entre dos hospitalizaciones.' },
  objetivo: 'El objetivo de esta clase es que, ante un reingreso, puedas reconstruir lo que pasó en la casa, separar qué causó cada problema, proponer cambios en orden y preparar una salida que esta vez sí aguante.',
  gancho: {
    titulo: 'El cambio de rollo',
    texto: 'En el servicio lo recuerdan. Cosme salió hace diecinueve días, caminando, y le regaló a cada enfermera un boleto viejo de cine. Hoy está otra vez en la cama doce, sentado, con oxígeno. Fue proyeccionista cuarenta años en un teatro de Chapinero. «Yo tomo lo que me mandaron», dice, por partes, buscando aire. Su hija Pilar llega a la hora de la visita con una bolsa de tela. «Me pidieron traer los medicamentos», explica, y la voltea sobre la mesa. Caen cajas. Siguen cayendo. Cosme mira el montón y suelta una risa corta. «Ahí está la película completa», dice.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Cinco profesionales de la salud conversan alrededor de una tableta.',
      pie: 'Un reingreso se discute entre varios. Alguien tiene que llevar la lista completa a esa conversación.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/rinon-inflamado-por-ibuprofeno.webp', ancho: 750, alto: 285,
      credito: { fuente: 'Medford S, Jalal Eldin A, Brgdar A, et al. Cureus. 2023;15(10):e46461, figura 4', url: 'https://doi.org/10.7759/cureus.46461', licencia: 'CC BY 3.0', cambios: 'Recorte: paneles E y F.' },
      alt: 'Dos imágenes de una biopsia de riñón al microscopio, con muchas células de inflamación entre los túbulos.',
      pie: 'El riñón de un hombre de setenta y un años con falla cardíaca que tomó ibuprofeno sin fórmula durante semanas. Entre los tubos se metieron células de inflamación. Necesitó diálisis. También tenía COVID-19, así que no se puede culpar solo al ibuprofeno [6].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/ondas-t-aplanadas-por-regaliz.webp', ancho: 750, alto: 397,
      credito: { fuente: 'Patel P, Aknouk M, Dawson A, et al. Cureus. 2021;13(7):e16454, figura 1', url: 'https://doi.org/10.7759/cureus.16454', licencia: 'CC BY 3.0' },
      alt: 'Electrocardiograma con ondas aplanadas, señaladas con flechas rojas.',
      pie: 'Un hombre de sesenta y un años que comía hasta veinte tabletas de regaliz al día. Tenía la presión en 228 sobre 115, las piernas hinchadas y el potasio en 2,1. Las flechas señalan las ondas aplanadas que deja el potasio bajo [7].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/derrame-pleural-con-falla-renal.webp', ancho: 782, alto: 713,
      credito: { fuente: 'Elnour A, Sohail W, Khan S, et al. Cureus. 2026;18(9):e116978, figura 2', url: 'https://doi.org/10.7759/cureus.116978', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
      alt: 'Tomografía del tórax con líquido en la parte posterior de los dos lados, señalado con flechas rojas, y un círculo verde en la base derecha.',
      pie: 'Líquido alrededor de los dos pulmones, señalado con flechas rojas. Es de un hombre de ochenta y dos años con falla cardíaca, neumonía y el riñón casi detenido [8]. Cosme no llegó a tanto. El camino era el mismo.',
    },
  ],
  activacion: [
    { pregunta: 'Cosme dice que toma lo que le mandaron, y es verdad. ¿Qué pregunta todavía no se ha hecho?', respuesta: 'Qué más toma. Y si dejó de tomar lo que le habían mandado antes. Las dos respuestas están sobre la mesa.' },
    { pregunta: 'Antes de leer los resultados: ¿qué esperas que se haya dañado con diecinueve días de cosas sumadas?', respuesta: 'Lo que se daña junto en esta enfermedad: el líquido, el riñón y el potasio.' },
  ],
  objetivos: [
    'Reconstruir los días entre dos hospitalizaciones con fechas y cajas.',
    'Separar qué causó la congestión, qué dañó el riñón y qué subió el potasio.',
    'Decidir qué sale, qué se ajusta y qué se protege, en orden.',
    'Preparar una salida del hospital con lista única, responsables y fechas.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'Reingreso', definicion: 'Volver al hospital poco después de salir. Las primeras semanas son las de mayor riesgo, porque quedan cosas sin resolver y el cuidado cambia de manos [1].' },
    { icono: 'Files', termino: 'Duplicidad', definicion: 'Tomar dos medicamentos que hacen lo mismo. Suele pasar cuando llega uno nuevo y nadie retira el anterior.' },
    { icono: 'Filter', termino: 'Filtración glomerular', definicion: 'Cuánta sangre limpia el riñón por minuto. Se calcula con la creatinina, la edad y el sexo. Se escribe TFG.' },
    { icono: 'ShieldCheck', termino: 'Fase vulnerable', definicion: 'Las semanas que siguen al alta. Se cubren con una llamada temprana, un examen y una revisión pronto [1].' },
  ],
  mapa: {
    centro: 'Los diecinueve días de Cosme',
    ramas: [
      { titulo: 'Se llenó de líquido', icono: 'Droplets', nodos: ['Diclofenaco', 'Media furosemida', 'Antigripal'] },
      { titulo: 'Se cansó el riñón', icono: 'Filter', nodos: ['El trío', 'La congestión'] },
      { titulo: 'Subió el potasio', icono: 'Zap', nodos: ['Losartán repetido', 'Sal de potasio', 'Espironolactona'] },
      { titulo: 'Se protege', icono: 'ShieldCheck', nodos: ['Carvedilol', 'Sacubitrilo/valsartán', 'Dapagliflozina'] },
      { titulo: 'La salida', icono: 'DoorOpen', nodos: ['Una sola lista', 'Llamada al tercer día', 'Examen a la semana'] },
    ],
  },
  secciones: [
    {
      titulo: 'La bolsa sobre la mesa',
      parrafos: [
        'Cuentas. De los medicamentos formulados hay nueve. Fuera de la fórmula hay cuatro cosas más. Trece en total. Entre las personas con insuficiencia cardíaca es común: entre una cuarta parte y la mitad toma diez o más. Y ocho o nueve de cada diez usan además algo sin fórmula, que muchas veces nadie anota [2].',
        'No preguntas «¿por qué tomó esto?». Suena a juicio. Preguntas: «¿Cuándo empezó cada una?». Pilar saca el celular y busca fotos. Cosme va contando.',
        'El primer día, ella le compró una sal «para el corazón». Al cuarto, le dolió la rodilla de tanto estar en cama, y tomó diclofenaco de una caja vieja. Al décimo, un antigripal del supermercado. Y siempre, desde el cine, dulces de regaliz. «Es que con la función no se podía toser», dice.',
        'Falta lo más escondido. En la bolsa hay dos cajas que no deberían estar juntas: sacubitrilo con valsartán, nuevo, y losartán, viejo. «¿El losartán también lo toma?». «Claro. Ese es el de la presión». **Nadie le dijo que el nuevo reemplazaba al otro.**',
        'Y una más. A la salida, la furosemida quedó en dos al día. La caja que hay en la casa dice «una en la mañana», con la letra de otra época. Cosme obedeció a la caja.',
      ],
    },
    {
      titulo: 'Qué causó qué',
      parrafos: [
        'Pesa setenta y siete kilos. Había salido con setenta y uno. La creatinina subió de uno con cinco a dos. El potasio está en 5,6. La presión, en ciento cuatro sobre sesenta y dos. El pulso, en sesenta y ocho. No tiene fiebre, y el electrocardiograma no ha cambiado.',
        'Son tres problemas distintos. Conviene no meterlos en la misma bolsa, porque cada uno tiene sus propios culpables.',
        '**El líquido.** El diclofenaco hizo que el riñón guardara sal, y le quitó efecto al diurético [3]. La furosemida iba a la mitad. El regaliz pudo sumar: también hace retener sodio, y hay un reporte de una persona con falla cardíaca que se descompensó tras años de tomarlo [4]. Cuánto pesó en Cosme, no se sabe.',
        '**El riñón.** Aquí está el trío que ya conoces: un diurético, un bloqueador de la angiotensina y un antiinflamatorio. El mayor riesgo es en el primer mes [5]. La congestión también daña, porque un riñón lleno de sangre que no se devuelve filtra peor.',
        '**Y el potasio.** Sacubitrilo con valsartán, losartán y espironolactona lo retienen los tres. La sal de dieta lo agrega. El riñón ya no lo saca igual. El regaliz hace lo contrario: lo baja. Por eso no te confíes de un solo número. Es el resultado de varios empujones en direcciones opuestas.',
      ],
    },
    {
      titulo: 'El miedo al riñón',
      parrafos: [
        'En la ronda alguien mira la creatinina y dice lo que se suele decir. «Está seco, bajémosle al diurético». Es una frase razonable en otra persona. Cosme tiene seis kilos de más y no puede acostarse.',
        'Tú llevas el dato que falta. «Está congestionado, y tomó diclofenaco quince días». Una creatinina que sube se lee con lo que hay alrededor [1]. **Aquí el riñón no pide menos diurético. Pide que le quiten el antiinflamatorio y el líquido de encima.**',
        'Con creatinina de dos y setenta y dos años, la filtración calculada es de treinta y cinco. Antes era de cuarenta y nueve. Ese número se usa con cuidado, porque la fórmula supone una creatinina quieta, y la de Cosme se está moviendo.',
        'Después alguien propone suspender todo lo del corazón «mientras tanto». Es la otra frase peligrosa. Mientras tanto suele durar meses. Entonces sirve mirar de a uno, con la presión y el potasio en la mano.',
      ],
    },
    {
      titulo: 'Primero sale, después se ajusta',
      parrafos: [
        'El orden importa. Si cambias todo el mismo día, nunca sabrás qué sirvió.',
        '**Primero sale lo que hizo daño.** Diclofenaco, antigripal, sal de potasio y losartán. Son cuatro cajas, y con ellas se va la mayor parte del problema. El amlodipino también: la presión está baja y le hincha los tobillos. Una revisión de las guías propone justo eso, retirar antes lo que baja la presión sin proteger el corazón [1].',
        '**Luego se ajusta.** La furosemida pasa a la vena, por unos días. La espironolactona baja a la mitad. Con potasio entre 5,5 y 5,9 no hace falta borrarla para siempre: se reduce, se quitan los otros culpables y se repite el examen. Si hubiera pasado de seis, se suspendería por un tiempo.',
        '**Y se protege lo que lo sostiene.** El carvedilol sigue en su dosis, porque no está en choque y quitarlo de golpe es riesgoso [1]. Sacubitrilo con valsartán sigue, ahora sin su doble. La dapagliflozina continúa mientras coma y beba. Si queda en ayuno o empeora mucho, se pausa.',
        'Queda la rodilla. Si la olvidas, el diclofenaco vuelve en quince días. En Dinamarca, quienes empezaron ese medicamento tras un infarto o un diagnóstico de falla cardíaca tuvieron **un riesgo sesenta y tres por ciento mayor** de otro infarto, una hospitalización o la muerte [9]. Así que hay plan: acetaminofén en tableta, terapia física y una valoración. El gel se conversa, porque con ese riñón ni siquiera lo que va en la piel es del todo inocente.',
      ],
    },
    {
      titulo: 'La segunda salida',
      parrafos: [
        'A los seis días Cosme pesa setenta y uno con cuatro. Duerme acostado. La creatinina va en uno con siete y el potasio en 4,9. Ya se puede ir. La vez pasada también se podía.',
        'Piensas en lo que falló. Nadie se equivocó de medicamento. **Falló el paso del hospital a la casa.** La fórmula nueva llegó a una mesa donde seguían las cajas viejas, con instrucciones viejas. En las primeras semanas se juntan el líquido que queda, los cambios del riñón y las listas a medias [1].',
        'Esta vez la salida se prepara con Pilar. Una sola lista, con el motivo de cada cosa y con una sección que casi nunca existe: **«Lo que ya no tomo»**. Losartán, amlodipino, diclofenaco, sal de dieta, antigripal. Pilar se lleva la tarea de vaciar el cajón y traer lo que sobre para desecharlo bien.',
        'Luego las fechas, con nombre. Una llamada tuya al tercer día. Potasio y creatinina a la semana, y alguien que los lea ese mismo día. Consulta antes de dos semanas. La vacuna de influenza, hoy, antes de salir: en un ensayo hecho en hospitales, ofrecerla antes del alta redujo las muertes y los reingresos del año siguiente [11].',
        'Falta el reporte. Daño del riñón y descompensación con diclofenaco, duplicidad de losartán, fechas y desenlace. Con paciente, producto, reacción y quien reporta se puede enviar [12]. En una encuesta en Pereira, casi ocho de cada diez personas se habían automedicado alguna vez [13]. Lo de Cosme no fue un descuido raro. Es lo que hace casi todo el mundo.',
      ],
    },
    {
      titulo: 'La marca en la esquina',
      parrafos: [
        'La tarde antes de irse, Cosme te explica su oficio. Una película venía en varios rollos, y en la cabina había dos proyectores. Cuando un rollo estaba por acabarse, en la esquina de la imagen aparecía una marca, un puntico que el público no notaba. Él sí. Tenía unos segundos para encender el otro. «Si uno lo hacía bien, nadie se enteraba del cambio», dice. «Y si no, la sala quedaba a oscuras».',
        'Te quedas pensando en eso. Entre el hospital y la casa también hay un cambio de rollo. Y también hay marcas: más de dos kilos en tres días, otra almohada [14], un dolor que pide una caja vieja.',
        'Entonces le pides que te lo cuente él. «A ver, don Cosme. ¿Cuál es su marca en la esquina?». Lo piensa. «Setenta y tres en la báscula», contesta. «Y si me duele la rodilla, no abro el cajón. Llamo». Pilar lo escribe.',
        'Al tercer día llamas. Pesa setenta y uno con dos. Encontraron otra caja de losartán detrás de los platos. A la semana, el potasio está en 4,8, y hay alguien que lo leyó.',
        'El día veinte no pasa nada. Nadie lo celebra, porque nadie se da cuenta. En el servicio, sobre el tablero de la cama doce, sigue pegado un boleto viejo de cine. Dice: «Función continua».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Diecinueve días en la casa',
      alt: 'Desde el alta se sumaron sal de potasio, diclofenaco y un antigripal; al día 15 empezó el ahogo y al 19 volvió al hospital.',
      hitos: [
        { cuando: 'Día 0', titulo: 'Sale del hospital', texto: '71 kilos. Creatinina de 1,5 y potasio de 4,7. Fórmula nueva, cajas viejas.', tono: 'bien' },
        { cuando: 'Día 1', titulo: 'Sal de dieta', texto: 'Con potasio. La compra su hija, para cuidarlo. Sigue el losartán.', tono: 'alerta' },
        { cuando: 'Día 4', titulo: 'Diclofenaco', texto: 'De una caja antigua, por dolor de rodilla. Tres al día.', tono: 'alto' },
        { cuando: 'Día 10', titulo: 'Antigripal', texto: 'Trae un descongestionante.', tono: 'alerta' },
        { cuando: 'Día 15', titulo: 'Dos almohadas', texto: 'Ya pesaba más. Nadie le dio un límite ni un teléfono.', tono: 'alto' },
        { cuando: 'Día 19', titulo: 'Reingreso', texto: '77 kilos. Creatinina de 2,0 y potasio de 5,6.', tono: 'alto' },
      ],
      nota: 'La llamada del tercer día habría encontrado la sal y el losartán, antes que el diclofenaco.',
      fuente: 'elaboración propia para este caso.',
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Tres problemas, cada uno con sus culpables',
      alt: 'Del reingreso salen tres problemas: congestión, daño del riñón y potasio alto, con las causas de cada uno.',
      origen: 'Reingreso a los 19 días',
      nodos: [
        { icono: 'Droplets', titulo: 'Seis kilos de líquido', efecto: 'Congestión', texto: 'Diclofenaco, furosemida a la mitad y, tal vez, regaliz.', tono: 'alto' },
        { icono: 'Filter', titulo: 'Creatinina de 1,5 a 2,0', efecto: 'Riñón', texto: 'El trío con antiinflamatorio y la propia congestión.', tono: 'alerta' },
        { icono: 'Zap', titulo: 'Potasio de 5,6', efecto: 'Riesgo de arritmia', texto: 'Losartán repetido, sal de potasio, espironolactona y un riñón lento.', tono: 'alerta' },
      ],
      resultado: 'El diclofenaco participa en dos de los tres. Por eso sale primero.',
      nota: 'Es la lectura más probable del caso, no una demostración. En la vida real las causas se mezclan.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Las trece cosas de Cosme',
      alt: 'Tabla con cada medicamento y producto de Cosme, qué se hace y por qué.',
      columnas: ['Qué tomaba', 'Qué se hace', 'Por qué'],
      filas: [
        ['Diclofenaco', 'Sale', 'Retiene sodio y daña el riñón [3]'],
        ['Losartán', 'Sale', 'Repite el efecto del valsartán'],
        ['Sal de dieta con potasio', 'Sale', 'Agrega potasio a quien ya lo retiene [10]'],
        ['Antigripal', 'Sale', 'El descongestionante sube la presión y el pulso'],
        ['Dulces de regaliz', 'Salen', 'Retienen sodio y mueven el potasio [4,7]'],
        ['Amlodipino', 'Sale', 'Presión baja y tobillos hinchados'],
        ['Furosemida', 'Se ajusta', 'Vena por unos días; al salir, dosis escrita y caja nueva'],
        ['Espironolactona', 'Baja a la mitad', 'Potasio de 5,6. Se repite el examen'],
        ['Sacubitrilo/valsartán', 'Se queda', 'Protege, y la presión lo permite'],
        ['Carvedilol', 'Se queda', 'No se quita de golpe [1]'],
        ['Dapagliflozina', 'Se queda', 'Se pausa solo si ayuna o empeora mucho'],
        ['Atorvastatina', 'Se queda', 'Tuvo un infarto'],
        ['Omeprazol', 'Se revisa', 'Lo empezó por el diclofenaco. Sin él, quizá sobre'],
      ],
      nota: 'Es la propuesta para la ronda. Cada cambio lo ordena el equipo tratante.',
      fuente: 'elaboración propia con las referencias señaladas.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'La salida, con fechas y nombres',
      alt: 'Tabla con lo que se hace antes de salir, al tercer día, a la semana y a las dos semanas, y quién responde.',
      columnas: ['Cuándo', 'Qué', 'Quién'],
      filas: [
        ['Antes de salir', 'Lista única, con «Lo que ya no tomo». Peso de referencia: 71. Vacuna de influenza.', 'Farmacia y enfermería, con Pilar'],
        ['Día 3', 'Llamada: peso, ahogo, rodilla, y qué quedó en el cajón.', 'Farmacia'],
        ['Día 7', 'Potasio y creatinina, leídos el mismo día.', 'Se escribe el nombre de quien los lee'],
        ['Antes del día 14', 'Consulta: líquido, presión, dosis de furosemida y de espironolactona.', 'Medicina'],
        ['Mes 1', 'Decidir si la espironolactona vuelve a su dosis. Revisar la rodilla.', 'Medicina, con el dato de farmacia'],
      ],
      nota: 'Con el riñón o el potasio inestables, los exámenes se adelantan.',
      fuente: 'adaptado de la referencia 1.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Creatinina alta no siempre es sequedad',
      texto: 'Mira el peso, las piernas y cómo duerme. Si hay congestión, bajar el diurético puede empeorar también el riñón. Y pregunta siempre por antiinflamatorios.',
      dato: 'Hinchado no es lo mismo que seco',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato',
      titulo: 'La sección que falta en las listas',
      texto: 'Toda fórmula de salida dice qué tomar. Muy pocas dicen qué dejar. Escríbelo con el nombre que aparece en la caja que la persona tiene en su casa.',
      dato: '«Lo que ya no tomo»',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Cuál de estos productos participa a la vez en la congestión y en el daño del riñón de Cosme?',
      opciones: [
        { texto: 'La sal de dieta que le compró su hija.', correcta: false, retro: 'Esa explica parte del potasio. No retiene líquido como la sal común.' },
        { texto: 'El diclofenaco que encontró en una caja.', correcta: true, retro: 'Correcto. Hace guardar sodio y completa el trío que daña el riñón [3,5]. Por eso es el primero en salir.' },
        { texto: 'El losartán que seguía en la mesa.', correcta: false, retro: 'Repite el efecto del valsartán y sube el potasio. Puede afectar el riñón, pero no hace retener líquido.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien propone suspender también carvedilol, sacubitrilo con valsartán y dapagliflozina «hasta que el riñón mejore». ¿Qué respondes?',
      opciones: [
        { texto: 'Que es lo prudente, porque con creatinina de dos ninguno se puede usar.', correcta: false, retro: 'No es así. La filtración calculada es de treinta y cinco. Obliga a vigilar, no a retirarlo todo.' },
        { texto: 'Que se suspendan, siempre que se anote la fecha en que deben volver.', correcta: false, retro: 'Anotar la fecha está bien cuando hay motivo para suspender. Aquí la presión, el pulso y el potasio permiten mantenerlos.' },
        { texto: 'Que primero se retire lo que hizo daño y se repita el examen en unos días.', correcta: true, retro: 'Eso es. Los culpables probables son otros. Quitar lo que protege el corazón, sin necesidad, prepara el siguiente reingreso.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Otro riñón, otra decisión', texto: 'Practica con casos de enfermedad renal crónica y decide qué se ajusta y qué se queda.', boton: 'Resolver casos', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
    { titulo: 'Cierra la unidad', texto: 'Presenta el examen de insuficiencia cardíaca y revisa en qué parte del camino te detienes.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'Un minuto en la ronda',
    enunciado: 'El equipo está frente a la cama doce. Te dan la palabra y tienes un minuto. Ya sabes todo. El reto es decirlo en orden.',
    pasos: [
      { titulo: 'Empieza por el hallazgo', accion: '«Tomó diclofenaco desde el día cuatro, y losartán junto con sacubitrilo y valsartán».', porque: 'Es lo que cambia la conversación. Si lo dejas para el final, ya habrán decidido.' },
      { titulo: 'Une cada cosa con su daño', accion: '«Eso explica buena parte del líquido, de la creatinina y del potasio. Además usaba sal con potasio».', porque: 'Una lista de trece cajas no ayuda. Una causa, sí.' },
      { titulo: 'Propón en orden', accion: '«Propongo retirar esos, y también el amlodipino, bajar la espironolactona a la mitad y repetir potasio mañana».', porque: 'Una propuesta concreta se acepta o se corrige. Una preocupación se olvida.' },
      { titulo: 'Defiende lo que protege', accion: '«Carvedilol, sacubitrilo con valsartán y dapagliflozina pueden seguir: la presión es de 104 y el pulso de 68».', porque: 'Das el número que lo permite, no solo una opinión.' },
      { titulo: 'Cierra con la salida', accion: '«Yo preparo la lista única con la hija y lo llamo al tercer día».', porque: 'Alguien se hace dueño de lo que falló la vez pasada.' },
    ],
    conclusion: 'Tardaste cincuenta segundos. La médica cambió una cosa: quiso el potasio esa misma noche. Tenía razón, y quedó anotado.',
  },
  practica: {
    titulo: 'La segunda bolsa',
    objetivo: [1, 2, 3],
    enunciado: 'Reingresa una mujer de sesenta y ocho años con fracción de eyección de 30 %. Salió hace veinticinco días. Subió cuatro kilos. Creatinina de 1,1, igual que antes. Potasio de 4,3. Presión de 98 sobre 60 y pulso de 96. En la bolsa hay sacubitrilo con valsartán, espironolactona, empagliflozina y furosemida, casi completas. El bisoprolol no está. Hay prednisolona, terminada hace una semana, por una bronquitis. Y una hoja de una nutricionista que recomienda caldos «para recuperar fuerza».',
    preguntas: ['¿Qué falta en la bolsa y qué podría explicar?', '¿Qué causas ves para el líquido?', '¿Por qué aquí no sospechas del riñón ni del potasio?', '¿Qué propones primero?'],
    pistas: ['Mira el pulso. ¿Qué medicamento lo estaba frenando?', 'Dos cosas de la bolsa traen o retienen sodio.', 'Que los frascos estén «casi completos» significa algo.'],
    solucion: [
      'Falta el bisoprolol. Un pulso de noventa y seis hace pensar que lo dejó. Pregunta cuándo y por qué: tal vez alguien se lo suspendió por la bronquitis.',
      'La furosemida que no se tomó, la prednisolona, que retiene sodio, y los caldos, que lo aportan. La infección también pudo empujar.',
      'La creatinina no cambió y el potasio es normal. El problema es líquido y tratamiento sin tomar.',
      'Primero, averiguar qué toma de verdad y desde cuándo no. Se trata la congestión. El betabloqueador no se reinicia de golpe en su dosis anterior: el equipo decide cuándo y con cuánto, cuando esté estable. Y se prepara una salida con llamada, porque lo que falló fue la casa.',
    ],
  },
  caso: {
    titulo: 'La llamada del tercer día',
    objetivo: 4,
    contexto: 'Llamas a un hombre que salió del hospital hace tres días. Pesa lo mismo que al salir y respira bien. Te cuenta, de paso, que en la farmacia del barrio no había espironolactona, y que mientras tanto sigue con el losartán «que tenía guardado». En su lista está sacubitrilo con valsartán.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Lo felicitas por el peso y dejas el resto para la consulta de la otra semana.', correcta: false, retro: 'El peso está bien, pero toma dos bloqueadores de la angiotensina. En una semana puede haber daño.' },
      { texto: 'Le pides que hoy deje el losartán, confirmas la lista y gestionas la espironolactona.', correcta: true, retro: 'Correcto. El losartán ya estaba retirado en su lista, así que solo confirmas esa orden. Luego avisas al equipo, consigues lo que falta y revisas si conviene adelantar el potasio.' },
      { texto: 'Le pides que deje sacubitrilo con valsartán hasta que consiga la espironolactona.', correcta: false, retro: 'Quedaría sin dos de los medicamentos que lo protegen. El que sobra es el losartán.' },
      { texto: 'Le dices que doble el losartán, para compensar la espironolactona que le falta.', correcta: false, retro: 'No la reemplaza, y aumentaría el riesgo para el riñón, la presión y el potasio.' },
    ],
  },
  errores: [
    { error: 'Pensar que un reingreso significa que la persona no hizo caso.', correccion: 'Cosme hizo caso a todo, incluso a la caja vieja. Busca qué falló en la entrega de la información.' },
    { error: 'Agregar un medicamento nuevo sin retirar el que reemplaza.', correccion: 'Nombra en voz alta el que sale y escríbelo en la lista.' },
    { error: 'Bajar el diurético solo porque subió la creatinina.', correccion: 'Mira si hay congestión y si hubo un antiinflamatorio [1].' },
    { error: 'Suspender todo lo que protege el corazón ante un potasio de 5,6.', correccion: 'Se retiran los culpables, se ajusta la espironolactona y se repite el examen.' },
    { error: 'Dar de alta sin resolver el dolor.', correccion: 'El dolor vuelve primero que la cita. Sale con un plan para la rodilla.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos preguntas reconstruyen los días en la casa?', respuesta: 'Cuándo empezó cada cosa, y qué siguió tomando de lo que tenía antes.' },
    { objetivo: 2, pregunta: '¿Qué subió el potasio de Cosme?', respuesta: 'El losartán repetido, la sal de dieta con potasio y la espironolactona, con un riñón que lo sacaba más lento.' },
    { objetivo: 3, pregunta: '¿En qué orden se hacen los cambios?', respuesta: 'Primero sale lo que hizo daño. Luego se ajusta el diurético y la espironolactona. Y se protege lo que sostiene el corazón.' },
    { objetivo: 3, pregunta: '¿Por qué no se le bajó la furosemida?', respuesta: 'Porque tenía seis kilos de líquido. La creatinina subió por el antiinflamatorio y la congestión, no por sequedad.' },
    { objetivo: 4, pregunta: '¿Qué lleva una buena salida del hospital?', respuesta: 'Una lista única que diga también qué ya no se toma, un peso de referencia, una llamada en pocos días, exámenes a la semana y una consulta antes de dos semanas.' },
  ],
  resumen: [
    'Un reingreso se explica en la casa: cajas, fechas y lo que nadie retiró.',
    'Líquido, riñón y potasio son tres problemas, cada uno con sus culpables.',
    'Primero sale lo que hizo daño. Lo que protege el corazón se defiende con números.',
    'La lista de salida debe decir también qué ya no se toma.',
    'Llamada en pocos días, exámenes a la semana y consulta antes de dos semanas [1].',
  ],
  referencias: [CRACIUN, STOLFO, ABDIN, KURISU, LAPI, MEDFORD, PATEL, ELNOUR, SCHMIDT, KUSUNOKI, PANDA2, LOMELI, MACHADO, JAARSMA],
  keywords: ['caso integrador', 'reingreso por insuficiencia cardíaca', 'conciliación de medicamentos', 'duplicidad', 'diclofenaco', 'enfermedad renal crónica', 'hiperpotasemia', 'automedicación', 'alta hospitalaria'],
};
