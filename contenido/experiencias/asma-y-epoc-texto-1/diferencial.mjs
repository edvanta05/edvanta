/**
 * Floresmiro y las demás personas de los ejercicios son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed y PubMed Central:
 *   texto completo, leído casi todo: resumen ejecutivo de GINA 2026 (Reddel), revisión
 *     de superposición (Mekov 2021), diagnósticos errados de EPOC (Patel 2024).
 *   leídos en sus partes clave: GOLD 2026 (Cazzola), GOLD 2023 (Agustí), insuficiencia
 *     cardíaca y EPOC (Cuthbert 2022).
 * Solo resumen: diagnósticos concurrentes en el Reino Unido (Nissen 2018) y corticoide
 * inhalado en mayores de 66 años (Kendzerska 2019).
 *
 * Donde las fuentes no coinciden:
 *   - Superposición: el consenso de 2016 fija criterios mayores y menores (los trae
 *     Mekov); GOLD dejó de usar el término en 2020 y GINA 2026 dice «asma más EPOC»,
 *     como descripción y no como enfermedad. La clase sigue a GINA 2026.
 *   - Si la obstrucción desaparece con el broncodilatador: GOLD 2023 dice que no es
 *     compatible con EPOC; GOLD 2026 la llama persona en riesgo y pide seguimiento.
 *   - Mejoría de 12 % y 200 mL: GINA la usa para confirmar asma en alguien con síntomas
 *     variables; GOLD no la usa para separar asma de EPOC. La clase explica por qué las
 *     dos cosas pueden ser ciertas.
 *
 * Cálculos propios: 15 cigarrillos al día × 30 años ÷ 20 = 22,5 paquetes-año.
 * 1,90 a 2,25 L = +350 mL, 18,4 %. 2,25 ÷ 3,70 = 0,61. 10 × 24 ÷ 20 = 12.
 */
import { GINA26, GOLD26, GOLD23, PATEL, NISSEN, CUTHBERT, MEKOV, KENDZERSKA } from './fuentes.mjs';

export default {
  titulo: 'Diagnóstico diferencial entre asma y EPOC y superposición de rasgos',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. En las clases anteriores pusimos el asma en una orilla y la EPOC en la otra. Hoy nos subimos a una chalupa y vamos al sitio donde los dos ríos se juntan. Allá las etiquetas confunden, y una fórmula que se ve impecable puede tener un hueco peligroso.' },
  objetivo: 'El objetivo de esta clase es que uses la historia para separar asma, EPOC y otras causas de ahogo, y que nunca dejes pasar a una persona con asma sin corticoide inhalado.',
  gancho: {
    titulo: 'La fórmula no tenía ningún error',
    texto: 'Floresmiro tiene cincuenta y nueve años y ha manejado chalupa en Magangué desde los veinte. Fumó treinta. Hace un año le dijeron EPOC y le formularon un inhalador con dos broncodilatadores de acción larga. La dosis está bien. La marca está bien. Lo usa todos los días. Y aun así lleva tres noches en urgencias desde junio. Mientras buscas la caja, suelta una frase como quien habla del clima. «Esto es de familia. A mí de pelado me hospitalizaban por asma».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica conversa en una mesa con un hombre mayor y toma nota.',
      pie: 'La pregunta «¿cómo respiraba usted de niño?» no está en la fórmula ni en la caja. Solo aparece cuando alguien se sienta a conversar.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/bronquiectasias-en-un-hombre-de-cali.webp', ancho: 749, alto: 422,
      alt: 'Tomografía de tórax con bronquios anchos y de paredes gruesas, que se ven como anillos.',
      pie: 'Tomografía de un hombre de treinta y siete años, de Cali, con neumonías repetidas desde los dieciocho. Los anillos son bronquios que se ensancharon y ya no se vacían de flema: se llaman bronquiectasias. Tenía una falla de sus defensas. También dan tos, flema y silbido, y se pueden confundir con asma o con EPOC.',
      credito: { fuente: 'Zea-Vera AF, Agudelo-Rojas OL. Colomb Med (Cali). 2015;46(1):47–50, figura 1', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4437287/', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cuerpo-extrano-en-la-traquea-crisis-de-asma.webp', ancho: 739, alto: 482,
      alt: 'Seis imágenes de una cámara dentro de las vías respiratorias: se ve un tubo de plástico en la tráquea y luego el tubo ya extraído.',
      pie: 'Un hombre de cuarenta y nueve años, con asma de verdad, llegó a un hospital de Cali con una crisis que no cedía. La cámara encontró un tubo de plástico de doce centímetros dentro de la tráquea. Está en las imágenes de la parte alta; en la última ya está afuera. Pudo entrar durante la atención de urgencias. Tener un diagnóstico cierto no impide que haya otra causa encima.',
      credito: { fuente: 'Fernandez-Trujillo L, López-Castilla V, Morales EI, et al. Ann Med Surg (Lond). 2020;56:1–4, figura 2', url: 'https://doi.org/10.1016/j.amsu.2020.05.026', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si pruebas el agua de un río después de que se le juntó otro, ¿podrías decir cuál parte vino de cuál?',
      respuesta: 'No. Tendrías que subir por la orilla hasta donde venían separados. Con dos enfermedades del bronquio pasa igual: la respuesta está en lo que ocurrió antes.',
    },
    {
      pregunta: '¿Qué medicamento no puede faltar en ninguna persona con asma?',
      respuesta: 'El corticoide inhalado. Guárdalo: hoy vas a ver qué pasa cuando otra etiqueta lo borra de la fórmula.',
    },
  ],
  objetivos: [
    'Diferenciar asma de EPOC con la edad de inicio, el patrón de los síntomas y las exposiciones.',
    'Explicar qué aporta la espirometría y por qué la reversibilidad no las separa.',
    'Reconocer otras causas de ahogo que se confunden con ellas.',
    'Identificar a quien tiene rasgos de las dos y verificar que reciba corticoide inhalado.',
  ],
  conceptos: [
    { icono: 'Split', termino: 'Asma más EPOC', definicion: 'Forma de describir a quien tiene obstrucción persistente y rasgos de las dos. No es una enfermedad aparte ni un síndrome [1].' },
    { icono: 'Calculator', termino: 'Paquetes-año', definicion: 'Cigarrillos al día por años de fumar, dividido entre 20. Diez o más es una de las marcas que se usan para sospechar rasgos de EPOC en alguien con asma [2].' },
    { icono: 'RefreshCw', termino: 'Obstrucción que desaparece', definicion: 'Relación que vuelve a lo normal después del broncodilatador. No es compatible con EPOC [3].' },
    { icono: 'Activity', termino: 'Péptido natriurético', definicion: 'Examen de sangre que sube cuando el corazón está exigido. Si sale normal, la insuficiencia cardíaca es muy improbable [4].' },
  ],
  mapa: {
    centro: '¿Qué ahoga?',
    ramas: [
      { titulo: 'Hacia el asma', icono: 'Waves', nodos: ['Desde niño o joven', 'Va y viene', 'Rinitis, alergia, familia'] },
      { titulo: 'Hacia la EPOC', icono: 'Wind', nodos: ['Desde los 40', 'Avanza y no se va', 'Humo por años'] },
      { titulo: 'Las dos', icono: 'Split', nodos: ['Obstrucción fija', 'Asma en la historia', 'Siempre con corticoide inhalado'] },
      { titulo: 'Ninguna de las dos', icono: 'Search', nodos: ['Corazón', 'Bronquiectasias', 'Tuberculosis', 'Algo que tapa'] },
      { titulo: 'En la farmacia', icono: 'ClipboardCheck', nodos: ['Preguntar por la infancia', 'Revisar si hay corticoide', 'Avisar el mismo día'] },
    ],
  },
  secciones: [
    {
      titulo: 'Subir por la orilla',
      parrafos: [
        'Cerca de Magangué, el Cauca le entrega sus aguas al Magdalena. Unos kilómetros después ya no hay dos ríos. Hay uno, ancho y café. Si quieres saber qué trajo cada uno, no te sirve mirar el agua que pasa frente al puerto. Hay que subir.',
        'Con el asma y la EPOC pasa igual cuando la persona ronda los sesenta. Las dos ahogan, silban y hacen toser. Las dos muestran una espirometría obstruida. Vistas desde el puerto, son la misma agua.',
        '¿Y entonces cómo se separan? Contando la historia hacia atrás. **¿Cuándo empezó? ¿Había días buenos? ¿Qué humo respiró?** El asma suele empezar temprano, cambia de un día a otro y se dispara con cosas concretas. La EPOC aparece después de los cuarenta, con humo de por medio, y avanza sin devolverse [3,5].',
        'No es una regla de hierro. Hay asma que empieza a los cincuenta. Hay gente que fuma y además tiene asma. Pero ninguna máquina reemplaza esas tres preguntas, y se hacen en dos minutos.',
      ],
    },
    {
      titulo: 'Las etiquetas también se heredan',
      parrafos: [
        '¿Qué tan seguido se equivoca uno? En el Reino Unido revisaron a casi mil quinientas personas que llevaban el rótulo de EPOC. **Una de cada siete no la tenía** [6]. La causa más común no fue la falta de examen. Fue leerlo mal. De quienes tenían estudios para revisar, cuatro de cada diez eran asma.',
        'Hay un detalle en ese trabajo que vale por toda la clase. A los médicos les costaba quitar un diagnóstico viejo, aunque dudaran de él. La etiqueta estaba ahí desde hacía años, alguien la habría puesto por algo, y se renovaba la fórmula.',
        'El error también va en la otra dirección: se acumulan los nombres. En otro estudio, más de la mitad de las personas con EPOC tenían además un código de asma en su historia. Al revisar los casos, el asma actual era probable apenas en uno de cada siete [7].',
        'Piensa en lo que eso significa cuando lees «EPOC» en una fórmula. Es la opinión de alguien en una fecha. Casi siempre acierta. Tú no vas a cambiarla, pero tampoco tienes que tratarla como un apellido.',
      ],
    },
    {
      titulo: 'Lo que el aparato no puede decidir',
      parrafos: [
        'Uno quisiera que la espirometría resolviera el asunto. Si sube con el broncodilatador, asma. Si no sube, EPOC. Suena bien y es falso. Una mejoría de doce por ciento y doscientos mililitros aparece en casi una de cada cinco personas con asma. Y aparece en una proporción parecida de personas con EPOC [5].',
        'Un momento. ¿No dijimos que esa mejoría confirma el asma? Sí, en alguien joven, con síntomas que van y vienen y sin otra explicación. Ahí la pregunta era si el flujo cambia. Aquí la pregunta es cuál de dos enfermedades lo tapó, y para eso no sirve. **El mismo número responde bien una pregunta y mal la otra.**',
        'Lo que sí ayuda es el extremo. Si después del broncodilatador la relación vuelve a ser normal, no se puede confirmar una EPOC [3]. Si en alguien con asma la obstrucción sigue ahí después del medicamento, ya hay algo fijo. Pero ojo: puede ser asma vieja que dejó cicatriz, sin humo ni EPOC.',
        '¿Y los eosinófilos? Altos, sugieren que el corticoide puede servir. No ponen nombre. El aparato dice cuánto y si persiste. El porqué lo sigue contando la persona.',
      ],
    },
    {
      titulo: 'Otros que ahogan igual',
      parrafos: [
        'Antes de escoger entre dos, revisa que no sea un tercero. El más importante es el corazón. Cuando no bombea bien, los pulmones se cargan de líquido y la persona se ahoga al caminar y al acostarse. Ese líquido puede incluso dañar la espirometría, y hacerla parecer obstruida hasta que se trata [4].',
        'Además van juntos: entre cinco y veinte de cada cien personas con EPOC tienen también insuficiencia cardíaca [4]. La historia sola casi nunca los separa. El examen de péptido natriurético sí ayuda, sobre todo cuando sale normal.',
        'Luego están las bronquiectasias, bronquios ensanchados que se llenan de flema. La tuberculosis, que en nuestro medio hay que pensar siempre que la tos venga con fiebre, sudor nocturno o pérdida de peso. Y lo que tapa el paso: un tumor, un objeto.',
        'No tienes que diagnosticar ninguno. Tienes que notar lo que no calza. Piernas hinchadas, sangre en la flema, kilos que se van sin dieta, dormir con tres almohadas. Una sola de esas cosas basta para que la persona no salga solo con su inhalador.',
      ],
    },
    {
      titulo: 'Cuando son las dos',
      parrafos: [
        'Hay personas en las que ninguna orilla alcanza. Tuvieron asma, respiraron humo por décadas, y hoy tienen una obstrucción que no se va. Durante años se le buscó nombre. Se llamó síndrome de superposición, y cada grupo puso sus requisitos. Con unos, la tenía el tres por ciento de la gente con EPOC. Con otros, la mitad [2].',
        'Cuando la cuenta cambia tanto según quién cuente, el problema es la definición. GOLD dejó de usar ese nombre. GINA habla hoy de asma más EPOC, y aclara que es una descripción, no una enfermedad nueva [1].',
        'Pero hay algo en lo que no se duda, y es la razón de esta clase. Estas personas tienen más síntomas y más crisis. Y quienes reciben broncodilatadores de acción larga sin corticoide **mueren más y se hospitalizan más** [1]. Un broncodilatador largo, solo, esconde los síntomas mientras la inflamación del asma sigue. Por eso la recomendación no tiene matices: si hay asma en la historia, el corticoide inhalado va siempre.',
        'Un estudio canadiense con más de doscientas mil personas de sesenta y seis años o más apunta en la misma dirección. El corticoide inhalado se asoció a menos hospitalizaciones en quienes tenían asma, con EPOC o sin ella. En quienes solo tenían EPOC casi no cambió nada [8].',
        'No es un ensayo, y a estas personas casi siempre las dejan fuera de los ensayos. Es lo mejor que hay. Y cuando la duda es entre un hongo en la boca y una muerte por asma, la balanza está clara.',
      ],
    },
    {
      titulo: 'La frase que cambió la fórmula',
      parrafos: [
        'Vuelve al mostrador. Tienes la caja en la mano: dos broncodilatadores de acción larga y ningún corticoide. Para una EPOC sola es un buen tratamiento. Para alguien con asma, le falta justo la pieza que lo protege [1].',
        'Subes por la orilla con él. «¿Hasta cuándo le duró el asma?». «A los catorce se me quitó. Pero con el invierno siempre volvía un poquito». «¿Y cuánto fumaba?». Quince al día, treinta años. Son más de veintidós paquetes-año. En el celular tiene la espirometría: obstrucción que persiste después del medicamento, y aun así una mejoría de trescientos cincuenta mililitros. Los dos ríos, completos.',
        '¿Le quitas el inhalador? No. Suspenderlo de golpe lo dejaría peor. ¿Le agregas tú un corticoide? Tampoco. Llamas ese mismo día a quien lo formuló y dices lo que sabes en tres frases. Asma en la niñez con hospitalizaciones. Tres visitas a urgencias en seis meses. Broncodilatadores de acción larga sin corticoide inhalado.',
        'La médica no lo sabía. Nadie se lo había preguntado y él no pensó que importara. Le cambió el inhalador por uno que trae también corticoide. Tú le enseñaste a usarlo y a enjuagarse la boca después de cada dosis. En diciembre volvió por la caja del mes, sin urgencias de por medio. «Entonces, ¿tengo asma o tengo lo otro?», preguntó. «Un poco de las dos», le dijiste. «Y ya tiene lo que necesitan las dos».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Tres preguntas que suben por la orilla',
      alt: 'Tabla que compara asma, EPOC y las dos juntas según edad de inicio, patrón, exposiciones, antecedentes y espirometría.',
      columnas: ['Pregunta', 'Más de asma', 'Más de EPOC', 'Rasgos de las dos'],
      filas: [
        ['¿Cuándo empezó?', 'Niñez o juventud, aunque puede ser después', 'Después de los 40', 'Asma antes de los 40 y ahogo fijo después'],
        ['¿Hay días buenos?', 'Sí, y empeora de noche o con disparadores', 'Pocos; avanza despacio', 'Un fondo que no se va, con subidas'],
        ['¿Qué humo respiró?', 'Puede que ninguno', 'Tabaco, leña o trabajo por años', '10 paquetes-año o el equivalente en leña'],
        ['¿Hay alergia o rinitis?', 'Frecuente', 'Como en cualquiera', 'Frecuente'],
        ['¿Persiste la obstrucción?', 'Por lo general no', 'Siempre', 'Siempre'],
      ],
      nota: 'Ninguna fila decide sola. La última columna recoge los rasgos del consenso de 2016; no es un puntaje.',
      fuente: 'Mekov et al., 2021 [2]; Agustí et al., 2023 [3]; Reddel et al., 2026 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Por qué se diagnosticó EPOC a quien no la tenía',
      alt: 'Gráfico de barras: 59 por ciento por leer mal la espirometría, 18 por no hacerla, 17 por interpretar mal la historia y 5 por una prueba de mala calidad.',
      eje: 'Porcentaje de los 206 diagnósticos errados',
      barras: [
        { etiqueta: 'Espirometría mal leída', valor: 59, rotulo: '59 %', tono: 'alto' },
        { etiqueta: 'Sin espirometría', valor: 18, rotulo: '18 %', tono: 'alerta' },
        { etiqueta: 'Historia mal interpretada', valor: 17, rotulo: '17 %', tono: 'alerta' },
        { etiqueta: 'Prueba de mala calidad', valor: 5, rotulo: '5 %', tono: 'normal' },
      ],
      nota: 'Reino Unido, 1.458 personas con rótulo de EPOC. No sabemos cuál sería la proporción en Colombia.',
      fuente: 'Patel et al., 2024 [6].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Lo que no calza y a dónde apunta',
      alt: 'Esquema: cuatro pistas que no son de asma ni de EPOC y la causa que hay que descartar.',
      origen: 'Una persona que se ahoga y silba',
      nodos: [
        { icono: 'Activity', titulo: 'Se hincha y duerme sentada', efecto: 'Pensar en el corazón', texto: 'Péptido natriurético y ecocardiograma, si está alto.', tono: 'alto' },
        { icono: 'Droplets', titulo: 'Flema abundante de años', efecto: 'Pensar en bronquiectasias', texto: 'Se ven en la tomografía.', tono: 'alerta' },
        { icono: 'Bug', titulo: 'Fiebre, sudor nocturno, pérdida de peso', efecto: 'Pensar en tuberculosis', texto: 'Se busca en la flema. No se le pide que sople antes.', tono: 'alto' },
        { icono: 'AlertTriangle', titulo: 'Sangre en la flema o kilos perdidos', efecto: 'Pensar en un tumor', texto: 'Remisión pronta y una imagen del tórax.', tono: 'alto' },
      ],
      resultado: 'Una sola pista basta para remitir. Pueden existir junto con el asma o la EPOC.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Llega una fórmula con broncodilatadores de acción larga',
      alt: 'Flujo: si la fórmula ya trae corticoide se revisa la técnica; si no lo trae, se pregunta por asma en cualquier edad, y si la hay se llama al médico el mismo día.',
      preguntas: [
        { pregunta: '¿Trae también un corticoide inhalado?', respuestas: [
          { cuando: 'Sí', hacer: 'Revisa técnica, enjuague y uso diario.', tono: 'bien' },
          { cuando: 'No', hacer: 'Pregunta por el asma.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: '¿Tuvo asma alguna vez, o se la sospecharon?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama hoy a quien formuló. No le digas que lo suspenda.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira cómo son los síntomas.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿El ahogo va y viene, despierta de noche o hay rinitis?', respuestas: [
          { cuando: 'Sí', hacer: 'Remite con esos datos para revisar el diagnóstico.', tono: 'alerta' },
          { cuando: 'No', hacer: 'En una EPOC sola, esa fórmula es adecuada.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con las referencias 1 y 5.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Asma en la historia, corticoide en la fórmula',
      texto: 'Si hubo asma y la fórmula trae broncodilatadores de acción larga sin corticoide inhalado, avisa el mismo día. No importa cuántos años lleve el rótulo de EPOC.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer de 66 años fumó cuarenta y tiene obstrucción persistente. Su VEF1 subió 14 % y 230 mL. Nunca tuvo asma y su ahogo avanza sin días buenos. ¿Qué dice esa mejoría?',
      opciones: [
        { texto: 'Que en realidad tiene asma y hay que cambiar el rótulo', correcta: false, retro: 'En la EPOC esa mejoría también se ve, más o menos en una de cada cinco personas. Nada en su historia habla de asma.' },
        { texto: 'Que mejora con el medicamento, sin cambiar el diagnóstico', correcta: true, retro: 'Bien. El número dice que responde. La historia sigue contando una EPOC.' },
        { texto: 'Que el examen quedó mal hecho y no se puede utilizar', correcta: false, retro: 'No hay nada raro en ese resultado. Lo raro sería esperar que la EPOC nunca mejorara.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿En cuál de estas personas es urgente avisar que falta el corticoide inhalado?',
      opciones: [
        { texto: 'EPOC por leña, sin asma, con dos broncodilatadores largos', correcta: false, retro: 'Ese es un tratamiento inicial adecuado para una EPOC sin rasgos de asma.' },
        { texto: 'EPOC por tabaco, sin asma, que solo usa uno de rescate', correcta: false, retro: 'Le falta el broncodilatador de acción larga y hay que remitirlo. Pero lo que falta no es el corticoide.' },
        { texto: 'EPOC con asma en la juventud y dos broncodilatadores largos', correcta: true, retro: 'Exacto. Es la combinación peligrosa: broncodilatadores de acción larga sin corticoide en alguien con historia de asma.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Cuando el que ahoga es el corazón',
      texto: 'Compara las pistas con un caso de insuficiencia cardíaca.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/insuficiencia-cardiaca',
    },
    {
      titulo: 'Entrena el ojo para lo que falta',
      texto: 'Preguntas de atención farmacéutica: detectar, preguntar y remitir.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una peluquera, un rótulo y tres pistas',
    enunciado: 'Una peluquera de 52 años trae una fórmula para EPOC. Nunca fumó ni cocinó con leña. Silba desde hace seis años, sobre todo los días de tinturas, y en vacaciones se le quita. Su espirometría dice: relación de 0,66 antes del broncodilatador y 0,76 después. ¿Calza el rótulo?',
    pasos: [
      { titulo: 'Busca la exposición', accion: 'Ni tabaco ni leña. Trabaja con químicos.', porque: 'La EPOC necesita una exposición que la explique. Aquí hay una distinta: la del trabajo.' },
      { titulo: 'Busca el patrón', accion: 'Va y viene. Mejora en vacaciones.', porque: 'La EPOC no descansa cuando uno descansa. Eso suena a asma.' },
      { titulo: 'Mira la relación después del medicamento', accion: 'Pasa de 0,66 a 0,76. Vuelve a lo normal; conviene repetirla otro día.', porque: 'Una obstrucción que desaparece con el broncodilatador no es compatible con EPOC [3].' },
      { titulo: 'Mira qué le formularon', accion: 'Un broncodilatador de acción larga, sin corticoide.', porque: 'Si es asma, ese tratamiento la deja en riesgo [1].' },
      { titulo: 'Comunica sin sentenciar', accion: '«Mejora en vacaciones y la relación se normalizó. ¿Podría ser asma por el trabajo?».', porque: 'Das los dos hechos y una pregunta. Decide quien la atiende.' },
    ],
    conclusion: 'El rótulo no calza con la historia ni con el examen. Se avisa el mismo día, porque lo que falta en la fórmula es el corticoide inhalado.',
  },
  practica: {
    titulo: 'Tres ahogos en una mañana', objetivo: [1, 3],
    enunciado: 'Llegan tres personas. Uno: 24 años, silba al trapear y al reírse, con rinitis desde niña. Dos: 69 años, fumó un paquete diario por cuarenta años; el ahogo empezó hace ocho y cada año camina menos. Tres: 72 años, con hipertensión, se ahoga al acostarse, duerme con tres almohadas y en la tarde no le entran los zapatos.',
    preguntas: [
      '¿Hacia dónde apunta cada historia?',
      '¿Cuál no debería irse a la casa con un simple «pida cita»?',
      '¿Qué dato le falta a la segunda?',
    ],
    pistas: [
      'Usa las tres preguntas: cuándo empezó, si hay días buenos y qué humo hubo.',
      'Hay una en la que los pulmones quizás no son el problema.',
      'Piensa en la niñez.',
    ],
    solucion: [
      'La primera, al asma. La segunda, a la EPOC. La tercera, al corazón: ahogo al acostarse e hinchazón que aumenta en el día.',
      'La tercera. Necesita valoración ese mismo día. Si se ahoga en reposo, urgencias.',
      'Si tuvo asma. Son cuarenta paquetes-año, así que la EPOC es probable, pero un asma en la historia obligaría a incluir corticoide inhalado [1].',
    ],
  },
  caso: {
    titulo: 'La fórmula del fin de semana', objetivo: 4,
    contexto: 'Un pintor de 64 años, exfumador, sale del hospital el viernes en la tarde con un inhalador de dos broncodilatadores de acción larga. El resumen dice «EPOC. Antecedente: asma desde los nueve años». Respira bien. El consultorio ya cerró.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se lo entrego y le escribo al médico para el lunes en la mañana', correcta: false, retro: 'El riesgo es de hoy. El hospital que lo dio de alta tiene un médico de turno: se puede llamar ahora.' },
      { texto: 'Llamo hoy al hospital, cuento lo del asma y pido que revisen', correcta: true, retro: 'Correcto. El dato está en el mismo resumen y nadie lo cruzó con la fórmula. Mientras responden, no se va sin tratamiento ni sin saber qué hacer si se ahoga.' },
      { texto: 'No se lo entrego y le digo que sin corticoide es peligroso', correcta: false, retro: 'Lo dejas sin broncodilatador el primer fin de semana tras un alta, y asustado. El problema se arregla hablando con quien formuló.' },
    ],
  },
  errores: [
    { error: 'Separar asma de EPOC por la respuesta al broncodilatador.', correccion: 'La mejoría aparece con una frecuencia parecida en las dos [5]. La historia pesa más.' },
    { error: 'Creer que el asma «se quita» y ya no importa.', correccion: 'Un asma de la niñez cambia el tratamiento de una EPOC a los sesenta. Se pregunta siempre.' },
    { error: 'Pedirle a la persona que suspenda el broncodilatador porque falta el corticoide.', correccion: 'Se avisa para que completen el tratamiento. Suspenderlo puede causar una crisis.' },
    { error: 'Explicar toda hinchazón y todo ahogo con la EPOC.', correccion: 'De 5 a 20 de cada 100 personas con EPOC tienen también insuficiencia cardíaca [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres preguntas para separar asma de EPOC?', respuesta: '¿Cuándo empezó? ¿Hay días buenos? ¿Qué humo respiró?' },
    { objetivo: 1, pregunta: 'Diez cigarrillos al día durante 24 años. ¿Cuántos paquetes-año son?', respuesta: 'Doce: 10 × 24 ÷ 20.' },
    { objetivo: 2, pregunta: '¿Qué significa que la relación se normalice después del broncodilatador?', respuesta: 'Que no se puede confirmar una EPOC. Hay que pensar en asma y hacer seguimiento.' },
    { objetivo: 3, pregunta: '¿Qué examen de sangre ayuda a descartar insuficiencia cardíaca?', respuesta: 'El péptido natriurético. Si sale normal, es muy improbable.' },
    { objetivo: 4, pregunta: '¿Qué riesgo hay en dar broncodilatadores de acción larga sin corticoide a quien tiene asma y EPOC?', respuesta: 'Más hospitalizaciones y más muertes. El corticoide inhalado va siempre.' },
  ],
  resumen: [
    'Cuándo empezó, si hay días buenos y qué humo hubo: tres preguntas valen más que un porcentaje de mejoría.',
    'La respuesta al broncodilatador no separa asma de EPOC. Una obstrucción que desaparece sí aleja la EPOC.',
    'Un rótulo de EPOC puede estar equivocado o incompleto. Se revisa, no se hereda.',
    'Hinchazón, sangre, fiebre o pérdida de peso apuntan a otra causa y piden remisión.',
    'Asma en la historia, corticoide inhalado en la fórmula. Si falta, se avisa hoy.',
  ],
  referencias: [GINA26, MEKOV, GOLD23, CUTHBERT, GOLD26, PATEL, NISSEN, KENDZERSKA],
  keywords: ['diagnóstico diferencial', 'asma', 'EPOC', 'superposición asma EPOC', 'ACO', 'reversibilidad', 'insuficiencia cardíaca', 'bronquiectasias', 'corticoide inhalado', 'GINA 2026'],
};
