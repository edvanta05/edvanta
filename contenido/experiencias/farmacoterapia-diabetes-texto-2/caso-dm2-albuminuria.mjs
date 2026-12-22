/**
 * Fuentes abiertas el 22-dic-2026 en PubMed Central, en texto completo (las partes que se citan):
 * Sourij 2026 (guía austriaca de riñón y diabetes, en alemán), de Boer 2022 (consenso ADA-KDIGO),
 * Davies 2027 (consenso ADA-EASD de 2026), Clodi 2026 (guía austriaca de tratamiento, en alemán)
 * Saely 2026 (guía austriaca de presión, en alemán) y Patel 2026 (el caso de la figura del glomérulo). De Wan 2021 se leyó la figura y su leyenda.
 * No se pudieron abrir los Standards of Care de la ADA 2026 ni la guía KDIGO 2024 completa.
 *
 * Donde las fuentes no dicen lo mismo:
 * - Finerenona: de Boer 2022 la suma al «pril» o «sartán» en dosis máxima; Sourij 2026 pide además
 *   al menos 4 semanas de inhibidor de SGLT2; el consenso de 2026 admite combinar antes si hay
 *   varios órganos enfermos. La clase la deja como tercer paso.
 * - LDL: Sourij pide menos de 55 mg/dL con albuminuria. El consenso ADA-EASD agrega otro
 *   medicamento si sigue en 70 o más con la estatina a dosis máxima tolerada.
 * - Orden y separación entre inicios: ninguna fuente leída fija un calendario. Ir de a uno se
 *   presenta como criterio práctico, igual que en el caso de la unidad 2.
 *
 * Cálculos con CKD-EPI 2021 (142 × min(Cr/κ,1)^α × max(Cr/κ,1)^-1,200 × 0,9938^edad × 1,012 mujer):
 *   Baltasar, hombre, 58 años, creatinina 1,2 mg/dL: 70.
 *   Amanda, mujer, 54 años, creatinina 0,9 mg/dL: 76.
 *   IMC de Baltasar: 92 / 1,70² = 31,8. HbA1c 8,6 menos meta 7 = 1,6 puntos.
 * Baltasar y Amanda son inventados.
 */
export default {
  titulo: 'Caso: evaluación inicial de una persona con DM2 recién diagnosticada y albuminuria',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Con esta clase cierras la primera unidad, y la vas a cerrar trabajando. Hay una persona, una carpeta con exámenes y una consulta médica dentro de dos días. Lo que ya sabes de diagnóstico, de metas y de tratamiento se junta aquí. Ten a la mano una hoja: al final habrás escrito un mensaje de cinco líneas para el médico.' },
  objetivo: 'El objetivo de esta clase es que sepas revisar a una persona recién diagnosticada, confirmar si su riñón está enfermo y proponer un plan en orden de importancia.',
  gancho: {
    titulo: 'El asterisco de la segunda página',
    texto: 'El laboratorio imprimió dos páginas. En la primera, todo el mundo vio la glucosa. En la segunda, casi al final, hay un asterisco pequeño junto a una palabra que don Baltasar no conocía: albúmina. Él tiene 58 años, es árbitro de fútbol aficionado en Tunja y hace una semana supo que tiene diabetes tipo 2. Te pasa la hoja y dice: «El doctor me habló del azúcar. De esto no me dijo nada. ¿Es grave?». Antes de contestar, tú le haces otra pregunta: ¿qué hizo el día anterior al examen?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional de bata blanca le toma la presión en el brazo a un hombre sentado frente a ella.',
      pie: 'En una primera evaluación la presión pesa tanto como la glucosa. Se toma con la persona sentada, tranquila y con el brazo apoyado.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/nodulos-de-diabetes-en-glomerulo.webp', ancho: 1400, alto: 1044,
      alt: 'Un filtro del riñón al microscopio, teñido de rosado y morado. Dos flechas negras señalan bolas rosadas y lisas.',
      pie: 'Un glomérulo, uno de los filtros del riñón, al microscopio. Las flechas señalan nódulos: bolas de material rosado que aparecen con la diabetes y ocupan el lugar de los vasos. Es de una mujer de 56 años que, además de diabetes, tenía otras dos enfermedades del riñón. Por eso una caída rápida o sangre en la orina obligan a buscar más.',
      credito: { fuente: 'Patel R, Patel Y, Sakhamuri S, et al. Cureus. 2026;18(9):e116188, figura 3', url: 'https://doi.org/10.7759/cureus.116188', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/retina-con-cuatro-lesiones.webp', ancho: 693, alto: 459,
      alt: 'Fotografía del fondo de un ojo con cuatro lesiones señaladas con sus nombres en inglés.',
      pie: 'El fondo del ojo, con cuatro huellas de la diabetes. MA es un microaneurisma, una bolita en un vaso muy fino. HE es una hemorragia. Los exudados blandos parecen algodón y los duros son amarillos y brillantes. Una foto así no dice cuánto ve la persona. Dice que hay que cuidarla antes de que deje de ver.',
      credito: { fuente: 'Wan C, Chen Y, Li H, et al. Dis Markers. 2021;2021:6482665, figura 1', url: 'https://doi.org/10.1155/2021/6482665', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'La creatinina de don Baltasar salió normal según el laboratorio. ¿Alcanza para decir que el riñón está sano?',
      respuesta: 'No. La creatinina habla de cuánto filtra. La albúmina en la orina avisa si el filtro está dañado, y eso puede pasar cuando la filtración todavía se ve bien.',
    },
    {
      pregunta: '¿Por qué revisarle los ojos y los pies a alguien que supo de su diabetes hace una semana?',
      respuesta: 'Porque el diagnóstico es nuevo, y la enfermedad quizá no. La diabetes tipo 2 puede llevar años callada, y algunas personas ya tienen daño el primer día.',
    },
  ],
  objetivos: [
    'Reconocer qué exámenes y qué preguntas no pueden faltar en la primera evaluación.',
    'Decidir si una albuminuria está confirmada o si hay que repetir la prueba.',
    'Clasificar el estado del riñón con la filtración y la albúmina.',
    'Proponer un plan de tratamiento en orden de importancia y con su seguimiento.',
    'Identificar las señales que piden remitir a nefrología o buscar otra causa.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Relación albúmina-creatinina (RAC)', definicion: 'Cuánta albúmina hay en la orina por cada gramo de creatinina. Lo normal es menos de 30 mg/g [1]. Sirve una muestra suelta, mejor la primera de la mañana.' },
    { icono: 'Gauge', termino: 'Tasa de filtración (TFG)', definicion: 'Cuánta sangre limpia el riñón por minuto. Se calcula con la creatinina, la edad y el sexo, con la ecuación CKD-EPI de 2021 [2].' },
    { icono: 'Layers', termino: 'Categorías A1, A2 y A3', definicion: 'La albúmina en tres escalones: menos de 30, de 30 a 299, y 300 o más. Ya no se habla de microalbuminuria [1].' },
    { icono: 'CalendarClock', termino: 'Enfermedad renal crónica', definicion: 'Albúmina de 30 mg/g o más, o filtración menor de 60, cuando se mantiene al menos tres meses [2].' },
    { icono: 'Lock', termino: '«Pril» o «sartán»', definicion: 'Dos familias para la presión que también cuidan el filtro del riñón, como enalapril y losartán. Se usa una, nunca las dos juntas [1,2].' },
  ],
  mapa: {
    centro: 'Primera evaluación de don Baltasar',
    ramas: [
      { titulo: 'Mirar', icono: 'Search', nodos: ['Presión y peso', 'Pies y ojos', 'Todo lo que toma'] },
      { titulo: 'Medir', icono: 'TestTube', nodos: ['Creatinina y potasio', 'Albúmina en orina', 'Colesterol'] },
      { titulo: 'Confirmar', icono: 'Repeat', nodos: ['Repetir en 3 a 6 meses', 'Sin ejercicio ni fiebre'] },
      { titulo: 'Proteger', icono: 'ShieldCheck', nodos: ['«Pril» o «sartán»', 'Inhibidor de SGLT2', 'Estatina'] },
      { titulo: 'Bajar la glucosa', icono: 'Target', nodos: ['Metformina', 'Hábitos', 'Meta acordada'] },
      { titulo: 'Seguir', icono: 'LineChart', nodos: ['Creatinina y potasio', 'Glicosilada a los 3 meses'] },
    ],
  },
  secciones: [
    {
      titulo: 'La carpeta completa',
      parrafos: [
        'Pongamos todo sobre la mesa. Glicosilada de 8,6 %, repetida y confirmada. Presión de 150 sobre 94, parecida a la que anota en casa. Pesa 92 kilos y mide 1,70: tiene obesidad. El colesterol LDL está en 138. La creatinina es de 1,2 y el potasio de 4,4. Y al final, el asterisco: **214 miligramos de albúmina por gramo de creatinina**. Lo normal es menos de 30 [1].',
        'Ahora, lo que no está en la carpeta. ¿Qué toma? Amlodipino de 5 miligramos, desde hace dos años. ¿Algo más? «Nada más». ¿Y para las rodillas, después de pitar dos partidos? «Ah, eso sí. Naproxeno, los domingos». **Ahí está la mitad del trabajo del farmacéutico**: en la pregunta que se hace dos veces.',
        'Falta averiguar algo más. Los ojos y los pies no se los han mirado. El consenso de 2026 pide buscar esas complicaciones **desde el diagnóstico**, igual que las del riñón y las del corazón [3]. ¿Por qué tan pronto? Porque el papel dice «una semana», pero el azúcar puede llevar años alta.',
      ],
    },
    {
      titulo: '¿Es el riñón o fue el partido?',
      parrafos: [
        'Vuelve la pregunta del comienzo. ¿Qué hizo don Baltasar el día anterior? Pitó dos partidos, bajo el sol, y tomó poca agua. El examen fue el lunes a las siete.',
        'Eso importa mucho. La albúmina puede subir por un rato **sin que el riñón esté enfermo**. Pasa después de un ejercicio fuerte, con fiebre, con una infección urinaria, durante la menstruación, con la presión muy alta o si el corazón está fallando [1].',
        'Por eso un solo resultado no hace un diagnóstico. Se busca que **dos muestras coincidan**, tomadas con tres a seis meses de diferencia. Si una sale alta y la otra normal, una tercera desempata [1].',
        '¿Qué le dices entonces? Ni «es grave» ni «no es nada». Algo así: «Este examen nos avisó de algo que hay que revisar. Lo repetimos, esta vez sin partido el día antes, y ahí sabremos si es el riñón». Es la verdad, y se entiende.',
        'Tres meses después descansó el fin de semana, llevó la primera orina de la mañana y el resultado fue **148**. Bajó, y sigue alto. Ya no fue el partido.',
      ],
    },
    {
      titulo: 'Ponerle nombre a lo que tiene',
      parrafos: [
        'Vamos con la creatinina. La hoja dice 1,2, sin asterisco. Pásala por la ecuación, con 58 años y sexo masculino. Da una **filtración de 70**. No es la de un muchacho, pero está por encima de 60.',
        'Si miras solo ese número, el riñón está bien. Si miras los dos, no. Con albúmina de 148 sostenida en el tiempo, hay **enfermedad renal crónica**, aunque la filtración siga bien [2]. En la clasificación queda en la categoría A2, la del medio [1].',
        '¿Y seguro es por la diabetes? Casi siempre se asume, y casi siempre vale la pena dudar un minuto. Hay pistas que apuntan a otra causa: **sangre en la orina**, una albúmina que se dispara en poco tiempo o una filtración que cae 5 puntos o más en un año [1]. Don Baltasar no tiene ninguna.',
        'Tampoco necesita nefrólogo por ahora. Se remite si la albúmina llega a 300, si la filtración baja de 45 con albúmina en la orina, o si aparecen esas pistas raras [1]. Anótalo en tu ficha. **Saber cuándo se remite también es un plan.**',
      ],
    },
    {
      titulo: 'Qué no podía esperar tres meses',
      parrafos: [
        'Aquí hay una trampa. Confirmar tomó tres meses. ¿Se quedaron todos con los brazos cruzados? No. La presión, la glucosa y el colesterol **ya tenían su propio motivo** para tratarse desde el primer día.',
        'Empecemos por la presión. El amlodipino la baja, pero con albúmina en la orina se prefiere un «pril» o un «sartán», que además protegen el filtro. Se sube hasta la dosis más alta que tolere [2]. La meta es menos de 130 sobre 80 [1,3]. Ninguna de las dos familias se usa en el embarazo [5]. El médico agregó losartán.',
        'Sigue la glucosa. Con 8,6 % y una meta de 7, le sobran 1,6 puntos. Es la distancia en que conviene empezar **con dos medicamentos** [4]. Uno es la metformina, que con filtración de 70 no tiene problema. ¿Y el otro? El que hace doble trabajo: un **inhibidor de SGLT2**. Baja la glucosa y, si el riñón está enfermo, lo protege [2,3].',
        'Queda el colesterol. Tiene más de 40 años y diabetes: eso ya justifica una **estatina** [2]. No hace falta esperar a que le duela el pecho.',
        '¿Todo el mismo día? Ninguna guía de las que leímos fija un calendario. Lo práctico es ir por partes. Si la presión baja de más o aparece un mareo, así se sabe a quién culpar.',
      ],
    },
    {
      titulo: 'Lo que se vigila, y lo que se guarda para después',
      parrafos: [
        'Un plan sin controles es un deseo. Con el losartán hay que mirar **creatinina y potasio** en las primeras semanas. Con el inhibidor de SGLT2, la filtración puede bajar un poco al comienzo. Es reversible y por lo general no obliga a suspender [2].',
        'También se habla de lo cotidiano. Aseo genital, por el riesgo de hongos. Pausar el inhibidor de SGLT2 si vomita, deja de comer o lo van a operar, y llamar [3]. En su caso hay un punto más: los domingos de sol, **agua**. Un árbitro deshidratado con losartán y ese medicamento se puede marear en plena cancha.',
        '¿Y el naproxeno? Se va. Los antiinflamatorios pueden dañar un riñón que ya da señales [1]. Pero no basta con prohibir. Si le quitas el alivio y no ofreces nada, lo volverá a comprar. Pídele al médico una opción para esas rodillas.',
        'Hay una carta que se guarda: la **finerenona**. Si la albúmina sigue alta con el losartán y el inhibidor de SGLT2, y el potasio está normal, puede entrar [1]. La semaglutida es otra posibilidad, por el peso y por el riñón [3]. Hoy no toca. Hoy se anota.',
      ],
    },
    {
      titulo: 'Cinco líneas para el médico',
      parrafos: [
        'Llegó el momento de escribir. Un buen mensaje empieza por **lo que más cambia la vida de la persona**, no por el orden de los exámenes. Este fue el de don Baltasar, el día del segundo resultado:',
        '«Paciente de 58 años con diabetes tipo 2 de reciente diagnóstico. Albúmina en orina de 214 y luego 148, con tres meses de diferencia; filtración de 70. Cumple criterios de enfermedad renal crónica. Toma losartán de 50, amlodipino, metformina, empagliflozina y atorvastatina. Presión de 136 sobre 84. Sugiero valorar aumento del losartán, con control de creatinina y potasio. Tomaba naproxeno los domingos; lo suspendió. Falta el examen de ojos».',
        '¿Viste qué no dice? No dice «hay que». No regaña ni da clases. Pone los datos, propone una sola cosa y deja claro qué falta. **El médico lo leyó en medio minuto** y subió la dosis.',
        'A don Baltasar le quedó sonando algo. «¿Entonces sí era grave?». Era importante, que es distinto. Con presión controlada, buen tratamiento y revisión cada año, muchas personas con esa albúmina nunca llegan a diálisis. En una guía europea se calcula que llegan **cerca de 2 de cada 10** en veinte años, si nadie interviene [1]. El asterisco se vio a tiempo. Eso era lo que había que contarle.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'La carpeta de don Baltasar, leída',
      alt: 'La presión, la glucosa y el colesterol están fuera de meta; la creatinina parece normal y la albúmina está alta.',
      columnas: ['Dato', 'Resultado', 'Qué significa', 'Qué se hace'],
      filas: [
        ['Glicosilada', '8,6 %', 'A 1,6 puntos de una meta de 7 %', 'Hábitos y dos medicamentos [4]'],
        ['Presión', '150/94', 'Alta, también en casa', '«Pril» o «sartán»; meta <130/80 [1]'],
        ['Albúmina en orina', '214 mg/g', 'Alta, sin confirmar', 'Repetir sin ejercicio previo [1]'],
        ['Creatinina', '1,2 mg/dL', 'Filtración de 70', 'Leerla junto con la albúmina'],
        ['Potasio', '4,4 mmol/L', 'Normal', 'Punto de partida antes del losartán'],
        ['LDL', '138 mg/dL', 'Alto para su riesgo', 'Estatina [2]'],
        ['Ojos y pies', 'Sin revisar', 'No se sabe', 'Pedirlos ya [3]'],
        ['Naproxeno', 'Los domingos', 'Riesgo para el riñón', 'Buscar otra opción para la rodilla'],
      ],
      nota: 'Persona inventada. La filtración se calculó con la ecuación CKD-EPI de 2021.',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: '¿La albúmina alta es de verdad?',
      alt: 'Si había fiebre, ejercicio o infección se repite en condiciones normales; con dos muestras altas en tres a seis meses se confirma.',
      preguntas: [
        { pregunta: '¿Hubo ejercicio fuerte, fiebre, infección urinaria o menstruación?', respuestas: [
          { cuando: 'Sí', hacer: 'Esperar a que pase y tomar otra muestra.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Programar la segunda muestra.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿La segunda muestra, en tres a seis meses, también es de 30 mg/g o más?', respuestas: [
          { cuando: 'Sí', hacer: 'Albuminuria confirmada. Seguir.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Tercera muestra unas cuatro semanas después.', tono: 'normal' },
        ] },
        { pregunta: '¿Hay sangre en la orina, subida muy rápida o caída de la filtración?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir: puede ser otra enfermedad del riñón.', tono: 'alto' },
          { cuando: 'No', hacer: 'Tratar como enfermedad renal con diabetes y repetir cada año, o antes.', tono: 'bien' },
        ] },
      ],
      fuente: 'guía austriaca de riñón y diabetes de 2026 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Dos exámenes, una sola respuesta',
      texto: 'La creatinina dice cuánto filtra el riñón. La albúmina dice si el filtro está roto. Pide siempre los dos y léelos juntos.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Los primeros seis meses',
      alt: 'El primer día se tratan presión, glucosa y colesterol; a las pocas semanas se mira el potasio; a los tres meses se confirma la albúmina.',
      hitos: [
        { cuando: 'Semana 1', titulo: 'Empezar lo que no espera', texto: 'Losartán, metformina y estatina. Sale el naproxeno. Se piden ojos y pies.', tono: 'alerta' },
        { cuando: 'Primeras semanas', titulo: 'Mirar la seguridad', texto: 'Creatinina, potasio y presión. Si todo está estable, entra el inhibidor de SGLT2.', tono: 'normal' },
        { cuando: 'Mes 3', titulo: 'Confirmar y ajustar', texto: 'Segunda albúmina y nueva glicosilada. El médico sube el losartán.', tono: 'normal' },
        { cuando: 'Mes 6', titulo: 'Decidir si falta algo', texto: 'Si la albúmina sigue alta y el potasio está normal, se conversa sobre la finerenona.', tono: 'bien' },
      ],
      nota: 'Es el plan de este caso. El orden y los tiempos los define el médico con cada persona.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con diabetes tiene albúmina en orina de 65 mg/g. Ese día tenía ardor al orinar y fiebre. ¿Qué propones?',
      opciones: [
        { texto: 'Anotar que ya tiene enfermedad renal crónica.', correcta: false, retro: 'Es muy pronto. Con infección urinaria y fiebre la albúmina sube sola, y además falta la segunda muestra.' },
        { texto: 'Que consulte por la infección y repetir la albúmina después.', correcta: true, retro: 'Primero se atiende lo de hoy. La muestra se repite cuando esté bien, y se compara con otra dentro de tres a seis meses.' },
        { texto: 'Ignorar el dato, porque la fiebre lo explica todo.', correcta: false, retro: 'Puede explicarlo, pero no lo sabes. Si nadie lo repite, una enfermedad real puede quedar escondida.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Filtración de 82 y albúmina de 120 y de 135 mg/g, con cuatro meses entre las dos. ¿Cómo está ese riñón?',
      opciones: [
        { texto: 'Sano, porque la filtración pasa de 60.', correcta: false, retro: 'La filtración es buena, y aun así el filtro deja pasar albúmina. Es la mitad de la respuesta.' },
        { texto: 'No se puede saber hasta que baje la filtración.', correcta: false, retro: 'Esperar a eso es perder los años en que más se puede proteger.' },
        { texto: 'Con enfermedad renal crónica, categoría A2.', correcta: true, retro: 'Dos resultados altos con más de tres meses de diferencia bastan, aunque filtre bien.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Don Baltasar pregunta si puede esperar el segundo examen antes de empezar cualquier pastilla. ¿Qué le respondes?',
      opciones: [
        { texto: 'Que la presión y la glucosa ya necesitan tratamiento por sí mismas.', correcta: true, retro: 'La segunda albúmina confirma lo del riñón. Los otros problemas ya están confirmados y también le hacen daño.' },
        { texto: 'Que sí, porque sin diagnóstico renal no hay nada que tratar.', correcta: false, retro: 'Hay diabetes, hipertensión y colesterol alto. Tres meses sin tratarlos es tiempo perdido.' },
        { texto: 'Que mejor empiece todo hoy, incluida la finerenona.', correcta: false, retro: 'La finerenona entra si la albúmina persiste con el tratamiento de base. Adelantarla suma riesgo de potasio alto.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa el losartán', texto: 'Dosis, potasio, embarazo y con qué no se mezcla. Vas a necesitarlo para el mensaje al médico.', boton: 'Ver la monografía', ruta: '/vademecum/losartan' },
    { titulo: 'Sigue con un riñón más enfermo', texto: 'Don Baltasar filtra bien. En este caso clínico la filtración ya bajó, y las decisiones cambian.', boton: 'Abrir el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'De la carpeta al orden de prioridades',
    enunciado: 'Volvamos al primer día de don Baltasar, con la carpeta recién abierta y seis problemas a la vez. ¿Cómo se decide qué va primero?',
    pasos: [
      { titulo: 'Descartar lo urgente', accion: 'Preguntas por vómito, pérdida de peso sin buscarla, mucha sed y dolor en el pecho. No tiene nada de eso.', porque: 'Con cetonas o una pérdida de peso sin explicación, se remite ese mismo día. Puede que no sea tipo 2.' },
      { titulo: 'Quitar lo que daña', accion: 'Propones suspender el naproxeno y buscar otra salida para la rodilla.', porque: 'Es lo más rápido, no cuesta nada y le quita un riesgo al riñón desde hoy [1].' },
      { titulo: 'Tratar lo ya confirmado', accion: 'Presión, glucosa y colesterol: losartán, metformina y estatina, con un inhibidor de SGLT2 que entra pronto.', porque: 'Cada uno tiene su indicación, sin esperar el segundo examen de orina [2,4].' },
      { titulo: 'Completar lo que falta', accion: 'Pides examen de ojos y de pies, y la segunda albúmina a los tres meses, sin partido el día antes.', porque: 'Esas complicaciones se buscan desde el diagnóstico [3].' },
      { titulo: 'Poner fecha a los controles', accion: 'Creatinina y potasio en las primeras semanas. Glicosilada a los tres meses.', porque: 'Así se detecta temprano un potasio alto, y se sabe si el plan funciona.' },
    ],
    conclusion: 'El orden fue urgencias, daños evitables, lo confirmado, lo que falta y los controles. Te sirve para cualquier persona recién diagnosticada, aunque sus números sean otros.',
  },
  practica: {
    titulo: 'La carpeta de Amanda', objetivo: [1, 2, 3, 4],
    enunciado: 'Amanda tiene 54 años y una panadería. Le diagnosticaron diabetes tipo 2 hace un mes, con glicosilada de 7,2 %. Presión de 142 sobre 88 en varias tomas. Creatinina de 0,9, que con su edad da una filtración de 76. Albúmina en orina de 46 mg/g; ese día tenía la menstruación. No toma nada. No le han revisado los ojos.',
    preguntas: [
      '¿Tiene enfermedad renal crónica?',
      '¿Qué se le puede tratar desde ahora?',
      'Escribe tu mensaje para el médico en cinco líneas.',
    ],
    pistas: [
      'Mira qué pasaba el día del examen y cuántas muestras hay.',
      'Compara cada dato con su meta: glucosa, presión, colesterol. Uno de ellos ni siquiera aparece.',
      'Empieza por lo más importante y termina con lo que falta.',
    ],
    solucion: [
      '**Todavía no se sabe.** Hay una sola muestra, tomada durante la menstruación, que puede elevar la albúmina [1]. Se repite en otro momento del ciclo y se compara dentro de tres a seis meses.',
      '**La presión ya merece tratamiento.** Por la posible albuminuria se piensa en un «pril» o un «sartán». Antes hay que preguntar si puede quedar en embarazo, porque ahí están contraindicados [5]. La glicosilada está muy cerca de la meta: hábitos y metformina son un comienzo razonable.',
      '**Falta información.** No hay colesterol, no hay examen de ojos ni de pies.',
      '**Un mensaje posible:** «Amanda, 54 años, diabetes tipo 2 reciente, glicosilada de 7,2 %. Presión de 142 sobre 88 en varias tomas, sin tratamiento. Albúmina de 46 durante la menstruación; sugiero repetirla. Filtración de 76. Pendientes: colesterol, ojos, pies y potasio. ¿Considera iniciar tratamiento para la presión?».',
      'Si pensaste en el embarazo sin que nadie te lo recordara, vas muy bien. Es lo que más se olvida.',
    ],
  },
  caso: {
    titulo: 'Seis meses después', objetivo: [4, 5],
    contexto: 'Don Baltasar vuelve contento. Su albúmina bajó a 34 mg/g, la presión está en 124 sobre 76 y la glicosilada en 6,8 %. La filtración sigue en 69 y el potasio en 4,6. Toma losartán de 100 mg, amlodipino, metformina, empagliflozina y atorvastatina. No tiene mareos. «Ya estoy bien del riñón, ¿verdad? Entonces dejo el losartán y la empagliflozina».',
    pregunta: '¿Qué le propones?',
    opciones: [
      { texto: 'Suspender las dos, porque la albúmina ya casi es normal.', correcta: false, retro: 'Bajó gracias al tratamiento. Si se retira, lo más probable es que vuelva a subir la presión, y el riñón pierde su defensa.' },
      { texto: 'Agregar ya enalapril al losartán, para terminar de normalizarla.', correcta: false, retro: 'Un «pril» con un «sartán» suma riesgo de potasio alto y de daño agudo del riñón, sin más beneficio.' },
      { texto: 'Seguir igual, celebrar el resultado y programar los próximos controles.', correcta: true, retro: 'El plan funciona y lo tolera. Los números buenos son la razón para continuar, y la albúmina se sigue midiendo.' },
      { texto: 'Cambiar la empagliflozina por glibenclamida, que es más barata.', correcta: false, retro: 'Perdería la protección y ganaría riesgo de hipoglucemia. Si el problema es el costo, se conversa con el médico.' },
    ],
  },
  errores: [
    { error: 'Diagnosticar enfermedad renal con una sola albúmina alta.', correccion: 'Se necesitan dos muestras altas, con tres a seis meses de diferencia, y sin fiebre, infección ni ejercicio fuerte [1].' },
    { error: 'Mirar solo la creatinina.', correccion: 'El filtro puede estar dañado con la filtración normal. La albúmina se pide aparte [2].' },
    { error: 'Dejar todo quieto mientras se confirma.', correccion: 'Presión, glucosa y colesterol tienen sus propias razones para tratarse desde el primer día.' },
    { error: 'Dejar los ojos y los pies para cuando haya síntomas.', correccion: 'En la diabetes tipo 2 se revisan desde el diagnóstico [3].' },
    { error: 'Aceptar un «no tomo nada más» a la primera.', correccion: 'Pregunta por el dolor, la gripa y el gimnasio. El antiinflamatorio aparece casi siempre en la segunda respuesta.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Además de la glucosa, ¿qué se revisa al diagnosticar una diabetes tipo 2?', respuesta: 'Presión, peso, colesterol, creatinina, albúmina en orina, ojos, pies y síntomas del corazón. Y todo lo que toma, con o sin fórmula.' },
    { objetivo: 2, pregunta: '¿Cuántas muestras confirman una albuminuria?', respuesta: 'Dos altas dentro de tres a seis meses. Si no coinciden, una tercera desempata.' },
    { objetivo: 2, pregunta: 'Nombra tres cosas que suben la albúmina por un rato.', respuesta: 'Ejercicio fuerte, fiebre e infección urinaria. También la menstruación y la presión muy alta.' },
    { objetivo: 3, pregunta: 'Filtración de 70 y albúmina de 148 confirmada. ¿Hay enfermedad renal crónica?', respuesta: 'Sí. La albúmina sostenida basta, aunque la filtración pase de 60. Es categoría A2.' },
    { objetivo: 4, pregunta: '¿Qué se controla después de iniciar losartán?', respuesta: 'Creatinina y potasio en las primeras semanas, además de la presión.' },
    { objetivo: 4, pregunta: '¿Cuándo se piensa en la finerenona?', respuesta: 'Cuando la albúmina sigue alta a pesar del «pril» o «sartán» y del inhibidor de SGLT2, con potasio normal.' },
    { objetivo: 5, pregunta: '¿Qué señales obligan a buscar otra causa del daño renal?', respuesta: 'Sangre en la orina, albúmina que sube muy rápido o filtración que cae 5 puntos o más en un año.' },
  ],
  resumen: [
    'La primera evaluación incluye **riñón, ojos, pies, presión y colesterol**, no solo glucosa.',
    'Una albúmina alta **se repite**. Dos resultados altos en tres a seis meses la confirman.',
    'Con albúmina sostenida hay enfermedad renal crónica, **aunque la creatinina se vea normal**.',
    'Lo ya confirmado se trata desde el primer día: **«pril» o «sartán», metformina, inhibidor de SGLT2 y estatina**, por partes.',
    'Un buen mensaje al médico trae los datos, **una propuesta** y lo que falta.',
  ],
  referencias: [
    { cita: 'Sourij H, Aberer F, Antlanger M, Brix J, Cejka D, Clodi M, et al. Diabetische Nierenerkrankung (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):213-27.', url: 'https://doi.org/10.1007/s00508-025-02671-y' },
    { cita: 'de Boer IH, Khunti K, Sadusky T, Tuttle KR, Neumiller JJ, Rhee CM, et al. Diabetes management in chronic kidney disease: a consensus report by the American Diabetes Association (ADA) and Kidney Disease: Improving Global Outcomes (KDIGO). Diabetes Care. 2022;45(12):3075-90.', url: 'https://doi.org/10.2337/dci22-0027' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Clodi M, Abrahamian H, Aberer F, Bräuer A, Aydinkoc-Tuzcu K, Brath H, et al. Antihyperglykämische Therapie bei Diabetes mellitus Typ 2 (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):87-101.', url: 'https://doi.org/10.1007/s00508-026-02716-w' },
    { cita: 'Saely CH, Schernthaner GH, Brix JM, Klauser-Braun R, Zitt E, Drexel H, et al. Individualisierung der antihypertensiven Therapie bei Diabetes mellitus. Leitlinie der Österreichischen Diabetes Gesellschaft (Update 2026). Wien Klin Wochenschr. 2026;138(Suppl 4):186-95.', url: 'https://doi.org/10.1007/s00508-026-02719-7' },
  ],
  keywords: [
    'caso clínico de diabetes tipo 2', 'albuminuria', 'relación albúmina-creatinina', 'diabetes recién diagnosticada', 'enfermedad renal crónica y diabetes',
    'losartán y albuminuria', 'evaluación inicial de la diabetes', 'atención farmacéutica en diabetes',
  ],
};
