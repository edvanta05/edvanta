/**
 * El caso de Aníbal es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed Central:
 *   texto completo: segunda definición universal (Walsh 2026);
 *   leída en sus partes clave: Craciun 2026 (secciones 2, 3.4, 6.9 y 6.10 y la
 *     tabla que compara las guías de 2021, 2023, 2022 y 2026).
 * Solo resumen: Soltani 2026, Pellikka 2018 y Halliday 2019 (TRED-HF).
 * De Chen 2026 y Waldmeier 2022 se usan las figuras y los datos del caso.
 *
 * El texto de la guía ESC de 2026 no está abierto: sus cortes y su definición de
 * FEVI preservada se toman de Craciun y de Soltani. Los datos de quienes tenían
 * entre 41 y 49 %, y el seguimiento de seis años de TRED-HF, también vienen de
 * Craciun, no de los artículos originales.
 *
 * Diferencia entre fuentes: la definición universal y la guía europea piden subir
 * 10 puntos o más para hablar de FEVI mejorada; la guía de Estados Unidos, no.
 *
 * Cálculos propios: 66 ÷ 200 = 33 %; 66 ÷ 110 = 60 %; 52 − 33 = 19 puntos;
 * 11 ÷ 25 = 44 %; 33 ÷ 51 = 65 %. Los volúmenes de la jarra son un ejemplo.
 */
import { UDHF2, CRACIUN, SOLTANI, PELLIKKA, TRED } from './fuentes.mjs';

export default {
  titulo: 'Clasificación por FEVI: FEVIr, FEVIlr, FEVIp y FEVI mejorada — de ESC 2021/2023 a ESC 2026',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy el protagonista es un porcentaje. Cabe en un renglón, decide qué medicamentos recibe una persona y, cuando se lee sin memoria, puede quitarle el tratamiento que la tiene bien. Trae la curiosidad de un relojero: vamos a abrir ese número y a ver qué tiene por dentro.' },
  objetivo: 'El objetivo de esta clase es que nunca más leas una fracción de eyección sin preguntar cuánto era antes, y que sepas nombrarla con la clasificación de 2026 y con las anteriores.',
  gancho: {
    titulo: 'Tres papeles, tres nombres',
    texto: 'Aníbal arregla relojes en Buga. Tiene sesenta y tres años y pone tres ecocardiogramas sobre tu vitrina, en orden, como quien acomoda piezas. El de 2022 dice treinta y tres por ciento, «fracción reducida». El de 2024, cuarenta y cuatro, «levemente reducida». El de este mes, cincuenta y dos, «preservada». «Yo tengo un solo corazón», dice, «y ya le han puesto tres nombres». Luego te entrega la fórmula nueva. De los cuatro medicamentos que tomaba, quedan dos. El betabloqueador y el sacubitrilo con valsartán ya no aparecen. «Me dijeron que esos eran para la otra enfermedad».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer y un hombre estudian juntos frente a un computador portátil en una biblioteca.',
      pie: 'Una clasificación es un acuerdo entre personas. Cuando el acuerdo cambia, cambia el nombre, no el corazón.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/paredes-gruesas-por-amiloidosis-en-resonancia.webp', ancho: 740, alto: 461,
      alt: 'Dos imágenes de resonancia del corazón: en la primera, las paredes del ventrículo izquierdo se ven muy gruesas; en la segunda, zonas blancas dentro de la pared.',
      pie: 'Resonancia del corazón de una persona con amiloidosis, una enfermedad en la que una proteína se deposita en el músculo. A la izquierda, las paredes están muy gruesas. A la derecha, las zonas claras señalan el depósito. Un corazón así puede estar rígido y enfermo aunque expulse un buen porcentaje. El artículo no informa la fracción de este paciente, así que no la supongas.',
      credito: { fuente: 'Waldmeier D, Herzberg J, Stephan FP, et al. Biomedicines. 2022;10(4):903, figura 2', url: 'https://doi.org/10.3390/biomedicines10040903', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/corazon-antes-y-despues-de-recuperar-fevi.webp', ancho: 742, alto: 318,
      alt: 'Tres ecocardiogramas de la misma persona, de izquierda a derecha: el ventrículo izquierdo se ve cada vez más pequeño.',
      pie: 'El mismo corazón en tres momentos. Es una persona de cuarenta y un años cuyo corazón latía sin descanso a 135 por minuto. Primero, fracción de catorce por ciento. Dos días después de corregir la arritmia, veintiséis. A los seis meses, cincuenta, con el ventrículo más pequeño. También recibía tratamiento completo. Aquí había una causa que se pudo quitar; no siempre la hay.',
      credito: { fuente: 'Chen S, Saguner AM, Duru F, et al. Eur Heart J Case Rep. 2026;10(3):ytag089, figura 4', url: 'https://doi.org/10.1093/ehjcr/ytag089', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitó el encabezado de la figura.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si un reloj de cuerda marca la hora exacta, ¿eso prueba que ya no necesita cuerda?',
      respuesta: 'No. Prueba que alguien se la está dando. Con algunos corazones pasa lo mismo, y de eso depende la respuesta que necesita Aníbal.',
    },
    {
      pregunta: 'Dos corazones expulsan la misma cantidad de sangre en cada latido. ¿Tienen la misma fracción de eyección?',
      respuesta: 'No necesariamente. La fracción compara lo que sale con lo que había adentro. Si uno de los dos está agrandado, su porcentaje será menor.',
    },
  ],
  objetivos: [
    'Explicar qué mide la fracción de eyección y qué no dice.',
    'Clasificar una fracción de eyección según las guías europeas de 2021 y 2026 y la de Estados Unidos de 2022.',
    'Reconocer una FEVI mejorada y diferenciarla de una FEVI preservada.',
    'Señalar por qué el número puede cambiar sin que cambie el corazón.',
    'Justificar por qué el tratamiento continúa cuando la fracción mejora.',
  ],
  conceptos: [
    { icono: 'Percent', termino: 'Fracción de eyección', definicion: 'De toda la sangre que hay en el ventrículo izquierdo, el porcentaje que sale en un latido. Lo normal empieza cerca de 52 o 53 % [1].' },
    { icono: 'Flag', termino: 'FEVI reducida', definicion: 'En la guía europea de 2026, menos de 50 %. En la de 2021 y en la de Estados Unidos de 2022, 40 % o menos [2].' },
    { icono: 'Split', termino: 'FEVI levemente reducida', definicion: 'De 41 a 49 %. La guía europea de 2026 eliminó este grupo; la de Estados Unidos lo conserva [2,3].' },
    { icono: 'Lock', termino: 'FEVI preservada', definicion: 'En la guía europea de 2026: 50 % o más, con pruebas de presiones altas o de un corazón que no se relaja, y sin ningún valor previo menor de 50 % [2].' },
    { icono: 'RefreshCw', termino: 'FEVI mejorada', definicion: 'Estaba en 40 % o menos, subió por lo menos 10 puntos y pasó de 40 % [1]. En la guía europea de 2026 sigue siendo una FEVI reducida que respondió [2].' },
  ],
  mapa: {
    centro: 'Leer una FEVI',
    ramas: [
      { titulo: 'Qué mide', icono: 'Percent', nodos: ['Lo que sale frente a lo que había', 'No mide fuerza ni síntomas'] },
      { titulo: 'Hasta 2023', icono: 'Clock', nodos: ['Reducida: 40 o menos', 'Leve: 41 a 49', 'Preservada: 50 o más'] },
      { titulo: 'Europa, 2026', icono: 'Flag', nodos: ['Reducida: menos de 50', 'Preservada: 50 o más, con pruebas y sin antecedentes'] },
      { titulo: 'La película', icono: 'LineChart', nodos: ['El valor más bajo y su fecha', 'Mejoró', 'Volvió a caer'] },
      { titulo: 'La duda', icono: 'Ruler', nodos: ['Quién midió y cómo', 'Ritmo, válvulas, calidad'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una jarra que nunca se vacía',
      parrafos: [
        'Imagina una jarra que se llena y de la que sirves una parte. La fracción de eyección, o FEVI, es esa parte: de toda la sangre que había en el ventrículo izquierdo, cuánta salió en el latido. Ningún corazón sano la vacía del todo. Lo normal empieza alrededor de cincuenta y dos o cincuenta y tres por ciento [1].',
        'Ahora viene lo interesante. Un corazón de tamaño normal recibe, digamos, ciento diez mililitros y expulsa sesenta y seis. Eso es sesenta por ciento. Otro, muy agrandado, recibe doscientos y expulsa los mismos sesenta y seis. Eso es treinta y tres por ciento. Sale la misma cantidad, pero el segundo tuvo que estirarse casi al doble para lograrlo.',
        'Por eso el número es útil: delata al corazón que sobrevive a fuerza de agrandarse. También por eso se queda corto. No dice cuánto se cansa la persona, ni si el corazón se relaja bien, ni por qué enfermó. **Una fracción normal no garantiza un corazón sano.**',
      ],
    },
    {
      titulo: 'El mismo cuarenta y cuatro, antes y ahora',
      parrafos: [
        'Durante años, las guías partieron a las personas en tres grupos. Con cuarenta por ciento o menos, fracción reducida. Entre cuarenta y uno y cuarenta y nueve, levemente reducida. De cincuenta en adelante, preservada. Así lo hacían la guía europea de 2021 y su actualización de 2023, y así lo hace la de Estados Unidos de 2022 [2].',
        'La guía europea de 2026 quitó el grupo del medio. **Quedaron dos: reducida, por debajo de cincuenta; y preservada, desde cincuenta** [2,3]. Con el segundo ecocardiograma, el de cuarenta y cuatro, Aníbal estaba en «levemente reducida». Con la regla nueva sería, sin rodeos, reducida.',
        'La segunda definición universal, del mismo año, tomó otro camino. Habla de reducida, preservada y mejorada, pero no pone cortes rígidos. Dice que ningún número separa bien a una persona de otra, y que por debajo de cincuenta difícilmente se puede llamar normal [1].',
        'Así que en 2026 conviven tres maneras de decirlo. No te las aprendas como una rivalidad. Cuando escribas, pon siempre las tres cosas: **el porcentaje, la fecha y la guía que usaste**. Con eso, cualquiera te entiende.',
      ],
    },
    {
      titulo: 'Por qué desapareció el del medio',
      parrafos: [
        'La zona intermedia tenía un problema práctico. A quien estaba ahí se le trataba con dudas. Las recomendaciones eran más tibias que para el grupo de cuarenta o menos [2].',
        'Con los años se vio que ese grupo se parece más al de fracción reducida. Los inhibidores de SGLT2 le sirven, y esa es la prueba más firme. Para las otras familias, los datos vienen de análisis de una parte de los pacientes de cada ensayo, y son menos seguros. Con betabloqueadores, por ejemplo, eran apenas quinientas setenta y cinco personas [2].',
        'La guía juntó los grupos y recomendó lo mismo para todos. Tiene lógica, pero una recomendación igual **no quiere decir que la evidencia sea igual** [2]. Si un médico avanza con más cautela en alguien de cuarenta y ocho por ciento, no es ignorancia.',
        '¿Qué cambia para ti? Que una persona con cuarenta y cinco por ciento y síntomas ya es candidata a las cuatro familias. Si en tu servicio alguien lleva años con esa cifra y un solo medicamento, vale la pena preguntar.',
      ],
    },
    {
      titulo: 'Cincuenta y dos no siempre es «preservada»',
      parrafos: [
        'Volvamos a la vitrina. La médica que atendió a Aníbal este mes era nueva. Solo vio el último papel. Con cincuenta y dos por ciento, pensó en fracción preservada y formuló para eso. Con lo que tenía en la mano, no era un disparate.',
        'Lo que le faltaba era la historia. Para hablar de fracción preservada, la guía de 2026 exige tres cosas. Que sea de cincuenta o más. Que haya pruebas de que el corazón se relaja mal o trabaja con presiones altas. Y **que nunca antes haya estado por debajo de cincuenta** [2]. Aníbal estuvo en treinta y tres.',
        'Lo suyo tiene otro nombre: fracción mejorada. Se usa cuando alguien partió de cuarenta o menos, subió por lo menos diez puntos y pasó de cuarenta [1]. Él subió diecinueve. Para la guía europea eso no es una enfermedad distinta. Es la misma, la de fracción reducida, que respondió al tratamiento [2].',
        'No es algo raro. Al juntar nueve estudios, cerca de una de cada cuatro personas con fracción reducida llegó a mejorar así [2]. Y la confusión también es conocida: cuando nadie busca el examen viejo, se cambia el nombre, y detrás del nombre se va el tratamiento.',
      ],
    },
    {
      titulo: 'Un número que tiembla',
      parrafos: [
        '«¿Y si el treinta y tres estaba mal medido?», pregunta Aníbal. Es una duda de relojero, y es legítima.',
        'La fracción se mide dibujando bordes sobre una imagen. Si la imagen es mala, el borde es una apuesta. También la mueven el ritmo irregular de la fibrilación auricular, la cantidad de líquido y la persona que mide. Una válvula mitral que deja devolver sangre la infla, porque parte de lo que «sale» se va hacia atrás [2].',
        'Un estudio grande comparó tres métodos en las mismas personas, más de dos mil. Según qué par de métodos se mirara, apenas entre cuarenta y tres y cincuenta y cuatro de cada cien quedaban a menos de cinco puntos de diferencia [4]. O sea que un cuarenta y ocho y un cincuenta y dos pueden ser el mismo corazón en dos equipos.',
        'De ahí salen dos reglas sencillas. Cerca de cincuenta, no te aferres al decimal: mira la tendencia, los síntomas y el tamaño del ventrículo. Y para comparar, lo mejor es el mismo método y, si se puede, el mismo laboratorio [2]. Pero de treinta y tres a cincuenta y dos hay diecinueve puntos, con el ventrículo cada vez más pequeño. Eso no es un temblor. Es una mejoría.',
      ],
    },
    {
      titulo: '¿Y si le quito la cuerda?',
      parrafos: [
        'Queda la pregunta de fondo. Si ya está en cincuenta y dos, ¿para qué seguir con cuatro medicamentos?',
        'Alguien lo probó. Reunieron a cincuenta y una personas con el corazón dilatado que se habían recuperado, sin síntomas y con la fracción normal. A la mitad le retiraron el tratamiento poco a poco. En seis meses, **la enfermedad volvió en cuarenta y cuatro de cada cien de quienes lo dejaron, y en ninguna de quienes siguieron** [5]. Fue un estudio pequeño, pero su mensaje es difícil de ignorar. Después también lo dejaron los demás. Tras unos seis años, había recaído el sesenta y cinco por ciento del grupo completo [2].',
        'Se lo cuentas a Aníbal en su idioma. «Don Aníbal, cuando un reloj de cuerda da la hora exacta, ¿usted le quita la llave?». Se queda mirando los tres papeles. «No, señor. Da la hora porque le dan cuerda».',
        'Llamas a la médica. Le lees las tres fechas y los tres porcentajes. Hay un silencio corto. «No tenía el de 2022», dice. Esa misma tarde vuelve a formular los dos que faltaban y anota en la historia: «FEVI mejorada; valor más bajo, treinta y tres por ciento, marzo de 2022».',
        'Esa línea vale más que el examen. La próxima persona que lo atienda va a saber de dónde viene. Aníbal recoge sus papeles y pide una grapadora. «Estos tres», dice, «no se vuelven a separar».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La misma FEVI en tres clasificaciones',
      alt: 'Tabla que muestra el nombre de cada rango en las guías europeas de 2021 y 2023, la guía de Estados Unidos de 2022 y la guía europea de 2026. El rango de 41 a 49 pasa a ser reducida en 2026.',
      columnas: ['FEVI', 'Europa 2021 y 2023', 'Estados Unidos 2022', 'Europa 2026'],
      filas: [
        ['40 % o menos', 'Reducida', 'Reducida', 'Reducida'],
        ['41 a 49 %', 'Levemente reducida', 'Levemente reducida', 'Reducida'],
        ['50 % o más, sin valores previos bajos', 'Preservada, si hay pruebas', 'Preservada, si hay pruebas', 'Preservada, si hay pruebas'],
        ['Era de 40 % o menos y hoy pasa de 40 %', 'Sin grupo propio', 'Mejorada; no exige 10 puntos', 'Reducida que mejoró; exige subir 10 puntos o más'],
      ],
      nota: '«Si hay pruebas» quiere decir que la cifra no basta: también se buscan señales de presiones altas o de mala relajación.',
      fuente: 'Craciun et al., 2026 [2]; Soltani y Bauersachs, 2026 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'En Suecia, muchas personas cambiaron de grupo',
      alt: 'Gráfico de barras del registro sueco: de quienes tenían menos de 40, el 16 por ciento pasó al rango leve y el 10 al preservado; de quienes tenían 50 o más, el 21 bajó al leve y el 18 al reducido.',
      eje: 'Porcentaje de personas que cambió de grupo durante el seguimiento',
      barras: [
        { etiqueta: 'De reducida a leve', valor: 16, rotulo: '16 %', tono: 'bien' },
        { etiqueta: 'De reducida a preservada', valor: 10, rotulo: '10 %', tono: 'bien' },
        { etiqueta: 'De preservada a leve', valor: 21, rotulo: '21 %', tono: 'alerta' },
        { etiqueta: 'De preservada a reducida', valor: 18, rotulo: '18 %', tono: 'alto' },
      ],
      nota: 'Reducida: menos de 40 %. Subir se asoció a menos riesgo de morir u hospitalizarse; bajar, a más. Es un registro: no prueba qué causó el cambio [2].',
      fuente: 'Registro sueco de insuficiencia cardíaca, citado por Craciun et al., 2026.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Qué nombre le corresponde hoy',
      alt: 'Flujo: si la fracción es menor de 50 es reducida; si es de 50 o más, se busca un valor previo menor de 50, y si nunca lo hubo se buscan pruebas de presiones altas.',
      preguntas: [
        { pregunta: '¿La FEVI de hoy es menor de 50 %?', respuestas: [
          { cuando: 'Sí', hacer: 'Reducida, según la guía europea de 2026. Compara con la anterior: ¿subió o bajó?', tono: 'alerta' },
          { cuando: 'No', hacer: 'Busca los ecocardiogramas viejos.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Alguna vez estuvo por debajo de 50 %?', respuestas: [
          { cuando: 'Sí', hacer: 'No es preservada. Sigue en la ruta de fracción reducida y continúa el tratamiento.', tono: 'alto' },
          { cuando: 'Nunca, y lo comprobaste', hacer: 'Puede ser preservada.', sigue: true, tono: 'normal' },
          { cuando: 'No se sabe', hacer: 'Anótalo así y pide el informe antes de que alguien suspenda algo.', tono: 'alerta' },
        ] },
        { pregunta: '¿Hay síntomas y pruebas de presiones altas o de mala relajación?', respuestas: [
          { cuando: 'Sí', hacer: 'Insuficiencia cardíaca con FEVI preservada. Se busca la causa.', tono: 'alerta' },
          { cuando: 'No', hacer: 'La fracción es normal, y el ahogo necesita otra explicación.', tono: 'bien' },
        ] },
      ],
      nota: 'El diagnóstico lo hace el médico. Tu aporte es encontrar el papel que falta.',
      fuente: 'Elaborado con la referencia 2.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'La película de Aníbal',
      alt: 'Línea de tiempo con tres ecocardiogramas, 33, 44 y 52 por ciento, y el nombre que recibiría cada uno antes y ahora.',
      hitos: [
        { cuando: 'Marzo de 2022', titulo: '33 %', texto: 'Reducida con cualquier clasificación. Empieza el tratamiento.', tono: 'alto' },
        { cuando: 'Mayo de 2024', titulo: '44 %', texto: 'Entonces, levemente reducida. Hoy, reducida. Ya cumplía los criterios de mejorada.', tono: 'alerta' },
        { cuando: 'Diciembre de 2026', titulo: '52 %', texto: 'Mejorada. No es preservada, porque tiene antecedente.', tono: 'bien' },
        { cuando: 'En adelante', titulo: 'Mismo tratamiento', texto: 'Control con el mismo método, y revisar si vuelve a bajar.', tono: 'normal' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'El examen que hay que buscar es el viejo',
      texto: 'Una FEVI de 50 % o más con antecedente de una menor no es preservada. Antes de aceptar que un medicamento «ya no corresponde», pregunta cuál fue el valor más bajo y en qué fecha.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con síntomas tiene FEVI de 47 % en su primer ecocardiograma. ¿Cómo la clasifica la guía europea de 2026?',
      opciones: [
        { texto: 'Como levemente reducida', correcta: false, retro: 'Ese era su nombre en 2021, y lo sigue siendo en la guía de Estados Unidos. La europea de 2026 eliminó el grupo.' },
        { texto: 'Como reducida', correcta: true, retro: 'Correcto. Por debajo de 50 % ya es reducida, y es candidata a las cuatro familias.' },
        { texto: 'Como preservada', correcta: false, retro: 'Para la preservada hacen falta 50 % o más, pruebas adicionales y ningún valor previo bajo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre pasó de 36 % a 43 % en un año. ¿Tiene una FEVI mejorada según la definición universal?',
      opciones: [
        { texto: 'Sí, porque pasó de 40 % y eso es suficiente', correcta: false, retro: 'Con la guía de Estados Unidos de 2022 bastaría. La definición universal pide, además, subir por lo menos 10 puntos.' },
        { texto: 'No, porque la mejoría solo cuenta desde 50 %', correcta: false, retro: 'El corte es pasar de 40 %, no de 50 %. Lo que falta es otra cosa.' },
        { texto: 'No, porque subió siete puntos y se piden diez', correcta: true, retro: 'Así es. Va en buena dirección, pero no cumple. Y siete puntos caben dentro de lo que puede variar una medición.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una persona tiene 51 % en un equipo y 47 % en otro, con una semana de diferencia y sin síntomas nuevos. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que puede ser la variación propia de medir', correcta: true, retro: 'Eso es. Cuatro puntos entre dos equipos no prueban un cambio. Se mira la tendencia y se repite con el mismo método si de ello depende el tratamiento.' },
        { texto: 'Que el corazón empeoró en siete días', correcta: false, retro: 'Podría pasar, pero sin síntomas ni otra señal es lo menos probable.' },
        { texto: 'Que el segundo equipo está dañado', correcta: false, retro: 'No hace falta que haya una falla. Dos métodos correctos suelen dar números distintos.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Un medicamento para los dos grupos',
      texto: 'La guía europea de 2026 recomienda la familia de la espironolactona con cualquier fracción de eyección. Mira para qué está y qué se vigila.',
      boton: 'Ver espironolactona', ruta: '/vademecum/espironolactona',
    },
    {
      titulo: 'Clasifica bajo presión',
      texto: 'Haz el examen avanzado de farmacología cardiovascular y anota la guía que usas en cada respuesta.',
      boton: 'Empezar el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular',
    },
  ],
  ejemploResuelto: {
    titulo: 'Tres personas con 55 %',
    enunciado: 'En la misma mañana atiendes a tres personas con una FEVI de 55 %. La primera se ahoga al caminar, tiene péptidos altos, las aurículas grandes y nunca tuvo una fracción baja. La segunda no tiene síntomas; el examen era para una cirugía. La tercera tenía 30 % hace tres años y toma cuatro medicamentos. ¿Tienen lo mismo?',
    pasos: [
      { titulo: 'Reconoce la trampa', accion: 'El porcentaje es igual y no alcanza para distinguirlas.', porque: 'La FEVI es un momento. Falta la historia y faltan los síntomas.' },
      { titulo: 'Mira a la primera', accion: 'Síntomas, señales de presiones altas y ningún valor previo bajo: cabe en FEVI preservada.', porque: 'Cumple las tres condiciones que pide la guía de 2026. El médico la confirma y busca la causa.' },
      { titulo: 'Mira a la segunda', accion: 'Sin síntomas ni otros hallazgos, su fracción es normal.', porque: '«Preservada» es el nombre de una enfermedad. No se le pone a quien está sano.' },
      { titulo: 'Mira a la tercera', accion: 'Pasó de 30 a 55: subió 25 puntos. Es una FEVI mejorada.', porque: 'Tiene antecedente, así que no es preservada. Sigue en la ruta de fracción reducida.' },
      { titulo: 'Saca la consecuencia', accion: 'Solo a la tercera le haría un daño directo que alguien suspendiera sus cuatro medicamentos por ver un 55.', porque: 'El nombre correcto la protege. Por eso se escribe en la historia, con el valor más bajo y su fecha.' },
    ],
    conclusion: 'Tres veces 55 %, tres respuestas distintas. La diferencia no estaba en el examen de hoy.',
  },
  practica: {
    titulo: 'Un número que va para atrás', objetivo: [2, 3, 5],
    enunciado: 'Una mujer de 59 años tenía 35 % en 2021. Con tratamiento llegó a 51 % en 2023. En 2024 dejó el betabloqueador y el antagonista de la aldosterona, porque «ya estaba curada». Hoy tiene 43 % y vuelve a cansarse en las escaleras.',
    preguntas: [
      '¿Qué nombre tenía en 2023 y cuál tiene hoy, según la guía europea de 2026?',
      '¿Qué pudo haber pasado?',
      '¿Qué le mandas a su médico?',
    ],
    pistas: [
      'Resta 35 de 51 y compara con lo que pide la definición.',
      'Recuerda qué pasó en el estudio que retiró el tratamiento.',
      'Un buen mensaje lleva fechas, porcentajes y lo que dejó de tomar.',
    ],
    solucion: [
      'En 2023, FEVI mejorada: subió 16 puntos y pasó de 40 %. Hoy, reducida, porque está por debajo de 50 %. Nunca fue preservada.',
      'Lo más probable es una recaída después de suspender dos familias. También hay que descartar otras causas: arritmia, falta de riego en las coronarias, una válvula o un tóxico.',
      'Le envías la línea completa: 35 % en 2021, 51 % en 2023, suspensión en 2024, 43 % hoy y síntomas nuevos. Preguntas si se reinicia y si adelanta la cita.',
      'A ella le explicas, sin regaño, que el corazón estaba bien gracias al tratamiento. No reinicia por su cuenta: primero la valoran.',
    ],
  },
  caso: {
    titulo: 'La auditoría', objetivo: [1, 2, 5],
    contexto: 'Una auditoría pide retirar sacubitrilo con valsartán a un hombre de 57 años. El argumento: «FEVI actual de 53 %; el medicamento solo se justifica con fracción reducida». Tenía 28 % hace dos años. Está sin síntomas y tolera todo bien. Te piden un concepto.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Que la auditoría acierta, porque hoy la fracción ya no es reducida', correcta: false, retro: 'Mira solo la foto de hoy. Con antecedente de 28 %, sigue en la ruta de fracción reducida, y el tratamiento explica en buena parte ese 53.' },
      { texto: 'Que es una FEVI mejorada y el tratamiento debe continuar', correcta: true, retro: 'Correcto. Adjuntas los dos ecocardiogramas, la definición y el dato del retiro: 44 de cada 100 recayeron en seis meses. El concepto lo firma el equipo tratante.' },
      { texto: 'Que se retire tres meses y se repita el ecocardiograma para ver', correcta: false, retro: 'Eso se hizo en un ensayo, con vigilancia estrecha, y casi la mitad recayó. No es una prueba para hacer por trámite.' },
    ],
  },
  errores: [
    { error: 'Llamar «preservada» a toda FEVI de 50 % o más.', correccion: 'Puede ser normal, preservada o mejorada. Lo deciden los síntomas, las pruebas y el valor más bajo que haya tenido [2].' },
    { error: 'Suspender medicamentos porque la fracción se normalizó.', correccion: 'La mejoría se sostiene con ellos. Al retirarlos, 44 de cada 100 personas recayeron en seis meses [5].' },
    { error: 'Discutir por dos o tres puntos de diferencia.', correccion: 'Entre métodos y observadores esa variación es común [4]. Importa la tendencia.' },
    { error: 'Escribir «FEVI reducida» sin número ni fecha.', correccion: 'El mismo 45 % tiene dos nombres según la guía. Anota porcentaje, fecha y guía.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué un corazón agrandado puede expulsar una cantidad normal de sangre y tener la FEVI baja?', respuesta: 'Porque la FEVI es una proporción. Sale lo mismo, pero de un volumen mucho mayor.' },
    { objetivo: 2, pregunta: '¿Qué pasó con el rango de 41 a 49 % en la guía europea de 2026?', respuesta: 'Se unió a la FEVI reducida, que ahora va hasta menos de 50 %.' },
    { objetivo: 3, pregunta: '¿Cuáles son las tres condiciones de la FEVI mejorada en la definición universal?', respuesta: 'Partir de 40 % o menos, subir por lo menos 10 puntos y quedar por encima de 40 %.' },
    { objetivo: 4, pregunta: 'Nombra tres cosas que mueven la medición.', respuesta: 'La calidad de la imagen, el ritmo irregular y quien mide. También la cantidad de líquido y una válvula mitral que deja devolver sangre.' },
    { objetivo: 5, pregunta: '¿Qué ocurrió al retirar el tratamiento a personas ya recuperadas?', respuesta: 'En seis meses recayeron 44 de cada 100. Entre quienes siguieron, ninguna.' },
  ],
  resumen: [
    'La fracción de eyección es una proporción. Sirve para orientar el tratamiento, no para describir a la persona completa.',
    'La guía europea de 2026 dejó dos grupos: reducida, menos de 50 %; y preservada, 50 % o más con pruebas y sin antecedentes.',
    'Quien partió de 40 % o menos y subió tiene una FEVI mejorada, no preservada.',
    'La medición varía. Cerca de 50 % pesa más la tendencia que el decimal.',
    'Escribe siempre el valor más bajo y su fecha: esa línea protege el tratamiento.',
  ],
  referencias: [UDHF2, CRACIUN, SOLTANI, PELLIKKA, TRED],
  keywords: ['fracción de eyección', 'FEVI reducida', 'FEVI levemente reducida', 'FEVI preservada', 'FEVI mejorada', 'guía ESC 2026', 'TRED-HF', 'clasificación de la insuficiencia cardíaca'],
};
