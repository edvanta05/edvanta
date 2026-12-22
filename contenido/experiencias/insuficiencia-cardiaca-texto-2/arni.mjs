/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo: Craciun 2026 (dosis, 36 horas, contraindicaciones), TITRATION
 *     (Senni 2016), Cruz Rodriguez 2021, Suffritti 2025, Sharma 2022 y el caso de
 *     Lepore 2023.
 *   Solo el resumen: PARADIGM-HF, Packer 2015, PIONEER-HF, Shi 2018, OCTAVE,
 *     Ansara 2016 y Rodgers 2017.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni la ficha técnica del producto. Las
 * dosis salen de Craciun y TITRATION, y se contrastan con la ficha vigente. Los
 * ensayos nombran la dosis por la suma: 50, 100 y 200 mg equivalen a 24/26, 49/51
 * y 97/103 mg.
 *
 * Cálculos propios: 26,5 − 21,8 = 4,7 puntos; 100 ÷ 4,7 = 21,3 (Cruz Rodriguez
 * informa 21). Martes 6:00 + 36 h = miércoles 18:00. Viernes 20:00 + 36 h =
 * domingo 8:00.
 */
import { ANSARA, CRACIUN, CRUZ, LEPORE, OCTAVE, PACKER30, PARADIGM, PIONEER, RODGERS, SHARMA, SHI, SUFFRITTI, TITRATION } from './fuentes.mjs';

export default {
  titulo: 'ARNI: sacubitrilo/valsartán — mecanismo, inicio, titulación y transición desde IECA',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. La clase de hoy se puede resumir en un reloj. Hay un cambio de medicamento que sale muy bien si se esperan treinta y seis horas, y que puede cerrar una garganta si no se esperan. Vas a aprender a contarlas, a explicar por qué existen y a saber qué viene después.' },
  objetivo: 'El objetivo de esta clase es que acompañes sin riesgos el paso de un IECA a sacubitrilo con valsartán, desde la última tableta del uno hasta la dosis meta del otro.',
  gancho: {
    titulo: 'Para no botar las que quedan',
    texto: 'Wilmar tiene sesenta y un años y maneja una lancha de pasajeros en Magangué. Lleva cuatro años con enalapril. Ayer, en el control, el cardiólogo vio que su fracción de eyección sigue en 28 % y le formuló sacubitrilo con valsartán. Hoy es martes, son las nueve de la mañana, y Wilmar recibe la caja nueva. La guarda en la misma bolsa donde trae la vieja, casi llena. «El enalapril me lo tomé a las seis», cuenta. «Yo pensaba tomarme los dos hasta que se acabe ese, para no botarlo. Si los dos son para el corazón, mejor, ¿no?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica le muestra a un hombre canoso un blíster de tabletas y le explica cómo tomarlo.',
      pie: 'Un cambio de medicamento no termina cuando se entrega la caja nueva. Termina cuando se sabe qué va a pasar con la vieja.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/lengua-hinchada-por-un-ieca.webp', ancho: 660, alto: 600,
      credito: { fuente: 'Lepore N, Carpenter T, Wolff A. Cureus. 2023;15(9):e46247, figura 1', url: 'https://doi.org/10.7759/cureus.46247', licencia: 'CC BY 3.0', cambios: 'Recorte: se acercó la imagen a la boca.' },
      alt: 'Boca entreabierta de un hombre con la lengua muy hinchada de un solo lado, que asoma entre los dientes.',
      pie: 'La lengua de un hombre de cincuenta y siete años, hinchada de un solo lado. Llevaba dos años con lisinopril sin problemas [10]. También tomaba alogliptina, que puede sumar riesgo. No recibía sacubitrilo: la foto muestra cómo se ve la reacción, no cuál medicamento la causa más.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/angioedema-de-lengua-en-tomografia.webp', ancho: 750, alto: 417,
      credito: { fuente: 'Baig S, Stein R, Haymes D, et al. Cureus. 2021;13(3):e14021, figura 5', url: 'https://doi.org/10.7759/cureus.14021', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos cortes de tomografía de la cabeza: en A, la lengua llena toda la boca; en B, de perfil, la garganta aparece cerrada y hay un tubo para respirar.',
      pie: 'Un angioedema grave por un IECA, visto por dentro. En A, la lengua ocupa toda la boca. En B, de perfil, los asteriscos verdes marcan el espacio por donde debería pasar el aire, y está cerrado; por eso hay tubos. La mayoría de los casos no llega a esto. Esta imagen explica por qué nadie debe esperar en casa a ver si se le pasa.',
    },
  ],
  activacion: [
    { pregunta: 'Wilmar cree que dos medicamentos para el corazón hacen más que uno. ¿En qué se parecen los dos que lleva en la bolsa?', respuesta: 'Los dos frenan el mismo sistema, el de la angiotensina, porque la caja nueva ya trae valsartán. Pero el mayor problema está en otra sustancia, la bradicinina, que los dos dejan acumular.' },
    { pregunta: 'Si alguien pasa de losartán a sacubitrilo con valsartán, ¿también tiene que esperar?', respuesta: 'No hay que demorar el cambio. La espera es por la enzima que frena el IECA, y el losartán no la frena. Sí hay que retirar el losartán, para no duplicar.' },
  ],
  objetivos: [
    'Explicar qué hace la neprilisina y por qué el sacubitrilo viaja siempre con valsartán.',
    'Calcular la hora de la primera toma después de suspender un IECA y justificar la espera.',
    'Elegir con datos la dosis de inicio que se le confirma a quien formula, y reconocer la dosis meta.',
    'Identificar el angioedema, las contraindicaciones y las duplicidades que obligan a detener la entrega.',
  ],
  conceptos: [
    { icono: 'Shuffle', termino: 'ARNI', definicion: 'Sigla inglesa de un medicamento que une dos: un inhibidor de la neprilisina, el sacubitrilo, y un bloqueador del receptor de angiotensina, el valsartán.' },
    { icono: 'Recycle', termino: 'Neprilisina', definicion: 'Enzima que destruye varias sustancias del cuerpo. Entre ellas, los péptidos natriuréticos, que ayudan al corazón, y la bradicinina, que puede hinchar los tejidos [1].' },
    { icono: 'Droplets', termino: 'Péptidos natriuréticos', definicion: 'Hormonas que el corazón fabrica cuando está estirado. Abren los vasos y hacen eliminar sodio [1].' },
    { icono: 'AlertTriangle', termino: 'Angioedema', definicion: 'Hinchazón brusca de labios, lengua, cara, garganta o intestino. No siempre pica ni trae ronchas. Si compromete el aire, puede matar [2].' },
    { icono: 'Timer', termino: 'Periodo de lavado', definicion: 'El tiempo que se espera entre dos medicamentos para que el primero deje de actuar. De un IECA a un ARNI son treinta y seis horas [3].' },
  ],
  mapa: {
    centro: 'Sacubitrilo/valsartán',
    ramas: [
      { titulo: 'Qué hace', icono: 'Recycle', nodos: ['Conserva péptidos natriuréticos', 'Bloquea la angiotensina'] },
      { titulo: 'La espera', icono: 'Timer', nodos: ['36 horas desde un IECA', 'Sin espera desde un ARA-II'] },
      { titulo: 'Dosis', icono: 'Target', nodos: ['Inicio 24/26 o 49/51', 'Meta 97/103', 'Cada 12 horas'] },
      { titulo: 'No se combina', icono: 'XCircle', nodos: ['IECA', 'Otro ARA-II'] },
      { titulo: 'Detente si hay', icono: 'AlertTriangle', nodos: ['Angioedema previo', 'Embarazo'] },
      { titulo: 'Vigila', icono: 'Gauge', nodos: ['Presión', 'Potasio', 'Creatinina'] },
    ],
  },
  secciones: [
    {
      titulo: 'La enzima que borra la ayuda',
      parrafos: [
        'Cuando el corazón de Wilmar se estira de más, pide auxilio. Fabrica unas hormonas que abren los vasos y le ordenan al riñón soltar sodio. Se llaman péptidos natriuréticos. Son la defensa propia del cuerpo contra la congestión.',
        'El problema es que duran poco. Una enzima, la neprilisina, los destruye. El sacubitrilo frena esa enzima, y entonces la ayuda que el corazón ya estaba pidiendo **se queda más tiempo trabajando** [1].',
        '¿Y por qué no se vende solo? Porque la neprilisina también destruye angiotensina. Si la frenas, la angiotensina sube, y con ella todo lo que quieres evitar. Por eso el sacubitrilo viaja siempre con un bloqueador, el valsartán [1]. No son dos medicamentos que alguien juntó por comodidad: el segundo repara lo que el primero descompone.',
        'De ahí sale un dato práctico para el laboratorio. El BNP es uno de los péptidos que la neprilisina destruye; con este tratamiento puede subir sin que la persona haya empeorado. El NT-proBNP no depende de esa enzima [1]. Es el que conviene pedir para comparar.',
      ],
    },
    {
      titulo: 'Contra el enalapril, no contra el aire',
      parrafos: [
        'Muchos medicamentos se prueban contra placebo. Este tuvo un rival de verdad. En un ensayo con más de ocho mil personas con fracción de eyección reducida, la mitad recibió sacubitrilo con valsartán y la otra mitad enalapril, en una dosis buena: diez miligramos dos veces al día [4].',
        'A los veintisiete meses, veintidós de cada cien personas con el nuevo habían muerto de causa cardiovascular o habían sido hospitalizadas por el corazón. Con el enalapril fueron veintiséis y media. También **murieron menos personas por cualquier causa** [4]. Traducido: hubo que tratar a unas veintiuna para evitarle uno de esos desenlaces a una [1].',
        'La ventaja en hospitalizaciones apareció dentro de los primeros treinta días [5]. Y en personas ya estabilizadas dentro del hospital, empezarlo ahí mismo bajó más el NT-proBNP que el enalapril, sin más problemas de riñón, potasio ni presión [6].',
        'No todo fue ganancia. Hubo más presión baja con el nuevo. A cambio, hubo menos tos, menos potasio alto y menos daño renal [4]. Por eso la revisión alineada con la guía de 2026 lo prefiere cuando la presión y el acceso lo permiten [3]. Cuando no lo permiten, el enalapril sigue siendo un buen tratamiento.',
      ],
    },
    {
      titulo: 'Dos hombres sacando agua de la lancha',
      parrafos: [
        'A Wilmar le puedes explicar el riesgo con lo que conoce. A toda lancha vieja le entra agua. No se hunde porque alguien la va sacando.',
        'La bradicinina es como esa agua: el cuerpo la produce todo el tiempo. Afloja los vasos pequeños y deja salir líquido hacia los tejidos. Dos enzimas hacen casi todo el trabajo de sacarla: la convertidora, que frena el enalapril, y la neprilisina, que frena el sacubitrilo [2].',
        'Si duermes a un ayudante, el otro casi siempre alcanza. **Si duermes a los dos, el agua sube.** Y cuando sube en la lengua o en la garganta, se llama angioedema.',
        'No es una teoría de pizarrón. Ya se intentó una vez, con un medicamento que bloqueaba esas dos enzimas y una tercera al mismo tiempo [7]. En un ensayo con más de veinticinco mil personas, dos de cada cien tuvieron angioedema. Con enalapril fueron menos de una [8]. Ese medicamento nunca salió al mercado.',
        'En cambio, cuando el sacubitrilo con valsartán se usó dejando la espera, el angioedema fue raro: cuatro o cinco casos por cada mil personas. Fue más frecuente en personas negras [9]. En la costa y en el Pacífico colombianos, ese dato no es un adorno. No es razón para negarle el medicamento a nadie; es razón para explicar mejor la señal de alarma.',
      ],
    },
    {
      titulo: 'Treinta y seis horas en el reloj de Wilmar',
      parrafos: [
        'La regla cabe en una línea: entre la última dosis del IECA y la primera de sacubitrilo con valsartán deben pasar **treinta y seis horas** [3,11]. No «un par de días» ni «desde mañana». Horas, contadas desde la última tableta que de verdad se tomó.',
        'Haz la cuenta con él. Hoy es martes y la última fue a las seis de la mañana. Suma veinticuatro: miércoles a las seis de la mañana. Suma doce más: miércoles a las seis de la tarde. Esa es la primera toma. Escríbesela en la caja nueva, con el día y la hora.',
        'Después hazle la pregunta que evita accidentes: «¿Qué va a hacer con las que le quedan?». Una caja vieja en la misma bolsa es una tentación. La respuesta correcta es sacarla de la casa, en un punto de recolección de medicamentos. Y si hay otro IECA en la fórmula de otro médico, tampoco va.',
        'La espera es solo para los IECA. Si viniera de losartán u otro ARA-II, se retira ese y no hace falta demorar el cambio [12]. Lo que nunca se hace es dejarlo junto: la caja nueva ya trae valsartán [3]. Y la señal de alarma se explica igual. En un estudio, quienes acababan de cambiar desde un IECA o un ARA-II tuvieron más angioedema que quienes empezaban de cero [2].',
        'Hay dos personas que no deben empezarlo. La que ya tuvo angioedema, aunque haya sido hace años, y la que está embarazada. Y si alguien tiene estrechas las dos arterias del riñón, necesita otro plan [3,11]. Pregúntalo siempre, aunque la fórmula venga firmada por un especialista. «¿Alguna vez se le hincharon los labios o la lengua?» toma cuatro segundos.',
      ],
    },
    {
      titulo: 'De la primera tableta a la dosis meta',
      parrafos: [
        'La caja trae dos números, uno por cada componente. Hay tres presentaciones: veinticuatro con veintiséis miligramos, cuarenta y nueve con cincuenta y uno, y noventa y siete con ciento tres. En los artículos vas a verlas sumadas, como cincuenta, cien y doscientos [13]. Es la misma tableta con otro nombre, y confundirlas duplica una dosis.',
        'Se toma dos veces al día. Se empieza con la primera o la segunda presentación, y **la meta es la tercera** [3]. La más pequeña es para quien tiene la presión baja, el riñón comprometido o tomaba poco o ningún IECA o ARA-II [3]. También para quien tiene daño hepático moderado [11].',
        '¿Rápido o despacio? Un ensayo comparó llegar a la meta en tres semanas o en seis. En total, tres de cada cuatro personas la alcanzaron. Pero entre quienes venían de dosis bajas, la subida lenta funcionó mejor: llegaron ochenta y cinco de cada cien, contra setenta y cuatro con la rápida [13].',
        'En cada escalón se miran tres cosas: presión, potasio y creatinina, una o dos semanas después de empezar y de cada aumento [3]. En ese ensayo no entró nadie con presión sistólica menor de cien [13]. Así que, por debajo de ese número, la decisión es individual y del médico.',
      ],
    },
    {
      titulo: 'Lo que pasó el miércoles a las seis',
      parrafos: [
        'Wilmar se fue con la caja nueva marcada y sin la vieja. Llevaba también una hoja con una sola frase en letra grande: si se le hinchan los labios, la lengua, la cara o la garganta, o le cambia la voz, no se toma otra y va a urgencias de inmediato. No espera a que un antialérgico le haga efecto, porque en esta hinchazón casi nunca sirve [2].',
        'Volvió a las dos semanas. De la lengua, nada. Pero se mareaba al saltar de la lancha al muelle. Su presión, de pie, estaba en noventa y ocho.',
        'La respuesta fácil era culpar al medicamento nuevo. Tú revisas la bolsa completa. Encuentras un amlodipino que le habían dado hacía años para la presión y una furosemida de cuando estaba hinchado, y ya no lo está. Antes de renunciar a una familia que alarga la vida, se revisan los vasodilatadores que no hacen falta y el exceso de diurético [3].',
        'Eso le escribiste al cardiólogo, y él retiró el amlodipino. Un mes después, Wilmar pasó a la segunda presentación. «Yo me hubiera tomado las dos», reconoce. Señala el río, donde un muchacho saca agua con un tarro. «Y ese solo no da abasto».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Angioedema: qué cambia cuando se frenan dos enzimas',
      alt: 'El medicamento que frenaba las dos enzimas a la vez tuvo el mayor porcentaje de angioedema; con sacubitrilo y la espera fue menor de uno por ciento.',
      eje: 'Personas con angioedema, en porcentaje',
      barras: [
        { etiqueta: 'Enalapril, ensayo en insuficiencia cardíaca', valor: 0.24, rotulo: '0,24 %', tono: 'normal' },
        { etiqueta: 'Sacubitrilo/valsartán, mismo ensayo', valor: 0.45, rotulo: '0,45 %', tono: 'normal' },
        { etiqueta: 'Enalapril, ensayo en hipertensión', valor: 0.68, rotulo: '0,68 %', tono: 'normal' },
        { etiqueta: 'Omapatrilat, que frena las dos enzimas', valor: 2.17, rotulo: '2,17 %', tono: 'alto' },
      ],
      nota: 'Son dos ensayos con personas y duraciones diferentes: compara dentro de cada par. En el primero hubo treinta y seis horas de espera entre un medicamento y otro.',
      fuente: 'referencias 8 y 9.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Del enalapril a sacubitrilo/valsartán, hora por hora',
      alt: 'La primera toma llega treinta y seis horas después del último enalapril: del martes a las seis de la mañana al miércoles a las seis de la tarde.',
      hitos: [
        { cuando: 'Martes, 6:00 a. m.', titulo: 'Último enalapril', texto: 'Desde aquí se cuenta. Lo que vale es la hora en que se tomó, no la de la fórmula.', tono: 'normal' },
        { cuando: 'Martes, 6:00 p. m.', titulo: 'No hay toma', texto: 'Van doce horas. Esta es la dosis que la costumbre hace tomar.', tono: 'alerta' },
        { cuando: 'Miércoles, 6:00 a. m.', titulo: 'Todavía no', texto: 'Van veinticuatro. El error más común es empezar aquí.', tono: 'alerta' },
        { cuando: 'Miércoles, 6:00 p. m.', titulo: 'Primera toma', texto: 'Se cumplen treinta y seis horas. Después, una cada doce horas.', tono: 'bien' },
        { cuando: 'A las 1 o 2 semanas', titulo: 'Primer control', texto: 'Presión, potasio y creatinina, y se pregunta por mareo al ponerse de pie [3].', tono: 'normal' },
      ],
      nota: 'Si durante la espera la persona se siente mal, consulta. Son horas sin freno de la angiotensina, no días: no hay que alargarlas.',
      fuente: 'referencias 3 y 11.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Cuatro preguntas antes de entregar la primera caja',
      alt: 'Un angioedema previo o un embarazo detienen la entrega; un IECA obliga a esperar treinta y seis horas; la presión y el riñón orientan la dosis.',
      preguntas: [
        { pregunta: '¿Tuvo angioedema alguna vez, o está embarazada?', respuestas: [
          { cuando: 'Sí', hacer: 'No entregues. Llama a quien formuló: está contraindicado.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Qué tomaba para frenar la angiotensina?', respuestas: [
          { cuando: 'Un IECA', hacer: 'Anota la hora de la última tableta y suma 36 horas.', tono: 'alerta', sigue: true },
          { cuando: 'Un ARA-II', hacer: 'Se retira y se empieza el nuevo sin espera adicional.', tono: 'normal', sigue: true },
          { cuando: 'Ninguno', hacer: 'Corresponde la presentación más pequeña.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Presión justa, riñón comprometido o dosis previas bajas?', respuestas: [
          { cuando: 'Sí', hacer: 'Verifica que la fórmula diga 24/26 mg cada 12 horas.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Puede venir formulado 49/51 mg cada 12 horas.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Queda un IECA u otro ARA-II en la casa o en otra fórmula?', respuestas: [
          { cuando: 'Sí', hacer: 'Resuélvelo antes de que se vaya: qué se retira y quién avisa.', tono: 'alto' },
          { cuando: 'No', hacer: 'Entrega, marca la primera toma y explica la señal de alarma.', tono: 'bien' },
        ] },
      ],
      fuente: 'referencias 3, 11 y 12.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Nunca juntos',
      texto: 'Un IECA y sacubitrilo con valsartán no se toman al mismo tiempo ni con menos de treinta y seis horas entre uno y otro. Si alguien ya los juntó, no debe tomar la siguiente dosis de ninguno sin hablar con un médico ese mismo día. Con hinchazón, va a urgencias.',
      dato: '36 horas',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un paciente pregunta por qué no le dan solo el sacubitrilo, «que es lo nuevo». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que solo también frenaría la enzima, pero subiría la angiotensina.', correcta: true, retro: 'Eso es. La neprilisina también destruye angiotensina. Al frenarla sin un bloqueador, se pierde por un lado lo que se gana por el otro [1].' },
        { texto: 'Que solo no alcanza a bajar la presión y por eso le agregan otro.', correcta: false, retro: 'No están juntos para bajar más la presión. El valsartán corrige una consecuencia del sacubitrilo.' },
        { texto: 'Que solo produce mucha tos, y el valsartán está ahí para evitarla.', correcta: false, retro: 'La tos se asocia con los IECA. El valsartán está para bloquear la angiotensina que sube.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Una mujer tomó su último enalapril el jueves a las ocho de la noche. ¿Cuándo es la primera toma del nuevo?',
      opciones: [
        { texto: 'El viernes a las ocho de la noche, un día completo después.', correcta: false, retro: 'Son veinticuatro horas. Faltan doce.' },
        { texto: 'El domingo a las ocho de la noche, para tener más margen.', correcta: false, retro: 'Son setenta y dos horas. Alargar la espera la deja sin tratamiento más de lo necesario.' },
        { texto: 'El sábado a las ocho de la mañana, día y medio después.', correcta: true, retro: 'Correcto. Veinticuatro horas llevan al viernes a las ocho de la noche, y doce más, al sábado a las ocho de la mañana.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa el enalapril antes del cambio', texto: 'Mira cada cuánto se toma y qué precauciones comparte con la caja nueva.', boton: 'Ver enalapril', ruta: '/vademecum/enalapril' },
    { titulo: 'Reconoce un angioedema a tiempo', texto: 'Practica con casos en los que la hinchazón y la vía aérea deciden qué se hace primero.', boton: 'Resolver casos', ruta: '/casos-clinicos/anafilaxia' },
  ],
  ejemploResuelto: {
    titulo: '¿Con cuál presentación se empieza?',
    enunciado: 'Una mujer de setenta y ocho años tomaba enalapril de 2,5 mg dos veces al día. Tiene presión de 104 sobre 62, sin mareo, filtración de 34 y potasio de 4,6. Le formulan sacubitrilo/valsartán 49/51 mg cada 12 horas, para empezar «mañana». Su último enalapril fue hoy a las 7:00 a. m.',
    pasos: [
      { titulo: 'Descarta lo que prohíbe', accion: 'Pregunta por hinchazón de labios o lengua en el pasado. Nunca ha tenido.', porque: 'Un angioedema previo cierra la discusión antes de hablar de dosis [11].' },
      { titulo: 'Convierte «mañana» en una hora', accion: 'Hoy a las 7:00 a. m. más 36 horas es mañana a las 7:00 p. m.', porque: '«Mañana» puede ser a las siete de la mañana, cuando solo van veinticuatro.' },
      { titulo: 'Mira de dónde viene', accion: 'Tomaba la dosis más pequeña de enalapril.', porque: 'Con poca exposición previa se recomienda la presentación más baja [3], y subir despacio dio mejor resultado [13].' },
      { titulo: 'Mira qué la hace frágil', accion: 'Tiene la presión justa y el riñón comprometido.', porque: 'Son otras dos razones para empezar por 24/26 mg.' },
      { titulo: 'Lleva la duda a quien formula', accion: 'Llama antes de entregar: «Hay tres motivos para iniciar con 24/26. ¿Confirma 49/51 o la cambia?».', porque: 'La dosis la decide el médico. Tú le muestras lo que la fórmula no deja ver.' },
    ],
    conclusion: 'El médico cambió la fórmula a 24/26 mg. La primera toma quedó para mañana a las 7:00 p. m., con control de presión, potasio y creatinina en dos semanas.',
  },
  practica: {
    titulo: 'La cuenta del fin de semana',
    objetivo: [2, 4],
    enunciado: 'Un viernes a las 5:00 p. m. atiendes a un hombre que recibe sacubitrilo/valsartán 24/26 mg por primera vez. Toma lisinopril una vez al día, en la noche, y dice: «El de hoy me lo tomo a las ocho y mañana arranco con el otro». En su fórmula de medicina general también aparece losartán.',
    preguntas: ['¿Es obligatorio que se tome el lisinopril de esta noche?', 'Si se lo toma a las ocho, ¿cuándo sería la primera toma del nuevo?', '¿Qué haces con el losartán?'],
    pistas: ['La cuenta empieza en la última tableta que se tome, sea la de anoche o la de hoy.', 'Suma primero un día y luego medio.', 'La caja nueva ya trae un medicamento de la familia del losartán.'],
    solucion: [
      'No. Si el médico ya ordenó el cambio, la última puede ser la de anoche. Confírmalo con quien formuló, y la espera ya va corriendo.',
      'Si se la toma hoy viernes a las 8:00 p. m., la primera toma sería el domingo a las 8:00 a. m. Si la última fue la de anoche, sería el sábado a las 8:00 a. m.',
      'El losartán no puede quedarse. Con lisinopril ya era una duplicidad, y con la caja nueva seguiría siéndolo. Llama y deja por escrito cuál se retira.',
      'Antes de que se vaya, pregunta por angioedema previo y marca en la caja el día y la hora de la primera toma.',
    ],
  },
  caso: {
    titulo: 'La hinchazón que cedió con antialérgico',
    objetivo: 4,
    contexto: 'Una mujer de sesenta y cinco años trae una fórmula de sacubitrilo/valsartán. No toma IECA desde hace un año. Cuando le preguntas por qué lo dejó, cuenta: «El enalapril me hinchó el labio y la lengua. Me pusieron una inyección y al otro día amanecí bien». En la fórmula no aparece ese antecedente.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregas, porque ya pasó un año y las treinta y seis horas se cumplieron de sobra.', correcta: false, retro: 'La espera protege a quien toma un IECA sin haber tenido problemas. No borra un angioedema previo, que es una contraindicación [11].' },
      { texto: 'Entregas con un antialérgico, para que lo tome si vuelve a sentir la hinchazón.', correcta: false, retro: 'Los antialérgicos casi nunca sirven en esta hinchazón [2]. Que cediera al día siguiente es lo que suele pasar sola, en uno o dos días.' },
      { texto: 'No entregas y le informas el antecedente al médico para que defina otra opción.', correcta: true, retro: 'Correcto. Es un dato que el médico no tiene. Anótalo también en la historia farmacéutica, para que no dependa de que ella lo cuente cada vez.' },
      { texto: 'Le sugieres que pida de nuevo enalapril, porque la reacción anterior fue leve.', correcta: false, retro: 'Un angioedema por IECA obliga a evitar toda esa familia. La próxima vez puede ser en la garganta.' },
    ],
  },
  errores: [
    { error: 'Tomar el enalapril que queda junto con la caja nueva, para no perderlo.', correccion: 'Frena dos enzimas que eliminan bradicinina y sube el riesgo de angioedema [3]. Pregunta siempre qué va a pasar con la caja vieja.' },
    { error: 'Decir «empiece mañana» sin preguntar la hora de la última tableta.', correccion: 'Las 36 horas se cuentan en horas. Escribe el día y la hora de la primera toma.' },
    { error: 'Dejar un losartán formulado «para la presión».', correccion: 'El valsartán ya viene adentro. Es una duplicidad que baja la presión y sube el potasio sin ganar nada.' },
    { error: 'Leer un BNP alto como fracaso del tratamiento.', correccion: 'La neprilisina destruye el BNP, y frenarla puede subirlo. Para comparar se usa NT-proBNP [1].' },
    { error: 'Suspenderlo ante la primera presión baja.', correccion: 'Primero se revisan otros vasodilatadores y el exceso de diurético [3]. Con síntomas, consulta ese mismo día.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué enzima frena el sacubitrilo y qué gana la persona?', respuesta: 'La neprilisina. Los péptidos natriuréticos duran más: abren los vasos y ayudan a eliminar sodio.' },
    { objetivo: 2, pregunta: '¿Por qué se esperan treinta y seis horas desde un IECA?', respuesta: 'Porque el IECA y el sacubitrilo frenan las dos enzimas que más eliminan bradicinina. Juntas, esa sustancia se acumula y puede causar angioedema.' },
    { objetivo: 3, pregunta: '¿Quién empieza con la presentación más pequeña?', respuesta: 'Quien tiene la presión baja, el riñón comprometido, daño hepático moderado o tomaba dosis bajas o ninguna de IECA o ARA-II.' },
    { objetivo: 3, pregunta: '¿Cuál es la dosis meta y qué se controla en el camino?', respuesta: '97/103 mg cada doce horas, si la tolera. Se controlan presión, potasio y creatinina una o dos semanas después de empezar y de cada aumento.' },
    { objetivo: 4, pregunta: '¿Qué le dices que haga si se le hincha la lengua?', respuesta: 'Que no tome otra dosis y vaya de inmediato a urgencias. No debe esperar a que un antialérgico le haga efecto.' },
  ],
  resumen: [
    'El sacubitrilo conserva los péptidos natriuréticos, y el valsartán bloquea la angiotensina que sube al hacerlo.',
    'Frente al enalapril, bajó las muertes y las hospitalizaciones. También dio más presión baja [4].',
    'Desde un IECA se esperan 36 horas exactas. Desde un ARA-II no hay espera, pero se retira.',
    'Se inicia con 24/26 o 49/51 mg cada doce horas y la meta es 97/103 mg [3].',
    'Angioedema previo y embarazo lo contraindican. Labios, lengua o garganta hinchados son una urgencia.',
  ],
  referencias: [CRUZ, SUFFRITTI, CRACIUN, PARADIGM, PACKER30, PIONEER, ANSARA, OCTAVE,
    SHI, LEPORE, RODGERS, SHARMA, TITRATION],
  keywords: ['sacubitrilo/valsartán', 'ARNI', '36 horas IECA', 'angioedema', 'neprilisina', 'PARADIGM-HF', 'dosis de sacubitrilo/valsartán', 'NT-proBNP', 'insuficiencia cardíaca'],
};
