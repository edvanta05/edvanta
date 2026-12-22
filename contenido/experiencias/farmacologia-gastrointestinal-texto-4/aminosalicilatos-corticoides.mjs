/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: resúmenes comentados de la guía BSG 2025 (colitis y Crohn),
 *     Deissler 2021, Mikami 2023, Moss 2022, Chen 2025 (enfermedad renal),
 *     Faye 2026 (salud ósea) y Sousa 2024 (sulfasalazina y fertilidad);
 *   resumen: revisiones Cochrane de aminosalicilatos (inducción y
 *     mantenimiento, 2020) y de budesonida en Crohn (2015), ensayo CORE I
 *     (2012) y guía europea y estadounidense de insuficiencia suprarrenal (2024).
 *
 * No se encontró una fuente abierta que diera la dosis de prednisona ni el
 * esquema de reducción en estas enfermedades: la clase no los escribe.
 *
 * Divergencias que se muestran: control de la función renal cada año (BSG) o al
 * menos cada 6 meses (Moss 2022); sulfasalazina igual en inducción y mejor en
 * mantenimiento, pero peor tolerada (Cochrane).
 *
 * Cálculos propios: 100 − 71 = 29 y 100 − 83 = 17 (personas que sí entraron en
 * remisión en la revisión Cochrane de inducción).
 */
import { DEISSLER, ASAIND, BSGCU, RINON, ASAMANT, EMBARAZO, MIKAMI, MOSS, BSGCROHN, CORE1, BUDCROHN, MAYORES, SUPRARRENAL } from './fuentes.mjs';

export default {
  titulo: 'Aminosalicilatos y corticoides (budesonida, prednisona)',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. En esta clase hay un medicamento que casi no se nota y otro que se nota demasiado. El primero la gente lo abandona porque cree que no hace nada. El segundo lo guarda como un tesoro. Vamos a poner a cada uno en su sitio.' },
  objetivo: 'El objetivo de esta clase es que entiendas por qué la mesalazina tiene tantas presentaciones, cuándo hace falta un corticoide y cómo proteger a una persona que ya lleva demasiado tiempo tomándolo.',
  gancho: {
    titulo: 'El barbero y el espejo',
    texto: 'Arturo tiene sesenta y un años y una barbería de dos sillas en Popayán. Pasa el día mirando caras en un espejo, y fue ahí donde un cliente se lo dijo: «Maestro, usted está como hinchado». Tiene colitis ulcerosa del lado izquierdo desde hace tres años. En un brote le formularon prednisona y se sintió de veinte. Desde entonces compra un blíster cada vez que ve sangre. Lleva siete meses así, con descansos cortos. La mesalazina la dejó, porque las tabletas eran grandes, las trituraba con la cuchara y no les notaba efecto. Hoy viene por algo para el mareo. La prednisona se le acabó hace tres días.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica le muestra un pastillero a un hombre mayor, sentados frente a una mesa.',
      pie: 'Preguntar qué se toma, y también qué se dejó de tomar.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/ileitis-en-capsula-endoscopica.webp', ancho: 772, alto: 789,
      alt: 'Tres fotos circulares del intestino delgado: una con una llaga blanquecina, otra con un raspón rojo y otra con pliegues hinchados.',
      pie: 'El final del intestino delgado inflamado, fotografiado por una cápsula con cámara que se traga. En a hay una úlcera, en b una erosión y en c la mucosa está hinchada. A esta altura no llega un enema; se necesita una forma oral que se abra aquí. La imagen no permite saber la causa: la ileítis tiene varias.',
      credito: { fuente: 'Lee HS, Lim YJ. Gastroenterol Res Pract. 2016;2016:9804783, figura 1', url: 'https://doi.org/10.1155/2016/9804783', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/nefritis-intersticial-con-mesalazina.webp', ancho: 748, alto: 495,
      alt: 'Biopsia de riñón al microscopio, teñida, con muchas células inflamatorias entre los túbulos y zonas de cicatriz.',
      pie: 'Biopsia del riñón de una mujer de sesenta y cinco años con colitis que tomaba mesalazina. Su creatinina pasó de 0,9 a 2,31 en seis meses y no tenía síntomas. Entre los túbulos hay inflamación y cicatriz. Los autores sospecharon del medicamento, pero no lo suspendieron y no pudieron probar que fuera la causa.',
      credito: { fuente: 'Vasanth P, Parmley M, Torrealba J, et al. Case Rep Nephrol. 2016;2016:4260365, figura 1', url: 'https://doi.org/10.1155/2016/4260365', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/suprarrenales-pequenas-tras-prednisona.webp', ancho: 500, alto: 274,
      alt: 'Tomografía del abdomen de frente. Dos flechas blancas señalan las glándulas suprarrenales, reducidas a unas líneas finas.',
      pie: 'Las flechas marcan las glándulas suprarrenales de una mujer de veintitrés años, tan delgadas que cuesta verlas. Había recibido prednisona en dosis altas, muchas veces, por una complicación de un trasplante y no por una colitis. Dos semanas después de suspenderla, casi no producía cortisol.',
      credito: { fuente: 'Dogra P, Canale MC. JCEM Case Rep. 2026;4(5):luag073, figura 1', url: 'https://doi.org/10.1210/jcemcr/luag073', licencia: 'CC BY 4.0', cambios: 'Recorte: panel C.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si la mesalazina es un antiinflamatorio que actúa sobre la mucosa, ¿por qué no basta con que la tableta se absorba rápido?',
      respuesta: 'Porque actúa donde toca. Si se absorbe en el intestino delgado, llega poca al colon. Por eso cada presentación busca la manera de viajar cerrada.',
    },
    {
      pregunta: '¿Qué puede pasar si alguien deja de golpe un corticoide que tomó por meses?',
      respuesta: 'Sus glándulas suprarrenales pueden estar dormidas y no producir el cortisol que necesita. Aparecen cansancio, mareo y náuseas, y puede volverse una urgencia.',
    },
  ],
  objetivos: [
    'Explicar cómo llega cada aminosalicilato al sitio inflamado y elegir la forma farmacéutica según la extensión.',
    'Reconocer los efectos adversos de los aminosalicilatos que obligan a actuar y el control que piden.',
    'Diferenciar la budesonida de la prednisona por su acción local y su efecto en el resto del cuerpo.',
    'Detectar la dependencia de corticoides y evitar que alguien los suspenda de golpe.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Mesalazina', definicion: 'El aminosalicilato que actúa sobre la mucosa del colon. Es el tratamiento base de la colitis ulcerosa leve a moderada.' },
    { icono: 'GitBranch', termino: 'Sulfasalazina', definicion: 'Una molécula doble. Las bacterias del colon la parten y sueltan la mesalazina.' },
    { icono: 'Filter', termino: 'Primer paso hepático', definicion: 'El hígado destruye parte del medicamento antes de que llegue a la sangre general. Es la ventaja de la budesonida.' },
    { icono: 'Repeat', termino: 'Dependencia de corticoides', definicion: 'La enfermedad vuelve cada vez que se intenta bajar o quitar el corticoide. Es señal de que hace falta otro plan.' },
    { icono: 'AlertTriangle', termino: 'Insuficiencia suprarrenal', definicion: 'Las glándulas dejaron de producir suficiente cortisol porque el medicamento hizo su trabajo durante meses.' },
  ],
  mapa: {
    centro: 'Apagar el brote sin quedarse en el corticoide',
    ramas: [
      { titulo: 'Mesalazina', icono: 'Pill', nodos: ['Induce y mantiene en colitis', 'Oral y rectal, mejor juntas', 'Cada tableta se abre en un sitio'] },
      { titulo: 'Sulfasalazina', icono: 'GitBranch', nodos: ['La abren las bacterias', 'Más efectos adversos', 'Baja los espermatozoides'] },
      { titulo: 'Budesonida', icono: 'Filter', nodos: ['Actúa cerca y se destruye en el hígado', 'Una forma para íleon, otra para colon', 'Menos potente en casos graves'] },
      { titulo: 'Prednisona', icono: 'Flame', nodos: ['Potente y en todo el cuerpo', 'Para apagar, no para mantener', 'Se baja de a poco'] },
      { titulo: 'Vigilar', icono: 'ClipboardCheck', nodos: ['Creatinina', 'Glucosa, presión y huesos', 'Cuántos ciclos lleva'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un paquete que no se debe abrir en el camino',
      parrafos: [
        'La mesalazina tiene una rareza. No le interesa llegar a la sangre. Trabaja sobre la mucosa inflamada, desde adentro del intestino, y su efecto depende de cuánta alcance ese lugar [1]. Si se suelta en el intestino delgado, buena parte se absorbe y ya no llega.',
        'Piensa en un paquete con dirección. Todo el arte de estas tabletas está en que nadie lo abra antes. Hay tres maneras de lograrlo.',
        'La primera usa la acidez como cerradura. El final del intestino delgado es el tramo menos ácido del recorrido. La cubierta aguanta hasta ahí y se disuelve. La segunda va soltando el medicamento poco a poco, con el paso del tiempo, sin importar la acidez. La tercera es la más antigua. La sulfasalazina lleva la mesalazina amarrada a otra molécula, y son las bacterias del colon las que cortan el nudo [1].',
        'Ahora vuelve a la cuchara de Arturo. **Triturar una tableta con cubierta es abrir el paquete en la puerta de la bodega.** Él creyó que el medicamento no servía. Lo que no sirvió fue la forma de tomarlo.',
        '¿Y cuál cubierta es mejor? En los estudios, las distintas formulaciones lograron resultados parecidos [2]. Eso no significa que se cambien sin avisar. Si alguien está bien con una, un cambio merece una explicación y una fecha para revisar.',
      ],
    },
    {
      titulo: 'Por qué un enema vale más de lo que parece',
      parrafos: [
        'La colitis ulcerosa empieza en el recto. Y el recto queda lejos de la boca. Una forma rectal llega directo, sin viajes ni cerraduras.',
        'Un supositorio alcanza el recto. Un enema sube por el lado izquierdo del colon. Para una inflamación que solo está en el recto, la guía británica pone la mesalazina rectal como primera opción [3]. Cuando la enfermedad sube más, combinar la vía oral con la rectal funciona mejor que cualquiera de las dos sola [4].',
        'El problema es que nadie lo dice en voz alta. Al paciente le da pena preguntar y a quien dispensa le da pena explicar. Arturo tenía una caja de enemas sin abrir. Nadie le contó que se aplica de noche, acostado sobre el lado izquierdo, y que se aguanta lo más que se pueda.',
        'Con la vía oral, los números son honestos y modestos. En los ensayos de brote, unas 29 de cada cien personas entraron en remisión con mesalazina, frente a 17 con placebo. Dos gramos al día o más resultaron mejores que dosis menores. Tomarla una sola vez al día funcionó igual que repartirla [2]. Ese dato vale oro: es la diferencia entre acordarse y no acordarse.',
        'Después del brote viene lo que casi todos olvidan. En los ensayos de mantenimiento recayeron 37 de cada cien con el medicamento y 55 de cada cien con placebo [5]. **La mesalazina se toma sobre todo cuando uno está bien.** Arturo la dejó justamente ahí.',
      ],
    },
    {
      titulo: 'Un medicamento tranquilo con dos sorpresas',
      parrafos: [
        'La mesalazina se tolera bien. Por eso sus dos sorpresas suelen pasar de largo.',
        'La primera parece un brote. Entre una y tres semanas después de empezar, algunas personas tienen fiebre, dolor y más diarrea. Lo natural es pensar que la colitis empeoró y subir la dosis. Pero es intolerancia al medicamento, y mejora a los pocos días de suspenderlo [7]. La pista está en el calendario. Pregunta siempre la fecha de la primera toma.',
        'La segunda no se siente. El riñón se puede inflamar sin dolor ni aviso. En una revisión de 41 casos, el diagnóstico llegó a los 2,3 años en promedio, con extremos de seis días y diecisiete años. La dosis no lo predecía. Casi quince de cada cien terminaron con falla renal definitiva [8]. Es raro, y al mirar grandes grupos de pacientes no siempre se ve más enfermedad renal con mesalazina [4]. Pero como no avisa, hay que buscarla.',
        '¿Cada cuánto? La guía británica pide función renal antes de empezar, a los dos o tres meses y luego una vez al año [4]. Los autores de esa revisión creen que un año es mucho y proponen al menos cada seis meses [8]. Puedes contar las dos posturas. Lo que no se vale es no pedirla nunca.',
        'La sulfasalazina juega con otras reglas. Para apagar un brote rinde lo mismo que la mesalazina, aunque produjo efectos adversos en 29 de cada cien personas frente a quince [2]. Para mantener, fue algo mejor [5]. En los hombres baja la cantidad y el movimiento de los espermatozoides mientras se toma, y eso se revierte. Si un paciente busca un embarazo, vale la pena mencionarlo y sugerir que hable del cambio con su médico [6].',
      ],
    },
    {
      titulo: 'Dos corticoides con oficios distintos',
      parrafos: [
        'Cuando la mesalazina no alcanza, entran los corticoides [3]. Apagan varias señales de inflamación a la vez, y lo hacen rápido. El precio es que no distinguen el intestino del resto del cuerpo.',
        'La budesonida intenta escapar de ese precio. Es potente donde se libera. Lo que se absorbe pasa primero por el hígado, que destruye hasta el noventa por ciento [4]. Llega poca a la circulación general.',
        'Hay dos presentaciones orales y no se reemplazan entre sí. Una se abre en el final del intestino delgado y es la que la guía británica ubica en la enfermedad de Crohn leve de esa zona [9]. La otra libera a lo largo del colon y se estudió en colitis ulcerosa. Con nueve miligramos al día durante ocho semanas, casi 18 de cada cien personas llegaron a la remisión, frente a 7 con placebo [10]. **Mismo nombre, misma dosis, distinto destino.** Antes de dispensar, mira cuál es y dónde está la enfermedad.',
        '¿Y contra un corticoide clásico? En Crohn, la budesonida logró la remisión en 52 de cada cien personas y el clásico en 61. A cambio, hubo menos efectos adversos y las glándulas suprarrenales se afectaron menos. En los casos graves la diferencia a favor del clásico fue mayor [11].',
        'La prednisona, entonces, se reserva para cuando hace falta fuerza. Es un medicamento para entrar y salir. En colitis, la guía británica pide pasar a una terapia avanzada si no hay buena respuesta en dos semanas, si la enfermedad vuelve al bajar la dosis o si los ciclos se repiten [3]. Lee esa lista otra vez pensando en Arturo.',
      ],
    },
    {
      titulo: 'Lo que el espejo no alcanza a mostrar',
      parrafos: [
        'La cara redonda es lo visible. Detrás suben la glucosa y la presión, se adelgaza la piel, se pierde músculo y cambia el sueño. El hueso se gasta en silencio. La inflamación ya lo debilita, y el corticoide suma. Por eso una revisión de 2026 aconseja medir la densidad ósea desde que se diagnostica la enfermedad [12].',
        'Hay algo más urgente. Las glándulas suprarrenales fabrican cortisol todos los días, y más cuando hay una infección o una cirugía. Si durante meses llega de afuera, dejan de hacerlo. El riesgo depende de la dosis, del tiempo y de cada persona, y la recuperación varía mucho [13].',
        'Por eso el corticoide no se quita: se baja. La guía de endocrinología de 2024 propone ir más rápido mientras la dosis está por encima de lo que el cuerpo produce, y más despacio al acercarse a esa cantidad [13]. El esquema exacto lo escribe el médico. Tú revisas que la persona lo entendió y que le alcanzan las tabletas.',
        'Arturo lleva tres días sin nada. Está mareado, sin fuerza y con náuseas. No es un mareo de farmacia. **Meses de corticoide, suspensión brusca y debilidad: eso es una urgencia hasta que se demuestre lo contrario.** Le tomas la presión y llamas a su hija. Sale para el hospital con una nota tuya: qué tomó, cuánto tiempo y cuándo paró.',
      ],
    },
    {
      titulo: 'Un espejo distinto',
      parrafos: [
        'En el hospital confirmaron que sus glándulas producían muy poco. Volvió al corticoide, ahora con una hoja de reducción lenta y una cita para revisar el tratamiento de fondo. Su gastroenterólogo ya le habló de otras opciones. Las veremos en las clases que vienen.',
        'También volvió a la mesalazina. Esta vez entera, una vez al día, más un enema por la noche durante el brote. Le explicaste dónde se abre cada una y se rio: «O sea que yo le rompía el sobre al cartero».',
        'Tu parte quedó en tres renglones de la historia. Uno, creatinina antes de reiniciar y fecha de la próxima [4]. Dos, número de ciclos de corticoide en el último año, para que nadie los cuente de memoria. Tres, una instrucción para la casa: no suspender nunca de golpe y avisar que toma corticoides si lo van a operar o llega a urgencias.',
        'Falta una conversación incómoda. En tu barrio la prednisona se compra suelta. Cada tableta que se entrega sin preguntar es un ciclo que nadie anota. Tú puedes ser quien pregunte.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Dónde se abre cada presentación',
      alt: 'El supositorio cubre el recto, el enema el lado izquierdo del colon, y las formas orales liberan desde el íleon o a lo largo del colon.',
      columnas: ['Presentación', 'Cómo llega', 'Hasta dónde sirve', 'Qué explicar'],
      filas: [
        ['Mesalazina con cubierta sensible a la acidez', 'La cubierta se disuelve al final del intestino delgado [1]', 'Colon', 'Entera. No triturar ni masticar.'],
        ['Mesalazina de liberación gradual', 'Sale poco a poco durante el recorrido [1]', 'Intestino delgado y colon', 'Tomarla siempre de la misma manera.'],
        ['Mesalazina MMX', 'Cubierta sensible a la acidez y una matriz que la suelta despacio [1]', 'Colon', 'Una vez al día, entera.'],
        ['Sulfasalazina', 'Las bacterias del colon la parten [1]', 'Colon', 'Más efectos adversos; preguntar por deseo de embarazo [2,6]'],
        ['Mesalazina en supositorio', 'Directo', 'Recto [4]', 'Primera opción si solo está inflamado el recto [3]'],
        ['Mesalazina en enema', 'Directo', 'Colon izquierdo [4]', 'De noche, acostado sobre el lado izquierdo.'],
      ],
      nota: 'La disponibilidad y las instrucciones cambian por país y por marca. Confirma en el inserto del producto que vas a entregar.',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Recaídas durante el mantenimiento de la colitis ulcerosa',
      alt: 'Con mesalazina recayó el 37 %; con placebo, el 55 %.',
      eje: 'Personas que recayeron, en porcentaje',
      barras: [
        { etiqueta: 'Mesalazina oral', valor: 37, rotulo: '37 %', tono: 'bien' },
        { etiqueta: 'Placebo', valor: 55, rotulo: '55 %', tono: 'alerta' },
      ],
      nota: 'Todas las personas empezaron en remisión. Sin tratamiento, más de la mitad volvió a inflamarse.',
      fuente: 'Revisión Cochrane de mantenimiento, 2020 [5].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'El viaje de la budesonida',
      alt: 'La budesonida actúa en la mucosa donde se libera y el hígado destruye la mayor parte antes de que llegue al resto del cuerpo.',
      nodos: [
        { icono: 'Pill', titulo: 'Tableta o cápsula', efecto: 'Pasa cerrada', texto: 'No se tritura. La cubierta decide dónde se abre.', tono: 'normal' },
        { icono: 'Target', titulo: 'Íleon o colon', efecto: 'Actúa aquí', texto: 'Apaga la inflamación de la mucosa que toca.', tono: 'bien' },
        { icono: 'Filter', titulo: 'Hígado', efecto: 'Destruye hasta el 90 %', texto: 'Es el primer paso: lo que se absorbió se degrada antes de seguir.', tono: 'bien' },
        { icono: 'Users', titulo: 'Resto del cuerpo', efecto: 'Llega poco', texto: 'Menos efectos adversos, no cero. Con meses de uso también se vigila.', tono: 'alerta' },
      ],
      resultado: 'Mucho efecto cerca, poco lejos. La prednisona, en cambio, actúa en todas partes.',
      fuente: 'Revisión de medicamentos para enfermedad inflamatoria intestinal y riñón, 2025 [4].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Alguien pide prednisona para la colitis',
      alt: 'Si la suspendió de golpe y se siente mal va a urgencias; si repite ciclos necesita consulta; nadie la reinicia ni la quita por su cuenta.',
      preguntas: [
        {
          pregunta: '¿La tomó varias semanas, la suspendió hace poco y tiene mareo, vómito o mucha debilidad?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Urgencias hoy, con una nota de dosis, tiempo y fecha de suspensión.', tono: 'alto' },
            { cuando: 'No', hacer: 'Seguir preguntando.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿La está tomando ahora?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No suspender. Revisar que tenga una hoja de reducción y tabletas para cumplirla.', tono: 'alerta', sigue: true },
            { cuando: 'No', hacer: 'No entregarla sin fórmula. Averiguar qué síntoma lo trajo.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Ha repetido ciclos este año o recae cuando baja la dosis?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Consulta pronta con gastroenterología: hace falta otro tratamiento de fondo.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Consulta por el brote y revisión de cómo toma la mesalazina.', tono: 'normal' },
          ],
        },
      ],
      nota: 'Propuesta práctica de esta clase, apoyada en los criterios de la guía británica para dejar de repetir corticoides [3].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'El corticoide apaga, no mantiene',
      texto: 'Si la enfermedad vuelve cada vez que se baja la dosis, el problema no es la fuerza de voluntad de la persona. Es un tratamiento de fondo que no alcanza. Eso se lleva a consulta, no se resuelve con otro blíster.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer tiene inflamado solo el recto, unos doce centímetros. ¿Qué forma de mesalazina llega mejor?',
      opciones: [
        { texto: 'El supositorio, que la deja justo en el recto.', correcta: true, retro: 'Sí. Con la inflamación limitada al recto, la forma rectal es la primera opción de la guía británica.' },
        { texto: 'La tableta triturada, para que actúe más pronto.', correcta: false, retro: 'Triturarla rompe la cubierta y el medicamento se suelta antes de tiempo. Llega menos al recto, no más.' },
        { texto: 'La budesonida que se abre en el íleon terminal.', correcta: false, retro: 'Esa se libera muy lejos del recto. Sirve para el Crohn leve del final del intestino delgado.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre empezó mesalazina hace diez días. Ahora tiene fiebre y más diarrea que antes. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que la dosis es baja y conviene duplicarla en casa.', correcta: false, retro: 'Si es intolerancia, subir la dosis la empeora. Y ninguna dosis se cambia sin el médico.' },
        { texto: 'Que puede ser intolerancia y debe valorarse pronto.', correcta: true, retro: 'Así es. Aparece entre una y tres semanas después de empezar e imita un brote. También hay que buscar una infección.' },
        { texto: 'Que es normal y se quita sola al terminar el mes.', correcta: false, retro: 'La fiebre con más diarrea no es una adaptación esperable. Necesita valoración en estos días.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Llega una fórmula de budesonida para colitis ulcerosa de todo el colon. En la estantería solo está la que se libera en el íleon. ¿Qué haces?',
      opciones: [
        { texto: 'La entregas, porque la dosis de nueve miligramos es igual.', correcta: false, retro: 'La dosis coincide, el destino no. Esa cápsula suelta el medicamento antes de llegar a buena parte del colon.' },
        { texto: 'Le sugieres abrir la cápsula para que llegue más lejos.', correcta: false, retro: 'Abrirla no cambia dónde se disuelve la cubierta. La indicación sigue siendo otra.' },
        { texto: 'Llamas al médico, porque esa presentación no llega bien al colon.', correcta: true, retro: 'Correcto. Mismo nombre y misma dosis, pero distinto lugar de liberación. Se aclara antes de entregar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Repasa el corticoide que más vas a encontrar', texto: 'Efectos adversos, interacciones y precauciones de la prednisona, para tenerlos a mano.', boton: 'Abrir la ficha de prednisona', ruta: '/vademecum/prednisona' },
    { titulo: 'La urgencia de Arturo', texto: 'Un caso para practicar qué ves y qué haces cuando faltan los corticoides del propio cuerpo.', boton: 'Ver el caso de insuficiencia suprarrenal', ruta: '/casos-clinicos/insuficiencia-suprarrenal' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula de Marcela',
    enunciado: 'Marcela tiene treinta y cuatro años y colitis ulcerosa del lado izquierdo, moderada. Le formularon mesalazina oral de 1,2 gramos, cuatro tabletas una vez al día, más un enema de mesalazina cada noche por cuatro semanas. Pregunta si es un error: «¿Dos veces lo mismo?».',
    pasos: [
      { titulo: 'Ubica la enfermedad', accion: 'Colon izquierdo: desde el recto hacia arriba.', porque: 'La extensión dice qué formas alcanzan. Un enema sube por ese lado; un supositorio se quedaría corto.' },
      { titulo: 'Mira si se repiten', accion: 'Es el mismo principio activo por dos caminos, a propósito.', porque: 'En colitis, combinar la vía oral con la rectal funciona mejor que cada una por separado.' },
      { titulo: 'Suma la dosis oral', accion: '1,2 × 4 = 4,8 gramos al día.', porque: 'Supera los dos gramos que mostraron más beneficio en el brote. El máximo de cada presentación se confirma en el inserto.' },
      { titulo: 'Busca lo que falta', accion: 'No hay creatinina en la historia.', porque: 'La función renal se mide antes de empezar, a los dos o tres meses y luego de forma periódica.' },
    ],
    conclusion: 'No es un error. Le explicas que una va por arriba y la otra por abajo, le enseñas a aplicarse el enema y le pides al médico la creatinina de base.',
  },
  practica: {
    titulo: 'Tres ciclos en un año',
    objetivo: [2, 4],
    enunciado: 'Wilson, de cuarenta y ocho años, tiene colitis ulcerosa. En el último año recibió prednisona tres veces; las tres mejoró y las tres recayó al bajar la dosis. Toma mesalazina desde hace dos años. Su creatinina era de 0,9 al empezar y ayer salió en 1,5. Hoy quiere un cuarto ciclo «porque es lo único que le sirve».',
    preguntas: [
      '¿Cómo se llama lo que pasa con la prednisona y qué significa?',
      '¿Qué haces con el dato de la creatinina?',
      '¿Qué escribes en la nota para gastroenterología?',
    ],
    pistas: ['Cuenta cuántas veces recayó y en qué momento.', 'Compara la creatinina con el valor de base, no solo con el rango normal.'],
    solucion: [
      'Es dependencia de corticoides: la enfermedad vuelve al bajar la dosis. Significa que el tratamiento de fondo no alcanza y que hay que revisarlo.',
      'La creatinina subió más de la mitad sobre su valor de base. Puede ser una nefritis por mesalazina u otra causa. Se avisa hoy mismo al médico, que decidirá si suspende y qué exámenes pide. Mientras tanto, nada de antiinflamatorios.',
      'La nota lleva las fechas de los tres ciclos, la recaída en cada reducción, el valor de base y el actual de creatinina, y los demás medicamentos.',
      'No se le entrega otro ciclo por su cuenta. Si todavía está tomando prednisona, tampoco la suspende de golpe.',
    ],
  },
  caso: {
    titulo: 'La caja que quedó en la casa',
    objetivo: 4,
    contexto: 'Rosalba, de cincuenta y dos años, termina el jueves una reducción de prednisona que duró diez semanas. El viernes le sacan una muela. El sábado amanece con vómito, mucha debilidad y presión de 84 sobre 50. Su esposo llama a la farmacia y pregunta si será el antibiótico.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que suspenda el antibiótico y espere al lunes para consultar.', correcta: false, retro: 'Con esa presión y ese antecedente no se espera. Puede ser una crisis suprarrenal, y también una infección.' },
      { texto: 'Que le dé suero oral y se acueste con los pies en alto.', correcta: false, retro: 'Está vomitando y tiene la presión muy baja. El suero en casa no resuelve la falta de cortisol.' },
      { texto: 'Que la lleve ya a urgencias y avise que acaba de terminar diez semanas de prednisona.', correcta: true, retro: 'Eso. Sus glándulas pueden seguir dormidas y el procedimiento les exigió más. Ese dato cambia lo que le harán al llegar.' },
      { texto: 'Que le dé dos tabletas de prednisona y vuelva a llamar mañana temprano.', correcta: false, retro: 'Con vómito quizá no la absorba, y tiene la presión muy baja. Necesita atención inmediata, no una tableta y una llamada.' },
    ],
  },
  errores: [
    { error: 'Triturar o partir la mesalazina porque la tableta es grande.', correccion: 'Se rompe la cubierta y el medicamento se suelta antes de llegar al colon. Si no puede tragarla, se busca otra presentación con el médico.' },
    { error: 'Dejar la mesalazina cuando pasan los síntomas.', correccion: 'Su mayor servicio es evitar la recaída. En los estudios recayeron muchas menos personas con ella que con placebo.' },
    { error: 'Cambiar una budesonida oral por otra porque tienen la misma dosis.', correccion: 'Una se libera en el íleon y otra a lo largo del colon. Hay que mirar dónde está la enfermedad.' },
    { error: 'Suspender la prednisona de un día para otro porque «ya hinchó mucho».', correccion: 'Después de semanas de uso, las glándulas pueden no responder. Se baja con un plan escrito por el médico.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la mesalazina no debe absorberse en el intestino delgado?', respuesta: 'Porque actúa al contacto con la mucosa inflamada. Lo que se absorbe antes ya no llega al colon.' },
    { objetivo: 1, pregunta: '¿Qué ventaja tiene unir la vía oral con la rectal en la colitis izquierda?', respuesta: 'Funciona mejor que cualquiera de las dos sola, porque la rectal cubre el tramo más bajo y la oral, el resto.' },
    { objetivo: 2, pregunta: '¿Qué examen no puede faltar con mesalazina y por qué?', respuesta: 'La función renal. La inflamación del riñón es rara, no avisa y puede aparecer años después de empezar.' },
    { objetivo: 3, pregunta: '¿Por qué la budesonida tiene menos efectos en el resto del cuerpo?', respuesta: 'Porque el hígado destruye hasta el noventa por ciento de lo que se absorbe antes de que circule.' },
    { objetivo: 4, pregunta: '¿Qué tres situaciones, según la guía británica, piden pasar a otra terapia en colitis?', respuesta: 'Mala respuesta en dos semanas de corticoide oral, recaída al bajar la dosis y ciclos que se repiten.' },
  ],
  resumen: [
    'La mesalazina trabaja por contacto. La cubierta la lleva hasta el colon, así que se traga entera, y la forma rectal cubre lo más bajo.',
    'Se toma también cuando no hay síntomas. Y pide control del riñón, aunque la persona se sienta perfecta.',
    'La budesonida actúa cerca y el hígado la destruye. La prednisona es más potente y se nota en todo el cuerpo.',
    'Los corticoides son para apagar un brote. Ciclos repetidos o recaídas al bajarlos piden otro tratamiento, y nunca se suspenden de golpe.',
  ],
  referencias: [DEISSLER, ASAIND, BSGCU, RINON, ASAMANT, EMBARAZO, MIKAMI, MOSS, BSGCROHN, CORE1, BUDCROHN, MAYORES, SUPRARRENAL],
  keywords: ['mesalazina', 'sulfasalazina', 'budesonida', 'prednisona', 'colitis ulcerosa', 'nefritis intersticial', 'insuficiencia suprarrenal'],
};
