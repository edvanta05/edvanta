/**
 * Clase 23. Betsaida y las demás personas son ficticias.
 *
 * Texto completo: Lee 2025 (revisión que compara ACOG, ESC, ISSHP y NICE), Brown 2026 y Giacona 2026 (AHA/ACC 2025), Cameron 2025,
 *   Easterling 2019 y Demiselle 2025.
 * Solo resumen: CHAP, ASPRE, Magpie, ACOG 767, ACOG 222, ensayo HUP, Alhazmi 2025 y Greenberg 2026 (lactancia).
 * No se pudieron abrir: las guías originales de ACOG, ISSHP y NICE, ni LactMed. No se comprobó el registro de labetalol ni de nifedipino
 *   en Colombia, así que la clase no dice si se consiguen.
 */
import { leelee, brown, acog222, chap, giacona, demiselle, hup, aspre, cameron, alhazmi, greenberg, easterling, acog767, magpie } from './fuentes.mjs';

export default {
  titulo: 'HTA en el embarazo y la lactancia',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy cuidas a dos personas con una sola fórmula. Vas a aprender qué medicamento se cambia el mismo día de la prueba positiva, qué síntomas no esperan hasta mañana y qué se puede tomar mientras se da pecho.' },
  objetivo: 'El objetivo de esta clase es que puedas proteger a una mujer con presión alta desde antes del embarazo hasta la lactancia: reconocer los medicamentos que hacen daño, los que se usan y las señales que van a urgencias.',
  gancho: {
    titulo: 'Dos rayitas y un losartán',
    texto: 'Betsaida teje hamacas en Morroa. Tiene treinta y un años y la presión alta desde los veintisiete. Entra con la prueba en la mano, envuelta en papel higiénico, y no sabe si reír. Dos rayitas. Luego saca del bolso su losartán de 50. «Me lo tomé esta mañana», dice en voz baja. «¿Ya le hice daño?». Hoy tiene 138 sobre 86. Quiere que se lo digas tú, y ahora.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos mujeres sentadas a una mesa miran juntas una tableta. Al lado hay una libreta y un organizador de pastillas.',
      pie: 'Una mujer con presión alta que piensa en un embarazo gana mucho si la conversación llega antes que la prueba.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/placenta-en-tajadas-con-zonas-palidas.webp', ancho: 742, alto: 467, credito: { fuente: 'Bargunam P, Jigalur P, Reddy P. Turk Patoloji Derg. 2023;39(1):1–8, figura 4', url: 'https://doi.org/10.5146/tjpath.2021.01563', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitó la etiqueta de identificación. Se convirtió a formato web.' },
      alt: 'Varias tajadas de una placenta sobre una superficie, de color rojo oscuro, con zonas pálidas y firmes repartidas.',
      pie: 'Placenta cortada en tajadas, de una mujer con hipertensión del embarazo. Las zonas pálidas son partes que se quedaron sin sangre. En este caso el bebé murió a las 39 semanas. La imagen muestra por qué se vigila tanto; no dice que toda presión alta termine así.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cerebro-inflamado-en-eclampsia-resonancia.webp', ancho: 750, alto: 873, credito: { fuente: 'Trent AR, Parry JW, Yokley JE, et al. Cureus. 2022;14(3):e23659, figura 1', url: 'https://doi.org/10.7759/cureus.23659', licencia: 'CC BY 3.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Resonancia de un cerebro vista desde arriba. En la parte de atrás, a los dos lados, hay zonas más claras de lo normal.',
      pie: 'Resonancia de una mujer con preeclampsia grave que llegó a convulsionar. Las zonas claras de atrás son cerebro hinchado por la presión. Suele mejorar con tratamiento a tiempo. Por eso el dolor de cabeza con luces en la vista no espera.',
    },
  ],
  activacion: [
    {
      pregunta: '¿Qué le contestarías a Betsaida en la primera frase, antes de cualquier dato?',
      respuesta: 'Algo que calme y a la vez mueva: «Qué bueno que vino hoy. Esto se cambia hoy mismo, y yo le ayudo». Los datos vienen después.',
    },
    {
      pregunta: '¿Por qué una hamaca demasiado floja es tan mala como una demasiado templada?',
      respuesta: 'Porque ninguna sostiene bien. En el embarazo pasa igual: la presión alta daña, y bajarla de más le puede quitar sangre a la placenta.',
    },
  ],
  objetivos: [
    'Reconocer los antihipertensivos que se cambian ante un embarazo o el deseo de tenerlo.',
    'Distinguir hipertensión crónica, gestacional y preeclampsia.',
    'Comparar desde qué cifra se trata según cada guía y con qué fármacos.',
    'Identificar las señales y las cifras que van a urgencias.',
    'Orientar el tratamiento y los controles después del parto y durante la lactancia.',
  ],
  conceptos: [
    { icono: 'CalendarClock', termino: 'Hipertensión crónica', definicion: 'La que ya existía antes del embarazo o se descubre antes de la semana 20 [1].' },
    { icono: 'Timer', termino: 'Hipertensión gestacional', definicion: 'Aparece desde la semana 20, sin proteína en la orina ni daño de órganos [1].' },
    { icono: 'AlertTriangle', termino: 'Preeclampsia', definicion: 'Presión alta desde la semana 20 con proteína en la orina o con señales de daño en el riñón, el hígado, la sangre, el cerebro o el pulmón [1].' },
    { icono: 'Activity', termino: 'Eclampsia', definicion: 'Convulsiones en una mujer con preeclampsia. Puede ocurrir también después del parto [1].' },
  ],
  mapa: {
    centro: 'Dos vidas, una fórmula',
    ramas: [
      { titulo: 'Se cambia hoy', icono: 'AlertTriangle', nodos: ['IECA y ARA-II', 'Espironolactona', 'Atenolol'] },
      { titulo: 'Se usa', icono: 'Pill', nodos: ['Nifedipino de acción larga', 'Labetalol', 'Metildopa'] },
      { titulo: 'Va a urgencias', icono: 'Activity', nodos: ['160 o 110', 'Dolor de cabeza', 'Luces en la vista', 'Ahogo'] },
      { titulo: 'Después del parto', icono: 'CalendarClock', nodos: ['Control en días', 'Lactancia posible', 'Cuidado con antiinflamatorios'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que se cambia hoy',
      parrafos: [
        'Empieza por lo que ella necesita oír. «No se culpe. Mucha gente se entera así. Lo que importa es que hoy lo cambiamos». El losartán, como todos los **ARA-II y los inhibidores de la enzima convertidora**, puede dañar el riñón del bebé y causarle la muerte [1]. Por eso cada día cuenta. No le digas que ya le hizo daño, porque no lo sabes. Tampoco que no pasa nada.',
        'La lista de lo que no se usa es corta y vale la pena saberla de memoria. Inhibidores de la enzima, ARA-II, inhibidores directos de la renina, espironolactona y sus parientes, y el **atenolol**, que se asocia con bebés que crecen menos [1,2].',
        'Ahora viene lo que no se hace: quitarle el losartán y mandarla para la casa. Se quedaría sin tratamiento. Llamas a quien la atiende y no la sueltas hasta que haya un reemplazo y una cita prenatal. Y piensa en la próxima Betsaida. A toda mujer que puede quedar en embarazo y toma uno de estos fármacos, dile **antes** que avise si lo está buscando.',
      ],
    },
    {
      titulo: 'Tres nombres y una semana',
      parrafos: [
        'La semana 20 parte la historia en dos. Si la presión ya estaba alta antes, es **crónica**, como la de Betsaida. Si aparece después y nada más está mal, es **gestacional**. Y si aparece después con proteína en la orina, o con daño en algún órgano, es **preeclampsia** [1].',
        'No son cajones cerrados. Una de cada cuatro mujeres con presión crónica termina con preeclampsia. De las que tienen la gestacional, hasta una de cada tres [1]. La proteína tampoco es obligatoria: con plaquetas bajas, creatinina alta o un dolor de cabeza que no cede ya hay motivo para el diagnóstico.',
        'Hay una trampa a mitad de camino. En el segundo trimestre la presión baja sola, en casi todas [1]. Betsaida te dirá feliz que tiene 112 sobre 70 y que ya no necesita nada. Puede que el médico reduzca la dosis, y está bien. Pero la presión vuelve a subir al final, justo cuando más se necesita mirarla. Por eso se mide en cada control y también en la casa, con un aparato que alguien del servicio haya comparado con el suyo. Enséñale a anotar la cifra, la hora y cómo se siente.',
        'En América Latina, una de cada cuatro muertes maternas tiene que ver con la presión [3]. No es para asustarla. Es para que nadie le aplace un control.',
      ],
    },
    {
      titulo: 'Ni muy templada ni muy floja',
      parrafos: [
        'Betsaida lo entiende por su oficio. Una hamaca muy templada tumba al que se acuesta. Muy floja, le dobla la espalda. Durante años se temió que bajar la presión dejara sin sangre a la placenta. Por eso se esperaba hasta 160 sobre 110.',
        'Un estudio con 2.408 mujeres con hipertensión crónica leve cambió la costumbre. Tratarlas para quedar en menos de 140 sobre 90 redujo los problemas graves del **37 al 30 %**: preeclampsia severa, parto muy adelantado, desprendimiento de la placenta o muerte del bebé. Los bebés no nacieron más pequeños [4].',
        'Hoy la ESC, la guía estadounidense y las sociedades obstétricas de ese país tratan la hipertensión crónica desde **140 sobre 90** [1,5]. En la gestacional y la preeclampsia siguen las diferencias: la ESC trata desde 140 sobre 90, y el colegio estadounidense de obstetras espera hasta 160 sobre 110 [1,5]. Tampoco se baja sin límite. La ESC busca una diastólica entre 80 y 90, y la sociedad internacional pone un piso de 110 para la sistólica [1].',
      ],
    },
    {
      titulo: 'Con qué se trata, y una tableta más',
      parrafos: [
        'Los de confianza son tres. El **nifedipino de acción larga**, que es el más estudiado por boca. El **labetalol**, que no se le da a quien tiene asma [1,6]. Y la **metildopa**, la más antigua, que previene menos la presión grave que los otros dos [1]. Al comparar labetalol y nifedipino, los estudios no coinciden del todo y su calidad es baja [7]. Escoge quien formula, según la mujer que tiene enfrente.',
        '¿Y si ya tomaba amlodipino? Hay menos datos que con nifedipino, y los que hay no muestran malformaciones [1]. ¿Y la hidroclorotiazida? Algunas guías aceptan continuarla si la usaba antes, y otras prefieren evitarla. Con preeclampsia no se usa [1]. Son decisiones del equipo prenatal. Tu parte es que lleguen con la lista completa de lo que toma, incluidas las aguas de hierbas y lo que le presta la vecina.',
        'Falta la tableta que casi nadie espera: **aspirina en dosis baja**. Se ofrece a quien tiene más riesgo de preeclampsia, y la hipertensión crónica cuenta como riesgo alto [1]. En un estudio con 1.776 mujeres, la preeclampsia antes de la semana 37 bajó del 4,3 al 1,6 % con 150 miligramos al día, desde la semana 11 a 14 [8]. En Estados Unidos se usan dosis de 81 y se empieza entre las semanas 12 y 28, o desde la 10 a 12 según quién lo resuma [2,9]. La formula su médico; no se compra por consejo de una amiga.',
      ],
    },
    {
      titulo: 'Las señales que no esperan',
      parrafos: [
        'Dile esto mirándola a los ojos y escríbeselo. «Si le da un dolor de cabeza que no se quita, si ve lucecitas o borroso, si le duele fuerte la boca del estómago, si le falta el aire, se va a urgencias. **No espere a la cita**. Diga que está en embarazo y que tiene la presión alta» [1,12].',
        'La cifra también manda sola. Una sistólica de **160 o una diastólica de 110**, repetida a los 15 minutos, necesita medicamento dentro de los 30 a 60 minutos siguientes [2,13]. Eso ocurre en un hospital. Allí usan labetalol o hidralazina por la vena, o nifedipino de acción rápida por boca si no hay vena disponible [13]. Es una excepción obstétrica, con monitor al lado. No la copies en el mostrador.',
        'Si hay preeclampsia grave se agrega **sulfato de magnesio**, que no es para la presión. Es para evitar las convulsiones, y las reduce a menos de la mitad: de 1,9 a 0,8 de cada cien mujeres [14]. A Betsaida le tocó. En la semana 36 amaneció con lucecitas y 164 sobre 112. Leyó el papel y se fue.',
      ],
    },
    {
      titulo: 'La hamaca más pequeña',
      parrafos: [
        'El niño nació ese día y está bien. Ella cree que ya pasó todo. Falta la parte que más se olvida: la presión puede subir **después** del parto, y la eclampsia puede aparecer por primera vez en esos días [1]. El control va entre los 3 y los 10 días, y antes de 72 horas si la presión fue muy alta [10]. Las señales de alarma son las mismas del embarazo.',
        '¿Puede dar pecho con tratamiento? Sí. En bebés sanos nacidos a término, el nifedipino, el amlodipino, el enalapril y el labetalol se consideran **compatibles** [10]. ¿Viste cuál apareció? El enalapril, prohibido hace una semana, ahora es una opción. Como su bebé nació antes de tiempo y apenas tiene días, esa elección la confirma el pediatra. Con los diuréticos y los ARA-II hay menos datos o más dudas [11], y el diurético en dosis alta puede bajar la leche. La metildopa se evita en el posparto por su relación con la depresión [1].',
        'Para el dolor, que pregunte antes de tomar ibuprofeno, porque algunos antiinflamatorios suben la presión [1]. Y que se la midan cada año, de por vida: después de una preeclampsia hay más riesgo de hipertensión, infarto y derrame [1].',
        'Volvió a los cuatro meses con el niño dormido en un rebozo de hilo crudo. Le había tejido una hamaca de medio metro. «Esta sí la templé con cuidado», te dijo. Y preguntó, bajito, qué debía hacer la próxima vez que buscara un bebé. Avisar antes. Eso ya se lo sabía.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'Nueve meses y unos días más',
      alt: 'Línea de tiempo del embarazo de una mujer con hipertensión crónica: antes, primer trimestre, segundo, tercero y después del parto.',
      hitos: [
        { cuando: 'Antes', titulo: 'Se planea', texto: 'Se cambia el IECA o el ARA-II y se mide la presión.', tono: 'bien' },
        { cuando: 'Semanas 10 a 14', titulo: 'Aspirina si hay riesgo', texto: 'La formula el control prenatal.', tono: 'normal' },
        { cuando: 'Segundo trimestre', titulo: 'La presión baja sola', texto: 'Quizá se reduzca la dosis. No se abandona el control.', tono: 'normal' },
        { cuando: 'Desde la semana 20', titulo: 'Se busca preeclampsia', texto: 'Presión, orina, síntomas y laboratorio.', tono: 'alerta' },
        { cuando: 'Tras el parto', titulo: 'Sigue el riesgo', texto: 'Control en 3 a 10 días; antes si fue grave.', tono: 'alto' },
      ],
      nota: 'El momento de empezar la aspirina varía según la guía. Aquí se muestra un rango frecuente.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Desde qué cifra se trata',
      alt: 'Tabla con el umbral para iniciar tratamiento y la meta de presión en el embarazo según ESC, ACOG y la sociedad internacional.',
      columnas: ['Guía', 'Se trata desde', 'Meta'],
      filas: [
        ['ESC 2024', '140/90', 'Menos de 140, con 80 a 90 de diastólica'],
        ['ACOG, crónica (2022)', '140/90', 'Menos de 140/90'],
        ['ACOG, gestacional o preeclampsia', '160/110', 'La guía AHA/ACC no fija una'],
        ['ISSHP 2018', 'Más de 140/90', '110 a 140, con 80 a 85 de diastólica'],
      ],
      nota: 'ACOG es el colegio estadounidense de obstetras e ISSHP, la sociedad internacional de hipertensión en el embarazo. Se leyeron en una revisión, no en el original.',
      fuente: 'Elaborada con las referencias [1,5].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Embarazo y lactancia no son la misma lista',
      alt: 'Tabla que compara siete grupos de antihipertensivos durante el embarazo y durante la lactancia.',
      columnas: ['Fármaco', 'Embarazo', 'Lactancia'],
      filas: [
        ['Nifedipino de acción larga', 'Primera línea', 'Compatible, el más estudiado'],
        ['Labetalol', 'Primera línea; no en asma', 'Compatible'],
        ['Metildopa', 'Se usa; previene menos', 'Se evita en el posparto por la depresión'],
        ['Amlodipino', 'Pocos datos', 'Compatible; pasa poco'],
        ['Enalapril', 'Contraindicado', 'Compatible si el bebé nació a término y sano'],
        ['Losartán y otros ARA-II', 'Contraindicados', 'Pocos datos: con cautela'],
        ['Tiazidas', 'Las guías no coinciden; no en preeclampsia', 'En dosis alta puede bajar la leche'],
      ],
      nota: 'Con un bebé prematuro o enfermo, la elección se conversa con el pediatra.',
      fuente: 'Elaborada con las referencias [1,6,10,11].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Está en embarazo o recién parida y la presión está alta',
      alt: 'Flujo para actuar en el servicio farmacéutico ante una mujer embarazada o en posparto con presión alta.',
      preguntas: [
        { pregunta: '¿Convulsión, dolor de cabeza fuerte, luces, ahogo o dolor en la boca del estómago?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya, con cualquier cifra.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mide otra vez a los 15 minutos.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿160 o más, o 110 o más?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya, aunque se sienta bien.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿140 o más, o 90 o más?', respuestas: [
          { cuando: 'Sí', hacer: 'La valoran hoy. Avisa a su control prenatal.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Revisa la fórmula y confirma la próxima cita.', tono: 'bien' },
        ] },
      ],
      nota: 'En el servicio farmacéutico no se le da ningún medicamento para bajarla.',
      fuente: 'Adaptado de las referencias [1,2,13].',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta', titulo: 'Se cambia, no se quita',
      texto: 'IECA, ARA-II y espironolactona no van en el embarazo. Pero ninguna mujer sale del servicio sin tratamiento y sin cita: el reemplazo se consigue ese mismo día.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer de 34 años con enalapril te cuenta que quiere buscar un bebé el próximo mes. ¿Qué haces?',
      opciones: [
        { texto: 'Le dices que lo siga y que avise cuando la prueba salga positiva', correcta: false, retro: 'Muchas mujeres se enteran a las seis u ocho semanas. Es mejor cambiarlo antes.' },
        { texto: 'Le dices que lo suspenda hoy para que el cuerpo quede limpio', correcta: false, retro: 'Quedaría sin tratamiento por meses. Se cambia por otro, no se abandona.' },
        { texto: 'Le consigues una cita para cambiarlo antes de que lo intente', correcta: true, retro: 'Perfecto. Llegaste antes que la prueba. Nifedipino de acción larga o labetalol son opciones para conversar.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Semana 31. Nunca tuvo presión alta. Hoy tiene 148 sobre 94, sin proteína en la orina, plaquetas de 88.000 y creatinina normal. ¿Qué es?',
      opciones: [
        { texto: 'Preeclampsia, porque las plaquetas muestran daño', correcta: true, retro: 'Exacto. Plaquetas por debajo de 100.000 cuentan como daño, aunque no haya proteína.' },
        { texto: 'Hipertensión gestacional, porque no hay proteína', correcta: false, retro: 'Lo sería si todo lo demás estuviera bien. Mira otra vez las plaquetas.' },
        { texto: 'Hipertensión crónica, porque ya estaba escondida', correcta: false, retro: 'La crónica existe antes de la semana 20. Esta apareció en la 31.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Semana 33. Tiene 162 sobre 104, repetida a los 15 minutos, y se siente perfecta. Tiene control prenatal pasado mañana. ¿Qué le dices?',
      opciones: [
        { texto: 'Que descanse de lado y llegue a su control pasado mañana', correcta: false, retro: 'Con 160 o más, repetida, el tiempo se cuenta en minutos y no en días.' },
        { texto: 'Que vaya a urgencias ya, aunque se sienta perfecta', correcta: true, retro: 'Así es. Desde que se confirma, el tratamiento debe llegar en 30 a 60 minutos.' },
        { texto: 'Que tome hoy doble dosis y se mida otra vez en la noche', correcta: false, retro: 'Doblar la dosis en casa puede bajarla de golpe, sin nadie que mire al bebé.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Ponte a prueba con un caso',
      texto: 'Abre el caso de preeclampsia. Subraya el primer síntoma que ya obligaba a ir a urgencias.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/preeclampsia',
    },
    {
      titulo: 'Revisa el que se cambia hoy',
      texto: 'Mira en la monografía de losartán la advertencia sobre el embarazo y piensa cómo la dirías en una frase.',
      boton: 'Ver losartán', ruta: '/vademecum/losartan',
    },
  ],
  ejemploResuelto: {
    titulo: 'Cinco días después del parto',
    enunciado: 'Yaneris, de 27 años, tuvo a su bebé hace cinco días en Sincelejo, a las 39 semanas. En el embarazo tuvo hipertensión gestacional. Le dijeron que «eso se iba con la placenta» y no le dieron control. Viene por pañales. Se queja de dolor de cabeza desde anoche, que no se le quitó con acetaminofén. Mides 158 sobre 102. Toma diclofenaco para los entuertos y está dando pecho.',
    pasos: [
      { titulo: 'Mira los días, no la barriga', accion: 'Va en el quinto día después del parto.', porque: 'La presión puede subir en esos días, y la eclampsia puede aparecer entonces.' },
      { titulo: 'Lee el síntoma', accion: 'Dolor de cabeza nuevo que no cede.', porque: 'Es una señal de preeclampsia. Pesa más que la cifra.' },
      { titulo: 'Decide el lugar', accion: 'Urgencias ahora, acompañada.', porque: 'Con ese síntoma no importa que no llegue a 160.' },
      { titulo: 'Escribe lo que toma', accion: 'Diclofenaco, y que está lactando.', porque: 'El antiinflamatorio puede subir la presión, y el tratamiento debe permitirle dar pecho.' },
      { titulo: 'Quítale un miedo', accion: 'Le dices que hay tratamientos compatibles con la lactancia.', porque: 'Muchas mujeres no van por temor a que les quiten el pecho.' },
    ],
    conclusion: 'No la enviaste por 158. La enviaste por el dolor de cabeza en el quinto día. Esa diferencia salva vidas.',
  },
  practica: {
    titulo: 'La maestra y las cuatro pastillas', objetivo: [1, 3],
    enunciado: 'Remedios, de 36 años, enseña en una vereda de Charalá. Tiene ocho semanas de embarazo, confirmadas ayer. Hoy está en 144 sobre 92, y se siente bien. Toma olmesartán de 20, espironolactona de 25, amlodipino de 5 y ácido fólico. De niña tuvo asma y todavía usa inhalador. En su embarazo anterior tuvo preeclampsia.',
    preguntas: [
      '¿Qué medicamentos hay que reemplazar hoy y cuál puede quedarse mientras la valoran?',
      '¿Qué opción de primera línea no le sirve a ella y por qué?',
      '¿Qué tableta preventiva preguntarías si le van a dar, y qué dato la justifica?',
    ],
    pistas: [
      'Dos de los cuatro están en la lista corta.',
      'El inhalador es la pista.',
      'Mira su embarazo anterior.',
    ],
    solucion: [
      'El olmesartán y la espironolactona se reemplazan hoy. El amlodipino puede continuar hasta que decida el control prenatal, que quizá prefiera nifedipino de acción larga. El ácido fólico sigue.',
      'El labetalol, porque tiene asma y ese fármaco puede cerrarle los bronquios.',
      'Aspirina en dosis baja. Tuvo preeclampsia y tiene hipertensión crónica: dos razones de riesgo alto. Está en la semana 8, así que hay tiempo de preguntarlo en el primer control.',
    ],
  },
  caso: {
    titulo: 'La compañera y la caja de enalapril', objetivo: [5, 1],
    contexto: 'Digna, de 33 años, tuvo a su hija hace tres semanas, a término y sana. Le formularon enalapril de 5 mg y está dando pecho. Una compañera le mostró que el enalapril «está prohibido». Lleva dos días sin tomarlo. Tiene 150 sobre 98, sin dolor de cabeza ni otros síntomas.',
    pregunta: '¿Qué le explicas?',
    opciones: [
      { texto: 'Que la prohibición era del embarazo, y que hable hoy con quien lo formuló para retomarlo', correcta: true, retro: 'Eso es. En la lactancia de una bebé sana y a término es compatible. Con 150 sobre 98 necesita su tratamiento, y conviene avisar que lo dejó.' },
      { texto: 'Que su compañera tiene razón, y que siga sin tomarlo mientras dure la lactancia', correcta: false, retro: 'La dejas con 150 sobre 98 en pleno posparto. La regla del embarazo no es la misma de la lactancia.' },
      { texto: 'Que lo retome, pero que cambie a tetero durante los días en que lo esté tomando', correcta: false, retro: 'No hace falta. Quitarle el pecho por un fármaco compatible le quita algo valioso sin ganar nada.' },
    ],
  },
  errores: [
    { error: 'Quitar el losartán y mandar a la mujer a la casa sin reemplazo.', correccion: 'Se cambia el mismo día por uno que sí se usa en el embarazo. Sin tratamiento también hay riesgo.' },
    { error: 'Esperar proteína en la orina para sospechar preeclampsia.', correccion: 'Puede faltar. Plaquetas bajas, creatinina alta o dolor de cabeza que no cede ya cuentan [1].' },
    { error: 'Creer que el peligro termina con el parto.', correccion: 'La presión puede subir después y la eclampsia puede aparecer en esos días [1]. El control va en la primera semana o en los diez primeros días.' },
    { error: 'Copiar el nifedipino rápido del hospital en el servicio farmacéutico.', correccion: 'En obstetricia se usa con monitor y personal [13]. Fuera de ahí puede bajar la presión de golpe.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra cuatro antihipertensivos que no van en el embarazo.', respuesta: 'Un inhibidor de la enzima convertidora, un ARA-II, la espironolactona y el atenolol.' },
    { objetivo: 2, pregunta: '¿Qué semana separa la hipertensión crónica de la gestacional?', respuesta: 'La semana 20. Antes es crónica; desde ahí, gestacional o preeclampsia.' },
    { objetivo: 3, pregunta: '¿En qué se separan la ESC y los obstetras de Estados Unidos en la hipertensión gestacional?', respuesta: 'La ESC trata desde 140 sobre 90. Ellos esperan hasta 160 sobre 110. En la crónica coinciden en 140 sobre 90.' },
    { objetivo: 4, pregunta: 'Di las señales que mandan a urgencias con cualquier cifra.', respuesta: 'Convulsión, dolor de cabeza que no cede, luces o visión borrosa, ahogo y dolor fuerte en la boca del estómago.' },
    { objetivo: 5, pregunta: '¿Cuándo se controla la presión después del parto?', respuesta: 'Entre los 3 y los 10 días; antes de 72 horas si fue muy alta. Después, cada año.' },
    { objetivo: 4, pregunta: '¿Para qué se da el sulfato de magnesio?', respuesta: 'Para prevenir las convulsiones de la eclampsia. No es un tratamiento de la presión.' },
  ],
  resumen: [
    'IECA, ARA-II, espironolactona y atenolol no van en el embarazo. Se cambian ese día, con reemplazo.',
    'Nifedipino de acción larga y labetalol son los de primera línea. La metildopa también se usa.',
    'Desde 160 o 110, repetida, son urgencias. También con dolor de cabeza, luces, ahogo o dolor en la boca del estómago.',
    'La aspirina en dosis baja previene preeclampsia en quien tiene riesgo, y la formula el control prenatal.',
    'El riesgo sigue tras el parto. Se puede dar pecho con varios tratamientos.',
  ],
  referencias: [leelee, brown, acog222, chap, giacona, demiselle, hup, aspre, cameron, alhazmi, greenberg, easterling, acog767, magpie],
  keywords: ['hipertensión en el embarazo', 'preeclampsia', 'losartán y embarazo', 'nifedipino en embarazo', 'labetalol', 'aspirina en dosis baja', 'hipertensión posparto', 'antihipertensivos y lactancia'],
};
