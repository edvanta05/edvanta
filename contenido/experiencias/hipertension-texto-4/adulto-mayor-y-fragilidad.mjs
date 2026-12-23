/**
 * Clase 24. Calixta, Escolástico y las demás personas son ficticias.
 *
 * Texto completo: consenso de las sociedades japonesas de geriatría e hipertensión sobre personas que dependen de cuidados (Iwashima 2026),
 *   Zeniodi 2026 (qué piden ESC y ESH), comentario de la ERBP y Giacona 2026 (AHA/ACC 2025).
 * Solo resumen: Rockwood 2005, HYVET, SPRINT en mayores de 75 años, RETREAT-FRAIL, OPTIMISE, Albasri 2021, Juraschek 2023 y Savage 2020.
 */
import { juraschek, iwashima, rockwood, hyvet, sprint75, giacona, zeniodi, albasri, savage, retreat, optimise } from './fuentes.mjs';

export default {
  titulo: 'HTA en el adulto mayor y la persona frágil',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Hoy entras a la casa de un relojero y vas a conocer a dos personas de ochenta y cuatro años que no necesitan el mismo tratamiento. Al terminar sabrás mirar algo que la cédula no dice.' },
  objetivo: 'El objetivo de esta clase es que puedas distinguir a una persona mayor con buena reserva de una persona frágil, y ayudar a decidir la meta, el comienzo y el retiro de los antihipertensivos sin hacer daño.',
  gancho: {
    titulo: 'Dos relojes del mismo año',
    texto: 'En Pensilvania, Caldas, hay una casa con treinta relojes en la pared. Escolástico los arregló toda la vida. Tiene ochenta y cuatro años, camina apoyado en los muebles y se ha caído dos veces este mes. Su hermana melliza, Calixta, sube la loma con el mercado al hombro. A los dos les formularon lo mismo: tres antihipertensivos, para llegar a menos de 130. Hoy ella tiene 128 sobre 70. Él, 112 sobre 58. «Si somos iguales», pregunta Calixta, «¿por qué él está así?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Un grupo de personas mayores sentadas en un taller conversa con una profesional de la salud.',
      pie: 'Misma edad no quiere decir mismo cuerpo. En un grupo como este hay quien corre y quien necesita ayuda para pararse.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/dos-cerebros-mayores-en-resonancia.webp', ancho: 800, alto: 830, credito: { fuente: 'Hainsworth AH, Markus HS, Schneider JA. Hypertension. 2023;81(1):75–86, figura 1', url: 'https://doi.org/10.1161/HYPERTENSIONAHA.123.19943', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B. Se convirtió a formato web.' },
      alt: 'Dos resonancias de cerebro. La primera casi no tiene manchas blancas. La segunda tiene manchas blancas extensas alrededor del centro.',
      pie: 'Dos personas mayores. En la A casi no hay manchas. En la B, las manchas blancas y el punto que señala la flecha son daño de arterias muy pequeñas. La imagen no dice cuánta presión tuvo cada una, pero muestra que el mismo calendario deja huellas distintas.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/musculo-del-muslo-en-tomografia.webp', ancho: 732, alto: 390, credito: { fuente: 'Mizuno T, Matsui Y, Tomida M, et al. Front Endocrinol (Lausanne). 2023;14:1259350, figura 1', url: 'https://doi.org/10.3389/fendo.2023.1259350', licencia: 'CC BY 4.0', cambios: 'Se convirtió a formato web.' },
      alt: 'Tomografía de un corte del muslo. El músculo de adelante está coloreado para poder medir su tamaño.',
      pie: 'Corte del muslo de una persona mayor, con el músculo de adelante marcado para medirlo. Perder ese músculo es una de las caras de la fragilidad. En la farmacia no hace falta tomografía: se nota cuando alguien necesita las manos para levantarse.',
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en dos personas mayores de tu familia. ¿Qué hace una sola que la otra ya no puede?',
      respuesta: 'Eso que pensaste, vestirse, comprar, pararse sin apoyo, dice más sobre su tratamiento que los años que cumplieron.',
    },
    {
      pregunta: '¿Crees que tratar la presión después de los ochenta sirve de algo?',
      respuesta: 'Sí sirve, en personas en buenas condiciones. En la segunda sección verás cuánto. Lo difícil es saber en quién deja de servir.',
    },
  ],
  objetivos: [
    'Reconocer la fragilidad con preguntas y observación sencillas.',
    'Explicar qué se gana al tratar la presión después de los ochenta años.',
    'Comparar las metas que proponen las guías según la capacidad de la persona.',
    'Buscar la caída de la presión al ponerse de pie y otras causas de las caídas.',
    'Participar en un retiro ordenado de antihipertensivos.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Fragilidad', definicion: 'Poca reserva para aguantar un golpe: una gripa, un medicamento o una noche sin dormir la descompensan.' },
    { icono: 'Activity', termino: 'Hipotensión ortostática', definicion: 'Caída de 20 o más en la sistólica, o de 10 o más en la diastólica, al ponerse de pie [1].' },
    { icono: 'Shuffle', termino: 'Cascada de prescripción', definicion: 'Un medicamento causa una molestia y esa molestia se trata con otro medicamento.' },
    { icono: 'Route', termino: 'Desprescripción', definicion: 'Bajar o retirar medicamentos de forma planeada, de uno en uno y con seguimiento [2].' },
  ],
  mapa: {
    centro: 'El reloj, no el año',
    ramas: [
      { titulo: 'Mirar', icono: 'Search', nodos: ['¿Se viste solo?', '¿Se ha caído?', '¿Se para sin apoyo?'] },
      { titulo: 'Con reserva', icono: 'ShieldCheck', nodos: ['Tratar sí sirve', 'Menos de 130 si tolera', 'Empezar suave'] },
      { titulo: 'Con fragilidad', icono: 'AlertTriangle', nodos: ['Meta más amplia', 'No bajar de 120', 'Un solo fármaco'] },
      { titulo: 'Retirar', icono: 'Route', nodos: ['De uno en uno', '2 a 4 semanas', 'No dejar en 160'] },
    ],
  },
  secciones: [
    {
      titulo: 'La fecha no dice cómo anda',
      parrafos: [
        'Escolástico te muestra dos relojes de bolsillo. «Estos dos salieron de la fábrica el mismo mes». Uno lo cuidaron; el otro se mojó, se cayó y lo abrieron muchas veces. «A este le doy cuerda completa. A ese, si le doy completa, se le revienta el resorte». Sin saberlo, acaba de explicar la **fragilidad**. No es ser viejo. Es tener poca reserva para aguantar un cambio.',
        'Existe una escala que la ordena en siete escalones, desde quien está muy en forma hasta quien depende de otros para todo. Se probó en 2.305 personas mayores, y cada escalón que se sube se acompañó de más riesgo de morir o de terminar en un hogar de cuidado [3]. No necesitas la escala para empezar. Necesitas **tres preguntas**.',
        '¿Se baña y se viste solo? ¿Hace sus compras y maneja su plata? ¿Se ha caído en el último año? Mientras contesta, míralo levantarse de la silla. Calixta se paró de un salto a servirte el café. Él apoyó las dos manos, esperó, y dio el primer paso agarrado de la mesa. Con eso ya sabes que no los puedes tratar igual, y que alguien debe valorarlo a él con más calma.',
      ],
    },
    {
      titulo: 'A Calixta sí le sirve',
      parrafos: [
        'Hay quien cree que después de los ochenta ya no vale la pena tratar la presión. Un estudio lo desmintió. Fueron 3.845 personas de 80 años o más, con sistólicas de 160 en adelante. Recibieron indapamida, con o sin perindopril, o placebo. A los dos años había menos falla cardíaca, menos muertes por derrame y un **21 % menos de muertes** por cualquier causa [4]. La meta era 150 sobre 80, no 120.',
        'Otro estudio fue más lejos. En 2.636 personas de 75 años o más, buscar menos de 120 en lugar de menos de 140 bajó en un tercio los problemas del corazón y las muertes. Las caídas con lesión no aumentaron, aunque hubo más presión baja: 2,4 contra 1,4 de cada cien [5].',
        'Pero mira **quiénes** entraron a esos estudios. Gente que podía ir a las citas y vivía en su casa. Los que vivían en hogares de cuidado se quedaron por fuera, y no se puede suponer que les vaya igual. Calixta se parece a las personas del estudio. Escolástico no.',
      ],
    },
    {
      titulo: 'Una meta para cada reloj',
      parrafos: [
        'Aquí las guías hablan distinto, y conviene saber de quién es cada voz. La estadounidense de 2025 busca menos de **130** en la mayoría, y pide ajustar si hay fragilidad importante, vida limitada o mareo al ponerse de pie [6]. La ESC mantiene 120 a 129 si se tolera. Desde los 85 años, o con fragilidad, la meta se decide persona por persona [7].',
        'La Sociedad Europea de Hipertensión es más prudente. Desde los 80 años busca entre **140 y 150**, y acepta 130 a 139 si se tolera bien. También espera a que la sistólica pase de 160 para empezar [7].',
        'Los geriatras japoneses miran primero la capacidad. A quien es independiente lo llevan a menos de 130. A quien ya necesita ayuda con las compras o la plata, a menos de 140. A quien depende de cuidados, a menos de 150 y **sin pasar por debajo de 120**. Al final de la vida aceptan de 140 a 160 [2]. Son consensos con poca evidencia en las personas más frágiles, y ellos mismos lo dicen.',
        'Por eso, al empezar, casi todas coinciden en un punto. Con fragilidad o edad muy avanzada se arranca con **un solo fármaco**, en dosis baja [7]. Media cuerda, y se mira. A las dos semanas se mide otra vez, sentado y de pie, y se pregunta por algo que la persona sí nota: si se levanta mejor o peor que antes.',
      ],
    },
    {
      titulo: 'Por qué se cae Escolástico',
      parrafos: [
        'Le mides sentado: 112 sobre 58. Lo ayudas a pararse y esperas un minuto. Marca 88 sobre 50 y se agarra de tu brazo. Cayó **24 puntos**. Con 20 o más en la sistólica ya se habla de hipotensión ortostática [1]. «Siempre me pasa cuando me levanto a orinar», dice.',
        'No corras a culpar a la meta. Al juntar 58 ensayos, los antihipertensivos no aumentaron las caídas en general, pero sí los desmayos, la presión baja, el daño agudo del riñón y el potasio alto [8]. Y en quienes ya tenían la caída al pararse, tratar la presión siguió evitando infartos y muertes, casi igual que en los demás [1]. O sea que un mareo no obliga a quitarlo todo. Obliga a **buscar la causa**.',
        'Vacía la bolsa sobre la mesa. Además de los tres antihipertensivos hay una pastilla para dormir y un tamsulosín para la próstata. Hay también furosemida, que apareció hace dos meses. «Es que se me hinchaban los pies con la blanca pequeña». La blanca pequeña es amlodipino. Un fármaco hinchó los pies, y para la hinchazón le dieron otro. A eso se le llama **cascada**. En un estudio con personas mayores de Canadá, quienes empezaban un calcioantagonista terminaban recibiendo furosemida o algo parecido más del doble de veces que quienes empezaban un inhibidor de la enzima o un ARA-II [9].',
      ],
    },
    {
      titulo: 'Quitar también tiene técnica',
      parrafos: [
        'Escolástico cumple dos razones de peso para bajar el tratamiento: la caída de la presión al pararse y dos golpes en un mes. El consenso japonés dice cómo. Se retira **uno a la vez**, se vigila entre dos y cuatro semanas, y se anota cómo se siente. Con enfermedad del riñón, falla cardíaca o un derrame previo, la espera es de cuatro a ocho semanas [2].',
        '¿Por cuál se empieza? Por el que hace daño o ya no tiene oficio. Hay unos que no se sueltan de golpe, como los betabloqueadores y la clonidina, porque la presión y el pulso rebotan. Esa lista la decide quien formula. Tú llevas las medidas de pie, la historia de la furosemida y las fechas de las caídas.',
        '¿Y qué se gana? Hay que decirlo sin adornos. En hogares de cuidado de Francia, 1.048 personas frágiles con menos de 130 bajaron de 2,6 a 1,5 fármacos en promedio. **No vivieron más**, y tampoco menos [10]. En otro estudio, quitar un fármaco a personas de 85 años subió la presión solo 3 puntos en doce semanas [11]. Retirar no hace milagros. Quita pastillas, y a veces quita un mareo.',
        'También hay un límite del otro lado. No se deja a nadie por encima de 160 sin atención, porque nadie ha mostrado que eso sea seguro [2].',
      ],
    },
    {
      titulo: 'La hora justa',
      parrafos: [
        'La médica fue a la casa. Quitó primero la furosemida y cambió el amlodipino, que era el que hinchaba los pies. Tres semanas después retiró la hidroclorotiazida. También revisó la pastilla de dormir. Escolástico quedó con un solo antihipertensivo, en la mañana.',
        'Con Calixta no tocaron nada. Seguía en 128 sobre 70, y de pie, en 124. Bien tolerado se queda como está, aunque tenga ochenta y cuatro. Ella quiso dejar los suyos «para acompañarlo». Le explicaste que a ella esas pastillas le cuidan la loma.',
        'A los dos les dejaste la misma hoja en la nevera. Sentarse en el borde de la cama antes de pararse. Agua tibia y no hirviendo, porque el baño muy caliente baja la presión, y salir despacio [2]. Avisar si hay vómito o diarrea. Al mes, él marcó 138 sobre 66 sentado y 130 de pie. Ninguna caída. Le dio cuerda al reloj mojado, tres vueltas, y paró. «Hasta ahí», dijo. «Este da la hora igual».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Tres preguntas y una silla',
      alt: 'Esquema con cuatro observaciones que orientan sobre fragilidad: bañarse y vestirse, compras y dinero, caídas y levantarse de la silla.',
      origen: 'Una persona mayor con antihipertensivos',
      nodos: [
        { icono: 'Users', titulo: '¿Se baña y se viste solo?', efecto: 'Lo básico', texto: 'Si necesita ayuda, ya depende de cuidados.', tono: 'alto' },
        { icono: 'Puzzle', titulo: '¿Compra y maneja su plata?', efecto: 'Lo complejo', texto: 'Suele perderse primero.', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: '¿Se ha caído este año?', efecto: 'La alarma', texto: 'Obliga a medir de pie.', tono: 'alerta' },
        { icono: 'Activity', titulo: '¿Se para sin las manos?', efecto: 'Se mira', texto: 'Habla de la fuerza de las piernas.', tono: 'normal' },
      ],
      resultado: 'No reemplaza una valoración geriátrica. Dice a quién hay que pedírsela.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'La sistólica que busca cada guía',
      alt: 'Tabla con la meta de presión sistólica en personas mayores según ESC, ESH, AHA/ACC y el consenso japonés.',
      columnas: ['Quién lo dice', 'Persona con reserva', 'Persona frágil o dependiente'],
      filas: [
        ['ESC 2024', '120 a 129 si se tolera', 'Desde 85 años o con fragilidad: individual'],
        ['ESH 2023', 'Desde 80 años: 140 a 150', 'Individual'],
        ['AHA/ACC 2025', 'Menos de 130', 'Individual'],
        ['Consenso japonés', 'Menos de 130', 'Menos de 150, sin bajar de 120'],
      ],
      nota: 'El consenso japonés tiene un paso intermedio: menos de 140 si necesita ayuda con las compras o el dinero.',
      fuente: 'Elaborada con las referencias [2,6,7].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Cuánto aumenta cada riesgo con el tratamiento',
      alt: 'Gráfico de barras con el aumento de riesgo asociado a los antihipertensivos: caídas 5 por ciento, daño agudo del riñón 18, desmayo 28, potasio alto 89 y presión baja 97.',
      eje: 'Aumento del riesgo frente a no tratar o tratar menos, en porcentaje',
      barras: [
        { etiqueta: 'Caídas', valor: 5, rotulo: '5 %, pudo ser azar', tono: 'normal' },
        { etiqueta: 'Riñón, daño agudo', valor: 18, rotulo: '18 %', tono: 'alerta' },
        { etiqueta: 'Desmayo', valor: 28, rotulo: '28 %', tono: 'alerta' },
        { etiqueta: 'Potasio alto', valor: 89, rotulo: '89 %', tono: 'alto' },
        { etiqueta: 'Presión baja', valor: 97, rotulo: '97 %', tono: 'alto' },
      ],
      nota: 'Es un aumento relativo, en 58 ensayos con 280.638 adultos de distintas edades. En los mismos ensayos hubo menos derrames y menos muertes.',
      fuente: 'Referencia [8].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Se marea al pararse: ¿qué hago con la fórmula?',
      alt: 'Flujo para una persona mayor con mareo al ponerse de pie: medir la caída, buscar causas y proponer un retiro ordenado.',
      preguntas: [
        { pregunta: '¿Perdió el conocimiento, se golpeó la cabeza, o tiene dolor de pecho?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mide sentado y al minuto de pie.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿La sistólica cae 20 o más?', respuestas: [
          { cuando: 'No', hacer: 'Busca otra causa: azúcar, oído, sedantes.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Sigue.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: '¿Hay deshidratación u otro fármaco que la baje?', respuestas: [
          { cuando: 'Sí', hacer: 'Corrige eso primero, con quien formula.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Propón retirar uno y medir en 2 a 4 semanas.', tono: 'bien' },
        ] },
      ],
      nota: 'Entre los que más bajan la presión al pararse están los diuréticos, los de la próstata y los sedantes.',
      fuente: 'Adaptado de las referencias [1,2].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'recuerda', titulo: 'Antes de sumar, pregunta qué causó la molestia',
      texto: 'Pies hinchados con amlodipino, tos con enalapril, sueño con clonidina. Si la molestia la trajo un medicamento, la respuesta rara vez es otro medicamento.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estas personas te hace pensar primero en fragilidad?',
      opciones: [
        { texto: 'Una mujer de 88 años que cocina, teje y va sola a misa', correcta: false, retro: 'Tiene muchos años y buena reserva. La edad sola no la hace frágil.' },
        { texto: 'Un hombre de 74 años que ya necesita ayuda para bañarse', correcta: true, retro: 'Eso es. Es el más joven de los tres y el que tiene menos reserva.' },
        { texto: 'Un hombre de 81 años con tres fármacos y presión de 134', correcta: false, retro: 'El número de pastillas no alcanza para decidir. Falta saber cómo se mueve y qué hace solo.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'La hija de una mujer de 82 años, activa, con 168 sobre 84, dice: «A esa edad ya para qué». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón, porque a esa edad el riesgo supera la ayuda', correcta: false, retro: 'En personas activas de más de 80 años el tratamiento redujo las muertes en un estudio grande.' },
        { texto: 'Que sí conviene, y que hay que llevarla rápido a menos de 120', correcta: false, retro: 'Conviene tratarla, pero sin afán. En ese estudio la meta fue 150 sobre 80.' },
        { texto: 'Que en personas como ella tratarla evitó muertes, si se va despacio', correcta: true, retro: 'Muy bien. Se parece a las personas del estudio, y se empieza con una dosis baja.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un hombre de 79 años se cayó anoche camino al baño, sin golpearse. Hoy tiene 134 sobre 72 sentado. ¿Qué haces primero?',
      opciones: [
        { texto: 'Medirle la presión de pie y revisar qué toma en la noche', correcta: true, retro: 'Así es. Sentado se ve bien. La respuesta suele estar al minuto de pararse y en la bolsa.' },
        { texto: 'Decirle que suspenda el antihipertensivo hasta su cita', correcta: false, retro: 'Todavía no sabes si fue la presión. Y suspenderlo por tu cuenta puede hacer daño.' },
        { texto: 'Tranquilizarlo, porque 134 sobre 72 es muy buena presión', correcta: false, retro: 'Es buena sentado. Se cayó de pie, y eso es lo que falta medir.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Desarma una cascada',
      texto: 'Abre la monografía de furosemida y di cuándo sirve para unos pies hinchados y cuándo no.',
      boton: 'Ver furosemida', ruta: '/vademecum/furosemida',
    },
    {
      titulo: 'Mide lo que llevas aprendido',
      texto: 'Responde el examen de hipertensión y fíjate en las preguntas donde la persona es mayor: ¿cambió tu respuesta?',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-hipertension-arterial',
    },
  ],
  ejemploResuelto: {
    titulo: 'La abuela que pasa el día en la mecedora',
    enunciado: 'Petrona, de 89 años, vive con su nieta en Mompox. Necesita ayuda para bañarse y vestirse, y come poco. No se ha caído porque casi no camina. Toma enalapril de 10 mg dos veces al día, amlodipino de 5 y clortalidona de 12,5. Esta semana tuvo 108, 112 y 110 de sistólica. Está más dormida que antes. No tiene falla cardíaca ni enfermedad del riñón. La nieta pregunta si le puede quitar todo.',
    pasos: [
      { titulo: 'Ubícala por lo que puede hacer', accion: 'Depende de otra persona para bañarse y vestirse.', porque: 'Eso cambia la meta más que sus 89 años.' },
      { titulo: 'Compara con el piso', accion: 'Tres medidas por debajo de 120.', porque: 'Para quien depende de cuidados, el consenso japonés evita bajar de ahí.' },
      { titulo: 'Escoge por dónde empezar', accion: 'Propones retirar primero la clortalidona.', porque: 'Come y bebe poco. El diurético la puede deshidratar y bajarle el sodio, y eso también da sueño.' },
      { titulo: 'Pide lo que falta', accion: 'Sodio, potasio y creatinina, y una valoración por el sueño nuevo.', porque: 'No todo cansancio es la presión. Una infección también empieza así.' },
      { titulo: 'Organiza el retiro', accion: 'Uno a la vez, con medidas dos veces por semana durante dos a cuatro semanas.', porque: 'Si se quitan los tres juntos y algo pasa, no se sabrá cuál hacía falta.' },
    ],
    conclusion: 'A la nieta le dices que sí hay que quitar, pero no todo ni hoy. La médica confirma y tú pones el calendario.',
  },
  practica: {
    titulo: 'El músico y los tres frascos', objetivo: [3, 5],
    enunciado: 'Quintiliano, de 83 años, tocó el tiple en Vélez. Vive solo, cocina y paga sus recibos, aunque ya no carga mercado. Toma losartán de 100, amlodipino de 5 y bisoprolol de 5, este último «desde siempre», sin infarto, arritmia ni falla cardíaca. Tiene 124 sobre 64 sentado y 102 sobre 60 al minuto de pie. Se marea por las mañanas y se cayó una vez en marzo.',
    preguntas: [
      '¿Qué meta le pondría la ESH y cuál la guía estadounidense?',
      'Nombra dos razones para revisar su tratamiento.',
      'Si se decide retirar el bisoprolol, ¿qué cuidado hay que tener?',
    ],
    pistas: [
      'Tiene más de 80 años y todavía es independiente.',
      'Resta la presión de pie.',
      'Recuerda qué le pasa al pulso cuando un betabloqueador se corta de golpe.',
    ],
    solucion: [
      'La ESH buscaría entre 140 y 150, o entre 130 y 139 si lo tolera. La estadounidense, menos de 130, ajustando por el mareo al ponerse de pie. Con 124 está por debajo de la primera y dentro de la segunda, pero no lo tolera bien.',
      'La sistólica cae 22 puntos al pararse, con mareo, y ya tuvo una caída.',
      'Bajarlo poco a poco, con pulso y presión anotados, porque suspenderlo de golpe puede acelerar el corazón. Se retira solo ese fármaco y se espera entre dos y cuatro semanas antes de tocar otro.',
    ],
  },
  caso: {
    titulo: 'El turno de la noche', objetivo: [4, 5],
    contexto: 'En un hogar de cuidado de Manizales, Prudencia, de 90 años, tiene 172 sobre 84 antes de dormir. No le duele nada, está conversando y ayer tenía 146. Hace una semana le retiraron un antihipertensivo. La auxiliar quiere darle una dosis extra del que quedaba «para que no le dé un derrame».',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Darle la dosis extra ahora y medirle la presión cada diez minutos', correcta: false, retro: 'Sin síntomas, bajarla de prisa puede marearla y tumbarla en la noche. El derrame no se evita así.' },
      { texto: 'Dejarla descansar, repetir la medida y avisar mañana si sigue sobre 160', correcta: true, retro: 'Correcto. Primero se confirma con calma. Si se mantiene por encima de 160, quizá haya que devolver lo que se retiró.' },
      { texto: 'No medirla más, porque a los 90 años esas cifras ya no importan', correcta: false, retro: 'Sí importan. Después de un retiro es cuando más se mide, y no hay prueba de que dejarla sobre 160 sea seguro.' },
    ],
  },
  errores: [
    { error: 'Usar la edad para decidir quién recibe tratamiento.', correccion: 'Decide la reserva. En personas activas de más de 80 años, tratar redujo las muertes [4].' },
    { error: 'Medir la presión solo sentado en quien se marea.', correccion: 'Una caída de 20 o más aparece al ponerse de pie [1]. Sentado se puede ver perfecta.' },
    { error: 'Retirar varios fármacos el mismo día.', correccion: 'Se retira uno, se vigila entre dos y cuatro semanas, y luego se piensa en otro [2].' },
    { error: 'Prometer que al quitar pastillas la persona vivirá más.', correccion: 'En 1.048 personas frágiles no cambió la mortalidad [10]. La ganancia se busca en cómo se siente.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres preguntas haces para pensar en fragilidad?', respuesta: 'Si se baña y se viste sin ayuda, si compra y maneja su dinero, y si se ha caído en el último año.' },
    { objetivo: 2, pregunta: '¿Qué mostró el estudio en personas de 80 años o más con sistólica de 160 en adelante?', respuesta: 'Menos muertes, menos falla cardíaca y menos muertes por derrame, buscando 150 sobre 80.' },
    { objetivo: 3, pregunta: '¿Cuál es el piso del consenso japonés para quien depende de cuidados?', respuesta: 'Evitar que la sistólica baje de 120.' },
    { objetivo: 4, pregunta: '¿Tener hipotensión al pararse obliga a dejar el tratamiento?', respuesta: 'No. Obliga a buscar la causa: deshidratación, diurético, próstata, sedantes. El beneficio de tratar se mantiene.' },
    { objetivo: 5, pregunta: 'Di las tres reglas para retirar un antihipertensivo.', respuesta: 'Uno a la vez, con vigilancia de dos a cuatro semanas, y sin dejar a la persona por encima de 160 sin atención.' },
  ],
  resumen: [
    'Manda la reserva de la persona, no los años cumplidos.',
    'En mayores activos, tratar la presión evita muertes. Se empieza suave.',
    'Con fragilidad la meta es más amplia y se evita bajar de 120.',
    'Mide siempre de pie. Una caída de 20 o más pide buscar la causa.',
    'Se retira uno a la vez, con calendario. No alarga la vida, pero puede quitar un mareo.',
  ],
  referencias: [juraschek, iwashima, rockwood, hyvet, sprint75, giacona, zeniodi, albasri, savage, retreat, optimise],
  keywords: ['hipertensión en el adulto mayor', 'fragilidad', 'hipotensión ortostática', 'desprescripción de antihipertensivos', 'meta de presión en mayores de 80', 'caídas y antihipertensivos', 'cascada de prescripción', 'hogar geriátrico'],
};
