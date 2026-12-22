/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Wu 2024, Nassar 2025, Duggan 2026 y
 *     los casos de las imágenes (Johnsen 2025, Ruisz 2013, Sablón-González 2024).
 *   Solo el resumen: McCrindle 1996 y Hammarlund 1984 (comida).
 *
 * NO se pudieron abrir las fichas técnicas ni la consulta del INVIMA.
 *
 * Las equivalencias con torasemida, el plan escrito de ajuste y el retiro en
 * personas estables ya están en la clase de diuréticos de asa. Aquí no se repiten.
 *
 * Ninguna de las fuentes fija una hora para la segunda toma. La hora de esta clase
 * se deduce de la duración del efecto por boca, 6 a 8 horas (Nassar).
 *
 * Diferencias entre fuentes. Comida: McCrindle vio caer la absorción de 75,6 a
 * 43,2 % en ocho hombres; Hammarlund vio poca caída y una hora de retraso. La
 * conclusión que resiste a los dos es tomarla siempre igual.
 *
 * Cálculos propios: 19:00 más 6 a 8 horas = 1:00 a 3:00. 14:00 más 6 a 8 horas =
 * 20:00 a 22:00. 7:00 más 6 a 8 horas = 13:00 a 15:00. 250 mg ÷ 40 = 6 tabletas.
 */
import { DUGGAN, HAMMARLUND, JOHNSEN, MCCRINDLE, NASSAR, RUISZ, SABLON, WU } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Furosemida',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Esta ficha empieza con una caída a las tres de la mañana. La culpa la tuvo una instrucción que está escrita en miles de cajas y que parece perfecta: «una cada doce horas».' },
  objetivo: 'El objetivo de esta clase es que ayudes a cada persona a tomar la furosemida a una hora que le sirva, reconozcas cuándo le sobra y sepas a quién no se le entrega.',
  gancho: {
    titulo: 'Siete y siete',
    texto: 'Silvio pescó cuarenta años en San Andrés. Ya no sale al mar, pero sigue madrugando con él. Tiene setenta y seis años e insuficiencia cardíaca. Entra cojeando, con un morado grande en la cadera. «Me caí yendo al baño», dice. «A las tres de la mañana. Ya era la cuarta vez». Pide algo para el dolor, «un ibuprofeno, de los fuertes». Le pides ver sus medicamentos. En la caja de furosemida, alguien escribió con lapicero: 40 mg cada 12 horas. «Y yo la cumplo exacta», aclara. «Siete de la mañana y siete de la noche. Como un faro».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-habilidades.webp', ancho: 880, alto: 815,
      alt: 'Un hombre conversa con dos personas sentadas alrededor de una mesa.',
      pie: 'Preguntar «¿a qué hora se la toma y qué pasa después?» lleva un minuto. Es la pregunta que cambia esta historia.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/espalda-con-papulas-por-furosemida.webp', ancho: 750, alto: 581,
      credito: { fuente: 'Johnsen N, Goldgar S. Cureus. 2025;17(1):e76856, figura 1', url: 'https://doi.org/10.7759/cureus.76856', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Espalda de un hombre mayor con muchas ronchas pequeñas, rojas, algunas rascadas.',
      pie: 'Espalda de un hombre de ochenta y tres años con insuficiencia cardíaca. La picazón comenzó tres meses después de empezar furosemida. Primero la trataron como piel seca y como sarna. Era penfigoide ampolloso, una enfermedad de las defensas que ese medicamento puede desencadenar [6].',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/electrocardiograma-con-potasio-muy-bajo-por-furosemida.webp', ancho: 600, alto: 489,
      credito: { fuente: 'Ruisz W, Stöllberger C, Finsterer J, et al. BMC Womens Health. 2013;13:30, figura 1', url: 'https://doi.org/10.1186/1472-6874-13-30', licencia: 'CC BY 2.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres registros de electrocardiograma, uno debajo de otro, marcados A, B y C. En el primero, las ondas finales son anchas y aplanadas; en los otros dos recuperan su forma.',
      pie: 'Enfermera de veintidós años que tomaba 250 mg de furosemida al día, por su cuenta. Su potasio era de 1,1. Arriba, el primer día. En medio y abajo, el tercero y el séptimo, ya con potasio. El intervalo QT corregido bajó de 670 a 401 milisegundos [7].',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/rinones-con-calcio-por-furosemida-oculta.webp', ancho: 692, alto: 256,
      credito: { fuente: 'Sablón-González N, Morán-Calcedo L, Alonso-Ortiz MB, et al. Caspian J Intern Med. 2024;15(1):184–7, figura 1', url: 'https://doi.org/10.22088/cjim.15.1.22', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos imágenes de ecografía de los riñones, con zonas centrales más brillantes que el tejido que las rodea.',
      pie: 'Ecografía de los riñones de una mujer de treinta y dos años. Tomó furosemida a escondidas durante unos cinco años, para adelgazar. Las zonas brillantes son calcio depositado. Su potasio era de 2,8 [8].',
    },
  ],
  activacion: [
    { pregunta: 'Si la furosemida trabaja de seis a ocho horas, ¿hasta qué hora orina quien la toma a las siete de la noche?', respuesta: 'Hasta la una o las tres de la mañana. Haz esa cuenta con cada persona que tenga una segunda toma.' },
    { pregunta: '¿Qué pierde alguien que toma furosemida para bajar de peso?', respuesta: 'Agua y sales. La grasa queda igual. El peso vuelve en cuanto bebe, y mientras tanto el potasio puede llegar a niveles peligrosos.' },
  ],
  objetivos: [
    'Proponer un horario para cada toma a partir de cuánto dura el efecto.',
    'Explicar cómo tomarla con la comida y qué analgésicos la estorban.',
    'Reconocer señales de que sobra, de que falta y de reacción en la piel o el oído.',
    'Manejar con respeto la petición de furosemida para adelgazar.',
  ],
  conceptos: [
    { icono: 'Timer', termino: 'Duración del efecto', definicion: 'Por boca empieza entre 30 y 60 minutos después y dura de 6 a 8 horas [1]. Con eso se escoge la hora.' },
    { icono: 'Clock', termino: 'Nicturia', definicion: 'Levantarse a orinar de noche. Puede venir de la hora del diurético, pero también de la próstata, la glucosa alta o el propio corazón.' },
    { icono: 'Scale', termino: 'Peso seco', definicion: 'El peso sin líquido de más. Cuando se alcanza, se busca la dosis más baja que lo mantenga [2].' },
    { icono: 'Activity', termino: 'Presión al pararse', definicion: 'Se mide sentado y otra vez de pie. Una caída grande con mareo sugiere que falta líquido o sobra medicamento.' },
  ],
  mapa: {
    centro: 'Furosemida en la vida real',
    ramas: [
      { titulo: 'La hora', icono: 'Clock', nodos: ['Primera: al levantarse', 'Segunda: después del almuerzo', 'De noche, solo con una razón'] },
      { titulo: 'La boca', icono: 'Pill', nodos: ['Con comida entra distinto', 'Siempre de la misma manera'] },
      { titulo: 'Le estorban', icono: 'XCircle', nodos: ['Ibuprofeno, naproxeno', 'Diclofenaco'] },
      { titulo: 'Sobra si hay', icono: 'AlertTriangle', nodos: ['Mareo al pararse', 'Calambres', 'Peso que sigue bajando'] },
      { titulo: 'No es para', icono: 'Lock', nodos: ['Adelgazar', 'Piernas cansadas sin estudiar'] },
    ],
  },
  secciones: [
    {
      titulo: 'La marea de las tres',
      parrafos: [
        'Antes de hablar de pastillas, revisas el golpe. ¿Se pegó en la cabeza? No. ¿Toma anticoagulantes? No. ¿Puede apoyar la pierna? Sí, aunque duele. Si alguna respuesta fuera otra, la conversación seguiría en urgencias.',
        'Ahora la cuenta. La furosemida por boca empieza a actuar en menos de una hora y **dura de seis a ocho** [1]. Silvio la toma a las siete de la noche. Entonces la orina le llega hasta la una, o hasta las tres. Se lo explicas en su idioma: «Tú mismo estás subiendo la marea a la hora de dormir».',
        'Se queda pensando. «Pero dice cada doce horas». Lo dice, y es ahí donde está el error. Ese intervalo tiene sentido con un antibiótico, que debe mantenerse parejo en la sangre. Con un diurético no se busca que esté siempre. Se busca que haga su trabajo y se vaya.',
        'Las caídas no son un detalle. Quienes toman diuréticos tienen alrededor de un veinte por ciento más riesgo de caerse [3]. A los setenta y seis años, una cadera rota puede quitar más vida que un tobillo hinchado.',
      ],
    },
    {
      titulo: 'Dónde poner la segunda',
      parrafos: [
        'Hay buenas razones para tomarla dos veces. En personas con el riñón cansado o con mucho líquido, una sola dosis no alcanza. Lo habitual es de veinte a cuarenta miligramos, **una o dos veces al día** [2]. Lo que no está escrito en ninguna parte es que tengan que ser doce horas.',
        'Si la primera es a las siete de la mañana, su efecto termina entre la una y las tres de la tarde. Ese es el momento natural de la segunda. Tomada a las dos, acaba entre las ocho y las diez de la noche. Silvio se acuesta a las nueve y media. Encaja.',
        'Ninguna de las fuentes de esta clase da una hora exacta. La sacas tú de la duración, y la confirmas con quien formula. Porque puede haber un motivo para la noche, como alguien que se ahoga acostado. También hay quien maneja un taxi por las tardes y prefiere otra cosa. **La hora se negocia.**',
        'Y no toda orina nocturna es de la pastilla. Le preguntas por el chorro, por la sed y por las almohadas. Una próstata grande, una glucosa alta o un corazón que se está llenando también levantan a la gente. Si el cambio de hora no arregla las noches, hay que buscar más.',
      ],
    },
    {
      titulo: 'Pan, pescado y pastilla',
      parrafos: [
        'Silvio la toma a veces antes del desayuno y a veces después, según llegue el pescado. ¿Importa? A ocho hombres sanos les dieron cuarenta miligramos en ayunas y, otro día, con un desayuno. Con comida se absorbió **cuarenta y tres por ciento, en lugar de setenta y seis**, y el pico en la sangre fue mucho más bajo [4].',
        'Otro estudio vio algo más suave. La comida apenas redujo la cantidad, aunque retrasó el efecto cerca de una hora [5]. Son grupos muy pequeños y no coinciden. Entonces, ¿qué se aconseja?',
        'Lo que resiste a los dos: tomarla siempre igual. En ayunas entra mejor. Si a alguien le revuelve el estómago, que sea con comida, pero todos los días. Lo que confunde es **un día sí y otro no**, porque entonces la balanza sube y baja sin que nadie sepa por qué.',
        'De por sí, este medicamento es irregular. En promedio se absorbe la mitad, con diferencias enormes entre personas [1]. No le sumes otra razón.',
      ],
    },
    {
      titulo: 'El ibuprofeno de los fuertes',
      parrafos: [
        'Queda la petición del comienzo. Silvio quiere ibuprofeno, y es lo único que no te puede comprar hoy.',
        'La furosemida trabaja desde adentro del tubo del riñón. Para llegar ahí necesita un transportador. Los antiinflamatorios se lo ocupan. Además retienen sal. En personas mayores que ya tomaban diuréticos, usarlos **duplicó el riesgo de hospitalizarse** por insuficiencia cardíaca [3]. No es una molestia menor que se compensa con otra pastilla.',
        'Le ofreces hielo, reposo y acetaminofén en la dosis que corresponda a su peso y a su hígado. Si en dos días no camina mejor, consulta. La misma respuesta sirve para la gota. La furosemida puede subir el ácido úrico, y a veces duele un dedo del pie. Eso no obliga a dejarla, pero **tampoco se trata con antiinflamatorios** [3]. Se llama al médico.',
        'Hay dos avisos más, raros los dos. El oído: zumbido o pérdida de audición, sobre todo con dosis altas por la vena, riñón enfermo o ciertos antibióticos como la gentamicina [3]. Y la piel. Una picazón terca que aparece meses después puede ser del medicamento, aunque parezca resequedad [6]. Pregunta siempre cuándo empezó la pastilla y cuándo empezó la rasquiña.',
        '¿Y quien dice ser alérgico a las sulfas? Haber reaccionado a un antibiótico de esa familia no prohíbe por sí solo la furosemida [3]. Se averigua qué pasó, se avisa y decide el médico.',
      ],
    },
    {
      titulo: 'La que pide para la boda',
      parrafos: [
        'Mientras buscas el hielo, entra una mujer joven. Tiene afán. «Me das diez de las que deshinchan. Es que el sábado se casa mi hermana y el vestido no me cierra». Silvio levanta la vista de su silla.',
        'No la regañas. Le preguntas si se le hinchan las piernas, si toma algo, si puede estar embarazada. Después le cuentas la verdad: esa pastilla no quita grasa. **Quita agua y potasio.** El peso regresa con el primer vaso.',
        'Existen casos publicados. Una enfermera de veintidós años tomó doscientos cincuenta miligramos diarios durante cuatro meses. Llegó con un potasio de 1,1, un valor que puede detener el corazón [7]. Otra mujer la usó a escondidas unos cinco años, para adelgazar. Tenía calcio depositado en los riñones [8].',
        'Le dices que no se la vas a vender y le explicas por qué. Luego haces algo que cuesta más. Le preguntas si esto le pasa seguido, si ya ha tomado otras cosas, cómo está comiendo. Baja la voz. «Desde los diecisiete», contesta. Se lleva el teléfono de una consulta de nutrición y salud mental, y no se lleva nada más.',
      ],
    },
    {
      titulo: 'Bajamar',
      parrafos: [
        'Vuelves con Silvio. Le mides la presión sentado: 118. De pie, al minuto: 96, y se agarra del mostrador. Su peso es el mismo desde hace dos meses y no tiene hinchazón. Con eso llamas a la médica.',
        'Le dices lo importante en orden. Se cayó anoche. Toma la segunda furosemida a las siete. Se marea al pararse y está en su peso seco. No le vendiste ibuprofeno. Ella pide pasar la segunda a las dos, hacer potasio, sodio y creatinina, y verlo en una semana. «Quizá ya le sobra una», añade. Al llegar al peso seco, lo que se busca es **la dosis más baja que lo mantenga** [2].',
        'Silvio borra con el pulgar el «cada 12 horas» de la caja. No se borra. Tú pegas encima un rótulo nuevo: «7 de la mañana. 2 de la tarde».',
        'A la semana volvió sin cojear. Se levantó una sola vez por noche. A la segunda semana la médica le quitó la de la tarde, con la condición de que se pesara todos los días. Cumple.',
        'Trajo un pargo envuelto en periódico. «En el mar uno no pelea con la marea», dijo. «Mira la tabla y sale a la hora que es. Eso era todo, ¿no?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'El mismo día, con otra hora',
      alt: 'La toma de las 7 de la mañana actúa hasta la 1 o las 3 de la tarde; la de las 2 de la tarde, hasta las 8 o las 10 de la noche; la de las 7 de la noche, hasta la 1 o las 3 de la madrugada.',
      hitos: [
        { cuando: '7 de la mañana', titulo: 'Primera toma', texto: 'Actúa hasta la 1 o las 3 de la tarde.', tono: 'bien' },
        { cuando: '2 de la tarde', titulo: 'Segunda toma, nueva', texto: 'Actúa hasta las 8 o las 10 de la noche. Después se duerme.', tono: 'bien' },
        { cuando: '7 de la noche', titulo: 'Segunda toma, antigua', texto: 'Actúa hasta la 1 o las 3 de la madrugada.', tono: 'alto' },
        { cuando: '3 de la madrugada', titulo: 'La caída', texto: 'Oscuridad, prisa y presión baja al pararse.', tono: 'alto' },
      ],
      nota: 'Las horas salen de sumar 6 a 8 horas de efecto a cada toma [1]. La hora final la acuerda la persona con quien formula.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánta furosemida entró al cuerpo',
      alt: 'En ayunas se absorbió el 75,6 % de la dosis y con desayuno el 43,2 %.',
      eje: 'Porcentaje de una dosis de 40 mg que llegó a la sangre',
      barras: [
        { etiqueta: 'En ayunas', valor: 75.6, rotulo: '75,6 %', tono: 'bien' },
        { etiqueta: 'Con desayuno', valor: 43.2, rotulo: '43,2 %', tono: 'alerta' },
      ],
      nota: 'Fueron ocho hombres sanos. Otro estudio encontró una diferencia menor [5]. Sirve para entender por qué conviene tomarla siempre igual, no para calcular dosis.',
      fuente: 'McCrindle y colaboradores, referencia 4.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: '«Dos veces al día» no quiere decir «cada doce horas»',
      texto: 'Con un diurético, la segunda toma va cuando se acaba la primera, y no cuando empieza la noche.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Alguien pide furosemida en el mostrador',
      alt: 'Se pregunta si tiene fórmula, para qué la quiere y si hay señales de alarma.',
      preguntas: [
        {
          pregunta: '¿Tiene una fórmula vigente a su nombre?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Revisar hora, comida, analgésicos y peso', tono: 'bien' },
            { cuando: 'No', hacer: 'No entregar. Preguntar para qué la quiere', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Para qué la quiere?',
          respuestas: [
            { cuando: 'Se le acabó y no consigue cita', hacer: 'Ayudar a renovar la fórmula hoy', tono: 'normal' },
            { cuando: 'Piernas hinchadas', hacer: 'Consulta. Hay que saber la causa', tono: 'alerta' },
            { cuando: 'Bajar de peso', hacer: 'Explicar el riesgo y ofrecer apoyo', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Hay ahogo, desmayo, palpitaciones o una sola pierna hinchada con dolor?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Urgencias', tono: 'alto' },
            { cuando: 'No', hacer: 'Cita pronta, con lo que averiguaste por escrito', tono: 'normal' },
          ],
        },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Furosemida, para tener a mano',
      alt: 'Resumen de dosis, horario, comida, analgésicos, controles, señales de exceso y de falta, y embarazo.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Dosis de inicio', '20 a 40 mg, una o dos veces al día [2]'],
        ['Primera toma', 'Al levantarse'],
        ['Segunda toma, si la hay', 'Después del almuerzo, salvo otra indicación'],
        ['Comida', 'Siempre de la misma manera'],
        ['Para el dolor', 'Sin ibuprofeno, naproxeno ni diclofenaco [3]'],
        ['Se controla', 'Peso diario, presión al pararse, sodio, potasio y creatinina'],
        ['Puede sobrar', 'Mareo, calambres, sed, peso que sigue bajando'],
        ['Puede faltar', 'Peso que sube, ahogo, otra almohada'],
        ['Se consulta', 'Zumbido en los oídos, picazón terca, ampollas, dedo del pie inflamado'],
        ['Embarazo y lactancia', 'Decisión médica. Puede reducir la leche [3]'],
      ],
      nota: 'Las presentaciones vigentes en Colombia se confirman en la consulta de registros del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer trabaja de noche. Se levanta a las tres de la tarde y se acuesta a las siete de la mañana. Le formularon una sola furosemida al día, «en la mañana». ¿Qué le propones?',
      opciones: [
        { texto: 'Que la tome a las siete de la mañana, como dice la fórmula.', correcta: false, retro: 'A esa hora se acuesta. Pasaría las seis u ocho horas de sueño yendo al baño.' },
        { texto: 'Que la tome al levantarse, y lo confirmas con su médico.', correcta: true, retro: 'Eso es. «En la mañana» quería decir al empezar el día, y el de ella empieza a las tres de la tarde.' },
        { texto: 'Que la tome en mitad del turno, para repartir mejor el efecto.', correcta: false, retro: 'Podría ser incómodo en el trabajo, y el final del efecto quedaría cerca de la hora de dormir.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un hombre con furosemida tiene un dedo del pie rojo y muy doloroso. Pide diclofenaco: «El año pasado me quitó la gota en dos días». ¿Qué haces?',
      opciones: [
        { texto: 'Se lo vendes solo por dos días, porque es poco tiempo.', correcta: false, retro: 'Bastan pocos días para que retenga líquido y la furosemida pierda efecto.' },
        { texto: 'Le dices que deje la furosemida, porque le causó la gota.', correcta: false, retro: 'Puede haber contribuido, pero la gota no obliga a suspenderla. Dejarla lo puede llenar de líquido.' },
        { texto: 'No se lo vendes y llamas al médico para buscar otra opción.', correcta: true, retro: 'Correcto. La furosemida sigue y el antiinflamatorio se evita [3]. Hay otras opciones, y las escoge el médico según su riñón.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Interacciones de la furosemida', texto: 'Abre la monografía y busca los antiinflamatorios y los aminoglucósidos. Lee por qué se cruzan.', boton: 'Ver furosemida', ruta: '/vademecum/furosemida' },
    { titulo: 'Practica la entrevista', texto: 'Mide con un examen corto qué tan bien preguntas, explicas y remites desde el mostrador.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La señora que no la toma los jueves',
    enunciado: 'Una mujer de setenta y un años toma furosemida de 40 mg a las seis de la mañana. Los jueves viaja dos horas en bus para su terapia y ese día no la toma. Los viernes amanece con un kilo de más y toma dos «para emparejar». Los sábados se marea.',
    pasos: [
      { titulo: 'Dibuja su semana', accion: 'Jueves cero, viernes doble, sábado mareo.', porque: 'El mareo no es un misterio: es la dosis doble del día anterior.' },
      { titulo: 'Busca la razón', accion: 'No es olvido. Es que el bus no tiene baño.', porque: 'Un consejo que no resuelve lo del bus no lo va a seguir.' },
      { titulo: 'Haz la cuenta', accion: 'Si vuelve a la una y la toma a esa hora, el efecto acaba entre las siete y las nueve de la noche.', porque: 'Dura de 6 a 8 horas [1]. Cabe entre el regreso y la hora de dormir.' },
      { titulo: 'Quita la dosis doble', accion: 'Nunca dos juntas para compensar. Si un día no la toma, sigue al otro con la de siempre.', porque: 'El exceso baja la presión y el potasio, y a su edad eso es una caída.' },
      { titulo: 'Acuérdalo y escríbelo', accion: 'Llamas a su médico y le propones ese cambio solo para los jueves.', porque: 'Es un arreglo pequeño, pero debe saberlo quien lee sus exámenes.' },
    ],
    conclusion: 'El médico acepta. En la caja queda: «Todos los días a las 6. Jueves, a la 1. Nunca doble». Desaparece el mareo de los sábados.',
  },
  practica: {
    titulo: 'Cinco preguntas en la fila',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Es sábado y hay fila. Cinco personas toman, o quieren tomar, furosemida. **Una:** «¿La puedo tomar con el tinto y el pan? Unos días lo hago y otros no». **Dos:** «Me zumban los oídos desde que me pusieron gentamicina en la clínica. También me ponían esta». **Tres:** «Me pica todo desde abril. La empecé en enero». **Cuatro:** «Dame una tira para mi hija, está haciendo dieta». **Cinco:** «Me dieron 40 a las ocho de la mañana y 40 a las ocho de la noche. No duermo».',
    preguntas: ['¿A quién le das una respuesta completa hoy?', '¿Quiénes necesitan que llames al médico?', '¿A quién le dices que no, y cómo?'],
    pistas: ['Una sola pregunta es de costumbre.', 'Busca el oído, la piel y la noche.', 'Quien pide no es quien la va a tomar.'],
    solucion: [
      'A la primera: con o sin comida, pero siempre igual. En ayunas entra mejor. Y que siga pesándose.',
      'La segunda necesita valoración pronta. La gentamicina y la furosemida juntas pueden dañar el oído [3].',
      'La tercera también consulta. Que diga las dos fechas, enero y abril, y muestre la piel. No le cambies la crema otra vez.',
      'A la cuarta le dices que no. Le explicas que no quita grasa y que puede bajar el potasio. Le propones que venga la hija, sin prometerle la pastilla.',
      'Con la quinta llamas para proponer que la segunda sea después del almuerzo. Le preguntas además cuántas almohadas usa.',
    ],
  },
  caso: {
    titulo: 'La semana de la cosecha',
    objetivo: [1, 3],
    contexto: 'Un hombre de sesenta y ocho años toma furosemida de 40 mg, dos veces al día. Lleva una semana trabajando al sol, con mucho sudor. Su peso de siempre es 74 kilos. Hoy pesa 70,8. Tiene calambres, la boca seca y ayer «se le fue la luz» al levantarse del suelo. No tiene hinchazón ni ahogo. Cree que está muy bien: «Nunca había estado tan deshinchado». Tiene en la mano las dos pastillas de hoy.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Lo felicitas, le recomiendas suero oral y que siga igual.', correcta: false, retro: 'Ya pasó de largo su peso seco. Suero y dos pastillas al día es achicar y llenar el bote al mismo tiempo.' },
      { texto: 'Le pides que no tome esas dos todavía y contactas al médico ya.', correcta: true, retro: 'Correcto. Bajó más de tres kilos por debajo de su peso y casi se desmaya. Necesita valoración hoy, con potasio, sodio y creatinina. Si no hay quién responda, urgencias.' },
      { texto: 'Le dices que tome solo una hoy y otra mañana, y que venga el lunes.', correcta: false, retro: 'Es ajustar la dosis sin saber cómo están el potasio y el riñón. Con un casi desmayo no se espera al lunes.' },
      { texto: 'Le ofreces un suplemento de potasio para los calambres.', correcta: false, retro: 'No sabes si el potasio está bajo o alto. Si toma otros medicamentos del corazón, podría hacerle daño.' },
    ],
  },
  errores: [
    { error: 'Escribir «cada 12 horas» en la caja de un diurético.', correccion: 'Se escriben las horas: al levantarse y después del almuerzo.' },
    { error: 'Vender ibuprofeno «por dos días» a quien toma furosemida.', correccion: 'Le quita efecto y retiene sal. En mayores se asoció con el doble de hospitalizaciones [3].' },
    { error: 'Tomar dos juntas para reponer la que faltó.', correccion: 'Se sigue con la dosis habitual y se revisa el peso.' },
    { error: 'Celebrar un peso cada vez más bajo.', correccion: 'Por debajo del peso seco ya no se pierde edema. Se pierde el líquido que hace falta.' },
    { error: 'Entregarla sin fórmula para «deshinchar» o adelgazar.', correccion: 'No quita grasa y ha causado potasios extremos en personas jóvenes [7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'La primera toma es a las 8 de la mañana. ¿A qué hora se acaba su efecto?', respuesta: 'Entre las 2 y las 4 de la tarde. Por ahí puede ir la segunda, si la hay.' },
    { objetivo: 2, pregunta: '¿Se toma en ayunas o con comida?', respuesta: 'En ayunas entra mejor. Lo más importante es que todos los días sea igual.' },
    { objetivo: 3, pregunta: '¿Qué tres cosas miras para saber si le sobra?', respuesta: 'El peso comparado con su peso seco, la presión al ponerse de pie y los síntomas: mareo, calambres, sed.' },
    { objetivo: 3, pregunta: 'La picazón empezó tres meses después de la furosemida. ¿La descartas como causa?', respuesta: 'No. Puede aparecer meses después. Se consulta con las dos fechas anotadas.' },
    { objetivo: 4, pregunta: '¿Qué pierde quien la usa para adelgazar?', respuesta: 'Agua, sodio y potasio. La grasa no cambia, y el corazón puede fallar.' },
  ],
  resumen: [
    'El efecto dura de 6 a 8 horas. Con esa cuenta se escoge la hora.',
    'Si hay segunda toma, va después del almuerzo, salvo que el médico tenga una razón.',
    'Siempre de la misma manera con la comida, y sin antiinflamatorios.',
    'Mareo al pararse, calambres o peso por debajo del seco: puede sobrar.',
    'No se entrega para adelgazar. Se explica y se ofrece ayuda.',
  ],
  referencias: [NASSAR, DUGGAN, WU, MCCRINDLE, HAMMARLUND, JOHNSEN, RUISZ, SABLON],
  keywords: ['furosemida 40 mg', 'furosemida a qué hora tomar', 'furosemida cada 12 horas', 'furosemida con comida', 'furosemida ibuprofeno', 'furosemida para adelgazar', 'furosemida potasio bajo', 'furosemida orinar de noche', 'furosemida ficha'],
};
