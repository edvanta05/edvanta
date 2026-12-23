/**
 * Eloísa y las personas de la práctica y del caso son ficticias, construidas para estudiar.
 *
 * Texto completo: ficha técnica europea de metformina (CIMA), LaMoia 2021, Ma 2022, Song 2016 (dolutegravir), Dujic 2015 (OCT1),
 *   ADA-KDIGO 2022, revisión de la EMA, consenso ADA/EASD 2026. Solo resumen: Graham 2011, Müller 2015, Ito 2021, Lazarus 2018.
 *
 * Diferencias entre fuentes:
 *   Semivida: cerca de 5 horas en Graham 2011 y 6,5 en la ficha técnica. La lectura dice «unas cinco o seis horas».
 *   Mecanismo: LaMoia 2021 defiende el freno de la glicerol-3-fosfato deshidrogenasa mitocondrial; Ma 2022, una vía de los lisosomas,
 *   en ratones. Las dos se cuentan como hipótesis.
 *   El ensayo de trimetoprim fue con 12 voluntarios sanos. No midió acidosis láctica ni probó un ajuste de dosis.
 */
import { graham, lamoia, trimetoprim, cimaMet, ito, oct1, pen2, consenso, adaKdigo, dolutegravir, lazarus } from './fuentes.mjs';

export default {
  titulo: 'Metformina: mecanismo, farmacocinética, función renal y seguridad',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. La clase de hoy sigue el viaje de una tableta de metformina, desde el intestino hasta la orina. Es un viaje raro, porque la molécula casi no puede cruzar una puerta sin que alguien la cargue. Y ahí está la explicación de lo bueno, de lo molesto y de lo peligroso.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar cómo entra la metformina a la célula, cómo la expulsa el riñón, y por qué un antibiótico corriente y dos días de diarrea pueden cambiar una dosis que llevaba años funcionando.',
  gancho: {
    titulo: 'Tres días de antibiótico',
    texto: 'Eloísa tiene setenta y un años y un cultivo de peras en Nuevo Colón. Toma metformina desde hace nueve, tres tabletas de 850 al día, y nunca le ha dado problemas. El lunes le formularon trimetoprim con sulfametoxazol por una infección urinaria. El miércoles empezó con vómito y diarrea. Hoy es jueves. Su nieto llega a la farmacia por suero oral y pregunta, de paso: «Mi abuela está muy débil, pero juiciosa. No ha dejado ni una pastilla». Tiene la foto de su último examen: filtración de 48. Hay tres piezas sobre el mostrador, y ninguna, sola, parece grave.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Personal de una farmacia registra cajas de medicamentos con un lector y una tableta.',
      pie: 'Registrar bien cada caja importa. Pero algunas alarmas solo aparecen al conversar con quien viene por otra cosa.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/colon-con-metformina-cuatro-grados.webp', ancho: 708, alto: 327,
      credito: { fuente: 'Schreuder N, Klarenbeek H, Vendel BN, et al. Ann Nucl Med. 2020;34(11):833–9, figura 1', url: 'https://doi.org/10.1007/s12149-020-01509-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuatro tomografías con glucosa marcada, de cuatro personas. El intestino grueso capta cada vez más, desde casi nada en la primera hasta una mancha oscura y continua en la cuarta.',
      pie: 'Cada imagen es de una persona distinta. Lo oscuro es glucosa marcada. De izquierda a derecha, el intestino grueso capta más: son los cuatro grados que usó el estudio. En quienes toman metformina esta captación suele aumentar, y puede tapar una lesión. Por eso el servicio de imágenes pregunta por ella. La imagen no dice cuánto baja la glucosa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/lisosomas-con-dosis-baja-de-metformina.webp', ancho: 478, alto: 240,
      credito: { fuente: 'Ma T, Tian X, Zhang B, et al. Nature. 2022;603(7899):159–65, figura 1', url: 'https://doi.org/10.1038/s41586-022-04431-8', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestran las imágenes de la parte A. Se convirtió a formato web.' },
      alt: 'Células de hígado de ratón teñidas de verde. Con una dosis baja de metformina, el verde brilla menos que en las células sin tratar.',
      pie: 'Células de hígado de ratón. El verde brilla cuando los lisosomas, las bolsas de reciclaje de la célula, están ácidos. Con metformina en dosis baja durante dos horas, brilla menos. Es una pista sobre el mecanismo. Son células de ratón en un laboratorio, no personas en tratamiento.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si un medicamento no lo transforma el hígado, ¿puede tener interacciones?',
      respuesta: 'Sí. Hay interacciones que ocurren en las puertas y no en las enzimas. Dos medicamentos pueden pelear por el mismo transportador del riñón.',
    },
    {
      pregunta: 'Antes de leer: ¿cuál de las tres piezas de Eloísa te preocupa más, y por qué?',
      respuesta: 'Guarda tu respuesta. Al final verás que el peligro no está en una pieza, sino en que coincidan.',
    },
  ],
  objetivos: [
    'Describir cómo la metformina cruza las membranas sin poder hacerlo sola.',
    'Distinguir lo que se sabe de su mecanismo de lo que todavía se discute.',
    'Explicar por qué el riñón la expulsa más rápido de lo que filtra.',
    'Reconocer los medicamentos que frenan su salida.',
    'Decidir qué hacer cuando una persona que la toma se deshidrata.',
  ],
  conceptos: [
    { icono: 'Magnet', termino: 'Catión orgánico', definicion: 'Una molécula con carga positiva. En el cuerpo, la metformina lo es casi por completo: más del 99 % va cargada [1].' },
    { icono: 'Truck', termino: 'Transportador', definicion: 'Una proteína de la membrana que carga moléculas de un lado al otro. A la metformina la mueven los de la familia OCT y MATE [2,3].' },
    { icono: 'Filter', termino: 'Secreción tubular', definicion: 'El túbulo del riñón toma moléculas de la sangre y las bota a la orina, sin esperar a que el filtro las deje pasar.' },
    { icono: 'Flame', termino: 'Gluconeogénesis', definicion: 'Fabricar glucosa nueva a partir de otras piezas, como el lactato y el glicerol. Ocurre sobre todo en el hígado.' },
    { icono: 'AlertTriangle', termino: 'Acidosis láctica', definicion: 'Lactato que se acumula y vuelve ácida la sangre. Es rara y grave. Se busca atención de urgencia [4].' },
  ],
  mapa: {
    centro: 'El viaje de la metformina',
    ramas: [
      { titulo: 'Entra cargada', icono: 'Truck', nodos: ['Intestino', 'OCT1 en el hígado', 'Molestias digestivas'] },
      { titulo: 'Trabaja', icono: 'Flame', nodos: ['Menos glucosa nueva', 'Mecanismo en discusión'] },
      { titulo: 'Sale entera', icono: 'Filter', nodos: ['OCT2', 'MATE', 'Nada en el hígado'] },
      { titulo: 'Se atasca', icono: 'AlertTriangle', nodos: ['Filtración baja', 'Deshidratación', 'Trimetoprim', 'Dolutegravir'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una molécula que no puede cruzar sola',
      parrafos: [
        'Empecemos por un dato de química que lo explica casi todo. La metformina anda por el cuerpo **con carga eléctrica positiva** [1]. Las membranas de las células son de grasa. Y una molécula con carga no se disuelve en grasa.',
        '¿Entonces cómo pasa? Necesita que la carguen. En el intestino y en el hígado hay proteínas que mueven moléculas positivas. La más conocida se llama **OCT1** [2]. Piensa en un torniquete con un operario: si hay fila, se espera.',
        'De ahí salen tres consecuencias. La primera: se absorbe a medias. De cada tableta, llega a la sangre cerca de la mitad. El resto se queda en el intestino [4].',
        'La segunda: el intestino acumula mucha metformina, y con ella cambia el tránsito de la glucosa. En un estudio con personas, se vio que la glucosa marcada pasaba de la sangre a la pared del intestino, y de ahí a la luz [5].',
        'La tercera la conoce cualquiera que haya empezado el tratamiento: **la diarrea**. Un estudio de Escocia miró los genes. Quienes tenían un OCT1 débil abandonaban más la metformina por molestias. Si además tomaban un medicamento que frena OCT1, las cuentas empeoraban: unas cuatro veces más probabilidad de no tolerarla [6].',
        'Así que cuando alguien te diga «a mí esa pastilla me cae mal», créele. Puede que su torniquete funcione distinto.',
      ],
    },
    {
      titulo: 'Qué hace adentro, y qué no sabemos',
      parrafos: [
        'Ya entró al hígado. ¿Qué hace? El resultado es claro: el hígado fabrica menos glucosa nueva. El cómo lleva décadas de debate, y te conviene saber contarlo sin inventar certezas.',
        'Durante años se repitió una explicación: la metformina frena el complejo uno de la mitocondria, la célula se queda corta de energía, y se enciende un sensor llamado AMPK. El problema es la dosis. Para ver ese freno, en el laboratorio usaron concentraciones decenas de veces mayores que las de una persona que toma sus tabletas [2].',
        'Hoy hay dos ideas fuertes que sí funcionan con dosis reales.',
        'La primera dice que frena una enzima que mueve electrones hacia la mitocondria. Con ese freno, el hígado no logra convertir el **lactato** y el **glicerol** en glucosa [2]. Guarda la palabra lactato. Va a volver.',
        'La segunda dice que, en dosis bajas, la metformina se une a una proteína de los lisosomas y enciende AMPK por otro camino, sin apagar la energía. Se vio en células y en ratones [7].',
        '¿Cuál es la verdadera? Todavía no se sabe. Puede que haya algo de las dos. Lo que sí puedes afirmar es que no aprieta el páncreas. Por eso, sola, no causa hipoglucemia [8].',
      ],
    },
    {
      titulo: 'La salida: más bomba que colador',
      parrafos: [
        'Ahora el riñón. Y aquí hay una sorpresa.',
        'Si el riñón solo filtrara la metformina, la sacaría al mismo ritmo que la creatinina. Pero la saca **unas cuatro veces más rápido** [1]. No es un colador. Es una bomba.',
        'La bomba tiene dos piezas. La primera, OCT2, toma la metformina de la sangre y la mete en la célula del túbulo. La segunda, MATE, la empuja de la célula a la orina [3]. Entrada y salida, como una esclusa.',
        'No pasa por el hígado para transformarse. No tiene metabolitos. En unas cinco o seis horas la sangre pierde la mitad [1,4]. Todo depende de esa puerta.',
        'Por eso la filtración manda en la dosis. La ficha europea pone techos: hasta 3.000 miligramos al día si es de 60 o más, 2.000 entre 45 y 59, y 1.000 entre 30 y 44. Con menos de 30 está contraindicada [4]. Las asociaciones americanas de diabetes y riñón trabajan con los mismos escalones de filtración [9].',
        'Haz la cuenta de Eloísa. Tres tabletas de 850 suman 2.550. Con una filtración de 48, el techo es 2.000. Lleva quién sabe cuánto tiempo **por encima**, y nadie lo había notado, porque se sentía bien.',
      ],
    },
    {
      titulo: 'Cuando otro medicamento se atraviesa en la puerta',
      parrafos: [
        'Vamos con la segunda pieza: el antibiótico.',
        'El **trimetoprim** también usa esa esclusa, y la frena. En un ensayo con doce voluntarios sanos, la metformina en sangre subió cerca de un treinta por ciento, y el riñón la sacó una cuarta parte más despacio [3].',
        'En una persona sana, eso no se siente. Pero suma. Eloísa ya venía pasada de dosis, con un riñón que filtra la mitad. Y ese treinta por ciento cae encima.',
        'Hay otro nombre que debes tener en la cabeza: el **dolutegravir**, que se usa para el virus de la inmunodeficiencia humana. Tomado una vez al día, casi duplica la metformina en sangre. Dos veces al día, la multiplica por dos y medio [10]. Se pueden usar juntos, pero alguien tiene que vigilar y ajustar.',
        'La ficha técnica suma a la lista la cimetidina, la ranolazina, el vandetanib y el isavuconazol [4].',
        'Fíjate en lo que todos tienen en común. Ninguno toca una enzima del hígado. Si solo buscas interacciones de citocromos, a la metformina no le vas a encontrar ninguna. Hay que mirar las puertas.',
      ],
    },
    {
      titulo: 'Por qué el lactato puede volverse un problema',
      parrafos: [
        'Falta la tercera pieza: el vómito y la diarrea. Y aquí vuelve la palabra que te pedí guardar.',
        'El cuerpo produce lactato todo el día. El hígado lo recoge y lo convierte en glucosa. La metformina reduce, justamente, ese reciclaje [2]. Con una cantidad normal de metformina, no pasa nada: sobra capacidad.',
        'Ahora junta las cosas. Una persona se deshidrata. Al riñón le llega menos sangre, filtra menos, y la metformina se acumula. A los tejidos también les llega menos oxígeno, y producen más lactato. Entra más y sale menos. Eso es la **acidosis láctica**.',
        'Seamos justos con el tamaño del riesgo. Es rara. En un estudio con miles de personas, el peligro no aumentó de forma clara mientras la filtración fue de 30 o más. Por debajo de 30, se duplicó [11]. La metformina no es una bomba de tiempo. El problema es la caída brusca del riñón.',
        'Por eso la ficha es muy concreta. Con diarrea o vómito intensos, fiebre, o si la persona toma poco líquido, la metformina **se interrumpe por un tiempo** y se consulta [4].',
        '¿Y qué señales obligan a ir a urgencias? Respiración rápida o con esfuerzo, dolor de abdomen, calambres, una debilidad que tumba, cuerpo frío [4].',
      ],
    },
    {
      titulo: 'El jueves, en el mostrador',
      parrafos: [
        'Volvamos con el nieto. Tienes su foto en la mano y tres piezas: una dosis por encima del techo, un antibiótico que frena la salida, y dos días perdiendo líquido.',
        'No le vendes el suero y ya. Le haces preguntas cortas. ¿Está orinando? Poco. ¿Tolera el agua? A medias. ¿Respira rápido, está confundida, tiene dolor de barriga? Llama a la casa. Respira normal y habla claro, pero se marea al levantarse.',
        'Le explicas que hoy hay que valorarla, no mañana. Y le das el mensaje que trae la propia ficha: con vómito y diarrea así, la metformina se detiene mientras la ven [4]. Escribes en una hoja la dosis, la filtración de 48, el nombre del antibiótico y la fecha en que empezó. Esa hoja vale más que cualquier discurso.',
        'En el centro de salud le hacen exámenes. La filtración había bajado a 33. El lactato, normal. La hidratan, le cambian el antibiótico y le dicen que espere.',
        'Diez días después la filtración vuelve a 47. El médico retoma la metformina, pero en 1.700 al día, que sí cabe bajo su techo. Eloísa viene ella misma a contártelo, con una bolsa de peras. «Yo creía que ser juiciosa era no dejar ninguna», te dice. Desde ese día tiene un papel pegado en la nevera: si hay vómito o diarrea, primero llamar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'De la sangre a la orina, puerta por puerta',
      alt: 'Esquema del recorrido: OCT1 mete la metformina al hígado, donde baja la fabricación de glucosa. Luego OCT2 la mete a la célula del riñón y MATE la bota a la orina. Si se frena la salida, se acumula en la sangre.',
      origen: 'Metformina en la sangre, sin transformar',
      nodos: [
        { dibujo: 'higado', titulo: 'OCT1 en el hígado', efecto: 'Entra a la célula', texto: 'Baja la glucosa nueva. El hígado no la transforma.', tono: 'bien' },
        { dibujo: 'rinon', titulo: 'OCT2 en el túbulo', efecto: 'Sale de la sangre', texto: 'La frenan el dolutegravir y la cimetidina, entre otros.', tono: 'normal' },
        { icono: 'DoorOpen', titulo: 'MATE en el túbulo', efecto: 'Pasa a la orina', texto: 'Es el punto que más frena el trimetoprim.', tono: 'alerta' },
      ],
      resultado: 'El riñón la saca unas cuatro veces más rápido de lo que filtra. Si una puerta se frena, sube en la sangre.',
      fuente: 'Elaborado con las referencias [1-4].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Cuánto sube la metformina con cada compañía',
      alt: 'Gráfico de barras del aumento de metformina en sangre: con trimetoprim sube cerca de treinta por ciento, con dolutegravir una vez al día casi ochenta, y con dolutegravir dos veces al día casi ciento cincuenta.',
      eje: 'Aumento de la exposición, en porcentaje',
      barras: [
        { etiqueta: 'Trimetoprim, dos veces al día', valor: 29.5, rotulo: '30 %', tono: 'normal' },
        { etiqueta: 'Dolutegravir, una vez al día', valor: 79, rotulo: '79 %', tono: 'alerta' },
        { etiqueta: 'Dolutegravir, dos veces al día', valor: 145, rotulo: '145 %', tono: 'alto' },
      ],
      nota: 'Son estudios cortos en voluntarios sanos, con riñones sanos. No dicen cuánto sube en una persona con filtración baja.',
      fuente: 'Elaborado con las referencias [3,10].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'El techo de la dosis según la filtración',
      alt: 'Tabla con la dosis máxima diaria: tres mil miligramos con filtración de sesenta o más, dos mil entre cuarenta y cinco y cincuenta y nueve, mil entre treinta y cuarenta y cuatro, y contraindicada por debajo de treinta.',
      columnas: ['Filtración, mL/min', 'Máximo al día', 'Qué revisar'],
      filas: [
        ['60 o más', '3.000 mg', 'Filtración al menos una vez al año'],
        ['45 a 59', '2.000 mg', 'Factores de riesgo de acidosis láctica'],
        ['30 a 44', '1.000 mg', 'Cada tres a seis meses; no todas las guías aceptan empezarla aquí'],
        ['Menos de 30', 'Contraindicada', 'Avisar el mismo día a quien la formula'],
      ],
      nota: 'Techos de la ficha técnica europea. El máximo de cada producto puede ser menor: confírmalo en su inserto.',
      fuente: 'Elaborada con las referencias [4,9].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Vómito, diarrea o fiebre: se detiene y se consulta',
      texto: 'Si la persona pierde líquido o casi no toma, la metformina se interrumpe y se consulta. Respiración rápida, dolor de abdomen, calambres o mucha debilidad: urgencias [4].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Alguien afirma: «La metformina actúa porque bloquea el complejo uno de la mitocondria, eso está demostrado». ¿Qué respondes?',
      opciones: [
        { texto: 'Que es cierto y que por eso causa hipoglucemia', correcta: false, retro: 'Sola no causa hipoglucemia, porque no estimula la insulina. Y ese mecanismo se discute.' },
        { texto: 'Que se vio con dosis mucho más altas que las de una persona', correcta: true, retro: 'Correcto. Hay hipótesis mejores con dosis reales, y ninguna es definitiva.' },
        { texto: 'Que es falso, porque solo trabaja dentro del intestino', correcta: false, retro: 'El intestino participa, pero el hígado también. Pasar de una certeza a otra no ayuda.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Revisas las fórmulas de alguien que toma metformina. ¿Cuál de estas compañías puede frenar su salida?',
      opciones: [
        { texto: 'Dolutegravir', correcta: true, retro: 'Sí. Frena el transporte en el riñón y casi duplica la metformina en sangre con una toma al día.' },
        { texto: 'Atorvastatina', correcta: false, retro: 'Se transforma en el hígado con enzimas que la metformina no usa. No es una interacción de la ficha.' },
        { texto: 'Levotiroxina', correcta: false, retro: 'No compite por la esclusa del riñón. Aquí la que hay que mirar es la que frena transportadores.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Un hombre que toma metformina lleva un día con diarrea fuerte y casi no tolera líquidos. ¿Qué le dices?',
      opciones: [
        { texto: 'Que tome la mitad de la dosis y espere dos días', correcta: false, retro: 'Partir la dosis no evita que se acumule si el riñón se está quedando sin agua.' },
        { texto: 'Que siga igual, porque el azúcar se le puede subir', correcta: false, retro: 'Es justo lo que hizo Eloísa. El riesgo inmediato es la acumulación.' },
        { texto: 'Que la detenga por ahora y consulte hoy', correcta: true, retro: 'Eso dice la ficha técnica. Se retoma cuando lo indique quien lo valora, con el riñón estable.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Busca las puertas en la monografía',
      texto: 'Abre la monografía de la metformina, ve a las interacciones y separa las que ocurren por transportadores.',
      boton: 'Consultar la metformina', ruta: '/vademecum/metformina',
    },
    {
      titulo: 'Ponle un riñón cansado al problema',
      texto: 'Resuelve el caso de enfermedad renal crónica y calcula el techo de cada medicamento antes de responder.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una fórmula nueva y una dosis vieja',
    enunciado: 'Un hombre de 44 años toma 1.000 mg de metformina dos veces al día. Su filtración es de 92. En el programa de infectología le cambiaron el tratamiento y ahora toma dolutegravir una vez al día. Viene por las dos cajas y dice que se siente perfecto.',
    pasos: [
      { titulo: 'Descarta lo que no es', accion: 'Confirmas la filtración: 92. Su dosis está por debajo del techo de la ficha.', porque: 'El riñón está sano. El problema, si aparece, no vendrá de la filtración.' },
      { titulo: 'Mira la puerta', accion: 'Reconoces que el dolutegravir frena la secreción de metformina.', porque: 'Con una toma al día, la exposición sube cerca de 79 % [10].' },
      { titulo: 'Traduce el porcentaje', accion: 'Multiplicas: 2.000 por 1,79 son unos 3.580.', porque: 'Es una comparación para entender el tamaño del cambio: su cuerpo vería algo parecido a tomar más de 3.500 mg al día. No es una fórmula para ajustar.' },
      { titulo: 'Avisa antes de que haya síntomas', accion: 'Llamas al programa y propones revisar la dosis de metformina. Le explicas a él las señales de alarma y qué hacer si se deshidrata.', porque: 'No se suspende el dolutegravir por esto. Quien formula decide el ajuste y el control.' },
    ],
    conclusion: 'La filtración estaba perfecta y aun así había que actuar. El riñón no estaba enfermo: tenía la puerta ocupada.',
  },
  practica: {
    titulo: 'Tres personas y una tomografía', objetivo: [3, 4, 1],
    enunciado: 'Primera persona: filtración de 38, toma 850 mg dos veces al día. Segunda: filtración de 70, toma 1.000 mg dos veces al día y le acaban de formular trimetoprim con sulfametoxazol por tres días; se siente bien. Tercera: toma metformina y tiene programada una tomografía con glucosa marcada para buscar un tumor.',
    preguntas: [
      '¿La primera está dentro de su techo?',
      '¿Qué haces con la segunda?',
      '¿Por qué la tercera debe contar que toma metformina?',
    ],
    pistas: [
      'Suma el día completo y busca el renglón de 30 a 44.',
      'Compara con Eloísa: ¿cuántas de las tres piezas tiene?',
      'Piensa dónde se acumula la metformina y qué hace la glucosa ahí.',
    ],
    solucion: [
      'La primera toma 1.700 mg al día y su techo es de 1.000. Está pasada. Se avisa a quien la formula.',
      'La segunda tiene una sola pieza: un freno corto, con buen riñón y sin deshidratación. Se deja constancia, se explica qué vigilar y se insiste en consultar si aparece vómito o diarrea.',
      'En la tercera, la metformina aumenta la glucosa marcada en el intestino y puede tapar una lesión. El servicio de imágenes le dirá si debe suspenderla y cuándo.',
    ],
  },
  caso: {
    titulo: 'La cirugía del martes', objetivo: [5, 3],
    contexto: 'Una mujer de 58 años toma metformina, 1.000 mg dos veces al día. Su filtración es de 81. El martes le operan una rodilla con anestesia espinal. «¿Me la tomo el martes con un sorbito de agua?», pregunta el viernes.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que el martes no la tome y confirme el plan con anestesia', correcta: true, retro: 'Correcto. La ficha pide suspenderla en el momento de la cirugía y retomarla no antes de 48 horas o al volver a comer, con el riñón revisado y estable.' },
      { texto: 'Que la tome como siempre, porque su riñón está muy bien', correcta: false, retro: 'Su riñón está bien hoy. La cirugía y el ayuno pueden cambiarlo en horas.' },
      { texto: 'Que la deje desde hoy viernes y vuelva a tomarla en un mes', correcta: false, retro: 'Son demasiados días sin tratamiento, y no hace falta. La pausa es corta y la define el equipo.' },
    ],
  },
  errores: [
    { error: 'Buscar solo interacciones de enzimas del hígado.', correccion: 'La metformina no se transforma. Sus interacciones importantes ocurren en los transportadores del riñón [4].' },
    { error: 'Pensar que la dosis de hace años sigue siendo la correcta porque la persona se siente bien.', correccion: 'La filtración baja sin avisar. Se calcula al menos una vez al año, y más seguido si es mayor o tiene riesgo renal [4].' },
    { error: 'Felicitar a quien no dejó ni una tableta durante una gastroenteritis.', correccion: 'Con pérdida de líquidos se interrumpe de forma temporal y se consulta. Retomarla también se decide con un profesional [4].' },
    { error: 'Suspenderla para siempre por miedo a la acidosis láctica.', correccion: 'Con una filtración de 30 o más, el riesgo no aumentó de forma clara en un estudio grande. Quitarla sin motivo también tiene costo [11].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la metformina necesita transportadores?', respuesta: 'Porque lleva carga positiva y no puede cruzar sola una membrana de grasa.' },
    { objetivo: 2, pregunta: '¿Qué se sabe con certeza de su mecanismo y qué no?', respuesta: 'Se sabe que el hígado fabrica menos glucosa. No está cerrado cuál es la pieza exacta a la que se une.' },
    { objetivo: 3, pregunta: '¿Qué prueba que el riñón la expulsa y no solo la filtra?', respuesta: 'Que la saca unas cuatro veces más rápido que la creatinina. Eso solo se logra con secreción.' },
    { objetivo: 4, pregunta: 'Nombra cuatro medicamentos que frenan su salida por el riñón.', respuesta: 'Dolutegravir, trimetoprim, cimetidina y ranolazina. También vandetanib e isavuconazol.' },
    { objetivo: 5, pregunta: '¿Qué tres piezas coincidieron en Eloísa?', respuesta: 'Una dosis por encima de su techo, un antibiótico que frena la salida y dos días de deshidratación.' },
  ],
  resumen: [
    'La metformina viaja con carga positiva: entra y sale con ayuda de transportadores.',
    'Baja la glucosa que fabrica el hígado. El mecanismo exacto todavía se discute.',
    'El riñón la expulsa entera y rápido. Por eso la filtración pone el techo de la dosis.',
    'Trimetoprim y dolutegravir frenan la salida aunque el riñón esté sano.',
    'Con vómito, diarrea o fiebre, se interrumpe y se consulta.',
  ],
  keywords: ['metformina', 'farmacocinética', 'OCT1', 'OCT2', 'MATE', 'acidosis láctica', 'trimetoprim', 'dolutegravir', 'tasa de filtración glomerular', 'gluconeogénesis'],
  referencias: [graham, lamoia, trimetoprim, cimaMet, ito, oct1, pen2, consenso, adaKdigo, dolutegravir, lazarus],
};
