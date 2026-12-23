/**
 * El caso de Aída y Brayan es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Fuentes abiertas el 23-dic-2026, todas en texto completo: Galicia-Garcia 2020, Martin 2017, consensos ADA/EASD de 2026
 *   (tipo 1 y tipo 2), Thiel 2021, Gutmann 2020, Bradley 2015, LaMoia 2021 y el consenso de crisis hiperglucémicas de 2024.
 *
 * Diferencia con el curso de Diabetes: allá se aprende a clasificar a la persona. Aquí se parte del fármaco y se
 *   pregunta qué pieza toca y si esa pieza todavía está.
 *
 * Decisiones:
 *   La campana del colegio es una comparación propia.
 *   El sitio exacto donde actúa la metformina sigue en discusión (LaMoia 2021): se dice así en el texto.
 */
import { GALICIA, KATP, T1D26, THIEL, GUTMANN, BRADLEY, LAMOIA, T2D26, CRISIS } from './fuentes.mjs';

export default {
  titulo: 'Fisiopatología de la DM1 y DM2 y dianas farmacológicas',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. En la clase anterior aprendiste cuatro verbos. Hoy vas a ver qué pasa cuando el verbo es correcto y la persona no: la misma tableta, dos parientes y dos resultados opuestos. La explicación está en una pieza del tamaño de una proteína.' },
  objetivo: 'El objetivo de esta clase es que relaciones cada familia de antidiabéticos con la pieza que toca, y que puedas predecir en cuál diabetes va a servir, en cuál no y en cuál puede hacer daño.',
  gancho: {
    titulo: 'La tableta que le servía a la tía',
    texto: 'Aída tiene cincuenta y siete años y vende queso en la plaza de Planeta Rica, Córdoba. Lleva ocho años con diabetes y la gliclazida le funciona. Su sobrino Brayan, de veintiocho, arregla celulares. Hace seis semanas vive con sed, y se le están cayendo los pantalones. Un examen de la empresa salió con glucosa de 294. «Eso es de familia», le dijo la tía, y le regaló una tira de sus tabletas. Hoy, cinco días después, Brayan está frente a ti con la tira vacía. «Véndame otra caja, que esta como que salió mala. Tengo el azúcar en 331».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional con bata blanca muestra un pastillero a un grupo de personas sentadas en círculo.',
      pie: 'Compartir medicamentos suele hacerse con cariño. Por eso conviene hablar del tema antes de que pase.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/receptor-de-insulina-con-cuatro-insulinas.webp', ancho: 749, alto: 373,
      alt: 'Modelo tridimensional de una proteína en forma de letra T, vista desde dos ángulos. Sobre ella hay cuatro piezas pequeñas de color rojo oscuro.',
      pie: 'El receptor de insulina humano, visto de frente y girado. Tiene forma de T. Las cuatro piezas de color rojo oscuro, marcadas «Ins», son moléculas de insulina. Los autores usaron mucha más insulina de la que circula en el cuerpo para llenar todos los sitios. No quiere decir que en una persona siempre haya cuatro pegadas.',
      credito: { fuente: 'Gutmann T, Schäfer IB, Poojari C, et al. J Cell Biol. 2019;219(1):e201907210, figura 2', url: 'https://doi.org/10.1083/jcb.201907210', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/glut4-en-musculo-antes-y-despues-de-glucosa.webp', ancho: 654, alto: 489,
      alt: 'Doce fotos de microscopio de fibras de músculo, en tres filas: antes, a los 30 minutos y a los 60 minutos. En verde, puntos dispersos y bordes brillantes; en rojo, el contorno de las fibras.',
      pie: 'Músculo del muslo de hombres jóvenes sanos, sin diabetes. El verde es GLUT4, el transportador de glucosa. El rojo marca el borde de la fibra. La primera fila es en ayunas; las otras, 30 y 60 minutos después de tomar 75 gramos de glucosa. A los 30 minutos los autores midieron un poco más de verde sobre el borde. El cambio es pequeño y a simple vista cuesta verlo.',
      credito: { fuente: 'Bradley H, Shaw CS, Bendtsen C, et al. Physiol Rep. 2015;3(5):e12375, figura 4', url: 'https://doi.org/10.14814/phy2.12375', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si a una persona se le agotó la reserva de insulina, ¿qué haría un fármaco cuyo oficio es soltar insulina?',
      respuesta: 'Casi nada. Puede tocar su diana a la perfección y, aun así, no salir nada. Ten presente esa imagen mientras lees el caso de Brayan.',
    },
  ],
  objetivos: [
    'Describir los pasos que llevan a la célula beta a soltar insulina.',
    'Contrastar lo que se daña en la diabetes tipo 1 y en la tipo 2.',
    'Asociar cada familia de antidiabéticos con su diana.',
    'Predecir en qué diabetes sirve un fármaco a partir de su diana.',
    'Responder con seguridad cuando alguien toma el antidiabético de otra persona.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Diana farmacológica', definicion: 'La pieza del cuerpo a la que se une el fármaco: un canal, un receptor, una enzima o un transportador.' },
    { icono: 'Zap', termino: 'Canal de potasio de la célula beta', definicion: 'Una compuerta que, al cerrarse, avisa que hay glucosa y pone en marcha la salida de insulina. Es la diana de las sulfonilureas.' },
    { icono: 'Shuffle', termino: 'GLUT4', definicion: 'El transportador que lleva glucosa al músculo y a la grasa. Está guardado dentro de la célula y sale a la superficie cuando llega la insulina.' },
    { icono: 'ShieldCheck', termino: 'Autoanticuerpos', definicion: 'Señales en la sangre de que las defensas atacan a los islotes del páncreas. Ayudan a reconocer la diabetes tipo 1.' },
    { icono: 'TestTube', termino: 'Péptido C', definicion: 'El pedazo que sobra cuando el páncreas fabrica insulina. Si casi no hay péptido C, casi no hay insulina propia.' },
  ],
  mapa: {
    centro: '¿La diana todavía está?',
    ramas: [
      { titulo: 'Célula beta', icono: 'Zap', nodos: ['Sulfonilureas: canal de potasio', 'GLP-1: su receptor', 'DPP-4: la enzima que lo destruye'] },
      { titulo: 'Hígado', icono: 'Layers', nodos: ['Metformina: menos glucosa nueva', 'Insulina: también lo frena'] },
      { titulo: 'Músculo y grasa', icono: 'Activity', nodos: ['Insulina: receptor y GLUT4', 'Pioglitazona: más sensibilidad'] },
      { titulo: 'Riñón', icono: 'Droplets', nodos: ['SGLT2: glucosa a la orina', 'No depende de la insulina', 'En tipo 1, riesgo de cetoacidosis'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cómo sabe el páncreas que comiste',
      parrafos: [
        'La tira vacía de Brayan no salió mala. Para entenderlo hay que mirar qué hace una célula beta cuando te comes una arepa.',
        'La glucosa entra a la célula y allí se quema como combustible. Al quemarse deja energía, en forma de ATP. Ese ATP cierra unos canales de potasio que suelen estar abiertos. Al cerrarse, la membrana cambia de carga, entra calcio, y el calcio empuja hacia afuera los paquetes de insulina que estaban listos [1].',
        'Fíjate en el orden. Primero la glucosa, después el ATP, después el canal. **La célula beta mide el azúcar quemándola.**',
        'La sulfonilurea se salta toda la primera parte. Va directo al canal y lo cierra [2]. Es como tocar la campana de un colegio: los que están adentro salen, sea o no la hora del recreo. Por eso funciona. Y por eso también puede sacar insulina cuando la persona no ha comido, y terminar en una hipoglucemia.',
        'En Aída el colegio todavía tiene estudiantes. La pregunta es cuántos quedan en el de Brayan.',
      ],
    },
    {
      titulo: 'Brayan: un colegio que se está quedando vacío',
      parrafos: [
        'En la diabetes tipo 1, las defensas del cuerpo atacan a las células beta. No ocurre de un día para otro. Hay una primera etapa en la que ya hay anticuerpos y la glucosa es normal. Sigue otra en la que la glucosa empieza a alterarse, sin síntomas. La tercera es la que todos conocemos, con sed, orina y peso perdido [3].',
        'Cuando llega esa tercera etapa quedan células, pero cada vez menos. **Puedes tocar la campana muchas veces. Si ya casi no hay estudiantes, casi ninguno sale.** Eso le pasó a la gliclazida de Aída dentro de Brayan. Llegó a su diana, cerró el canal y salió muy poco.',
        '¿Cómo se comprueba? Entre 90 y 95 de cada cien personas que debutan con un cuadro claro de tipo 1 tienen anticuerpos contra los islotes. El péptido C dice cuánta insulina propia queda [3]. Un detalle importa aquí: al comienzo puede salir normal, sobre todo en adultos, y eso no descarta la enfermedad.',
        'Esta historia tiene una diana muy distinta de las demás: las defensas mismas. El teplizumab es un anticuerpo que actúa sobre los linfocitos T. Un ciclo de catorce días retrasó la aparición de la diabetes clínica dos o tres años, en personas que estaban en la segunda etapa. En Estados Unidos está aprobado para eso desde los ocho años [3]. No cura, y a Brayan ya no le serviría: él pasó a la tercera.',
      ],
    },
    {
      titulo: 'Aída: hay insulina, pero cuesta que la oigan',
      parrafos: [
        'La diabetes tipo 2 tiene dos problemas a la vez. Los tejidos responden mal a la insulina, y la célula beta no alcanza a compensarlo [1].',
        'Mira primero el lado del tejido. La insulina se une a su receptor, que cambia de forma y queda como una letra T [4]. Por dentro, el receptor empieza a pasar fosfatos de una proteína a otra. Al final de esa cadena, unos transportadores que estaban guardados viajan a la superficie y dejan entrar glucosa. Son los GLUT4 [5].',
        'Ese viaje se ha podido fotografiar en músculo humano. En diez hombres sanos se tomó una muestra del muslo antes y después de beber glucosa. A la media hora había un poco más de GLUT4 en el borde de la fibra. En otro grupo, después de media hora de bicicleta, el cambio fue mayor [6]. **El ejercicio usa la misma puerta**, y ahí hay un buen argumento para la próxima vez que alguien pregunte de qué sirve caminar.',
        'Cuando hay resistencia, esa cadena responde a medias. El músculo capta menos glucosa y el hígado, que debería callarse después de comer, sigue fabricándola [1]. El páncreas trabaja horas extras. En Aída lo logró durante años. Con el tiempo, también ese colegio se va desocupando.',
      ],
    },
    {
      titulo: 'Un fármaco para cada pieza',
      parrafos: [
        'Con el mapa en la mano, las familias dejan de ser una lista.',
        'La **metformina** trabaja sobre todo en el hígado: reduce la glucosa que se fabrica allí. El cómo sigue en discusión. Durante años se explicó con una enzima llamada AMPK, pero buena parte de esos experimentos usó concentraciones que no se alcanzan en una persona [7]. Es un buen recordatorio de que un medicamento puede ser útil sin que su mecanismo esté cerrado.',
        'La **pioglitazona** aumenta la sensibilidad a la insulina. Los **agonistas de GLP-1** se unen a un receptor de la célula beta y ayudan a soltar insulina solo si la glucosa está alta; además bajan el glucagón y el apetito. Los **inhibidores de DPP-4** protegen al GLP-1 propio y logran un efecto parecido, más suave [8].',
        'Los **inhibidores de SGLT2** van por otro lado. No le piden nada al páncreas ni al músculo. Bloquean un transportador del riñón y la glucosa se va por la orina [8].',
        'La insulina es la única que reemplaza lo que falta. Por eso es también la única que sirve cuando el colegio quedó vacío.',
      ],
    },
    {
      titulo: 'La trampa de la diana que sí está',
      parrafos: [
        'Podrías pensar: el riñón de Brayan está perfecto, entonces un inhibidor de SGLT2 le serviría. La glucosa bajaría, sí. Y ahí está el peligro.',
        'La insulina no solo maneja la glucosa. También frena la quema de grasa. Si falta insulina, aparecen cetonas y la sangre se acidifica. Un fármaco que baja la glucosa por la orina no corrige eso. Incluso lo esconde. En ensayos con diabetes tipo 1, estos medicamentos multiplicaron la cetoacidosis entre dos veces y media y seis veces, y cerca de un tercio de los casos ocurrió con glucosa no tan alta [3].',
        '**Que la diana exista no basta. Hay que preguntarse qué problema queda sin resolver.**',
        'La confusión entre las dos enfermedades es frecuente. Más de cuatro de cada diez personas a las que la diabetes tipo 1 les empieza después de los treinta años reciben al principio tratamiento de tipo 2 [3]. Una tableta que «no sirve» en alguien joven, delgado y que pierde peso no es una tableta mala. Es una pista.',
      ],
    },
    {
      titulo: 'Cinco minutos con Brayan',
      parrafos: [
        'No le vendes la caja. Le haces cuatro preguntas. ¿Ha vomitado? «Desde anoche tengo náuseas». ¿Le duele el estómago? Un poco. ¿Se cansa al respirar? Se queda pensando. ¿Cuánto peso ha perdido? Siete kilos.',
        'Sed, peso perdido, náuseas y glucosa de 331 pueden ser una cetoacidosis, y eso es una urgencia [9]. Lo dices sin rodeos: «Esto no es que la pastilla salió mala. Puede ser que su cuerpo se esté quedando sin insulina. Necesita que lo vean ya». Pides que alguien lo acompañe y le escribes en un papel lo que tomó y cuándo, porque en urgencias lo van a preguntar.',
        'Tres semanas después vuelve con la tía. Tuvo cetoacidosis leve, dos anticuerpos positivos y un péptido C bajo. Ahora usa insulina. Aída viene con cara de culpa: «Yo casi lo mato».',
        'Tampoco es para tanto, y se lo dices. La tableta no le causó la enfermedad. Lo que hizo daño fue esperar cinco días. Le explicas lo de la campana y se ríe por primera vez. «O sea que en mi colegio todavía hay clase», dice. Todavía. Y para cuidarla están los controles.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'De la comida a la insulina, paso a paso',
      alt: 'Cuatro pasos dentro de la célula beta: entra glucosa, sube el ATP, se cierra el canal de potasio, entra calcio y sale insulina.',
      origen: 'Sube la glucosa en la sangre',
      nodos: [
        { dibujo: 'celula', titulo: 'Entra y se quema', efecto: 'Más ATP', texto: 'La célula beta mide el azúcar usándola como combustible [1].', tono: 'normal' },
        { icono: 'Lock', titulo: 'Se cierra el canal', efecto: 'El potasio deja de salir', texto: 'Aquí entra la sulfonilurea, sin esperar a la glucosa [2].', tono: 'alerta' },
        { icono: 'Zap', titulo: 'Entra calcio', efecto: 'La señal de salida', texto: 'La membrana cambió de carga y abrió otra compuerta [1].', tono: 'normal' },
        { dibujo: 'pancreas', titulo: 'Sale insulina', efecto: 'Solo si queda guardada', texto: 'Sin células beta, todos los pasos anteriores se pierden.', tono: 'bien' },
      ],
      resultado: 'Un fármaco que suelta insulina necesita que haya insulina.',
      fuente: 'Elaborado con Galicia-Garcia 2020 y Martin 2017.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Qué toca cada familia y qué necesita para servir',
      alt: 'Tabla con siete familias de fármacos, su diana y lo que tiene que existir para que funcionen.',
      columnas: ['Familia', 'Diana', 'Qué necesita', '¿Y en diabetes tipo 1?'],
      filas: [
        ['Sulfonilureas', 'Canal de potasio, célula beta [2]', 'Reserva de insulina', 'No sirven: no hay qué soltar'],
        ['Agonistas de GLP-1', 'Receptor de GLP-1 [8]', 'Célula beta, y también cerebro y estómago', 'No reemplazan la insulina'],
        ['Inhibidores de DPP-4', 'Enzima DPP-4 [8]', 'GLP-1 propio y célula beta', 'No reemplazan la insulina'],
        ['Metformina', 'Hígado, mecanismo en discusión [7]', 'Algo de insulina, propia o aplicada', 'No reemplaza la insulina'],
        ['Pioglitazona', 'Sensibilidad en músculo y grasa [8]', 'Insulina que alguien oiga', 'No reemplaza la insulina'],
        ['Inhibidores de SGLT2', 'Transportador del riñón [8]', 'Un riñón que filtre', '**Riesgo de cetoacidosis** [3]'],
        ['Insulina', 'Receptor de insulina [4,5]', 'Tejidos que respondan', 'Es el tratamiento principal [3]'],
      ],
      nota: 'La última columna resume para estudiar. En diabetes tipo 1 hay usos añadidos a la insulina que decide un especialista.',
      fuente: 'Elaborada con los consensos ADA/EASD de 2026, LaMoia 2021, Martin 2017 y Gutmann 2020.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Alguien está tomando el antidiabético de un familiar',
      alt: 'Flujo de tres preguntas para decidir entre urgencias, consulta pronta y suspender el préstamo.',
      preguntas: [
        { pregunta: '¿Tiene náuseas, vómito, dolor abdominal, sueño o respiración agitada?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora, acompañado, con el nombre de lo que tomó.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar por el peso y la edad.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Perdió peso sin buscarlo o los síntomas llevan pocas semanas?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica hoy mismo. Puede faltar insulina.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar si alguna vez lo vio un médico por el azúcar.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Tiene diagnóstico y fórmula propios?', respuestas: [
          { cuando: 'Sí', hacer: 'Que siga la suya y no combine con la prestada. Avisar a quien lo trata.', tono: 'alerta' },
          { cuando: 'No', hacer: 'No vender ni prestar. Cita médica y explicar los signos de alarma.', tono: 'alerta' },
        ] },
      ],
      fuente: 'Elaborado con el consenso de crisis hiperglucémicas de 2024.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'Dos preguntas antes de cualquier antidiabético',
      texto: '¿Qué pieza toca? ¿Esa pieza todavía está? Con la segunda se explica por qué una sulfonilurea sirve durante años y un día deja de servir, y por qué en la diabetes tipo 1 no sirve desde el principio.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál es el orden correcto dentro de la célula beta después de comer?',
      opciones: [
        { texto: 'Entra calcio, sube el ATP, se abre el canal de potasio, sale insulina', correcta: false, retro: 'El calcio entra al final, después de que el canal de potasio se cierra.' },
        { texto: 'Sube el ATP, se abre el canal de potasio, sale calcio, sale insulina', correcta: false, retro: 'El ATP cierra el canal de potasio. Y el calcio entra, no sale.' },
        { texto: 'Sube el ATP, se cierra el canal de potasio, entra calcio, sale insulina', correcta: true, retro: 'Eso es. La sulfonilurea actúa en el segundo paso, y por eso no espera a que haya glucosa.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una persona tiene anticuerpos contra los islotes, glucosa de 280 y un péptido C que salió normal. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que es una diabetes tipo 2, porque todavía fabrica insulina', correcta: false, retro: 'Al comienzo de la tipo 1 puede quedar insulina propia. El péptido C normal no la descarta.' },
        { texto: 'Que puede ser una tipo 1 temprana, y el péptido C bajará después', correcta: true, retro: 'Correcto. En adultos la caída es más lenta. Los anticuerpos son la pista fuerte.' },
        { texto: 'Que el laboratorio se equivocó, y hay que repetir los anticuerpos', correcta: false, retro: 'Los dos resultados pueden ser ciertos a la vez en los primeros meses.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Por qué un inhibidor de SGLT2 es peligroso en alguien que casi no tiene insulina, si baja la glucosa?',
      opciones: [
        { texto: 'Porque deja la falta de insulina sin tratar, y la cetosis avanza con menos glucosa a la vista', correcta: true, retro: 'Eso es. La glucosa deja de avisar y las cetonas siguen subiendo.' },
        { texto: 'Porque obliga al páncreas a soltar lo poco que le queda, y las células beta se agotan antes', correcta: false, retro: 'No toca el páncreas. Actúa en el riñón.' },
        { texto: 'Porque el riñón de estas personas no filtra, y el fármaco se acumula hasta volverse tóxico', correcta: false, retro: 'El riñón puede estar sano. El problema es que falta insulina para frenar las cetonas.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Un debut contado desde urgencias',
      texto: 'Resuelve el caso clínico de diabetes tipo 1 y decide qué examen pedirías primero.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/diabetes-tipo-1',
    },
    {
      titulo: 'Mira una diana en detalle',
      texto: 'Consulta la gliclazida en el vademécum: canal, dosis y precauciones, todo en una ficha.',
      boton: 'Ver la gliclazida', ruta: '/vademecum/gliclazida',
    },
  ],
  ejemploResuelto: {
    titulo: 'Predecir el efecto sin mirar la guía',
    enunciado: 'Un hombre de 49 años usa insulina desde hace veinte por diabetes tipo 1. Un vecino le recomendó glibenclamida «para que el páncreas despierte». Te pregunta si vale la pena.',
    pasos: [
      { titulo: 'Nombra el verbo', accion: 'Soltar.', porque: 'La glibenclamida no trae insulina: hace salir la que hay.' },
      { titulo: 'Busca la diana', accion: 'El canal de potasio de la célula beta.', porque: 'Es donde se une, según la estructura publicada en 2017.' },
      { titulo: 'Pregunta si está', accion: 'Después de veinte años, lo esperable es que casi no queden células beta activas.', porque: 'El péptido C suele estar bajo o no detectarse a los tres años del diagnóstico.' },
      { titulo: 'Predice', accion: 'No esperarías beneficio. Y sí una confusión peligrosa si por ella baja su insulina.', porque: 'El riesgo mayor de un fármaco inútil es que reemplace al que sirve.' },
      { titulo: 'Responde', accion: '«Esa pastilla llama a unas células que en usted ya casi no están. Siga con su insulina y cuéntele a su médico la idea».', porque: 'Explica el porqué en dos frases, sin burlarse del vecino.' },
    ],
    conclusion: 'Con el verbo y la diana se respondió una pregunta que no está en ningún instructivo.',
  },
  practica: {
    titulo: 'Tres hermanas y una bolsa de tabletas', objetivo: [3, 4],
    enunciado: 'Orfa, su hermana Ruby y su hermana Doris comparan sus tratamientos. Orfa tiene diabetes tipo 2 desde hace un año y usa metformina. Ruby tiene diabetes tipo 1 y usa insulina. Doris tiene tipo 2 desde hace veintidós años; la glimepirida le sirvió quince y dejó de servirle.',
    preguntas: [
      '¿Cuál es la diana principal de cada tratamiento?',
      '¿Por qué a Doris le dejó de servir la glimepirida sin que ella hiciera nada mal?',
      'Ruby quiere tomar la metformina de Orfa y bajar su insulina. ¿Qué le explicas?',
    ],
    pistas: [
      'Hígado, receptor, canal.',
      'Piensa en la campana y en el colegio.',
      'Pregúntate si la metformina repone algo.',
    ],
    solucion: [
      'La metformina de Orfa actúa sobre todo en el hígado. La insulina de Ruby, en el receptor de insulina de hígado, músculo y grasa. La glimepirida de Doris, en el canal de potasio de la célula beta.',
      'Porque la célula beta se va agotando con los años en la diabetes tipo 2. El canal sigue ahí, pero cada vez hay menos insulina que soltar. No es culpa de Doris ni de la marca.',
      'Que la metformina no trae insulina. Ruby depende de la que se aplica, y bajarla por su cuenta la acerca a una cetoacidosis. Cualquier cambio lo conversa con quien la trata.',
    ],
  },
  caso: {
    titulo: 'La caja que prestó el compañero', objetivo: [4, 5],
    contexto: 'Dairo tiene 33 años y le diagnosticaron diabetes tipo 1 a los 30. Usa insulina. Un compañero del gimnasio le regaló una caja de dapagliflozina «porque quema azúcar y adelgaza». Lleva cuatro días tomándola y, como la glucosa bajó, redujo la insulina a la mitad. Hoy tiene 168 mg/dL y náuseas. «Pero mire qué buen número», dice.',
    pregunta: '¿Qué es lo que más te preocupa?',
    opciones: [
      { texto: 'Una infección urinaria, porque la glucosa en la orina favorece los gérmenes', correcta: false, retro: 'Es un efecto posible, pero hoy hay algo más urgente detrás de esas náuseas.' },
      { texto: 'Una hipoglucemia, porque juntó dos medicamentos que bajan la glucosa', correcta: false, retro: 'Está en 168. El problema de hoy no es la glucosa baja, es la insulina que falta.' },
      { texto: 'Una cetoacidosis con glucosa engañosa: debe ir hoy a urgencias a medir cetonas', correcta: true, retro: 'Correcto. Menos insulina, un inhibidor de SGLT2 y náuseas. El 168 no lo protege: lo confunde.' },
    ],
  },
  errores: [
    { error: 'Creer que una sulfonilurea «es como una insulina en tableta».', correccion: 'Una suelta la insulina propia y la otra la reemplaza. Si no hay insulina propia, la tableta no tiene qué soltar.' },
    { error: 'Descartar diabetes tipo 1 porque el péptido C salió normal.', correccion: 'Al comienzo puede ser normal, sobre todo en adultos. Hay que mirar los anticuerpos y la evolución.' },
    { error: 'Usar la glucosa como único aviso de cetoacidosis.', correccion: 'Con un inhibidor de SGLT2 la glucosa puede no estar tan alta. Si hay síntomas, se miden cetonas.' },
    { error: 'Regañar a quien compartió la tableta.', correccion: 'La mayoría lo hace por ayudar. Sirve más explicar que la diabetes de cada quien puede ser distinta.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué una sulfonilurea puede causar hipoglucemia y la célula beta sola, normalmente, no?', respuesta: 'Porque la célula beta espera a que la glucosa se queme y suba el ATP. La sulfonilurea cierra el canal sin esperar esa señal.' },
    { objetivo: 2, pregunta: 'Di en una frase la diferencia de fondo entre tipo 1 y tipo 2.', respuesta: 'En la tipo 1 las defensas destruyen las células beta y falta insulina. En la tipo 2 los tejidos responden mal y la célula beta no logra compensar.' },
    { objetivo: 3, pregunta: '¿Dónde actúa principalmente la metformina?', respuesta: 'En el hígado, donde reduce la fabricación de glucosa. El mecanismo exacto sigue en discusión.' },
    { objetivo: 4, pregunta: '¿Cuál familia baja la glucosa sin necesitar insulina y por qué no sirve para reemplazarla?', respuesta: 'Los inhibidores de SGLT2. Sacan glucosa por la orina, pero no frenan las cetonas.' },
    { objetivo: 5, pregunta: 'Alguien joven tomó cinco días la gliclazida de su tía, sigue con 331 y tiene náuseas. ¿Qué haces?', respuesta: 'No le vendes más. Lo mandas a urgencias acompañado y anotas qué tomó y cuándo.' },
  ],
  resumen: [
    'La célula beta mide la glucosa quemándola; la sulfonilurea cierra el canal sin esperar.',
    'En la tipo 1 se pierden las células beta; en la tipo 2 hay resistencia y agotamiento.',
    'Cada familia toca una pieza: canal, receptor, enzima, hígado o riñón.',
    'La insulina es la única que repone lo que falta.',
    'Una tableta que no sirve en alguien joven que pierde peso es una pista, no un producto malo.',
  ],
  referencias: [GALICIA, KATP, T1D26, GUTMANN, THIEL, BRADLEY, LAMOIA, T2D26, CRISIS],
  keywords: ['fisiopatología de la diabetes', 'dianas farmacológicas', 'canal de potasio KATP', 'sulfonilureas mecanismo', 'GLUT4', 'diabetes tipo 1 y tipo 2', 'péptido C', 'cetoacidosis con iSGLT2'],
};
