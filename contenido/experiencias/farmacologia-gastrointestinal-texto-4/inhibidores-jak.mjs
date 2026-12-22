/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guías AGA de colitis (2024) y de Crohn (2025), consenso de
 *     Asia-Pacífico (2026), Caballero-Mateos 2024 (manejo), Solitano 2025,
 *     Faye 2026 (interacciones), Tsilimpotis 2026 (piel), Sousa 2024 y resúmenes
 *     de la guía BSG 2025;
 *   resumen: OCTAVE (2017), U-ACHIEVE y U-ACCOMPLISH (2022), U-EXCEL y U-EXCEED
 *     (2023) y ORAL Surveillance (2022).
 *
 * FDA, EMA e INVIMA no se pudieron abrir: lo que dicen esas agencias se cita a
 * través de la AGA, Solitano y Caballero-Mateos. Las etiquetas se actualizan; la
 * clase pide confirmar la vigente y no afirma la condición colombiana.
 *
 * Divergencias que se muestran: FDA (tras falla o intolerancia a un anti-TNF),
 * EMA (cautela por factores de riesgo), Asia-Pacífico (tras tratamiento
 * convencional o avanzado); riesgo cardiovascular en artritis reumatoide y en
 * enfermedad intestinal; suspensión antes del embarazo, 4 semanas o 3 meses.
 *
 * Cálculos propios: ninguno sobre datos clínicos, salvo restas entre brazos.
 */
import { APAGE, OCTAVE, UACHIEVE, UEXCEL, AGACU, RINON, MANEJOJAK, ORAL, PIEL, SOLITANO, AGACROHN, MAYORES, EMBARAZO, BSGCU } from './fuentes.mjs';

export default {
  titulo: 'Inhibidores JAK (tofacitinib, upadacitinib) y restricciones de seguridad',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy aparece la pastilla que muchos esperaban: sin aguja, sin nevera y rápida. También trae la advertencia más seria de toda la unidad. Vamos a mirar las dos cosas juntas, porque separadas engañan.' },
  objetivo: 'El objetivo de esta clase es que sepas para quién son el tofacitinib y el upadacitinib, qué dice cada autoridad sobre su seguridad y cómo revisar a una persona antes de que tome la primera tableta.',
  gancho: {
    titulo: 'Una pastilla que cabe en la guantera',
    texto: 'Rubén maneja una tractomula entre Cúcuta y Barranquilla. Tiene cincuenta y ocho años, colitis ulcerosa y un mapa mental de todas las estaciones con baño limpio. El infliximab le sirvió un año. Después dejó de servirle, y además cada infusión le costaba un viaje. En un parador, otro conductor le habló de unas pastillas nuevas «que lo arreglan a uno en una semana». Llega a tu farmacia con el nombre escrito en un recibo de peaje: tofacitinib. Pregunta cuánto vale. En el bolsillo de la camisa se le marca una cajetilla de cigarrillos.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/grupo-de-apoyo-en-el-celular.webp', ancho: 998, alto: 998,
      alt: 'Un hombre revisa su celular en un balcón; sobre la mesa hay un pastillero y un tensiómetro.',
      pie: 'Una recomendación que llega por el celular no conoce la historia clínica de quien la lee.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/herpes-zoster-en-una-pierna.webp', ancho: 505, alto: 357,
      alt: 'Pierna de un hombre con grupos de vesículas y costras rojizas en una franja; una flecha amarilla señala el grupo principal.',
      pie: 'Herpes zóster en la pierna de un hombre de setenta años. Las vesículas y las costras siguen una sola franja de piel, la de un nervio, y no cruzan al otro lado. Suele doler dos o tres días antes de brotar. La publicación no dice qué medicamentos tomaba, así que la foto sirve para reconocerlo y no para culpar a uno.',
      credito: { fuente: 'Tsilimpotis D, Kyriakou G, Biedermann L, et al. Inflamm Bowel Dis. 2025;32(3):542–61, figura 1', url: 'https://doi.org/10.1093/ibd/izaf228', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/trombosis-de-seno-venoso-en-eii.webp', ancho: 800, alto: 511,
      alt: 'Seis imágenes del cerebro: tomografía, angiografía y resonancias con flechas que señalan una vena tapada y una zona dañada del cerebelo.',
      pie: 'Una vena del cerebro tapada por un coágulo en un hombre de treinta y un años con colitis activa. Las flechas marcan la vena y la zona del cerebelo que se dañó. No tomaba un inhibidor JAK: usaba azatioprina y corticoides. Recuerda algo que se olvida: la inflamación por sí sola ya favorece los coágulos.',
      credito: { fuente: 'Zhu L, Cheng J, Gu P, et al. Medicine (Baltimore). 2019;98(9):e14622, figura 1', url: 'https://doi.org/10.1097/MD.0000000000014622', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Un anticuerpo bloquea una señal afuera de la célula. ¿Qué cambia si el medicamento entra y bloquea adentro?',
      respuesta: 'Puede frenar varias señales a la vez, porque muchas usan el mismo cable por dentro. Gana alcance y también gana efectos no buscados.',
    },
    {
      pregunta: 'Si un riesgo se descubrió en personas con artritis mayores de cincuenta años, ¿vale igual para alguien de veinticinco con colitis?',
      respuesta: 'No necesariamente. Obliga a mirar quiénes participaron. El riesgo de partida cambia mucho con la edad, el cigarrillo y el corazón.',
    },
  ],
  objetivos: [
    'Explicar cómo actúan los inhibidores JAK y por qué son rápidos.',
    'Describir la inducción y el mantenimiento con tofacitinib y upadacitinib.',
    'Distinguir qué dicen las agencias y las guías sobre quién puede usarlos.',
    'Revisar riesgos, vacunas, exámenes e interacciones antes de la primera dosis.',
    'Orientar sobre embarazo, lactancia y señales de alarma.',
  ],
  conceptos: [
    { icono: 'Workflow', termino: 'JAK', definicion: 'Una familia de enzimas dentro de la célula. Pasan al núcleo los mensajes que llegan de afuera.' },
    { icono: 'Pill', termino: 'Molécula pequeña', definicion: 'Un medicamento que se absorbe por la boca y entra a las células. No genera anticuerpos en su contra.' },
    { icono: 'AlertTriangle', termino: 'Advertencia de recuadro', definicion: 'El aviso más serio que la agencia estadounidense pone en la etiqueta de un medicamento.' },
    { icono: 'Activity', termino: 'Evento cardiovascular mayor', definicion: 'Infarto, accidente cerebrovascular o muerte de causa cardiovascular, contados juntos en los estudios.' },
    { icono: 'Zap', termino: 'Herpes zóster', definicion: 'El virus de la varicela que despierta en un nervio. Produce dolor y vesículas en una franja de piel.' },
  ],
  mapa: {
    centro: 'Rápidos, orales y con condiciones',
    ramas: [
      { titulo: 'Cómo actúan', icono: 'Workflow', nodos: ['Bloquean dentro de la célula', 'Tofacitinib: varias enzimas', 'Upadacitinib: sobre todo JAK1'] },
      { titulo: 'Quién puede', icono: 'Scale', nodos: ['FDA: tras un anti-TNF', 'EMA: cautela con factores de riesgo', 'La etiqueta vigente en tu país'] },
      { titulo: 'Antes de la dosis', icono: 'ClipboardCheck', nodos: ['Corazón, coágulos y cáncer', 'Lípidos, hemograma e hígado', 'Tuberculosis, hepatitis B y vacuna de zóster'] },
      { titulo: 'Durante', icono: 'Gauge', nodos: ['Bajar a la menor dosis que funcione', 'Interacciones por CYP3A4', 'Evitar en el embarazo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cortar el cable por dentro',
      parrafos: [
        'Un biológico es grande. Se queda afuera de la célula y atrapa una señal antes de que toque la puerta. Los inhibidores JAK son pequeños. Entran, y trabajan en el pasillo.',
        'Cuando un mensaje de inflamación llega a la superficie, unas enzimas llamadas JAK lo llevan hasta el núcleo. Muchos mensajes usan ese mismo pasillo. Al cerrarlo, se callan varios al tiempo. El tofacitinib cierra casi todas las puertas de la familia. El upadacitinib prefiere una, la JAK1 [1].',
        'Eso explica lo mejor que tienen. Son rápidos. Algunas personas mejoran entre el primer día y el séptimo [1]. El conductor del parador no mentía.',
        'También explica el resto. Por ese pasillo pasan señales que cuidan la sangre, vigilan los virus y ordenan las grasas. **La rapidez y los efectos no buscados vienen del mismo sitio.**',
        'Y hay una ventaja que Rubén entendió enseguida. Como no son proteínas, el cuerpo no fabrica anticuerpos para gastarlos. Un biológico puede perder fuerza por eso. Estos no.',
      ],
    },
    {
      titulo: 'Una dosis para entrar y otra para quedarse',
      parrafos: [
        'Los dos empiezan fuerte y luego bajan.',
        'Con el tofacitinib en colitis, la inducción fue de diez miligramos dos veces al día por ocho semanas. En dos ensayos entraron en remisión 18 y 17 de cada cien personas, frente a 8 y 4 con placebo. Al año, con cinco miligramos dos veces al día, seguían en remisión 34 de cada cien; con placebo, 11 [2].',
        'El upadacitinib se toma una vez al día. En colitis se usaron 45 miligramos por ocho semanas. La remisión llegó a 26 y 34 de cada cien, contra 5 y 4. Después se continúa con 15 o 30 miligramos [3]. En Crohn la inducción es más larga, de doce semanas [4]. El tofacitinib se usa en colitis, no en Crohn.',
        'No compares esas cifras entre sí como si fueran una carrera. Fueron estudios distintos, con personas distintas. Lo que sí dice la guía estadounidense es que, cuando ya falló otro biológico, ambos están entre los más eficaces para la colitis [5].',
        'La fecha del cambio de dosis es tuya. A las ocho semanas alguien tiene que notar que la caja debe cambiar. Seguir meses con la dosis de entrada, porque nadie revisó, es un error frecuente y peligroso. Varias complicaciones aumentan con la dosis [6].',
      ],
    },
    {
      titulo: 'El estudio que cambió las etiquetas',
      parrafos: [
        'La advertencia no nació en gastroenterología. Nació en la artritis reumatoide. Un estudio reunió a personas de cincuenta años o más que tenían, además, al menos un factor de riesgo del corazón. Unas recibieron tofacitinib y otras un anti-TNF, durante cuatro años en promedio.',
        'Hubo infartos, accidentes cerebrovasculares o muertes del corazón en 3,4 de cada cien con tofacitinib y en 2,5 con el anti-TNF. Hubo cáncer en 4,2 y en 2,9 [8]. Son diferencias pequeñas. Pero el estudio buscaba probar que no era peor, y no lo logró.',
        'También aumentan el herpes zóster, sobre todo con las dosis altas [9]. Y los coágulos en las venas preocuparon tanto que las agencias pidieron no pasar de cinco miligramos dos veces al día en el mantenimiento, salvo necesidad [7].',
        '¿Y en el intestino? Aquí la historia es menos clara. Una revisión de ensayos comparó inhibidores JAK con placebo o con otros tratamientos en varias enfermedades. No encontró diferencias seguras en infecciones graves, cáncer, corazón ni coágulos [10]. El consenso de Asia y el Pacífico dice algo parecido para la enfermedad intestinal [1]. Eso tranquiliza. No absuelve. Quien participa en esos ensayos suele ser joven y tener pocos factores de riesgo.',
        'Entonces la pregunta útil no es si la pastilla es peligrosa. Es **para quién**.',
      ],
    },
    {
      titulo: 'Quién dice qué',
      parrafos: [
        'Aquí es fácil enredarse, así que vamos despacio. Tres voces, tres reglas.',
        'La agencia estadounidense, la FDA, pidió reservarlos para quien ya falló a un anti-TNF o no lo toleró [5]. Además les puso la advertencia de recuadro por corazón, coágulos, cáncer y muerte [1].',
        'La agencia europea, la EMA, no exige haber fallado antes a un anti-TNF. Pide cautela, y buscar otra opción primero, en ciertas personas. Son las de 65 años o más, quienes fuman o fumaron por mucho tiempo, y quienes tienen enfermedad del corazón o riesgo de cáncer [5,10].',
        'El consenso de Asia y el Pacífico, de 2026, los acepta en colitis cuando falló el tratamiento convencional o el avanzado, con cautela en los mismos grupos [1].',
        '¿Y en Colombia? Manda la etiqueta aprobada por el INVIMA, que puede cambiar. Revísala el día que la necesites, no la recuerdes de un curso. Este incluido.',
        'Vuelve a Rubén. La primera regla la cumple: ya falló a un anti-TNF. La segunda le prende dos luces. Fuma un paquete diario desde los dieciocho. Y mientras hablan, cuenta que a su papá le dio un infarto a los cincuenta y cinco.',
      ],
    },
    {
      titulo: 'La lista antes de la primera tableta',
      parrafos: [
        'Si después de conversarlo se decide usar uno, la revisión tiene orden. Primero, la persona: corazón, coágulos previos, cáncer, cigarrillo, anticonceptivos con estrógenos, viajes largos sentado. Rubén pasa once horas al día en una cabina.',
        'Luego, las infecciones. Tuberculosis y hepatitis B, como con los biológicos. Y la vacuna del zóster, la recombinante, que no lleva virus vivo. Se prefiere antes de empezar, sobre todo desde los cincuenta años, pero también se puede poner durante el tratamiento [1].',
        'Después, la sangre. Los lípidos se miden antes y se repiten entre cuatro y seis semanas después [11]. El hemograma, las pruebas hepáticas y la creatinina se siguen durante el tratamiento. La creatina quinasa puede subir, casi siempre sin daño [7].',
        'Falta la parte más nuestra. Los dos medicamentos se eliminan por una enzima del hígado llamada CYP3A4. La claritromicina, los antifúngicos azólicos, el verapamilo, el diltiazem y el jugo de toronja la frenan, y el medicamento sube. La rifampicina, la carbamazepina, la fenitoína y la hierba de San Juan la aceleran, y el medicamento desaparece [12].',
        'Piensa en lo que eso significa con la tuberculosis. Si alguien necesita rifampicina, su pastilla para la colitis puede dejar de funcionar sin que nadie entienda por qué.',
        'Y el embarazo. No se usan, ni en la lactancia. Hay que suspenderlos antes de buscarlo: al menos cuatro semanas, según una revisión europea [13], o tres meses, según la guía británica [14]. A toda mujer que pueda quedar en embarazo se le pregunta el primer día.',
      ],
    },
    {
      titulo: 'El recibo de peaje',
      parrafos: [
        'Rubén y su gastroenterólogo tuvieron una conversación larga. Tú preparaste una hoja con lo que habías encontrado. Fuma, tiene 58 años, su papá tuvo un infarto temprano, pasa el día sentado y su colesterol malo está en 168.',
        'No estaba prohibido. Pero había otra opción que también está entre las más eficaces después de fallar a un biológico, y sin esas dudas [5]. Escogieron ustekinumab. Una infusión y luego una inyección cada ocho semanas, que él hace coincidir con el descanso en su casa. La nevera de la guantera dejó de ser un problema.',
        'También se llevó una fórmula para dejar de fumar y otra para el colesterol. Dijo que había ido por una pastilla y salió con tres tareas.',
        'La historia pudo terminar de otra manera, y estaría bien. Si Rubén tuviera treinta años, no fumara y ya hubiera fallado a dos biológicos, el upadacitinib sería una opción excelente. El medicamento es el mismo. Cambia la persona.',
        'Antes de irse volteó el recibo de peaje y escribió por detrás la fecha de su cita. Lo guardó donde antes iban los cigarrillos. Todavía no los ha dejado del todo. Van tres por día.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Tofacitinib y upadacitinib: dosis de los ensayos',
      alt: 'El tofacitinib se toma dos veces al día y solo se usa en colitis; el upadacitinib, una vez al día, en colitis y Crohn.',
      columnas: ['Dato', 'Tofacitinib', 'Upadacitinib'],
      filas: [
        ['Enfermedad', 'Colitis ulcerosa [2]', 'Colitis ulcerosa y Crohn [3,4]'],
        ['Inducción', '10 mg dos veces al día, 8 semanas [2]', '45 mg una vez al día: 8 semanas en colitis, 12 en Crohn [3,4]'],
        ['Mantenimiento', '5 mg dos veces al día; 10 mg solo si hace falta [7]', '15 o 30 mg una vez al día [3,4]'],
        ['Selectividad', 'Varias enzimas JAK [1]', 'Sobre todo JAK1 [1]'],
        ['Lo que más se vio', 'Zóster y lípidos altos [2]', 'Acné y creatina quinasa alta [3]'],
      ],
      nota: 'Son las dosis estudiadas en los ensayos. Las autorizadas, y los ajustes por riñón o interacciones, están en la etiqueta vigente de cada país.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Lo que encontró el estudio en artritis reumatoide',
      alt: 'Con tofacitinib hubo más eventos cardiovasculares mayores, 3,4 frente a 2,5 %, y más cáncer, 4,2 frente a 2,9 %, que con un anti-TNF.',
      eje: 'Personas con el evento, en porcentaje',
      barras: [
        { etiqueta: 'Corazón: tofacitinib', valor: 3.4, rotulo: '3,4 %', tono: 'alto' },
        { etiqueta: 'Corazón: anti-TNF', valor: 2.5, rotulo: '2,5 %', tono: 'normal' },
        { etiqueta: 'Cáncer: tofacitinib', valor: 4.2, rotulo: '4,2 %', tono: 'alto' },
        { etiqueta: 'Cáncer: anti-TNF', valor: 2.9, rotulo: '2,9 %', tono: 'normal' },
      ],
      nota: 'Todas tenían 50 años o más y al menos un factor de riesgo cardiovascular. No eran personas con enfermedad intestinal.',
      fuente: 'ORAL Surveillance, 2022; seguimiento mediano de 4 años [8].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Tres voces sobre quién puede usarlos',
      alt: 'La FDA los reserva tras un anti-TNF; la EMA pide cautela por factores de riesgo; el consenso Asia-Pacífico los acepta tras falla convencional o avanzada.',
      columnas: ['Quién', 'Regla de entrada', 'Con quién tener cuidado'],
      filas: [
        ['FDA, Estados Unidos', 'Falla o intolerancia a un anti-TNF [5]', 'Advertencia de recuadro: corazón, coágulos, cáncer y muerte [1]'],
        ['EMA, Europa', 'No exige un anti-TNF previo [5]', '65 años o más, tabaquismo prolongado, corazón o cáncer: solo si no hay otra opción adecuada [10]'],
        ['Consenso Asia-Pacífico, 2026', 'Falla del tratamiento convencional o avanzado, en colitis [1]', 'Riesgo cardiovascular, coágulos o cáncer previo [1]'],
      ],
      nota: 'Lo de las agencias se tomó de guías y revisiones que las citan. Confirma la etiqueta vigente antes de usar esta tabla.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Antes de entregar la primera caja',
      alt: 'El embarazo, los factores de riesgo mayores y las interacciones se resuelven antes de entregar la primera caja.',
      preguntas: [
        {
          pregunta: '¿Hay embarazo, lactancia o planes de embarazo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No entregar. Llamar al médico: hay opciones más seguras.', tono: 'alto' },
            { cuando: 'No', hacer: 'Confirmar el método anticonceptivo y seguir.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Tiene 65 años o más, fuma o fumó mucho, o tuvo infarto, coágulos o cáncer?',
          respuestas: [
            { cuando: 'Alguno', hacer: 'Confirmar que se discutieron otras opciones y que quedó escrito.', tono: 'alerta', sigue: true },
            { cuando: 'Ninguno', hacer: 'Seguir.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Toma algo que frene o acelere la CYP3A4?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Consultar la etiqueta y al médico antes de empezar.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Verificar exámenes, vacuna de zóster y fecha para bajar la dosis.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Propuesta práctica de esta clase. No reemplaza la valoración médica.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'El riesgo es de la persona con la pastilla',
      texto: 'El mismo medicamento puede ser una gran opción a los veintinueve años y una mala apuesta a los sesenta y seis con un infarto previo. Antes de decir «es peligroso» o «es seguro», pregunta la edad, el cigarrillo, el corazón, los coágulos y el cáncer.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer lleva cinco meses con tofacitinib de diez miligramos dos veces al día. Está bien y nadie ha revisado la dosis. ¿Qué haces?',
      opciones: [
        { texto: 'La felicitas y renuevas la entrega, porque la dosis le funciona.', correcta: false, retro: 'Funciona, pero puede funcionar también con menos. Las agencias piden usar esa dosis en mantenimiento solo si es necesaria.' },
        { texto: 'Le pides que tome una sola tableta al día desde mañana.', correcta: false, retro: 'Bajar por tu cuenta puede provocar una recaída. La decisión es del médico.' },
        { texto: 'Avisas al médico para que evalúe bajar a cinco miligramos.', correcta: true, retro: 'Sí. La inducción fue de ocho semanas. Hoy toca revisar si puede seguir con la dosis de mantenimiento.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre de 70 años con colitis no ha usado biológicos y le formulan upadacitinib. ¿Qué diría la EMA, según lo que leíste?',
      opciones: [
        { texto: 'Que está contraindicado para toda persona mayor de 65 años.', correcta: false, retro: 'No lo prohíbe. Pide buscar primero otra opción adecuada.' },
        { texto: 'Que se busque primero otra opción, por su edad.', correcta: true, retro: 'Correcto. La edad de 65 años o más es uno de los factores que pide considerar.' },
        { texto: 'Que se use sin reparo, porque no exige un anti-TNF antes.', correcta: false, retro: 'Es cierto que no lo exige. Pero la edad ya es motivo de cautela.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Alguien con upadacitinib trae una fórmula de claritromicina para una infección. ¿Qué puede pasar?',
      opciones: [
        { texto: 'El upadacitinib sube, porque se frena la enzima que lo elimina.', correcta: true, retro: 'Así es. Se llama al médico para buscar otro antibiótico o ajustar según la etiqueta.' },
        { texto: 'El upadacitinib baja, porque el antibiótico acelera el hígado.', correcta: false, retro: 'Eso lo hace la rifampicina. La claritromicina frena la CYP3A4.' },
        { texto: 'No cambia nada, porque uno es antibiótico y el otro no.', correcta: false, retro: 'Las interacciones no dependen de para qué sirven, sino de por dónde se eliminan.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Dolor en franja y vesículas', texto: 'Reconocer un zóster en las primeras horas cambia lo que le pasa a la persona. Practícalo.', boton: 'Ver el caso de herpes zóster', ruta: '/casos-clinicos/herpes-zoster' },
    { titulo: 'Una pierna hinchada', texto: 'Los coágulos forman parte de la advertencia. Repasa cómo se presentan y qué se hace.', boton: 'Ver el caso de trombosis venosa', ruta: '/casos-clinicos/trombosis-venosa-profunda' },
  ],
  ejemploResuelto: {
    titulo: 'La revisión de Andrés',
    enunciado: 'Andrés tiene 29 años, no fuma y tiene colitis ulcerosa. Falló a infliximab y a vedolizumab. Le formulan upadacitinib de 45 mg al día por 8 semanas y luego 15 mg. Toma carbamazepina desde los doce años por epilepsia. Tuberculosis y hepatitis B: negativas. No tiene perfil lipídico ni vacuna de zóster.',
    pasos: [
      { titulo: 'Ubica la indicación', accion: 'Falló a un anti-TNF y a otro biológico.', porque: 'Cumple la regla más estricta, la de la FDA. Y no tiene los factores de cautela europeos.' },
      { titulo: 'Busca interacciones', accion: 'La carbamazepina acelera la CYP3A4.', porque: 'El upadacitinib puede quedar por debajo de lo necesario. Se vería como una «falla» que no es del medicamento.' },
      { titulo: 'Completa los exámenes', accion: 'Faltan los lípidos. Se piden hoy y se repiten entre 4 y 6 semanas después de empezar.', porque: 'Sin el valor de base no se sabe si el cambio lo produjo el tratamiento.' },
      { titulo: 'Marca las dos fechas', accion: 'Vacuna de zóster, si se puede antes, y paso a 15 mg al terminar la semana 8.', porque: 'La primera protege. La segunda evita que se quede con la dosis de entrada.' },
    ],
    conclusion: 'La indicación es buena, pero no se entrega todavía. Neurología y gastroenterología deben resolver la carbamazepina. No se suspende por cuenta propia: puede haber una convulsión.',
  },
  practica: {
    titulo: 'La consulta de Yuliana',
    objetivo: [4, 5],
    enunciado: 'Yuliana tiene 32 años y Crohn. Lleva siete meses con upadacitinib de 15 mg, en remisión. Hoy compra ácido fólico y cuenta, feliz, que dejó de planificar hace dos semanas. También le duele el costado derecho desde ayer, como quemadura, y no se ve nada en la piel.',
    preguntas: [
      '¿Qué es lo más urgente?',
      '¿Qué le dices sobre el embarazo?',
      '¿Qué sospechas del dolor?',
    ],
    pistas: ['El medicamento debía suspenderse antes de buscar el embarazo.', 'Hay dolores que llegan antes que la piel.'],
    solucion: [
      'Lo urgente es que hable hoy con su gastroenterólogo. Está expuesta a un medicamento que se evita en el embarazo, y ya podría estar embarazada. Una prueba hace parte de esa llamada.',
      'Le explicas que hay alternativas con mucha más experiencia en el embarazo. Lo ideal es cambiarla antes y confirmar que la enfermedad sigue quieta. Las fuentes piden suspenderlo entre cuatro semanas y tres meses antes.',
      'El dolor que quema en una franja, de un solo lado, puede ser zóster antes del brote. Necesita valoración pronto, y que avise de inmediato si aparecen vesículas.',
      'No le pides que suspenda sola y espere: puede recaer. La decisión y la fecha las pone el médico, y tú ayudas a que esa conversación ocurra hoy.',
    ],
  },
  caso: {
    titulo: 'La pantorrilla de Teresa',
    objetivo: 5,
    contexto: 'Teresa, de 61 años, toma tofacitinib de 10 mg dos veces al día desde hace seis semanas. Llega de un viaje de catorce horas en bus. Tiene la pantorrilla izquierda hinchada y caliente, y desde esta mañana le falta un poco el aire. Pide un gel para el golpe.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes el gel y le pides que descanse con la pierna en alto.', correcta: false, retro: 'No hubo golpe. Una pierna hinchada con falta de aire puede ser un coágulo que llegó al pulmón.' },
      { texto: 'La envías a urgencias ya, con el nombre del medicamento escrito.', correcta: true, retro: 'Sí. Puede ser una trombosis con embolia pulmonar. Se avisa del medicamento, la dosis y el viaje.' },
      { texto: 'Le sugieres bajar la dosis a la mitad y pedir una cita.', correcta: false, retro: 'Una cita llega tarde. Y la dosis la decide el médico después de atender la urgencia.' },
      { texto: 'Le recomiendas aspirina y volver mañana si no mejora.', correcta: false, retro: 'La aspirina no trata un coágulo en las venas. Esperar hasta mañana puede costarle la vida.' },
    ],
  },
  errores: [
    { error: 'Decir que los inhibidores JAK son «biológicos en pastilla».', correccion: 'Son moléculas pequeñas que actúan dentro de la célula. No generan anticuerpos, pero sí tienen interacciones con otros medicamentos.' },
    { error: 'Repetir que «están prohibidos» por el corazón.', correccion: 'No lo están. Tienen condiciones que dependen de la edad, el cigarrillo, el corazón y los coágulos previos.' },
    { error: 'Dejar la dosis de inducción porque la persona está bien.', correccion: 'Se revisa al terminar la inducción. Varias complicaciones aumentan con la dosis.' },
    { error: 'Olvidar la vacuna de zóster o confundirla con una de virus vivo.', correccion: 'La recombinante no lleva virus vivo. Se prefiere antes de empezar y también puede ponerse después.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué los inhibidores JAK actúan tan pronto?', respuesta: 'Porque entran a la célula y cierran un paso común a muchos mensajes de inflamación.' },
    { objetivo: 2, pregunta: '¿Cuánto dura la inducción con upadacitinib en colitis y en Crohn?', respuesta: 'Ocho semanas en colitis y doce en Crohn, con 45 miligramos una vez al día. Después se baja.' },
    { objetivo: 3, pregunta: '¿En qué se diferencian la FDA y la EMA?', respuesta: 'La FDA pide haber fallado a un anti-TNF. La EMA no lo exige, pero pide otra opción primero si hay factores de riesgo.' },
    { objetivo: 4, pregunta: '¿Qué examen se repite entre cuatro y seis semanas después de empezar?', respuesta: 'El perfil de lípidos, comparado con el que se tomó antes de la primera dosis.' },
    { objetivo: 5, pregunta: '¿Qué síntomas de coágulo se consultan de inmediato?', respuesta: 'Una pierna hinchada y dolorosa, falta de aire o dolor en el pecho que aparecen de repente.' },
  ],
  resumen: [
    'Actúan dentro de la célula, se toman por la boca y son rápidos. Esa misma amplitud trae los efectos no buscados.',
    'La inducción tiene fecha de cierre. Después se usa la menor dosis que mantenga la remisión.',
    'La FDA los deja para después de un anti-TNF. La EMA mira la edad, el cigarrillo, el corazón y el cáncer. En tu país manda la etiqueta vigente.',
    'Antes de empezar se revisan corazón, coágulos, infecciones, lípidos, interacciones y embarazo. La vacuna de zóster va en esa lista.',
  ],
  referencias: [APAGE, OCTAVE, UACHIEVE, UEXCEL, AGACU, RINON, MANEJOJAK, ORAL, PIEL, SOLITANO, AGACROHN, MAYORES, EMBARAZO, BSGCU],
  keywords: ['tofacitinib', 'upadacitinib', 'inhibidores JAK', 'colitis ulcerosa', 'herpes zóster', 'riesgo cardiovascular', 'CYP3A4'],
};
