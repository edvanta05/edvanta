/**
 * Educación al paciente: automedida, sal, potasio y estilo de vida. Unidad 5, clase 29.
 *
 * El caso de Domiciana Tique es ficticio, construido para estudiar.
 *
 * Texto completo: Tucker 2017, Goupil 2025 (guía de Hypertension Canada), Ayach 2014, Gutierrez 2022, Hunt 2024 y
 * Kanbay 2026 (comentario a la guía AHA/ACC 2025, ya leído para la unidad 2).
 * Solo el resumen: Neal 2021 (SSaSS), Huang 2020 y Aljuraiban 2024. Omboni 2024 y Zeniodi 2026 se leyeron para la unidad 1.
 *
 * Cálculos propios: 2 g de sodio son unos 5 g de sal, porque el sodio es cerca del 40 % del peso de la sal.
 * El plan de tres mensajes es una propuesta de esta clase.
 */
import { pictogramas, tucker, omboni, zeniodi, canada, huang, ssass, erbp, ayach, papa, dieta, parra, giacona } from './fuentes.mjs';

export default {
  titulo: 'Educación al paciente: automedida de la PA, sal, potasio y estilo de vida',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy no aprendes un medicamento nuevo. Aprendes a explicar, que es lo que más vas a hacer en la vida y lo que menos te enseñaron. Vamos a escoger tres mensajes entre veinte, a poner a trabajar un tensiómetro casero y a distinguir el potasio que ayuda del que manda a alguien a cuidados intensivos. La maestra es una tejedora de canastos de Filandia.' },
  objetivo: 'Al terminar, vas a poder dar una explicación corta que la persona recuerde en su casa, enseñarle a medirse con un propósito y decidir cuándo una sal con potasio es buena idea y cuándo es un riesgo.',
  gancho: {
    titulo: 'La hoja de los veinte consejos',
    texto: 'Domiciana Tique pone tres cosas en el mostrador de tu farmacia, en Filandia. Una hoja doblada en cuatro, con **veinte recomendaciones** que le dieron en la consulta. Un cuaderno donde se anotó la presión 43 veces en dos semanas. Y un frasco de «sal de dieta» que compró en la tienda naturista. «Yo quiero hacer caso», dice. «Pero léame esto y dígame por dónde empiezo». ¿Por cuál de las tres empiezas tú?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre se mide la presión en el brazo, sentado a la mesa, mientras una mujer anota el resultado.',
      pie: 'Medirse en la casa funciona mejor entre dos: uno se queda quieto y el otro escribe.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/cuaderno-con-pictograma-de-medicina.webp', ancho: 707, alto: 795,
      credito: { fuente: 'Gutierrez MM, Patikorn C, Anantachoti P. J Pharm Policy Pract. 2022;15:30, figura 1', url: 'https://doi.org/10.1186/s40545-022-00426-y', licencia: 'CC BY 4.0', cambios: 'sin cambios' },
      alt: 'Página de un cuestionario con un dibujo sobre el uso de un medicamento y espacio para escribir qué significa.',
      pie: 'Le mostraban un dibujo a la persona y le preguntaban qué entendía. De 108 dibujos, solo 17 se entendieron bien sin ayuda [4]. El dibujo acompaña a la explicación. No la reemplaza.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/electro-potasio-muy-alto-por-papa.webp', ancho: 750, alto: 251,
      credito: { fuente: 'Hunt AE, Crawford A, Newman G, et al. Cureus. 2024;16(3):e57321, figura 2', url: 'https://doi.org/10.7759/cureus.57321', licencia: 'CC BY 4.0', cambios: 'sin cambios' },
      alt: 'Electrocardiograma con ondas anchas y deformadas en varias derivaciones.',
      pie: 'Corazón de una mujer de 58 años en diálisis que comió sobre todo papa entre una sesión y otra. No podía mover las piernas ni los brazos. Tenía el potasio en 8,5 [12]. Con unos riñones sanos, esas papas no habrían hecho esto.',
    },
  ],
  activacion: [
    { pregunta: '¿Cuántas de las instrucciones que te dieron en tu última cita médica podrías repetir hoy?', respuesta: 'Si son más de tres, tienes una memoria envidiable. Tenlo presente cuando te toque explicar a ti.' },
    { pregunta: '¿Crees que comprar un tensiómetro y usarlo en la casa baja la presión?', respuesta: 'Solo, casi nada. Con alguien que mire los números y haga algo con ellos, sí. En un momento ves la diferencia.' },
  ],
  objetivos: [
    'Reducir una lista larga de consejos a tres mensajes y comprobar que se entendieron.',
    'Enseñar una automedida que sirva para tomar decisiones y decir cuándo pedir ayuda.',
    'Ubicar de dónde viene la sal y calcular el sodio de un producto con su etiqueta.',
    'Decidir quién puede usar una sal con potasio y quién debe consultar primero.',
    'Explicar con números prudentes qué aportan el movimiento, el peso y el alcohol.',
  ],
  conceptos: [
    { icono: 'Hand', termino: 'Automedida', definicion: 'La presión que la persona se toma en su casa. Con un horario y un promedio se llama AMPA [1].' },
    { icono: 'Wheat', termino: 'Sodio y sal', definicion: 'La sal es sodio con cloro. Dos gramos de sodio son unos cinco gramos de sal, casi una cucharadita.' },
    { icono: 'Leaf', termino: 'Sal con potasio', definicion: 'Sal en la que una parte del sodio se cambia por potasio. Algunas son casi puro potasio [2,3].' },
    { icono: 'CheckCircle2', termino: 'Comprobar que se entendió', definicion: 'Pedirle a la persona que lo cuente con sus palabras o que lo haga delante de ti.' },
  ],
  mapa: {
    centro: 'Lo que se lleva a la casa',
    ramas: [
      { titulo: 'Explicar', icono: 'BookOpen', nodos: ['Tres mensajes', 'Que ella lo repita'] },
      { titulo: 'Medirse', icono: 'Activity', nodos: ['Con fecha', 'Promedio', 'Alguien lo lee'] },
      { titulo: 'La sal', icono: 'Wheat', nodos: ['Está en el paquete', 'Leer la etiqueta'] },
      { titulo: 'El potasio', icono: 'Leaf', nodos: ['En la fruta', 'En el frasco', 'Riñón y pastillas'] },
      { titulo: 'El cuerpo', icono: 'Flame', nodos: ['Caminar', 'Peso', 'Alcohol'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los parales van primero',
      parrafos: [
        'Domiciana tiene 68 años y dedos fuertes. Teje bejuco desde los nueve. Toma enalapril y amlodipino. Hoy marca 148 sobre 86, y sus riñones están bien según un examen de hace dos meses.',
        'Abres la hoja. No sal. No embutidos. No café. No estrés. Camine. Baje de peso. Duerma. Y así hasta veinte, todas en el mismo tamaño de letra. «¿Cuál es la importante?», pregunta. Ninguna, dicho así. **Cuando todo es importante, no se sabe por dónde empezar.**',
        'Le cambias la conversación. «¿Cómo empieza usted un canasto?». Se le nota la sonrisa. «Uno pone los **parales**, que son las varas gruesas. Pocas y firmes. Después va metiendo el bejuco. Si uno echa todo el bejuco de una vez, eso no es canasto. Es un nido».',
        'Educar funciona igual. Primero tres parales, y el resto se teje en las visitas que siguen. Para escogerlos te sirven tres preguntas. ¿Qué la puede poner en peligro esta semana? ¿Qué cambia más su presión? ¿Qué está dispuesta a hacer?',
        'Y no confíes en el papel ni en el dibujito. En Filipinas mostraron ciento ocho dibujos de los que se usan en las farmacias. Solo diecisiete se entendían bien sin explicación, y a quienes habían estudiado menos les fue peor [4]. Di la frase, muéstrala y pídele que te la cuente a ti. En un ensayo, la enseñanza individual en atención primaria bajó la sistólica casi cuatro puntos en seis meses [5]. Es enseñar, con nombre propio y con tiempo.',
      ],
    },
    {
      titulo: 'Cuarenta y tres números sin dueño',
      parrafos: [
        'Sigue el cuaderno. Domiciana se midió al despertar, después de discutir con el hermano, con dolor de muela y a las tres de la mañana. Tiene un 118 y tiene un 171. «Unos días me muero y otros no», resume.',
        '¿Sirve medirse en casa? Aquí hay una respuesta que sorprende. Un análisis juntó veinticinco ensayos. Medirse y nada más bajó la presión **un punto**, que es lo mismo que nada. Medirse con un acompañamiento intenso la bajó **seis** [6]. En ese acompañamiento alguien educa, llama y ajusta el tratamiento con esos datos. El aparato no controla la presión. La controla lo que se hace con el número.',
        'Entonces le quitas la tarea de medirse a toda hora y le das una con fecha. En la primera unidad armaste el álbum de siete días, con dos tomas en la mañana y dos en la noche. Ese es su plan, **la semana antes de cada cita**. El resto del mes, el aparato descansa.',
        'El promedio se compara con el límite de la casa, que es más bajo que el del consultorio. La europea usa 135 sobre 85. La estadounidense, 130 sobre 80 [1,7]. Un número suelto alto no cambia nada. Un promedio alto se le manda a su médica esa misma semana.',
        'Queda la excepción, y va en letra grande en la tapa. **Más de 180, o el número pequeño en más de 120:** se sienta cinco minutos y repite. Si sigue ahí y hay dolor en el pecho, ahogo, debilidad o visión borrosa, urgencias. Si no siente nada, llama ese día [8]. Y nunca se toma una tableta de más.',
      ],
    },
    {
      titulo: 'La sal que no sale del salero',
      parrafos: [
        '«Yo ya boté el salero», dice Domiciana, orgullosa. Y a las cinco de la tarde se toma un caldo de cubo con galletas saladas.',
        'La Organización Mundial de la Salud pide menos de **dos gramos de sodio al día**. Son unos cinco gramos de sal. En la comida occidental típica, más de siete de cada diez partes de ese sodio vienen de los productos procesados, no del salero [9]. Ese dato es de otros países. En una casa de Filandia puede ser menos, y por eso preguntas qué comió ayer en vez de suponerlo.',
        '¿Cuánto se gana? Ciento treinta y tres ensayos compararon comer más y menos sal. La sistólica bajó en promedio unos **cuatro puntos**. El efecto fue mayor en personas de más edad y en quienes tenían la presión más alta. Y los estudios de menos de quince días se quedaban cortos: con el tiempo bajaba más [10]. Dile que no se juzgue por la primera semana.',
        'Ahora, algo que se practica con el paquete en la mano. La etiqueta trae el sodio **por porción**, y casi nadie se come una porción. Se multiplica. Domiciana busca sus galletas en el bolso y hace la cuenta contigo. Se queda mirando el paquete como si la hubiera traicionado.',
        'No le quitas el caldo. Lo hacen con hueso, ajo y cilantro, y el cubo sale de la cocina. Un cambio, el que más pesa. Ese es el segundo paral.',
      ],
    },
    {
      titulo: 'El potasio de la fruta y el potasio del frasco',
      parrafos: [
        'Llegamos al frasco. Dice «sal de dieta, cuida tu corazón». Atrás, en letra chiquita: cloruro de potasio.',
        'Hay que contar las dos mitades de esta historia. La buena es muy buena. En China cambiaron la sal en pueblos enteros, con veintiún mil personas mayores o que ya habían tenido un derrame. Usaron una mezcla con una cuarta parte de potasio. En casi cinco años hubo **menos derrames y menos muertes**, y el potasio alto no aumentó de forma clara [2].',
        'La otra mitad depende de quién la usa. El potasio sale por el riñón. Y hay medicamentos que le cierran esa salida un poco: los IECA, los ARA-II, la espironolactona. Por eso la guía estadounidense ve útil la sal con potasio, **salvo** en quien tiene enfermedad del riñón o toma algo que sube el potasio [11]. Domiciana toma enalapril.',
        'Mira hasta dónde puede llegar. Una mujer de setenta y dos años tomaba un IECA y tenía los riñones sanos. Durante seis meses se echó tres o cuatro cucharaditas diarias de una sal que era potasio casi puro. Llegó a urgencias sin fuerza en los brazos ni en las piernas, con el pulso muy lento y un potasio de **9,8** [3]. Le salvaron la vida. Nadie le había preguntado por la sal.',
        '¿Y el banano, la naranja, el fríjol? Es otra cosa. La Organización Mundial de la Salud anima a comer potasio en los alimentos, más de tres gramos y medio al día, y eso se asocia con una presión más baja. La guía canadiense lo recoge y agrega que se vigile el potasio en quien tiene el riñón enfermo o toma esos medicamentos [9]. A Domiciana no le quitas la fruta. **El frasco se queda cerrado hasta que su médica lo decida**, con un examen de potasio en la mano. Ese es el primer paral, porque es el del peligro.',
      ],
    },
    {
      titulo: 'Caminar, pesar menos, beber menos',
      parrafos: [
        'Falta el tercero, y lo escoge ella. Pones sobre la mesa lo que más mueve la aguja, con números de la guía canadiense de 2025.',
        'El ejercicio aeróbico, el que acelera la respiración, baja unos **siete puntos** la sistólica en personas con hipertensión. La meta es de dos horas y media a cinco horas por semana [9]. Son veinte o treinta minutos casi todos los días, en Filandia y en subida.',
        'Las dietas para adelgazar bajan unos cuatro puntos y medio en quien tiene obesidad, y más entre más peso se pierde [9]. A Domiciana ese consejo ni le corresponde. Es delgada. Estaba en la hoja porque la hoja es la misma para todos.',
        'Con el alcohol importa cuánto se bebe. A quien toma seis tragos o más al día, reducirlo le baja más de cinco puntos. A quien toma uno o dos, no se le nota en la presión [9]. No es permiso para empezar. Es para que no gastes tu paral en un vino de diciembre.',
        'Y si alguien te pide «una dieta», no inventes una. Las que tienen mejor respaldo juntan frutas, verduras, granos y poca sal, como la llamada DASH o la mediterránea [13]. Son una forma de comer, no un castigo de quince días. El plan detallado es de nutrición.',
        'Domiciana no lo piensa mucho. «Yo camino. Pero con mi hermana, que sola me aburro».',
      ],
    },
    {
      titulo: 'Un canasto que aguanta',
      parrafos: [
        'Volteas la hoja y en el respaldo escribes tres renglones. **Uno: la sal del frasco no, hasta el examen. Dos: el cubo de caldo sale de la casa. Tres: caminar con la hermana, lunes a viernes.** Al final, la fecha de la próxima cita y la semana del álbum.',
        'Le pides que te lo explique como se lo diría a la hermana. Va bien con el uno y con el tres. En el dos dice: «Que el caldo es malo». Ahí está el valor de preguntar. No es el caldo. Es el cubo. Lo corrigen, y lo repite bien.',
        'Le escribes a su médica que Domiciana compró sal con potasio y toma enalapril, que no alcanzó a usarla, y que pregunta si puede.',
        'Tres semanas después trae el álbum. Son veintiocho tomas, y no cuarenta y tres. El promedio da 137 sobre 82. Bajó. En la hoja de su médica quedó escrito que falta un poco y que se revisará la dosis. También que el potasio está en 4,7, que se vuelve a medir en el próximo control por el enalapril [9], y que la sal de frasco no la necesita.',
        'Los otros diecisiete consejos siguen en la hoja. Domiciana no la botó. La puso en el fondo del canasto, dice, para meterlos de a uno.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Medirse solo o acompañado',
      alt: 'Barras: medirse en casa sin más ayuda baja la sistólica 1 milímetro; con apoyo intenso la baja 6,1.',
      eje: 'Milímetros que bajó de más la sistólica al año',
      barras: [
        { etiqueta: 'Solo el aparato', valor: 1, rotulo: '1', tono: 'alerta' },
        { etiqueta: 'Aparato y apoyo intenso', valor: 6.1, rotulo: '6,1', tono: 'bien' },
      ],
      nota: 'La primera barra pudo ser azar. El apoyo intenso incluía ajustar el tratamiento, educar o acompañar.',
      fuente: 'Referencia [6].',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'La cuenta de las galletas',
      alt: 'Pasos para calcular el sodio de un paquete: mirar la porción, contar las porciones, multiplicar y comparar con dos gramos.',
      origen: 'Etiqueta: 240 mg de sodio por porción de 4 galletas',
      nodos: [
        { icono: 'Search', titulo: 'Cuántas te comes', efecto: '12 galletas', texto: 'Son tres porciones, no una.', tono: 'normal' },
        { icono: 'Calculator', titulo: 'Multiplica', efecto: '240 × 3 = 720 mg', texto: 'Ese es el sodio de esa merienda.', tono: 'alerta' },
        { icono: 'Percent', titulo: 'Compara con el día', efecto: '720 de 2.000 mg', texto: 'Más de la tercera parte, sin contar el caldo.', tono: 'alto' },
      ],
      resultado: 'La etiqueta no miente, pero habla de una porción. La cuenta la haces tú.',
      nota: 'Etiqueta inventada para practicar.',
      fuente: 'Límite diario en la referencia [9].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿Puede usar sal con potasio?',
      alt: 'Flujo para decidir si una persona puede usar sal con potasio según su riñón, sus medicamentos y su último examen.',
      preguntas: [
        { pregunta: '¿Tiene enfermedad del riñón o está en diálisis?', respuestas: [
          { cuando: 'Sí', hacer: 'No. Y que lo sepa quien cocina en la casa.', tono: 'alto' },
          { cuando: 'No, o no sabe', hacer: 'Pregunta por la última creatinina y mira la lista.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Toma un IECA, un ARA-II, espironolactona, trimetoprim o suplementos de potasio?', respuestas: [
          { cuando: 'Sí', hacer: 'No la usa por su cuenta. Lo decide su médico, con un potasio reciente.', tono: 'alto' },
          { cuando: 'No', hacer: 'Puede ser una buena opción.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Ya la está usando?', respuestas: [
          { cuando: 'Sí, y siente debilidad o el pulso muy lento', hacer: 'Urgencias ahora, con el frasco en la mano.', tono: 'alto' },
          { cuando: 'Sí, y toma algo de la lista', hacer: 'Que la deje y avise hoy para que le pidan el examen.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Queda anotado en su perfil.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con las referencias [3,9,11].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Qué se gana con cada cambio',
      alt: 'Tabla con la baja de la presión sistólica al comer menos sal, hacer ejercicio, adelgazar y beber menos alcohol.',
      columnas: ['Cambio', 'Baja la sistólica', '¿A quién se lo dices?'],
      filas: [
        ['Menos sal', 'Unos 4 puntos', 'A casi todos'],
        ['Ejercicio aeróbico', 'Unos 7 puntos', 'A quien pueda moverse'],
        ['Dieta para adelgazar', 'Unos 4,5 puntos', 'A quien tiene obesidad'],
        ['Menos alcohol', '3 puntos si toma 4 o 5 al día', 'A quien bebe 3 o más'],
      ],
      nota: 'Son promedios de estudios distintos. No se suman como una factura.',
      fuente: 'Referencias [9,10].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'recuerda', titulo: 'Tres parales',
      texto: 'Primero, lo que pone en peligro. Segundo, lo que más cambia la presión. Tercero, lo que la persona escogió. Lo demás se teje en la próxima visita.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Ya explicaste cómo tomar el amlodipino. ¿Cuál es la mejor forma de saber si quedó claro?',
      opciones: [
        { texto: 'Preguntarle «¿me entendió?» antes de que se vaya', correcta: false, retro: 'Todo el mundo dice que sí. No aprendes nada con esa respuesta.' },
        { texto: 'Pedirle que se lo explique a su hermana delante de ti', correcta: true, retro: 'Ahí aparece lo que quedó torcido, y todavía hay tiempo de enderezarlo.' },
        { texto: 'Darle una hoja con dibujos para que la lea en la casa', correcta: false, retro: 'La mayoría de los dibujos no se entienden solos. Sirven después de haberlo conversado.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre se mide la presión ocho veces al día y se angustia con cada número. ¿Qué le propones?',
      opciones: [
        { texto: 'Medirse una semana antes de cada cita y llevar el promedio', correcta: true, retro: 'Menos tomas, con horario y con alguien que las lea. Eso sí cambia decisiones.' },
        { texto: 'Guardar el aparato y esperar a que lo midan en consulta', correcta: false, retro: 'Pierdes un dato muy útil. El problema no es medirse, sino hacerlo sin plan.' },
        { texto: 'Tomarse media tableta más cada vez que salga alta', correcta: false, retro: 'Un número suelto no pide un cambio, y la dosis no se mueve por cuenta propia.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿A cuál de estas personas le conviene consultar antes de usar sal con potasio?',
      opciones: [
        { texto: 'A quien toma amlodipino y tiene los riñones sanos', correcta: false, retro: 'El amlodipino no sube el potasio. Si no hay nada más, puede ser buena candidata.' },
        { texto: 'A quien solo quiere cocinar para evitar la hipertensión', correcta: false, retro: 'Sin enfermedad del riñón ni medicamentos que suban el potasio, el riesgo es bajo.' },
        { texto: 'A quien toma losartán y espironolactona cada mañana', correcta: true, retro: 'Son dos medicamentos que ya frenan la salida del potasio. Sumarle el del frasco puede ser grave.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Busca el potasio en la ficha',
      texto: 'Abre la ficha de la espironolactona. Encuentra qué dice del potasio y de la sal de dieta, y escríbelo como se lo dirías a un familiar.',
      boton: 'Ver la espironolactona', ruta: '/vademecum/espironolactona',
    },
    {
      titulo: 'Ensaya tus tres parales',
      texto: 'Abre el caso de hipertensión y escribe los tres mensajes que le darías a esa persona. Si te salen cinco, quita dos.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/hipertension-arterial',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una sopa de sobre en Salento',
    enunciado: 'Un arriero de 60 años toma losartán y cena todas las noches una sopa de sobre. La etiqueta dice: porción de 200 mililitros, 650 miligramos de sodio, 4 porciones por sobre. Él se toma medio sobre. Pregunta si «con eso» ya se pasa.',
    pasos: [
      { titulo: 'Cuenta las porciones', accion: 'Medio sobre son 2 porciones.', porque: 'El sobre trae cuatro. Nadie mide 200 mililitros en la cena.' },
      { titulo: 'Multiplica', accion: '650 por 2 son 1.300 miligramos de sodio.', porque: 'La etiqueta habla de una sola porción.' },
      { titulo: 'Compara', accion: '1.300 de 2.000 son 65 de cada 100.', porque: 'El límite es para todo el día, y él también desayuna y almuerza.' },
      { titulo: 'Propón uno, no diez', accion: 'Cambiar la sopa de sobre por una de verdura hecha el domingo, tres noches por semana.', porque: 'Un cambio que puede sostener vale más que una prohibición que dura cuatro días.' },
      { titulo: 'Cierra la otra puerta', accion: 'Le adviertes que no la reemplace por sal con potasio sin consultar.', porque: 'Toma losartán. Es el riesgo que él no se imagina.' },
    ],
    conclusion: 'Él no se comía un salero. Se comía dos tercios del día en una taza.',
  },
  practica: {
    titulo: 'La nieta que lo apunta todo', objetivo: [1, 2, 4],
    enunciado: 'Una estudiante cuida a su abuelo de 74 años en Calarcá. Él toma valsartán y tiene la creatinina un poco alta. Ella te muestra las cuatro tomas de ayer: 148/88, 144/86, 138/84 y 134/82. Quiere comprarle sal con potasio, quitarle el banano y medirlo cada tres horas. «Dígame qué hago», pide.',
    preguntas: [
      'Calcula el promedio de ayer. ¿Alcanza para decidir algo?',
      '¿Qué le contestas sobre la sal y sobre el banano?',
      'Escribe los tres mensajes que se va a llevar.',
    ],
    pistas: [
      'Suma las cuatro sistólicas y divide. Haz lo mismo con las diastólicas.',
      'El riñón y el valsartán apuntan hacia el mismo lado.',
      'Uno de los tres debe salir de la boca del abuelo.',
    ],
    solucion: [
      'Da 141 sobre 85. Pasa del límite de la casa, pero es un solo día. Se completa la semana y se lleva el promedio a su médico.',
      'La sal con potasio, no. Toma valsartán y tiene la creatinina alta: son dos razones. El banano no se lo quitas tú. Con el riñón afectado, la fruta la orientan el médico o nutrición, según el potasio del examen.',
      'Un ejemplo. Uno: nada de sal de frasco. Dos: siete días de medidas, mañana y noche, antes de la cita. Tres: lo que el abuelo escoja; dijo que caminaría hasta el parque si ella deja el celular en la casa.',
    ],
  },
  caso: {
    titulo: 'La hermana también compró', objetivo: [4],
    contexto: 'La hermana de Domiciana aprovechó la oferta y usa la sal de frasco hace dos meses. Toma enalapril y espironolactona. Hoy subió la loma y dice que las piernas no le responden, «como de trapo». Le tomas el pulso: 44.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La mandas a urgencias ya, acompañada, con el frasco y la lista', correcta: true, retro: 'Debilidad, pulso lento, dos medicamentos que suben el potasio y potasio en frasco. No hay examen que esperar en el mostrador.' },
      { texto: 'Le pides que deje la sal y que se haga el examen esta semana', correcta: false, retro: 'Eso sirve para quien no siente nada. Con debilidad y el pulso en 44, unos días pueden costarle la vida.' },
      { texto: 'Le ofreces suero oral, porque subió la loma y debe estar seca', correcta: false, retro: 'El suero oral trae más potasio. Y gastas en eso los minutos que necesita para llegar.' },
    ],
  },
  errores: [
    { error: 'Entregar la lista completa y dar por hecho que quedó educada.', correccion: 'Escoge tres mensajes y pide que te los expliquen. Ni los dibujos se entienden solos [4].' },
    { error: 'Mandar a comprar un tensiómetro sin decir para qué.', correccion: 'Solo, casi no cambia la presión. Necesita fecha, promedio y alguien que lo lea [6].' },
    { error: 'Recomendar la «sal de dieta» porque suena saludable.', correccion: 'Primero el riñón y la lista de medicamentos. Con un IECA, un ARA-II o espironolactona, lo decide el médico [3,11].' },
    { error: 'Prohibir la fruta a toda persona que tome enalapril.', correccion: 'Con el riñón sano, la fruta y la verdura ayudan. Se vigila el potasio con exámenes [9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Con qué tres preguntas escoges los mensajes?', respuesta: 'Qué la pone en peligro esta semana, qué cambia más su presión y qué está dispuesta a hacer.' },
    { objetivo: 2, pregunta: '¿Cuándo conviene la semana de automedida y qué se lleva a la cita?', respuesta: 'La semana antes de la cita. Se lleva el promedio, no el número más alto.' },
    { objetivo: 3, pregunta: 'Un producto trae 310 mg de sodio por porción y alguien come cuatro. ¿Cuánto es y qué parte del día?', respuesta: 'Son 1.240 miligramos. De 2.000 al día, algo más de seis de cada diez.' },
    { objetivo: 4, pregunta: '¿Por qué la misma sal que protegió a miles en China puede ser peligrosa para tu paciente?', respuesta: 'Porque trae potasio. Con el riñón enfermo, un IECA, un ARA-II o espironolactona, ese potasio no sale bien.' },
    { objetivo: 5, pregunta: '¿A quién no le va a cambiar la presión dejar el alcohol?', respuesta: 'A quien toma uno o dos tragos al día o menos. El efecto aparece desde tres y crece con la cantidad.' },
  ],
  resumen: [
    'Tres mensajes por visita. Y que la persona te los explique a ti.',
    'El tensiómetro sirve cuando alguien lee el promedio y hace algo con él.',
    'La sal suele venir en el paquete. Se cuenta por porciones.',
    'La sal con potasio ayuda a muchos y es peligrosa con el riñón enfermo o con IECA, ARA-II y espironolactona.',
    'El ejercicio baja unos siete puntos. Se camina mejor con compañía.',
  ],
  referencias: [omboni, ssass, ayach, pictogramas, parra, tucker, zeniodi, giacona, canada, huang, erbp, papa, dieta],
  keywords: ['educación al paciente hipertenso', 'automedida de la presión arterial', 'AMPA', 'sal con potasio', 'sustituto de sal', 'sodio en alimentos', 'hiperpotasemia', 'estilo de vida e hipertensión', 'ejercicio y presión arterial'],
};
