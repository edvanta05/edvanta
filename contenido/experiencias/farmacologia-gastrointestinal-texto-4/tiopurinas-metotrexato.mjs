/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guía CPIC de tiopurinas (actualización 2025), Turbayne y
 *     Sparrow 2022 (azatioprina con alopurinol), guía AGA de Crohn (2025) y de
 *     colitis (2024), resúmenes de la guía BSG 2025, Chen 2025 (enfermedad
 *     renal), Sousa 2024 (reproducción), Faye 2026 y el caso de Surapaneni 2024;
 *   resumen: Lemaitre 2017 (linfoma) y Feagan 1995 (metotrexato).
 *
 * Divergencias que se muestran: tiopurina sola para mantener el Crohn (la AGA la
 * sugiere; la BSG ya no); dosis con alopurinol del 25 al 33 % (Turbayne) o del
 * 25 % (Chen); suspensión del metotrexato antes de un embarazo, 3 meses (BSG) o
 * de 3 a 6 (Sousa).
 *
 * El paciente de las fotos de boca y médula tenía psoriasis y enfermedad renal,
 * no enfermedad inflamatoria intestinal; se dice en los pies.
 *
 * Cálculos propios: 125 mg ÷ 56 kg = 2,2 mg/kg; 2 mg/kg × 70 kg = 140 mg;
 * 30 a 80 % de 140 = 42 a 112 mg; 25 % de 150 = 37,5 mg y 33 % = 49,5 mg.
 */
import { AGACU, AGACROHN, BSGCROHN, CPIC, TURBAYNE, RINON, LINFOMA, MAYORES, MTX, MTXTOX, BSGCU, EMBARAZO } from './fuentes.mjs';

export default {
  titulo: 'Tiopurinas y TPMT; metotrexato',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy hablamos de medicamentos viejos, baratos y útiles, que exigen algo a cambio: mirar la sangre de quien los toma. En esta clase un examen pedido a tiempo vale más que cualquier consejo.' },
  objetivo: 'El objetivo de esta clase es que sepas por qué la misma dosis de azatioprina le sirve a una persona y le apaga la médula a otra, y que puedas acompañar un tratamiento con metotrexato sin que la palabra «semanal» se pierda en el camino.',
  gancho: {
    titulo: 'La nota que no salió',
    texto: 'En la casa de la cultura de Sincelejo la banda repite el mismo porro por tercera vez. El clarinete entra tarde, y luego no entra. Dayana baja el instrumento y se toca el labio por dentro. Tiene llagas desde el martes. No puede apretar la boquilla y desde anoche le tiembla el cuerpo de frío. Hace veinticuatro días empezó azatioprina para la enfermedad de Crohn. Sale del ensayo, entra a tu farmacia y pide un enjuague para la boca y algo para la fiebre. En el bolso lleva una orden de laboratorio doblada en cuatro. Era para la segunda semana.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un químico farmacéutico muestra un frasco a un equipo de farmacia que lo escucha alrededor de un mostrador.',
      pie: 'Todo el equipo debería saber qué preguntarle a quien toma azatioprina o metotrexato.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/ulceras-en-la-boca-por-metotrexato.webp', ancho: 750, alto: 563,
      alt: 'Interior de una mejilla con llagas amplias, de fondo claro y borde rojo.',
      pie: 'Llagas en la boca de un hombre de más de cuarenta años intoxicado con metotrexato. Lo tomaba por psoriasis, no por una enfermedad intestinal, y sus riñones eliminaban mal. Había suspendido el medicamento, lo reinició por error con una dosis mayor y dos semanas después llegó así. Una llaga aislada tiene muchas causas; varias, con fiebre y este antecedente, piden un hemograma.',
      credito: { fuente: 'Surapaneni D, Dasi SC, Sam N, et al. Cureus. 2024;16(8):e66222, figura 1', url: 'https://doi.org/10.7759/cureus.66222', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/medula-osea-vacia-por-metotrexato.webp', ancho: 750, alto: 481,
      alt: 'Médula ósea al microscopio: grandes espacios blancos de grasa y muy pocas células teñidas de morado.',
      pie: 'La médula ósea del mismo hombre. Lo blanco es grasa. Las células que fabrican la sangre, en morado, casi han desaparecido. Se recuperó con transfusiones, ácido folínico y factores de crecimiento.',
      credito: { fuente: 'Surapaneni D, Dasi SC, Sam N, et al. Cureus. 2024;16(8):e66222, figura 4', url: 'https://doi.org/10.7759/cureus.66222', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/neumonitis-por-metotrexato.webp', ancho: 707, alto: 472,
      alt: 'Corte de tomografía del tórax con los pulmones cubiertos por un velo gris; quedan zonas negras de pulmón sano.',
      pie: 'Inflamación de los pulmones por metotrexato en una persona con artritis reumatoide. El velo gris es pulmón inflamado y lo negro, pulmón libre. La imagen sola no distingue esto de una infección. Por eso una tos seca con falta de aire se consulta pronto.',
      credito: { fuente: 'Dawson JK, Quah E, Earnshaw B, et al. Rheumatol Int. 2021;41(6):1055–64, figura 1', url: 'https://doi.org/10.1007/s00296-020-04773-4', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué un medicamento que se receta por kilos de peso puede resultar demasiado para alguien, aunque la cuenta esté bien?',
      respuesta: 'Porque la dosis entra según el peso, pero sale según las enzimas. Si una enzima trabaja poco, el medicamento activo se acumula aunque el cálculo sea correcto.',
    },
    {
      pregunta: '¿Qué puede pasar si una persona con gota y azatioprina toma alopurinol en la dosis de siempre?',
      respuesta: 'El alopurinol cierra una de las vías por donde se elimina la azatioprina. El metabolito activo sube y puede bajar los glóbulos blancos.',
    },
  ],
  objetivos: [
    'Explicar qué hacen TPMT y NUDT15 y cómo cambian la dosis inicial de una tiopurina.',
    'Reconocer los signos de daño de la médula ósea y saber qué control los detecta a tiempo.',
    'Resolver la interacción entre alopurinol y azatioprina antes de que cause daño.',
    'Acompañar el uso semanal de metotrexato, con ácido fólico y un plan claro frente al embarazo.',
    'Ubicar cuándo se usan estos medicamentos solos y cuándo acompañan a un biológico.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'Tiopurinas', definicion: 'La azatioprina y la mercaptopurina. Frenan la multiplicación de los linfocitos. La primera se convierte en la segunda.' },
    { icono: 'Split', termino: 'TPMT', definicion: 'Una enzima que desvía parte del medicamento. Si trabaja poco, sobra metabolito activo y la médula sufre.' },
    { icono: 'Fingerprint', termino: 'NUDT15', definicion: 'Otra enzima, que desarma el metabolito ya activado. Sus variantes son frecuentes en personas con ascendencia indígena americana o asiática.' },
    { icono: 'Droplet', termino: 'Leucopenia', definicion: 'Pocos glóbulos blancos en la sangre. La persona queda expuesta a infecciones y a veces el primer aviso es la fiebre.' },
    { icono: 'CalendarClock', termino: 'Metotrexato semanal', definicion: 'Un antagonista del folato que se usa un solo día por semana. Tomarlo a diario puede ser mortal.' },
    { icono: 'Leaf', termino: 'Ácido fólico', definicion: 'La vitamina que acompaña al metotrexato para reducir las molestias causadas por la falta de folato.' },
  ],
  mapa: {
    centro: 'Defensas frenadas con vigilancia',
    ramas: [
      { titulo: 'Antes de empezar', icono: 'Fingerprint', nodos: ['TPMT y, si se puede, NUDT15', 'Hemograma y pruebas hepáticas', 'Otros medicamentos: alopurinol'] },
      { titulo: 'Azatioprina', icono: 'Pill', nodos: ['Tarda meses', 'Mantiene; no apaga brotes', 'Acompaña al infliximab'] },
      { titulo: 'Metotrexato', icono: 'CalendarClock', nodos: ['Un día fijo por semana', 'Inyectado en Crohn', 'Prohibido en el embarazo'] },
      { titulo: 'Señales de alarma', icono: 'AlertTriangle', nodos: ['Fiebre', 'Llagas en la boca', 'Moretones, tos seca, dolor fuerte'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un medicamento sin prisa',
      parrafos: [
        'La azatioprina no actúa tal como se traga. El cuerpo la convierte en mercaptopurina y, después de varios pasos, en unas moléculas que se parecen a las piezas del ADN. Los linfocitos las usan por error y dejan de multiplicarse. Eso calma la inflamación. Pero toma tiempo. En los estudios de colitis, muchos de los resultados se midieron a los seis meses o más [1].',
        'De ahí sale la primera regla. **La azatioprina no apaga un brote.** Las guías no la recomiendan sola para inducir la remisión [1,2]. Quien la empieza suele venir con otro tratamiento que hace el trabajo rápido mientras ella llega.',
        'Dayana lo sabía a medias. Le dijeron que «se demoraba». No le dijeron que el daño, si aparecía, no iba a esperar tanto.',
        '¿Para qué sirve, entonces? Para mantener. Y aquí las guías se separan. En Crohn moderado a grave, la estadounidense la sugiere sola para mantener la remisión, con certeza baja [2]. La británica dejó de sugerirla sola en 2025 y prefiere las terapias avanzadas desde temprano [3]. Las dos le reconocen otro oficio: acompañar al infliximab. De eso hablamos en la clase siguiente.',
        'No hay que despreciarla por antigua. Es oral, cuesta poco y puede sostener una remisión durante años donde los recursos son limitados [1].',
      ],
    },
    {
      titulo: 'La misma dosis, dos personas',
      parrafos: [
        'Imagina un lavaplatos con la llave abierta. El agua que entra es la dosis. El desagüe son las enzimas. Mientras el desagüe trabaje, el nivel se mantiene. Si está tapado, la misma llave inunda la cocina.',
        'Las tiopurinas tienen varios desagües. TPMT desvía una parte por un camino lateral. NUDT15 desarma lo que ya se activó. Cuando uno de los dos trabaja poco, el metabolito activo se acumula en la médula ósea, que es donde nacen las células de la sangre [4].',
        'Cerca de once de cada cien personas tienen una TPMT a media marcha. En unas tres de cada mil, casi no funciona [5]. Con NUDT15 el mapa cambia. Su falta es más común en Asia oriental y también en personas que se identifican como hispanas, sobre todo con mucha ascendencia indígena americana [4]. **En Colombia, mirar solo TPMT puede dejar por fuera la mitad de la historia.** No encontramos un dato publicado que diga qué proporción de colombianos tiene cada variante.',
        'La guía de farmacogenética, actualizada en 2025, traduce esto en dosis. Si las dos enzimas son normales, se empieza con la dosis habitual, por ejemplo dos miligramos por kilo al día de azatioprina. Con una de ellas a media marcha, entre el treinta y el ochenta por ciento de esa dosis. Con las dos a media marcha, entre el veinte y el cincuenta. Y si una casi no funciona, se escoge otro medicamento [4].',
        'Dayana pesa 56 kilos y tomaba 125 miligramos. La cuenta estaba bien hecha. Su TPMT era normal, decía el informe. De NUDT15 nadie habló.',
      ],
    },
    {
      titulo: 'Lo que la sangre dice antes que la boca',
      parrafos: [
        'Una prueba genética normal no da permiso para olvidarse del hemograma. Hay daño de la médula sin ninguna variante conocida. Las guías piden hemograma y pruebas hepáticas antes de empezar, controles seguidos al comienzo y luego vigilancia mientras dure el tratamiento [2]. Una revisión reciente propone que, con el paciente ya estable, sean cada tres a seis meses [6].',
        '¿Y qué se busca? Glóbulos blancos y plaquetas que bajan, transaminasas que suben. También hay reacciones que no dependen de la dosis. La pancreatitis es una de ellas y suele asustar por su dolor en la boca del estómago. La mayoría de los efectos que obligan a suspender aparece en los primeros tres meses [5].',
        'Mira otra vez lo que Dayana puso sobre el mostrador. Llagas, fiebre, escalofríos, veinticuatro días de azatioprina y un examen que no se hizo. No necesita un enjuague. **Fiebre con una tiopurina es una consulta de urgencias hoy, con hemograma.** Y mientras llega, no se toma la siguiente dosis hasta que el médico lo diga.',
        'Hay riesgos más lentos. En una cohorte francesa enorme, el linfoma apareció en 0,26 de cada mil personas al año sin estos medicamentos y en 0,54 con tiopurinas solas [7]. El riesgo se duplica, pero sigue siendo bajo. También sube el de cáncer de piel, y por eso se recomiendan protección solar y revisión de la piel [8]. En Sincelejo, con ese sol, el consejo no es un adorno.',
      ],
    },
    {
      titulo: 'El desagüe que cierra el alopurinol',
      parrafos: [
        'Queda un tercer desagüe, la xantina oxidasa. Es justo la enzima que bloquea el alopurinol, el medicamento de la gota. Si alguien toma los dos en dosis completas, se cierra una salida entera. El metabolito activo sube y la médula lo paga [5].',
        'Es una de las interacciones más serias que puedes atajar en una farmacia. Y pasa por debajo de la mesa, porque cada fórmula viene de un médico distinto. Uno trata el intestino. Otro, la rodilla.',
        'Lo curioso es que los especialistas la usan a favor. Hasta una de cada cinco personas gasta la azatioprina por el camino que daña el hígado y casi no produce el metabolito útil. En ellas, cien miligramos de alopurinol con la azatioprina reducida a una cuarta o una tercera parte corrigen el rumbo. Esa mezcla exige hemograma y pruebas hepáticas cada dos semanas durante las primeras ocho [5].',
        'Así que ver los dos nombres juntos no siempre es un error. Lo que hay que averiguar es si quien formuló uno sabía del otro, y si la dosis se redujo. Si nadie contesta esas preguntas, el segundo medicamento no se entrega hasta hablar con el médico.',
      ],
    },
    {
      titulo: 'Un día a la semana, y solo uno',
      parrafos: [
        'El metotrexato es la otra opción clásica, y sirve en Crohn. En el ensayo que lo demostró, con 25 miligramos por semana en el músculo durante dieciséis semanas, 39 de cada cien personas lograron la remisión y dejaron la prednisona. Con placebo fueron 19 [9]. En colitis ulcerosa no ha mostrado lo mismo, y la guía estadounidense sugiere no usarlo solo [1].',
        'Los detalles importan. La guía lo sugiere inyectado, no por la boca. Se empieza con veinticinco miligramos semanales y, después de unos cuatro meses, se baja a quince. Se acompaña de ácido fólico, tradicionalmente un miligramo al día, y de hemograma y pruebas hepáticas [2].',
        'La palabra que salva vidas es **semanal**. Ninguna etiqueta debería salir sin el día escrito con todas sus letras: «los viernes». No «una al día», no «según indicación». Pregúntale a la persona qué día escogió y pídele que te lo repita.',
        'El riñón es la puerta de salida del metotrexato. Si falla, se acumula [10]. En una enfermedad renal avanzada está contraindicado [6]. Las primeras señales suelen verse en la boca, igual que con Dayana: llagas, fiebre, decaimiento.',
        'Y hay un límite que no se negocia. Causa abortos y malformaciones, así que no se usa en el embarazo ni en la lactancia. Hay que suspenderlo antes de buscar un bebé. La guía británica habla de tres meses [11]. Una revisión europea, de tres a seis [12]. En los hombres los datos actuales permiten continuarlo [12].',
      ],
    },
    {
      titulo: 'Vuelve el clarinete',
      parrafos: [
        'En urgencias, Dayana tenía novecientos glóbulos blancos por microlitro. Suspendieron la azatioprina, le dieron antibióticos por la vena y la dejaron aislada una semana. La médula despertó sola. El estudio genético llegó después: TPMT normal, NUDT15 casi sin función. Para ella no hay dosis pequeña de tiopurina que valga la pena; le corresponde otro medicamento [4].',
        'Cuando vuelve a la farmacia, ya sin llagas, trae una fórmula de metotrexato y una pregunta. Quiere saber si con esto también le va a pasar. Le dices la verdad: también puede bajar los glóbulos, por otra vía, y por eso esta vez el examen no se dobla en el bolso.',
        'Arman tres cosas. Un día fijo: los domingos, porque no hay ensayo. Las fechas de los hemogramas, escritas en la misma hoja de los conciertos. Y una conversación sobre anticonceptivos que nadie había tenido con ella. No piensa en hijos por ahora. Si cambia de idea, sabe que avisa meses antes.',
        'También anotas en su perfil, en letra grande, que no puede recibir azatioprina ni mercaptopurina. Algún día otro médico abrirá esa historia.',
        'En la puerta se voltea y silba las primeras notas del porro. Le salen completas.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Los tres desagües de la azatioprina',
      alt: 'La azatioprina se elimina por xantina oxidasa, TPMT y NUDT15; si alguna falla, el metabolito activo se acumula en la médula.',
      nodos: [
        { icono: 'Droplets', titulo: 'Azatioprina', efecto: 'La llave abierta', texto: 'Se convierte en mercaptopurina y luego en el metabolito activo.', tono: 'normal' },
        { icono: 'Lock', titulo: 'Xantina oxidasa', efecto: 'La cierra el alopurinol', texto: 'Inactiva la mercaptopurina.', tono: 'alto' },
        { icono: 'Split', titulo: 'TPMT', efecto: 'La define la genética', texto: 'Desvía hacia un metabolito que en exceso daña el hígado.', tono: 'alerta' },
        { icono: 'Fingerprint', titulo: 'NUDT15', efecto: 'La define la genética', texto: 'Desarma el metabolito que ya se activó.', tono: 'alerta' },
        { icono: 'AlertTriangle', titulo: 'Médula ósea', efecto: 'Donde se nota el exceso', texto: 'Bajan los glóbulos blancos y las plaquetas.', tono: 'alto' },
      ],
      resultado: 'La dosis se calcula por peso. La tolerancia depende de por dónde sale.',
      fuente: 'Guía CPIC, actualización 2025 [4], y Turbayne y Sparrow, 2022 [5].',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Con qué dosis empezar la azatioprina según las dos enzimas',
      alt: 'Con enzimas normales se usa la dosis habitual; con una o dos disminuidas se reduce; si una casi no funciona se elige otro medicamento.',
      columnas: ['TPMT y NUDT15', 'Riesgo para la médula', 'Dosis inicial en enfermedad intestinal'],
      filas: [
        ['Las dos normales', 'El habitual', 'La estándar, por ejemplo 2 mg/kg al día'],
        ['Una intermedia y la otra normal', 'Aumentado', 'Del 30 al 80 % de la estándar'],
        ['Las dos intermedias', 'Más alto', 'Del 20 al 50 % de la estándar'],
        ['Cualquiera de las dos muy baja', 'Muy alto, puede ser mortal', 'Otro medicamento que no sea tiopurina'],
      ],
      nota: 'La reducción se aplica cuando la dosis planeada es de 2 mg/kg al día o más. El hemograma se controla en los cuatro casos.',
      fuente: 'Guía CPIC, actualización 2025 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Linfoma: casos por cada mil personas al año',
      alt: 'Sin estos medicamentos hubo 0,26 casos por mil personas al año; con tiopurina, 0,54; con anti-TNF, 0,41; con los dos, 0,95.',
      eje: 'Casos por 1.000 personas al año',
      barras: [
        { etiqueta: 'Ninguno', valor: 0.26, rotulo: '0,26', tono: 'normal' },
        { etiqueta: 'Anti-TNF solo', valor: 0.41, rotulo: '0,41', tono: 'alerta' },
        { etiqueta: 'Tiopurina sola', valor: 0.54, rotulo: '0,54', tono: 'alerta' },
        { etiqueta: 'Los dos juntos', valor: 0.95, rotulo: '0,95', tono: 'alto' },
      ],
      nota: 'Cohorte de los registros de salud franceses. El riesgo aumenta, pero incluso con la combinación es menor de uno por mil al año.',
      fuente: 'Lemaitre y colaboradores, JAMA, 2017 [7].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Azatioprina y metotrexato en el mostrador',
      alt: 'La azatioprina se toma a diario y pide TPMT; el metotrexato es semanal, se elimina por el riñón y está prohibido en el embarazo.',
      columnas: ['Qué revisar', 'Azatioprina', 'Metotrexato'],
      filas: [
        ['Frecuencia', 'Todos los días', 'Un día fijo por semana'],
        ['Dosis habitual en Crohn', '2 a 2,5 mg/kg al día [2]', '25 mg semanales inyectados; luego 15 mg [2]'],
        ['Antes de empezar', 'TPMT, hemograma, pruebas hepáticas [2]', 'Hemograma, pruebas hepáticas, función renal, plan de anticoncepción [2]'],
        ['Interacción que no se pasa', 'Alopurinol [5]', 'Lo que dañe el riñón: se acumula [10]'],
        ['Embarazo', 'Si ya la toma, puede continuar; no se inicia en el embarazo [11,12]', 'Contraindicado [11]'],
        ['Señal de alarma', 'Fiebre, llagas, dolor fuerte en la boca del estómago', 'Fiebre, llagas, tos seca con falta de aire'],
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Fiebre y tiopurina: hemograma hoy',
      texto: 'No se maneja con acetaminofén y descanso. La fiebre puede ser el único signo de una infección grave en alguien casi sin defensas. Va a urgencias con el nombre del medicamento, la dosis y la fecha de inicio escritos.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El informe dice: TPMT intermedia, NUDT15 normal. Le formularon azatioprina a 2 mg/kg al día. ¿Qué propone la guía CPIC?',
      opciones: [
        { texto: 'Empezar con la dosis completa y repetir la prueba al mes.', correcta: false, retro: 'La genética no cambia en un mes. Con la dosis completa, entre el 30 y el 60 % de estas personas no la tolera.' },
        { texto: 'Buscar otro medicamento, porque está contraindicada.', correcta: false, retro: 'Eso se propone cuando una de las enzimas casi no funciona. Con una intermedia se reduce la dosis.' },
        { texto: 'Empezar con una fracción de la dosis y vigilar el hemograma.', correcta: true, retro: 'Sí: entre el 30 y el 80 % de la dosis, con ajustes según el hemograma.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer con azatioprina en dosis completa trae una fórmula nueva de alopurinol, de otro médico. ¿Qué haces?',
      opciones: [
        { texto: 'Se lo entregas y le pides que los separe por doce horas.', correcta: false, retro: 'Separarlos no sirve. El alopurinol bloquea la enzima durante todo el día.' },
        { texto: 'Detienes la entrega y llamas a los dos médicos.', correcta: true, retro: 'Correcto. O se busca otra opción para la gota, o la azatioprina baja a cerca de una cuarta parte con hemogramas frecuentes.' },
        { texto: 'Le sugieres suspender la azatioprina mientras dura la gota.', correcta: false, retro: 'Suspenderla puede provocar una recaída. Esa decisión es del médico que trata el intestino.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál de estas etiquetas de metotrexato es la más segura?',
      opciones: [
        { texto: '«Aplicar 25 mg una vez por semana, los domingos».', correcta: true, retro: 'Eso es. Tiene la dosis, la frecuencia y el día con su nombre. Falta pedirle que lo repita.' },
        { texto: '«Aplicar 25 mg cada vez, según indicación médica».', correcta: false, retro: 'No dice cada cuánto. En este medicamento ese vacío puede ser mortal.' },
        { texto: '«Aplicar 25 mg en ayunas, junto con el ácido fólico».', correcta: false, retro: 'Al leerla, cualquiera entendería que es de todos los días, como el ácido fólico.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'El otro medicamento de esta historia', texto: 'Repasa el alopurinol: para qué se usa, cómo se ajusta y con qué no se debe mezclar.', boton: 'Abrir la ficha de alopurinol', ruta: '/vademecum/alopurinol' },
    { titulo: 'Metotrexato en otra enfermedad', texto: 'La regla de una vez por semana también manda en reumatología. Practícala con este caso.', boton: 'Ver el caso de artritis reumatoide', ruta: '/casos-clinicos/artritis-reumatoide' },
  ],
  ejemploResuelto: {
    titulo: 'Una dosis para Camilo',
    enunciado: 'Camilo pesa 70 kilos. Va a empezar azatioprina junto con infliximab. Su TPMT es intermedia y su NUDT15, normal. La fórmula dice 150 mg al día. El médico te pregunta si está bien.',
    pasos: [
      { titulo: 'Calcula la dosis habitual', accion: '2 mg/kg × 70 kg = 140 mg al día.', porque: 'Es el punto de partida de la guía. Los 150 mg formulados equivalen a 2,1 mg/kg: una dosis completa.' },
      { titulo: 'Aplica la genética', accion: 'Entre el 30 y el 80 % de 140 mg: de 42 a 112 mg.', porque: 'Con una sola enzima intermedia la guía pide reducir al inicio, no evitar el medicamento.' },
      { titulo: 'Lleva el número a una tableta', accion: 'Con tabletas de 50 mg, 50 o 100 mg al día están dentro del rango.', porque: 'Un rango amplio deja escoger según el riesgo. Partir por debajo y subir con hemogramas es más prudente.' },
      { titulo: 'Escribe el control', accion: 'Hemograma y pruebas hepáticas con fecha, desde las primeras semanas.', porque: 'La dosis reducida baja el riesgo, no lo borra.' },
    ],
    conclusion: 'No, 150 mg es una dosis de persona con enzimas normales. Propones empezar entre 50 y 100 mg, con las fechas de los controles escritas. El médico decide el número.',
  },
  practica: {
    titulo: 'La gota de don Eliécer',
    objetivo: [2, 3],
    enunciado: 'Don Eliécer toma 150 mg diarios de azatioprina desde hace dos años por colitis ulcerosa, sin problemas. Hace cinco semanas, en otra clínica, le formularon alopurinol de 300 mg por gota. Viene por vitaminas porque se siente sin fuerzas y le salen moretones. Su último hemograma es de hace siete meses.',
    preguntas: [
      '¿Qué explica los moretones y el cansancio?',
      '¿Qué se hace hoy?',
      'Si el médico decide mantener los dos, ¿en qué rango quedaría la azatioprina?',
    ],
    pistas: ['Busca qué cambió en las últimas semanas.', 'La reducción se calcula sobre la dosis que tomaba: 150 mg.'],
    solucion: [
      'El alopurinol cerró una vía de eliminación. El metabolito activo se acumuló y la médula puede estar produciendo pocas plaquetas y pocos glóbulos.',
      'Va hoy a urgencias para un hemograma, con los dos nombres, las dosis y las fechas. No toma más azatioprina ni alopurinol hasta que lo valoren. Las vitaminas no se venden: taparían la pregunta.',
      'Entre una cuarta y una tercera parte: de 37,5 a unos 50 mg al día. Con hemograma y pruebas hepáticas cada dos semanas durante las primeras ocho.',
      'Queda una enseñanza para la farmacia. Con una tiopurina activa en el perfil, el sistema debería avisar cuando entra un alopurinol.',
    ],
  },
  caso: {
    titulo: 'Una fórmula que ya no es la recomendada',
    objetivo: 5,
    contexto: 'Un colega te cuenta que un paciente con Crohn moderado, recién diagnosticado y con úlceras profundas, recibió azatioprina como único tratamiento para «apagar» el brote. Pregunta si le parece bien a la evidencia actual.',
    pregunta: '¿Cuál es la mejor respuesta?',
    opciones: [
      { texto: 'Sí, porque la azatioprina actúa en pocos días y es más barata.', correcta: false, retro: 'Es barata, pero tarda meses. No sirve para apagar un brote.' },
      { texto: 'No, porque la azatioprina ya no se usa en la enfermedad de Crohn.', correcta: false, retro: 'Se sigue usando: acompaña al infliximab y, para la guía estadounidense, también puede mantener la remisión.' },
      { texto: 'Sí, siempre que la prueba de TPMT haya salido normal.', correcta: false, retro: 'La prueba habla de seguridad, no de eficacia. Una TPMT normal no la vuelve rápida.' },
      { texto: 'No, porque sola no induce la remisión; hace falta algo más rápido.', correcta: true, retro: 'Así es. Las guías no la recomiendan sola para inducir. En Crohn con úlceras profundas se discute pronto una terapia avanzada.' },
    ],
  },
  errores: [
    { error: 'Creer que una TPMT normal evita el hemograma.', correccion: 'Hay daño de la médula por variantes de NUDT15 y sin variante conocida. El control se hace siempre.' },
    { error: 'Entregar alopurinol a quien toma azatioprina sin preguntar nada.', correccion: 'El metabolito activo se acumula. Se confirma que los dos médicos lo saben y que la dosis se redujo.' },
    { error: 'Escribir «tomar una vez» en una caja de metotrexato.', correccion: 'Se escribe «una vez por semana» y el nombre del día. Después, la persona lo repite en voz alta.' },
    { error: 'Vender un enjuague para las llagas de alguien que toma estos medicamentos.', correccion: 'Las llagas pueden ser la primera señal de una médula sin defensas. Se pregunta por fiebre y se pide hemograma.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pasa cuando TPMT o NUDT15 trabajan poco?', respuesta: 'Se acumula el metabolito activo y puede dañar la médula ósea, aunque la dosis por peso esté bien calculada.' },
    { objetivo: 2, pregunta: '¿Qué tres datos hicieron urgente el caso de Dayana?', respuesta: 'La fiebre, las llagas en la boca y el inicio reciente de azatioprina, sin hemograma de control.' },
    { objetivo: 3, pregunta: '¿Por qué el alopurinol sube el efecto de la azatioprina?', respuesta: 'Porque bloquea la xantina oxidasa, una de las vías que la inactivan.' },
    { objetivo: 4, pregunta: '¿Con qué frecuencia se usa el metotrexato en Crohn y por qué vía lo sugiere la guía?', respuesta: 'Una vez por semana, inyectado. Se acompaña de ácido fólico.' },
    { objetivo: 5, pregunta: '¿Para qué no sirve la azatioprina sola?', respuesta: 'Para inducir la remisión. Es lenta; su lugar es mantener o acompañar al infliximab.' },
  ],
  resumen: [
    'La azatioprina tarda meses, así que no apaga brotes. Mantiene o acompaña.',
    'TPMT y NUDT15 orientan la dosis inicial. El hemograma se controla aunque las dos sean normales.',
    'El alopurinol cierra una salida de la azatioprina. Juntos y en dosis completas pueden dejar a alguien sin defensas.',
    'El metotrexato va un día por semana, con ácido fólico, y se suspende meses antes de buscar un embarazo.',
    'Fiebre o llagas en la boca con cualquiera de los dos piden un hemograma ese día.',
  ],
  referencias: [AGACU, AGACROHN, BSGCROHN, CPIC, TURBAYNE, RINON, LINFOMA, MAYORES, MTX, MTXTOX, BSGCU, EMBARAZO],
  keywords: ['azatioprina', 'mercaptopurina', 'TPMT', 'NUDT15', 'alopurinol', 'metotrexato', 'leucopenia'],
};
