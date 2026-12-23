/**
 * Facundo, Dionisia, Nicomedes y el hospital de Magangué son ficticios, armados para estudiar. Las cifras sí son
 * de las fuentes abiertas.
 *
 * Fuentes abiertas el 23-dic-2026. Leído completo: Backeljauw 2022, el estudio de farmacovigilancia PATRO, y los
 *   tres informes de caso de las imágenes. Solo resumen: Sävendahl 2021 y el consenso de seguridad de 2022 sobre
 *   hormona de crecimiento y cáncer. De esos dos se afirma únicamente lo que su resumen dice con todas sus letras.
 *
 * Decisiones:
 *   Las dosis que se citan son las que PATRO registró como prescritas en la práctica, no una recomendación. Se
 *     dice así en el texto.
 *   El resumen de Backeljauw 2022 afirma que no hubo casos de diabetes ni de hiperglucemia, pero su tabla 4 lista
 *     intolerancia a la glucosa y una diabetes tipo 1 entre los eventos graves relacionados. Aquí se usa la tabla,
 *     no el resumen, y la discrepancia queda anotada en el informe de entrega.
 *   No se menciona registro sanitario ni cobertura en Colombia: no se abrió ninguna fuente oficial que lo respalde.
 */
import { backeljauw22, fatima20, mniai23, savendahl21, jovanovic26, boguszewski22 } from './fuentes.mjs';

export default {
  titulo: 'Hormona de crecimiento (somatropina): indicaciones y seguimiento',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy cambiamos de glándula y de edad. La somatropina se usa durante años en niños que todavía crecen, y eso cambia todo lo que hay que vigilar.' },
  objetivo: 'El objetivo de esta clase es doble. Que sepas para qué está aprobada la somatropina y por qué las dosis cambian de un país a otro. Y que reconozcas las señales que obligan a consultar.',
  gancho: {
    titulo: 'El niño que siempre va de primero en la fila',
    texto: 'Facundo tiene nueve años y vive en Magangué. Siempre va de primero en la fila del colegio, y no por llegar temprano. Su mamá, Dionisia, vende arepas de huevo en la esquina del mercado desde las cuatro de la mañana. Hace meses notó algo que la pediatra confirmó con la cinta métrica. Facundo creció menos de cuatro centímetros en todo el año. Después de varios exámenes y una resonancia, le explicaron que su hipófisis no está fabricando suficiente hormona de crecimiento. Hoy Dionisia llega al hospital con una fórmula de somatropina y un cartucho que hay que guardar en la nevera. Trae además una pregunta que no se atrevió a hacer en la consulta. «¿Esto le puede dar cáncer?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer adulta y una niña miran juntas la pantalla de una tableta, sentadas una al lado de la otra.',
      pie: 'Un tratamiento que dura años se sostiene en casa. Por eso buena parte de esta clase es lo que se explica a la familia.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/edad-osea-de-la-mano-en-un-joven-de-dieciocho.webp', ancho: 800, alto: 1120,
      credito: { fuente: 'Fatima T, Hussain Chandio S, Muzaffar K, et al. Cureus. 2020;12(9):e10518, figura 1', url: 'https://doi.org/10.7759/cureus.10518', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Radiografía de una mano y una muñeca. Entre los huesos de los dedos y del antebrazo se ven franjas claras anchas, que corresponden a cartílagos de crecimiento todavía abiertos.',
      pie: 'Radiografía de mano y muñeca de una persona de 18 años cronológicos. Los autores calcularon una edad ósea de 7 a 8 años. Esa diferencia entre el calendario y el hueso es lo que mide esta placa.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/hipofisis-pequena-y-neurohipofisis-fuera-de-sitio.webp', ancho: 750, alto: 750,
      credito: { fuente: 'Mniai EM, Bourial A, Salam S, et al. Cureus. 2023;15(3):e35700, figura 2', url: 'https://doi.org/10.7759/cureus.35700', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Resonancia de la base del cráneo vista de perfil. Varias flechas señalan una hipófisis muy pequeña, un tallo delgado y un punto claro situado por encima de donde debería estar.',
      pie: 'Resonancia de un caso de interrupción del tallo hipofisario. La flecha gruesa marca una hipófisis anterior de apenas 2,5 milímetros de alto, la discontinua un tallo delgado y la fina, la parte posterior fuera de su sitio.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/epifisis-de-la-cadera-desplazada-en-radiografia.webp', ancho: 750, alto: 359,
      credito: { fuente: 'Jovanovic Z, Jeremic D, Miceta L, et al. Cureus. 2026;18(2):e102773, figura 2', url: 'https://doi.org/10.7759/cureus.102773', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos radiografías de la pelvis y las dos caderas, tomadas en proyecciones distintas. La cabeza de cada fémur aparece desplazada respecto al cuello del hueso.',
      pie: 'Las dos caderas de una persona joven que había recibido tratamiento con hormona de crecimiento. La cabeza del fémur se deslizó sobre el cartílago de crecimiento, con un ángulo medido de 45 grados.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos niños de la misma edad miden distinto, ¿qué dato dice más: cuánto miden hoy o cuánto crecieron en el último año?',
      respuesta: 'Cuánto crecieron. La velocidad de crecimiento es lo que enciende la alarma, mucho antes que la talla de un día.',
    },
  ],
  objetivos: [
    'Enumerar las indicaciones pediátricas aprobadas de la somatropina.',
    'Explicar por qué las dosis difieren entre regiones y qué aporta subirlas.',
    'Reconocer las señales que obligan a consultar durante el tratamiento.',
    'Responder la pregunta sobre cáncer con lo que dice el consenso de 2022.',
  ],
  conceptos: [
    { icono: 'Syringe', termino: 'Somatropina', definicion: 'Hormona de crecimiento humana fabricada por biotecnología, de aplicación diaria bajo la piel [1].' },
    { icono: 'LineChart', termino: 'Velocidad de crecimiento', definicion: 'Centímetros ganados en un año. Es el dato que más pesa para sospechar un problema [1].' },
    { icono: 'Scale', termino: 'Puntuación de desviación estándar', definicion: 'Cuántas desviaciones separa la talla de la media de su edad y sexo [1].' },
    { icono: 'Microscope', termino: 'Edad ósea', definicion: 'La edad que aparenta el esqueleto en una radiografía de mano y muñeca [2].' },
    { icono: 'AlertTriangle', termino: 'Epifisiólisis', definicion: 'Deslizamiento de la cabeza del fémur sobre su cartílago de crecimiento [3].' },
  ],
  mapa: {
    centro: 'Somatropina en la infancia',
    ramas: [
      { titulo: 'Para qué', icono: 'ClipboardList', nodos: ['Déficit de hormona de crecimiento', 'Turner y Prader-Willi', 'Pequeños para la edad gestacional'] },
      { titulo: 'Cuánto', icono: 'Scale', nodos: ['Dosis distintas por región', 'Más dosis no da mucha más talla', 'Más dosis sí da más eventos'] },
      { titulo: 'Qué vigilar', icono: 'Eye', nodos: ['Ronquido y apnea', 'Cefalea con vómito', 'Cojera o dolor de cadera'] },
      { titulo: 'La pregunta difícil', icono: 'Search', nodos: ['Sin asociación con tumor primario', 'Restos hipofisarios: igual seguimiento', 'Síndromes de predisposición: con cautela'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué llevó a Facundo hasta esa fórmula',
      parrafos: [
        'Nicomedes, el químico farmacéutico, empieza por entender el camino y no la caja. Dionisia se lo cuenta en orden.',
        'Primero fue la cinta métrica de la pediatra, año tras año, en la misma pared de la consulta. Luego exámenes de sangre, una radiografía de la mano izquierda y una resonancia de la cabeza.',
        'La radiografía de mano y muñeca mide la **edad ósea**. Los cartílagos de crecimiento cambian de aspecto con los años, y ese aspecto se compara con el de una población de referencia. En la imagen de esta clase, una persona de 18 años cronológicos tenía una edad ósea calculada de 7 a 8 años [2]. El calendario y el hueso pueden ir muy separados.',
        'La resonancia sirve para ver la glándula. A veces aparece lo que se llama interrupción del tallo hipofisario. La parte de adelante se ve muy pequeña, el tallo adelgazado y la parte de atrás fuera de su sitio [4].',
        'La **somatropina** es hormona de crecimiento fabricada por biotecnología, y se aplica bajo la piel todos los días [1]. Facundo va a usarla durante años, no durante semanas.',
        'Nicomedes anota mentalmente las tres conversaciones que tiene que tener con Dionisia hoy. Para qué está aprobada. Qué se vigila. Y la pregunta del cáncer, que ella ya hizo en la puerta.',
      ],
    },
    {
      titulo: 'Para qué está aprobada, y dónde',
      parrafos: [
        'Las indicaciones pediátricas aprobadas de la hormona de crecimiento recombinante son cuatro en la mayor parte del mundo. Deficiencia de hormona de crecimiento, síndrome de Turner, síndrome de Prader-Willi y niños nacidos pequeños para su edad gestacional [1].',
        'A esas se suman dos situaciones con mapa propio. La insuficiencia renal crónica, y la **talla baja idiopática**, que está aprobada en Estados Unidos, Canadá y Brasil, pero no en todas partes [1]. Esa diferencia de país a país es real y conviene no darla por universal.',
        'El estudio de farmacovigilancia que mejor describe el uso en la vida real siguió a 294 niños en Estados Unidos y a 6206 en otros trece países. En los dos grupos, la indicación más frecuente fue la deficiencia de hormona de crecimiento: 66 % y 58 % [1].',
        'Ese mismo estudio midió el resultado en puntuación de desviación estándar de talla. Entre los niños que empezaban sin tratamiento previo y tenían deficiencia de hormona de crecimiento, la ganancia al primer año fue de **0,58** y **0,69** según el grupo. A los tres años, de **1,25** y **1,35** [1]. En talla baja idiopática, las ganancias a tres años fueron 1,14 y 1,17 [1].',
        'Facundo encaja en la primera indicación, la más frecuente y la mejor estudiada. Esa es la primera cosa que Nicomedes le dice a Dionisia, y le quita un peso de encima.',
        'Lo que no corresponde al servicio farmacéutico es decidir si el tratamiento sigue, se ajusta o se detiene. Eso lo evalúa quien formula, con el crecimiento en la mano.',
      ],
    },
    {
      titulo: 'Las dosis no son iguales en todas partes',
      parrafos: [
        'Aquí aparece algo que sorprende la primera vez que se ve. La misma indicación lleva dosis distintas según la región.',
        'En ese estudio, la dosis media prescrita al inicio fue de **47,3 microgramos por kilo al día** en Estados Unidos y de **32,1** en el grupo internacional. Al tercer año, 54,1 y 35,9 [1].',
        'La diferencia también está en lo recomendado. Mira el caso de los niños pequeños para la edad gestacional. La dosis inicial puede llegar a **68 microgramos por kilo al día** en Estados Unidos, frente a **35** en Europa [1]. Casi el doble para la misma indicación.',
        'La pregunta obvia es si esa diferencia se traduce en más centímetros. La respuesta que da el propio estudio es prudente. Hubo poca diferencia de crecimiento entre los grupos de dosis baja y alta. Y hubo más eventos adversos en el de dosis alta [1].',
        'Un segundo estudio, mucho más grande, mira el asunto desde otro ángulo. Reunió 676 clínicas, 37 702 pacientes y 130 476 pacientes-año, repartidos en tres grupos de riesgo [5]. Encontró que los pacientes sin eventos adversos habían recibido dosis medias mayores que los que tuvieron más de uno. Esa relación inversa fue significativa en el grupo de riesgo bajo [5].',
        'Sus autores concluyen que no hay indicio de mayor mortalidad ni de más eventos adversos ligados a la dosis en ningún grupo de riesgo [5]. Las dos lecturas conviven. Lo que ninguna de las dos respalda es subir la dosis esperando mucha más talla.',
      ],
    },
    {
      titulo: 'Qué se vigila mientras el niño crece',
      parrafos: [
        'En el estudio de vigilancia, los eventos adversos se registraron en el 66 % del grupo estadounidense y en el 48 % del internacional. La mayoría fueron leves o moderados. Los considerados sospechosos de relación con el tratamiento fueron el 1,7 % y el 7,3 % [1].',
        'Los graves y relacionados forman una lista corta que vale la pena memorizar, porque cada uno tiene un aviso traducible a lenguaje de casa [1].',
        'El primero es la **apnea del sueño y la hipertrofia de adenoides**, sobre todo en niños con síndrome de Prader-Willi [1]. El aviso para la familia es sencillo: ronquido nuevo, pausas al respirar durmiendo o sueño excesivo de día.',
        'El segundo es el **aumento de la presión intracraneal**, con dos casos en ese registro [1]. Ahí la señal es dolor de cabeza persistente, sobre todo con vómito o con visión borrosa.',
        'El tercero es el azúcar. El registro lista **intolerancia a la glucosa** en dos niños y una diabetes tipo 1, entre los eventos graves relacionados [1]. Conviene saber que el resumen de ese mismo artículo afirma lo contrario, que no hubo casos; aquí se usa lo que dice su tabla.',
        'El cuarto aparece en los huesos que todavía crecen. En el registro hay un caso de cifosis [1]. Y la radiografía de esta clase muestra otro problema del mismo terreno. Es una **epifisiólisis de la cadera**: la cabeza del fémur se desliza sobre su cartílago de crecimiento. Ocurrió en una persona joven que había recibido hormona de crecimiento [3]. El aviso es cojera nueva, o dolor de cadera, muslo o rodilla sin golpe.',
        'Nicomedes le escribe a Dionisia esas cuatro señales en una hoja, con una línea al final. Si aparece cualquiera de ellas, se llama al pediatra, no se suspende el tratamiento por cuenta propia.',
      ],
    },
    {
      titulo: 'La pregunta que Dionisia hizo en la puerta',
      parrafos: [
        'Queda lo más difícil de contestar bien, porque la respuesta honesta tiene matices y la pregunta espera un sí o un no.',
        'En 2022 se publicó un consenso construido en un taller con 55 expertos de diez sociedades científicas, con el apoyo de la Sociedad Europea de Endocrinología [6]. Su objetivo fue exactamente ese: guiar la decisión en niños y adultos que han tenido cáncer o tumores del cerebro y de la hipófisis.',
        'Lo que dice tiene cuatro partes. La evidencia revisada **no apoya una asociación** entre la reposición de hormona de crecimiento y el tumor primario o su recurrencia [6]. El efecto sobre el riesgo de una segunda neoplasia es menor comparado con los factores del propio paciente y del tratamiento que recibió [6].',
        'Tercera parte: no hay evidencia de mayor mortalidad por cáncer entre supervivientes de cáncer infantil con déficit de hormona de crecimiento que recibieron reposición [6]. Y cuarta: quienes tienen restos de un tumor hipofisario o de un craneofaringioma **no necesitan un seguimiento distinto** del de quienes no reciben el tratamiento [6].',
        'Hay una excepción escrita con todas sus letras. En niños con síndromes de predisposición al cáncer, el tratamiento está generalmente contraindicado, aunque puede considerarse con cautela en pacientes seleccionados [6].',
        'Nicomedes se lo cuenta a Dionisia sin bajar la voz y sin adornarlo. Facundo no tiene antecedente de cáncer ni un síndrome de predisposición. Para su situación, lo que el consenso dice es tranquilizador, y la decisión del tratamiento la toma su pediatra con los controles en la mano.',
        'Dionisia guarda el cartucho en la bolsa térmica que trajo del mercado. En la hoja de las cuatro señales añade una quinta línea, con su letra: «preguntar lo que sea, aunque parezca bobada». Nos queda una clase, y es la otra mitad de la hipófisis.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Dónde está aprobada cada indicación pediátrica',
      alt: 'Tabla con las indicaciones pediátricas de la hormona de crecimiento recombinante y su alcance geográfico según el estudio de farmacovigilancia.',
      columnas: ['Indicación', 'Alcance'],
      filas: [
        ['Deficiencia de hormona de crecimiento', 'Aprobada de forma general; la más frecuente en la práctica'],
        ['Síndrome de Turner', 'Aprobada de forma general'],
        ['Síndrome de Prader-Willi', 'Aprobada de forma general; vigilar apnea y adenoides'],
        ['Pequeño para la edad gestacional', 'Aprobada de forma general, con dosis iniciales distintas por región'],
        ['Insuficiencia renal crónica', 'Recogida entre las indicaciones del registro'],
        ['Talla baja idiopática', 'Aprobada en Estados Unidos, Canadá y Brasil'],
      ],
      nota: 'El alcance por país cambia con el tiempo. Lo que aquí se recoge es lo que describe el estudio citado.',
      fuente: 'Backeljauw et al., 2022 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Dosis media prescrita en la vida real',
      alt: 'Gráfico de barras con la dosis media prescrita de somatropina, en microgramos por kilo al día, al inicio y al tercer año, en el grupo estadounidense y en el internacional.',
      eje: 'Microgramos por kilo al día',
      barras: [
        { etiqueta: 'Estados Unidos, al inicio', valor: 47.3, rotulo: '47,3', tono: 'alerta' },
        { etiqueta: 'Estados Unidos, tercer año', valor: 54.1, rotulo: '54,1', tono: 'alerta' },
        { etiqueta: 'Internacional, al inicio', valor: 32.1, rotulo: '32,1', tono: 'normal' },
        { etiqueta: 'Internacional, tercer año', valor: 35.9, rotulo: '35,9', tono: 'normal' },
      ],
      fuente: 'Backeljauw et al., 2022 [1]. Son dosis prescritas registradas, no una recomendación.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Qué hacer con lo que la familia consulta',
      alt: 'Flujo que clasifica las consultas de la familia durante el tratamiento con somatropina según la señal que describen.',
      preguntas: [
        {
          pregunta: '¿Qué describe la familia?',
          respuestas: [
            { cuando: 'Ronquido nuevo o pausas al respirar durmiendo', hacer: 'Consulta con el pediatra. Se vigila sobre todo en Prader-Willi.', tono: 'alerta' },
            { cuando: 'Dolor de cabeza persistente, con vómito o visión borrosa', hacer: 'Consulta sin esperar. Puede ser aumento de presión intracraneal.', tono: 'alto' },
            { cuando: 'Cojera, o dolor de cadera, muslo o rodilla sin golpe', hacer: 'Consulta y valoración de la cadera.', tono: 'alto' },
            { cuando: 'Mucha sed y orina abundante', hacer: 'Consulta. Se revisa la glucosa.', sigue: true, tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Y mientras tanto?',
          respuestas: [
            { cuando: 'La familia pregunta si suspende', hacer: 'No se suspende por cuenta propia. Lo decide quien formula.', tono: 'normal' },
            { cuando: 'La familia pregunta si sube o baja la dosis', hacer: 'Tampoco. El ajuste se hace en consulta, con el crecimiento medido.', tono: 'normal' },
          ],
        },
      ],
      nota: 'Las cuatro señales de la primera pregunta salen de los eventos graves relacionados del registro y del caso publicado de epifisiólisis.',
      fuente: 'Backeljauw et al., 2022 [1]; Jovanovic et al., 2026 [3].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'Más dosis no es más talla',
      texto: 'Entre dosis baja y alta hubo poca diferencia de crecimiento, y más eventos adversos en el grupo de dosis alta.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Cojera sin golpe',
      texto: 'En un niño que recibe somatropina, la cojera nueva o el dolor de cadera, muslo o rodilla sin trauma se consulta el mismo día.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una familia pregunta si la somatropina sirve para un niño sano que simplemente es el más bajito del salón, sin ninguna enfermedad detectada.',
      opciones: [
        { texto: 'Sí, la talla baja idiopática está aprobada en todos los países por igual', correcta: false, retro: 'Está aprobada en Estados Unidos, Canadá y Brasil, no en todas partes [1].' },
        { texto: 'Esa situación tiene aprobación solo en algunos países, y la evalúa el especialista', correcta: true, retro: 'Correcto. El alcance cambia según el país, y la indicación la define quien formula [1].' },
        { texto: 'No existe ninguna indicación relacionada con la talla baja sin causa conocida', correcta: false, retro: 'Sí existe, con aprobación limitada a algunos países.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un niño de siete años lleva cinco meses con somatropina. Su mamá cuenta que desde hace dos semanas cojea y le duele la rodilla derecha, sin que se haya caído.',
      opciones: [
        { texto: 'Es un dolor de crecimiento esperable cuando el niño gana estatura rápido', correcta: false, retro: 'La cojera sin golpe no se asume como normal en este tratamiento [3].' },
        { texto: 'Se consulta hoy: la cadera hay que valorarla aunque el dolor esté en la rodilla', correcta: true, retro: 'Exacto. El deslizamiento de la cabeza femoral duele con frecuencia en la rodilla [3].' },
        { texto: 'Se suspende la somatropina una semana y se mira si el dolor mejora', correcta: false, retro: 'La suspensión no la decide la familia ni la farmacia, y retrasa el diagnóstico.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una madre pregunta si la hormona de crecimiento aumenta el riesgo de que vuelva un tumor hipofisario que su hija tuvo.',
      opciones: [
        { texto: 'El consenso de 2022 no halló asociación con el tumor primario ni su recurrencia', correcta: true, retro: 'Correcto. Y añade que esos pacientes no requieren un seguimiento distinto [6].' },
        { texto: 'El consenso recomienda resonancias cada tres meses durante todo el tratamiento', correcta: false, retro: 'Lo que dice es que no necesitan un seguimiento distinto del habitual [6].' },
        { texto: 'El consenso desaconseja el tratamiento en cualquier persona que haya tenido un tumor', correcta: false, retro: 'La contraindicación general se refiere a síndromes de predisposición al cáncer [6].' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'La apnea del sueño, de cerca',
      texto: 'Es uno de los eventos a vigilar, sobre todo en Prader-Willi. Repasa cómo se reconoce y se maneja.',
      boton: 'Abrir el caso clínico', ruta: '/casos-clinicos/apnea-del-sueno',
    },
    {
      titulo: 'Lo raro también se reporta',
      texto: 'Epifisiólisis, hipertensión intracraneal, intolerancia a la glucosa. Mide cómo tienes la farmacovigilancia.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Cuatro consultas en una semana',
    enunciado: 'Nicomedes recibe cuatro llamadas de familias con niños en tratamiento. A: ronca desde hace un mes y se queda dormido en clase. B: dolor de cabeza diario con vómito en las mañanas. C: la mamá quiere subir la dosis porque vio que en otro país usan el doble. D: la abuela pregunta si el medicamento le puede dar cáncer.',
    pasos: [
      { titulo: 'Resuelve A', accion: 'Consulta con el pediatra por posible apnea del sueño.', porque: 'Es un evento grave registrado, sobre todo en Prader-Willi [1].' },
      { titulo: 'Resuelve B', accion: 'Consulta sin esperar, por posible aumento de la presión intracraneal.', porque: 'La cefalea con vómito es la presentación que hay que descartar [1].' },
      { titulo: 'Resuelve C', accion: 'Explica que las dosis difieren por región y que subirlas aporta poco crecimiento.', porque: 'El propio estudio describe poca diferencia de talla y más eventos con dosis alta [1].' },
      { titulo: 'Resuelve D', accion: 'Responde con el consenso de 2022 y remite la decisión al especialista.', porque: 'La evidencia revisada no apoya una asociación con el tumor primario ni su recurrencia [6].' },
      { titulo: 'Cierra las cuatro', accion: 'Ninguna termina con un cambio de dosis hecho desde la farmacia.', porque: 'Detectar y orientar sí es trabajo del servicio; ajustar el tratamiento, no.' },
    ],
    conclusion: 'Tres de las cuatro llamadas se resuelven con una frase clara y una cita médica. La cuarta, con una fuente leída.',
  },
  practica: {
    titulo: 'La hoja de la nevera', objetivo: [3, 2],
    enunciado: 'Dionisia pide ayuda para escribir una hoja que va a pegar en la nevera, para que la entienda también su hermana, que cuida a Facundo dos tardes por semana.',
    preguntas: [
      '¿Qué cuatro señales incluirías, en palabras de casa?',
      '¿Qué frase pondrías sobre suspender o cambiar la dosis?',
      '¿Qué le dirías si la tía pregunta por qué la dosis de otro niño es distinta?',
    ],
    pistas: [
      'Las señales salen de los eventos graves relacionados del registro y del caso de la cadera.',
      'Las dosis cambian por región y la ganancia extra es pequeña.',
    ],
    solucion: [
      'Ronquido nuevo o pausas al respirar durmiendo. Dolor de cabeza seguido, sobre todo con vómito. Cojera o dolor de cadera, muslo o rodilla sin golpe. Mucha sed con orina abundante [1,3].',
      'Nada se suspende ni se cambia en casa. Ante cualquier señal, se llama al pediatra y se cuenta lo que pasó.',
      'Que las dosis difieren por indicación y por región, y que en el estudio de vigilancia subirlas dio poco crecimiento extra y más eventos adversos [1].',
    ],
  },
  caso: {
    titulo: 'La dosis del vecino', objetivo: [2],
    contexto: 'Un padre llega con una captura de pantalla de un foro donde dicen que en otro país usan casi el doble de dosis. Pide que le entreguen más cartuchos para completar esa cantidad, porque su hijo «va muy lento».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Le entrego los cartuchos extra, ya que la dosis mayor está aprobada en otros países', correcta: false, retro: 'La entrega no se cambia por una captura de pantalla, y la dosis la fija quien prescribe.' },
      { texto: 'Le explico que la ganancia extra es pequeña y que el ajuste se hace en consulta', correcta: true, retro: 'Correcto. Hubo poca diferencia de crecimiento entre dosis baja y alta, y más eventos [1].' },
      { texto: 'Le digo que esas dosis son peligrosas y que ningún país las usa en la práctica', correcta: false, retro: 'Sí se usan: en Estados Unidos la dosis inicial puede llegar al doble de la europea [1].' },
    ],
  },
  errores: [
    { error: 'Presentar la talla baja idiopática como una indicación aprobada en todas partes.', correccion: 'Está aprobada en Estados Unidos, Canadá y Brasil, y no en todos los países [1].' },
    { error: 'Suponer que una dosis mayor dará bastante más estatura.', correccion: 'Hubo poca diferencia de crecimiento entre dosis baja y alta, y más eventos adversos con la alta [1].' },
    { error: 'Atribuir una cojera nueva al crecimiento rápido.', correccion: 'Puede ser un deslizamiento de la cabeza femoral, que a menudo duele en la rodilla [3].' },
    { error: 'Responder a la pregunta del cáncer con un sí o un no sin matices.', correccion: 'El consenso de 2022 no halló asociación con el tumor primario ni su recurrencia, y marca aparte los síndromes de predisposición [6].' },
    { error: 'Dejar que la familia suspenda el tratamiento ante el primer síntoma.', correccion: 'La señal se consulta con el pediatra. Suspender o ajustar lo decide quien formula.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra las cuatro indicaciones pediátricas aprobadas de forma general.', respuesta: 'Deficiencia de hormona de crecimiento, síndrome de Turner, síndrome de Prader-Willi y nacidos pequeños para la edad gestacional.' },
    { objetivo: 2, pregunta: '¿Qué diferencia de dosis inicial hay entre Estados Unidos y Europa en pequeños para la edad gestacional?', respuesta: 'Hasta 68 microgramos por kilo al día frente a 35.' },
    { objetivo: 2, pregunta: '¿Qué se observó al comparar dosis baja y dosis alta?', respuesta: 'Poca diferencia de crecimiento y más eventos adversos en el grupo de dosis alta.' },
    { objetivo: 3, pregunta: 'Menciona tres señales que obligan a consultar durante el tratamiento.', respuesta: 'Ronquido con pausas al respirar, dolor de cabeza con vómito y cojera o dolor de cadera sin golpe.' },
    { objetivo: 4, pregunta: '¿Qué dice el consenso de 2022 sobre restos de un tumor hipofisario?', respuesta: 'Que esos pacientes no necesitan un seguimiento distinto del de quienes no reciben el tratamiento.' },
  ],
  resumen: [
    'La somatropina está aprobada de forma general en déficit de hormona de crecimiento, Turner, Prader-Willi y pequeños para la edad gestacional.',
    'La talla baja idiopática tiene aprobación solo en algunos países, y las dosis iniciales difieren entre regiones.',
    'Subir la dosis dio poco crecimiento extra y más eventos adversos en el estudio de vigilancia.',
    'Las señales que obligan a consultar son ronquido con apnea, cefalea con vómito, cojera sin golpe y sed con orina abundante.',
    'El consenso de 2022 no halló asociación con el tumor primario ni su recurrencia, y separa el caso de los síndromes de predisposición al cáncer.',
  ],
  referencias: [backeljauw22, fatima20, jovanovic26, mniai23, savendahl21, boguszewski22],
  keywords: ['somatropina', 'hormona de crecimiento', 'talla baja', 'síndrome de Turner', 'síndrome de Prader-Willi', 'edad ósea', 'epifisiólisis', 'farmacovigilancia'],
};
