/**
 * Fuentes: ver fuentes.mjs (qué se leyó completo y qué solo en resumen).
 * En esta clase: completos, Meco 2026, Selbie 2025, Yau 2022, ADA-KDIGO 2022,
 * consenso 2026, EMPA-KIDNEY, Awdishu 2025 y el mapa de evidencia de Watson 2022.
 * Solo el resumen: el consenso Delphi de Watson 2023, Bouwmans 2026 y CANVAS.
 *
 * Las reglas de días de enfermedad NO tienen ensayos que muestren beneficio, y las
 * fuentes no coinciden: Watson 2023 y KDIGO las proponen; Bouwmans las encuentra
 * poco convincentes. La clase lo dice.
 * Cirugía: las guías van de suspender solo ese día a suspender 4 días antes.
 *
 * Cálculos: ninguno propio.
 */
import { meco, diasEnfermedad, consenso, empaKidney, yau, canvas, adaKdigo, awdishu, mapaDiasEnfermedad, bouwmans, selbie } from './fuentes.mjs';

export default {
  titulo: 'Seguridad de los iSGLT2: cetoacidosis euglucémica, depleción de volumen, infecciones y reglas de días de enfermedad',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. La clase pasada vimos todo lo bueno de los iSGLT2. Hoy toca la otra mitad de la conversación: lo que puede salir mal y cómo evitarlo. La mayoría de los problemas son leves y se previenen con dos minutos de explicación. Hay uno que es raro y grave, y su truco favorito es esconderse detrás de una glucosa casi normal. Ese es el que no se te puede pasar.' },
  objetivo: 'El objetivo de esta clase es que reconozcas a tiempo las complicaciones de los iSGLT2 y que cada persona salga de la farmacia sabiendo cuándo pausar la pastilla y cuándo correr a urgencias.',
  gancho: {
    titulo: 'Un audio a las ocho de la noche',
    texto: 'Te llega un audio de Jairo, el esposo de Rosalba. Ella tiene 52 años, usa insulina glargina y toma dapagliflozina. Hace diez días empezó una dieta sin harinas para llegar más delgada a un matrimonio, y como la glucosa le bajó, se redujo la insulina a la mitad. «Desde ayer tiene náuseas, le duele el estómago y está respirando como si hubiera subido escaleras. Pero no se preocupe, no es el azúcar: le acabo de medir y está en 186. ¿Qué le compro para la gastritis?». El dato que a él lo tranquiliza es el que a ti debería ponerte alerta. Vamos a ver por qué.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija miran una tableta sentadas a la mesa, con un pastillero y una taza al lado.',
      pie: 'Las señales de alarma se explican también a la familia. Muchas veces es quien pide ayuda.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/candida-con-hifas.webp', ancho: 729, alto: 257,
      alt: 'Ocho campos de microscopio, en dos filas, con hongos teñidos de violeta. Se ven células redondas y filamentos largos señalados con flechas de color.',
      pie: 'Candida albicans al microscopio. Son cuatro muestras tomadas de la vagina y cultivadas en el laboratorio, una por columna y con dos caldos distintos. Las bolitas son levaduras. Los filamentos largos son la forma con la que el hongo invade el tejido. La glucosa en la orina le da alimento, y por eso esta infección es la molestia más común con los iSGLT2.',
      credito: { fuente: 'Sabbatini S, Visconti S, Gentili M, et al. Microorganisms. 2021;9(12):2577, figura 5', url: 'https://doi.org/10.3390/microorganisms9122577', licencia: 'CC BY 4.0', cambios: 'Recorte: cuatro aislamientos.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/gangrena-de-fournier-en-tomografia.webp', ancho: 1400, alto: 961,
      alt: 'Tomografía de la parte baja de la pelvis de un hombre. Flechas naranjas señalan zonas negras de gas dentro del escroto y los tejidos vecinos.',
      pie: 'Gangrena de Fournier en una tomografía. Las flechas señalan manchas negras dentro del escroto: es gas producido por las bacterias, donde nunca debería haberlo. Es un hombre de 57 años con diabetes muy descontrolada, que llevaba dos semanas con dolor antes de consultar. El reporte no menciona que tomara un iSGLT2.',
      credito: { fuente: 'Sakamoto GF, Howard A, Tsai R, et al. Cureus. 2026;18(8):e115275, figura 2', url: 'https://doi.org/10.7759/cureus.115275', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Con lo que cuenta Jairo, ¿qué le falta medir?',
      respuesta: 'Las cetonas, mejor en sangre. Con un iSGLT2 puede haber cetoacidosis con la glucosa apenas alta. Y con esos síntomas no se espera en casa a conseguir las tiras.',
    },
    {
      pregunta: '¿Cuántas cosas hizo Rosalba que aumentan el riesgo?',
      respuesta: 'Dos muy claras: dejó las harinas y se redujo la insulina a la mitad. Cada una empuja al cuerpo a quemar grasa, y el iSGLT2 oculta la señal.',
    },
  ],
  objetivos: [
    'Explicar por qué un iSGLT2 puede causar cetoacidosis con glucosa casi normal.',
    'Reconocer los síntomas y los desencadenantes que obligan a medir cetonas y remitir a urgencias.',
    'Prevenir la deshidratación y las infecciones genitales con una buena entrega.',
    'Aplicar las reglas de días de enfermedad y de cirugía, sabiendo hasta dónde llega su evidencia.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Cetonas', definicion: 'Combustible que el hígado fabrica con grasa cuando falta insulina o faltan carbohidratos. En exceso acidifican la sangre. La principal es el betahidroxibutirato.' },
    { icono: 'AlertTriangle', termino: 'Cetoacidosis euglucémica', definicion: 'Cetoacidosis con glucosa que casi siempre está por debajo de 250 mg/dL [1]. El nombre dice que el azúcar parece normal, no que el cuadro sea leve.' },
    { icono: 'Droplets', termino: 'Depleción de volumen', definicion: 'Pérdida de agua y sodio que deja poca sangre circulando. Se nota como mareo al ponerse de pie, sed y presión baja.' },
    { icono: 'Bug', termino: 'Infección micótica genital', definicion: 'Infección por hongos en la vulva, la vagina o el glande. Produce picazón, enrojecimiento y a veces una secreción blanca.' },
    { icono: 'CalendarClock', termino: 'Reglas de días de enfermedad', definicion: 'Instrucciones para pausar por poco tiempo ciertos medicamentos cuando hay vómito, diarrea o no se puede comer ni beber, y para volver a empezarlos después [2].' },
  ],
  mapa: {
    centro: 'Seguridad de los iSGLT2',
    ramas: [
      { titulo: 'Cetoacidosis', icono: 'Zap', nodos: ['Rara y grave', 'Glucosa engañosa', 'Medir cetonas', 'Urgencias'] },
      { titulo: 'La disparan', icono: 'AlertTriangle', nodos: ['Ayuno o dieta sin harinas', 'Bajar la insulina', 'Infección o cirugía', 'Alcohol'] },
      { titulo: 'Falta de líquido', icono: 'Droplets', nodos: ['Diurético', 'Persona mayor', 'Vómito o diarrea'] },
      { titulo: 'Infecciones', icono: 'Bug', nodos: ['Hongos: frecuentes', 'Fournier: rarísima', 'Higiene y consulta'] },
      { titulo: 'Pausar y volver', icono: 'RefreshCw', nodos: ['Días de enfermedad', 'Antes de cirugía', 'Reiniciar al comer bien'] },
    ],
  },
  secciones: [
    {
      titulo: 'El cuerpo que cree estar en ayuno',
      parrafos: [
        'Pensemos en una casa con dos cocinas. La principal funciona con glucosa y necesita insulina para encenderse. La de emergencia funciona con grasa, y su humo son las **cetonas**. Un poco de humo no hace daño. El problema llega cuando la cocina de emergencia se queda prendida y nadie abre la ventana.',
        'El iSGLT2 empuja hacia esa segunda cocina. Al sacar glucosa por la orina, baja un poco la insulina y sube el glucagón. El hígado lee ese mensaje como si la persona llevara horas sin comer, y fabrica cetonas [1].',
        'En la mayoría de la gente la cosa no pasa de ahí. Pero si además falta comida, falta insulina o llega una infección, el humo llena la casa. La sangre se acidifica. Y como el riñón sigue botando azúcar, **el glucómetro no se dispara**. Eso es lo que la hace traicionera.',
        'Que sea grave no significa que sea frecuente. En los grandes estudios con diabetes tipo 2 ocurrió en 1 a 6 de cada 1.000 personas con el fármaco, frente a 3 o menos con placebo [3]. En EMPA-KIDNEY, con más de seis mil participantes, hubo seis casos contra uno [4]. En la diabetes tipo 1 es otra historia: 4 a 6 de cada 100 [5].',
      ],
    },
    {
      titulo: 'Sospechar cuando el glucómetro tranquiliza',
      parrafos: [
        'Los síntomas parecen de cualquier otra cosa. Náuseas, vómito, dolor de barriga, un cansancio que no se explica. Y una pista que vale oro: la **respiración rápida y profunda sin enfermedad del pulmón** [1]. Es el cuerpo tratando de botar ácido por el aire.',
        'Con esos síntomas y un iSGLT2 de por medio, la pregunta útil no es «cuánto tiene de azúcar», sino «cuánto tiene de cetonas». Se prefieren en sangre. Un betahidroxibutirato de **3 mmol por litro o más** apoya con fuerza el diagnóstico, que se confirma en urgencias con gases y bicarbonato. Las tiras de orina sirven si no hay otra cosa, pero al comienzo pueden salir engañosamente bajas [1].',
        'Pregunta también por los días anteriores. ¿Suspendió la pastilla hace poco? No importa: el efecto dura varios días después de la última toma, así que cuenta cualquier uso de la última semana [1]. ¿Se bajó la insulina? ¿Hizo ayuno, dieta sin harinas, tomó bastante alcohol, tuvo fiebre?',
        'Una sospecha así no se maneja por teléfono ni en el mostrador. En el hospital le darán líquidos, insulina con dextrosa para poder seguirla aunque la glucosa esté normal, y potasio vigilado [1]. Tu papel es que llegue pronto y con una nota que diga: **toma un iSGLT2**.',
      ],
    },
    {
      titulo: 'Cuando la persona se queda sin líquido',
      parrafos: [
        'Este grupo hace orinar más. Casi todos lo compensan bebiendo un poco más de agua y ni lo notan. En los estudios largos no hubo un exceso claro de deshidratación ni de daño renal agudo [3]. Eso habla del promedio, y en la farmacia uno no atiende promedios.',
        '¿Quién necesita más cuidado? La persona mayor que bebe poco, la que toma un diurético de asa como la furosemida y la que ya tiene la presión baja. También cualquiera que esté perdiendo líquido por vómito o diarrea.',
        'Las señales se aprenden rápido: mareo al levantarse, boca seca, orina escasa y oscura. Ante eso se mide la presión, se pregunta por los otros medicamentos y se consulta ese día. Con diurético y sin signos de congestión, el médico puede bajar la dosis de ese diurético al comenzar el iSGLT2 [5].',
        'Quizá hayas oído hablar de amputaciones. Vino de un solo programa, CANVAS, donde la canagliflozina casi duplicó las de dedos y pies [6]. Un estudio posterior con el mismo fármaco no lo repitió, los demás iSGLT2 tampoco, y la advertencia de recuadro que llevaba en Estados Unidos se retiró en 2020 [5]. Lo que sí queda es una buena costumbre: preguntar por los pies en cada visita.',
      ],
    },
    {
      titulo: 'Hongos muchas veces, Fournier casi nunca',
      parrafos: [
        'Aquí está la molestia que vas a oír más, aunque casi siempre en voz baja. Con glucosa en la orina, los hongos tienen comida servida. En los estudios la infección genital apareció en el **6 %** con iSGLT2 y en el 1 % con placebo. Es más común en mujeres [7], en quien ya la tuvo antes y en los primeros meses [5].',
        'La buena noticia es que se trata fácil. Una dosis única de fluconazol de 150 mg suele bastar, y **no hay que suspender el iSGLT2** [5]. Antes, claro, se revisan el embarazo, el hígado y las interacciones. Si vuelve una y otra vez, se comenta con el médico.',
        'Y se previene hablando. Dilo con naturalidad, al entregar la primera caja: «Esta pastilla saca azúcar por la orina. Séquese bien después de orinar, cambie la ropa interior húmeda, y si aparece picazón, venga; tiene solución». Quien lo sabe de antemano no la abandona en silencio.',
        '¿Y las infecciones urinarias? Los estudios más recientes no confirmaron que aumenten [5]. Si alguien tiene ardor y fiebre, se estudia como en cualquier otra persona.',
        'La **gangrena de Fournier** es otra cosa. Es una infección que destruye con rapidez los tejidos entre los genitales y el ano. Se reportaron 55 casos en personas con iSGLT2, pero al revisar 84 estudios no hubo diferencia con los controles [5]. Es rarísima. Aun así, dolor fuerte, hinchazón o piel oscura en esa zona, con fiebre o malestar, es una **urgencia quirúrgica**. Ahí no se vende una crema.',
      ],
    },
    {
      titulo: 'El día que la persona amanece enferma',
      parrafos: [
        'Vómito, diarrea, fiebre alta, nada le pasa por la garganta. Ese día el iSGLT2 no ayuda y puede complicar las cosas. El consejo es **pausarlo**, y volver a tomarlo entre 24 y 48 horas después de estar comiendo y bebiendo normal [2,5].',
        'En la guía del riñón esa lista se recuerda con la sigla SADMANs. Además de los iSGLT2, reúne los inhibidores de la ECA, los ARA dos, los diuréticos, la metformina y los antiinflamatorios [8]. Pausarlos busca evitar presión baja y lesión renal.',
        'La insulina es la excepción que hay que gritar. **No se suspende por estar enfermo**, porque sin ella se prende la cocina de emergencia. La dosis se ajusta según la glucosa y las cetonas, con el plan que haya dejado el equipo tratante.',
        'Ahora, una dosis de honestidad. Estas reglas nacen del acuerdo entre expertos. Una búsqueda amplia no encontró estudios que demostraran que evitan hospitalizaciones [9]. Y un grupo de nefrólogos revisó la evidencia en 2026 y no quedó convencido. Lo que les preocupa es lo que pasa después: la gente suspende y **nadie le dice que vuelva a empezar** [10].',
        'Con el iSGLT2 la pausa tiene un motivo adicional, que es la cetoacidosis. Por eso la seguimos recomendando. Solo que una regla bien dada tiene dos mitades: cuándo parar y cuándo retomar. Escríbelas juntas.',
      ],
    },
    {
      titulo: 'Antes del quirófano, y qué le dices a Jairo',
      parrafos: [
        'Una cirugía junta casi todos los disparadores: ayuno, estrés y menos insulina. ¿Cuántos días antes se suspende? Las guías no se ponen de acuerdo. Una revisión de nueve encontró de todo, desde dejar solo la dosis de ese día hasta parar cuatro días antes [11]. El consenso de 2026 habla de **tres a cuatro días** para la cirugía programada [3]. En lo que sí coinciden es en el regreso: cuando la persona coma bien y no tenga cetonas [11].',
        'Si en tu mostrador alguien menciona una operación o una colonoscopia, pregunta qué instrucción le dieron para esta pastilla. Muchas veces la respuesta es ninguna, y todavía hay tiempo de llamar.',
        'Y ahora sí, el audio de Jairo. No le vendes nada para la gastritis. Le contestas de inmediato: «Eso puede ser una complicación grave de la dapagliflozina, aunque el azúcar esté en 186. **Llévela ya a urgencias**. Lleve la caja y diga que toma esta pastilla, que se bajó la insulina y que dejó las harinas. Pida que le midan las cetonas».',
        'Rosalba tenía el betahidroxibutirato en 5,8. Pasó dos días hospitalizada y salió bien. Hoy sabe algo que nadie le había explicado antes: con esa pastilla, ni las dietas extremas ni la insulina se cambian sin preguntar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Cómo se llega a una cetoacidosis con glucosa de 186',
      alt: 'El iSGLT2 baja la insulina y sube el glucagón; la grasa se libera, el hígado produce cetonas y el riñón sigue eliminando glucosa, de modo que la sangre se acidifica con glucosa casi normal.',
      origen: 'iSGLT2 más un desencadenante',
      nodos: [
        { dibujo: 'pancreas', titulo: 'Páncreas', efecto: 'Menos insulina, más glucagón', texto: 'El cuerpo interpreta que está en ayuno [1].', tono: 'alerta' },
        { dibujo: 'grasa', titulo: 'Tejido graso', efecto: 'Suelta grasa', texto: 'Más aún si la persona no come harinas o se bajó la insulina.', tono: 'alerta' },
        { dibujo: 'higado', titulo: 'Hígado', efecto: 'Fabrica cetonas', texto: 'Acumuladas, vuelven ácida la sangre.', tono: 'alto' },
        { dibujo: 'rinon', titulo: 'Riñón', efecto: 'Sigue botando glucosa', texto: 'Por eso el glucómetro no se dispara.', tono: 'alto' },
      ],
      resultado: 'Sangre ácida con una glucosa que no asusta a nadie.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta',
      titulo: 'Una glucosa de 150 no descarta cetoacidosis',
      texto: 'Si toma un iSGLT2 y tiene náuseas, vómito, dolor abdominal o respira rápido, se miden cetonas aunque el glucómetro esté tranquilo [1]. Con esos síntomas, el lugar es urgencias.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Lo que te cuentan y lo que haces',
      alt: 'Náuseas con respiración rápida y dolor intenso con hinchazón genital van a urgencias; el mareo se valora ese día; la picazón genital se trata sin suspender el iSGLT2.',
      columnas: ['Lo que cuenta la persona', 'Lo que piensas', 'Qué haces'],
      filas: [
        ['Náuseas, dolor de barriga, respira rápido, muy cansada', 'Cetoacidosis', '**Urgencias.** No toma más el iSGLT2. Que informe el nombre del medicamento y pida cetonas.'],
        ['Dolor fuerte, hinchazón o piel oscura cerca de los genitales, con fiebre', 'Gangrena de Fournier', '**Urgencias.** No esperar a mañana.'],
        ['Mareo al levantarse, boca seca, orina poca', 'Falta de líquido', '**Valoración ese día.** Medir presión y revisar el diurético.'],
        ['Vómito o diarrea, no puede comer', 'Día de enfermedad', 'Pausar el iSGLT2, no la insulina. Consultar si no mejora o si hay cetonas.'],
        ['Picazón genital, enrojecimiento, secreción blanca', 'Infección por hongos', 'Tratarla. Seguir con el iSGLT2 y reforzar la higiene.'],
      ],
      nota: 'Reporta las reacciones graves al programa de farmacovigilancia de tu institución o al INVIMA.',
      fuente: 'elaborada con las referencias 1, 5 y 2.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Qué hacer un día de enfermedad con iSGLT2',
      alt: 'Con respiración rápida, somnolencia o vómito intenso se va a urgencias; si no puede comer ni beber se pausa el iSGLT2 y se mantiene la insulina; se reinicia tras 24 a 48 horas de comer y beber normal.',
      preguntas: [
        { pregunta: '¿Respira rápido, está somnolienta, vomita sin parar o tiene cetonas?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora, con la caja del medicamento.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar si come y bebe.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Puede comer y beber como siempre?', respuestas: [
          { cuando: 'Sí', hacer: 'Seguir igual y tomar líquidos.', tono: 'bien' },
          { cuando: 'No', hacer: 'Pausar el iSGLT2. No suspender la insulina; medir la glucosa más seguido.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Ya lleva entre 24 y 48 horas comiendo y bebiendo bien?', respuestas: [
          { cuando: 'Sí', hacer: 'Reiniciar el iSGLT2 y anotarlo.', tono: 'bien' },
          { cuando: 'No', hacer: 'Mantener la pausa y consultar al médico.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es un acuerdo de expertos, no el resultado de un ensayo. Quien tenga insuficiencia cardíaca, falla renal avanzada o insulina necesita un plan escrito por su equipo.',
      fuente: 'elaborado con las referencias 2, 5 y 1.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'El iSGLT2 alrededor de una cirugía programada',
      alt: 'El iSGLT2 se suspende tres días antes de la cirugía, cuatro si es ertugliflozina, y se reinicia cuando la persona come bien y no tiene cetonas.',
      hitos: [
        { cuando: 'Al programarla', titulo: 'Avisar', texto: 'Contarle al cirujano y al anestesiólogo que toma un iSGLT2. Pedir la instrucción por escrito.', tono: 'normal' },
        { cuando: '4 días antes', titulo: 'Se deja la ertugliflozina', texto: 'Permanece más tiempo en el cuerpo que las otras [11].', tono: 'alerta' },
        { cuando: '3 días antes', titulo: 'Se dejan los demás', texto: 'Es lo que piden la asociación americana de diabetes y la agencia de Estados Unidos [11]. Otras guías indican menos días.', tono: 'alerta' },
        { cuando: 'Mientras tanto', titulo: 'La insulina basal sigue', texto: 'Puede necesitar ajuste, pero no se quita por completo [1].', tono: 'alto' },
        { cuando: 'Después', titulo: 'Volver a empezar', texto: 'Cuando coma bien y las cetonas estén normales [11]. Alguien tiene que decírselo.', tono: 'bien' },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Mujer con empagliflozina, vómito desde anoche y glucosa de 164. Su hijo pide algo para el vómito. ¿Qué haces primero?',
      opciones: [
        { texto: 'Le das suero oral y pides que vuelva a medir la glucosa cada cuatro horas.', correcta: false, retro: 'La glucosa puede seguir normal mientras la acidosis avanza. Medirla más veces da una tranquilidad falsa.' },
        { texto: 'Preguntas por la respiración y el dolor, y la envías a que le midan cetonas.', correcta: true, retro: 'Vómito con un iSGLT2 es motivo para buscar cetonas, sin importar lo que diga el glucómetro.' },
        { texto: 'Le explicas que con 164 el azúcar está bien, así que debe ser un virus.', correcta: false, retro: 'Puede ser un virus, y aun así desencadenar una cetoacidosis. Con este medicamento la glucosa no la descarta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una señora vuelve al mes con picazón vaginal y secreción blanca. Dice que va a dejar la dapagliflozina. ¿Qué le respondes?',
      opciones: [
        { texto: 'Que hace bien en dejarla, porque la infección va a volver siempre.', correcta: false, retro: 'No siempre vuelve. Suspenderla por una infección tratable le quita la protección del corazón y del riñón.' },
        { texto: 'Que se aguante la picazón, porque se quita sola cuando el cuerpo se acostumbra.', correcta: false, retro: 'No se resuelve por costumbre. Sin tratamiento, lo más probable es que abandone el medicamento.' },
        { texto: 'Que se trata, casi siempre con una sola dosis, y que puede seguir tomándola.', correcta: true, retro: 'Es una infección frecuente y manejable. Se tratan los hongos, se refuerza la higiene y se mantiene el fármaco.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un paciente con insulina basal y canagliflozina tiene diarrea y no ha podido comer. ¿Qué instrucción es la correcta?',
      opciones: [
        { texto: 'Pausar la canagliflozina, seguir con la insulina basal y medir más seguido.', correcta: true, retro: 'La basal frena la producción de cetonas. Si la glucosa cae, se ajusta con el equipo, pero no se elimina.' },
        { texto: 'Pausar la canagliflozina y la insulina, hasta que vuelva a comer como antes.', correcta: false, retro: 'Quitar la insulina es uno de los disparadores de la cetoacidosis. Es la parte peligrosa de esa instrucción.' },
        { texto: 'Seguir con las dos, porque suspender cualquiera descontrola la glucosa.', correcta: false, retro: 'Sin comer y con diarrea, el iSGLT2 suma riesgo de deshidratación y de cetonas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Maneja una cetoacidosis paso a paso', texto: 'Un caso para practicar qué se mide, qué se corrige primero y por qué no se quita la insulina.', boton: 'Entrar al caso', ruta: '/casos-clinicos/cetoacidosis-diabetica' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas sobre señales de alarma, causalidad y reporte de reacciones adversas.', boton: 'Hacer el examen de farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'La hernia de Nicanor',
    enunciado: 'Nicanor tiene 64 años, diabetes tipo 2 e insuficiencia cardíaca. Toma empagliflozina, metformina, bisoprolol y sacubitrilo con valsartán. Usa 18 unidades de insulina glargina en la noche. Lo operan de una hernia el jueves, y hoy es viernes. Le dijeron «ayuno desde la medianoche» y nada más. ¿Qué haces con esa información?',
    pasos: [
      { titulo: 'Detecta el vacío', accion: 'Nadie mencionó la empagliflozina. Lo anotas como el primer problema.', porque: 'Ayuno, estrés de la cirugía y un iSGLT2 son la receta de una cetoacidosis con glucosa normal [1].' },
      { titulo: 'Cuenta los días', accion: 'Faltan seis. Propones que la última empagliflozina sea la del domingo y que no la tome lunes, martes ni miércoles.', porque: 'Así completa tres días sin el fármaco antes del jueves, como piden varias guías [11].' },
      { titulo: 'No toques la insulina por tu cuenta', accion: 'Preguntas al médico cuánta glargina se pone la noche anterior.', porque: 'Puede necesitar menos, pero no cero. Sin basal, el hígado fabrica cetonas.' },
      { titulo: 'Llama y deja por escrito', accion: 'Hablas con quien programó la cirugía, confirmas las fechas y le entregas a Nicanor una hoja con ellas.', porque: 'Las guías difieren en los días. La instrucción válida es la del equipo que lo va a operar.' },
      { titulo: 'Escribe la fecha de regreso', accion: 'En la misma hoja: «Reinicia cuando comas normal y el médico lo confirme». Lo llamas el lunes siguiente.', porque: 'Tiene insuficiencia cardíaca. Si nadie se la reinicia, pierde lo que lo protege [10].' },
    ],
    conclusion: 'El anestesiólogo aceptó los tres días y bajó la glargina a 14 unidades esa noche. El lunes Nicanor seguía sin tomar la empagliflozina porque «nadie le había dicho». Tu llamada cerró el círculo.',
  },
  practica: {
    titulo: 'Yolanda y el virus de la oficina', objetivo: [3, 4],
    enunciado: 'Yolanda tiene 69 años, diabetes tipo 2 e hipertensión. Toma dapagliflozina, losartán, hidroclorotiazida y metformina. Desde ayer tiene diarrea y apenas ha tomado agua. No vomita, respira normal y no le duele el abdomen. Su glucosa está en 138, su presión en 98 sobre 60, y se marea al pararse. Te pide loperamida y dice que no quiere dejar ninguna pastilla porque «el médico la regaña».',
    preguntas: [
      '¿Qué medicamentos entran en una pausa de pocos días?',
      '¿Qué dato de la historia no te deja despacharla para la casa?',
      '¿Qué le escribes en el papel?',
    ],
    pistas: [
      'Recorre la fórmula y pregúntate cuál baja la presión, cuál saca agua y cuál depende de que el riñón filtre bien.',
      'Compara su presión con la que debería tener alguien que toma dos antihipertensivos.',
      'El papel necesita dos fechas o dos condiciones: para parar y para volver.',
    ],
    solucion: [
      '**La pausa.** Los cuatro. La dapagliflozina y la hidroclorotiazida sacan líquido, el losartán baja la presión del filtro y la metformina se acumula si el riñón deja de filtrar.',
      '**Lo que preocupa.** Presión de 98 sobre 60 con mareo al pararse, en alguien de 69 años que casi no bebe. Necesita valoración médica hoy, y la loperamida no arregla eso.',
      '**El papel.** «Pausa: dapagliflozina, losartán, hidroclorotiazida y metformina, hasta que el médico la vea. Se reinician entre 24 y 48 horas después de comer y beber normal. Si vomita, respira rápido o le duele la barriga: urgencias».',
      'Y sobre el regaño: ofreces llamar tú al médico. Una pausa avisada no es un abandono.',
    ],
  },
  caso: {
    titulo: 'La dieta del nuevo gimnasio', objetivo: [1, 2],
    contexto: 'Camilo tiene 45 años y diabetes tipo 2. Hace dos semanas inició empagliflozina, y hace cinco días una dieta cetogénica que le recomendó su entrenador. Viene por una bebida para el «bajón»: se siente agotado, con náuseas y sin ganas de comer. Respira tranquilo, no ha vomitado y se midió la glucosa: 121. Tienes tiras para cetonas en sangre y el medidor marca 1,9 mmol por litro, con aviso de valor elevado.',
    pregunta: '¿Qué le indicas?',
    opciones: [
      { texto: 'Que siga la dieta y la pastilla, porque unas cetonas en 1,9 indican que está quemando grasa.', correcta: false, retro: 'Esa lectura sirve para alguien sano y sin este fármaco. Con náuseas y un iSGLT2, unas cetonas en ascenso son una alarma.' },
      { texto: 'Que suspenda la metformina y siga con la empagliflozina, que protege el corazón.', correcta: false, retro: 'Deja puesto al responsable. En este momento la empagliflozina es la que hay que parar.' },
      { texto: 'Que tome una bebida con azúcar, repose en casa y repita las cetonas mañana en la mañana.', correcta: false, retro: 'Tiene síntomas y cetonas altas. Esperar una noche deja que la acidosis avance sin que nadie la mida.' },
      { texto: 'Que no tome más empagliflozina, deje la dieta y vaya hoy mismo a valoración médica.', correcta: true, retro: 'Iniciar una dieta cetogénica con un iSGLT2 es un desencadenante conocido [1]. Con náuseas y 1,9 todavía se llega a tiempo.' },
    ],
  },
  errores: [
    { error: 'Descartar cetoacidosis porque la glucosa está en 180.', correccion: 'Con un iSGLT2, la glucosa no la descarta. Se miden cetonas y se remite [1].' },
    { error: 'Decirle a una persona con insulina que la suspenda porque no está comiendo.', correccion: 'Se pausa el iSGLT2. La insulina basal se mantiene y se ajusta con el equipo.' },
    { error: 'Dar la regla para pausar y olvidar la de reiniciar.', correccion: 'Escribe las dos en el mismo papel: vuelve entre 24 y 48 horas después de comer y beber normal.' },
    { error: 'No mencionar la infección por hongos «para no asustar».', correccion: 'Avísalo al entregar la primera caja. La sorpresa hace que la gente abandone sin contarlo.' },
    { error: 'Vender una crema a quien tiene dolor intenso, hinchazón y fiebre en la zona genital.', correccion: 'Puede ser una gangrena de Fournier. Va a urgencias de inmediato.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué en esta cetoacidosis la glucosa no sube mucho?', respuesta: 'Porque el riñón sigue eliminando glucosa por la orina mientras el hígado fabrica cetonas.' },
    { objetivo: 2, pregunta: 'Nombra cuatro desencadenantes.', respuesta: 'Ayuno o dieta sin harinas, reducir u omitir insulina, infección, cirugía, deshidratación y alcohol. Con cuatro basta.' },
    { objetivo: 2, pregunta: '¿Qué valor de betahidroxibutirato apoya con fuerza el diagnóstico?', respuesta: '3 mmol por litro o más. Se confirma en urgencias con pH y bicarbonato.' },
    { objetivo: 3, pregunta: 'Infección genital por hongos con dapagliflozina: ¿se suspende el fármaco?', respuesta: 'Casi nunca. Se trata la infección, se refuerza la higiene y se continúa.' },
    { objetivo: 3, pregunta: '¿A quién vigilas más por falta de líquido?', respuesta: 'A la persona mayor, a quien toma furosemida u otro diurético y a quien ya tiene la presión baja.' },
    { objetivo: 4, pregunta: '¿Cuándo se reinicia el iSGLT2 después de una gastroenteritis?', respuesta: 'Entre 24 y 48 horas después de volver a comer y beber con normalidad.' },
    { objetivo: 4, pregunta: '¿Qué tan sólida es la evidencia de las reglas de días de enfermedad?', respuesta: 'Es acuerdo de expertos. No hay ensayos que demuestren que evitan hospitalizaciones, y algunos nefrólogos las cuestionan.' },
  ],
  resumen: [
    'Con un iSGLT2 puede haber **cetoacidosis con glucosa casi normal**. Ante náuseas, dolor de barriga o respiración rápida se miden cetonas.',
    'La disparan el ayuno, las dietas sin harinas, **bajar la insulina**, las infecciones y las cirugías.',
    'La infección genital por hongos es la molestia más común. **Se trata y se sigue** con el medicamento.',
    'En un día de enfermedad se **pausa el iSGLT2, no la insulina**. Se reinicia al comer y beber bien.',
    'Antes de una cirugía programada se suspende con días de anticipación, y **alguien queda encargado de reiniciarlo**.',
  ],
  referencias: [meco, diasEnfermedad, consenso, empaKidney, yau, canvas, adaKdigo, awdishu, mapaDiasEnfermedad, bouwmans, selbie],
  keywords: [
    'cetoacidosis euglucémica', 'iSGLT2 efectos adversos', 'dapagliflozina antes de cirugía', 'reglas de días de enfermedad',
    'infección genital por iSGLT2', 'SADMANs', 'gangrena de Fournier', 'cetonas con glucosa normal',
  ],
};
