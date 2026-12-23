/**
 * Policarpa y las demás personas de los ejercicios son ficticias.
 *
 * Fuentes comprobadas en PubMed el 22-dic-2026.
 *   texto completo: McCarthy 2025 (ESC 2024), Giacona 2026 y Brown 2026 (AHA/ACC 2025), ERBP
 *     2026, Omboni 2024, Awdishu 2025 (KDIGO 2024 para farmacéuticos), Saely 2026 (guía
 *     austriaca de diabetes, en alemán; resume las metas de la ADA 2026).
 *   solo resumen: Rasaratnam 2024, CKD-PC 2023, BPROAD 2025.
 * Los originales de ESC 2024, AHA/ACC 2025, KDIGO 2024 y ADA 2026 no se pudieron abrir.
 *
 * Donde las fuentes no coinciden:
 *   - Meta sistólica en diabetes con albuminuria: 120-129 (ESC), menos de 130 y animar a menos
 *     de 120 (AHA/ACC), menos de 120 con técnica completa (KDIGO). La clase muestra las tres.
 *   - Erratas de las fuentes: Awdishu, tabla 3, invierte las unidades de la RAC; Saely imprime
 *     una vez «130/90» y luego 130/80. Se usa lo que dice el texto de cada artículo.
 *
 * Cálculos propios (CKD-EPI 2021): mujer de 57 años, creatinina 0,9 = 75; con 1,0 = 66.
 *   Consulta: (146+144)/2 = 145 y (88+90)/2 = 89. Creatinina: 0,9 a 1,0 = 11 %.
 *   Críspulo: hombre de 63 años, creatinina 1,6 = 48.
 */
import { awdishu, bproad, brown, ckdpc, erbp, giacona, mccarthy, omboni, rasaratnam, saely } from './fuentes.mjs';

export default {
  titulo: 'Caso: clasificación, riesgo y meta en una paciente con diabetes y albuminuria',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. Cerramos la unidad en Tuchín, Córdoba, con una mujer que teje sombreros vueltiaos. Una trenza empieza con unos pocos cabos y un orden. Con la presión de esta mañana vas a hacer lo mismo: tres cabos, uno detrás del otro.' },
  objetivo: 'El objetivo de esta clase es que resuelvas un caso completo: que clasifiques la presión, que ubiques el riesgo de una persona con diabetes y albúmina en la orina, que escribas su meta y que sepas qué revisar cuando empiece el tratamiento.',
  gancho: {
    titulo: 'Una bolsa llena de papeles sueltos',
    texto: 'Policarpa tiene cincuenta y siete años y teje sombreros desde los siete. Toma metformina hace seis años. Llega con una bolsa de exámenes y una nota de hace un año que dice «presión limítrofe, control en doce meses». La vacía sobre tu mesa. «Uno dice que el azúcar va bien, otro que el riñón, otro que la presión. Cada uno me regaña por su lado. ¿Usted me ayuda a trenzar esto?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer mayor y su hija revisan juntas una tableta en la mesa, con un pastillero al lado.',
      pie: 'Muchos casos llegan así: con la información completa y repartida. Alguien tiene que ponerla en orden.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/dos-glomerulos-con-dano-por-diabetes.webp', ancho: 797, alto: 440,
      alt: 'Dos filtros del riñón vistos al microscopio, uno con un nódulo marcado con un asterisco y otro con mucho tejido entre los vasos.',
      pie: 'Dos filtros del riñón de una persona con daño avanzado por diabetes. El asterisco marca un nódulo de cicatriz. Las líneas de color las puso un programa que mide cada parte. Lo de Policarpa está mucho más temprano. La idea de tratar ahora es no llegar a esto.',
      credito: { fuente: 'Lei Q, Hou X, Liu X, et al. J Transl Med. 2024;22:397, figura 4', url: 'https://doi.org/10.1186/s12967-024-05221-8', licencia: 'CC BY 4.0', cambios: 'Se recortó la mitad superior; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/retina-con-retinopatia-leve.webp', ancho: 750, alto: 500,
      alt: 'Fotografía en blanco y negro del fondo del ojo, con las arterias y venas que salen del nervio óptico y muy pocos cambios visibles.',
      pie: 'Una retina con cambios leves, fotografiada en blanco y negro. Hay que buscarlos con paciencia. La persona de esta foto no tenía diabetes, y sirve para ver lo poco que se nota. A Policarpa nadie le ha mirado el fondo del ojo en tres años. También va en la nota.',
      credito: { fuente: 'Saunajoki A, Auvinen J, Saarela V, et al. PLoS One. 2020;15(10):e0240983, figura 2', url: 'https://doi.org/10.1371/journal.pone.0240983', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de leer más: ¿qué tres cosas necesitas saber para decidir sobre la presión de alguien?',
      respuesta: 'Qué presión tiene de verdad, cuánto riesgo carga y hasta dónde conviene bajarla. Son los tres cabos de la trenza, y van en ese orden.',
    },
    {
      pregunta: '«Presión limítrofe, control en doce meses» en una mujer con diabetes. ¿Te deja en paz?',
      respuesta: 'No debería. Con diabetes, el riesgo ya es alto y las guías actúan desde 130 sobre 80. «Limítrofe» no es una categoría de ninguna de las dos guías que estudiaste.',
    },
  ],
  objetivos: [
    'Clasificar la presión de un caso real con las dos guías y confirmarla por fuera.',
    'Interpretar la filtración y la RAC para ubicar el riesgo.',
    'Escribir una meta y justificarla con su guía.',
    'Planear qué se vigila al empezar un medicamento que protege el riñón.',
  ],
  conceptos: [
    { icono: 'Droplet', termino: 'Albuminuria moderada, A2', definicion: 'RAC de 30 a 300 miligramos por gramo. Menos de 30 es A1. Más de 300 es A3 [1].' },
    { icono: 'Filter', termino: 'Categoría G', definicion: 'Lo que filtra el riñón por minuto. G1 es 90 o más; G2, de 60 a 89; G3, de 30 a 59; G4, de 15 a 29; G5, menos de 15 [1].' },
    { icono: 'Clock', termino: 'Enfermedad renal crónica', definicion: 'Daño del riñón o filtración menor de 60 que dura tres meses o más. Con albúmina alta basta, aunque la filtración sea buena [1].' },
    { icono: 'ShieldCheck', termino: 'IECA y ARA II', definicion: 'Dos familias que bajan la presión y también la albúmina. Aquí están enalapril y losartán. Se elige una, nunca las dos juntas [1].' },
  ],
  mapa: {
    centro: 'La trenza de Policarpa',
    ramas: [
      { titulo: 'Cabo uno: la presión', icono: 'Gauge', nodos: ['Consulta: 145 sobre 89', 'Casa: 139 sobre 86', 'Hipertensión'] },
      { titulo: 'Cabo dos: el riesgo', icono: 'AlertTriangle', nodos: ['Diabetes', 'RAC de 96 y 118', 'Filtración de 75', 'Riesgo alto'] },
      { titulo: 'Cabo tres: la meta', icono: 'Target', nodos: ['ESC: 120 a 129', 'AHA/ACC: menos de 130', 'KDIGO: menos de 120'] },
      { titulo: 'El nudo', icono: 'ClipboardCheck', nodos: ['Sin naproxeno', 'IECA o ARA II', 'Potasio y creatinina', 'Fecha de control'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que había en la bolsa',
      parrafos: [
        'Policarpa pone orden mejor que cualquier sistema. Hace dos montones: lo de ella y lo que no entiende. El segundo es más alto.',
        'Sacas lo que sirve. En la consulta de marzo le tomaron 146 sobre 88. En la de junio, 144 sobre 90. Trae un cuaderno con siete días en la casa: promedio de 139 sobre 86. La midió su nieta, con aparato de brazo.',
        'Del laboratorio, la hemoglobina glicosilada en 7,4. La creatinina en 0,9 y el potasio en 4,4. Y una prueba que nadie le explicó: albúmina en la orina, **96** en marzo y **118** en junio.',
        'Toma metformina y nada para la presión. Le preguntas qué más. «Nada». Esperas un poco. «Bueno, y el naproxeno, para las manos. Cuando hay pedido grande, todos los días». Se le hinchan los dedos de tanto apretar la caña flecha.',
        'Antes de opinar, trenzas. «Se empieza por un cabo», te dice ella. «Si uno agarra los tres de una, sale chueco». Las guías siguen el mismo orden: primero confirmar la presión, después el riesgo, y con eso decidir [2].',
      ],
    },
    {
      titulo: 'Primer cabo: qué presión tiene',
      parrafos: [
        'Juntas las dos consultas: el promedio es **145 sobre 89**. Para Europa es hipertensión, porque la sistólica llega a 140 [3]. Para Estados Unidos es etapa 2, por lo mismo [4]. Esta vez las dos rayas quedan a la misma altura.',
        'Fíjate en que la diastólica, 89, no alcanzaba. No importa. Manda la más alta.',
        '¿Será la bata blanca? Para eso está el cuaderno. En la casa quedó en 139 sobre 86, y el límite de la casa es 135 sobre 85 [5]. También pasa. Son dos lugares y muchas tomas: **confirmado**.',
        'Aquí tropieza mucha gente. Ve 139 y dice «no llega a 140». Está usando la regla del consultorio en la mesa del comedor.',
        'El primer cabo queda así: hipertensión confirmada, sin tratamiento. Y la palabra «limítrofe» se va para el montón de lo que no sirve.',
      ],
    },
    {
      titulo: 'Segundo cabo: cuánto riesgo carga',
      parrafos: [
        'No sacas la calculadora. Tiene diabetes, y eso ya la pone en **riesgo alto** en las dos guías [2]. Podrías parar ahí. Pero en la bolsa hay algo más.',
        'La creatinina de 0,9 parece tranquila. Con su edad, da una filtración de **setenta y cinco**. Eso es G2, un poco por debajo de lo ideal, y por sí solo no es enfermedad. El que habla es el otro papel. Una albúmina en orina de 96 está en el grupo A2, porque pasa de treinta. Tres meses después seguía alta. Eso es **enfermedad renal crónica**, con la filtración todavía buena [1].',
        '«¿Y empeoró, de 96 a 118?», pregunta ella. Es la pregunta correcta, y la respuesta tranquiliza. En un estudio midieron cuatro veces en un mes a más de ochocientas personas con diabetes. El segundo resultado podía dar desde una cuarta parte hasta casi cuatro veces el primero [6]. Esa diferencia no dice nada por sí sola. Que las dos pasen de treinta, sí.',
        '¿Qué cambia con ese dato? Que el riñón es un aviso para todo el cuerpo. La albúmina alta se asocia con más infartos, derrames e insuficiencia cardíaca, aun con buena filtración [7]. Y cambia qué medicamento conviene primero.',
        'Le dices la verdad sin lanzársela encima: «Su riñón está avisando temprano. Hoy funciona. Por eso es buen momento».',
      ],
    },
    {
      titulo: 'Tercer cabo: hasta dónde',
      parrafos: [
        'Tres guías miran a Policarpa y dan tres números. No se pelean tanto como parece.',
        'La europea de cardiología: **de 120 a 129**, con la diastólica de 70 a 79, si lo tolera [3]. La estadounidense: **menos de 130 sobre 80**, y anima a bajar de 120 en alguien como ella [4]. La del riñón, KDIGO: **menos de 120**, pero medida con reposo y técnica completa. Si la toma es de rutina, menos de 130 [1].',
        'La asociación de diabetes de Estados Unidos llega a lo mismo en 2026: menos de 130 sobre 80, y menos de 120 de sistólica cuando el riesgo del corazón o del riñón es alto y se puede hacer con seguridad [8].',
        'Hay un ensayo hecho con gente parecida. En BPROAD participaron casi trece mil personas con diabetes tipo 2. Quienes buscaron menos de 120 tuvieron una quinta parte menos de eventos. También tuvieron más presión baja con síntomas y más potasio alto [9].',
        'Antes de escribir, la pones de pie. Pasa de 144 a 140 y no se marea. No es frágil. No hay motivo para aflojar.',
        'Entonces escribes algo que se pueda cumplir: **primero, menos de 130 sobre 80 en la casa y en la consulta. Si lo tolera, acercarse a 120.** El primer escalón les sirve a todas las guías. El segundo se decide cuando llegue.',
      ],
    },
    {
      titulo: 'Apretar la vuelta',
      parrafos: [
        'Los tres cabos están listos. Falta el nudo, y es donde más ayudas.',
        '**Lo primero es quitar.** El naproxeno sube la presión, le pega al riñón y va a chocar con lo que le formulen. Quien tiene enfermedad renal necesita preguntar antes de tomar un antiinflamatorio [1]. No basta con decirle que no. Le duelen las manos y vive de ellas. Va en la nota: valoración del dolor, terapia de manos, pausas en los pedidos grandes.',
        '**Lo segundo es escoger la familia.** Con albúmina en la orina, el primer medicamento es un IECA o un ARA II. En eso coinciden la guía estadounidense [10] y la del riñón, que además pide llegar a la dosis más alta que tolere [1]. Uno de los dos. Juntarlos daña más de lo que protege.',
        'Con etapa 2 se suelen necesitar dos medicamentos desde el comienzo, ojalá en una sola tableta [10]. Cuáles y cómo se combinan es el tema de las unidades dos y cuatro. La fórmula es de su médica.',
        '**Lo tercero es la fecha.** A las dos o tres semanas de empezar se miden presión, creatinina y potasio [1]. Si la creatinina sube un poco, es de esperar. Si sube treinta por ciento o más, se busca la causa antes de culpar a la tableta.',
        'La médica la vio esa semana, con tu nota enfrente. Le formuló losartán con amlodipino en una sola tableta y le suspendió el naproxeno.',
      ],
    },
    {
      titulo: 'El sombrero no se teje en un día',
      parrafos: [
        'A las tres semanas vuelve con un papel nuevo. Creatinina de 1,0 y potasio de 4,8. Arruga la frente. «Me subieron los dos».',
        'Haces la cuenta con ella. De 0,9 a 1,0 es un aumento de once por ciento. El límite para preocuparse es treinta [1]. Esa subida pequeña es la señal de que el filtro trabaja con menos presión por dentro. El potasio sigue dentro de lo normal. **Se sigue igual**, y se vuelve a medir más adelante.',
        'Le cuidas dos detalles que nadie le había dicho. La sal «baja en sodio» del supermercado trae potasio, y con el riñón afectado se evita [2]. Y si un día tiene vómito o diarrea fuertes, llama antes de tomarse la tableta.',
        'A los dos meses, el cuaderno de la nieta dice **127 sobre 77**. Primer escalón cumplido. La médica repetirá la albúmina en unos meses, y decidirán si se acercan más a 120.',
        'Policarpa te trae un sombrero a medio hacer para que veas. Lleva unas pocas vueltas cosidas y todavía no parece nada. «Así llegan», dice. «Uno sabe que va bien porque no se suelta».',
        'Guardas la nota vieja en la carpeta, la de «limítrofe, control en doce meses». A veces sirve ver por dónde se había soltado.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'La bolsa, ya ordenada',
      alt: 'Tabla con los datos de Policarpa, el límite con que se compara cada uno y lo que significa.',
      columnas: ['Dato', 'Contra qué se compara', 'Qué dice'],
      filas: [
        ['Consulta 145/89', '140/90 (ESC); 130/80 (AHA/ACC)', 'Hipertensión; etapa 2'],
        ['Casa 139/86', '135/85; 130/80', 'Se confirma en las dos'],
        ['RAC 96 y 118', '30 mg/g', 'A2, persistente'],
        ['Filtración 75', '60', 'G2, todavía buena'],
        ['Potasio 4,4', 'Rango del laboratorio', 'Permite empezar con vigilancia'],
        ['Naproxeno frecuente', 'No recomendado', 'Se retira y se trata el dolor'],
      ],
      nota: 'Tapa «Qué dice» y contéstalo en voz alta. Si puedes hacerlo con los seis datos, ya sabes leer una carpeta así.',
      fuente: 'McCarthy et al. [3]; Giacona y Vongpatanasin [4]; Omboni et al. [5]; Awdishu et al. [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'La meta de Policarpa según cada guía',
      alt: 'Tabla con la meta de presión que cada guía propone para una mujer con diabetes y albuminuria.',
      columnas: ['Guía', 'Meta', 'Condición'],
      filas: [
        ['ESC 2024', '120-129 / 70-79', 'Si lo tolera'],
        ['AHA/ACC 2025', 'Menos de 130/80', 'Anima a menos de 120'],
        ['KDIGO 2024', 'Sistólica menor de 120', 'Medida con técnica completa'],
        ['ADA 2026', 'Menos de 130/80', 'Menos de 120 si el riesgo es alto y es seguro'],
      ],
      nota: 'Las cuatro se cumplen a la vez en un tramo muy corto. Por eso conviene un primer escalón en 130 sobre 80 y revisar.',
      fuente: 'McCarthy et al. [3]; Giacona y Vongpatanasin [4]; Awdishu et al. [1]; la ADA 2026, según Saely et al. [8].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Un IECA o un ARA II. Nunca los dos',
      texto: 'Enalapril con losartán no protege el doble: suma potasio alto y daño agudo del riñón. Si en una bolsa aparecen los dos, avisa ese día. Y ninguno se usa en el embarazo: pregúntalo siempre en edad fértil [1,8].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Llegó la creatinina de las tres semanas',
      alt: 'Si la creatinina sube menos de 30 % se sigue; si sube 30 % o más se busca la causa; y se revisa el potasio aparte.',
      preguntas: [
        {
          pregunta: '¿Cuánto subió la creatinina frente a la de antes?',
          respuestas: [
            { cuando: 'Menos de 30 %', hacer: 'Se espera. Continúa y revisa el potasio.', tono: 'bien', sigue: true },
            { cuando: '30 % o más', hacer: 'Avisa hoy. Busca diarrea, poca agua, antiinflamatorios o un diurético de más.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Cómo está el potasio?',
          respuestas: [
            { cuando: 'Normal', hacer: 'Sigue igual. Programa el próximo control.', tono: 'bien' },
            { cuando: 'Alto', hacer: 'Avisa hoy. Revisa sal con potasio, suplementos y otros medicamentos. La dosis la decide su médica.', tono: 'alerta' },
          ],
        },
      ],
      nota: 'La cuenta: valor nuevo menos valor viejo, dividido por el viejo. De 0,9 a 1,0 es 11 %. De 0,9 a 1,2 ya es 33 %.',
      fuente: 'Awdishu et al., 2025 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6,
      titulo: 'Policarpa, de marzo a noviembre',
      alt: 'Marzo y junio, consultas con presión alta y albúmina en orina; agosto, visita a la farmacia; tres semanas después, exámenes; octubre, primera meta cumplida.',
      hitos: [
        { cuando: 'Marzo', titulo: 'Primer aviso', texto: '146/88 y RAC de 96. Nadie los juntó.', tono: 'alerta' },
        { cuando: 'Junio', titulo: 'Segundo aviso', texto: '144/90 y RAC de 118. Ya es persistente.', tono: 'alerta' },
        { cuando: 'Agosto', titulo: 'La trenza', texto: 'Promedio en casa de 139/86. Nota a su médica. Sale el naproxeno y entra el tratamiento.', tono: 'normal' },
        { cuando: '3 semanas', titulo: 'Vigilancia', texto: 'Creatinina de 1,0 y potasio de 4,8. Se sigue igual.', tono: 'bien' },
        { cuando: 'Octubre', titulo: 'Primer escalón', texto: '127/77 en la casa.', tono: 'bien' },
        { cuando: 'Noviembre', titulo: 'Lo que sigue', texto: 'Repetir RAC, fondo de ojo y decidir si se acerca a 120.', tono: 'normal' },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Te muestran solo el cuaderno: 137 sobre 83 de promedio en la casa, sin tratamiento. ¿Está alta?',
      opciones: [
        { texto: 'No, porque está por debajo de 140 sobre 90.', correcta: false, retro: 'Ese es el límite del consultorio. En la casa se usa 135 sobre 85, o 130 sobre 80 con la guía estadounidense.' },
        { texto: 'Sí, porque la sistólica pasa de 135 en la casa.', correcta: true, retro: 'La diastólica de 83 no llega a 85, y no importa. Con uno de los dos basta.' },
        { texto: 'No se puede saber sin una MAPA.', correcta: false, retro: 'La AMPA de siete días sirve para confirmar. La MAPA se busca cuando hay dudas o interesa la noche.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un señor con diabetes tiene creatinina normal y RAC de 60. Tres meses después, RAC de 45. ¿Qué piensas?',
      opciones: [
        { texto: 'Que ya se está curando, porque bajó de 60 a 45.', correcta: false, retro: 'Una diferencia así puede ser pura variación. No prueba mejoría.' },
        { texto: 'Que tiene enfermedad renal crónica, porque las dos pasan de 30.', correcta: true, retro: 'Albúmina alta durante tres meses o más. La creatinina normal no la descarta.' },
        { texto: 'Que no hay problema, porque la creatinina está bien.', correcta: false, retro: 'La albúmina suele aparecer antes. Esperar a la creatinina es llegar tarde.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa el medicamento de Policarpa', texto: 'Mira en la ficha del losartán qué se vigila en las primeras semanas y con qué no se mezcla.', boton: 'Abrir la ficha', ruta: '/vademecum/losartan' },
    { titulo: 'Otro caso con diabetes', texto: 'Aplica los tres cabos en una persona distinta: clasifica, ubica el riesgo y escribe la meta.', boton: 'Abrir el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: 'La nota que leyó la médica',
    enunciado: 'Tienes media página y dos minutos de atención de quien la va a leer. ¿Qué escribes sobre Policarpa?',
    pasos: [
      { titulo: 'Empieza por el hallazgo', accion: '«Hipertensión sin tratamiento, confirmada: 145/89 en consulta, dos visitas; 139/86 en casa, siete días».', porque: 'Quien lee necesita la conclusión en la primera línea, con la prueba al lado.' },
      { titulo: 'Agrega el riesgo', accion: '«DM2. RAC 96 y 118 mg/g con tres meses de diferencia. Creatinina 0,9; TFG 75. Potasio 4,4».', porque: 'Con esos datos la médica ve la enfermedad renal y puede empezar un IECA o un ARA II sin pedir exámenes de nuevo.' },
      { titulo: 'Cuenta lo que nadie sabía', accion: '«Naproxeno casi diario, sin fórmula, por dolor de manos».', porque: 'Es lo más valioso de la nota. No está en ninguna historia clínica y cambia la presión y el riñón.' },
      { titulo: 'Propón, sin formular', accion: '«Sugiero considerar IECA o ARA II, meta menor de 130/80 y luego acercarse a 120 si tolera, y manejo del dolor sin antiinflamatorios».', porque: 'Das una recomendación con su razón y dejas la decisión en quien responde por ella.' },
      { titulo: 'Cierra con una fecha', accion: '«La cito a las tres semanas con creatinina y potasio. Falta fondo de ojo».', porque: 'Una nota sin fecha se archiva. Con fecha, alguien la espera.' },
    ],
    conclusion: 'Cinco líneas, cada una con un número. Lo que sobra se queda en tu ficha: que teje, que la acompaña la nieta, que le da miedo la diálisis. Eso no va en la nota, pero decide cómo le hablas.',
  },
  practica: {
    titulo: 'La trenza de Críspulo',
    objetivo: [1, 2, 3, 4],
    enunciado: 'Críspulo tiene 63 años y diabetes tipo 2. Consulta: 136/84 y 138/82. En la casa: 134/82. RAC de 12 y de 15. Creatinina de 1,6, con filtración de 48, igual que hace cuatro meses. Potasio de 4,9. No toma nada para la presión. No se marea.',
    preguntas: [
      'Primer cabo: clasifica la presión con las dos guías.',
      'Segundo cabo: ¿tiene enfermedad renal? ¿Por qué, si la RAC es normal?',
      '¿Le toca medicamento ya?',
      'Tercer cabo: escribe la meta.',
      'Si empieza un IECA, ¿qué vigilas con más cuidado que en Policarpa?',
    ],
    pistas: [
      'Promedia las dos consultas antes de clasificar.',
      'La enfermedad renal tiene dos puertas: la filtración y la albúmina.',
    ],
    solucion: [
      'Promedio de 137/83. ESC: presión elevada. AHA/ACC: etapa 1. En la casa, 134/82 no llega a 135/85, pero sí pasa de 130/80.',
      'Sí. La filtración está por debajo de 60 hace más de tres meses. Es G3a con A1. No hace falta que la albúmina esté alta: basta una de las dos puertas.',
      'Con la AHA/ACC, sí: tiene diabetes y enfermedad renal con 130/80 o más. Con la ESC, tres meses de hábitos y medicamento si sigue así. En la nota escribes las dos cosas.',
      'Menos de 130/80 como primer escalón. Después, 120 a 129 con la ESC, o menos de 120 con KDIGO si se mide con técnica completa y lo tolera.',
      'El potasio. Empieza en 4,9, más cerca del límite, y con menos filtración para eliminarlo. Creatinina y potasio a las dos semanas, y nada de sal con potasio ni antiinflamatorios.',
    ],
  },
  caso: {
    titulo: 'Doble protección',
    objetivo: [2, 4],
    contexto: 'Melitón, de 59 años, tiene diabetes, RAC de 210 y presión de 138/82 con enalapril. En otra consulta le agregaron losartán «para proteger más el riñón». Lleva las dos cajas en la mano. Su último potasio, de hace un año, era de 4,7.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Entregarlas y explicarle que juntas bajan más la albúmina.', correcta: false, retro: 'Sí la bajan más, y aun así no se recomienda: aumentan el potasio alto y el daño agudo del riñón.' },
      { texto: 'Avisar hoy a quien formula, no entregar la segunda y pedir potasio y creatinina.', correcta: true, retro: 'Es una duplicidad con riesgo real y con un potasio viejo. Tu propuesta: uno solo, a la dosis más alta que tolere, y sumar otra familia si falta presión por bajar.' },
      { texto: 'Decirle que suspenda las dos hasta la próxima cita.', correcta: false, retro: 'Lo dejarías sin protección y con la presión subiendo. El problema es la segunda, no la primera.' },
      { texto: 'Decirle que las tome separadas, una en la mañana y otra en la noche.', correcta: false, retro: 'Cambiar la hora no quita la suma. Las dos siguen actuando durante el día.' },
    ],
  },
  errores: [
    { error: 'Escribir «presión limítrofe» en una persona con diabetes.', correccion: 'No es una categoría de la ESC ni de la AHA/ACC. Escribe el número, la guía y el riesgo.' },
    { error: 'Creer que creatinina de 0,9 significa riñón sano.', correccion: 'Con RAC de 30 o más por tres meses ya hay enfermedad renal [1].' },
    { error: 'Leer un cambio de RAC de 96 a 118 como empeoramiento.', correccion: 'La prueba varía mucho de un día a otro. Mira si se mantiene en su categoría y repite antes de concluir [6].' },
    { error: 'Suspender el losartán porque la creatinina subió un poco.', correccion: 'Hasta menos de 30 % es esperable. Suspenderlo quita la protección sin necesidad.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué 139 sobre 86 en la casa confirma la hipertensión de Policarpa?', respuesta: 'Porque fuera del consultorio el límite es 135 sobre 85 para el criterio europeo y 130 sobre 80 para el estadounidense. Pasa los dos.' },
    { objetivo: 2, pregunta: 'Filtración de 75 y RAC alta por tres meses. ¿Cómo se escribe?', respuesta: 'Enfermedad renal crónica G2A2: filtra bastante bien, y ya pierde albúmina.' },
    { objetivo: 3, pregunta: '¿Cuál es el primer escalón de su meta y por qué ese?', respuesta: 'Menos de 130 sobre 80, porque en ese punto coinciden las guías. Desde ahí se decide si se acerca a 120.' },
    { objetivo: 4, pregunta: '¿Qué se revisa a las dos o tres semanas de un IECA o un ARA II?', respuesta: 'Presión, creatinina y potasio. Una subida de creatinina de 30 % o más pide buscar la causa.' },
    { objetivo: 4, pregunta: 'La creatinina pasó de 1,0 a 1,2. ¿Suspendes?', respuesta: 'No. Subió 20 %, menos del límite de 30 %. Se revisa el potasio, se pregunta por diarrea y antiinflamatorios, y se vuelve a medir.' },
  ],
  resumen: [
    'Tres cabos en orden: qué presión tiene, cuánto riesgo carga y hasta dónde bajarla.',
    '145 sobre 89 en consulta y 139 sobre 86 en la casa: hipertensión confirmada en las dos guías.',
    'RAC de 30 o más por tres meses es enfermedad renal, aunque la creatinina sea normal.',
    'Primer escalón, menos de 130 sobre 80. Después, acercarse a 120 si lo tolera.',
    'Un IECA o un ARA II, nunca juntos. Creatinina y potasio a las dos o tres semanas.',
  ],
  referencias: [awdishu, erbp, mccarthy, giacona, omboni, rasaratnam, ckdpc, saely, bproad, brown],
  keywords: ['caso clínico de hipertensión', 'diabetes y albuminuria', 'relación albúmina creatinina', 'meta de presión en diabetes', 'IECA', 'ARA II', 'nota farmacéutica'],
};
