/**
 * El caso de Eucaris es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed Central:
 *   texto completo: Harskamp 2026 (la guía europea de 2026 vista desde la atención
 *     primaria) y la segunda definición universal (Walsh 2026);
 *   leídas en sus partes clave: Craciun 2026 (sección 5, diagnóstico), Taylor 2025
 *     y Jones 2025 (NT-proBNP en 155.347 personas de Inglaterra).
 * Solo resumen: Mant 2009 (síntomas, signos y pruebas), Perez Vicencio 2026
 *   (cortes en urgencias), Myhre 2019 (BNP con sacubitrilo y valsartán) y
 *   Echeverría 2023 (Chagas en el registro colombiano, 3,5 %).
 * De Rassi 2011, Taha 2026 y Waldmeier 2022 se usan las figuras y los datos del caso.
 *
 * Los cortes por edad en consulta son de NT-proBNP y de la guía europea de 2026,
 * leídos en Harskamp; el texto de la guía no está abierto. Los de urgencias salen
 * del resumen de Perez Vicencio.
 *
 * Sin cifra a propósito: cuánto bajar el corte en obesidad. Las fuentes no
 * coinciden (Taylor cita rebajas de 25, 30 y 40 %; otras revisiones, distintas).
 * Lo mismo con cuánto subirlo en fibrilación auricular.
 *
 * Redondeos propios: especificidad de 13,2 % = cerca de 87 de cada 100 sin
 * insuficiencia cardíaca superan 125 pg/mL cuando hay fibrilación auricular;
 * sensibilidad de 94,6 % = «casi 95 de cada 100».
 */
import { CRACIUN, MANT, HARSKAMP, TAYLOR, PEREZ, JONES, MYHRE, UDHF2, CHAGAS_CO } from './fuentes.mjs';

export default {
  titulo: 'Diagnóstico de la IC: síntomas y signos, péptidos natriuréticos, ECG, ecocardiograma y búsqueda de la causa',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy te toca hacer de investigador. Vas a reunir testigos, vas a descubrir que uno exagera, que otro habla muy bajito y que ninguno vio la escena completa. Al final tendrás que decidir si a una mujer que lleva cuatro meses con inhaladores de verdad le fallan los pulmones.' },
  objetivo: 'El objetivo de esta clase es que sepas qué aporta y qué no aporta cada prueba, para que un resultado «normal» o «un poquito alto» no cierre una pregunta que sigue abierta.',
  gancho: {
    titulo: 'Los exámenes del corazón salieron bien',
    texto: 'Eucaris tiene setenta y un años y una miscelánea en Girardot. Viene por el tercer inhalador en cuatro meses. Los dos primeros no le sirvieron. Le dijeron que era EPOC porque cocinó con leña de joven, aunque nunca le han hecho una espirometría. Se ahoga al acomodar las cajas y desde agosto duerme en la mecedora. «Acostada es como estar debajo del agua», cuenta. Tiene obesidad y la presión alta. Le preguntas si alguien le revisó el corazón. «Sí, y salió bien», contesta, y te muestra una hoja con un solo resultado: NT-proBNP, doscientos diez.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional de bata blanca le toma la presión a un hombre sentado junto a una mesa.',
      pie: 'Antes de cualquier examen de sangre hay preguntas, una toma de presión, un pulso contado y unas piernas que se miran. Todo eso cabe en tu consulta.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/congestion-pulmonar-antes-y-despues-con-fevi-normal.webp', ancho: 1185, alto: 511,
      alt: 'Dos radiografías de tórax: en la primera, los pulmones se ven blanquecinos y con líquido en las bases; en la segunda, casi limpios.',
      pie: 'Una mujer de veintiocho años, diez días después de un parto, con la presión muy alta y ahogo. A la izquierda, los pulmones congestionados; a la derecha, catorce días después. Su fracción de eyección era de sesenta y dos por ciento, es decir, normal. Enseña dos cosas: se puede tener el pulmón lleno con un corazón que «bombea bien», y la edad no descarta nada.',
      credito: { fuente: 'Taha HM, Taha KH. Oxf Med Case Reports. 2026;2026(12):omag238, figura 1', url: 'https://doi.org/10.1093/omcr/omag238', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitaron el título y los márgenes de la figura.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/electrocardiograma-en-cardiopatia-de-chagas.webp', ancho: 660, alto: 444,
      alt: 'Electrocardiograma con complejos anchos y un latido adelantado, junto a dos ecocardiogramas; una flecha señala un abombamiento en la punta del ventrículo.',
      pie: 'Un hombre de cuarenta y tres años, de una zona rural de Brasil, que consultó por palpitaciones. En el electrocardiograma hay tres pistas de la enfermedad de Chagas: un bloqueo de la rama derecha, un bloqueo parcial de la izquierda y un latido adelantado. En el ecocardiograma, la flecha señala una bolsita en la punta del corazón. Ninguna de esas señales es exclusiva de Chagas: hay que confirmarla con pruebas de sangre.',
      credito: { fuente: 'Rassi A, Rassi A, Franco-Paredes C. PLoS Negl Trop Dis. 2011;5(2):e852, figura 1', url: 'https://doi.org/10.1371/journal.pntd.0000852', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/gammagrafia-de-amiloidosis-cardiaca.webp', ancho: 739, alto: 345,
      alt: 'Gammagrafía del cuerpo con una mancha oscura en la zona del corazón, más intensa que las costillas, y cortes en color del corazón.',
      pie: 'Gammagrafía de una persona con amiloidosis. El trazador, que normalmente se queda en los huesos, se acumuló en el corazón, y lo hizo con más fuerza que en las costillas. Sirve para reconocer un tipo de amiloidosis sin tomar una muestra del corazón. Pero no se lee sola: antes hay que descartar con exámenes de sangre y orina el otro tipo, que es urgente.',
      credito: { fuente: 'Waldmeier D, Herzberg J, Stephan FP, et al. Biomedicines. 2022;10(4):903, figura 3', url: 'https://doi.org/10.3390/biomedicines10040903', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Un detector de humo que suena cada vez que haces arepas, ¿es bueno o malo?',
      respuesta: 'Es bueno para no perderse un incendio y malo para saber si lo hay. Algunas pruebas del corazón funcionan así, y otras al contrario. Hoy vas a distinguirlas.',
    },
    {
      pregunta: '¿Qué te llama más la atención de la historia de Eucaris: el inhalador, la mecedora o el resultado de la hoja?',
      respuesta: 'Quédate con tu respuesta y compárala al final. Una pista: solo una de las tres describe lo que le pasa todas las noches.',
    },
  ],
  objetivos: [
    'Reconocer los síntomas y signos que hacen sospechar insuficiencia cardíaca y decir cuáles pesan más.',
    'Interpretar un NT-proBNP según el lugar donde se pidió y la edad de la persona.',
    'Explicar qué sube y qué baja los péptidos sin que cambie el corazón.',
    'Decir qué aportan el electrocardiograma y el ecocardiograma, y qué puede quedar oculto.',
    'Enumerar qué se busca cuando el diagnóstico ya está hecho y falta la causa.',
  ],
  conceptos: [
    { icono: 'Wind', termino: 'Ortopnea', definicion: 'Ahogo que aparece al acostarse y mejora al sentarse. Es una de las señales que más hacen pensar en el corazón [1,2].' },
    { icono: 'Search', termino: 'Sensibilidad', definicion: 'De cada cien personas que sí tienen la enfermedad, cuántas detecta la prueba. Una prueba muy sensible casi no deja escapar a nadie.' },
    { icono: 'Target', termino: 'Especificidad', definicion: 'De cada cien personas que no la tienen, a cuántas la prueba les dice que no. Una prueba muy específica casi no acusa a inocentes.' },
    { icono: 'Droplet', termino: 'NT-proBNP y BNP', definicion: 'Dos sustancias que aumentan en la sangre cuando el corazón está estirado. Vienen del mismo origen, pero sus cifras no son intercambiables [3].' },
    { icono: 'Scan', termino: 'Ecocardiograma', definicion: 'Ultrasonido del corazón. Es la primera imagen que se pide: muestra tamaño, paredes, válvulas, fracción de eyección y señales de presiones altas [1].' },
  ],
  mapa: {
    centro: '¿Es el corazón?',
    ramas: [
      { titulo: 'El relato', icono: 'Users', nodos: ['Ahogo al esfuerzo', 'Dormir sentado', 'Hinchazón'] },
      { titulo: 'La sangre', icono: 'Droplet', nodos: ['NT-proBNP según edad y lugar', 'Sube con edad, riñón y arritmia', 'Baja con obesidad'] },
      { titulo: 'La corriente', icono: 'Activity', nodos: ['Infarto antiguo', 'Fibrilación auricular', 'Bloqueos'] },
      { titulo: 'La imagen', icono: 'Scan', nodos: ['Fracción de eyección', 'Paredes y válvulas', 'Presiones altas'] },
      { titulo: 'La causa', icono: 'FileSearch', nodos: ['Coronarias e hipertensión', 'Chagas', 'Amiloidosis, tiroides, tóxicos'] },
    ],
  },
  secciones: [
    {
      titulo: 'El primer testigo es la persona',
      parrafos: [
        'Investigar un ahogo se parece a reconstruir un choque. Nadie lo vio completo. Hay que oír a varios y saber cuánto creerle a cada uno.',
        'El ahogo con el esfuerzo es el testigo más asustado. Aparece en casi nueve de cada diez personas con la enfermedad. El problema es que también aparece en la mitad de quienes no la tienen [2]. Asma, anemia, obesidad y falta de ejercicio ahogan igual. Te obliga a investigar, pero no señala al culpable.',
        'Otros hablan poco, pero cuando hablan conviene creerles. Ahogarse al acostarse, haber tenido un infarto o un hígado que se siente grande. Muchas personas con insuficiencia cardíaca no tienen ninguno. Pero **cuando están, pesan mucho** [2].',
        'Eucaris duerme en una mecedora desde agosto. Nadie lo había anotado. Ella lo mencionó como quien habla de una costumbre.',
        'Por eso, frente a un ahogo, las preguntas que valen son muy sencillas. ¿Cómo duermes? ¿Con cuántas almohadas? ¿Te despiertas buscando aire? ¿Se te marcan las medias? Y una advertencia: que todo eso falte **no descarta** la enfermedad [1].',
      ],
    },
    {
      titulo: 'Doscientos diez, ¿es alto o es bajo?',
      parrafos: [
        'El segundo testigo está en la sangre. Cuando el corazón se estira, suelta péptidos. El que más se mide es el NT-proBNP. Y lo primero que hay que preguntarle no es cuánto dio, sino **dónde y a quién se lo tomaron**.',
        'En consulta, con una persona que lleva semanas o meses de síntomas, la guía europea de 2026 usa cortes según la edad. Desde ciento veinticinco picogramos por mililitro en menores de cincuenta años. Desde doscientos cincuenta entre los cincuenta y los setenta y cuatro. Desde quinientos a partir de los setenta y cinco [3]. Por encima, la insuficiencia cardíaca es más probable y toca hacer un ecocardiograma.',
        '¿Por qué cambian con la edad? Porque el péptido sube con los años. Un estudio en Inglaterra, con más de ciento cincuenta mil personas, mostró el precio de cada opción. Con un corte único de ciento veinticinco se detectaban casi noventa y cinco de cada cien casos, pero la mitad de las personas sanas también daba positivo. Con los cortes por edad hubo menos falsas alarmas y se escaparon más casos [4].',
        'En urgencias, con un ahogo que empezó hoy, las cifras son otras. Allí un valor menor de trescientos hace poco probable una insuficiencia cardíaca aguda. Para pensar que sí lo es se piden valores mucho más altos: cuatrocientos cincuenta, novecientos o mil ochocientos, según la edad [5].',
        'Mira entonces la hoja de Eucaris. Setenta y un años, en consulta, doscientos diez. Está por debajo de doscientos cincuenta. Alguien lo leyó, escribió «normal» y cerró el caso. Pero la misma guía avisa que esos cortes **no sirven por sí solos para descartar**: si la sospecha es fuerte, se sigue buscando, sobre todo cuando hay obesidad [3].',
      ],
    },
    {
      titulo: 'Un testigo que grita y otro que susurra',
      parrafos: [
        'El péptido no miente, pero cambia el volumen de la voz según quién hable.',
        'En las personas con obesidad susurra. Con el mismo corazón enfermo, su cifra es más baja [1,4]. Se ha propuesto usar cortes menores para ellas, y los estudios apoyan la idea, aunque las fuentes no coinciden en cuánto bajarlos. Quédate con el concepto: un valor cercano al corte, en alguien con obesidad y síntomas claros, no tranquiliza.',
        'Con la fibrilación auricular pasa lo contrario: grita. En ese mismo estudio inglés, cerca de ochenta y siete de cada cien personas con esa arritmia y sin insuficiencia cardíaca pasaban de ciento veinticinco [6]. También lo suben la edad, la enfermedad renal y la presión alta en las arterias del pulmón [1].',
        'Falta un detalle que es muy tuyo. Existen dos pruebas de nombre parecido, BNP y NT-proBNP, y los cortes de una no sirven para la otra. Además, el sacubitrilo con valsartán frena la enzima que destruye el BNP. Entonces el BNP puede subir justo cuando el tratamiento empieza a funcionar [7]. El NT-proBNP no pasa por esa enzima. **En quien toma ese medicamento, se sigue con NT-proBNP** [6,7]. Si ves que a alguien le cambian una prueba por la otra, avisa.',
      ],
    },
    {
      titulo: 'La corriente y la imagen',
      parrafos: [
        'El electrocardiograma es barato, rápido y se consigue en casi cualquier parte. Muestra infartos viejos, arritmias, bloqueos o un corazón engrosado. Si sale del todo normal, una fracción de eyección reducida es menos probable. Pero no descarta la otra forma, la de fracción preservada [1].',
        'La radiografía puede mostrar un corazón grande o líquido en los pulmones. Cuando lo muestra, ayuda. Cuando no, dice poco: a una de cada tres personas con la enfermedad no le encuentra nada [2].',
        'El ecocardiograma es el testigo que más vio. Mide la fracción de eyección, mira las válvulas y las paredes, y busca señales de que el corazón trabaja con presiones altas [1]. Es la prueba que Eucaris no tenía.',
        'Aun así, tampoco es infalible. En la forma con fracción preservada, un ecocardiograma en reposo puede salir dudoso. Hay personas cuyo corazón solo se delata con el esfuerzo, y a veces hay que estudiarlas en movimiento [1]. Por eso el diagnóstico **se arma sumando pistas, no esperando una prueba reina** [8].',
      ],
    },
    {
      titulo: 'Ya sabemos qué. Falta saber por qué',
      parrafos: [
        'Decir «insuficiencia cardíaca» es como decir «fiebre». Nombra lo que pasa, no lo que lo causa. Y la causa puede cambiar el tratamiento.',
        'En el mundo, las dos primeras son la enfermedad de las arterias coronarias y la hipertensión. En América Latina hay que agregar otra que es muy nuestra: la enfermedad de Chagas [8]. En el registro colombiano estaba detrás de tres o cuatro de cada cien casos, y esas personas tenían más riesgo de morir [9]. Por eso se pregunta: «¿Dónde creció? ¿Cómo era la casa?».',
        'Hay causas que se escapan porque nadie las piensa: una tiroides desajustada, el alcohol, una quimioterapia de hace años, un familiar que murió joven, un corazón que lleva meses latiendo muy rápido. Y la amiloidosis, que engruesa las paredes y suele confundirse con hipertensión.',
        'Los exámenes de sangre buscan esas pistas y también preparan el tratamiento: hemograma, sodio, potasio, función renal, glucosa, hígado, tiroides y depósitos de hierro [1]. Cuando veas esa lista en una orden, ya sabes que no es exceso. Es la segunda mitad del diagnóstico.',
      ],
    },
    {
      titulo: 'Lo que tenía Eucaris',
      parrafos: [
        'Juntemos a los testigos. Un ahogo de cuatro meses que no mejora con inhaladores. Cuatro meses durmiendo sentada. Hipertensión y obesidad. Un péptido apenas por debajo del corte, en alguien en quien susurra [3]. Y ninguna espirometría que respalde la palabra EPOC.',
        'No tienes el diagnóstico, y no te toca tenerlo. Tienes una duda bien construida. Le mides la presión y el pulso, le miras los tobillos y llamas a su médico. «Duerme sentada desde agosto. El NT-proBNP dio doscientos diez, pero tiene obesidad, y la guía pide seguir si hay sospecha. ¿Se puede pedir un electrocardiograma y un ecocardiograma esta semana? Tampoco tiene espirometría».',
        'El ecocardiograma mostró una fracción de eyección de sesenta y uno, una aurícula izquierda muy grande y presiones altas. Era insuficiencia cardíaca con fracción preservada. La espirometría salió casi normal.',
        'Tres semanas después, Eucaris entra sin inhalador y con una fórmula de cardiología. Viene a contar que volvió a su cama. «El examen decía que estaba bien», repite, todavía sorprendida. Decía otra cosa: que con una sola pregunta no alcanzaba.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Qué tan confiable es una señal cuando aparece',
      alt: 'Gráfico de barras de especificidad: ruidos cardíacos agregados 99 por ciento, hígado grande 97, ortopnea 89, infarto previo 89, crépitos 81, edema 72, venas del cuello llenas 70 y ahogo 51.',
      eje: 'Especificidad: de cada 100 personas sin la enfermedad, a cuántas les falta la señal',
      barras: [
        { etiqueta: 'Ruidos agregados del corazón', valor: 99, rotulo: '99 %', tono: 'bien' },
        { etiqueta: 'Hígado grande', valor: 97, rotulo: '97 %', tono: 'bien' },
        { etiqueta: 'Ortopnea', valor: 89, rotulo: '89 %', tono: 'bien' },
        { etiqueta: 'Infarto previo', valor: 89, rotulo: '89 %', tono: 'bien' },
        { etiqueta: 'Crépitos en los pulmones', valor: 81, rotulo: '81 %', tono: 'normal' },
        { etiqueta: 'Hinchazón de piernas', valor: 72, rotulo: '72 %', tono: 'normal' },
        { etiqueta: 'Venas del cuello llenas', valor: 70, rotulo: '70 %', tono: 'normal' },
        { etiqueta: 'Ahogo', valor: 51, rotulo: '51 %', tono: 'alerta' },
      ],
      nota: 'Salvo el ahogo, todas son poco sensibles: detectan entre 11 y 53 de cada 100 casos. Que falten no descarta nada [2].',
      fuente: 'Mant et al., 2009.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'NT-proBNP: el mismo número, dos preguntas',
      alt: 'Tabla de cortes de NT-proBNP en picogramos por mililitro: en consulta, 125, 250 y 500 según la edad; en urgencias, menos de 300 para descartar y 450, 900 y 1.800 para confirmar.',
      columnas: ['Situación', 'Edad', 'NT-proBNP en pg/mL', 'Qué significa'],
      filas: [
        ['Consulta, síntomas de semanas o meses [3]', 'Menos de 50 años', '125 o más', 'Insuficiencia cardíaca crónica más probable: ecocardiograma'],
        ['Consulta', '50 a 74 años', '250 o más', 'Lo mismo'],
        ['Consulta', '75 años o más', '500 o más', 'Lo mismo'],
        ['Urgencias, ahogo agudo [5]', 'Cualquiera', 'Menos de 300', 'Insuficiencia cardíaca aguda poco probable'],
        ['Urgencias', 'Menos de 50 años', '450 o más', 'Insuficiencia cardíaca aguda más probable'],
        ['Urgencias', '50 a 75 años', '900 o más', 'Lo mismo'],
        ['Urgencias', 'Más de 75 años', '1.800 o más', 'Lo mismo'],
      ],
      nota: 'Son cortes de NT-proBNP, no de BNP. El límite de 300 falla más en personas mayores: a los 80 años o más, cerca de una de cada diez con menos de 300 sí tenía la enfermedad [5].',
      fuente: 'Harskamp, 2026; Perez Vicencio et al., 2026.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'De la sospecha a la imagen',
      alt: 'Flujo: con ahogo en reposo o dolor de pecho se va a urgencias; con síntomas sugestivos se piden péptido y electrocardiograma; si alguno sale alterado o la sospecha sigue, ecocardiograma; después se busca la causa.',
      preguntas: [
        { pregunta: '¿Hay ahogo en reposo, desmayo o dolor de pecho?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias. No se espera ningún examen.', tono: 'alto' },
          { cuando: 'No', hacer: 'Reúne síntomas, antecedentes y medicamentos.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿El NT-proBNP supera el corte de su edad o el electrocardiograma está alterado?', respuestas: [
          { cuando: 'Sí', hacer: 'Se pide ecocardiograma.', sigue: true, tono: 'alerta' },
          { cuando: 'No, y hay otra explicación clara', hacer: 'Se trata esa causa y se vuelve a valorar.', tono: 'normal' },
          { cuando: 'No, pero la sospecha sigue', hacer: 'También se pide, sobre todo con obesidad.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: '¿El ecocardiograma explica los síntomas?', respuestas: [
          { cuando: 'Sí', hacer: 'Se confirma, se clasifica y se busca la causa.', tono: 'bien' },
          { cuando: 'Queda en duda', hacer: 'Remisión a cardiología. Puede necesitar estudio con esfuerzo.', tono: 'alerta' },
        ] },
      ],
      nota: 'Los exámenes los ordena el médico. Tú puedes detectar que falta uno y decir por qué importa.',
      fuente: 'Elaborado con las referencias 1 y 3.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Para qué está cada examen en la orden',
      alt: 'Tabla de exámenes y su utilidad: hemograma, electrolitos y función renal, glucosa, hígado, tiroides, hierro y pruebas dirigidas.',
      columnas: ['Examen [1]', 'Qué busca', 'Qué tiene que ver contigo'],
      filas: [
        ['Hemograma', 'Anemia, que también ahoga', 'Preguntar por sangrado y antiinflamatorios'],
        ['Sodio, potasio y función renal', 'El punto de partida', 'Casi todos los medicamentos que vienen dependen de esto'],
        ['Glucosa o hemoglobina glicosilada', 'Diabetes sin diagnosticar', 'Revisar el tratamiento actual'],
        ['Pruebas del hígado', 'Congestión u otra enfermedad', 'Tenerlo presente al ajustar dosis'],
        ['Tiroides', 'Una causa que se puede corregir', 'Preguntar por amiodarona y levotiroxina'],
        ['Ferritina y saturación de transferrina', 'Falta de hierro', 'Es frecuente; se trata en la unidad 4'],
        ['Pruebas dirigidas', 'Chagas, amiloidosis, resonancia, coronarias', 'Aportar dónde vivió, antecedentes y tóxicos'],
      ],
      fuente: 'Craciun et al., 2026. La última columna es elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', titulo: 'Tres preguntas antes de leer un péptido',
      texto: '¿Es BNP o NT-proBNP? ¿Lo tomaron en consulta o en urgencias? ¿Hay algo que lo suba o lo baje, como la edad, la fibrilación auricular, el riñón o la obesidad? Sin esas respuestas, el número no dice casi nada.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre de 78 años consulta por cansancio de dos meses. Su NT-proBNP es de 310. ¿Cómo lo lees con la guía europea de 2026?',
      opciones: [
        { texto: 'Está alto, porque supera el corte de 125', correcta: false, retro: 'Ese es el corte para menores de 50 años. A los 78 se usa 500.' },
        { texto: 'Está por debajo de su corte, pero la historia decide', correcta: true, retro: 'Correcto. A su edad el corte es 500. Un valor menor hace menos probable la enfermedad, sin descartarla si los síntomas son claros.' },
        { texto: 'Está en rango de urgencias, porque pasa de 300', correcta: false, retro: 'El 300 sirve en urgencias y para descartar un cuadro agudo. Aquí es una consulta por síntomas de dos meses.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer empezó sacubitrilo con valsartán hace dos meses. Se siente mejor, pero su BNP subió un poco. ¿Qué piensas?',
      opciones: [
        { texto: 'Que el tratamiento está fallando y hay que suspenderlo', correcta: false, retro: 'Se siente mejor. Ese aumento tiene otra explicación, y está en el propio medicamento.' },
        { texto: 'Que el laboratorio se equivocó y no hay que hacer nada', correcta: false, retro: 'No hace falta un error. El medicamento frena la enzima que destruye el BNP.' },
        { texto: 'Que el BNP no es la prueba adecuada con ese medicamento', correcta: true, retro: 'Eso es. Conviene seguirla con NT-proBNP. Se lo comentas a su médico para que compare con la misma prueba.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Un hombre de 49 años tiene la fracción de eyección en 32 %. Creció en una vereda de Santander, en casa de bahareque. ¿Qué dato no puede faltar en tu remisión?',
      opciones: [
        { texto: 'El lugar y el tipo de casa donde vivió de niño', correcta: true, retro: 'Así es. Son datos que hacen pensar en Chagas, y con ellos el médico decide pedir la prueba.' },
        { texto: 'La marca del tensiómetro que usa en la casa', correcta: false, retro: 'Puede servir para revisar sus mediciones, pero no ayuda a encontrar la causa.' },
        { texto: 'El precio de los medicamentos que le formularon', correcta: false, retro: 'Importa para la adherencia. Aquí la pregunta es por qué enfermó.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'La arritmia que hace gritar al péptido',
      texto: 'Resuelve casos de fibrilación auricular y fíjate en cuántos hay ahogo e hinchazón.',
      boton: 'Resolver casos', ruta: '/casos-clinicos/fibrilacion-auricular',
    },
    {
      titulo: 'Sigue investigando',
      texto: 'Practica con el examen avanzado de cardiología aguda. En cada pregunta, separa lo que hace sospechar de lo que confirma.',
      boton: 'Empezar el examen', ruta: '/examenes/examen-avanzado-de-cardiologia-aguda',
    },
  ],
  ejemploResuelto: {
    titulo: 'Un NT-proBNP de 640 que asusta',
    enunciado: 'Un hombre de 69 años con fibrilación auricular conocida y enfermedad renal se hizo un NT-proBNP «de control». Dio 640 pg/mL. No tiene ahogo, duerme acostado y no está hinchado. Buscó en internet y llega convencido de que tiene insuficiencia cardíaca. ¿Cómo se lo explicas?',
    pasos: [
      { titulo: 'Ubica el número', accion: 'En consulta, entre 50 y 74 años, el corte es 250. Él lo supera.', porque: 'No se le puede decir que está normal. Pero superar el corte no es tener el diagnóstico.' },
      { titulo: 'Busca qué lo está subiendo', accion: 'Tiene dos razones conocidas: la arritmia y el riñón.', porque: 'Con fibrilación auricular, la gran mayoría de personas sin insuficiencia cardíaca también pasa de 125.' },
      { titulo: 'Vuelve a los síntomas', accion: 'No tiene ninguno.', porque: 'Sin síntomas ni signos no se habla de insuficiencia cardíaca. Lo que podría haber es daño sin síntomas, la etapa B.' },
      { titulo: 'Decide qué sigue', accion: 'Le cuentas el resultado a su médico y preguntas si tiene un ecocardiograma reciente.', porque: 'La imagen es la que responde si hay un cambio en el corazón.' },
      { titulo: 'Dilo sin asustar', accion: '«Ese examen es muy bueno para avisar y no tan bueno para acusar. En usted puede estar alto por la arritmia. Falta mirar el corazón».', porque: 'Es verdad, se entiende y deja claro el paso siguiente.' },
    ],
    conclusion: 'El número no era falso ni era un diagnóstico. Era una invitación a mirar.',
  },
  practica: {
    titulo: 'La señora de la escalera', objetivo: [1, 2, 4],
    enunciado: 'Una mujer de 46 años, con peso normal, se ahoga desde hace seis semanas al subir a su apartamento, en un cuarto piso. Se despierta de noche a sentarse en la cama. Tuvo un infarto hace un año. Su NT-proBNP en consulta es de 190 pg/mL y el electrocardiograma muestra señales del infarto viejo. Le dijeron que «190 es bajito» y que haga ejercicio.',
    preguntas: [
      '¿Qué síntomas y antecedentes pesan más?',
      '¿Es bajo ese valor para ella?',
      '¿Qué falta y con qué urgencia?',
    ],
    pistas: [
      'Mira el gráfico de señales confiables: dos de ellas están en su historia.',
      'El corte depende de la edad. Ella no llega a 50.',
      'Pregúntate qué prueba respondería cómo está el músculo después del infarto.',
    ],
    solucion: [
      'El infarto previo y el ahogo que la despierta y la obliga a sentarse. Ambos son poco frecuentes en quien no tiene la enfermedad.',
      'No. Para menores de 50 años, el corte en consulta es 125. Con 190 lo supera, y además su electrocardiograma está alterado.',
      'Falta el ecocardiograma. Se pide esta semana, no dentro de meses. Si aparece ahogo en reposo o dolor de pecho, va a urgencias.',
      'Mientras tanto no se le dice que «haga ejercicio». Le envías a su médico el número, la edad, el corte y los dos datos de la historia.',
    ],
  },
  caso: {
    titulo: 'El cuarto inhalador', objetivo: [1, 4],
    contexto: 'Un hombre de 67 años, exfumador, con espirometría que confirma EPOC, venía bien con sus inhaladores. Hace un mes se ahoga más, tiene los tobillos hinchados y duerme con tres almohadas. En la farmacia pide otro inhalador «más fuerte». Respira tranquilo mientras habla contigo.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le recomiendas revisar la técnica y volver en un mes', correcta: false, retro: 'Revisar la técnica está bien, pero no explica la hinchazón ni las almohadas. Un mes es demasiado.' },
      { texto: 'Lo remites pronto: puede tener EPOC y además insuficiencia cardíaca', correcta: true, retro: 'Correcto. Una enfermedad no descarta la otra. Hinchazón nueva y ahogo al acostarse piden péptido, electrocardiograma y ecocardiograma. Si el ahogo aparece en reposo, urgencias.' },
      { texto: 'Le explicas que la EPOC avanza así y que se acostumbre', correcta: false, retro: 'La EPOC puede avanzar, pero estas señales nuevas apuntan a otro lado. Atribuir todo a lo conocido es la forma más común de llegar tarde.' },
    ],
  },
  errores: [
    { error: 'Cerrar el caso porque el péptido salió «normal».', correccion: 'Los cortes por edad no descartan por sí solos. Con obesidad o sospecha fuerte se sigue estudiando [3].' },
    { error: 'Usar los cortes de urgencias en la consulta, o al revés.', correccion: 'Responden preguntas distintas. En consulta se decide a quién hacerle un ecocardiograma; en urgencias, si el ahogo de hoy viene del corazón [3,5].' },
    { error: 'Comparar un BNP con un NT-proBNP anterior.', correccion: 'Son dos pruebas con cifras distintas. Para seguir a alguien se repite siempre la misma [3].' },
    { error: 'Creer que una fracción de eyección normal descarta la enfermedad.', correccion: 'Existe la insuficiencia cardíaca con fracción preservada, y a veces solo se delata con el esfuerzo [1].' },
    { error: 'Detenerse al confirmar el diagnóstico.', correccion: 'Falta la causa. Coronarias, hipertensión, Chagas, tiroides, tóxicos o amiloidosis cambian lo que sigue.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el ahogo hace sospechar, pero no confirma?', respuesta: 'Porque está en casi todas las personas con la enfermedad y también en la mitad de las que no la tienen.' },
    { objetivo: 2, pregunta: '¿Cuáles son los cortes de NT-proBNP en consulta según la guía europea de 2026?', respuesta: '125 en menores de 50 años, 250 de 50 a 74 y 500 desde los 75, en picogramos por mililitro.' },
    { objetivo: 2, pregunta: '¿Para qué sirve el valor de 300 en urgencias?', respuesta: 'Para considerar poco probable una insuficiencia cardíaca aguda. No es un corte de consulta.' },
    { objetivo: 3, pregunta: 'Nombra algo que baja el péptido y tres cosas que lo suben.', respuesta: 'Lo baja la obesidad. Lo suben la edad, la fibrilación auricular y la enfermedad renal.' },
    { objetivo: 4, pregunta: '¿Qué te dice un electrocardiograma completamente normal?', respuesta: 'Que una fracción de eyección reducida es menos probable. No descarta la preservada.' },
    { objetivo: 5, pregunta: '¿Qué pregunta sobre la infancia puede aclarar la causa en América Latina?', respuesta: 'Dónde creció y cómo era la casa. Orienta a buscar enfermedad de Chagas.' },
  ],
  resumen: [
    'El ahogo obliga a investigar. Ahogarse al acostarse o haber tenido un infarto hacen más probable que sea el corazón.',
    'El NT-proBNP se lee según la edad y el lugar. En consulta: 125, 250 y 500. En urgencias, menos de 300 lo hace poco probable.',
    'La obesidad lo baja; la edad, el riñón y la fibrilación auricular lo suben. Con sacubitrilo y valsartán se sigue NT-proBNP, no BNP.',
    'El ecocardiograma es la imagen principal, y ninguna prueba decide sola.',
    'Después del diagnóstico viene la causa. En Colombia, pregunta siempre dónde creció la persona.',
  ],
  referencias: [CRACIUN, MANT, HARSKAMP, TAYLOR, PEREZ, JONES, MYHRE, UDHF2, CHAGAS_CO],
  keywords: ['diagnóstico de insuficiencia cardíaca', 'NT-proBNP', 'BNP', 'cortes por edad', 'ortopnea', 'ecocardiograma', 'electrocardiograma', 'enfermedad de Chagas', 'amiloidosis cardíaca'],
};
