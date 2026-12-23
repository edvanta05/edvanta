/**
 * Amalia y las personas del ejemplo, la práctica y el caso son ficticias, construidas para estudiar.
 *
 * Texto completo: estándares ADA de obesidad 2026, Kim 2019 (mecanismos), Wilding 2022 (extensión de STEP 1), West 2026 (suspensión),
 *   consenso ADA/EASD 2026. Solo resumen: STEP 1, STEP 4, SURMOUNT-1, SURMOUNT-4, SURMOUNT-5, COR-I, XENDOS, Filippatos 2008,
 *   setmelanotida (Clément 2020), orforglipron, guía de la OMS.
 *
 * Cálculos propios, comprobados con un script: de 94 a 80 kg es una pérdida del 14,9 %; recuperar 9 de 14 kg es el 64 %.
 *   En la extensión de STEP 1 se recuperaron 11,6 de 17,3 puntos (67 %).
 *
 * Alcance: la clase explica farmacología. No afirma qué productos están registrados ni disponibles en Colombia, porque no se pudo
 *   comprobar en la fuente oficial, y así se dice en la lectura.
 *
 * Diferencias entre fuentes:
 *   La OMS respalda el uso prolongado de la familia del GLP-1 con recomendaciones condicionales. Los estándares de la ADA piden continuar
 *   el tratamiento después de llegar a la meta.
 */
import { oms, kimObesidad, setmelanotida, filippatos, adaObesidad, step1, surmount1, surmount5, cor1, xendos, step1ext, surmount4, west } from './fuentes.mjs';

export default {
  titulo: 'Farmacoterapia actual de la obesidad',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy vamos a hablar de un tema en el que casi todo el mundo opina y poca gente explica. El peso. Vamos a mirarlo como lo que es para la farmacología: un sistema con sensores, señales y defensas. Y vas a ver que, cuando entiendes las defensas, se te quitan las ganas de juzgar.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar dónde actúa cada medicamento para la obesidad, cuánto peso se perdió en los estudios y contra qué se comparó, qué pasa al suspender y cómo acompañar a la persona con respeto.',
  gancho: {
    titulo: '«Ya llegó, suéltelo»',
    texto: 'Amalia tiene cuarenta y nueve años y un vivero de orquídeas en Silvania. Hace año y medio pesaba 94 kilos. Con semaglutida semanal bajó a 80, y le quitaron una de las pastillas de la presión. En el control le dijeron: «Muy bien, ya llegó, suéltelo». Lo soltó. Hoy pesa 89. Entra a la farmacia de lado, como quien no quiere que la vean, y pide otra vez la pastilla de la presión. «Me da pena», te dice bajito. «Me ayudaron tanto, y yo lo dañé todo». ¿De verdad lo dañó ella?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional conversa con varias personas sentadas en círculo alrededor de una mesa.',
      pie: 'La conversación sobre el peso empieza por pedir permiso y escuchar. El número viene después.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/adipocitos-segun-peso-y-glucemia.webp', ancho: 658, alto: 236,
      credito: { fuente: 'Belligoli A, Compagnin C, Sanna M, et al. Sci Rep. 2019;9:11333, figura 1', url: 'https://doi.org/10.1038/s41598-019-47719-y', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra la parte A. Se convirtió a formato web.' },
      alt: 'Ocho cortes de tejido graso al microscopio, en dos filas. Las células de las personas sin obesidad son pequeñas. Las de las personas con obesidad se ven más grandes.',
      pie: 'Tejido graso al microscopio. En una fila, la grasa de debajo de la piel; en la otra, la que rodea los órganos. La primera columna es de personas sin obesidad y las demás, de personas con obesidad y distinta glucosa. Las células se ven más grandes en ellas. El tejido graso cambia por dentro, y además produce hormonas.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/cristales-de-oxalato-en-rinon-con-orlistat.webp', ancho: 600, alto: 600,
      credito: { fuente: 'Chaudhari D, Crisostomo C, Ganote C, et al. Case Rep Nephrol. 2013;2013:124604, figura 1', url: 'https://doi.org/10.1155/2013/124604', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Corte de riñón visto con luz polarizada. Sobre un fondo oscuro brillan cristales dentro de los túbulos.',
      pie: 'Biopsia del riñón de una persona que tomaba orlistat y tuvo una lesión renal. Lo que brilla son cristales de oxalato. La grasa que no se absorbe atrapa el calcio en el intestino, y el oxalato que queda libre pasa a la sangre. Es un caso raro. Sirve para recordar que «no se absorbe» no significa «no hace nada».',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/peso-al-usar-y-al-suspender-semaglutida.webp', ancho: 352, alto: 275,
      credito: { fuente: 'Wilding JPH, Batterham RL, Davies M, et al. Diabetes Obes Metab. 2022;24(8):1553–64, figura 1', url: 'https://doi.org/10.1111/dom.14725', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra la parte A. Se convirtió a formato web.' },
      alt: 'Gráfico de líneas del peso durante ciento veinte semanas. La línea de semaglutida baja hasta la semana sesenta y ocho y luego sube. La de placebo casi no cambia.',
      pie: 'El peso de 327 personas durante 120 semanas. La línea que baja es la de semaglutida. En la semana 68 todos dejaron el tratamiento, y también el acompañamiento. Mira qué hace la línea desde ahí. Los textos están en inglés.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si una persona deja el medicamento de la presión y la presión le sube, ¿qué dices? ¿Y si deja el del peso y el peso le sube?',
      respuesta: 'En el primer caso decimos que el medicamento hacía falta. En el segundo solemos culpar a la persona. La farmacología es la misma.',
    },
  ],
  objetivos: [
    'Explicar cómo defiende el cuerpo su peso.',
    'Ubicar dónde actúa cada medicamento.',
    'Interpretar la pérdida de peso según el comparador.',
    'Explicar qué pasa al suspender y por qué.',
    'Reconocer contraindicaciones, interacciones y medicamentos que suben de peso.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Obesidad', definicion: 'Enfermedad crónica que tiende a reaparecer, según la Organización Mundial de la Salud [1]. No es una falta de carácter.' },
    { icono: 'Scale', termino: 'Diferencia frente a placebo', definicion: 'Lo que baja el grupo tratado menos lo que baja el grupo con placebo. Muestra lo que aporta el medicamento.' },
    { icono: 'Repeat', termino: 'Ensayo de retirada', definicion: 'Todos reciben el medicamento. Luego, al azar, unos siguen y otros pasan a placebo. Enseña qué ocurre al suspender.' },
    { icono: 'Zap', termino: 'Neuronas de saciedad', definicion: 'Grupo de neuronas del hipotálamo que apaga el hambre. Muy cerca hay otro que la enciende [2].' },
  ],
  mapa: {
    centro: 'Medicamentos y peso',
    ramas: [
      { titulo: 'Defensa del peso', icono: 'ShieldCheck', nodos: ['Más hambre', 'Menos saciedad', 'No es culpa'] },
      { titulo: 'En el intestino', icono: 'Filter', nodos: ['Orlistat', 'Vitaminas', 'Interacciones'] },
      { titulo: 'En el cerebro', icono: 'Zap', nodos: ['Naltrexona con bupropión', 'Fentermina', 'Familia del GLP-1'] },
      { titulo: 'En el tiempo', icono: 'CalendarClock', nodos: ['Meta individual', 'Suspender y recuperar', 'Tratamiento largo'] },
      { titulo: 'En la lista', icono: 'ClipboardList', nodos: ['Lo que sube de peso', 'Embarazo', 'Convulsiones y presión'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un cuerpo que guarda la memoria del peso',
      parrafos: [
        'Imagina una casa con alarma. Alguien saca un mueble y la alarma suena, aunque el mueble sobrara. El cuerpo hace algo parecido con la grasa.',
        'Cuando se pierde peso, el tejido graso envía menos señales de reserva. El cerebro lo lee como **escasez**. Sube el hambre, baja la saciedad y el cuerpo ahorra. Esa defensa no entiende de metas ni de propósitos de enero.',
        'La central está en el hipotálamo. Un grupo de neuronas apaga el hambre y otro la enciende [2]. De su balance depende mucho de lo que llamamos «voluntad».',
        'Hay personas que nacen con ese circuito dañado por un cambio genético raro. Para algunas existe la **setmelanotida**, que enciende el receptor final de la vía. En el estudio, ocho de diez personas con una de esas alteraciones perdieron al menos el diez por ciento de su peso [3]. No sirve para la obesidad común. Pero enseña algo grande: el hambre tiene **cables**.',
        'Por eso la Organización Mundial de la Salud la describe como una enfermedad crónica, que tiende a volver [1].',
      ],
    },
    {
      titulo: 'Dónde pega cada uno',
      parrafos: [
        'El **orlistat** trabaja en el intestino. Bloquea la enzima que parte la grasa, y una porción sale sin absorberse. De ahí lo que cuenta la gente: heces aceitosas, urgencia, manchas. Con mucha grasa en el plato, peor.',
        'Como arrastra grasa, arrastra lo que viaja con ella. Disminuye las **vitaminas A, D, E y K**. También puede interferir con warfarina, ciclosporina, amiodarona y levotiroxina [4].',
        'La **naltrexona con bupropión** actúa en el cerebro, y es un dúo bonito. El bupropión empuja a las neuronas de la saciedad. Pero ellas mismas tienen un freno: al activarse, liberan una sustancia parecida a un opioide que las apaga. La naltrexona **suelta ese freno** [2]. Uno acelera y la otra quita el freno de mano.',
        'La **fentermina** es una prima de las aminas estimulantes: quita el hambre y puede subir el pulso y la presión. A veces se une al topiramato, que suma otro mecanismo [5].',
        'Y está la familia del **GLP-1**, con la liraglutida, la semaglutida y la tirzepatida. Ya sabes cómo llegan al cerebro. Aquí se usan en dosis que suelen ser más altas que las de la diabetes.',
      ],
    },
    {
      titulo: '¿Cuánto? Depende de contra qué',
      parrafos: [
        '«Baja un quince por ciento». Antes de repetir una frase así, haz tres preguntas: ¿en quién?, ¿en cuánto tiempo?, ¿comparado con qué?',
        'Un ejemplo. Con semaglutida, en personas sin diabetes, el peso bajó **14,9 %** en 68 semanas. El grupo con placebo, que también tenía apoyo de alimentación y actividad, bajó 2,4 % [6]. Con la dosis más alta de tirzepatida fue **20,9 %** en 72 semanas, frente a 3,1 % [7].',
        '¿Y entre ellas? Hubo un estudio frente a frente: 20,2 % con tirzepatida y 13,7 % con semaglutida [8]. Todos sabían qué estaban recibiendo, y conviene decirlo.',
        'Con naltrexona y bupropión la pérdida fue de 6,1 %, frente a 1,3 % [9]. Cerca de la mitad de las personas no terminó el año. Con orlistat, a los cuatro años, 5,8 kilos frente a 3,0 [10].',
        'Ninguno de esos números es una promesa. Son **promedios**. Hay quien baja mucho más y quien casi no baja. La meta se acuerda con la persona. Perder un 5 % ya puede mejorar la salud, y para algunas enfermedades se busca un 10 % o más [5].',
      ],
    },
    {
      titulo: 'El día que se suspende',
      parrafos: [
        'Aquí está la historia de Amalia, contada con datos.',
        'A un grupo de personas que había perdido 17,3 % con semaglutida le retiraron el tratamiento. Un año después había recuperado **dos tercios** de lo perdido. La presión y otros marcadores también volvieron hacia donde estaban [11].',
        '¿Sería por el cambio brusco? Se probó de otra manera. Después de 36 semanas con tirzepatida, a la mitad, escogida al azar, la pasaron a placebo. Nadie sabía qué estaba recibiendo. Ese grupo subió 14 %. El que siguió bajó 5,5 % más [12].',
        'El medicamento no «curó» la defensa del peso. **La tenía callada.** Al irse, la alarma volvió a sonar. En una revisión con muchos estudios, el promedio fue de unos cuatrocientos gramos al mes [13].',
        'Eso cambia la conversación desde el primer día. Se pregunta: «¿Esto lo puede sostener? ¿Lo puede pagar? ¿Qué haremos cuando llegue a la meta?». Los estándares recomiendan continuar después de alcanzarla [5]. Si hay que parar, se planea con el médico, y se deja control de peso, presión y glucosa.',
      ],
    },
    {
      titulo: 'Lo que se revisa antes',
      parrafos: [
        'Primero, la lista de medicamentos. Hay varios que **suben de peso** sin que nadie lo avise: insulina, sulfonilureas, pioglitazona, corticoides, algunos antipsicóticos, la amitriptilina, la pregabalina y varios betabloqueadores [5]. No se suspenden por cuenta propia. Se pregunta si hay una alternativa.',
        'Segundo, las puertas cerradas. La naltrexona con bupropión no va con **convulsiones**, hipertensión sin control, anorexia o bulimia, ni con quien usa opioides. La fentermina no va con enfermedad cardiovascular. El orlistat no va con mala absorción ni colestasis [5]. La familia del GLP-1 no va con cáncer medular de tiroides, propio o familiar.',
        'Tercero, el **embarazo**. Ninguno se usa en el embarazo, al buscarlo ni en la lactancia. El topiramato se asocia con malformaciones. Y ojo: bajar de peso puede aumentar la fertilidad [5].',
        'Cuarto, el músculo. Con el peso se va también algo de masa magra. Proteína suficiente y ejercicio de fuerza hacen parte del tratamiento [5].',
        'Una aclaración honesta. Aquí hablamos de farmacología y de estudios. No dijimos cuáles de estos productos están registrados en Colombia ni para qué. Eso se consulta en la fuente oficial antes de dispensar. Y lo que llega sin registro, en frascos sin origen, no se recomienda.',
      ],
    },
    {
      titulo: 'Amalia levanta la cabeza',
      parrafos: [
        'Le ofreces la silla. Le preguntas si puedes contarle algo sobre el peso. Dice que sí.',
        'Le haces un dibujo: una línea que baja, un punto donde se suspende y una línea que sube. «Esto les pasó a cientos de personas en un estudio», le dices. «Personas que habían bajado con cita y con dieta, como usted. Recuperaron cerca de dos tercios. Usted bajó catorce kilos y recuperó nueve». Hace la cuenta en silencio. **Es casi lo mismo.**',
        '«¿Entonces no fui yo?». No. Fue una enfermedad crónica a la que le quitaron el tratamiento.',
        'Luego miras la lista. Hay algo nuevo: amitriptilina, desde hace cinco meses, para la migraña. Está entre los medicamentos que pueden subir de peso [5]. No le dices que la deje. La anotas.',
        'La nota para el médico lleva tres renglones: recuperación de peso tras suspender, presión de nuevo en 148 con 92, y amitriptilina iniciada en ese tiempo. Con una pregunta: ¿conviene retomar un tratamiento de largo plazo y revisar el de la migraña?',
        'Vuelve al mes, con otro preventivo para la migraña y un plan que esta vez no tiene fecha de «suéltelo». Entra de frente. Deja en el mostrador una orquídea pequeña, con una sola flor. «A esta también le quité el riego cuando la vi bonita», te dice. «Ya aprendí».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Lo que aporta cada medicamento, por encima del placebo',
      alt: 'Gráfico de barras de la pérdida de peso adicional frente a placebo. Orlistat tres coma uno por ciento, liraglutida cuatro coma cinco, naltrexona con bupropión cuatro coma ocho, fentermina con topiramato ocho coma ocho, semaglutida once coma nueve y tirzepatida dieciséis coma dos.',
      eje: 'Porcentaje de peso perdido, restado el placebo',
      barras: [
        { etiqueta: 'Orlistat', valor: 3.1, rotulo: '3,1 %', tono: 'normal' },
        { etiqueta: 'Liraglutida', valor: 4.5, rotulo: '4,5 %', tono: 'normal' },
        { etiqueta: 'Naltrexona con bupropión', valor: 4.8, rotulo: '4,8 %', tono: 'normal' },
        { etiqueta: 'Fentermina con topiramato', valor: 8.8, rotulo: '8,8 %', tono: 'alerta' },
        { etiqueta: 'Semaglutida', valor: 11.9, rotulo: '11,9 %', tono: 'bien' },
        { etiqueta: 'Tirzepatida', valor: 16.2, rotulo: '16,2 %', tono: 'bien' },
      ],
      nota: 'Promedios de un metaanálisis en red citado por los estándares. Mezcla personas con y sin complicaciones y estudios de distinta duración. Más barra no significa mejor para todo el mundo.',
      fuente: 'Datos de la referencia [5].',
    },
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Tres sitios de acción',
      alt: 'Esquema de los sitios de acción. En el intestino, el orlistat bloquea la absorción de una parte de la grasa. En el hipotálamo, naltrexona con bupropión y la familia del GLP-1 aumentan la saciedad. En la señal de alerta, la fentermina quita el hambre y puede subir la presión.',
      origen: 'Medicamentos para la obesidad',
      nodos: [
        { dibujo: 'intestino', titulo: 'Intestino', efecto: 'Orlistat: parte de la grasa no se absorbe', texto: 'También baja vitaminas y algunos medicamentos.', tono: 'normal' },
        { dibujo: 'cerebro', titulo: 'Centro de la saciedad', efecto: 'Familia del GLP-1; naltrexona con bupropión', texto: 'La señal de «ya» llega antes.', tono: 'bien' },
        { icono: 'Zap', titulo: 'Señal de alerta', efecto: 'Fentermina: menos hambre', texto: 'Puede subir el pulso y la presión.', tono: 'alerta' },
      ],
      resultado: 'Ninguno quema grasa. Cambian lo que entra o las ganas de comer.',
      fuente: 'Elaborado con las referencias [2,4,5].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Antes de decir que sí',
      alt: 'Tabla con cinco opciones de tratamiento de la obesidad, con quién no debe usarlas y qué se vigila.',
      columnas: ['Medicamento', 'No va con', 'Se vigila'],
      filas: [
        ['Orlistat', 'Mala absorción, colestasis', 'Vitaminas, warfarina, levotiroxina, riñón'],
        ['Naltrexona con bupropión', 'Convulsiones, hipertensión sin control, opioides, anorexia o bulimia', 'Presión, náuseas, ánimo'],
        ['Fentermina', 'Enfermedad cardiovascular, glaucoma, hipertiroidismo', 'Pulso, presión, sueño'],
        ['Fentermina con topiramato', 'Lo anterior y embarazo', 'Anticoncepción, hormigueo, memoria'],
        ['Familia del GLP-1', 'Cáncer medular de tiroides, propio o familiar', 'Líquidos, vesícula, dolor abdominal'],
      ],
      nota: 'No es una lista completa. Con enfermedad renal grave se evitan la fentermina, su combinación y la naltrexona con bupropión.',
      fuente: 'Elaborada con la referencia [5].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea', titulo: 'Recuperar peso no es fracasar',
      texto: 'Es lo que se espera cuando se retira el tratamiento de una enfermedad crónica. La frase útil es: «Revisemos el plan».',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Para qué está la naltrexona al lado del bupropión?',
      opciones: [
        { texto: 'Para impedir que se absorba una parte de la grasa', correcta: false, retro: 'Eso lo hace el orlistat, en el intestino.' },
        { texto: 'Para soltar el freno de las neuronas de la saciedad', correcta: true, retro: 'Exacto. Esas neuronas se apagan solas con una sustancia parecida a un opioide. La naltrexona lo evita.' },
        { texto: 'Para que el bupropión dure más tiempo en la sangre', correcta: false, retro: 'No es un truco de semivida. Cada uno actúa en un punto del mismo circuito.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En un estudio el grupo tratado bajó 9 % y el de placebo, 4 %. ¿Cuánto aportó el medicamento?',
      opciones: [
        { texto: 'Trece puntos, al sumar los dos grupos', correcta: false, retro: 'No se suman. El placebo muestra lo que habría pasado sin el medicamento.' },
        { texto: 'Nueve puntos, porque es lo que bajaron', correcta: false, retro: 'Ahí va incluido lo que logran la alimentación, el ejercicio y el acompañamiento.' },
        { texto: 'Cinco puntos, al restar el placebo', correcta: true, retro: 'Eso. El 9 % es lo que ve la persona. El 5 % es lo que agrega el medicamento.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Un hombre con epilepsia controlada quiere naltrexona con bupropión. ¿Qué le dices?',
      opciones: [
        { texto: 'Que esa opción no va con convulsiones y hay que ver otra', correcta: true, retro: 'Bien. El bupropión puede facilitarlas. Lo remites para revisar alternativas.' },
        { texto: 'Que la tome solo en la mañana, para evitar el riesgo', correcta: false, retro: 'El horario no quita la contraindicación.' },
        { texto: 'Que suspenda el anticonvulsivante mientras la usa', correcta: false, retro: 'Muy peligroso. Podría desencadenar una crisis.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Revisa el orlistat con otros ojos',
      texto: 'Busca en la monografía las interacciones y piensa qué le preguntarías a quien lo compra sin fórmula.',
      boton: 'Consultar el orlistat', ruta: '/vademecum/orlistat',
    },
    {
      titulo: 'Compara dos mecanismos',
      texto: 'Mira en la monografía de naltrexona con bupropión cuándo se considera que no está funcionando.',
      boton: 'Ver la monografía', ruta: '/vademecum/naltrexona-bupropion',
    },
  ],
  ejemploResuelto: {
    titulo: 'El orlistat y la dosis de tiroides',
    enunciado: 'Una mujer de 38 años toma levotiroxina en ayunas, y estaba estable. Hace tres meses empezó orlistat por su cuenta, con cada comida. Vuelve cansada y con frío. Dice: «Será que bajar de peso cansa».',
    pasos: [
      { titulo: 'Pon las fechas en orden', accion: 'Primero la levotiroxina estable. Después el orlistat. Luego el cansancio.', porque: 'Lo que cambió antes del síntoma es lo primero que se investiga.' },
      { titulo: 'Busca el mecanismo', accion: 'Explicas que el orlistat puede interferir con la absorción de la levotiroxina.', porque: 'Está descrito con ella, con la warfarina, la amiodarona y la ciclosporina [4].' },
      { titulo: 'No cambies la dosis', accion: 'Le pides que no suba la levotiroxina por su cuenta. La remites para medir la TSH.', porque: 'El síntoma orienta, pero la dosis se decide con el examen.' },
      { titulo: 'Mira el resto', accion: 'Preguntas por vitaminas, anticonceptivos y diarrea.', porque: 'Con orlistat bajan las vitaminas que viajan con la grasa. Los estándares sugieren un multivitamínico al acostarse [5].' },
    ],
    conclusion: 'No era pereza ni era «bajar de peso». Era un medicamento de venta libre metido en la mitad de otro tratamiento.',
  },
  practica: {
    titulo: 'Leer el anuncio', objetivo: [3, 4],
    enunciado: 'Te muestran en el celular un anuncio: «Pierda 20 % de su peso. Resultado permanente. Sin receta. Envío en frasco sin caja para ahorrar». La persona tiene 33 años y quiere quedar en embarazo este año.',
    preguntas: [
      '¿Qué le falta al «20 %»?',
      '¿Qué dicen los estudios sobre «permanente»?',
      '¿Qué te preocupa del frasco y de sus planes?',
    ],
    pistas: [
      'Tres preguntas: ¿en quién, en cuánto tiempo, contra qué?',
      'Recuerda la línea que vuelve a subir.',
      'Piensa en el origen del producto y en el embarazo.',
    ],
    solucion: [
      'Decir a quién se le dio, por cuánto tiempo y cuánto bajó el grupo con placebo. Y que es un promedio.',
      'Que al suspender se recupera una buena parte. En un estudio, cerca de dos tercios en un año.',
      'No se sabe qué contiene ni cómo se guardó. Y ninguno de estos medicamentos se usa al buscar embarazo. Necesita una consulta, sin regaños.',
    ],
  },
  caso: {
    titulo: 'Un comentario en la fila', objetivo: [1, 4],
    contexto: 'Un hombre de 52 años con obesidad y apnea del sueño lleva un año con tirzepatida. Bajó 19 %. Escucha en la fila que «eso es para flojos» y te dice que lo va a dejar «para demostrar que puede solo».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que lo intente un mes, y si sube de peso lo retoma', correcta: false, retro: 'Al retomarlo podría tener que empezar por la dosis baja. Y se arriesga lo ganado con la apnea.' },
      { texto: 'Que tratarse no es flojera, y que lo hable con su médico', correcta: true, retro: 'Correcto. Le explicas qué suele pasar al suspender y respetas su decisión, con información y con su médico.' },
      { texto: 'Que si tuviera más disciplina, no lo habría necesitado', correcta: false, retro: 'Es el mismo estigma de la fila, dicho con bata. Además contradice lo que sabemos.' },
    ],
  },
  errores: [
    { error: 'Decir «ya llegó a la meta, suéltelo».', correccion: 'Al suspender, lo esperable es recuperar buena parte del peso. El tratamiento suele continuar [5].' },
    { error: 'Comparar porcentajes de estudios distintos como si fuera una carrera.', correccion: 'Cambian las personas, el tiempo y el comparador. Las comparaciones directas son pocas [8].' },
    { error: 'Vender orlistat sin preguntar qué más toma.', correccion: 'Interfiere con warfarina, levotiroxina y ciclosporina, entre otros [4].' },
    { error: 'Olvidar los medicamentos que suben de peso.', correccion: 'Revisarlos es parte del tratamiento. El cambio lo decide quien los formuló [5].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué aumenta el hambre después de perder peso?', respuesta: 'Porque el cerebro recibe menos señales de reserva y lo interpreta como escasez.' },
    { objetivo: 2, pregunta: '¿Dónde actúan el orlistat y la semaglutida?', respuesta: 'El orlistat, en el intestino. La semaglutida, sobre todo en los centros de la saciedad del cerebro.' },
    { objetivo: 3, pregunta: '¿Qué tres preguntas le haces a un porcentaje?', respuesta: '¿En quién? ¿En cuánto tiempo? ¿Comparado con qué?' },
    { objetivo: 4, pregunta: '¿Cuánto se recuperó un año después de suspender la semaglutida?', respuesta: 'Cerca de dos tercios de lo perdido.' },
    { objetivo: 5, pregunta: 'Nombra tres medicamentos que pueden subir de peso.', respuesta: 'Por ejemplo, insulina, amitriptilina y corticoides. También la pregabalina y la pioglitazona.' },
  ],
  resumen: [
    'El cuerpo defiende su peso con más hambre y menos saciedad. No es falta de voluntad.',
    'El orlistat actúa en el intestino. Los demás, sobre todo en el cerebro.',
    'Un porcentaje solo significa algo con su población, su tiempo y su comparador.',
    'Al suspender, lo habitual es recuperar buena parte. Se planea desde el comienzo.',
    'Antes de iniciar se revisan contraindicaciones, embarazo y los medicamentos que suben de peso.',
  ],
  keywords: ['obesidad', 'semaglutida', 'tirzepatida', 'orlistat', 'naltrexona bupropión', 'liraglutida', 'fentermina', 'recuperación de peso', 'setmelanotida', 'estigma de peso'],
  referencias: [oms, kimObesidad, setmelanotida, filippatos, adaObesidad, step1, surmount1, surmount5, cor1, xendos, step1ext, surmount4, west],
};
