/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guía AGA de Crohn (2025) y de colitis ulcerosa (2024),
 *     resúmenes comentados de la guía BSG 2025 (partes 1 y 2), Choudhury 2023,
 *     Yamamoto-Furusho 2022, Juliao-Baños 2021, PROFILE 2024 y Vezakis 2025;
 *   resumen: Roda 2020, Kobayashi 2020, Piovani 2021 y STRIDE-II (Turner 2021).
 *
 * No se pudo leer el texto de las guías ECCO (colitis 2026, Crohn 2024), ACG
 * (colitis y Crohn, 2025) ni la guía BSG completa: no se citan.
 *
 * Divergencia que la clase muestra: la guía AGA sugiere empezar pronto las
 * terapias avanzadas en las dos enfermedades; la BSG lo apoya en Crohn, pero no
 * lo recomienda en colitis ulcerosa.
 */
import { VEZAKIS, KOBAYASHI, RODA, CHOUDHURY, LATAM, COLOMBIA, TABACO, BSGCU, BSGCROHN, STRIDE, PROFILE, AGACROHN, AGACU } from './fuentes.mjs';

export default {
  titulo: 'Introducción: colitis ulcerosa y enfermedad de Crohn',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy empieza una unidad sobre un intestino que se inflama y no sabe parar. Antes de hablar de un solo medicamento vamos a conocer dos enfermedades que se parecen en la puerta del baño y son muy distintas por dentro.' },
  objetivo: 'El objetivo de esta clase es que distingas la colitis ulcerosa de la enfermedad de Crohn, que sepas qué busca el tratamiento en cada una y que reconozcas en el mostrador a quien necesita un médico y no otro antidiarreico.',
  gancho: {
    titulo: 'La mensajera que conocía todos los baños',
    texto: 'Paola reparte paquetes en bicicleta por Bucaramanga. Tiene veintiocho años y un mapa en la cabeza que no aparece en ningún celular: el de los baños. El de la panadería de la 33 no tiene llave. El del centro comercial abre a las nueve. En la bomba de gasolina hay que pedir permiso. Hace tres meses que planea las rutas así. Hoy entra a tu farmacia por cuarta vez este mes, apoya el casco en el mostrador y pide lo de siempre: loperamida, algo con hierro para el cansancio y una caja de ibuprofeno para las rodillas. Cuando le preguntas si ha visto sangre, mira hacia la puerta antes de contestar.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una estudiante con uniforme azul oscuro escribe en un cuaderno; en la mesa hay libros y un modelo de moléculas.',
      pie: 'Ocho clases para acompañar a personas que van a tomar medicamentos durante muchos años.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/colitis-ulcerosa-escala-de-mayo.webp', ancho: 701, alto: 636,
      alt: 'Cuatro fotos del interior del colon, de a hasta d. La primera es rosada, con vasos visibles; la última tiene la superficie roja, con sangre y zonas blancas.',
      pie: 'El colon de personas con colitis ulcerosa visto por endoscopia, calificado de cero a tres. En a, la mucosa está sana y se ven sus vasos. En b y c los vasos se pierden y todo se pone rojo. En d hay úlceras y sangre. Una sola foto no dice hasta dónde llega la enfermedad.',
      credito: { fuente: 'Vezakis A, Vezakis I, Petropoulou O, et al. Bioengineering (Basel). 2025;12(4):413, figura 1', url: 'https://doi.org/10.3390/bioengineering12040413', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/ulceras-de-crohn-en-seis-endoscopias.webp', ancho: 708, alto: 852,
      alt: 'Seis fotos endoscópicas, de A hasta F, con úlceras de distinto tamaño, pliegues hinchados como un empedrado y surcos largos sobre la mucosa.',
      pie: 'Úlceras de la enfermedad de Crohn en seis endoscopias. Van desde llagas pequeñas en el íleon, en A, hasta surcos profundos, en C, y un relieve de empedrado, en D. Son hallazgos frecuentes, no exclusivos: una tuberculosis intestinal también puede ulcerar esa zona.',
      credito: { fuente: 'Choudhury A, Dhillon J, Sekar A, et al. BMC Gastroenterol. 2023;23:246, figura 3', url: 'https://doi.org/10.1186/s12876-023-02887-0', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/estenosis-de-ileon-en-resonancia.webp', ancho: 677, alto: 1064,
      alt: 'Resonancia del abdomen con asas de intestino delgado muy dilatadas y un tramo final estrecho.',
      pie: 'Resonancia de un hombre de treinta y cinco años con Crohn desde los diecisiete. El final del intestino delgado se fue cerrando y las asas anteriores se dilataron. Terminó en cirugía. Es el caso de una persona, no el futuro de todas.',
      credito: { fuente: 'Nofal MN, Yousef AJ, Samarah SH, et al. Int J Surg Case Rep. 2025;127:110903, figura 1', url: 'https://doi.org/10.1016/j.ijscr.2025.110903', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/granulomas-de-tuberculosis-y-de-crohn.webp', ancho: 703, alto: 526,
      alt: 'Cuatro imágenes de microscopio en tonos rosados y morados. En las dos primeras los nódulos son grandes y con centro pálido; en las otras dos son pequeños y poco definidos.',
      pie: 'Biopsias de intestino teñidas en rosado y morado. En A y B, tuberculosis: granulomas grandes que se juntan y tienen el centro muerto. En C y D, Crohn: granulomas pequeños y sin ese centro. La diferencia ayuda, pero muchas biopsias no la muestran y el caso se define con todo lo demás.',
      credito: { fuente: 'Cazacu SM, Streba CT, Constantin C, et al. Medicina (Kaunas). 2026;62(4):794, figura 4', url: 'https://doi.org/10.3390/medicina62040794', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Alguien lleva tres meses con diarrea y a veces ve sangre. ¿Es un problema de colon irritable?',
      respuesta: 'La sangre no hace parte del intestino irritable. Obliga a buscar otra explicación: una infección, hemorroides, una inflamación o un tumor. Eso lo define un médico, no un antidiarreico.',
    },
    {
      pregunta: 'Si el dolor y la diarrea desaparecen, ¿el intestino ya sanó?',
      respuesta: 'No siempre. La mucosa puede seguir inflamada aunque la persona se sienta bien. Por eso se vigila con exámenes y no solo con preguntas.',
    },
  ],
  objetivos: [
    'Diferenciar la colitis ulcerosa de la enfermedad de Crohn por su lugar, su forma y sus complicaciones.',
    'Reconocer los datos que obligan a remitir y las causas que imitan un brote.',
    'Explicar qué significa estar en remisión y por qué no basta con sentirse bien.',
    'Comparar la estrategia escalonada con el inicio temprano de terapias avanzadas.',
  ],
  conceptos: [
    { icono: 'Waves', termino: 'Colitis ulcerosa', definicion: 'Inflamación de la mucosa del colon que empieza en el recto y sube sin dejar espacios sanos.' },
    { icono: 'Route', termino: 'Enfermedad de Crohn', definicion: 'Inflamación a parches que puede aparecer en cualquier tramo del tubo digestivo y atravesar toda la pared.' },
    { icono: 'Flame', termino: 'Brote', definicion: 'Un periodo en que la inflamación se activa y vuelven la diarrea, el dolor o el sangrado.' },
    { icono: 'CheckCircle2', termino: 'Remisión', definicion: 'La enfermedad está quieta. Puede medirse por síntomas, por exámenes o por lo que muestra la endoscopia.' },
    { icono: 'TestTube', termino: 'Calprotectina fecal', definicion: 'Una proteína de los glóbulos blancos que aparece en la materia fecal cuando el intestino está inflamado.' },
    { icono: 'Split', termino: 'Fístula', definicion: 'Un túnel que se abre entre el intestino y otro órgano o la piel. Es propio de la enfermedad de Crohn.' },
  ],
  mapa: {
    centro: 'Un intestino inflamado por años',
    ramas: [
      { titulo: 'Colitis ulcerosa', icono: 'Waves', nodos: ['Recto y colon', 'Continua, en la mucosa', 'Diarrea con sangre'] },
      { titulo: 'Crohn', icono: 'Route', nodos: ['Cualquier tramo', 'A parches y profunda', 'Estrecheces y fístulas'] },
      { titulo: 'Lo que la imita', icono: 'Search', nodos: ['Infecciones y tuberculosis', 'Antiinflamatorios', 'Intestino irritable, que no sangra'] },
      { titulo: 'La meta', icono: 'Target', nodos: ['Sentirse bien', 'Marcadores normales', 'Mucosa sana en la endoscopia'] },
      { titulo: 'El camino', icono: 'GitBranch', nodos: ['Escalonado', 'Avanzado desde temprano', 'Según enfermedad y persona'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una inflamación sin espacios',
      parrafos: [
        'Imagina que alguien pinta una pared con rodillo. Empieza en una esquina y avanza parejo, sin dejar huecos. Así se comporta la colitis ulcerosa. Comienza en el recto y puede subir de forma continua hasta cubrir todo el colon [1]. No salta al estómago ni al intestino delgado, salvo excepciones raras. Su territorio son el colon y el recto [2].',
        'Lo que se daña es sobre todo la capa de adentro, la mucosa. Y una mucosa ulcerada sangra. Por eso los síntomas que más se repiten son la diarrea, el sangrado por el recto y el dolor abdominal [3].',
        'Cuánto sube importa mucho. Hay personas con apenas unos centímetros de recto inflamado. Eso se llama proctitis. En otras se inflama el lado izquierdo, y en otras el colon entero. **La extensión decide hasta dónde tiene que llegar el medicamento.** Guarda esa idea, porque en la próxima clase explica cuándo sirve un supositorio.',
        'Paola encaja aquí. Corre al baño ocho veces, a veces para expulsar apenas moco con sangre. La urgencia no la deja entregar un paquete en un sexto piso sin ascensor. Todavía no sabemos qué tiene. Pero ya sabemos que no es una diarrea cualquiera.',
      ],
    },
    {
      titulo: 'Una inflamación a parches',
      parrafos: [
        'La enfermedad de Crohn no usa rodillo. Usa brochazos sueltos. Deja un tramo inflamado, luego uno sano y después otro enfermo. Puede aparecer en cualquier parte del tubo digestivo [4]. Eso va desde la boca hasta el ano, aunque prefiere el final del intestino delgado.',
        'También cava más hondo. Sus úlceras pueden atravesar toda la pared del intestino [4]. Y una pared herida de lado a lado termina mal de dos maneras. O cicatriza y se estrecha, hasta que la comida no pasa. O se perfora de a poco y forma un túnel hacia otro sitio, la fístula. Por eso se describe como una enfermedad progresiva, capaz de destruir el intestino con los años [5].',
        'Ferney, el tío de Paola, la tiene. Le quitaron un pedazo de intestino antes de los cuarenta. Él casi nunca sangró. Lo suyo fueron dolor, kilos perdidos y una fístula al lado del ano de la que tardó dos años en hablar. Cuando Paola empezó a correr al baño, en la casa dijeron que era «lo del tío». Ella se comparó con él, no encontró dolor ni fístulas y se quedó tranquila. Estaba buscando la enfermedad equivocada.',
        'Hay una zona gris. Cerca de una de cada cien personas de un registro latinoamericano quedó sin clasificar, porque sus hallazgos no decidían entre una y otra [6]. No es un descuido del médico. A veces el tiempo es el que aclara el nombre.',
      ],
    },
    {
      titulo: 'A quién le pasa y por qué',
      parrafos: [
        'Durante años se enseñó que esto era cosa de europeos y norteamericanos. Los datos colombianos cuentan otra historia. Entre 2010 y 2017 los casos nuevos de colitis ulcerosa pasaron de 5,59 a 6,30 por cada cien mil adultos al año [7]. En ese registro latinoamericano, casi ocho de cada diez pacientes de Colombia tenían colitis ulcerosa y dos de cada diez, Crohn [6].',
        'La causa todavía no se conoce [2,5]. Hay piezas sueltas: genes que predisponen, bacterias intestinales alteradas, un ambiente que cambió y unas defensas que atacan donde no hay enemigo. Ninguna explica sola la enfermedad. Así que cuando alguien te pregunte qué hizo mal, la respuesta honesta es que nada que sepamos.',
        'El cigarrillo ilustra lo raro que es todo esto. Al juntar decenas de estudios, quienes fumaban tenían casi el doble de riesgo de Crohn y cerca de la mitad del riesgo de colitis ulcerosa. Pero el aumento en Crohn se vio en población blanca no judía. En los estudios de América Latina no apareció [8]. **Nadie debería fumar para cuidarse el colon**, y tampoco conviene repetir como ley un dato que salió de otra población.',
        'La inflamación, además, no siempre se queda en el intestino. En el registro latinoamericano, más de una de cada tres personas tenía manifestaciones por fuera de él, y la más común era el dolor articular [6]. Las rodillas de Paola dejan de ser un asunto de bicicleta.',
      ],
    },
    {
      titulo: 'Lo que se le parece',
      parrafos: [
        'Antes de ponerle nombre a la enfermedad hay que descartar a los imitadores. Las infecciones van primero. También los antiinflamatorios como el ibuprofeno, que pueden desencadenar una colitis con exámenes alterados [3]. Paola lleva semanas tomándolos y nadie lo sabe, porque nadie le preguntó.',
        'En nuestra región hay un imitador más serio. La tuberculosis intestinal ataca el mismo rincón que el Crohn, el final del intestino delgado, y también forma úlceras y granulomas. La fiebre de las tardes y una historia de menos de seis meses hacen pensar en ella. Una prueba de sangre negativa no la descarta [4].',
        'Confundirlas es peligroso en una dirección. Si se trata una tuberculosis como si fuera Crohn, los corticoides y los inmunosupresores pueden dejar que la infección se riegue por el cuerpo [4]. Por eso el diagnóstico toma tiempo. Se junta la historia, la colonoscopia con biopsias, los cultivos y, a veces, una resonancia.',
        'Tú no haces ese diagnóstico. Haces algo que va antes: impedir que se siga aplazando. La loperamida no trata la inflamación. **Sangre, fiebre, pérdida de peso, diarrea que despierta de noche o anemia no se resuelven en el mostrador.** Si además hay muchas deposiciones con sangre y la persona se ve mal, se va a urgencias ese día. Un ataque grave de colitis todavía puede matar, y cerca de uno de cada cinco termina en cirugía durante la hospitalización [3].',
      ],
    },
    {
      titulo: 'Sentirse bien no es la única meta',
      parrafos: [
        'Hubo un tiempo en que el tratamiento terminaba cuando la persona dejaba de correr al baño. El problema es que la mucosa puede seguir encendida en silencio. Un consenso internacional de 2021 puso metas por plazos. Primero, aliviar los síntomas y normalizar los marcadores de sangre y de materia fecal. A largo plazo, mantener la remisión, ver la mucosa sana en la endoscopia y recuperar la calidad de vida [9].',
        'La calprotectina hace de espía. Se mide en materia fecal y sube cuando hay glóbulos blancos en el intestino. Una guía británica propone leerla así en colitis ulcerosa: por debajo de cien microgramos por gramo puede corresponder a una mucosa sana, y por encima de doscientos conviene pensar en mirar de nuevo con colonoscopia [3]. En medio queda la duda, y ahí ayuda más la tendencia que un solo número.',
        'Queda la pregunta de cuándo empezar con lo más potente. El camino clásico sube por escalones: primero lo suave y, si falla, lo siguiente. El otro empieza pronto con una terapia avanzada. En Crohn, un ensayo británico comparó los dos en personas recién diagnosticadas. Con infliximab y un inmunomodulador desde el comienzo, 79 de cada cien llegaron al año sin corticoides ni cirugía. Con el camino por escalones fueron 15 [10].',
        'Esa diferencia movió las guías, pero no todas igual. En Crohn moderado a grave, la guía estadounidense y la británica apoyan empezar temprano [11,12]. En colitis ulcerosa se separan. La estadounidense también lo sugiere, con certeza muy baja, y admite el camino por escalones en los casos menos graves [13]. La británica no lo recomienda [3]. **Cuando dos guías serias no coinciden, lo honesto es contarlo.**',
      ],
    },
    {
      titulo: 'Un mapa que ya no hace falta',
      parrafos: [
        'Volvamos al mostrador. Paola responde por fin: sí, hay sangre, desde hace dos meses. Le daba pena. Creyó que eran hemorroides de tanto sillín.',
        'No le vendes la loperamida. Tampoco la asustas. Le dices que la sangre necesita una explicación y que el hierro, solo, no arregla lo que la está haciendo sangrar. Le pides que deje el ibuprofeno mientras la valoran y le preguntas si tiene fiebre o mareo. Le escribes en un papel lo que debe contar en la consulta: cuántas veces va al baño, desde cuándo, cuánta sangre, qué ha tomado y que su tío tiene Crohn.',
        'Tres semanas después vuelve con un diagnóstico. Colitis ulcerosa del lado izquierdo, moderada. Los cultivos salieron negativos y las biopsias, compatibles. La calprotectina pasaba de mil. Trae una fórmula de mesalazina, y de esa hablaremos en la clase que sigue.',
        'Esa tarde revisan juntos qué toma, qué alergias tiene y qué examen le falta. Queda una pregunta más, la que le vas a hacer durante años: **¿la inflamación está apagada o solo está callada?** [9]',
        'Antes de irse, Paola señala el casco. «Lo que más quiero es entregar en el sexto piso sin pensar en el baño». Esa también es una meta. Anótala junto a los exámenes.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Las dos enfermedades, lado a lado',
      alt: 'La colitis ulcerosa es continua y se queda en la mucosa del colon; el Crohn es a parches, profundo y puede aparecer en todo el tubo digestivo.',
      columnas: ['Qué mirar', 'Colitis ulcerosa', 'Enfermedad de Crohn'],
      filas: [
        ['Dónde está', 'Recto y colon [2]', 'Cualquier tramo; prefiere el íleon terminal [4]'],
        ['Cómo avanza', 'Continua desde el recto [1]', 'A parches, con tramos sanos en medio [4]'],
        ['Qué tan honda es', 'Sobre todo la mucosa [1]', 'Puede atravesar toda la pared [4]'],
        ['Cómo se presenta', 'Diarrea con sangre, urgencia, dolor [3]', 'Dolor, diarrea crónica, pérdida de peso, lesiones al lado del ano [4]'],
        ['Qué complicación preocupa', 'Ataque grave con riesgo de quitar el colon [3]', 'Estrecheces, fístulas y cirugías repetidas [5]'],
        ['Qué ve el patólogo', 'Inflamación de la mucosa', 'A veces granulomas pequeños; no aparecen siempre [4]'],
      ],
      nota: 'Son tendencias. Ninguna fila sola hace el diagnóstico.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Crohn recién diagnosticado: llegar al año sin corticoides ni cirugía',
      alt: 'Con infliximab y un inmunomodulador desde el inicio, el 79 % mantuvo la remisión; con el camino escalonado, el 15 %.',
      eje: 'Personas en remisión sostenida, en porcentaje',
      barras: [
        { etiqueta: 'Tratamiento avanzado desde el inicio', valor: 79, rotulo: '79 % (149 de 189)', tono: 'bien' },
        { etiqueta: 'Tratamiento escalonado', valor: 15, rotulo: '15 % (29 de 190)', tono: 'alerta' },
      ],
      nota: 'Remisión sostenida hasta la semana 48. Personas y médicos sabían qué tratamiento recibían, y eso puede inflar la diferencia.',
      fuente: 'Ensayo PROFILE, Lancet Gastroenterol Hepatol, 2024 [10].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Diarrea que no se quita, en el mostrador',
      alt: 'La sangre, la fiebre o el mal estado general mandan a consulta o a urgencias; solo la diarrea corta y sin alarmas se maneja con consejo.',
      preguntas: [
        {
          pregunta: '¿Hay sangre con fiebre, mareo, dolor fuerte o muchas deposiciones?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Urgencias hoy. No se entrega antidiarreico.', tono: 'alto' },
            { cuando: 'No', hacer: 'Seguir preguntando.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Hay sangre, pérdida de peso, anemia, diarrea nocturna o más de cuatro semanas de síntomas?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Consulta médica pronto, con los datos escritos.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Seguir preguntando.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Toma antiinflamatorios o empezó un medicamento hace poco?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Avisar a quien lo formuló y buscar otra opción para el dolor.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Hidratación, consejo y señales para volver.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Propuesta práctica de esta clase para orientar la remisión. No reemplaza un protocolo local ni el diagnóstico médico.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Callada no es apagada',
      texto: 'Una persona puede sentirse bien con la mucosa inflamada. Por eso el control incluye marcadores y endoscopia, y por eso no se suspende un tratamiento solo porque ya no hay síntomas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre tiene úlceras en el íleon y en el colon derecho, con un tramo sano en medio, y una fístula al lado del ano. ¿Qué encaja mejor?',
      opciones: [
        { texto: 'Una colitis ulcerosa que ya subió hasta el íleon.', correcta: false, retro: 'La colitis ulcerosa avanza sin dejar espacios sanos desde el recto, y no forma fístulas al lado del ano.' },
        { texto: 'Una enfermedad de Crohn, por los parches y la fístula.', correcta: true, retro: 'Eso es. Tramos sanos en medio, íleon comprometido y una fístula apuntan a Crohn. Falta descartar una infección como la tuberculosis.' },
        { texto: 'Un intestino irritable de muchos años de evolución.', correcta: false, retro: 'El intestino irritable no produce úlceras ni fístulas. Si hay daño visible, hay que buscar otra causa.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Una persona con sospecha de Crohn tiene fiebre por las tardes y pocos meses de síntomas. ¿Qué preocupa antes de iniciar corticoides?',
      opciones: [
        { texto: 'Que sea una tuberculosis intestinal y se disemine.', correcta: true, retro: 'Sí. Ataca el mismo lugar que el Crohn, y bajar las defensas sin saberlo puede regar la infección.' },
        { texto: 'Que los corticoides oculten una intolerancia a la leche.', correcta: false, retro: 'Una intolerancia no da fiebre ni úlceras. La duda que cambia la conducta aquí es una infección.' },
        { texto: 'Que el corticoide vuelva crónico un intestino irritable.', correcta: false, retro: 'Eso no describe un riesgo conocido. Fiebre y pocos meses de evolución hacen pensar en infección.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Una mujer con colitis ulcerosa lleva cuatro meses sin síntomas y su calprotectina está en 640. ¿Cómo lo explicas?',
      opciones: [
        { texto: 'Está curada; el examen se demora varios meses en bajar.', correcta: false, retro: 'No se habla de curación, y un valor así con cuatro meses de calma sugiere inflamación activa.' },
        { texto: 'El examen no sirve si la persona no tiene diarrea.', correcta: false, retro: 'Al contrario: su valor está en mostrar inflamación cuando los síntomas no la delatan.' },
        { texto: 'Se siente bien, pero el intestino parece seguir inflamado.', correcta: true, retro: 'Exacto. Por encima de doscientos conviene reevaluar. Lo decide su médico, y mientras tanto no se suspende nada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Practica cuándo remitir', texto: 'Un caso de diarrea en el que tienes que decidir qué se queda en el mostrador y qué no.', boton: 'Abrir el caso de diarrea aguda', ruta: '/casos-clinicos/diarrea-aguda' },
    { titulo: 'El que no sangra', texto: 'Compara a Paola con una persona que tiene intestino irritable y mira en qué se separan las dos historias.', boton: 'Ver el caso de intestino irritable', ruta: '/casos-clinicos/sindrome-de-intestino-irritable' },
  ],
  ejemploResuelto: {
    titulo: 'Dos resúmenes de colonoscopia',
    enunciado: 'Llegan dos informes. El primero: «Mucosa roja y ulcerada desde el recto hasta el ángulo esplénico, de forma continua; colon transverso sano». El segundo: «Úlceras lineales en íleon y colon ascendente, con mucosa sana entre ellas; recto normal». ¿Qué enfermedad sugiere cada uno?',
    pasos: [
      { titulo: 'Mira el recto', accion: 'En el primero está enfermo. En el segundo está sano.', porque: 'La colitis ulcerosa arranca en el recto. Un recto sano, sin tratamiento previo, hace dudar de ella.' },
      { titulo: 'Busca espacios', accion: 'El primero es continuo. El segundo deja tramos sanos.', porque: 'El rodillo no deja huecos; los brochazos sí. Los parches apuntan a Crohn.' },
      { titulo: 'Mira el íleon', accion: 'El segundo lo compromete.', porque: 'Es el sitio preferido del Crohn, y también de la tuberculosis intestinal, que hay que descartar.' },
      { titulo: 'Anota hasta dónde llega', accion: 'Primero: colitis izquierda. Segundo: compromiso de íleon y colon.', porque: 'La extensión orienta la forma farmacéutica: qué alcanza un enema y qué no.' },
    ],
    conclusion: 'El primero sugiere colitis ulcerosa del lado izquierdo. El segundo, enfermedad de Crohn en íleon y colon, siempre que las biopsias y los cultivos descarten una infección.',
  },
  practica: {
    titulo: 'La llamada de don Aurelio',
    objetivo: [2, 3],
    enunciado: 'Don Aurelio, de cincuenta y seis años, tiene colitis ulcerosa hace seis y toma mesalazina. Llama porque hace diez días volvió la diarrea, ahora con hilos de sangre, cinco veces al día. No tiene fiebre. Hace dos semanas empezó naproxeno por un esguince. Su última calprotectina, de hace un mes, fue de 85.',
    preguntas: [
      '¿Qué dato de la historia pudo ayudar a desencadenar esto?',
      '¿Qué te dice la calprotectina de hace un mes y qué no te dice?',
      '¿Qué le pides que haga y con qué urgencia?',
    ],
    pistas: ['Ordena los hechos por fecha.', 'Un examen describe el día en que se tomó.'],
    solucion: [
      'El naproxeno empezó pocos días antes de los síntomas. Los antiinflamatorios pueden desencadenar una colitis, así que hay que avisar a quien lo formuló y buscar otra opción para el dolor.',
      'Un valor de 85 sugiere que hace un mes la mucosa estaba tranquila. No dice nada de hoy. Habrá que repetirla si su médico lo considera.',
      'Necesita consulta en los próximos días, no el próximo mes. Van a buscar una infección y a revisar el tratamiento. Si aparecen fiebre, mareo, dolor fuerte o más deposiciones con sangre, va a urgencias.',
      'No debe suspender la mesalazina ni tomar loperamida por su cuenta mientras lo valoran.',
    ],
  },
  caso: {
    titulo: 'Dos guías, una pregunta',
    objetivo: 4,
    contexto: 'Sandra tiene colitis ulcerosa moderada recién diagnosticada. Leyó en internet que «lo moderno es empezar con un biológico» y teme que su médico esté atrasado porque le formuló mesalazina. Te pregunta quién tiene la razón.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que internet tiene razón: ya nadie usa el camino por escalones en colitis.', correcta: false, retro: 'No es cierto. La guía británica de 2025 no recomienda empezar temprano con terapia avanzada en colitis ulcerosa, y la estadounidense admite el camino por escalones en casos menos graves.' },
      { texto: 'Que en colitis las guías no coinciden, y que la gravedad y la respuesta orientan el paso siguiente.', correcta: true, retro: 'Así es. Le cuentas la diferencia sin restarle confianza a su médico, y la preparas para lo que importa: medir si el tratamiento está funcionando.' },
      { texto: 'Que los biológicos son para la enfermedad de Crohn y no se usan en colitis ulcerosa.', correcta: false, retro: 'Varios biológicos sirven en las dos. La diferencia está en cuándo empezar, no en si se usan.' },
      { texto: 'Que cambie de médico si no le ofrecen un biológico en la próxima consulta.', correcta: false, retro: 'La fórmula es razonable. Un consejo así rompe la relación que más va a necesitar durante años.' },
    ],
  },
  errores: [
    { error: 'Vender loperamida cada mes a quien tiene diarrea con sangre.', correccion: 'La loperamida no trata la inflamación y retrasa el diagnóstico. La sangre siempre se pregunta y siempre se remite.' },
    { error: 'Decir que Crohn y colitis ulcerosa son la misma enfermedad con dos nombres.', correccion: 'Una es continua y se queda en la mucosa del colon. La otra va a parches, puede atravesar la pared y aparecer en cualquier tramo.' },
    { error: 'Suspender el tratamiento cuando desaparecen los síntomas.', correccion: 'La mucosa puede seguir inflamada. La decisión se toma con exámenes y con el médico.' },
    { error: 'Tratar el dolor de las rodillas con antiinflamatorios sin preguntar más.', correccion: 'El dolor articular puede ser parte de la enfermedad, y esos medicamentos pueden desencadenar una colitis.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Dónde empieza la colitis ulcerosa y cómo avanza?', respuesta: 'En el recto, y sube de forma continua por el colon, sin dejar tramos sanos en medio.' },
    { objetivo: 1, pregunta: '¿Por qué el Crohn puede formar fístulas y estrecheces?', respuesta: 'Porque su inflamación puede atravesar toda la pared. Al cicatrizar estrecha, y al perforarse de a poco forma túneles.' },
    { objetivo: 2, pregunta: 'Nombra tres causas que imitan un brote.', respuesta: 'Las infecciones intestinales, los antiinflamatorios y la tuberculosis intestinal.' },
    { objetivo: 3, pregunta: '¿Qué busca el tratamiento a largo plazo, además de quitar los síntomas?', respuesta: 'Una mucosa sana en la endoscopia, evitar la discapacidad y recuperar la calidad de vida.' },
    { objetivo: 4, pregunta: '¿En qué se separan la guía estadounidense y la británica?', respuesta: 'En colitis ulcerosa. La primera sugiere empezar temprano con terapias avanzadas; la segunda no lo recomienda. En Crohn las dos apoyan un inicio temprano.' },
  ],
  resumen: [
    'La colitis ulcerosa es continua, nace en el recto y se queda en la mucosa del colon. El Crohn va a parches, puede ser profundo y aparecer en cualquier tramo.',
    'Infecciones, antiinflamatorios y tuberculosis intestinal pueden parecer un brote. Se descartan antes de bajar las defensas.',
    'La sangre, la fiebre, la pérdida de peso y la anemia se remiten. No se tapan con loperamida.',
    'La meta es una mucosa sana y una vida normal, no solo dejar de correr al baño.',
  ],
  referencias: [VEZAKIS, KOBAYASHI, BSGCU, CHOUDHURY, RODA, LATAM, COLOMBIA, TABACO, STRIDE, PROFILE, AGACROHN, BSGCROHN, AGACU],
  keywords: ['colitis ulcerosa', 'enfermedad de Crohn', 'enfermedad inflamatoria intestinal', 'calprotectina', 'remisión', 'tuberculosis intestinal'],
};
