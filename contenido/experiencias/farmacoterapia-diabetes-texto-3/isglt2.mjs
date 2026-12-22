/**
 * Fuentes: ver fuentes.mjs (qué se leyó completo y qué solo en resumen).
 * En esta clase: completos, Yau 2022, ADA-KDIGO 2022, el metanálisis renal,
 * EMPA-KIDNEY y el consenso 2026. Solo el resumen: DAPA-HF, EMPEROR-Reduced y
 * -Preserved, DELIVER, EMPULSE, DAPA-CKD y el metanálisis de Vaduganathan.
 *
 * Cálculos propios:
 *  - Teófilo, hombre de 62 años, CKD-EPI 2021: creatinina 1,6 = TFG 48; 1,8 = 42.
 *    El aumento de creatinina es 0,2 / 1,6 = 12,5 %.
 *  - Práctica, mujer de 66 años, CKD-EPI 2021: creatinina 1,5 = 38; 2,1 = 26 (sube 40 %).
 *  - NNT de DAPA-HF: 1 / (0,212 − 0,163) = 20,4; se redondea hacia arriba: 21.
 *  - 100 g de azúcar en cucharaditas de 5 g: 20.
 */
import { yau, adaKdigo, emperorR, dapaHf, deliver, emperorP, icSglt2, empulse, dapaCkd, empaKidney, renalSglt2, consenso } from './fuentes.mjs';

export default {
  titulo: 'iSGLT2: mecanismo, indicaciones y beneficios en insuficiencia cardiaca y enfermedad renal',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a una nueva clase del Curso de Farmacoterapia de la Diabetes. Hoy nos metemos de lleno con los iSGLT2: la dapagliflozina, la empagliflozina, la canagliflozina y la ertugliflozina. Vas a ver qué hacen dentro del riñón, por qué una pastilla que saca azúcar por la orina terminó en manos del cardiólogo, y qué hacer cuando el laboratorio trae una sorpresa. Si tienes a la mano la última creatinina de alguien que atiendas, mejor: la vas a mirar con otros ojos.' },
  objetivo: 'El objetivo de esta clase es que sepas quién gana con un iSGLT2, con qué filtración se puede empezar y cómo leer los cambios de las primeras semanas sin suspenderlo por susto.',
  gancho: {
    titulo: 'Tres semanas después, la creatinina subió',
    texto: 'Teófilo es carpintero, tiene 62 años, diabetes tipo 2 y enfermedad renal. Hace tres semanas empezó empagliflozina de 10 mg para cuidar el riñón. Hoy llegó su hija Natalia con un examen en la mano y la voz apretada. La creatinina pasó de 1,6 a 1,8, y la filtración calculada bajó de 48 a 42. «Se la dieron para el riñón y el riñón está peor. ¿Se la quito desde hoy?». Él se siente bien, come normal y la presión está en 128 sobre 76. Tienes unos minutos para decidir qué contestarle. Guarda esa pregunta, porque la respuesta depende de entender qué pasa dentro del filtro.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicion-correcta.webp', ancho: 1200, alto: 800,
      alt: 'Ilustración de una mujer sentada, con la espalda apoyada y el brazo sobre la mesa, que se toma la presión.',
      pie: 'La presión y el peso medidos en casa ayudan a saber cómo va el líquido en las primeras semanas.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/sglt2-en-tubulo-proximal.webp', ancho: 794, alto: 355,
      alt: 'Dos fotos de riñón al microscopio. Los bordes de unos túbulos se ven de color marrón rojizo, y el glomérulo, de forma redonda, no tiene color.',
      pie: 'Un riñón visto al microscopio. El color marrón rojizo marca la proteína SGLT2. Aparece en el borde de los túbulos, justo donde se recupera la glucosa, y no en el glomérulo, la estructura redonda rotulada GL. El tejido es de un caballo; en las personas el mecanismo que explicamos es el mismo.',
      credito: { fuente: 'Anger-Håål C, Fjordbakk CT, Ekstrand C, et al. BMC Vet Res. 2025;22:36, figura 1', url: 'https://doi.org/10.1186/s12917-025-05173-1', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/edema-pulmonar-en-radiografia.webp', ancho: 783, alto: 293,
      alt: 'Dos radiografías del tórax lado a lado. En ambas los pulmones, que deberían verse oscuros, tienen zonas blancas y borrosas.',
      pie: 'Dos pulmones con líquido. En el de la izquierda, el corazón falló tras un infarto y la sangre se devolvió: es un edema de origen cardíaco. En el de la derecha, el líquido tuvo otra causa. La hospitalización por insuficiencia cardíaca que los iSGLT2 ayudan a evitar se parece a la imagen de la izquierda.',
      credito: { fuente: 'Zanza C, Saglietti F, Tesauro M, et al. Adv Respir Med. 2023;91(5):445–63, figura 3', url: 'https://doi.org/10.3390/arm91050034', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de leer: ¿qué le dirías a Natalia sobre ese 1,8?',
      respuesta: 'Que un aumento pequeño al comienzo es esperable y casi siempre se detiene. Aquí fue del 12,5 %. Hay un límite para preocuparse, y lo vas a ver en la clase.',
    },
    {
      pregunta: 'Si la filtración baja, ¿el iSGLT2 saca más o menos glucosa por la orina?',
      respuesta: 'Menos, porque solo puede dejar salir la que se filtra. Por eso con el riñón muy reducido casi no baja la hemoglobina glicosilada, aunque siga protegiendo.',
    },
  ],
  objetivos: [
    'Explicar cómo actúan los iSGLT2 en el túbulo y por qué la TFG baja un poco al comienzo.',
    'Resumir qué demostraron en insuficiencia cardíaca y en enfermedad renal, con diabetes y sin ella.',
    'Decidir si una persona puede iniciar un iSGLT2 según su TFG y su historia.',
    'Interpretar un aumento de creatinina en las primeras semanas y proponer qué hacer.',
  ],
  conceptos: [
    { icono: 'Filter', termino: 'SGLT2', definicion: 'Proteína del primer tramo del túbulo renal que recupera más del 90 % de la glucosa filtrada, y con ella sodio [1].' },
    { icono: 'Gauge', termino: 'Presión dentro del glomérulo', definicion: 'La fuerza con que la sangre empuja en el filtro. En la diabetes suele estar alta, y con los años lo desgasta.' },
    { icono: 'LineChart', termino: 'Bajada inicial de la TFG', definicion: 'Descenso pequeño y reversible en las primeras semanas. Refleja menos presión en el filtro y no obliga a suspender [2].' },
    { icono: 'Droplets', termino: 'Albuminuria', definicion: 'Albúmina que se escapa por la orina. Se mide con la relación albúmina-creatinina, la RAC, y desde 30 mg/g ya es anormal.' },
    { icono: 'Timer', termino: 'Fracción de eyección conservada', definicion: 'El corazón expulsa una proporción normal de sangre, pero se llena mal porque está rígido. También produce insuficiencia cardíaca.' },
  ],
  mapa: {
    centro: 'iSGLT2',
    ramas: [
      { titulo: 'En el túbulo', icono: 'Filter', nodos: ['Glucosa a la orina', 'Sodio a la orina', 'Menos presión en el filtro'] },
      { titulo: 'Insuficiencia cardíaca', icono: 'Activity', nodos: ['Fracción baja', 'Fracción conservada', 'Con diabetes o sin ella'] },
      { titulo: 'Enfermedad renal', icono: 'ShieldCheck', nodos: ['Avance más lento', 'Menos lesión aguda', 'Menos muertes'] },
      { titulo: 'Para empezar', icono: 'ClipboardList', nodos: ['TFG de 20 o más', 'Dosis fija', 'Revisar diurético e insulina'] },
      { titulo: 'Primer mes', icono: 'CalendarClock', nodos: ['Creatinina: hasta 30 % más', 'Presión y mareo', 'Peso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un riñón que recicla demasiado bien',
      parrafos: [
        'El riñón es ahorrador. Filtra la sangre, deja pasar la glucosa y enseguida la recoge para no perderla. La mayor parte del trabajo lo hace una proteína del primer tramo del túbulo, el **SGLT2**, que recupera más del 90 % [1]. En una persona sin diabetes, la orina sale sin azúcar.',
        'Cuando hay diabetes, esa virtud se vuelve un problema. Sobra glucosa en la sangre, y el riñón insiste en devolverla. Los iSGLT2 cierran esa puerta de regreso. En la diabetes tipo 2 con buena filtración salen **más de cien gramos de glucosa al día** [1]. Son unas veinte cucharaditas de azúcar que se van por el sanitario.',
        'De ahí se entienden varias cosas. Se pierden calorías, y el peso baja entre uno y tres kilos. Se pierde líquido, y la presión sistólica baja de tres a seis milímetros [1]. Y como nadie le pidió insulina al páncreas, la hipoglucemia es rara si no hay otro medicamento que la cause.',
        '¿Y la hemoglobina glicosilada? Con el riñón sano baja entre 0,6 y 1 punto. Si la filtración está entre 45 y 59, baja la mitad de eso. Por debajo de 45, muy poco [1]. Tiene lógica: no puede salir por la orina una glucosa que no se filtró.',
      ],
    },
    {
      titulo: 'La subida de creatinina que no es una mala noticia',
      parrafos: [
        'Vuelve por un momento al filtro. Junto con la glucosa, el iSGLT2 deja escapar **sodio**. Un poco más adelante en el túbulo hay un grupo de células que vigila cuánto sodio pasa. Cuando ve más, interpreta que está entrando demasiada sangre al filtro y manda cerrar un poco la llave de entrada [1].',
        'Con la llave más cerrada, baja la presión dentro del glomérulo. Y un filtro con menos presión filtra algo menos. Por eso en las primeras semanas la TFG desciende y la creatinina sube. No es que el riñón se esté dañando. Es que dejó de trabajar forzado.',
        'Piensa en una manguera que lleva años a máxima presión. Si cierras un poco el grifo, sale menos agua hoy, pero la manguera dura más. En el estudio EMPEROR-Reduced se vio con números. La filtración bajó cada año poco más de medio punto con empagliflozina, y más de dos puntos con placebo [3].',
        '¿Hasta dónde es aceptable? Una revisión de nefrología propone tolerar un aumento de la creatinina de **hasta el 30 %** [1]. Si sube más, no se asume que es el efecto esperado. Se revisa si la persona está deshidratada, qué diurético toma y si hay un antiinflamatorio de por medio.',
      ],
    },
    {
      titulo: 'Cuando la bomba está cansada',
      parrafos: [
        'En insuficiencia cardíaca hubo cuatro estudios grandes, y conviene recordarlos por parejas. Dos incluyeron personas con la fracción de eyección baja: DAPA-HF y EMPEROR-Reduced. Los otros dos, con la fracción por encima de 40 %: DELIVER y EMPEROR-Preserved. En los cuatro el resultado fue en la misma dirección [3-6].',
        'Un número para llevar en la cabeza. En DAPA-HF hubo que tratar a **21 personas** durante año y medio para evitar que una empeorara del corazón o muriera por él [4]. Para un medicamento que se toma una vez al día y no se titula, es un rendimiento notable.',
        'Al sumar esos estudios con uno más, casi 22.000 personas, la muerte cardiovascular bajó un 13 % y la primera hospitalización por insuficiencia cardíaca, un 28 % [7]. Con fracción conservada, el beneficio viene sobre todo de hospitalizarse menos [6].',
        'También se puede empezar pronto. El estudio EMPULSE inició la empagliflozina en el hospital, cuando la persona ya estaba estable, y a los 90 días les fue mejor a quienes la recibieron [8]. No hay que esperar meses para proponerla.',
        '¿Por qué funciona? Se habla de menos líquido, menos presión y un corazón que usa mejor su energía. La verdad es que **no se sabe del todo**. Lo que sí sabemos es que no depende de tener diabetes.',
      ],
    },
    {
      titulo: 'Cuando el riñón va perdiendo filtros',
      parrafos: [
        'La enfermedad renal tiene la mala costumbre de avanzar en silencio. Aquí los iSGLT2 cambiaron el pronóstico. En DAPA-CKD, con personas que perdían albúmina por la orina, la dapagliflozina redujo un **39 %** el conjunto de perder la mitad de la filtración, llegar a la falla renal o morir por riñón o corazón [9]. También hubo menos muertes en total.',
        'EMPA-KIDNEY fue más lejos y abrió la puerta a gente que casi no perdía albúmina, y a filtraciones desde 20. La empagliflozina redujo un 28 % la progresión renal o la muerte cardiovascular. Más de la mitad de esas personas no tenía diabetes [10].',
        'Hay un dato que sorprende a quien teme por el riñón. Al reunir trece estudios, la **lesión renal aguda fue un 23 % menos frecuente** con estos medicamentos que con placebo [11]. O sea que, en conjunto, protegen también de los golpes repentinos.',
        'Eso no les da permiso para todo. Si alguien está vomitando y no puede beber, el iSGLT2 se pausa. De esas reglas se ocupa la próxima clase.',
      ],
    },
    {
      titulo: 'Con quién empezar y con quién frenar',
      parrafos: [
        'La puerta de entrada es sencilla: diabetes tipo 2 con enfermedad renal y una **TFG de 20 o más**. Así lo recomiendan juntas la asociación americana de diabetes y KDIGO, la organización que escribe las guías del riñón [2]. Si después la filtración baja de 20, no se retira por eso. Se continúa mientras la persona lo tolere, hasta que empiece diálisis o reciba un trasplante [2].',
        'En insuficiencia cardíaca, el consenso de 2026 pide el iSGLT2 con la fracción baja y con la conservada [12]. No hace falta que la hemoglobina glicosilada esté alta, ni que la metformina haya fallado.',
        'La dosis casi no tiene ciencia. Para proteger corazón y riñón son 10 mg al día de dapagliflozina o de empagliflozina, sin subirla poco a poco. Suele tomarse por la mañana, porque hace orinar más.',
        'Ahora, los frenos. En la **diabetes tipo 1** la cetoacidosis apareció en 4 a 6 de cada 100 personas tratadas, así que no es un medicamento para usar por cuenta propia ahí [1]. En quien ya tuvo una cetoacidosis, la decisión es del especialista. En personas trasplantadas o en diálisis todavía hay pocos datos [1]. Y si hay fiebre, vómito o una cirugía en los próximos días, se espera.',
      ],
    },
    {
      titulo: 'El primer mes de Teófilo',
      parrafos: [
        'Antes de entregar la primera caja, hay dos compañeros que merecen una pregunta. El primero es el **diurético**. En personas con insuficiencia cardíaca que ya tomaban furosemida u otro parecido, la empagliflozina sumó medio litro de orina al día [1]. Si no hay hinchazón ni falta de aire, el médico puede bajar el diurético. Si hay congestión, no se toca.',
        'El segundo es la **insulina o la sulfonilurea**. Con glucosas cerca de la meta puede hacer falta reducirlas un poco. Pero con la insulina se va despacio, porque recortarla de golpe abre la puerta a la cetoacidosis [1].',
        'Con eso ya puedes contestarle a Natalia. La creatinina de su papá subió un 12,5 %. Está lejos del 30 %, él se siente bien, come y bebe, y su presión es buena. Le explicas lo de la llave y la manguera. Le dices que **no la suspenda**, avisas al médico y sugieres repetir el examen en unas semanas para confirmar que la cifra se estabilizó.',
        'Y le dejas una frase que calma más que cualquier gráfico: «Ese riñón no está peor. Está descansando».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Qué desencadena un iSGLT2',
      alt: 'Al bloquear el SGLT2 salen glucosa y sodio por la orina; bajan la glucosa, el peso y la presión, y se reduce la presión dentro del filtro del riñón.',
      origen: 'Se bloquea el SGLT2',
      nodos: [
        { dibujo: 'rinon', titulo: 'Riñón', efecto: 'Glucosa y sodio a la orina', texto: 'El primer tramo del túbulo ya no los recupera [1].', tono: 'normal' },
        { dibujo: 'vaso', titulo: 'Filtro renal', efecto: 'Baja la presión interna', texto: 'La TFG desciende un poco al inicio y luego se estabiliza.', tono: 'bien' },
        { dibujo: 'corazon', titulo: 'Corazón', efecto: 'Menos carga de líquido', texto: 'Menos hospitalizaciones. El mecanismo completo no se conoce.', tono: 'bien' },
        { dibujo: 'grasa', titulo: 'Peso', efecto: 'Baja de 1 a 3 kg', texto: 'Por calorías y líquido que se pierden [1].', tono: 'bien' },
      ],
      resultado: 'La glucosa es solo una parte de la historia. El sodio y la presión del filtro explican buena parte del resto.',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'La creatinina subió después de empezar',
      alt: 'Si la persona está enferma o deshidratada se pausa el iSGLT2 y se valora; si está bien y la creatinina subió 30 % o menos, se continúa; si subió más, se revisan líquidos y otros medicamentos con el médico.',
      preguntas: [
        { pregunta: '¿Tiene vómito, diarrea, no come, o se marea al ponerse de pie?', respuestas: [
          { cuando: 'Sí', hacer: 'Pausar el iSGLT2 y pedir valoración médica ese día.', tono: 'alto' },
          { cuando: 'No', hacer: 'Calcular cuánto subió la creatinina frente a la de antes.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuánto subió?', respuestas: [
          { cuando: '30 % o menos', hacer: 'Continuar, avisar al médico y sugerir un control en unas semanas.', tono: 'bien' },
          { cuando: 'Más de 30 %', hacer: 'Contactar al médico y buscar una causa con él.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Qué más puede estar bajando la filtración?', respuestas: [
          { cuando: 'Un AINE', hacer: 'Proponer retirarlo y buscar otra forma de manejar el dolor.', tono: 'alto' },
          { cuando: 'Un diurético en dosis alta, sin congestión', hacer: 'Proponer revisar su dosis antes de culpar al iSGLT2.', tono: 'alerta' },
          { cuando: 'Nada claro', hacer: 'El médico decide si lo pausa un tiempo y lo reintenta después.', tono: 'alerta' },
        ] },
      ],
      fuente: 'elaborado con la referencia 1.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Seis estudios, la misma dirección',
      alt: 'En los seis estudios el iSGLT2 redujo el evento principal frente a placebo, con razones de riesgo entre 0,61 y 0,82.',
      eje: 'Razón de riesgo del evento principal frente a placebo, con su intervalo de confianza del 95 %.',
      barras: [
        { etiqueta: 'DAPA-HF: corazón, fracción baja', valor: 0.74, min: 0.65, max: 0.85, rotulo: '0,74 (0,65–0,85)', tono: 'bien' },
        { etiqueta: 'EMPEROR-Reduced: corazón, fracción baja', valor: 0.75, min: 0.65, max: 0.86, rotulo: '0,75 (0,65–0,86)', tono: 'bien' },
        { etiqueta: 'EMPEROR-Preserved: corazón, fracción mayor de 40 %', valor: 0.79, min: 0.69, max: 0.90, rotulo: '0,79 (0,69–0,90)', tono: 'bien' },
        { etiqueta: 'DELIVER: corazón, fracción mayor de 40 %', valor: 0.82, min: 0.73, max: 0.92, rotulo: '0,82 (0,73–0,92)', tono: 'bien' },
        { etiqueta: 'DAPA-CKD: riñón con albuminuria', valor: 0.61, min: 0.51, max: 0.72, rotulo: '0,61 (0,51–0,72)', tono: 'bien' },
        { etiqueta: 'EMPA-KIDNEY: riñón, con o sin albuminuria', valor: 0.72, min: 0.64, max: 0.82, rotulo: '0,72 (0,64–0,82)', tono: 'bien' },
      ],
      referencia: { valor: 1, texto: 'La línea punteada marca 1: el mismo riesgo que con placebo.' },
      nota: 'El evento principal no es el mismo en todos: en los cuatro primeros es del corazón; en los dos últimos, del riñón o muerte.',
      fuente: 'referencias 4, 3, 6, 5, 9 y 10.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Cuatro iSGLT2 y sus pruebas',
      alt: 'Dapagliflozina, empagliflozina y canagliflozina tienen pruebas en corazón y riñón; la ertugliflozina, solo en insuficiencia cardíaca.',
      columnas: ['Fármaco', 'Dosis de inicio', 'Insuficiencia cardíaca', 'Progresión renal'],
      filas: [
        ['Dapagliflozina', '10 mg al día', 'Sí', 'Sí'],
        ['Empagliflozina', '10 mg al día', 'Sí', 'Sí'],
        ['Canagliflozina', '100 mg al día', 'Sí', 'Sí'],
        ['Ertugliflozina', '5 mg al día', 'Sí', 'No demostrada'],
      ],
      nota: 'La dosis de dapagliflozina y empagliflozina que protege corazón y riñón es la misma de inicio. La indicación aprobada de cada marca puede variar: confírmala en la ficha técnica vigente.',
      fuente: 'dosis, referencia 1; pruebas por fármaco, consenso ADA-EASD 2026 [12].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Para empezar, 20. Para seguir, no hay ese límite',
      texto: 'La TFG de 20 es el piso para iniciar. Si más adelante baja de ahí, el iSGLT2 continúa hasta diálisis o trasplante mientras se tolere [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 4,
      pregunta: 'Una paciente lleva un mes con dapagliflozina. La creatinina pasó de 1,2 a 1,4. Está bien, come y bebe. ¿Qué haces?',
      opciones: [
        { texto: 'Sugieres suspenderla, repetir la creatinina y no volver a usar el grupo.', correcta: false, retro: 'Subió un 17 %. Es un cambio esperable. Suspender le quita la protección que se buscaba.' },
        { texto: 'Sugieres bajarla a media tableta para que el riñón se adapte mejor.', correcta: false, retro: 'No se titula así. La dosis de 10 mg es la que mostró beneficio.' },
        { texto: 'Le explicas que es esperable, sigue igual y se hace un nuevo control.', correcta: true, retro: 'El aumento está por debajo del 30 % y no hay signos de deshidratación. Se avisa al médico y se vigila.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un señor sin diabetes, con insuficiencia cardíaca y fracción de 55 %, pregunta por qué le dieron una pastilla «de diabéticos». ¿Qué le dices?',
      opciones: [
        { texto: 'Que reduce hospitalizaciones por insuficiencia cardíaca, tenga o no diabetes.', correcta: true, retro: 'DELIVER y EMPEROR-Preserved incluyeron personas como él. Vale la pena explicarlo: si cree que fue un error, la abandona.' },
        { texto: 'Que probablemente fue un error de la fórmula y debe devolverla.', correcta: false, retro: 'No es un error. Los estudios de insuficiencia cardíaca incluyeron a personas sin diabetes.' },
        { texto: 'Que se la dieron para que en el futuro no llegue a ser diabético.', correcta: false, retro: 'No es para eso. El motivo es su corazón, que se beneficia desde ahora.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿A cuál de estas personas con diabetes tipo 2 le puedes proponer hoy un iSGLT2 a su médico?',
      opciones: [
        { texto: 'A quien está con vómito desde ayer y casi no ha comido.', correcta: false, retro: 'Hoy no. Con vómito y sin comer hay riesgo de deshidratación y de cetoacidosis. Se espera a que se recupere.' },
        { texto: 'A quien tiene TFG de 24, albuminuria y se siente bien.', correcta: true, retro: 'Supera el piso de 20 y tiene lo que el fármaco protege: un riñón que está perdiendo.' },
        { texto: 'A quien tuvo una cetoacidosis hace cuatro meses.', correcta: false, retro: 'Es un antecedente que pesa mucho. Esa decisión le corresponde al especialista.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa la empagliflozina completa', texto: 'Dosis, interacciones y precauciones en una sola página, para cuando tengas a alguien como Teófilo al frente.', boton: 'Ver empagliflozina', ruta: '/vademecum/empagliflozina' },
    { titulo: 'Practica con un riñón que pierde filtros', texto: 'Un caso de enfermedad renal crónica en el que tienes que decidir qué se inicia, qué se ajusta y qué se vigila.', boton: 'Ir al caso de ERC', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: 'Doña Matilde y sus dos diuréticos',
    enunciado: 'Matilde tiene 74 años, diabetes tipo 2 e insuficiencia cardíaca con fracción conservada. Toma metformina, losartán y furosemida de 40 mg cada mañana. Su TFG es de 52. No tiene las piernas hinchadas ni falta de aire, y su presión es de 112 sobre 68. Hoy trae una fórmula nueva de dapagliflozina de 10 mg. ¿Qué piensas antes de entregarla?',
    pasos: [
      { titulo: 'Confirma que tiene motivo', accion: 'Insuficiencia cardíaca con fracción conservada: sí lo tiene, aunque su glucosa esté bien.', porque: 'Es una de las situaciones donde el beneficio está probado [5].' },
      { titulo: 'Revisa el piso de la TFG', accion: 'Con 52 puede empezar sin problema.', porque: 'El límite para iniciar es 20 [2].' },
      { titulo: 'Mira cómo está de líquido', accion: 'Sin hinchazón, sin ahogo y con la presión más bien baja. Está seca, no congestionada.', porque: 'La dapagliflozina va a sumar orina a la que ya produce la furosemida.' },
      { titulo: 'Llama antes de que se maree', accion: 'Propones al médico revisar la dosis de furosemida al empezar la dapagliflozina.', porque: 'En quien no tiene congestión se puede bajar el diurético de asa para evitar que se deshidrate [1].' },
      { titulo: 'Acuerda qué va a medir', accion: 'Presión y peso cada mañana, durante dos semanas. Llama si se marea o si sube dos kilos en pocos días.', porque: 'Los dos extremos importan: quedarse sin líquido y volver a retenerlo.' },
    ],
    conclusion: 'El médico bajó la furosemida a 20 mg y mantuvo lo demás. A las dos semanas Matilde pesaba un kilo menos, sin mareos. La fórmula nueva era buena; lo que faltaba era hacerle espacio.',
  },
  practica: {
    titulo: 'El examen de Otilia', objetivo: [1, 3, 4],
    enunciado: 'Otilia tiene 66 años, diabetes tipo 2 y albuminuria. Empezó dapagliflozina hace un mes con creatinina de 1,5 y TFG de 38. El control de hoy muestra creatinina de 2,1 y TFG de 26. Cuenta que hace diez días le duele la rodilla y una vecina le regaló naproxeno. También toma enalapril. Está decaída y se marea cuando se levanta de la cama.',
    preguntas: [
      '¿Cuánto subió la creatinina, en porcentaje? ¿Es lo esperado?',
      '¿Qué tres medicamentos se están juntando contra su filtración?',
      '¿Qué propones hoy?',
    ],
    pistas: [
      'Resta las dos creatininas y divide por la primera.',
      'Uno cierra un poco la entrada del filtro, otro abre la salida, y el tercero quita la defensa que mantenía la entrada abierta.',
      'Se marea al levantarse. Eso cambia la urgencia.',
    ],
    solucion: [
      '**El cálculo.** Subió 0,6 sobre 1,5, es decir, un 40 %. Pasa del 30 % que se considera aceptable, así que no lo das por normal.',
      '**La combinación.** La dapagliflozina y el enalapril bajan la presión del filtro, y eso protege a largo plazo. El naproxeno, un antiinflamatorio, le quita al riñón la forma de compensar. Si además está deshidratada, la filtración se desploma.',
      '**Hoy.** Valoración médica el mismo día por el mareo y el aumento de la creatinina. Propones suspender el naproxeno, y que el médico decida si pausa por unos días la dapagliflozina y el enalapril.',
      '**Después.** Cuando se recupere, se vuelve a empezar la dapagliflozina. Con TFG de 26 sigue por encima del piso para iniciar. El culpable más probable vino de la casa de la vecina.',
    ],
  },
  caso: {
    titulo: 'Un nuevo resultado y dos opiniones', objetivo: [2, 3],
    contexto: 'Orlando tiene 70 años, diabetes tipo 2 y enfermedad renal con RAC de 480 mg/g. Lleva dos años con dapagliflozina. Su TFG fue bajando despacio, de 27 a 18. Se siente bien, no está en diálisis y su hemoglobina glicosilada es de 7,2 %. Un médico escribió en la historia: «Suspender dapagliflozina por TFG menor de 20». Otro no está de acuerdo y te pide opinión.',
    pregunta: '¿Qué recomiendas?',
    opciones: [
      { texto: 'Suspenderla, porque con menos de 20 el riesgo de lesión renal aguda aumenta mucho.', correcta: false, retro: 'En los estudios reunidos, la lesión renal aguda fue menos frecuente con iSGLT2 [11].' },
      { texto: 'Continuarla mientras la tolere, porque el límite de 20 es para iniciar.', correcta: true, retro: 'La recomendación es seguir hasta diálisis o trasplante [2]. Una bajada lenta de la filtración es la enfermedad, no el fármaco.' },
      { texto: 'Cambiarla por empagliflozina, que permite filtraciones más bajas que la dapagliflozina.', correcta: false, retro: 'El piso para iniciar es el mismo. Cambiar de iSGLT2 no resuelve nada, y ya está recibiendo uno.' },
      { texto: 'Reducirla a 5 mg al día, para mantener el beneficio con la mitad del riesgo.', correcta: false, retro: 'La dosis con beneficio probado es de 10 mg y no se reduce por la TFG [2].' },
    ],
  },
  errores: [
    { error: 'Suspender el iSGLT2 ante cualquier aumento de la creatinina.', correccion: 'Calcula el porcentaje. Hasta un 30 %, en alguien que está bien, se vigila y se continúa [1].' },
    { error: 'No proponerlo porque «con esa TFG ya no baja el azúcar».', correccion: 'Es verdad que baja poco la glucosa. El motivo para darlo es otro: frenar el daño renal y evitar hospitalizaciones.' },
    { error: 'Empezarlo sin preguntar por la furosemida.', correccion: 'Pregunta por hinchazón, falta de aire y presión. Si la persona no está congestionada, propón revisar el diurético.' },
    { error: 'Creer que solo sirve con la fracción de eyección baja.', correccion: 'DELIVER y EMPEROR-Preserved mostraron beneficio con fracción mayor de 40 %.' },
    { error: 'Partir la tableta para «ir probando».', correccion: 'No necesita subirse poco a poco. La dosis de inicio es la que protege.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué baja la TFG en las primeras semanas?', respuesta: 'Porque llega más sodio al final del túbulo, se cierra un poco la entrada del filtro y baja la presión interna. Es reversible.' },
    { objetivo: 1, pregunta: 'Con TFG de 28, ¿cuánto esperas que baje la glicosilada?', respuesta: 'Muy poco. Se filtra menos glucosa, así que sale menos por la orina.' },
    { objetivo: 2, pregunta: '¿Cuántas personas hubo que tratar en DAPA-HF para evitar un evento?', respuesta: 'Unas 21 durante año y medio.' },
    { objetivo: 2, pregunta: '¿Los iSGLT2 aumentan la lesión renal aguda?', respuesta: 'En los estudios reunidos ocurrió lo contrario: fue un 23 % menos frecuente que con placebo.' },
    { objetivo: 3, pregunta: '¿Desde qué TFG se inicia un iSGLT2 y cuándo se retira?', respuesta: 'Se inicia desde 20. Se continúa, si se tolera, hasta diálisis o trasplante.' },
    { objetivo: 4, pregunta: 'La creatinina pasó de 1,0 a 1,2 en tres semanas y la persona está bien. ¿Qué haces?', respuesta: 'Subió un 20 %. Se continúa, se avisa al médico y se repite el examen.' },
  ],
  resumen: [
    'Los iSGLT2 sacan **glucosa y sodio** por la orina. El sodio explica por qué baja la presión en el filtro del riñón.',
    'En **insuficiencia cardíaca** reducen hospitalizaciones con fracción baja o conservada, haya o no diabetes.',
    'En **enfermedad renal** frenan el avance del daño y no aumentan la lesión renal aguda.',
    'Se inician desde una **TFG de 20** y se continúan después. La dosis de 10 mg no se titula.',
    'Una creatinina que sube **hasta un 30 %** en alguien que está bien se vigila, no se castiga.',
  ],
  referencias: [yau, adaKdigo, emperorR, dapaHf, deliver, emperorP, icSglt2, empulse, dapaCkd, empaKidney, renalSglt2, consenso],
  keywords: [
    'iSGLT2 mecanismo de acción', 'dapagliflozina insuficiencia cardiaca', 'empagliflozina enfermedad renal', 'iSGLT2 TFG mínima',
    'creatinina sube con dapagliflozina', 'DAPA-CKD', 'EMPA-KIDNEY', 'iSGLT2 sin diabetes',
  ],
};
