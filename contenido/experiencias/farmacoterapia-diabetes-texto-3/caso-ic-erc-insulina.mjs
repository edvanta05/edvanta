/**
 * Caso inventado. Los cambios de dosis de Rosario ilustran un razonamiento, no son un
 * esquema publicado: las fuentes no dan una fórmula fija para bajar la insulina.
 *
 * Fuentes: ver fuentes.mjs. Completos: Yau 2022, ADA-KDIGO, consenso 2026, Elhassan
 * 2026, la revisión de FLOW (pedagogos), el caso de Hagiwara 2017 y la guía de días de
 * enfermedad. Solo el resumen: STEP-HFpEF DM, FLOW, FIGHT y LIVE.
 *
 * Cálculos (CKD-EPI 2021, mujer de 66 años): creatinina 1,5 → TFG 38; 1,7 → 33.
 * Subida de creatinina: 0,2 / 1,5 = 13 %. IMC: 84 / 1,57² = 34,1.
 * Insulina: 44 + 10 × 3 = 74; 38 + 8 × 3 = 62; 12 / 74 = 16 %. El 20 % de 74 es 14,8.
 * Metformina: 850 × 2 = 1.700 mg; con TFG de 30 a 44 el máximo es 1.000 mg.
 * Sitagliptina con TFG de 38: 50 mg; aquí se retira al iniciar la semaglutida.
 */
import { adaKdigo, masasInsulina, yau, flow, stepHf, pedagogos, consenso, elhassan, diasEnfermedad } from './fuentes.mjs';

export default {
  titulo: 'Caso: inicio de iSGLT2 y agonista GLP-1 en una persona con insuficiencia cardiaca, ERC e insulina',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Con esta clase cerramos la unidad, y la cerramos trabajando. Vas a acompañar a una sola persona durante cinco meses, desde el día en que recibe dos fórmulas nuevas hasta que su tratamiento queda más corto y más seguro. Todo lo que estudiaste por separado se va a juntar aquí. Si puedes, ten a la mano papel y lápiz.' },
  objetivo: 'El objetivo de esta clase es que puedas planear el inicio de un iSGLT2 y de un agonista del GLP-1 en alguien que además usa insulina y diurético: en qué orden, qué ajustar cada vez y qué vigilar entre un paso y otro.',
  gancho: {
    titulo: 'Dos especialistas, el mismo martes',
    texto: 'Rosario tiene 66 años y el martes tuvo dos citas. En la mañana, el cardiólogo le formuló empagliflozina. En la tarde, la nefróloga le formuló semaglutida. Los dos tienen razón. Ninguno supo del otro, y ninguno preguntó por la insulina, que la maneja un tercer médico. Rosario usa 74 unidades al día. Piensa empezar todo mañana, junto, «para salir de eso». Mientras habla, se levanta un poco la blusa para mostrarte dónde se inyecta siempre, y ves dos bultos del tamaño de una ciruela a los lados del ombligo. ¿Por dónde empiezas?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos profesionales de bata blanca revisan juntos la información de una tableta.',
      pie: 'Cuando a una persona la tratan tres médicos, alguien tiene que mirar la lista completa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/masas-en-sitios-de-insulina.webp', ancho: 752, alto: 550,
      alt: 'Abdomen de una persona. Debajo del ombligo se ven dos abultamientos redondeados, uno a cada lado.',
      pie: 'Dos masas en los sitios donde un hombre de 62 años se aplicó insulina por años. Usaba hasta 79 unidades al día sin lograr control. Al cambiar de sitio tuvo hipoglucemias, y le bastaron 38.',
      credito: { fuente: 'Hagiwara S, Taneda S, Fukumoto T, et al. Case Rep Endocrinol. 2017;2017:3985214, figura 1', url: 'https://doi.org/10.1155/2017/3985214', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/masas-de-insulina-en-tomografia.webp', ancho: 752, alto: 563,
      alt: 'Corte de tomografía del abdomen. En la grasa bajo la piel, a los dos lados de la línea media, hay zonas densas de forma ovalada.',
      pie: 'El mismo abdomen en tomografía. Las zonas claras dentro de la grasa son depósitos duros formados por la propia insulina. Lo que se inyecta ahí se absorbe mal y cuando quiere. Es una complicación rara; la grasa endurecida común es mucho más frecuente y da el mismo problema.',
      credito: { fuente: 'Hagiwara S, Taneda S, Fukumoto T, et al. Case Rep Endocrinol. 2017;2017:3985214, figura 2', url: 'https://doi.org/10.1155/2017/3985214', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'De las dos fórmulas nuevas, ¿cuál esperaría menos si fueras el corazón de Rosario?',
      respuesta: 'La empagliflozina. En insuficiencia cardíaca su beneficio se nota en los primeros meses. La semaglutida también le va a servir, pero necesita meses de subida.',
    },
    {
      pregunta: 'Si alguien se ha inyectado siempre en un bulto y mañana cambia de lugar, ¿qué le puede pasar con la misma dosis?',
      respuesta: 'Una hipoglucemia. La insulina que antes se quedaba atrapada ahora llega completa a la sangre.',
    },
  ],
  objetivos: [
    'Ordenar el inicio de un iSGLT2 y de un agonista del GLP-1, y justificar por qué no van juntos.',
    'Ajustar la insulina, el diurético y los medicamentos que sobran en cada paso.',
    'Interpretar los controles: creatinina, peso, presión y glucosas.',
    'Dejar un plan escrito para los días de enfermedad y para las hipoglucemias.',
  ],
  conceptos: [
    { icono: 'Clock', termino: 'Insulina basal', definicion: 'La de acción larga, que cubre la noche y los ratos sin comer. Es la última que se toca.' },
    { icono: 'Zap', termino: 'Insulina prandial', definicion: 'La de acción rápida, que se aplica con las comidas. Al comer menos, es la primera que sobra.' },
    { icono: 'Droplets', termino: 'Congestión', definicion: 'Exceso de líquido por el corazón: tobillos hinchados, ahogo al acostarse, subida rápida de peso.' },
    { icono: 'Shuffle', termino: 'Rotación de sitios', definicion: 'Cambiar el lugar de la inyección cada vez, para que la grasa no se endurezca y la insulina se absorba igual todos los días.' },
  ],
  mapa: {
    centro: 'El plan de Rosario',
    ramas: [
      { titulo: 'Hoy', icono: 'ClipboardCheck', nodos: ['Empagliflozina', 'Sitios nuevos, menos insulina', 'Metformina a 1.000 mg'] },
      { titulo: 'Un mes', icono: 'Eye', nodos: ['Creatinina y potasio', 'Presión y peso', 'Revisar furosemida'] },
      { titulo: 'Después', icono: 'Syringe', nodos: ['Fondo de ojo', 'Semaglutida 0,25 mg', 'Sale la sitagliptina'] },
      { titulo: 'Siempre', icono: 'ShieldCheck', nodos: ['Insulina basal', 'Plan para días enfermos', 'Un cambio cada vez'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, la foto completa',
      parrafos: [
        'Antes de opinar sobre las fórmulas, reúne los datos. Rosario mide 1,57 y pesa 84 kilos. Su índice de masa corporal es de 34. La creatinina está en 1,5, y con eso su TFG es de **38**. La RAC es de 410. La hemoglobina glicosilada, de 8,1 %.',
        'Del corazón sabemos algo valioso. La fracción de eyección es de **55 %**. Tiene insuficiencia cardíaca con fracción conservada, y además obesidad. Hoy trae los tobillos un poco hinchados y la presión en 132 sobre 76.',
        'Toma furosemida de 40 miligramos, losartán, metformina de 850 dos veces al día y sitagliptina de 100. Se aplica 44 unidades de glargina y 10 de lispro con cada comida. Setenta y cuatro en total.',
        '¿Notaste lo que no cuadra? Con una TFG de 38, la metformina no debe pasar de **1.000 miligramos al día**, y ella toma 1.700 [1]. La sitagliptina también está en una dosis alta para ese riñón. Y están los bultos.',
        'Mucho por arreglar. La tentación es corregirlo todo hoy. Ese sería el error. Mejor hacer dos listas: lo que no puede esperar y lo que sí. Los bultos, la metformina y el corazón van en la primera. La semaglutida va en la segunda.',
      ],
    },
    {
      titulo: 'Por qué la insulina parece no servir',
      parrafos: [
        'Empecemos por los bultos, porque explican más de lo que parece. Rosario se inyecta en los mismos dos puntos desde hace años, «porque ahí ya no duele». No duele porque ese tejido está endurecido. Y la insulina que entra ahí **se absorbe mal y de manera impredecible**.',
        'Le fueron subiendo la dosis porque no le hacía efecto. Es lo que ocurrió con un paciente publicado en una revista: llegó a 79 unidades diarias. Cuando rotó los sitios empezó a tener hipoglucemias, y terminó bien con **38** [2]. La mitad de su insulina se quedaba en el camino.',
        'La lección es doble. A Rosario hay que enseñarle a rotar. Y ese día **no puede seguir con las mismas 74 unidades**, porque van a actuar completas por primera vez en mucho tiempo.',
        'Le mostraste cómo hacerlo. Una semana en el lado derecho del abdomen, otra en el izquierdo, después los muslos. Cada pinchazo, a **dos dedos** del anterior, siempre en piel blanda y con aguja nueva. Dibujaron un mapa sencillo, como un reloj alrededor del ombligo, para que no tenga que acordarse.',
        'Los bultos, además, los debe ver el médico. Casi siempre son grasa endurecida, pero conviene confirmarlo.',
      ],
    },
    {
      titulo: 'El primer paso: empagliflozina',
      parrafos: [
        '¿Cuál de las dos fórmulas va primero? El corazón y el riñón de Rosario están en riesgo hoy, y el iSGLT2 protege los dos. Se puede iniciar con una TFG de 38 [1]. Es una tableta diaria, sin escalones. Así que **la empagliflozina entra ya** y la semaglutida espera unas semanas.',
        'Ahora la pregunta difícil: ¿hay que bajar la insulina por la empagliflozina? Con ese riñón, casi no va a bajar la glucosa, así que por ella sola no haría falta. Se baja por la rotación de sitios. Eso tiene una ventaja práctica. Si aparece una hipoglucemia esta semana, ya sabemos que la culpa es de la insulina.',
        'Pero con un límite. Cuando se empieza un iSGLT2, no se recomienda recortar la insulina **más del 20 %**, porque muy poca insulina abre la puerta a la cetoacidosis [3]. Con el médico acordaron pasar de 74 a 62 unidades, un 16 % menos.',
        '¿Y la **furosemida**? Los dos medicamentos sacan líquido. Si estuviera seca, habría que reducirla desde hoy. Como tiene los tobillos hinchados, se deja igual, y Rosario se pesa todas las mañanas [3].',
        'Al tercer día la llamaste. Había tenido una glucosa de 78 antes del almuerzo, sin síntomas. Con el médico bajaron otras dos unidades de esa comida. Ese es el valor de una llamada de cinco minutos: encontrar el 78 **antes de que sea un 48**.',
      ],
    },
    {
      titulo: 'Un mes después, los exámenes',
      parrafos: [
        'Rosario vuelve con una hoja y cara de susto. La creatinina pasó de 1,5 a 1,7. «Me dañaron el riñón», dice.',
        'Haz la cuenta con ella. Subió 0,2 sobre 1,5, es decir, un **13 %**. Una subida de hasta 30 % en las primeras semanas es esperable y no obliga a suspender [3]. Su TFG quedó en 33. Se repite el examen y se sigue adelante.',
        'Lo que sí merece un cambio es otra cosa. Bajó tres kilos, ya no tiene edema, la presión está en 104 sobre 60 y se marea al levantarse. Ahora sí está perdiendo demasiado líquido. El cardiólogo redujo la **furosemida a la mitad** y dejó la empagliflozina.',
        'Fíjate en el razonamiento. Ante el mareo, muchos habrían quitado el medicamento nuevo. Pero el nuevo es el que protege. El diurético está para quitar la hinchazón, y la hinchazón ya no está.',
      ],
    },
    {
      titulo: 'El segundo paso: semaglutida',
      parrafos: [
        'Con el corazón y el riñón estables, llega el turno de la semaglutida. En Rosario tiene tres razones: **menos avance del daño renal** [4], menos síntomas de insuficiencia cardíaca con obesidad [5] y menos insulina.',
        '¿Sumarla al iSGLT2 agrega protección? Es probable, porque actúan por caminos distintos. Hay que reconocer, sin embargo, que en FLOW solo una de cada seis personas usaba ya un iSGLT2. Son pocas para medir cuánto suma [6]. El consenso considera razonable la combinación en alguien como ella [7].',
        'Antes de la primera dosis, tres tareas. Un **fondo de ojo**, que no se hacía desde 2022. La pregunta por cáncer medular de tiroides, que fue negativa. Y retirar la sitagliptina.',
        'Empezó con 0,25 miligramos semanales. A medida que subía, comía menos, y la insulina de las comidas empezó a sobrar. No existe una fórmula exacta para bajarla. La regla es mirar **a qué hora aparece la glucosa baja**. Si es después de comer, se reduce la prandial. Si es en la madrugada o en ayunas, la basal [8].',
        'En la semana diez aparecieron varias glucosas de 70 después del almuerzo. La lispro bajó. En la catorce hubo náuseas, así que **se esperaron dos semanas** antes de subir a 1 miligramo. Nadie tenía afán. Un corazón y un riñón enfermos no perdonan tres días de vómito.',
      ],
    },
    {
      titulo: 'Cinco meses después',
      parrafos: [
        'Hoy Rosario se aplica 32 unidades de glargina en la noche y una inyección de semaglutida los domingos. **No volvió a usar lispro**. Pasó de 28 pinchazos semanales a 8. Pesa 78 kilos, su hemoglobina glicosilada es de 7,1 % y duerme con una sola almohada.',
        'La basal no se quitó. Lleva muchos años de diabetes, y no sabemos cuánta insulina propia le queda. Con un iSGLT2 en la fórmula, dejarla sin insulina sería un riesgo innecesario [3].',
        'En la nevera tiene pegada una hoja con dos columnas. A la izquierda, **qué suspender** si tiene vómito, diarrea o no puede comer [9]. A la derecha, qué no suspender nunca, y un teléfono. La hoja la escribió ella, contigo al lado.',
        'Piensa en aquel martes. Dos fórmulas correctas, empezadas el mismo día, sobre 74 unidades de insulina y unos sitios recién cambiados, pudieron terminar en una ambulancia. La diferencia la hizo alguien que miró todo junto. Ese es **tu trabajo**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'La lista de Rosario, renglón por renglón',
      alt: 'La empagliflozina se inicia ya; la metformina baja a 1.000 mg; la sitagliptina se retira al empezar la semaglutida; la insulina baja 16 % y la furosemida se vigila.',
      columnas: ['Medicamento', 'Qué se hace', 'Por qué'],
      filas: [
        ['Empagliflozina', 'Empezar esta semana', 'Protege corazón y riñón'],
        ['Semaglutida', 'Esperar un mes', 'Un cambio grande a la vez, y falta el fondo de ojo'],
        ['Glargina y lispro', 'De 74 a 62 unidades', 'Al rotar los sitios, van a actuar completas'],
        ['Metformina', 'Bajar a 1.000 mg al día', 'TFG de 38'],
        ['Sitagliptina', 'Retirar al iniciar la semaglutida', 'Van por la misma vía'],
        ['Furosemida', 'Igual por ahora', 'Todavía hay edema'],
        ['Losartán', 'Igual', 'Protege el riñón. Control de potasio'],
      ],
      nota: 'Todos los cambios los decidió el equipo médico. La farmacia los propuso, los ordenó y los explicó.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '79 a 38',
      titulo: 'Unidades de insulina, antes y después de cambiar de sitio',
      texto: 'Fue un solo paciente, con una complicación rara [2]. Pero la enseñanza sirve siempre: antes de subir la dosis, mira y toca la piel donde se inyecta.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Cinco meses, un paso a la vez',
      alt: 'El iSGLT2 se inicia en la semana 0; al mes se controlan creatinina, presión y diurético; en la semana 6 inicia la semaglutida, que llega a 1 mg cerca del cuarto mes mientras se retira la insulina de las comidas.',
      hitos: [
        { cuando: 'Semana 0', titulo: 'Empagliflozina y sitios nuevos', texto: 'Insulina en 62 unidades y metformina en 1.000 mg. Llamada a los tres días.', tono: 'bien' },
        { cuando: 'Semana 4', titulo: 'Control', texto: 'Creatinina de 1,7. Furosemida a la mitad por mareo y presión baja.', tono: 'alerta' },
        { cuando: 'Semana 6', titulo: 'Semaglutida 0,25 mg', texto: 'Con el fondo de ojo revisado. Sale la sitagliptina.', tono: 'bien' },
        { cuando: 'Semana 10', titulo: '0,5 mg', texto: 'Glucosas bajas después del almuerzo. Se reduce la lispro.', tono: 'alerta' },
        { cuando: 'Semana 16', titulo: '1 mg', texto: 'Se esperó dos semanas más por náuseas. Ya no necesita lispro.', tono: 'bien' },
        { cuando: 'Mes 5', titulo: 'Balance', texto: 'Glargina de 32 unidades, empagliflozina y semaglutida.', tono: 'bien' },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'Las unidades de insulina de Rosario',
      alt: 'La insulina diaria bajó de 74 a 62 unidades al cambiar los sitios, a 48 con semaglutida de 0,5 mg y a 32 a los cinco meses.',
      eje: 'Unidades de insulina al día, sumando glargina y lispro.',
      barras: [
        { etiqueta: 'El martes de las dos fórmulas', valor: 74, rotulo: '74', tono: 'alerta' },
        { etiqueta: 'Al rotar los sitios', valor: 62, rotulo: '62', tono: 'normal' },
        { etiqueta: 'Con semaglutida de 0,5 mg', valor: 48, rotulo: '48', tono: 'normal' },
        { etiqueta: 'A los cinco meses', valor: 32, rotulo: '32, solo glargina', tono: 'bien' },
      ],
      nota: 'Es un caso inventado para practicar. Cada persona baja a su ritmo, y algunas no pueden dejar la insulina de las comidas.',
      fuente: 'caso elaborado para esta clase.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Llama por una glucosa baja: ¿qué se ajusta?',
      alt: 'Primero se trata la hipoglucemia; si ocurrió después de comer se revisa la insulina prandial y si fue en ayunas o de madrugada, la basal.',
      preguntas: [
        { pregunta: '¿Ya tomó azúcar y se siente bien?', respuestas: [
          { cuando: 'No', hacer: 'Tratar primero. Si está confundida o no puede tragar, llamar a emergencias.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Buscar la hora.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿A qué hora ocurrió?', respuestas: [
          { cuando: 'En las horas después de comer', hacer: 'Avisar al médico para bajar la insulina de esa comida.', tono: 'alerta' },
          { cuando: 'De madrugada o en ayunas', hacer: 'Avisar al médico para bajar la basal.', tono: 'alerta' },
          { cuando: 'Sin un horario claro', hacer: 'Revisar comidas, técnica y sitios de inyección.', tono: 'normal' },
        ] },
      ],
      fuente: 'elaborado con la referencia 8.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: '¿Cuál es la mejor razón para no empezar las dos fórmulas el mismo día?',
      opciones: [
        { texto: 'Que la semaglutida y la empagliflozina se anulan si se inician juntas.', correcta: false, retro: 'No se anulan. Actúan por vías distintas y se pueden usar al tiempo más adelante.' },
        { texto: 'Que, si aparece mareo, vómito o hipoglucemia, no se sabría a qué se debe.', correcta: true, retro: 'Además, vomitar con un iSGLT2 y un diurético recién puestos es peligroso. Separarlos da claridad y seguridad.' },
        { texto: 'Que con una TFG de 38 solo se permite usar uno de los dos medicamentos.', correcta: false, retro: 'Con esa TFG se pueden usar los dos. La semaglutida no necesita ajuste por el riñón.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Imagina que la creatinina de Rosario hubiera pasado de 1,5 a 2,1 en un mes. ¿Cambia tu lectura?',
      opciones: [
        { texto: 'Sí: subió 40 %. Hay que buscar deshidratación u otros fármacos y llamar al médico.', correcta: true, retro: 'Es 0,6 sobre 1,5. Pasa del 30 %. La subida esperable ya no la explica, y toca buscar otra causa.' },
        { texto: 'No: toda subida después de un iSGLT2 es normal y se corrige sola con el tiempo.', correcta: false, retro: 'Es esperable hasta un 30 %. Más allá, casi siempre hay algo más.' },
        { texto: 'Sí: demuestra que es alérgica al iSGLT2 y no podrá volver a usarlo nunca.', correcta: false, retro: 'No es una alergia. Resuelta la causa, muchas veces se puede reiniciar.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 1,
      pregunta: 'Si la fracción de eyección de Rosario fuera de 28 % y no de 55 %, ¿qué cambiaría en el plan?',
      opciones: [
        { texto: 'Nada, porque los dos medicamentos sirven igual en todas las insuficiencias cardíacas.', correcta: false, retro: 'El iSGLT2 sí sirve con cualquier fracción. Los agonistas del GLP-1, no.' },
        { texto: 'La empagliflozina, que no se podría usar con el corazón tan débil.', correcta: false, retro: 'Al contrario. Con esa fracción, el iSGLT2 es parte del tratamiento básico.' },
        { texto: 'La semaglutida, que no se iniciaría sin que el cardiólogo lo conversara.', correcta: true, retro: 'Con fracción baja, los estudios con liraglutida no mostraron beneficio y dejaron una señal de daño.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa la furosemida', texto: 'Saber cuándo bajarla es la mitad de este caso. Revisa dosis y qué vigilar.', boton: 'Ver furosemida', ruta: '/vademecum/furosemida' },
    { titulo: 'Practica con una hipoglucemia', texto: 'Una persona que usa insulina llega temblando. Decide qué hacer y qué cambiar después.', boton: 'Resolver el caso', ruta: '/casos-clinicos/hipoglucemia' },
    { titulo: 'Cierra la unidad con un examen', texto: 'Preguntas sobre insuficiencia cardíaca, con explicación en cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta de la insulina, con lápiz',
    enunciado: 'El médico de Rosario te pregunta cuánta insulina sugieres el día en que empieza la empagliflozina y cambia los sitios de inyección. Usa 44 unidades de glargina y 10 de lispro en desayuno, almuerzo y comida. No ha tenido hipoglucemias. Su glucosa en ayunas va de 140 a 170. ¿Cómo llegas a una propuesta?',
    pasos: [
      { titulo: 'Suma todo', accion: 'Tres dosis de 10 son 30. Con 44 de glargina, 74 unidades al día.', porque: 'El recorte se calcula sobre el total, no sobre una sola insulina.' },
      { titulo: 'Fija el límite', accion: 'El 20 % de 74 es 14,8. No conviene bajar más de 14.', porque: 'Con un iSGLT2 recién iniciado, recortar de más favorece las cetonas [3].' },
      { titulo: 'Reparte', accion: 'Glargina de 44 a 38. Lispro de 10 a 8 en cada comida.', porque: 'Los dos tipos de insulina pasaban por los bultos, así que los dos van a actuar mejor.' },
      { titulo: 'Comprueba', accion: 'Ocho por tres son 24. Más 38, da 62. Bajó 12 unidades, un 16 %.', porque: 'Está dentro del límite.' },
      { titulo: 'Pon un vigilante', accion: 'Glucosa antes de cada comida y al acostarse durante diez días. Llamada al tercer día.', porque: 'Nadie puede predecir cuánta insulina se estaba perdiendo. Los números lo van a decir.' },
    ],
    conclusion: 'Propuesta: 38 de glargina y 8 de lispro con cada comida. Si alguna glucosa baja de 100 antes de comer, se vuelve a llamar sin esperar el control. Es un punto de partida para conversar con el médico, no una fórmula fija.',
  },
  practica: {
    titulo: 'Un domingo con diarrea', objetivo: [4, 2],
    enunciado: 'Mes cuatro. Rosario lleva dos días con diarrea y hoy vomitó el desayuno. Es domingo, día de su semaglutida. Toma empagliflozina, furosemida de 20 mg, losartán y metformina, y se aplica 34 unidades de glargina. El glucómetro marca 132. Llama y pregunta: «Como casi no he comido, ¿dejo la insulina y me pongo la semaglutida?».',
    preguntas: [
      '¿Qué suspende hoy y qué no suspende?',
      '¿Qué haces con la dosis de semaglutida?',
      '¿Qué síntomas la mandan a urgencias, aunque el glucómetro diga 132?',
    ],
    pistas: [
      'Piensa en cuáles sacan líquido o dependen del riñón para salir.',
      'Una glucosa de 132 tranquiliza. Con un iSGLT2, no debería tranquilizar del todo.',
      'Hay una insulina que el cuerpo necesita incluso en ayunas.',
    ],
    solucion: [
      '**Suspende por ahora.** Empagliflozina, metformina, furosemida y losartán, avisando al médico hoy mismo. Son los que deshidratan, se acumulan o cargan el riñón cuando falta líquido [9].',
      '**No suspende.** La glargina. El médico puede bajar algo la dosis, pero quitarla por completo abre la puerta a la cetoacidosis.',
      '**La semaglutida.** Hoy no. Aplicarla con vómito lo empeora. Se retoma cuando esté comiendo, según lo indique el médico.',
      '**A urgencias.** Vómito que no cede, dolor abdominal, respiración agitada, mucho sueño o casi no orinar. Conviene medir cetonas: puede haber cetoacidosis con una glucosa de 132.',
      '**Para volver.** Cuando pase uno o dos días comiendo y bebiendo normal, se reinicia todo con el médico. Que no se quede suspendido por olvido.',
    ],
  },
  caso: {
    titulo: '«Con dos medicamentos tan buenos, ¿para qué insulina?»', objetivo: [2, 4],
    contexto: 'Un médico joven reemplaza al de Rosario en el control del quinto mes. Ve empagliflozina, semaglutida de 1 mg, 32 unidades de glargina y hemoglobina glicosilada de 7,1 %. Sus ayunos van de 98 a 124 y no ha tenido glucosas bajas en seis semanas. Rosario tuvo su primera insulina hace catorce años. Él quiere darle una alegría y suspender la glargina hoy. Te llama para confirmar.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que está bien suspenderla, porque con 7,1 % ya demostró que no la necesita para nada.', correcta: false, retro: 'El 7,1 % se logró con la glargina puesta. No dice qué pasaría sin ella.' },
      { texto: 'Que está bien suspenderla si se dobla la empagliflozina, para compensar la glucosa.', correcta: false, retro: 'Con su TFG no bajaría más la glucosa. Y menos insulina con más iSGLT2 es la combinación peligrosa.' },
      { texto: 'Que no la toque nunca, porque quien empieza insulina la tiene que usar de por vida.', correcta: false, retro: 'Es un mito. Algunas personas la dejan. Se hace por pasos y sabiendo cuánta insulina propia queda.' },
      { texto: 'Que mejor no de golpe: puede reducirla por pasos y medir péptido C antes de pensar en retirarla.', correcta: true, retro: 'Son catorce años de insulina y un iSGLT2 en la fórmula. El péptido C orienta sobre la insulina propia antes de un retiro total [8].' },
    ],
  },
  errores: [
    { error: 'Empezar todo lo nuevo el mismo día «para salir de eso».', correccion: 'Primero lo que atiende el mayor peligro. Lo demás, en unas semanas, con el control en la mano.' },
    { error: 'Subir la insulina sin mirar la piel.', correccion: 'Antes de cada aumento, pide ver y tocar los sitios. Si hay bultos, se rota y se baja la dosis.' },
    { error: 'Quitar el iSGLT2 al primer mareo.', correccion: 'Si ya no hay edema, lo que suele sobrar es el diurético. Consúltalo con el médico.' },
    { error: 'Suspender la insulina basal porque la persona no está comiendo.', correccion: 'La basal cubre el ayuno. Se puede ajustar, pero no se elimina, y menos con un iSGLT2.' },
    { error: 'Dar por hecho que cada especialista sabe lo que formuló el otro.', correccion: 'Una llamada o una lista actualizada en la mano de la persona evita la mayoría de estos choques.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué fue primero la empagliflozina?', respuesta: 'Porque protege pronto el corazón y el riñón, no tiene escalones y con TFG de 38 se puede iniciar.' },
    { objetivo: 2, pregunta: '¿Cuánto es lo máximo que se aconseja recortar la insulina al empezar un iSGLT2?', respuesta: 'Alrededor de un 20 %. Recortar más favorece la cetoacidosis.' },
    { objetivo: 2, pregunta: '¿Cuándo se reduce la furosemida?', respuesta: 'Cuando ya no hay congestión y aparecen mareo, presión baja o pérdida rápida de peso.' },
    { objetivo: 3, pregunta: 'La creatinina sube de 1,5 a 1,7. ¿Qué significa?', respuesta: 'Es un 13 %, dentro de lo esperable. Se repite el examen y se continúa.' },
    { objetivo: 3, pregunta: 'Glucosas bajas después del almuerzo: ¿qué insulina se revisa?', respuesta: 'La prandial de esa comida.' },
    { objetivo: 4, pregunta: '¿Qué insulina no se suspende en un día de enfermedad?', respuesta: 'La basal. Puede necesitar un ajuste, pero no se elimina.' },
    { objetivo: 4, pregunta: '¿Qué debe decir la hoja de la nevera?', respuesta: 'Qué suspender con vómito, diarrea o ayuno, qué no suspender, cuándo ir a urgencias, cuándo reiniciar y a quién llamar.' },
  ],
  resumen: [
    '**Un cambio grande a la vez**: primero el iSGLT2, semanas después el agonista del GLP-1.',
    'Mira la **piel** antes de subir la insulina. Al rotar los sitios, la dosis se baja.',
    'Con un iSGLT2, no recortes la insulina **más del 20 %** ni quites la basal.',
    'Mareo sin edema: revisa el **diurético** antes de culpar al medicamento nuevo.',
    'La persona se va con una **hoja escrita** para los días de enfermedad.',
  ],
  referencias: [adaKdigo, masasInsulina, yau, flow, stepHf, pedagogos, consenso, elhassan, diasEnfermedad],
  keywords: [
    'caso clínico iSGLT2 y GLP-1', 'empagliflozina con insulina', 'semaglutida con insulina ajuste', 'reducir insulina con GLP-1',
    'iSGLT2 y furosemida', 'insuficiencia cardíaca ERC y diabetes caso', 'lipohipertrofia insulina dosis', 'creatinina sube con iSGLT2',
  ],
};
