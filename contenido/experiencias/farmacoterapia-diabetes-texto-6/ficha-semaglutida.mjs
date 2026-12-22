/**
 * Fuentes abiertas el 22-dic-2026 en PubMed o PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Alqifari 2024, Makuc 2026,
 * Whitley 2023, Kane 2021, Aleidi 2025, Gorgojo-Martínez 2023, Kindel 2025,
 * Fujino 2023, Valizada 2026, Min 2025, Becker 2026, Richardson 2026, Jain 2021
 * y Lešin Gaćina 2025.
 * Solo el resumen: Chrzanowski 2026.
 * NO se pudieron abrir: las fichas técnicas (EMA, AEMPS-CIMA, FDA, DailyMed). Las
 * dosis salen de las revisiones citadas, que las toman de esas fichas.
 *
 * Cálculo del gráfico: con una semivida de 7 días queda la mitad cada semana:
 * 100, 50, 25, 12,5, 6,25 y 3,1 %. Es una aproximación propia, no un dato medido.
 */
export default {
  titulo: 'Ficha: Semaglutida',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Hay medicamentos que se miden en horas. Este se mide en semanas. Trae un calendario a la mesa, porque con la semaglutida casi todas las preguntas del mostrador empiezan igual: ¿cuándo fue la última?',
  },
  objetivo: 'El objetivo de esta clase es que atiendas una fórmula de semaglutida, inyectable o en tabletas, y sepas qué responder cuando la persona se atrasa, vomita, va a un examen o quiere quedar en embarazo.',
  gancho: {
    titulo: 'Cinco semanas sin la pluma',
    texto: 'Gloria tiene una agencia de viajes en Bucaramanga y se aplica semaglutida de 1 mg todos los domingos. O se la aplicaba. Hubo escasez, dejó de conseguirla y la última inyección fue hace cinco semanas. Hoy por fin la encontró. Está feliz y tiene un plan: ponerse 1 mg esta misma noche, «porque mi cuerpo ya la conoce». El jueves le hacen una endoscopia, y no pensaba mencionar la inyección. Además su hermana le ofreció unas tabletas de lo mismo, por si vuelve a escasear. La fórmula es correcta. El plan de Gloria, no. ¿Qué le puede pasar esta semana?',
  },
  ilustraciones: [
    { tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800, alt: 'Una profesional de la salud con bata muestra un folleto a cuatro adultos sentados alrededor de una mesa.', pie: 'Un tratamiento semanal deja seis días para olvidar lo que se explicó. Vale la pena dejarlo por escrito.' },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/estomago-con-comida-despues-del-ayuno.webp', ancho: 750, alto: 590, alt: 'Interior del estómago visto por endoscopia, con una gran cantidad de comida acumulada.', pie: 'Estómago de una mujer de 31 años después de más de diez horas sin comer sólidos. Llevaba un mes con semaglutida de 0,25 mg y no tenía molestias. Por el riesgo de que la comida pasara a los pulmones, suspendieron el procedimiento.', credito: { fuente: 'Fujino E, Cobb KW, Schoenherr J, et al. Cureus. 2023;15(7):e42153, figura 1', url: 'https://doi.org/10.7759/cureus.42153', licencia: 'CC BY 3.0', cambios: '' } },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/estomago-vacio-tras-dieta-liquida.webp', ancho: 750, alto: 588, alt: 'El mismo estómago, un mes después, limpio y sin restos de comida.', pie: 'La misma mujer, un mes más tarde: dieta líquida durante 36 horas y siete días desde la última inyección. Ya no había comida. Es un solo caso, y sus autores no descartan que su estómago fuera lento desde antes.', credito: { fuente: 'Fujino E, Cobb KW, Schoenherr J, et al. Cureus. 2023;15(7):e42153, figura 2', url: 'https://doi.org/10.7759/cureus.42153', licencia: 'CC BY 3.0', cambios: '' } },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/nervio-optico-hinchado-y-palido.webp', ancho: 621, alto: 250, alt: 'Tres fotografías del fondo del ojo. En la primera el nervio óptico está hinchado y con sangrados; en la segunda, el mismo ojo tiene el nervio pálido; la tercera muestra el otro ojo, normal.', pie: 'Fondo de ojo de una mujer de 55 años con cuatro meses de semaglutida que perdió visión de repente, sin dolor. A la izquierda, el nervio óptico hinchado y con sangrados. En el centro, el mismo ojo tiempo después, con el nervio pálido. A la derecha, el ojo sano. También tenía hipertensión y colesterol alto: el caso no prueba la causa.', credito: { fuente: 'Lešin Gaćina D, Vidović T, Vlajić Oreb N, et al. Reports (MDPI). 2025;8(3):149, figura 1', url: 'https://doi.org/10.3390/reports8030149', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles b, c y d.' } },
  ],
  activacion: [
    { pregunta: 'Si un medicamento tarda una semana en bajar a la mitad, ¿cuánto queda después de cinco semanas sin aplicarlo?', respuesta: 'Cerca del 3 %. En la práctica, el cuerpo vuelve a empezar, y el estómago también.' },
    { pregunta: '¿Por qué existe una tableta de semaglutida que solo se puede tomar con unos sorbos de agua?', respuesta: 'Porque se absorbe muy poco y en el estómago. Con comida o con mucha agua, casi no pasa a la sangre.' },
  ],
  objetivos: [
    'Diferenciar la semaglutida inyectable de las tabletas y reconocer sus escalones de dosis.',
    'Decidir qué se hace con una dosis atrasada y con una interrupción de varias semanas.',
    'Reconocer quién no debería usarla y qué se revisa si hay insulina, embarazo o un procedimiento.',
    'Enseñar a manejar las náuseas y a identificar las señales que no pueden esperar.',
  ],
  conceptos: [
    { icono: 'CalendarClock', termino: 'Escalada', definicion: 'Subir la dosis por pasos de al menos cuatro semanas, para que el estómago se adapte [1,2].' },
    { icono: 'Timer', termino: 'Semivida', definicion: 'Lo que tarda el medicamento en bajar a la mitad en la sangre. Aquí, cerca de una semana [3].' },
    { icono: 'Syringe', termino: 'Pluma multidosis', definicion: 'Un inyector que alcanza para varias semanas. Una vez abierto, tiene fecha límite [4].' },
    { icono: 'Pill', termino: 'SNAC', definicion: 'El acompañante de la tableta. Protege la semaglutida en el estómago y la ayuda a pasar a la sangre [2].' },
    { icono: 'Eye', termino: 'NOIAN', definicion: 'Una falta de riego del nervio óptico que quita la visión de repente. Es rara [5].' },
  ],
  mapa: {
    centro: 'Semaglutida: pensar en semanas',
    ramas: [
      { titulo: 'Presentación', icono: 'Package', nodos: ['Inyección semanal', 'Tableta diaria', 'No se convierten por mg'] },
      { titulo: 'Escalones', icono: 'CalendarClock', nodos: ['0,25 por 4 semanas', '0,5', '1 y 2 si hace falta'] },
      { titulo: 'Atrasos', icono: 'Clock', nodos: ['Hasta 5 días: aplicar', '3 o 4 dosis: bajar', '5 o más: empezar de nuevo'] },
      { titulo: 'Cuidado', icono: 'AlertTriangle', nodos: ['Insulina y sulfonilureas', 'Procedimientos', 'Embarazo', 'Ojos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos formas de la misma molécula',
      parrafos: [
        'La hermana de Gloria tiene razón en una cosa: existe semaglutida inyectable y existe en tabletas. Pero se comportan como dos medicamentos distintos.',
        'La **inyección** va debajo de la piel una vez por semana, siempre el mismo día, con comida o sin ella. La **tableta** se toma todos los días y es exigente. Va en ayunas, con no más de 120 ml de agua, que es menos de medio vaso. Después hay que esperar treinta minutos para comer, beber o tomar otra medicina. Y se traga entera [2,6].',
        '¿Por qué tanta ceremonia? Porque aun con esas reglas, solo llega a la sangre cerca del uno por ciento [2]. Un desayuno temprano puede dejar esa cifra en casi nada.',
        'Aquí hay un detalle que confunde a cualquiera. En las tabletas conviven **dos juegos de dosis**. El primero va de 3 a 7 y a 14 mg [6]. En Europa hay además una fórmula nueva, que empieza en 1,5 y sigue con 4 y 9 mg [2]. No son equivalentes: 9 mg de la nueva no son menos que 14 de la otra solo porque el número sea menor. Entrega siempre la que dice la fórmula, con su escalón.',
        'Tampoco se pasa de la inyección a la tableta con una regla de tres. Ese cambio lo decide quien formula. ¿Y cuáles se venden en Colombia? Míralo en el registro sanitario del producto: cambia con el tiempo, y una respuesta de memoria envejece rápido.',
      ],
    },
    {
      titulo: 'Subir por escalones',
      parrafos: [
        'En la diabetes, la inyección empieza con **0,25 mg una vez por semana durante cuatro semanas**. Luego pasa a 0,5. Si hace falta más control, sube a 1 y después a 2 mg, con cuatro semanas o más en cada paso [1].',
        'Ese primer mes no busca bajar mucho el azúcar. Busca que el estómago se acostumbre. Dilo así, porque hay quien se aplica 0,25, no nota nada y concluye que le vendieron algo malo.',
        'También circulan dosis de 1,7 y 2,4 mg. Corresponden al tratamiento de la obesidad, que tiene su propia escalera [2]. Cuando la dosis no encaja con el diagnóstico que te cuentan, vale una pregunta.',
        '¿Cambia algo si el riñón o el hígado fallan? Las revisiones coinciden en que **no hay que ajustar la dosis** [1,6]. Eso no significa despreocuparse. Una persona con enfermedad renal que vomita dos días se deshidrata, y ese sí es un golpe para sus riñones.',
      ],
    },
    {
      titulo: 'Se me pasó el domingo',
      parrafos: [
        'Esta es la llamada más frecuente. La respuesta depende de una resta: qué día tocaba y qué día es hoy.',
        'Si han pasado **cinco días o menos**, se aplica apenas se acuerde. Si han pasado más, esa se deja perder y se espera el día habitual [7]. Las tabletas son más simples: si se olvidó la de hoy, la próxima es mañana. En ningún caso se juntan dos dosis.',
        'El caso de Gloria es otro. No se atrasó: **se detuvo**. Lleva cinco semanas sin inyección, y perdió cuatro dosis. Como la cantidad en la sangre baja a la mitad cada semana, le queda cerca del 3 %. Su estómago ya olvidó lo que había aprendido.',
        'Para alguien que venía en 1 mg, un grupo de farmacéuticas propuso una guía sencilla. Si perdió una o dos dosis, puede seguir igual. Si perdió tres o cuatro, vuelve a 0,5. Con cinco o más, empieza otra vez en 0,25 [7]. Es orientación de expertos, no el resultado de un ensayo. La decisión sigue siendo de quien formula.',
        '¿Y si Gloria no hace caso? Hay un caso publicado que asusta. Una mujer de 51 años paró cinco semanas y reinició con su dosis completa, que era de 2,4 mg. Al día siguiente tenía vómito y diarrea graves, y el potasio peligrosamente bajo. Pasó **cuatro días hospitalizada** [8].',
      ],
    },
    {
      titulo: 'Las náuseas y el jueves de la endoscopia',
      parrafos: [
        'La semaglutida vacía el estómago más despacio. De ahí vienen buena parte de la llenura y de las náuseas. Con 1 mg, las sienten entre 15 y 24 de cada cien personas. Suelen aparecer en las primeras cuatro o cinco semanas y cada episodio dura unos días [9].',
        'Lo que ayuda es muy doméstico. Comer despacio, servirse menos y parar cuando llega la llenura. Evitar la grasa por unos días. Tomar líquidos a sorbos. No acostarse recién comido [9]. Si aun así no cede, el médico puede quedarse más tiempo en el mismo escalón o devolverse uno.',
        'Ahora piensa en el jueves. Van a dormir a Gloria para mirarle el estómago, y nadie en el centro sabe que usa este medicamento. Si queda comida adentro, puede devolverse y llegar a los pulmones. **El anestesiólogo tiene que saberlo antes.**',
        '¿Se suspende siempre? Ya no se maneja así. Un documento de varias sociedades científicas propone decidir persona por persona. Preocupan más quienes están subiendo la dosis, usan dosis altas o tienen náuseas, vómito o digestión lenta. Con ellos se puede indicar dieta líquida desde el día anterior, revisar el estómago con ecografía o pausar una semana [10]. Lo define el equipo del procedimiento. A ti te toca que la información llegue.',
      ],
    },
    {
      titulo: 'Quién necesita una segunda mirada',
      parrafos: [
        'Antes de entregar, haz unas preguntas que no aparecen en la fórmula.',
        '¿Usa **insulina o una sulfonilurea**? La semaglutida sola casi no causa hipoglucemia, pero acompañada sí puede. Suele hacer falta bajar esos otros medicamentos desde el comienzo [2].',
        '¿Hay **cáncer medular de tiroides** en su historia o en su familia? En Estados Unidos ese antecedente es una contraindicación, igual que un síndrome hereditario llamado MEN 2. Nace de estudios en animales, y en personas la evidencia no es concluyente [1]. Aun así, se respeta y se consulta. También la hacen poco recomendable una pancreatitis previa o un estómago que ya se vacía muy lento [1].',
        '¿Toma **levotiroxina**? Con las tabletas de semaglutida, su exposición aumentó un 33 % [3]. Conviene pedir control de tiroides. Con warfarina se vigila el INR al empezar [1]. Los anticonceptivos orales, en cambio, no se alteran con este medicamento [11].',
        '¿Planea un **embarazo**? Se suspende unos dos meses antes, por lo que tarda en irse del cuerpo [2,11]. En la lactancia hay poquísimos datos: en ocho mujeres no se detectó en la leche [12]. Es tranquilizador, pero ocho son pocas.',
        'Y los **ojos**. Si ya hay retinopatía, el médico debe saberlo, porque bajar el azúcar muy rápido puede empeorarla por un tiempo [13]. Existe además un daño raro del nervio óptico, la NOIAN. En estudios de personas con diabetes, el riesgo fue cerca del doble con semaglutida. En números de la vida real, un caso más por cada 7.000 personas tratadas en un año [5]. La certeza es baja. El mensaje sí es claro: **si pierde visión de repente, sin dolor, va a urgencias ese mismo día.**',
      ],
    },
    {
      titulo: 'Lo que sale contigo de la nevera',
      parrafos: [
        'La pluma cerrada se guarda en la nevera, entre 2 y 8 grados. Una vez abierta, el plazo depende de la marca. Una de las plumas para diabetes dura **56 días**. Otra, con la misma molécula, tiene un límite de 28 días fuera de la nevera [4]. Pídele a la persona que escriba en la pluma la fecha en que la abrió.',
        'Dos advertencias más. Contar los «clics» para sacar dosis que la pluma no marca no tiene respaldo. Y las mezclas de origen desconocido, que se ofrecen por internet cuando hay escasez, tampoco son una salida segura [7].',
        'Cierra con las alarmas. Dolor fuerte en la boca del estómago que se va a la espalda, con vómito, puede ser pancreatitis. Dolor bajo las costillas derechas con fiebre apunta a la vesícula. Vómito que no deja retener líquidos termina en deshidratación. Las tres se atienden hoy.',
        '¿Cómo termina la semana de Gloria? No se aplica nada esta noche. Su médico, enterado de las cuatro dosis perdidas, reinicia con 0,5 mg después de la endoscopia. El centro recibe el aviso y le indica dieta líquida desde el miércoles. Las tabletas de su hermana se quedan donde están. Y en la puerta de la nevera, Gloria pega un calendario con un domingo marcado. Vive de armar itinerarios: **la resta de los días la hace mejor que nadie.**',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Inyección y tableta, lado a lado',
      alt: 'La inyección es semanal y no depende de la comida. La tableta es diaria, en ayunas, con poca agua y media hora de espera.',
      columnas: ['Qué cambia', 'Inyección', 'Tabletas'],
      filas: [
        ['Cada cuánto', 'Una vez por semana', 'Todos los días'],
        ['Con la comida', 'No importa', 'En ayunas; esperar 30 minutos [2,6]'],
        ['Agua', 'No aplica', 'Hasta 120 ml [2,6]'],
        ['Inicio', '0,25 mg por 4 semanas [1]', '3 mg por 30 días [6], o 1,5 mg por 30 días en la fórmula nueva europea [2]'],
        ['Después', '0,5; 1 y 2 mg [1]', '7 y 14 mg [6], o 4 y 9 mg en la nueva [2]'],
        ['Si se olvida', 'Hasta 5 días, aplicar [7]', 'Saltar y seguir mañana [7]'],
      ],
      nota: 'Dosis para diabetes tipo 2. No sirven para convertir una forma en otra.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'La escalera de la inyección en diabetes',
      alt: 'Cuatro semanas con 0,25 mg, luego 0,5 mg por al menos cuatro semanas, y 1 y 2 mg solo si hace falta.',
      hitos: [
        { cuando: 'Semanas 1 a 4', titulo: '0,25 mg', texto: 'Acostumbrar el estómago. Casi no baja el azúcar.' },
        { cuando: 'Desde la semana 5', titulo: '0,5 mg', texto: 'Primera dosis de tratamiento. Al menos cuatro semanas.', tono: 'bien' },
        { cuando: 'Si hace falta', titulo: '1 mg', texto: 'Solo si tolera la anterior y la glucosa lo pide.', tono: 'bien' },
        { cuando: 'Si aún falta', titulo: '2 mg', texto: 'Dosis máxima en diabetes. Otras cuatro semanas antes de subir.', tono: 'alerta' },
      ],
      nota: 'Si hay náuseas fuertes, se queda en el escalón o baja uno. No hay premio por llegar rápido.',
      fuente: 'Alqifari y colaboradores [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánta semaglutida queda al dejar de aplicarla',
      alt: 'La cantidad en la sangre baja a la mitad cada semana: a las cinco semanas queda cerca del 3 por ciento.',
      eje: 'Porcentaje aproximado que queda en la sangre respecto a la última dosis.',
      barras: [
        { etiqueta: 'Última dosis', valor: 100, rotulo: '100 %', tono: 'normal' },
        { etiqueta: '1 semana', valor: 50, rotulo: '50 %', tono: 'normal' },
        { etiqueta: '2 semanas', valor: 25, rotulo: '25 %', tono: 'normal' },
        { etiqueta: '3 semanas', valor: 12.5, rotulo: '12,5 %', tono: 'alerta' },
        { etiqueta: '4 semanas', valor: 6.3, rotulo: '6 %', tono: 'alerta' },
        { etiqueta: '5 semanas', valor: 3.1, rotulo: '3 %', tono: 'alto' },
      ],
      nota: 'Es un cálculo propio con una semivida de siete días. En cada persona puede variar.',
      fuente: 'semivida tomada de Min y colaboradores [3].',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Se atrasó o se detuvo?',
      alt: 'Si es una sola dosis, se aplica hasta los cinco días. Si perdió varias, la dosis para reiniciar depende de cuántas fueron.',
      preguntas: [
        { pregunta: '¿Cuántas inyecciones se perdieron?', respuestas: [
          { cuando: 'Solo una, y han pasado 5 días o menos', hacer: 'Se la aplica hoy y sigue en su día habitual.', tono: 'bien' },
          { cuando: 'Solo una, y han pasado más de 5 días', hacer: 'La deja perder. Espera la próxima fecha.', tono: 'alerta' },
          { cuando: 'Varias semanas seguidas', hacer: 'No reinicia todavía. Cuentas las dosis.', tono: 'alto', sigue: true },
        ] },
        { pregunta: 'Venía en 1 mg. ¿Cuántas dosis perdió?', respuestas: [
          { cuando: 'Una o dos', hacer: 'Puede volver a 1 mg.', tono: 'bien' },
          { cuando: 'Tres o cuatro', hacer: 'Se propone al médico reiniciar en 0,5 mg.', tono: 'alerta' },
          { cuando: 'Cinco o más', hacer: 'Se propone al médico empezar en 0,25 mg.', tono: 'alto' },
        ] },
      ],
      fuente: 'Whitley y colaboradores [7]. La segunda parte es opinión de expertos.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Semaglutida: respuestas de consulta rápida',
      alt: 'Resumen de riñón, hígado, contraindicaciones, interacciones, embarazo, lactancia, vigilancia y conservación.',
      columnas: ['Te preguntan por', 'Respuesta'],
      filas: [
        ['Riñón', 'Sin ajuste [1,6]. Cuidado con la deshidratación'],
        ['Hígado', 'Sin ajuste [1,6]'],
        ['No usar', 'Alergia al fármaco. En EE. UU., cáncer medular de tiroides o MEN 2 [1]'],
        ['Evitar', 'Pancreatitis previa o gastroparesia [1]. No es para diabetes tipo 1 [1]'],
        ['Insulina o sulfonilurea', 'Riesgo de hipoglucemia: suelen bajarse [2]'],
        ['Levotiroxina', 'Control de tiroides si usa tabletas [3]'],
        ['Warfarina', 'INR más seguido al empezar [1]'],
        ['Embarazo', 'No. Suspender unos 2 meses antes [2,11]'],
        ['Lactancia', 'Indetectable en 8 mujeres [12]. Consultar'],
        ['Vigilar', 'HbA1c, peso, tolerancia, hidratación y ojos'],
        ['Pluma cerrada', 'Nevera, 2 a 8 °C [4]'],
        ['Pluma abierta', '56 días en una marca; revisar la caja [4]'],
      ],
      nota: 'La indicación y las presentaciones de Colombia se confirman en el registro de cada producto.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Ver borroso no siempre es el azúcar',
      texto: 'Una pérdida de visión brusca y sin dolor, en un solo ojo, se trata como urgencia. No esperes la cita ni la próxima dosis: ese día no se aplica y se va a urgencias con la caja del medicamento.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un señor toma su tableta de semaglutida con el café del desayuno, «para que no caiga pesada». Dice que no le sirve. ¿Qué es lo más probable?',
      opciones: [
        { texto: 'Que necesite pasar ya al siguiente escalón de dosis.', correcta: false, retro: 'Subir la dosis no arregla una tableta que no se absorbe. Primero se corrige la forma de tomarla.' },
        { texto: 'Que casi no la esté absorbiendo por el café y la comida.', correcta: true, retro: 'Va en ayunas, con 120 ml de agua como máximo, y treinta minutos antes de todo lo demás [2].' },
        { texto: 'Que su cuerpo se haya acostumbrado al medicamento.', correcta: false, retro: 'Lo que se acostumbra es el estómago a las náuseas. El problema está en el café.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Es viernes. Una mujer que se aplica 0,5 mg los lunes olvidó la de esta semana. ¿Qué le dices?',
      opciones: [
        { texto: 'Que se la aplique hoy y el lunes siga con la que le toca.', correcta: true, retro: 'De lunes a viernes van cuatro días: está dentro del plazo de cinco [7]. Después retoma su día.' },
        { texto: 'Que espere al lunes y ese día se ponga las dos juntas.', correcta: false, retro: 'Nunca se juntan dos dosis. Duplicar es la vía más corta hacia el vómito.' },
        { texto: 'Que vuelva a empezar con 0,25 mg, porque perdió el ritmo.', correcta: false, retro: 'Una sola dosis atrasada no borra la adaptación. Eso se piensa cuando faltan varias semanas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira la monografía completa', texto: 'Tienes la semaglutida en el vademécum, con sus apartados ordenados para consultar durante el turno.', boton: 'Abrir semaglutida', ruta: '/vademecum/semaglutida' },
    { titulo: 'Un caso con náuseas de verdad', texto: 'Practica cómo distinguir una molestia pasajera de una señal de alarma en alguien que llega con vómito.', boton: 'Resolver el caso', ruta: '/casos-clinicos/nauseas-y-vomito' },
  ],
  ejemploResuelto: {
    titulo: 'La primera pluma de Elkin',
    enunciado: 'Elkin tiene 59 años y diabetes tipo 2. Usa insulina glargina de 30 unidades en la noche y glibenclamida. Hoy trae su primera fórmula de semaglutida: 0,5 mg por semana desde la primera dosis. Hace seis años tuvo una pancreatitis por cálculos. ¿Qué revisas antes de abrir la nevera?',
    pasos: [
      { titulo: 'Mira el escalón', accion: 'La fórmula empieza en 0,5 mg. El inicio recomendado es de 0,25 mg por cuatro semanas [1].', porque: 'Saltarse el primer escalón no acelera el control: adelanta las náuseas.' },
      { titulo: 'Busca con quién se junta', accion: 'Usa insulina y glibenclamida. Los dos bajan el azúcar por sí mismos.', porque: 'Al sumar semaglutida puede aparecer una hipoglucemia. Suele hacer falta reducirlos de forma anticipada [2].' },
      { titulo: 'Pregunta por el pasado', accion: 'Aparece la pancreatitis de hace seis años, que no estaba en la fórmula.', porque: 'Con ese antecedente se aconseja no usar esta familia [1]. El médico necesita saberlo para decidir.' },
      { titulo: 'Haz una sola llamada', accion: 'Le cuentas los tres hallazgos en orden: la pancreatitis, los medicamentos que bajan el azúcar y la dosis inicial.', porque: 'Va primero el que puede cambiar toda la fórmula. Si no se usará semaglutida, los otros dos sobran.' },
    ],
    conclusion: 'La médica elige otra opción para Elkin y agradece el dato. Una pregunta de diez segundos valió más que revisar la dosis.',
  },
  practica: {
    titulo: 'Responde estos tres mensajes', objetivo: [2, 3],
    enunciado: 'Llegan al chat de la farmacia. Uno: «Me aplico 1 mg los martes. Hoy es lunes y me acabo de acordar de que no me puse la de la semana pasada». Dos: «Uso 1 mg, estuve seis semanas de viaje sin aplicármela. ¿Sigo normal?». Tres: «Mi esposa usa semaglutida y queremos un bebé este año».',
    preguntas: [
      '¿Qué le contestas al primero? Haz la resta de los días.',
      '¿Qué propones para el segundo y quién lo decide?',
      '¿Qué le explicas al tercero y qué le pides que hagan?',
    ],
    pistas: [
      'Del martes pasado a hoy lunes, ¿cuántos días van?',
      'Cuenta cuántas inyecciones caben en seis semanas de viaje.',
      'Piensa en lo que tarda este medicamento en salir del cuerpo.',
    ],
    solucion: [
      '**Primero.** Van seis días: ya pasó el plazo de cinco. Deja perder esa y mañana martes se aplica la de siempre [7]. Una sola, no dos.',
      '**Segundo.** Perdió cinco dosis o más. No debe volver directo a 1 mg. La propuesta es empezar en 0,25 mg [7], y la confirma su médico.',
      '**Tercero.** Se suspende unos dos meses antes de buscar el embarazo [2,11]. No la deja hoy sin plan: piden cita para cambiar de tratamiento y cuidan la anticoncepción mientras tanto.',
      'Si al segundo le dijiste solo «vuelva a empezar», agrega el porqué. Quien no lo entiende termina probando la dosis de antes.',
    ],
  },
  caso: {
    titulo: 'Una sombra al despertar', objetivo: [4],
    contexto: 'Un hombre de 61 años lleva cinco meses con semaglutida de 1 mg. Esta mañana despertó viendo una sombra en la mitad de abajo del ojo izquierdo. No le duele. Su glucometría es de 148 mg/dL. Llama para preguntar si se aplica la dosis de hoy y si le recomiendas unas gotas.',
    pregunta: '¿Qué le indicas?',
    opciones: [
      { texto: 'Gotas lubricantes por dos días y aplicarse la dosis, porque la glucosa está bien.', correcta: false, retro: 'Una pérdida de visión brusca no se trata con gotas, y la glucosa no la explica.' },
      { texto: 'Pedir cita con optometría esta semana y seguir con el tratamiento igual.', correcta: false, retro: 'No es un problema de gafas. Una semana es demasiado para un nervio óptico sin riego.' },
      { texto: 'No aplicarse la dosis de hoy e ir a urgencias ahora, con la caja del medicamento.', correcta: true, retro: 'Es súbita, sin dolor y de un ojo: puede ser NOIAN u otra urgencia. Si se confirma, los estudios apoyan suspender la semaglutida [5]. Eso lo define el equipo que lo atienda.' },
      { texto: 'Bajar a 0,5 mg desde hoy y observar si la sombra mejora en unos días.', correcta: false, retro: 'Cambiar la dosis no resuelve la urgencia y retrasa el diagnóstico. Además, no te corresponde hacerlo.' },
    ],
  },
  errores: [
    { error: 'Reiniciar con la dosis de antes después de un mes sin aplicarla.', correccion: 'Cuenta las dosis perdidas y consulta desde qué escalón se vuelve [7].' },
    { error: 'Cambiar 14 mg de una tableta por 9 mg de otra porque «son casi lo mismo».', correccion: 'Son fórmulas distintas. Cada una sigue su propia escalera [2].' },
    { error: 'Decirle a todo el mundo que la suspenda antes de una cirugía.', correccion: 'Se decide persona por persona. Tu tarea es que el equipo sepa que la usa [10].' },
    { error: 'Guardar la pluma abierta sin anotar la fecha.', correccion: 'Se escribe el día en que se abrió. El plazo cambia según la marca [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Para qué sirve el primer mes con 0,25 mg?', respuesta: 'Para que el estómago se adapte. No se espera un gran cambio en la glucosa.' },
    { objetivo: 1, pregunta: 'Agua, comida y otras medicinas: ¿qué reglas tiene la tableta?', respuesta: 'En ayunas, con 120 ml de agua como máximo y treinta minutos de espera antes de todo lo demás.' },
    { objetivo: 2, pregunta: 'Se aplica los domingos y hoy es sábado: olvidó la del domingo pasado. ¿Qué hace?', respuesta: 'Van seis días. Deja perder esa dosis y se aplica la de mañana.' },
    { objetivo: 3, pregunta: '¿Qué medicamentos obligan a pensar en hipoglucemia al agregar semaglutida?', respuesta: 'La insulina y las sulfonilureas. Suele hacer falta reducirlos, y lo decide el médico.' },
    { objetivo: 3, pregunta: '¿Cuánto antes de buscar un embarazo se suspende?', respuesta: 'Unos dos meses, por el tiempo que tarda en salir del cuerpo.' },
    { objetivo: 4, pregunta: 'Da tres consejos para las náuseas de las primeras semanas.', respuesta: 'Comer despacio, servirse porciones pequeñas y evitar la grasa. También ayuda no acostarse recién comido.' },
    { objetivo: 4, pregunta: '¿Qué síntoma de los ojos lleva a urgencias?', respuesta: 'La pérdida de visión brusca y sin dolor.' },
  ],
  resumen: [
    'La inyección es semanal y la tableta es diaria, en ayunas. **No se convierten** una en otra por miligramos.',
    'La dosis sube por **escalones de cuatro semanas**. El primero es para el estómago, no para el azúcar.',
    'Una dosis atrasada tiene **cinco días** de plazo. Varias semanas sin aplicarla obligan a bajar de escalón.',
    'Antes de una sedación, el equipo **tiene que saber** que la persona usa semaglutida.',
    'Visión que se pierde de golpe, dolor fuerte de estómago o vómito que no cede: **hoy mismo**.',
  ],
  referencias: [
    { cita: 'Alqifari SF, Alkomi O, Esmail A, Alkhawami K, Yousri S, Muqresh MA, et al. Practical guide: Glucagon-like peptide-1 and dual glucose-dependent insulinotropic polypeptide and glucagon-like peptide-1 receptor agonists in diabetes mellitus. World J Diabetes. 2024;15(3):331-47.', url: 'https://doi.org/10.4239/wjd.v15.i3.331' },
    { cita: 'Makuc J, Janić M. Practical challenges of switching and cross-titration between incretin-based therapies in type 2 diabetes and obesity: a narrative review. J Clin Med. 2026;15(21):8295.', url: 'https://doi.org/10.3390/jcm15218295' },
    { cita: 'Min JS, Jo SJ, Lee S, Kim DY, Kim DH, Lee CB, et al. A comprehensive review on the pharmacokinetics and drug-drug interactions of approved GLP-1 receptor agonists and a dual GLP-1/GIP receptor agonist. Drug Des Devel Ther. 2025;19:3509-37.', url: 'https://doi.org/10.2147/DDDT.S506957' },
    { cita: 'Aleidi FA, Alomair S, Alharbi H, AlSalamah N, AlEnazi L. Stability of refrigerated medications at room temperature: implications for transport, delivery, and patient safety. Cureus. 2025;17(9):e93213.', url: 'https://doi.org/10.7759/cureus.93213' },
    { cita: 'Chrzanowski J, Walicka M, Burzyński J, Zaraś M, Michalak A, Fendler W. Semaglutide-associated risk of nonarteritic anterior ischemic optic neuropathy in patients with type 2 diabetes: a systematic review and meta-analysis of observational studies. PLoS Med. 2026;23(5):e1005064.', url: 'https://doi.org/10.1371/journal.pmed.1005064' },
    { cita: 'Kane MP, Triplitt CL, Solis-Herrera CD. Management of type 2 diabetes with oral semaglutide: practical guidance for pharmacists. Am J Health Syst Pharm. 2021;78(7):556-67.', url: 'https://doi.org/10.1093/ajhp/zxaa413' },
    { cita: 'Whitley HP, Trujillo JM, Neumiller JJ. Special report: potential strategies for addressing GLP-1 and dual GLP-1/GIP receptor agonist shortages. Clin Diabetes. 2023;41(3):467-73.', url: 'https://doi.org/10.2337/cd23-0023' },
    { cita: 'Valizada H, Zilbermint M. Severe gastrointestinal intolerance after resuming maintenance-dose semaglutide following Ramadan-related treatment interruption: a case report. Cureus. 2026;18(7):e113026.', url: 'https://doi.org/10.7759/cureus.113026' },
    { cita: 'Gorgojo-Martínez JJ, Mezquita-Raya P, Carretero-Gómez J, Castro A, Cebrián-Cuenca A, de Torres-Sánchez A, et al. Clinical recommendations to manage gastrointestinal adverse events in patients treated with GLP-1 receptor agonists: a multidisciplinary expert consensus. J Clin Med. 2023;12(1):145.', url: 'https://doi.org/10.3390/jcm12010145' },
    { cita: 'Kindel TL, Wang AY, Wadhwa A, Schulman AR, Sharaiha RZ, Kroh M, et al. Multi-society clinical practice guidance for the safe use of glucagon-like peptide-1 receptor agonists in the perioperative period. Surg Endosc. 2025;39(1):180-3.', url: 'https://doi.org/10.1007/s00464-024-11263-2' },
    { cita: 'Becker AS, de Castilhos JP, Shugair SAS, Colombo T, Hentschke MR. GLP-1 receptor agonists and fertility: what is known so far? JBRA Assist Reprod. 2026;30(3):649-57.', url: 'https://doi.org/10.5935/1518-0557.20260028' },
    { cita: 'Richardson K, Kiptoo J, Mpora Odongkara B, Ojara FW, Waitt C. Maternal-to-infant transfer of medications for type 2 diabetes mellitus via breastmilk: a systematic review of available evidence and clinical guidelines. Clin Pharmacol Ther. 2026;119(5):1223-34.', url: 'https://doi.org/10.1002/cpt.70211' },
    { cita: 'Jain AB, Ali A, Gorgojo Martínez JJ, Hramiak I, Kavia K, Madsbad S, et al. Switching between GLP-1 receptor agonists in clinical practice: expert consensus and practical guidance. Int J Clin Pract. 2021;75(2):e13731.', url: 'https://doi.org/10.1111/ijcp.13731' },
  ],
  keywords: [
    'semaglutida dosis', 'semaglutida dosis olvidada', 'semaglutida reiniciar', 'semaglutida tabletas ayunas', 'semaglutida náuseas',
    'semaglutida antes de endoscopia', 'semaglutida embarazo', 'semaglutida visión NOIAN', 'semaglutida conservación nevera',
  ],
};
