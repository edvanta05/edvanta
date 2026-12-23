/**
 * Clase 22. Ananías y las demás personas son ficticias.
 *
 * Texto completo: Awdishu 2025 (KDIGO 2024 para farmacéuticos), comentario de la ERBP a la guía AHA/ACC 2025, Giacona 2026, Brown 2026,
 *   Zeniodi 2026 y Faconti 2025.
 * Solo resumen: KDIGO 2021 de presión arterial, BPROAD, STOP-ACEi, CLICK, AMBER, comparación indirecta de finerenona y espironolactona,
 *   iSGLT2 en registro de 24 horas, CONFIDENCE y aprocitentán en enfermedad renal.
 * Los cortes de potasio y filtración de finerenona e iSGLT2 coinciden con los del Curso de Farmacoterapia de la Diabetes de este sitio.
 */
import { erbp, awdishu, giacona, zeniodi, kdigo, bproad, brown, stopAcei, click, faconti, aprocitentanErc, sglt2mapa, confidence, finerenonaTrh, amber } from './fuentes.mjs';

export default {
  titulo: 'HTA en enfermedad renal crónica y diabetes',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy vas a mirar el riñón como mira una red de pesca quien la teje: malla por malla. La presión y el azúcar la van abriendo en silencio. Con buenos medicamentos, y con los exámenes a tiempo, se puede cuidar por muchos años.' },
  objetivo: 'El objetivo de esta clase es que puedas acompañar el tratamiento de la presión en una persona con diabetes o con el riñón enfermo, y saber cuándo una creatinina o un potasio que suben piden calma y cuándo piden una llamada.',
  gancho: {
    titulo: 'El examen que asustó a la familia',
    texto: 'Ananías teje atarrayas en Tasajera. Tiene sesenta y tres años y diabetes desde hace doce. Hace tres semanas le subieron el enalapril. Hoy llega con su nieto y un examen subrayado en rojo: la creatinina pasó de 1,5 a 1,7. «Mi abuelo no se va a tomar más eso», dice el muchacho. «Le está dañando el riñón». La presión está en 146 sobre 82. Ananías no habla. Mira el papel como quien mira un hueco en la red.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan cajas de medicamentos con un lector y una tableta electrónica.',
      pie: 'Cada vez que se entrega un medicamento que toca el riñón hay una oportunidad de preguntar por el último examen.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/glomerulo-con-dos-nodulos-de-diabetes.webp', ancho: 1400, alto: 1044, credito: { fuente: 'Patel R, Patel Y, Sakhamuri S, et al. Cureus. 2026;18(9):e116188, figura 3', url: 'https://doi.org/10.7759/cureus.116188', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Un filtro del riñón visto al microscopio, redondo y teñido de rosado, con dos flechas que señalan dos bolitas lisas en su interior.',
      pie: 'Un glomérulo, el filtro del riñón, de una persona con diabetes. Las flechas señalan dos nódulos que van tapando el espacio por donde pasa la sangre. Esta persona tenía además otra enfermedad inflamatoria del riñón, así que no todo su daño se debía a la diabetes.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/arteriola-del-rinon-con-pared-gruesa.webp', ancho: 1400, alto: 1266, credito: { fuente: 'Patel R, Patel Y, Sakhamuri S, et al. Cureus. 2026;18(9):e116188, figura 4', url: 'https://doi.org/10.7759/cureus.116188', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Corte de riñón al microscopio con dos flechas que señalan arterias diminutas de pared gruesa y rosada.',
      pie: 'De la misma persona: arterias diminutas del riñón con la pared engrosada y lisa, señaladas por las flechas. Así las dejan los años de presión alta y diabetes. Una arteria así responde peor cuando la presión cambia de golpe.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si halas una atarraya llena con demasiada fuerza, ¿qué se rompe primero?',
      respuesta: 'La malla. En el riñón, la fuerza es la presión dentro del filtro, y lo que se escapa por el hueco es la albúmina.',
    },
    {
      pregunta: '¿Qué harías tú con el enalapril de Ananías al ver ese examen? Escribe tu respuesta y no la borres.',
      respuesta: 'Casi todos piensan en suspenderlo. Más adelante harás la cuenta y verás que no hace falta.',
    },
  ],
  objetivos: [
    'Explicar por qué la albúmina en la orina cambia el tratamiento.',
    'Comparar las metas de presión de las guías y decir de quién es cada una.',
    'Calcular el cambio de la creatinina y decidir si pide calma o una llamada.',
    'Escoger el siguiente fármaco según la filtración, el potasio y la albuminuria.',
  ],
  conceptos: [
    { icono: 'Activity', termino: 'Filtración glomerular', definicion: 'Cuánta sangre limpian los riñones por minuto. Se calcula a partir de la creatinina.' },
    { icono: 'Droplets', termino: 'Albuminuria', definicion: 'Albúmina que se escapa por la orina. Desde 30 mg por gramo de creatinina ya cuenta como señal de daño y de riesgo [1].' },
    { icono: 'ShieldCheck', termino: 'Bloqueo del sistema renina-angiotensina', definicion: 'Tratamiento con un inhibidor de la enzima convertidora o con un ARA-II. Nunca con los dos.' },
    { icono: 'FlaskConical', termino: 'iSGLT2', definicion: 'Familia de la dapagliflozina y la empagliflozina. Protege el riñón y, de paso, baja un poco la presión.' },
    { icono: 'Scale', termino: 'Finerenona', definicion: 'Bloquea la aldosterona, como la espironolactona, con otra estructura. Se estudió en diabetes con enfermedad renal [2].' },
  ],
  mapa: {
    centro: 'Cuidar la malla',
    ramas: [
      { titulo: 'Medir', icono: 'Search', nodos: ['Filtración', 'Albúmina en orina', 'Potasio'] },
      { titulo: 'Meta', icono: 'Target', nodos: ['Menos de 130/80', '120 si se tolera', 'Medida estandarizada'] },
      { titulo: 'Tratar', icono: 'Pill', nodos: ['IECA o ARA-II pleno', 'iSGLT2', 'Diurético según el riñón', 'Finerenona'] },
      { titulo: 'Vigilar', icono: 'CalendarClock', nodos: ['2 a 4 semanas', 'Creatinina: hasta 30 %', 'Potasio antes de suspender'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por donde se escapa la albúmina',
      parrafos: [
        '«Don Ananías, si la red está floja, ¿qué pasa?». «Se va el pescado chiquito». «¿Y si la hala con toda la fuerza?». Levanta la cara: «Se revienta el hilo». El riñón tiene un millón de redes diminutas. La diabetes afloja el tejido y la presión alta lo hala. Por esos huecos se escapa la **albúmina**, que debería quedarse en la sangre.',
        'Por eso el examen de orina vale tanto como el de sangre. La creatinina avisa tarde, cuando ya se perdieron muchas redes. La albúmina avisa antes, y también anuncia infartos y derrames [1]. La guía estadounidense de 2025 pide ese examen a todas las personas con hipertensión, no solo a quienes tienen diabetes [1].',
        'En la carpeta de Ananías está el dato: 380 miligramos de albúmina por gramo de creatinina, y una filtración de 48. Son números que obligan a escoger bien. Aquí no sirve igual cualquier antihipertensivo. Pídele que guarde ese papel de la orina junto al de la sangre, porque los dos se leen juntos.',
      ],
    },
    {
      titulo: 'Hasta dónde bajar',
      parrafos: [
        'La guía estadounidense pide menos de **130 sobre 80** en diabetes y en enfermedad renal, y anima a acercarse a 120 en quien tiene más riesgo [3]. La ESC busca entre 120 y 129, si se tolera [4]. KDIGO, el grupo mundial del riñón, pide una sistólica de menos de **120** [5]. Parece una discusión, y en buena parte es una diferencia de cómo se mide. Los 120 de KDIGO valen con medida estandarizada: reposo, silencio, brazalete correcto. Con una medida de rutina se acepta menos de 130 [2].',
        'En diabetes, la duda duró años. Un estudio chino con 12.821 personas ayudó mucho. Unas buscaron menos de 120 y otras, menos de 140. En cuatro años hubo un **21 % menos** de infartos, derrames, falla cardíaca y muertes del corazón en el primer grupo. El precio fue más mareo por presión baja y más potasio alto [6].',
        'Traducido al mostrador: la meta baja es buena si la persona la aguanta. Pregunta siempre por el mareo al levantarse de la hamaca. En diabetes, los nervios que sostienen la presión al ponerse de pie también se dañan, y la presión que se ve perfecta sentado puede caer de pie.',
      ],
    },
    {
      titulo: 'La cuenta que calmó al nieto',
      parrafos: [
        'Cuando hay albúmina en la orina, el primer fármaco es un inhibidor de la enzima convertidora o un ARA-II, en la **dosis más alta que se tolere** [2]. La guía estadounidense los prefiere también cuando la filtración está por debajo de 60 [7]. No es capricho. Abren la puerta de salida del filtro. La red deja de estar tan tensa y se escapa menos. Pero al bajar esa tensión, el riñón filtra un poquito menos al comienzo, y la creatinina sube. No es que se esté dañando. Es que dejó de trabajar a la fuerza.',
        '¿Cuánto se acepta? Saca la calculadora con el nieto. De 1,5 a 1,7 son 0,2 de más. Divides 0,2 entre 1,5 y da **13 %**. El límite para preocuparse es una subida de 30 % o más. Ahí se busca la causa: deshidratación, un diurético muy fuerte, antiinflamatorios o las arterias del riñón estrechas [2]. Trece está lejos de treinta.',
        'Con el potasio, la regla también va contra el instinto. Si sube, primero se tratan el potasio y su causa. Bajar o quitar el enalapril queda para cuando eso falla, o cuando la presión baja da síntomas [2]. ¿Y si el riñón ya está muy enfermo? En 411 personas con filtración por debajo de 30, suspenderlo no mejoró la función del riñón a los tres años [8]. Quienes lo siguieron tomando no quedaron peor.',
      ],
    },
    {
      titulo: 'El segundo y el tercero',
      parrafos: [
        'Con 146 de sistólica, a Ananías le falta camino. Antes de otra pastilla, mira el plato. En Tasajera el pescado se guarda con sal, y un riñón enfermo la bota mal. La guía estadounidense pide menos de 2.300 miligramos de sodio al día, más o menos una cucharadita de sal contando todo lo que ya viene salado [1]. Remojar el pescado y botar esa agua es un consejo que sí se puede cumplir.',
        'Luego vienen los fármacos. Se suma un calcioantagonista, que no molesta al riñón ni al potasio. O un diurético, que además saca la sal que un riñón enfermo guarda de más. ¿Cuál diurético? La respuesta cambió hace poco.',
        'Antes se decía que las tiazidas no servían con el riñón muy enfermo. Un estudio con 160 personas, con una filtración promedio de 23, mostró otra cosa. La **clortalidona** bajó 10 puntos la presión de 24 horas y redujo mucho la albúmina de la orina. A cambio, subieron más la creatinina y el azúcar, y bajó más el potasio [9]. Sirve, con laboratorio cerca. Si hay hinchazón, suele hacer falta un diurético de asa [10].',
        'Y si con tres no alcanza, piensa en resistencia de verdad. Es más frecuente cuando el riñón está enfermo. Lo que viste en la clase pasada vale igual aquí: primero la medida, la toma y la bolsa de los antiinflamatorios. El aprocitentán, uno de los fármacos nuevos, se miró en 147 personas con el riñón enfermo. En cuatro semanas bajó la presión y la albúmina, y también hinchó las piernas [11]. Falta saber si protege el riñón a la larga.',
      ],
    },
    {
      titulo: 'Dos que cuidan más de lo que bajan',
      parrafos: [
        'Hay dos familias que no se escogen por los puntos de presión. Los **iSGLT2** la bajan unos 5 puntos en 24 horas en personas con diabetes e hipertensión, con resultados desiguales entre estudios [12]. KDIGO los recomienda en diabetes con enfermedad renal cuando la filtración es de 20 o más [2]. Se dan por lo que protegen, y si alguien ya toma un diurético, puede marearse al empezar.',
        'La **finerenona** es la otra. Sumada al enalapril o a un ARA-II, redujo un 23 % los problemas graves del riñón y un 14 % los del corazón en personas con diabetes. El potasio alto apareció en 14 de cada cien, contra 7 con placebo [2]. Combinada con empagliflozina desde el inicio, bajó la albúmina cerca de un tercio más que cada una sola [13]. Todavía no se sabe si eso evita más diálisis.',
        '¿Entonces finerenona o espironolactona? Depende de lo que busques. En una comparación indirecta, con riñón enfermo y presión resistente, la espironolactona bajó más la presión: unos 11 puntos contra 7. Pero el potasio llegó a 5,5 o más en 64 de cada cien personas, contra 12 con finerenona [14]. Nunca van juntas. Con un fármaco que atrapa el potasio en el intestino, más gente logró seguir con la espironolactona [15].',
      ],
    },
    {
      titulo: 'La red remendada',
      parrafos: [
        'El nieto borró con el dedo la raya roja. «Entonces, ¿no se lo quito?». No. El potasio estaba en 4,8, que pide vigilancia y no alarma. Le revisaste la bolsa y salió un tarro de naproxeno para la espalda. Ese sí se fue, después de hablarlo con la médica. También salió un «salero dietético» hecho de potasio, que la familia le había comprado para cuidarlo.',
        'La médica dejó el enalapril, sumó amlodipino y dapagliflozina, y pidió creatinina y potasio en tres semanas. KDIGO aconseja mirarlos entre las dos y las cuatro semanas de cada cambio [2]. Tú agregaste una hoja con lo que debía hacer si le daba vómito o diarrea: llamar ese mismo día, porque varias de sus pastillas no se llevan bien con la deshidratación.',
        'A los tres meses tenía 128 sobre 76. La creatinina iba en 1,8, todavía dentro de lo esperado. La albúmina había bajado de 380 a 190. Trajo de regalo una atarraya chiquita, de adorno, con un remiendo de hilo azul. «Ese hueco ya estaba», te dijo. «Lo que uno hace es que no se abra más».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Qué le pasa al filtro',
      alt: 'Esquema de cómo la presión alta y la diabetes aumentan la tensión del filtro del riñón, dejan escapar albúmina y reducen la filtración.',
      origen: 'Presión alta y azúcar alta',
      nodos: [
        { icono: 'Gauge', titulo: 'Más tensión', efecto: 'La red se hala', texto: 'La sangre entra con fuerza al filtro.', tono: 'alerta' },
        { icono: 'Droplets', titulo: 'Se escapa albúmina', efecto: 'Primer aviso', texto: 'Se ve en la orina antes que en la sangre.', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: 'Se pierden filtros', efecto: 'Aviso tardío', texto: 'Sube la creatinina y baja la filtración.', tono: 'alto' },
      ],
      resultado: 'Bajar la presión y la albúmina frena el camino. No devuelve los filtros perdidos.',
      fuente: 'Elaborado con las referencias [1,2].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'La meta, según quién la escribe',
      alt: 'Tabla con las metas de presión en diabetes y enfermedad renal de AHA/ACC 2025, ESC 2024 y KDIGO, y la condición de cada una.',
      columnas: ['Guía', 'Sistólica', 'Condición'],
      filas: [
        ['AHA/ACC 2025', 'Menos de 130', 'Animar a menos de 120 si el riesgo es alto'],
        ['ESC 2024', '120 a 129', 'Si se tolera'],
        ['KDIGO', 'Menos de 120', 'Con medida estandarizada; si no, menos de 130'],
      ],
      nota: 'La de KDIGO no se aplica a niños ni a personas con trasplante de riñón. Fragilidad, mareo al pararse o corta expectativa de vida cambian la meta.',
      fuente: 'Elaborada con las referencias [2,3,4,5].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Subió la creatinina o el potasio',
      alt: 'Flujo para decidir qué hacer cuando la creatinina o el potasio suben después de empezar un inhibidor de la enzima convertidora o un ARA-II.',
      preguntas: [
        { pregunta: '¿La creatinina subió 30 % o más?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama hoy. Busca deshidratación, diurético o antiinflamatorio.', tono: 'alto' },
          { cuando: 'No', hacer: 'Es esperable. Sigue.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿El potasio pasó de 5,5?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama hoy. Desde 6, urgencias.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Hay sal de potasio, antiinflamatorio u otro que lo suba?', respuestas: [
          { cuando: 'Sí', hacer: 'Propón retirarlo y repetir el examen.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Continúa y pon fecha al próximo.', tono: 'bien' },
        ] },
      ],
      nota: 'Quitar el fármaco es la última salida, y la decide quien formula. Los cortes de 5,5 y 6 son los que ya usaste en la unidad tres.',
      fuente: 'Adaptado de la referencia [2].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Potasio de 5,5 o más, según el fármaco',
      alt: 'Gráfico de barras: 12 por ciento con finerenona, 35 por ciento con espironolactona más patiromer y 64 por ciento con espironolactona sola.',
      eje: 'Porcentaje de personas',
      barras: [
        { etiqueta: 'Finerenona', valor: 12, rotulo: '12 %', tono: 'bien' },
        { etiqueta: 'Espironolactona y patiromer', valor: 35, rotulo: '35 %', tono: 'alerta' },
        { etiqueta: 'Espironolactona', valor: 64, rotulo: '64 %', tono: 'alto' },
      ],
      nota: 'Comparación indirecta de dos estudios distintos, en personas con riñón enfermo y presión resistente. La espironolactona bajó más la presión.',
      fuente: 'Referencia [14].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Qué mirar antes de sumar cada uno',
      alt: 'Tabla con cinco familias de fármacos, cuándo ayudan en enfermedad renal y diabetes, y qué dato se revisa antes.',
      columnas: ['Fármaco', 'Ayuda más si', 'Mira antes'],
      filas: [
        ['IECA o ARA-II', 'Hay albuminuria', 'Potasio, creatinina, embarazo'],
        ['Calcioantagonista', 'Falta bajar presión', 'Hinchazón de pies'],
        ['Clortalidona', 'Retiene sal, aun con filtración baja', 'Potasio, sodio, azúcar'],
        ['iSGLT2', 'Diabetes o albuminuria', 'Filtración de 20 o más, diurético'],
        ['Finerenona', 'Diabetes con albuminuria', 'Potasio normal, filtración de 25 o más'],
      ],
      nota: 'La filtración de 25 es la que tuvieron las personas de los estudios de finerenona.',
      fuente: 'Elaborada con las referencias [2,9,10].',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'El salero que parece sano',
      texto: 'Los sustitutos de la sal hechos con potasio ayudan a muchas personas, pero no se recomiendan si el riñón está enfermo o si algún fármaco sube el potasio. Pregunta qué salero hay en la mesa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer con diabetes tiene 124 sobre 72, medida de rutina. Se siente bien y no se marea al pararse. Su hijo leyó que «debe estar en menos de 120». ¿Qué le dices?',
      opciones: [
        { texto: 'Que va bien: los 120 de KDIGO piden otra forma de medir', correcta: true, retro: 'Correcto. Con medida de rutina, 124 cumple la meta de todas las guías que viste.' },
        { texto: 'Que hay que sumar otro fármaco para llegar a 119', correcta: false, retro: 'Perseguir un número con otra forma de medir le sumaría mareo sin una razón clara.' },
        { texto: 'Que ese dato es falso y en diabetes basta con 140', correcta: false, retro: 'El dato existe y viene de KDIGO. Lo que falta es contarle la condición.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre empezó losartán hace tres semanas. La creatinina pasó de 1,0 a 1,4. Lleva dos días con diarrea. ¿Qué haces?',
      opciones: [
        { texto: 'Le explicas que esa subida es normal y que siga igual', correcta: false, retro: 'Haz la cuenta: 0,4 entre 1,0 es 40 %. Pasa del límite, y además está perdiendo líquido.' },
        { texto: 'Le dices que lo suspenda para siempre por su riñón', correcta: false, retro: 'Quizá haya que pausarlo unos días. Eso lo decide quien formula, y no es para siempre.' },
        { texto: 'Llamas hoy: subió 40 % y puede estar deshidratado', correcta: true, retro: 'Así es. Pasó del 30 % y ya tienes una causa probable. Hoy alguien tiene que valorarlo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'A una persona con diabetes, albuminuria y filtración de 52, que ya toma losartán pleno e iSGLT2, le quieren dar finerenona. ¿Qué dato falta para opinar?',
      opciones: [
        { texto: 'El colesterol de este mes, para calcular su riesgo', correcta: false, retro: 'Sirve para otras decisiones. No dice si puede empezar este fármaco sin peligro.' },
        { texto: 'El potasio de este mes, porque ella lo puede subir', correcta: true, retro: 'Eso es. Con filtración de 52, el potasio es la puerta de entrada. Luego se repite a las cuatro semanas.' },
        { texto: 'El peso de este mes, porque la dosis depende de él', correcta: false, retro: 'La dosis de finerenona se escoge por la filtración y se ajusta por el potasio.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Mira la finerenona de cerca',
      texto: 'Abre la monografía y busca con qué filtración se empieza en 10 y con cuál en 20 miligramos.',
      boton: 'Ver finerenona', ruta: '/vademecum/finerenona',
    },
    {
      titulo: 'Practica con un riñón enfermo',
      texto: 'Resuelve el caso de enfermedad renal crónica. Haz la cuenta de la creatinina antes de decidir.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Un potasio de 5,3 un viernes',
    enunciado: 'Nohemy, de 66 años, tiene diabetes, filtración de 40 y 520 mg por gramo de albúmina. Toma valsartán de 160 mg y clortalidona de 12,5. El viernes le entregan un potasio de 5,3; antes tenía 4,7. La creatinina no cambió. La presión está en 134 sobre 78. Usa un sustituto de la sal desde hace un mes. Una vecina le aconsejó dejar el valsartán.',
    pasos: [
      { titulo: 'Ubica el número', accion: 'Está por encima de 5 y por debajo de 5,5.', porque: 'No es urgencia si se siente bien, pero no puede esperar meses.' },
      { titulo: 'Busca de dónde salió', accion: 'Sustituto de la sal hecho con potasio, desde hace un mes.', porque: 'Coincide en el tiempo con la subida. Es lo primero que se retira.' },
      { titulo: 'Defiende el fármaco que protege', accion: 'Propones mantener el valsartán.', porque: 'Con 520 de albúmina es de los que más necesita, y KDIGO pide tratar el potasio antes de quitarlo.' },
      { titulo: 'Avisa y pon fecha', accion: 'Llamas a quien formula y piden otro potasio en una semana.', porque: 'Si vuelve a 4,7, ya se supo la causa. Si no, se piensa en otras medidas.' },
      { titulo: 'Deja señales de alarma', accion: 'Debilidad marcada, palpitaciones o desmayo: urgencias.', porque: 'El potasio alto afecta el corazón, y a veces avisa poco.' },
    ],
    conclusion: 'Un salero casi le cuesta su mejor medicamento. Antes de quitar lo que protege, busca lo que estorba.',
  },
  practica: {
    titulo: 'La cuenta de la parcelera', objetivo: [3, 4],
    enunciado: 'Leovigilda, de 58 años, cultiva cebolla en Aquitania. Tiene diabetes, filtración de 62 y 240 mg por gramo de albúmina. Hace cuatro semanas le subieron el losartán de 50 a 100. La creatinina pasó de 1,1 a 1,3. El potasio está en 4,6. Tiene 142 sobre 84 y no se marea. Toma metformina y ningún otro antihipertensivo. Viene decidida a volver a la dosis de 50.',
    preguntas: [
      'Calcula el cambio de la creatinina. ¿Pide calma o una llamada?',
      '¿Qué le explicas sobre la dosis de 100?',
      'Nombra dos fármacos que podrían seguir y el dato que mirarías antes de cada uno.',
    ],
    pistas: [
      'Resta, y divide entre el valor inicial.',
      'La albúmina de su orina es la razón de la dosis alta.',
      'Uno debe bajar presión y el otro, proteger el riñón.',
    ],
    solucion: [
      '0,2 dividido entre 1,1 da 18 %. Está por debajo de 30: pide calma y un control con fecha.',
      'Que con 240 de albúmina la dosis alta protege más el riñón. La creatinina subió un poco porque el filtro trabaja con menos tensión. Volver a 50 la dejaría con menos protección.',
      'Para la presión, amlodipino, mirando si se le hinchan los pies, o una tiazida, mirando sodio y potasio. Para el riñón, un iSGLT2, mirando que la filtración sea de 20 o más, como la suya. Los propone quien formula contigo.',
    ],
  },
  caso: {
    titulo: 'Dos que hacen lo mismo', objetivo: [4, 1],
    contexto: 'Olegario, de 67 años, tiene diabetes, filtración de 44, albuminuria de 610 y presión resistente. Toma ramipril, amlodipino, clortalidona y, desde hace un año, espironolactona de 25. Su potasio es de 4,9. Hoy trae una fórmula de otro especialista: finerenona de 10 mg. Nadie le dijo que dejara la espironolactona.',
    pregunta: '¿Cómo procedes?',
    opciones: [
      { texto: 'Entregas la finerenona, porque la albuminuria tan alta lo justifica', correcta: false, retro: 'La albuminuria la justifica, pero no encima de la espironolactona. Las dos bloquean lo mismo y el potasio ya está en 4,9.' },
      { texto: 'Le dices que deje la espironolactona hoy y empiece mañana la finerenona', correcta: false, retro: 'Ese cambio puede ser el correcto, pero no lo decides solo. Al quitar la espironolactona, la presión puede subir.' },
      { texto: 'No la entregas aún y avisas a los dos médicos que coinciden dos fármacos iguales', correcta: true, retro: 'Eso es. Alguien tiene que escoger una sola, según si importa más la presión o el riñón, y pedir un potasio pronto.' },
    ],
  },
  errores: [
    { error: 'Suspender el IECA o el ARA-II por cualquier subida de la creatinina.', correccion: 'Se investiga cuando sube 30 % o más. Menos que eso es esperable al empezar [2].' },
    { error: 'Quitar el fármaco protector apenas sube el potasio.', correccion: 'Primero se trata el potasio: revisar otros fármacos, la dieta y las sales [2].' },
    { error: 'Pensar que la clortalidona no hace nada con el riñón enfermo.', correccion: 'Con una filtración promedio de 23 bajó 10 puntos la presión de 24 horas [9]. Necesita laboratorio cercano.' },
    { error: 'Juntar finerenona con espironolactona para sumar protección.', correccion: 'Bloquean el mismo sitio. Juntas suman potasio y no hay estudios que lo justifiquen.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se pide albúmina en orina si la creatinina está normal?', respuesta: 'Porque la albúmina avisa antes. Cuando sube la creatinina ya se perdieron muchos filtros.' },
    { objetivo: 2, pregunta: '¿Qué condición acompaña la meta de menos de 120 de KDIGO?', respuesta: 'Que la presión se mida de forma estandarizada. Con medida de rutina se acepta menos de 130.' },
    { objetivo: 3, pregunta: 'La creatinina pasó de 2,0 a 2,3 después de subir el enalapril. ¿Cuánto es y qué haces?', respuesta: 'Es 15 %. Está dentro de lo esperado: se continúa y se controla con fecha, con un potasio al lado.' },
    { objetivo: 4, pregunta: '¿Qué gana y qué arriesga más la espironolactona frente a la finerenona en el riñón enfermo?', respuesta: 'Baja más la presión y sube mucho más el potasio. La comparación es indirecta.' },
    { objetivo: 1, pregunta: '¿Qué fármaco va primero cuando hay albuminuria, y en qué dosis?', respuesta: 'Un inhibidor de la enzima convertidora o un ARA-II, en la dosis más alta que se tolere.' },
  ],
  resumen: [
    'La albúmina en la orina avisa antes que la creatinina y decide el primer fármaco.',
    'La meta es menos de 130/80. Los 120 de KDIGO piden medida estandarizada y buena tolerancia.',
    'Una subida de creatinina menor de 30 % pide calma y control. Desde 30 %, una llamada.',
    'Primero se trata el potasio, y solo después se piensa en quitar lo que protege.',
    'iSGLT2 y finerenona se dan sobre todo por el riñón y el corazón. Finerenona y espironolactona no van juntas.',
  ],
  referencias: [erbp, awdishu, giacona, zeniodi, kdigo, bproad, brown, stopAcei, click, faconti, aprocitentanErc, sglt2mapa, confidence, finerenonaTrh, amber],
  keywords: ['hipertensión y enfermedad renal crónica', 'hipertensión y diabetes', 'albuminuria', 'creatinina y enalapril', 'potasio alto', 'finerenona', 'iSGLT2', 'meta de presión KDIGO'],
};
