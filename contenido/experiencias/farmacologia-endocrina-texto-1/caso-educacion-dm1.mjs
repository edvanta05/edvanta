/**
 * El caso de Katherine es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Texto completo: consensos ADA/EASD de tipo 1 (2021 y 2026), consenso de crisis hiperglucémicas de 2024, Mehta 2021 y
 *   Kanagaretnam 2025. Solo resumen: IDMPS en América Latina (Gagliardino 2019).
 *
 * El plan de días de enfermedad lo escribe el equipo tratante. La clase dice qué debe contener, no da cifras para corregir.
 *
 * Cálculos propios (pluma de 3 mL U-100 = 300 unidades; el instructivo de la pluma del caso pide botar 2 unidades por dosis):
 *   Basal: 20 + 2 = 22 al día; 22 x 30 = 660; 660 / 300 = 2,2, o sea 3 plumas. Dos plumas: 600 / 22 = 27,3 días.
 *   Rápida: 8 + 8 + 6 = 22; más 2 x 3 = 6; 28 al día; 28 x 30 = 840; 840 / 300 = 2,8, o sea 3 plumas.
 *   Dos plumas de rápida: 600 / 28 = 21,4 días.
 *   Práctica: 26 + 2 = 28; 28 x 30 = 840; 840 / 300 = 2,8, o sea 3 plumas; 600 / 28 = 21,4 días.
 */
import { T1D26, CRISIS, IDMPS, MEHTA, LIPOATROFIA, T1D21 } from './fuentes.mjs';

export default {
  titulo: 'Caso: rol del QF en la educación del paciente con DM1 en insulinoterapia',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Llevas siete clases aprendiendo cómo se porta la insulina. Hoy la pregunta cambia de lado: ¿cómo haces para que lo sepa quien se la inyecta? Vas a acompañar a una mujer joven que hizo exactamente lo que creyó que le habían enseñado. Y casi le cuesta la vida.' },
  objetivo: 'El objetivo de esta clase es que uses lo aprendido sobre insulina para educar a una persona con diabetes tipo 1: encontrar el malentendido, enseñar un paso a la vez, preparar los días difíciles y saber qué te toca a ti y qué le toca al equipo tratante.',
  gancho: {
    titulo: '«Si no como, no me la pongo»',
    texto: 'Katherine enseña patinaje a niños en Tame, Arauca. Tiene 23 años y diabetes tipo 1 desde los diecinueve. Hace diez días le dio un virus: vómito, fiebre, nada que se quedara en el estómago. Como no comía, dejó las dos insulinas. Al segundo día respiraba como si acabara de correr. Pasó cuatro noches en el hospital por una cetoacidosis. Hoy viene por sus plumas, con la manilla todavía en la muñeca. «No entiendo», te dice. «Yo seguí la regla. A mí me dijeron: si no va a comer, no se la ponga».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional muestra un folleto a cuatro personas sentadas alrededor de una mesa.',
      pie: 'Un folleto ayuda. Que la persona lo explique con sus palabras ayuda más.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/lipoatrofia-en-tres-momentos.webp', ancho: 733, alto: 936,
      alt: 'Fotografías de la piel del abdomen en tres momentos. Al inicio se ven hundimientos; en las siguientes son menos marcados y al final no se ven.',
      pie: 'Abdomen de una mujer de 58 años con diabetes tipo 1 que usaba bomba. Arriba, los hundimientos al comienzo. Después, a los tres y a los dieciséis meses. En cada fila, el lado derecho y el izquierdo. Mejoró al cambiar la cánula, el sitio y la insulina, con su equipo.',
      credito: { fuente: 'Kanagaretnam H, Parameshwaran K, Suryawanshi A. JCEM Case Rep. 2025;3(9):luaf168, figura 1', url: 'https://doi.org/10.1210/jcemcr/luaf168', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/grasa-del-abdomen-en-ecografia.webp', ancho: 750, alto: 425,
      alt: 'Ecografía del abdomen con dos medidas marcadas: una capa delgada de grasa y otra más gruesa al lado.',
      pie: 'La misma mujer, en ecografía. En la zona hundida quedaban 3 milímetros de grasa bajo la piel. Al lado, en la zona sana, había 11.',
      credito: { fuente: 'Kanagaretnam H, Parameshwaran K, Suryawanshi A. JCEM Case Rep. 2025;3(9):luaf168, figura 2', url: 'https://doi.org/10.1210/jcemcr/luaf168', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'La regla de Katherine es cierta para una de sus dos insulinas. ¿Para cuál?',
      respuesta: 'Para la rápida de las comidas. La basal no depende de comer: frena al hígado y las cetonas. Le dieron media regla.',
    },
  ],
  objetivos: [
    'Encontrar el malentendido detrás de una descompensación sin culpar a la persona.',
    'Enseñar una habilidad a la vez y comprobar que se entendió.',
    'Decir qué debe contener un plan escrito para los días de enfermedad.',
    'Anticipar el efecto tardío del ejercicio y del alcohol.',
    'Calcular si las plumas entregadas alcanzan para el mes.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Cetonas', definicion: 'Ácidos que el cuerpo produce al quemar grasa cuando falta insulina. Muchas, en diabetes tipo 1, son una urgencia.' },
    { icono: 'ClipboardList', termino: 'Plan de días de enfermedad', definicion: 'Una hoja escrita con el equipo tratante: qué beber, cada cuánto medir, qué hacer con la insulina y cuándo ir a urgencias.' },
    { icono: 'Repeat', termino: 'Devolver la explicación', definicion: 'Pedirle a la persona que explique o muestre lo que entendió. Evalúa cómo enseñaste tú.' },
    { icono: 'Users', termino: 'Educación para el automanejo', definicion: 'Aprender a decidir cada día con la diabetes, y no solo a obedecer instrucciones.' },
    { icono: 'Layers', termino: 'Lipoatrofia', definicion: 'Pérdida de grasa bajo la piel en los sitios de inyección. Se ve como un hundimiento.' },
  ],
  mapa: {
    centro: 'Educar en insulina',
    ramas: [
      { titulo: 'Escuchar', icono: 'Search', nodos: ['¿Qué le dijeron?', '¿Qué entendió?', '¿Qué hizo?'] },
      { titulo: 'Enseñar', icono: 'GraduationCap', nodos: ['Una cosa a la vez', 'Que la muestre', 'Dejarla por escrito'] },
      { titulo: 'Prever', icono: 'CalendarClock', nodos: ['Enfermedad', 'Ejercicio', 'Alcohol'] },
      { titulo: 'Revisar', icono: 'ClipboardCheck', nodos: ['Piel', 'Plumas del mes', 'Glucagón vigente'] },
    ],
  },
  secciones: [
    {
      titulo: 'La media regla',
      parrafos: [
        'Lo primero es no decirle «¿cómo se le ocurre?». Katherine no fue descuidada. Fue obediente. Alguien, algún día, le enseñó a no ponerse la rápida sin comida. Era verdad. Pero nadie agregó la otra mitad.',
        'La basal tiene un trabajo que no depende del plato. Entre comidas y de noche frena la glucosa que fabrica el hígado, y frena también las cetonas [1]. Si falta, el cuerpo cree que está muriendo de hambre y empieza a quemar grasa sin control.',
        'Una enfermedad empeora todo. La fiebre y la infección suben las hormonas que se oponen a la insulina. O sea que ese día la basal hace más falta, no menos. Y a veces hay que agregar [1]. **Katherine se quedó sin insulina justo cuando más falta le hacía.**',
        'No es rareza. En varias regiones del mundo, dejar de ponerse la insulina está entre las primeras causas de cetoacidosis [2]. Con un agravante: a veces la glucosa no sube tanto. Puede haber cetoacidosis con menos de 200 [2].',
      ],
    },
    {
      titulo: 'Como quien enseña a patinar',
      parrafos: [
        'Le preguntas cómo enseña ella. Se ríe. «Primero a caerse», dice. «Después a frenar. Lo de ir rápido lo aprenden solos». Un paso, lo practican, y si sale bien, el otro. A ningún niño le da una hoja con las veinte reglas del patinaje.',
        'Es la mejor clase de educación en diabetes que vas a oír hoy. Los consensos dicen algo parecido con otras palabras: se parte de lo que la persona ya sabe, de su vida y de lo que le cuesta. No todos los temas le sirven a todo el mundo el mismo día [1].',
        '¿Y sirve de algo? Una encuesta reunió a 2.693 personas con diabetes tipo 1 de nueve países de América Latina. Solo una de cada cuatro tenía la glicosilada por debajo de 7. Entre quienes habían recibido educación, la lograba el 28 %. Entre quienes no, el 19 % [3]. Eso no prueba que la educación sea la causa. Pero la diferencia da para tomársela en serio.',
        'Hay cuatro momentos en que pesa más: el diagnóstico, cuando no se logran las metas, cuando la vida cambia y cuando aparece una complicación [1]. Katherine acaba de salir de una. Hoy es el día.',
      ],
    },
    {
      titulo: 'La hoja de los días malos',
      parrafos: [
        'Empiezas por frenar. Una sola idea: **la basal no se suspende por no comer.** En una enfermedad aguda la basal sigue y se mide más seguido [4]. Si hay que cambiar la dosis, lo dice su equipo, no el malestar.',
        'Luego le pides que te lo explique como si fueras uno de sus alumnos. Lo piensa. «Una es para la comida y la otra es para estar viva». No está en ningún consenso. Está perfecto.',
        'Esa frase te dice más que un «sí, entendí». Si la explicación sale torcida, no falló ella: hay que buscar otra manera de contarlo. Y cuando sale bien, se queda.',
        'Falta el papel. El plan de días de enfermedad se hace con el médico. Dice qué líquidos y carbohidratos tomar. Dice cada cuánto medir la glucosa y las cetonas. Dice cómo y cuándo usar insulina adicional. Y dice en qué momento ir a urgencias [1]. Tú propones un quinto renglón: a quién llamar un domingo.',
        'Las cetonas se pueden medir en sangre o en orina. El consenso de crisis prefiere la sangre, porque la orina va atrasada. Con 3 milimoles por litro o más, la cetoacidosis es muy probable [2]. Ella no espera a ese número. Si vomita y no retiene líquidos, si respira rápido o le duele el abdomen, va a urgencias.',
      ],
    },
    {
      titulo: 'Lo que llega con horas de retraso',
      parrafos: [
        '«¿Y el sábado?», pregunta. El sábado hay competencia y después, fiesta. Aquí hay dos cosas que se juntan de noche.',
        'El ejercicio puede bajar la glucosa hasta un día después [1]. Cuánto la baja depende del tipo, de la intensidad, de lo que se comió y de la insulina que haya circulando. Ni siquiera en la misma persona es igual cada vez. Por eso Katherine necesita sus propios datos: medirse antes, después y a la hora de dormir, y anotar qué hizo.',
        'El alcohol también puede bajarla, hasta 24 horas tras el último trago, porque le impide al hígado fabricar glucosa nueva [1]. Y una hipoglucemia se parece tanto a una borrachera que los amigos la dejan dormir.',
        'No le prohíbes la fiesta. Le propones tres cosas. Comer mientras toma. Medirse antes de acostarse y tener algo dulce en la mesa de noche. Y contarle a una persona, una sola, qué hacer si no la puede despertar: nada por la boca, glucagón y emergencias.',
        'Su equipo define si ese día cambia alguna dosis. Tú revisas algo que casi nadie mira: la fecha de vencimiento del glucagón. El de Katherine venció en marzo.',
      ],
    },
    {
      titulo: 'Tres huecos en la barriga',
      parrafos: [
        'Antes de irse baja la voz. «¿Le puedo mostrar algo?». En el abdomen tiene unos hundimientos, como la marca de un dedo en la masa. Creía que era por adelgazar.',
        'Se llama lipoatrofia: la grasa de ese sitio se perdió. Es lo contrario del bulto de grasa. Afecta más o menos a una de cada cien personas con diabetes tipo 1, y se piensa que es una reacción del sistema de defensa contra la insulina [5].',
        'Puede cambiar la forma en que se absorbe la insulina [5]. Y pesa de otra manera: Katherine lleva un año sin ponerse vestido de baño, y no se lo había contado a ningún médico. En el caso de las fotos tardó dieciséis meses en desaparecer del todo. La persona cambió de sitio, de cánula y de insulina, siempre con su equipo.',
        'Tú no cambias la insulina. Anotas dónde están, le pides que deje descansar esa zona y la remites. El consenso recomienda mirar y tocar los sitios por lo menos una vez al año [6]. Nadie lo había hecho.',
      ],
    },
    {
      titulo: 'Dos meses después',
      parrafos: [
        'En agosto vuelve a darle un virus. Vómito, fiebre, lo mismo. Pero esta vez hay una hoja pegada en la nevera. Se pone la basal. No se pone la rápida, porque no come. Se mide cada tres horas, como dice su plan. A las seis de la tarde las cetonas empiezan a subir y llama al número del quinto renglón.',
        'Le ajustan la insulina por teléfono y le dicen qué tomar y a qué hora volver a medir. En la mañana ya había comido. No hubo hospital.',
        'También habló de otra cosa: estaba cansada. De medirse, de contar, de explicar. Cuando esa carga se alarga puede terminar en agotamiento por la diabetes, y el consenso pide evaluarla junto con la glucosa [1]. Su equipo la contactó con un grupo de jóvenes. Va los jueves.',
        'Y te trajo un regalo, una frase escrita en una rueda gastada: «Primero se aprende a frenar». Con eso cierras esta unidad. Ya sabes qué es la insulina, cómo se arma un esquema y cómo se enseña. En la próxima entran los medicamentos que no son insulina, y con ellos el peso, el corazón y el riñón.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Qué haces tú y qué decide el equipo',
      alt: 'Tabla con cinco temas y dos columnas: lo que hace el químico farmacéutico y lo que decide el equipo tratante.',
      columnas: ['Tema', 'Lo que haces tú', 'Lo que decide el equipo'],
      filas: [
        ['Dosis', 'Comprobar que se entiende y se mide bien', 'Cuánto, cuándo y si cambia'],
        ['Días de enfermedad', 'Revisar que exista la hoja y que esté completa', 'Las cifras y las dosis de esa hoja'],
        ['Cetonas', 'Verificar que tenga tiras vigentes y sepa usarlas', 'Qué hacer con cada resultado'],
        ['Piel', 'Mirar, preguntar y remitir', 'El diagnóstico y el cambio de insulina'],
        ['Glucagón', 'Revisar el vencimiento y enseñar a la familia', 'Formularlo'],
      ],
      nota: 'Remitir a tiempo también es educar.',
      fuente: 'Elaborada con los consensos ADA/EASD de diabetes tipo 1 de 2021 y 2026.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'El sábado de Katherine, hora por hora',
      alt: 'Línea de tiempo desde la competencia de la tarde hasta el domingo en la noche, con el riesgo de hipoglucemia.',
      hitos: [
        { cuando: 'Sábado, 3 de la tarde', titulo: 'Compite', texto: 'Mide antes y después. Lleva azúcar en el maletín.', tono: 'normal' },
        { cuando: 'Sábado, 9 de la noche', titulo: 'Fiesta', texto: 'Come mientras toma. La glucosa puede subir al comienzo.', tono: 'normal' },
        { cuando: 'Domingo, 1 de la mañana', titulo: 'Se acuesta', texto: 'Se mide. Alguien sabe dónde está el glucagón.', tono: 'alerta' },
        { cuando: 'Domingo de madrugada', titulo: 'Se juntan los dos efectos', texto: 'El músculo sigue tomando glucosa y el hígado fabrica menos.', tono: 'alto' },
        { cuando: 'Hasta el domingo en la noche', titulo: 'El riesgo sigue', texto: 'El efecto del alcohol puede durar 24 horas desde el último trago [1].', tono: 'alerta' },
      ],
      fuente: 'Elaborada con el consenso ADA/EASD de diabetes tipo 1 de 2026.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Tiene diabetes tipo 1 y está vomitando',
      alt: 'Preguntas para orientar a una persona con diabetes tipo 1 que vomita: señales de alarma, basal y plan escrito.',
      preguntas: [
        { pregunta: '¿Respira rápido, le duele el abdomen, está somnolienta o no retiene líquidos?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ya, acompañada. Aunque la glucosa no esté muy alta.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar por la insulina basal.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Se ha puesto la basal?', respuestas: [
          { cuando: 'No', hacer: 'Llamar ahora mismo a su equipo y medir cetonas. Si no contestan, urgencias.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Medir glucosa y cetonas.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Tiene un plan escrito?', respuestas: [
          { cuando: 'Sí', hacer: 'Seguirlo paso a paso y llamar cuando el plan lo diga.', tono: 'bien' },
          { cuando: 'No', hacer: 'Llamar hoy a quien la trata. El plan se escribe después de esta, para la próxima.', tono: 'alerta' },
        ] },
      ],
      nota: 'La orientación por teléfono no reemplaza una valoración.',
      fuente: 'Elaborado con el consenso ADA/EASD de tipo 1 de 2026 y el consenso de crisis hiperglucémicas de 2024.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'La pregunta que encuentra el malentendido',
      texto: '«Cuénteme qué hace con la insulina un día que no puede comer». No es un examen. Es la forma más rápida de saber si alguien recibió la regla completa.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estas frases ayuda más en los primeros minutos con Katherine?',
      opciones: [
        { texto: '«Lo que usted hizo fue muy peligroso y no puede repetirse».', correcta: false, retro: 'Es cierto que fue peligroso, pero así se cierra la conversación.' },
        { texto: '«Cuénteme qué le habían explicado para un día sin comida».', correcta: true, retro: 'Correcto. Así aparece la media regla, y se puede corregir.' },
        { texto: '«Desde hoy, póngase todas las insulinas pase lo que pase».', correcta: false, retro: 'Es otra media regla. La rápida sin comida puede causar una hipoglucemia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Qué le falta a esta hoja? «Tome suero. Mídase cada tres horas. Mida cetonas. Siga con la basal».',
      opciones: [
        { texto: 'Cuándo ir a urgencias y a quién llamar', correcta: true, retro: 'Eso es. Sin ese renglón, la persona espera demasiado.' },
        { texto: 'El nombre comercial de cada insulina', correcta: false, retro: 'Puede ayudar, pero no es lo que salva un domingo en la noche.' },
        { texto: 'Una lista de alimentos prohibidos', correcta: false, retro: 'Con vómito, el problema es lograr que tome algo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un joven con diabetes tipo 1 jugó fútbol en la tarde y tomó cerveza en la noche. Marca 145 al acostarse. ¿Qué le dices?',
      opciones: [
        { texto: 'Que 145 es un buen número y ya puede dormir sin pensar en eso', correcta: false, retro: 'El número es bueno ahora. El riesgo viene después, en la madrugada.' },
        { texto: 'Que se ponga una corrección para amanecer más cerca de 100', correcta: false, retro: 'Sumaría insulina a dos cosas que ya van a bajarle la glucosa.' },
        { texto: 'Que puede bajar en la madrugada, y que alguien debe saberlo', correcta: true, retro: 'Correcto. Los dos efectos pueden durar hasta un día.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'La otra cara de este caso',
      texto: 'Entra al caso clínico de cetoacidosis y mira lo que Katherine vivió en el hospital.',
      boton: 'Ver el caso clínico', ruta: '/casos-clinicos/cetoacidosis-diabetica',
    },
    {
      titulo: '¿Cómo te fue con esta unidad?',
      texto: 'Mide lo que aprendiste de insulina con el examen avanzado de diabetes.',
      boton: 'Hacer el examen avanzado', ruta: '/examenes/examen-avanzado-de-diabetes',
    },
  ],
  ejemploResuelto: {
    titulo: 'La pluma que se acaba antes',
    enunciado: 'Katherine usa 20 unidades de glargina en la noche. De rápida, 8 al desayuno, 8 al almuerzo y 6 a la comida. Cada pluma trae 300 unidades. El instructivo pide botar 2 unidades de prueba antes de cada inyección. Le entregan 2 plumas de glargina y 2 de rápida para 30 días. ¿Alcanzan?',
    pasos: [
      { titulo: 'Glargina al día', accion: '20 + 2 = 22 unidades.', porque: 'La prueba también sale de la pluma.' },
      { titulo: 'Glargina al mes', accion: '22 × 30 = 660 unidades. Dos plumas traen 600.', porque: 'Se acaban el día 27. Faltan tres noches.' },
      { titulo: 'Rápida al día', accion: '8 + 8 + 6 = 22. Más tres pruebas de 2: 28 unidades.', porque: 'Son tres inyecciones, así que son tres pruebas.' },
      { titulo: 'Rápida al mes', accion: '28 × 30 = 840 unidades. Dos plumas traen 600.', porque: 'Se acaban el día 21. Y falta contar las correcciones.' },
      { titulo: 'Actúa', accion: 'Necesita 3 plumas de cada una. Llama para corregir la cantidad.', porque: 'Una persona que ve que no le alcanza empieza a ponerse menos.' },
    ],
    conclusion: 'A veces la insulina que falta no se debe a un malentendido. Se debe a una cuenta mal hecha en la fórmula.',
  },
  practica: {
    titulo: 'Una semana en el mostrador', objetivo: [2, 3, 5],
    enunciado: 'Didier tiene 19 años y le diagnosticaron diabetes tipo 1 hace un mes. Usa degludec, 26 unidades al día, en plumas de 300 con prueba de 2 unidades. Le entregaron 2 plumas para 30 días. Su mamá tiene un cuaderno con catorce hojas de instrucciones. Él dice que entendió todo. Cuando le preguntas qué hace si vomita, mira a la mamá.',
    preguntas: [
      '¿Le alcanzan las dos plumas?',
      '¿Qué le enseñas hoy, y cómo sabes que lo entendió?',
      '¿Qué debe quedar por escrito antes de que se vaya, y quién lo define?',
    ],
    pistas: [
      'Suma la prueba y multiplica por treinta.',
      'De catorce hojas, escoge una idea.',
      'Recuerda las cinco cosas de la hoja.',
    ],
    solucion: [
      'No. 26 más 2 son 28 al día, y en 30 días, 840 unidades. Dos plumas traen 600 y se acaban el día 21. Necesita 3.',
      'Una idea: la basal no se suspende aunque no coma. Le pides a él, no a la mamá, que te lo explique con sus palabras.',
      'Que tenga un plan de días de enfermedad: líquidos, mediciones, insulina, cuándo ir a urgencias y a quién llamar. Las cifras las pone su equipo tratante. Tú pides la cita y anotas qué falta.',
    ],
  },
  caso: {
    titulo: 'Las tiras vencidas', objetivo: [1, 3],
    contexto: 'Marnelly, de 31 años, tiene diabetes tipo 1 y gripa con fiebre. Se puso la basal. Marca 238 y se siente mal. Midió cetonas en orina con unas tiras que vencieron hace dos años y salieron negativas. Te llama para saber si puede quedarse tranquila. No ha vomitado y respira bien.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que con un resultado negativo y la basal puesta puede dormir y medirse otra vez mañana.', correcta: false, retro: 'Una tira vencida no es confiable, y además la orina va atrasada.' },
      { texto: 'Que se ponga dos unidades más de basal, tome bastante agua y mida otra vez al amanecer.', correcta: false, retro: 'Tú no cambias la dosis. Y el amanecer queda muy lejos.' },
      { texto: 'Que ese resultado no sirve: que consiga tiras vigentes hoy, siga su plan y llame a su equipo.', correcta: true, retro: 'Correcto. Y le recuerdas las señales para ir a urgencias sin llamar a nadie.' },
    ],
  },
  errores: [
    { error: 'Enseñar «sin comida no hay insulina».', correccion: 'Sin comida no va la rápida de esa comida. La basal sigue.' },
    { error: 'Preguntar «¿me entendió?».', correccion: 'Casi todo el mundo dice que sí. Pide que te lo explique o te lo muestre.' },
    { error: 'Descartar una cetoacidosis porque la glucosa no está muy alta.', correccion: 'Puede ocurrir con menos de 200. Manda el conjunto: síntomas y cetonas.' },
    { error: 'Entregar plumas sin contar las unidades de prueba.', correccion: 'La prueba gasta insulina en cada inyección. Hay que sumarla.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué malentendido llevó a Katherine al hospital?', respuesta: 'Creer que ninguna insulina se pone cuando no se come. Eso solo vale para la rápida de las comidas.' },
    { objetivo: 2, pregunta: '¿Cómo compruebas que alguien entendió?', respuesta: 'Le pides que lo explique con sus palabras o que lo muestre.' },
    { objetivo: 3, pregunta: 'Nombra las partes de un plan de días de enfermedad.', respuesta: 'Líquidos y carbohidratos, cada cuánto medir glucosa y cetonas, qué hacer con la insulina, cuándo ir a urgencias y a quién llamar.' },
    { objetivo: 4, pregunta: '¿Cuánto puede durar el riesgo de hipoglucemia después del ejercicio o del último trago?', respuesta: 'Hasta 24 horas.' },
    { objetivo: 5, pregunta: '¿Qué se suma a las dosis para calcular las plumas del mes?', respuesta: 'Las unidades de prueba de cada inyección. Y conviene dejar margen para las correcciones.' },
  ],
  resumen: [
    'La basal no se suspende por no comer.',
    'Busca la media regla antes de dar otra instrucción.',
    'Una idea a la vez, y que la persona la explique.',
    'El plan de días de enfermedad va escrito y dice cuándo ir a urgencias.',
    'Ejercicio y alcohol pueden bajar la glucosa hasta un día después.',
  ],
  referencias: [T1D26, CRISIS, IDMPS, MEHTA, LIPOATROFIA, T1D21],
  keywords: ['diabetes tipo 1', 'educación en diabetes', 'químico farmacéutico', 'días de enfermedad', 'cetoacidosis diabética', 'cetonas', 'lipoatrofia', 'insulina basal'],
};
