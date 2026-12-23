/**
 * El caso de Baltazar es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Texto completo: consenso ADA/EASD de tipo 1 (2026), consenso de tipo 2 (2026), guía colombiana de diabetes para pacientes (2015),
 *   Parekh 2014, Wang 2023, Martin 2017, Chuang 2019 y Shiratori 2026.
 * Solo resumen: Klein-Schwartz 2016 (PubMed Central no entrega el texto), Murad 2009 y Mattishent 2018.
 *
 * Diferencia con el curso de Diabetes: allá el caso es de insulina sin comida, y se enseñan síntomas, conteo de 15 gramos y
 *   glucagón. Aquí la causa es una sulfonilurea sumada a un antibiótico y la pregunta es por qué la glucosa vuelve a caer.
 *
 * Dosis de octreótido: no se dan. Es un tratamiento de urgencias y solo se leyó el resumen.
 *
 * Cálculos propios:
 *   Tabla de razones: 3,96; 2,60; 2,56; 2,11; 1,62 (Parekh 2014).
 *   Un caso adicional por cada 71 fórmulas de claritromicina; por cada 334 de ciprofloxacino.
 */
import { T1D26, MATTISHENT, KATP, T2D26, TMPSMX, PAREKH, MURAD, GPC15, KLEIN, CHUANG, INSULINOMA } from './fuentes.mjs';

export default {
  titulo: 'Hipoglucemia: clasificación, causas farmacológicas y tratamiento',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy la glucosa baja, alguien la sube con algo dulce y todos respiran. Ahí termina la historia en muchas casas. En esta clase empieza. Porque hay medicamentos que siguen trabajando después del susto, y el segundo bajón puede llegar cuando ya no hay nadie mirando.' },
  objetivo: 'El objetivo de esta clase es que sepas clasificar una hipoglucemia, encontrar el medicamento o la combinación que la causó y entender por qué una persona que ya se siente bien puede necesitar ir a urgencias.',
  gancho: {
    titulo: 'La cinta que seguía rodando',
    texto: 'Baltazar proyectó películas durante cuarenta años en el teatro de Purificación, Tolima. Tiene 76. Esta tarde le dijo a su nieta Keyla que apagara el proyector, que la gente ya se había ido. No hay proyector desde 1998. Ella le midió la glucosa: 41. Le dio jugo con azúcar, y a los veinte minutos el abuelo ya estaba preguntando qué había de comida. Ahora están en tu mostrador. Vienen por el resto de un antibiótico para una infección urinaria. «Se me olvidó almorzar, eso fue todo», dice él. En la bolsa trae glibenclamida.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica le muestra un pastillero a un hombre mayor sentado frente a ella.',
      pie: 'Ver todos los medicamentos juntos, sobre la mesa. Una interacción casi nunca se encuentra mirando una sola caja.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/cerebro-tras-hipoglucemia-grave.webp', ancho: 709, alto: 285,
      alt: 'Tres cortes de resonancia del cerebro con zonas blancas brillantes a ambos lados, en posiciones simétricas.',
      pie: 'Resonancia de una mujer de 72 años que llegó inconsciente, con una glucosa de 44. Las zonas brillantes, a lado y lado, podían confundirse con un infarto cerebral. Un mes después había recuperado la conciencia y las manchas se habían borrado en parte.',
      credito: { fuente: 'Chuang KI, Hsieh KLC, Chen CY. BMC Med Imaging. 2019;19:11, figura 1', url: 'https://doi.org/10.1186/s12880-019-0310-z', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A, B y C.' },
    },
    {
      tipo: 'revista', despuesDe: 6, src: '/img/clases/insulinoma-en-la-cola-del-pancreas.webp', ancho: 600, alto: 486,
      alt: 'Tomografía del abdomen con una flecha que señala un nódulo redondo y brillante en la cola del páncreas.',
      pie: 'La flecha señala un tumor de 2 centímetros en el páncreas que fabricaba insulina. Era de un hombre de 66 años sin diabetes, tratado durante un año como si tuviera epilepsia. Se curó con cirugía. Aquí no hubo ningún medicamento: por eso toda hipoglucemia sin explicación se estudia.',
      credito: { fuente: 'Shiratori T, Osawa I, Watanabe W, et al. Case Rep Radiol. 2026;2026:7322838, figura 2', url: 'https://doi.org/10.1155/crra/7322838', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Baltazar ya está despierto, conversa y tiene hambre. ¿Lo mandarías a la casa?',
      respuesta: 'Guarda tu respuesta. Al final de la clase vas a saber qué pasó esa noche.',
    },
  ],
  objetivos: [
    'Clasificar una hipoglucemia en nivel 1, 2 o 3.',
    'Explicar por qué una sulfonilurea puede causar bajas que se repiten.',
    'Reconocer antibióticos que aumentan el riesgo con una sulfonilurea y qué hacer antes de entregarlos.',
    'Distinguir el tratamiento de quien puede tragar y el de quien no responde.',
    'Decidir cuándo una hipoglucemia ya corregida necesita urgencias.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'Nivel 3', definicion: 'Hipoglucemia en la que la persona necesita que otra la ayude. No depende del número.' },
    { icono: 'Repeat', termino: 'Hipoglucemia que se repite', definicion: 'La glucosa sube con el tratamiento y vuelve a caer, porque lo que la bajó sigue actuando.' },
    { icono: 'Network', termino: 'CYP2C9', definicion: 'Una enzima del hígado que elimina varias sulfonilureas. Si algo la frena, la sulfonilurea se queda más tiempo.' },
    { icono: 'Syringe', termino: 'Glucagón', definicion: 'La hormona que le pide al hígado que suelte glucosa. Se usa cuando la persona no puede tragar.' },
    { icono: 'Lock', termino: 'Octreótido', definicion: 'Un medicamento de hospital que frena la salida de insulina del páncreas.' },
  ],
  mapa: {
    centro: 'Una glucosa baja',
    ramas: [
      { titulo: 'Clasificar', icono: 'Gauge', nodos: ['Nivel 1: menos de 70', 'Nivel 2: menos de 54', 'Nivel 3: necesita ayuda'] },
      { titulo: 'Tratar', icono: 'Activity', nodos: ['Traga: azúcar', 'No responde: glucagón', 'Medir otra vez'] },
      { titulo: 'Buscar la causa', icono: 'Search', nodos: ['Insulina o sulfonilurea', 'Antibiótico nuevo', 'Riñón y comida'] },
      { titulo: 'Decidir', icono: 'GitBranch', nodos: ['¿Puede repetirse?', 'Urgencias si hay sulfonilurea', 'Avisar a quien formula'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un número y una persona',
      parrafos: [
        'La hipoglucemia se ordena en tres niveles. El uno es menos de 70, pero todavía 54 o más. El dos, menos de 54. El tres no lleva número: **la persona está tan confundida o tan débil que necesita ayuda de otra** [1].',
        '¿En cuál estaba Baltazar? Marcó 41, y eso ya es nivel dos. Pero estaba hablando de un proyector que no existe, y fue Keyla quien midió, sirvió el jugo y se lo acercó a la boca. Es un nivel tres. Que haya terminado bien no lo baja de categoría.',
        'En una persona mayor los avisos pueden ser pocos. Una revisión reunió estudios con sensores en personas de edad que usaban medicamentos para la diabetes. Entre 28 y 65 % tuvo bajas. Y de esas bajas, ocho de cada diez o más pasaron sin síntomas [2].',
        'Por eso un abuelo «raro», «ido» o «de mal genio» merece una medición antes que un regaño. Mira la imagen: una glucosa muy baja puede dejar en el cerebro una marca que se confunde con un infarto.',
      ],
    },
    {
      titulo: 'El jugo se acaba, la tableta no',
      parrafos: [
        'La glibenclamida cierra un canal en la célula beta, y esa célula suelta insulina. No espera a que haya glucosa para hacerlo [3]. Si no hubo almuerzo, la insulina sale igual.',
        'Piensa en el oficio de Baltazar. Si alguien pone la mano delante del lente, la pantalla se apaga un momento. Pero la cinta sigue rodando detrás, y cuando quita la mano, la película continúa. El jugo es la mano. **La sulfonilurea es la cinta.**',
        'Y hay riñones que la hacen rodar más tiempo. Con enfermedad renal, el consenso de 2026 no recomienda la glibenclamida. A las otras, la glipizida y la glimepirida, les pide empezar con cuidado [4]. En la bolsa hay un examen del mes pasado: la filtración de Baltazar es de 38.',
        '¿Y los demás medicamentos para la diabetes? La metformina, las gliflozinas y los que actúan como el GLP-1 rara vez bajan la glucosa de más cuando van solos. El riesgo aparece al juntarlos con insulina o con una sulfonilurea [4]. Así que al revisar una bolsa, esas dos se buscan primero.',
        'Ya tienes tres piezas. Una sulfonilurea que no espera, un riñón que la retiene y un almuerzo que no llegó. Falta la cuarta, y está en la fórmula que tienes en la mano.',
      ],
    },
    {
      titulo: 'La cuarta pieza',
      parrafos: [
        'El antibiótico es trimetoprim con sulfametoxazol. Lleva cinco días. Ese nombre, sulfametoxazol, suena parecido a sulfonilurea por una razón: las moléculas se parecen. Se cree que por eso el antibiótico puede hacer que el páncreas suelte insulina, incluso en gente que no tiene diabetes [5].',
        'Además frena la enzima que elimina la sulfonilurea [6]. O sea que empuja por dos lados.',
        'Un grupo revisó 34 casos publicados de hipoglucemia con este antibiótico. Tres de cada cuatro personas tenían el riñón afectado. La baja apareció entre el primer día y el veinte, y en la mitad de los casos antes de la primera semana. En casi todas los síntomas duraron más de ocho horas, incluso con tratamiento [5]. Son casos raros. Pero se parecen mucho a Baltazar.',
        'No es el único. En mayores de 66 años que tomaban glipizida o glibenclamida, **la claritromicina, el levofloxacino, el metronidazol y el ciprofloxacino también se asociaron con más bajas** en las dos semanas siguientes [6]. Fuera de la diabetes, los más reportados han sido las quinolonas, la pentamidina, la quinina y los betabloqueadores, aunque con pruebas de muy baja calidad [7].',
      ],
    },
    {
      titulo: 'Qué se hace en los primeros minutos',
      parrafos: [
        'Si la persona está despierta y puede tragar, unos 15 gramos de glucosa. Se mide a los 15 minutos. Si sigue por debajo de 70, se repite [1]. La guía colombiana para pacientes lo pone en cosas de la casa: tres tabletas de glucosa, o un vaso de agua con tres o cuatro cucharaditas de azúcar, o una gaseosa normal [8]. Normal. La «cero» no sube nada.',
        'Un sensor puede engañar en ese momento, porque va entre 5 y 15 minutos atrás de la sangre [1]. La persona ya se está recuperando y la pantalla sigue en rojo. Por eso el control se hace en el dedo. Y cuando la glucosa ya subió, conviene comer algo más si todavía queda insulina trabajando [1].',
        'Si está confundida, el vaso se lo da otra persona [8]. Si no responde, nada por la boca. Se puede ahogar. Ahí va el glucagón, inyectado o nasal, y en manos del equipo de salud, glucosa por la vena [1]. La guía colombiana habla de un miligramo debajo de la piel, o ir a urgencias si no hay [8].',
        '¿Y si no hay glucagón en la casa? Se llama a emergencias y se acuesta de lado. Nada de cucharadas de panela a la fuerza.',
        'Keyla lo hizo bien: el abuelo podía tragar, y le ayudó. Lo que nadie le dijo es que faltaba la segunda parte.',
      ],
    },
    {
      titulo: 'La segunda parte',
      parrafos: [
        'Cuando la baja es por una insulina rápida, el riesgo pasa en unas horas. Con una sulfonilurea puede llegar tarde y repetirse. Una revisión sobre intoxicaciones lo resume así: hasta dosis pequeñas la causan, y puede ser **tardía y persistente** [9].',
        'En el hospital se corrige con dextrosa por la vena. Después, si la culpable es una sulfonilurea, el tratamiento principal es el octreótido, que frena la salida de insulina [9]. Fíjate en la diferencia. La dextrosa pone la mano en el lente. El octreótido apaga el proyector.',
        'Y luego se observa. La orientación general es vigilar doce horas después de suspender la dextrosa y el octreótido [9]. Esa es la razón de mandar a urgencias a alguien que conversa y pide comida.',
        'De esa revisión leímos el resumen. Por eso no vas a encontrar aquí dosis de octreótido. Las define el equipo de urgencias.',
      ],
    },
    {
      titulo: 'Lo que pasó esa noche',
      parrafos: [
        'Le mides la glucosa ahí mismo: 88. «¿Ve?», dice Baltazar. Le explicas lo de la cinta. Se queda callado un momento y luego le dice a Keyla: «Eso sí lo entiendo».',
        'No le entregas el resto del antibiótico. Llamas al médico que lo formuló y le cuentas la combinación, la filtración de 38 y la baja de 41. Está de acuerdo: a urgencias, con la bolsa completa y un papel con las horas. Ni la próxima glibenclamida ni la próxima dosis del antibiótico se toman hasta que lo vean.',
        'A las once y diez de la noche, ya en observación, la glucosa volvió a caer. Marcó 47. Estaba dormido. En la casa, su nieta también lo habría estado.',
        'Salió dos días después, con otro antibiótico y sin glibenclamida. Reportaste el caso a farmacovigilancia. Y en la nevera de Keyla hay ahora una nota: «Antibiótico nuevo, preguntar por el azúcar». No todas las bajas vienen de un medicamento, y las que no se explican se estudian [10,11]. Pero la primera pregunta cuesta poco: **¿qué empezó a tomar esta semana?**',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Cuatro empujones hacia abajo',
      alt: 'Cuatro causas que se suman en Baltazar: sulfonilurea, riñón con filtración de 38, antibiótico y almuerzo saltado.',
      origen: 'La glucosa de Baltazar',
      nodos: [
        { dibujo: 'comprimido', titulo: 'Glibenclamida', efecto: 'Suelta insulina sin esperar comida', texto: 'Cierra el canal de la célula beta [3].', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Filtración de 38', efecto: 'El medicamento se queda más', texto: 'El consenso no la recomienda en enfermedad renal [4].', tono: 'alerta' },
        { icono: 'Pill', titulo: 'Trimetoprim y sulfametoxazol', efecto: 'Empuja por dos lados', texto: 'Actúa como una sulfonilurea y frena su eliminación [5,6].', tono: 'alto' },
        { icono: 'Clock', titulo: 'Sin almuerzo', efecto: 'No entra glucosa', texto: 'La insulina que ya salió no tiene qué manejar.', tono: 'alerta' },
      ],
      resultado: 'Cada una sola, quizá, no habría bastado. Juntas dieron 41.',
      fuente: 'Elaborado con el consenso ADA/EASD de 2026, Martin 2017, Wang 2023 y Parekh 2014.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Antibióticos y bajas en quien toma una sulfonilurea',
      alt: 'Barras con la razón de posibilidades de hipoglucemia: claritromicina 3,96; levofloxacino 2,60; trimetoprim con sulfametoxazol 2,56; metronidazol 2,11; ciprofloxacino 1,62.',
      eje: 'Cuántas veces mayor es la posibilidad de una hipoglucemia frente a antibióticos que no interactúan',
      barras: [
        { etiqueta: 'Claritromicina', valor: 3.96, rotulo: '3,96', tono: 'alto', min: 2.42, max: 6.49 },
        { etiqueta: 'Levofloxacino', valor: 2.6, rotulo: '2,60', tono: 'alerta', min: 2.18, max: 3.1 },
        { etiqueta: 'Trimetoprim con sulfametoxazol', valor: 2.56, rotulo: '2,56', tono: 'alerta', min: 2.12, max: 3.1 },
        { etiqueta: 'Metronidazol', valor: 2.11, rotulo: '2,11', tono: 'alerta', min: 1.28, max: 3.47 },
        { etiqueta: 'Ciprofloxacino', valor: 1.62, rotulo: '1,62', tono: 'normal', min: 1.33, max: 1.97 },
      ],
      referencia: { valor: 1, texto: 'Sin diferencia' },
      nota: 'Es un estudio de registros de Estados Unidos: muestra asociación, no prueba causa. Hubo un caso adicional por cada 71 fórmulas de claritromicina y por cada 334 de ciprofloxacino.',
      fuente: 'Parekh TM y colaboradores, 2014. Mayores de 66 años con glipizida o glibenclamida.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Ya pasó, o puede volver?',
      alt: 'Preguntas para decidir: si la persona responde, si toma una sulfonilurea y si se sabe la causa.',
      preguntas: [
        { pregunta: '¿Está despierta y puede tragar?', respuestas: [
          { cuando: 'No', hacer: 'Nada por la boca. Glucagón si hay, de lado, y emergencias.', tono: 'alto' },
          { cuando: 'Sí', hacer: '15 gramos de glucosa y medir a los 15 minutos. Repetir si sigue bajo 70.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: '¿Toma una sulfonilurea?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica hoy. Urgencias si necesitó ayuda, si bajó de 54 o si se repite. Llevar todos los medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Comer algo y volver a medir.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Está clara la causa?', respuestas: [
          { cuando: 'No', hacer: 'Avisar a quien la trata el mismo día. Si no usa medicamentos para la glucosa, necesita estudio.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Anotarla y contarla en el próximo control, o antes si se repite.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con el consenso ADA/EASD de tipo 1 de 2026, la guía colombiana para pacientes de 2015 y Klein-Schwartz 2016.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'Antes de entregar el antibiótico',
      texto: 'Pregunta si la persona toma glibenclamida, glimepirida, gliclazida o glipizida. Si la respuesta es sí y el antibiótico es uno de los cinco de la gráfica, la llamada se hace antes, no después.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer marca 58. Está temblorosa, abre su bolso, se toma tres tabletas de glucosa y se recupera. ¿Qué nivel es?',
      opciones: [
        { texto: 'Nivel 3, porque necesitó un tratamiento', correcta: false, retro: 'Necesitó tratamiento, pero no ayuda de otra persona. Se trató sola.' },
        { texto: 'Nivel 2, porque ya tenía síntomas', correcta: false, retro: 'Los síntomas no definen el nivel 2. Lo define estar por debajo de 54.' },
        { texto: 'Nivel 1, porque está entre 54 y 69', correcta: true, retro: 'Correcto. Y se resolvió sola: no llega al nivel 3.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Llega una fórmula de claritromicina para alguien que toma glibenclamida. ¿Cuál es el mejor paso?',
      opciones: [
        { texto: 'Llamar a quien formuló y preguntar por una alternativa', correcta: true, retro: 'Eso es. Fue el antibiótico con mayor asociación en el estudio.' },
        { texto: 'Entregarla y aconsejarle comer más dulce esos días', correcta: false, retro: 'Comer dulce no frena la insulina que la tableta sigue soltando.' },
        { texto: 'Entregarla y decirle que suspenda la glibenclamida', correcta: false, retro: 'Suspender un tratamiento no es decisión tuya. La decisión se toma con quien formula.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 2,
      pregunta: '¿Por qué el octreótido sirve donde el jugo no alcanza?',
      opciones: [
        { texto: 'Porque trae más glucosa que el jugo y dura más tiempo en la sangre', correcta: false, retro: 'No trae glucosa. Actúa en el páncreas.' },
        { texto: 'Porque frena la salida de insulina, que es la causa de la baja', correcta: true, retro: 'Correcto. El jugo sube la glucosa un rato; el octreótido va a la causa.' },
        { texto: 'Porque ayuda al riñón a eliminar más rápido la sulfonilurea', correcta: false, retro: 'No cambia la eliminación. Lo que hace es frenar la insulina.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Mira la ficha del antibiótico',
      texto: 'Interacciones, riñón y precauciones del trimetoprim con sulfametoxazol, en el vademécum.',
      boton: 'Abrir la ficha', ruta: '/vademecum/trimetoprim-sulfametoxazol',
    },
    {
      titulo: 'Resuelve otra glucosa baja',
      texto: 'El caso clínico de hipoglucemia te pone a decidir con el tiempo corriendo.',
      boton: 'Entrar al caso', ruta: '/casos-clinicos/hipoglucemia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una llamada de dos minutos',
    enunciado: 'Marlene llama desde su casa. Su esposo, de 69 años, toma glimepirida. Hace una hora lo encontró sudando y enredado al hablar; marcó 46. Le ayudó a tomar una gaseosa. Ahora marca 104 y él quiere acostarse. Hace cuatro días le dieron levofloxacino.',
    pasos: [
      { titulo: 'Clasifica', accion: 'Nivel 3: necesitó que ella lo ayudara.', porque: 'El 46 ya era nivel 2. La ayuda lo sube.' },
      { titulo: 'Busca qué sigue actuando', accion: 'Glimepirida, una sulfonilurea.', porque: 'La glucosa puede volver a caer, y lo haría mientras duerme.' },
      { titulo: 'Busca qué cambió', accion: 'Levofloxacino desde hace cuatro días.', porque: 'Está entre los antibióticos asociados con más bajas en quien toma una sulfonilurea.' },
      { titulo: 'Decide', accion: 'A urgencias ahora, acompañado, con las dos cajas.', porque: 'Un 104 es una foto. Lo que preocupa es lo que viene después.' },
      { titulo: 'Deja un plan para el camino', accion: 'Que lleve algo dulce y el glucómetro. Si deja de responder, nada por la boca y emergencias.', porque: 'La segunda baja puede ocurrir antes de llegar.' },
    ],
    conclusion: 'La pregunta que cambió la decisión no fue «¿cuánto marca?», sino «¿qué está tomando?».',
  },
  practica: {
    titulo: 'Tres bajas, tres decisiones', objetivo: [1, 4, 5],
    enunciado: 'En una mañana te cuentan tres historias. Uno: Keiner, con insulina rápida, marcó 63 después de jugar baloncesto; tomó jugo y ahora está en 112. Dos: Luzdary, con glibenclamida, marcó 49, estaba confundida y su hija le dio agua con azúcar; ahora está en 97. Tres: Tito, que no tiene diabetes ni toma medicamentos, ha marcado 50 y 48 dos mañanas en ayunas, con mareo.',
    preguntas: [
      '¿Qué nivel tuvo cada uno?',
      '¿A quién mandas a urgencias aunque ya esté bien, y por qué?',
      '¿Qué haces con Tito?',
    ],
    pistas: [
      'Mira el número y también quién ayudó.',
      'Piensa en qué medicamento sigue rodando.',
      'Una baja sin medicamentos no es normal.',
    ],
    solucion: [
      'Keiner, nivel 1. Luzdary, nivel 3, porque necesitó ayuda. Tito, nivel 2, por debajo de 54.',
      'A Luzdary. La glibenclamida puede volver a bajarle la glucosa. Keiner debe seguir midiendo, porque el ejercicio puede bajarla horas después.',
      'Tito necesita una valoración médica pronto, el mismo día si vuelve a marearse. Sin medicamentos ni diabetes, hay que buscar la causa. Mientras tanto no debe manejar.',
    ],
  },
  caso: {
    titulo: 'El vecino que se tomó la que no era', objetivo: [2, 5],
    contexto: 'Un hombre de 61 años sin diabetes confundió las cajas y se tomó una glibenclamida de su esposa hace dos horas. Se siente perfecto. Marca 92. Está solo hasta la noche y pregunta si basta con comer bien.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que con 92 no hay riesgo, y que basta con que coma cada tres horas hasta la noche.', correcta: false, retro: 'La baja puede llegar tarde. Un 92 a las dos horas no la descarta.' },
      { texto: 'Que se acueste a descansar y se mida otra vez cuando llegue su esposa en la noche.', correcta: false, retro: 'Dormir solo es justo lo que no conviene: si la glucosa baja, no hay quien lo note.' },
      { texto: 'Que lo deben valorar hoy, y que no se quede solo porque la baja puede ser tardía.', correcta: true, retro: 'Correcto. Algunas tomas accidentales se vigilan al comienzo en casa, pero él está solo y no tiene diabetes. Que lo decida un médico hoy.' },
    ],
  },
  errores: [
    { error: 'Dar por terminado el episodio cuando la persona vuelve a conversar.', correccion: 'Con una sulfonilurea la glucosa puede volver a caer. Necesita observación.' },
    { error: 'Clasificar solo por el número.', correccion: 'Si necesitó ayuda de otra persona, es nivel 3, marque lo que marque.' },
    { error: 'Dar algo dulce por la boca a quien no responde.', correccion: 'Puede irse a los pulmones. Va el glucagón, si hay, y emergencias.' },
    { error: 'Entregar un antibiótico sin preguntar por la diabetes.', correccion: 'Varios aumentan el riesgo de hipoglucemia en quien toma una sulfonilurea.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué define el nivel 3?', respuesta: 'Que la persona necesite ayuda de otra para recuperarse, sin importar el número.' },
    { objetivo: 2, pregunta: '¿Por qué una sulfonilurea puede causar una segunda baja?', respuesta: 'Porque sigue haciendo salir insulina cuando el azúcar que se dio ya se gastó.' },
    { objetivo: 3, pregunta: 'Nombra tres antibióticos que obligan a preguntar por una sulfonilurea.', respuesta: 'Claritromicina, levofloxacino y trimetoprim con sulfametoxazol. También metronidazol y ciprofloxacino.' },
    { objetivo: 4, pregunta: '¿Qué se hace si la persona no responde?', respuesta: 'Nada por la boca. Glucagón inyectado o nasal si hay, acostarla de lado y llamar a emergencias.' },
    { objetivo: 5, pregunta: 'Alguien con glibenclamida se recuperó con jugo y marca 97. ¿Qué sigue?', respuesta: 'Urgencias para observación, acompañado y con sus medicamentos.' },
  ],
  resumen: [
    'Nivel 1, menos de 70. Nivel 2, menos de 54. Nivel 3, necesita ayuda.',
    'El azúcar corrige el momento; la sulfonilurea sigue actuando.',
    'Pregunta por un antibiótico nuevo y por el riñón.',
    'Quien no responde no recibe nada por la boca.',
    'Una baja grave por sulfonilurea se observa en urgencias, aunque ya esté bien.',
  ],
  referencias: [T1D26, MATTISHENT, KATP, T2D26, TMPSMX, PAREKH, MURAD, GPC15, KLEIN, CHUANG, INSULINOMA],
  keywords: ['hipoglucemia', 'hipoglucemia por sulfonilureas', 'glibenclamida', 'trimetoprim sulfametoxazol', 'interacciones con antibióticos', 'glucagón', 'octreótido', 'niveles de hipoglucemia'],
};
