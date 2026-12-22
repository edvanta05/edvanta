/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo: Craciun 2026, MICHOS (dosis, cortes de potasio y estado de la
 *     finerenona en FEVI reducida), Beavers 2025 (calendario de laboratorios) y el
 *     caso de Lei 2024. BOGIN (receptores hormonales y ginecomastia).
 *   Solo el resumen: RALES, EMPHASIS-HF, FINEARTS-HF y Juurlink 2004.
 *
 * NO se pudieron abrir la guía ESC de 2026 ni las fichas técnicas.
 *
 * Diferencias entre fuentes: para empezar espironolactona, Michos y Craciun piden
 * potasio de 5,0 o menos; Sharma 2022 acepta hasta 5,4. Aquí se usa el corte
 * prudente. En filtración de 30 a 50, la dosis aprobada en Estados Unidos es de
 * 25 mg cada dos días; Craciun acepta 12,5 mg al día.
 *
 * La finerenona no tiene un ensayo de resultados terminado en FEVI reducida. No
 * se extiende el resultado de FINEARTS-HF, que incluyó FEVI de 40 % o más.
 *
 * Cálculos propios: RALES, 46 − 35 = 11 puntos. Juurlink: 149 ÷ 34 = 4,4 veces.
 */
import { BEAVERS, BOGIN, CRACIUN, EMPHASIS, FINEARTS, JUURLINK, LEI, MICHOS, RALES, VANSPALL } from './fuentes.mjs';

export default {
  titulo: 'Antagonistas del receptor mineralocorticoide: espironolactona, eplerenona y finerenona',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. La familia de hoy cuesta poco, protege mucho y se formula menos de lo que debería. La razón se llama potasio. Vamos a perderle el miedo sin perderle el respeto, y también a hablar de un dolor que muchos hombres callan.' },
  objetivo: 'El objetivo de esta clase es que sepas para qué se usa cada antagonista de la aldosterona, cuándo se pide el potasio, qué se hace con el resultado y qué preguntas nadie más va a hacer.',
  gancho: {
    titulo: 'La sal sana de Tatiana',
    texto: 'Un frasco verde con una hojita dibujada. «Sal sana, baja en sodio», dice la etiqueta. Tatiana se lo compró a su papá con todo el cariño del mundo, porque le dijeron que la sal le hacía daño al corazón. Isidro tiene sesenta y nueve años y cultiva claveles en Madrid, Cundinamarca. Toma espironolactona desde hace tres meses. Hoy trae un examen de laboratorio doblado en cuatro, con un número encerrado en rojo: potasio, 5,7. «Y eso que se está cuidando», dice ella. Isidro mira al piso. Hay otra cosa que no ha contado.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer joven y su madre revisan juntas una tableta sentadas a la mesa, con un pastillero al lado.',
      pie: 'Quien cuida también compra, cocina y aconseja. Por eso las preguntas sobre la sal y los suplementos se le hacen a toda la casa.',
    },
    {
      tipo: 'revista', despuesDe: 1,
      src: '/img/clases/colageno-en-el-corazon-en-tres-grados.webp', ancho: 778, alto: 333,
      credito: { fuente: 'Cui Y, Cao Y, Song J, et al. J Cardiovasc Magn Reson. 2018;20:25, figura 2', url: 'https://doi.org/10.1186/s12968-018-0445-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Seis paneles de músculo cardíaco al microscopio: de a hasta c, el rojo de la cicatriz ocupa cada vez más espacio entre las células amarillas.',
      pie: 'Tejido de corazones retirados durante un trasplante. En amarillo, las células que se contraen. En rojo, el colágeno, que no se contrae. Fíjate en a, b y c: ocupa 12, 26 y 43 % de la muestra. Los paneles d, e y f muestran cómo el programa separa el rojo para medirlo. La aldosterona es una de las señales que favorecen ese rojo.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/electrocardiograma-con-potasio-alto-y-pulso-lento.webp', ancho: 767, alto: 560,
      credito: { fuente: 'Lei M, Cao Y, Yuan M, et al. Front Med (Lausanne). 2024;11:1405494, figura 1', url: 'https://doi.org/10.3389/fmed.2024.1405494', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Electrocardiograma con pocos latidos, muy separados, complejos anchos y ondas T altas y puntiagudas.',
      pie: 'Un hombre de noventa y dos años con diarrea de seis horas. Tomaba benazepril, espironolactona, metoprolol, furosemida y amlodipino. Su potasio llegó a 7,3 y el pulso bajó a 26. Con tratamiento en urgencias, a las cinco horas estaba en 75 [7]. Su fracción de eyección no era baja, pero la combinación es la misma que ves todos los días.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/ginecomastia-en-mamografia.webp', ancho: 709, alto: 457,
      credito: { fuente: 'Önder Ö, Azizova A, Durhan G, et al. Insights Imaging. 2020;11:27, figura 4', url: 'https://doi.org/10.1186/s13244-019-0834-3', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Cuatro mamografías de hombres: en A, B y C se ve tejido mamario blanco detrás del pezón con formas distintas; en D solo hay grasa.',
      pie: 'Mamografías de cuatro hombres. En A, B y C hay tejido de la mama crecido, cada uno con una forma distinta. En D hay solo grasa. No se sabe si estos hombres tomaban espironolactona. Sirven para entender que el cambio es real, y que se examina.',
    },
  ],
  activacion: [
    { pregunta: 'Si le quitas sodio a la sal, ¿con qué crees que la rellenan?', respuesta: 'Muchas veces con cloruro de potasio, que también sabe salado. Para la mayoría no es problema. Para quien toma espironolactona y un IECA, puede ser peligroso.' },
    { pregunta: 'La espironolactona es un diurético débil. ¿Por qué será parte del tratamiento del corazón?', respuesta: 'Porque no está ahí para hacer orinar. Bloquea la aldosterona, una hormona que retiene sodio y favorece cicatriz en el corazón. Con dosis pequeñas ya evita muertes.' },
  ],
  objetivos: [
    'Explicar qué hace la aldosterona en la insuficiencia cardíaca y qué se gana al bloquearla.',
    'Verificar el potasio y la filtración antes de empezar, y ubicar los laboratorios que siguen.',
    'Decidir qué hacer ante un potasio alto y encontrar la causa que lo empujó.',
    'Diferenciar espironolactona, eplerenona y finerenona por evidencia, indicación y efectos hormonales.',
  ],
  conceptos: [
    { icono: 'Droplet', termino: 'Aldosterona', definicion: 'Hormona de las glándulas suprarrenales. Hace que el riñón guarde sodio y elimine potasio. En exceso favorece cicatriz en el corazón y los vasos [1].' },
    { icono: 'Lock', termino: 'ARM', definicion: 'Antagonista del receptor mineralocorticoide. Ocupa el sitio donde actuaría la aldosterona.' },
    { icono: 'Flag', termino: 'Hiperpotasemia', definicion: 'Potasio alto en la sangre. Puede no dar síntomas y aun así alterar el ritmo del corazón. Por eso se mide, no se adivina.' },
    { icono: 'Users', termino: 'Ginecomastia', definicion: 'Crecimiento del tejido de la mama en un hombre, a veces con dolor. La espironolactona puede causarla porque también se une a receptores de hormonas sexuales [2].' },
  ],
  mapa: {
    centro: 'Bloquear la aldosterona',
    ramas: [
      { titulo: 'Qué frena', icono: 'Lock', nodos: ['Retención de sodio', 'Cicatriz en el corazón'] },
      { titulo: 'Con evidencia en FEVI reducida', icono: 'CheckCircle2', nodos: ['Espironolactona', 'Eplerenona'] },
      { titulo: 'En otro terreno', icono: 'MapPin', nodos: ['Finerenona, FEVI de 40 % o más'] },
      { titulo: 'Antes de empezar', icono: 'ClipboardCheck', nodos: ['Potasio', 'Filtración del riñón'] },
      { titulo: 'Después', icono: 'CalendarClock', nodos: ['1 semana', '4 semanas', 'Cada 6 meses'] },
      { titulo: 'Pregunta por', icono: 'Search', nodos: ['Sal de potasio', 'Antiinflamatorios', 'Dolor en el pecho'] },
    ],
  },
  secciones: [
    {
      titulo: 'La tierra que se endurece',
      parrafos: [
        'Isidro lo entiende mejor que muchos, porque conoce el suelo. Cuando a un cultivo se le va la mano con las sales, la tierra retiene mal el agua, se compacta y la raíz deja de crecer. Se puede regar más. La planta igual se marchita.',
        'Al corazón le pasa algo parecido con la aldosterona. Esta hormona le ordena al riñón guardar sodio, y con el sodio se queda el agua. Hasta ahí, es un problema de líquido. Pero también actúa sobre el propio músculo. Lo inflama y favorece que se llene de colágeno [1]. **Un corazón con cicatriz se contrae peor, se llena peor y conduce mal la electricidad.**',
        'El IECA o el ARNI frenan parte de esa cadena, no toda. Por eso la aldosterona tiene su propio bloqueador.',
        'El precio del bloqueo es fácil de deducir. Si la aldosterona guarda sodio y bota potasio, al bloquearla se pierde sodio y **se guarda potasio**. El mismo efecto que protege explica el riesgo. No son dos historias.',
      ],
    },
    {
      titulo: 'Una dosis pequeña para gente muy enferma',
      parrafos: [
        'En los años noventa la espironolactona era un diurético viejo que pocos usaban. Unos investigadores les dieron veinticinco miligramos al día a personas con insuficiencia cardíaca grave. Esa cantidad hace orinar poco. El ensayo se detuvo antes de tiempo. Con placebo había muerto cuarenta y seis por ciento. Con espironolactona, **treinta y cinco por ciento** [3].',
        'Son once personas menos por cada cien. Y las muertes súbitas también bajaron, algo que un diurético no explica.',
        'Quedaba una duda razonable: ¿serviría también para quien apenas se cansa subiendo escaleras? Otro ensayo probó eplerenona en personas con síntomas leves y fracción de eyección de treinta y cinco por ciento o menos. También se detuvo antes. Las muertes cardiovasculares o las hospitalizaciones por el corazón pasaron de veintiséis a dieciocho de cada cien [4].',
        'Así que nadie debería esperar a estar grave para recibirla. Cuando revises una fórmula con ARNI y betabloqueador pero sin esta familia, pregunta por qué falta. A veces hay una buena razón. Muchas veces la única razón es el susto.',
      ],
    },
    {
      titulo: 'Lo que pasó cuando todos la formularon',
      parrafos: [
        'La buena noticia del primer ensayo corrió rápido. En la provincia de Ontario, en Canadá, las fórmulas de espironolactona en personas mayores que ya tomaban un IECA se multiplicaron por más de cuatro. Y al mismo tiempo ocurrió otra cosa. Las hospitalizaciones por potasio alto pasaron de dos a once por cada mil personas, y **también subieron las muertes por esa causa** [5].',
        'El medicamento era el mismo. Lo distinto era la vigilancia. En un ensayo te sacan sangre a tiempo. En la vida real la cita se aplaza, el laboratorio queda lejos y nadie llama. Un estudio más reciente encontró que apenas veinticuatro de cada cien personas que empezaban tuvieron todos los controles recomendados [6].',
        'Aquí la farmacia cambia el resultado. Ves a la persona cada mes, cuando el médico la ve cada seis. Una pregunta basta: «¿Cuándo fue tu último potasio?». Si no se acuerda, ya encontraste algo.',
        'Hay un momento en que el calendario no sirve. Con diarrea, vómito o fiebre, la persona se deshidrata, el riñón filtra menos y el potasio puede subir en horas. Ahí no se espera el control de los seis meses. Se llama ese mismo día.',
      ],
    },
    {
      titulo: 'Tres nombres, dos terrenos',
      parrafos: [
        'La espironolactona y la eplerenona son parientes, y las dos tienen ensayos con menos muertes en fracción de eyección reducida. La primera es más barata y más conocida. La segunda es más selectiva y suele costar más [8].',
        'La finerenona es otra molécula, sin estructura de esteroide. Suena bien. ¿La usarías en Isidro, que tiene la fracción de eyección en treinta y uno?',
        'El ensayo grande de finerenona incluyó personas con fracción de eyección de **cuarenta por ciento o más**. Redujo el conjunto de muertes cardiovasculares y episodios de empeoramiento [9]. Isidro no habría podido entrar. En su terreno hay estudios cortos, que miraron un marcador en la sangre, y un ensayo grande que aún no entrega resultados. Ese ensayo recibe a quienes no toleran o no pueden usar las otras dos [10]. En Estados Unidos no está aprobada para la fracción de eyección reducida [1].',
        'Puede que mañana se demuestre que sirve. Hoy no se sabe. Y «no se sabe» es una respuesta profesional, sobre todo cuando existen dos opciones que sí se probaron.',
      ],
    },
    {
      titulo: 'Lo que un hombre no cuenta delante de su hija',
      parrafos: [
        'Le pides a Tatiana que busque en su celular una foto de la etiqueta de la sal. Mientras ella se ocupa, le preguntas a Isidro en voz baja: «¿Has notado dolor o hinchazón en el pecho, detrás de la tetilla?». Se demora en contestar. «Hace como un mes. Pensé que era cáncer. Me la estoy tomando un día sí y otro no, a ver si se quita».',
        'La espironolactona se parece tanto a una hormona que también se une a los receptores de las hormonas sexuales. En el ensayo de los años noventa, **diez de cada cien hombres** tuvieron crecimiento o dolor en las mamas, contra uno de cada cien con placebo [3]. En las mujeres puede desordenar la menstruación.',
        'La eplerenona casi no toca esos receptores. En su ensayo después de un infarto, le pasó a cerca de uno de cada doscientos hombres [2]. Por eso el cambio entre las dos es una salida real, y permite no perder la familia.',
        'El dolor suele mejorar al suspenderla, aunque el tejido no siempre desaparece del todo [1]. Contarlo pronto importa. Y cualquier bulto duro, de un solo lado o con secreción, lo revisa un médico, sin asumir que es la tableta.',
        'Nadie se lo había preguntado. Él tampoco lo iba a decir.',
      ],
    },
    {
      titulo: 'Un frasco menos en la cocina',
      parrafos: [
        'Tatiana encuentra la foto. En la lista de ingredientes, el primero es cloruro de potasio. Se queda callada un momento. «Entonces fui yo». No fue ella. Fue una etiqueta que dice «sana» y no dice para quién.',
        'El potasio de 5,7 no se guarda para la próxima cita. Preguntas si hay debilidad, palpitaciones o desmayo. No hay. Llamas al médico y le cuentas todo junto: el número, la sal, el dolor en el pecho y que la toma día de por medio. Con esos cuatro datos la decisión es distinta de la que habría tomado con uno solo.',
        'Lo más fácil sería quitarle la espironolactona y no volver a hablar del tema. Pero el potasio alto tenía una causa, y la causa estaba en la mesa del comedor. La revisión de 2026 lo plantea así: la meta no es tener un laboratorio perfecto a costa de perder el tratamiento, sino evitar el potasio peligroso y **conservar el beneficio** siempre que se pueda [8].',
        'El médico suspendió la espironolactona unos días, pidió un electrocardiograma esa tarde y repitió el examen. La sal se fue de la cocina. Con el potasio en 4,6, le formuló eplerenona, con un nuevo laboratorio a la semana.',
        'En mayo Isidro volvió, en plena temporada, con las manos manchadas de tierra. Dejó sobre el mostrador un ramo de claveles rojos. Tatiana aclaró que eran por el Día de la Madre y que les habían sobrado. Él esperó a que ella saliera. «Ya no me duele», dijo. «Gracias por preguntarme pasito».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Qué cambia cuando se bloquea la aldosterona',
      alt: 'El mismo bloqueo elimina sodio, frena la cicatriz del corazón y hace que se guarde potasio.',
      origen: 'El medicamento ocupa el receptor de la aldosterona',
      nodos: [
        { dibujo: 'rinon', titulo: 'En el riñón, sodio', efecto: 'Se elimina más', texto: 'Con el sodio sale algo de agua. Con las dosis del corazón, el efecto es pequeño.', tono: 'bien' },
        { dibujo: 'corazon', titulo: 'En el corazón', efecto: 'Menos cicatriz', texto: 'Se frena la inflamación y la acumulación de colágeno.', tono: 'bien' },
        { dibujo: 'vaso', titulo: 'En la sangre, potasio', efecto: 'Se guarda más', texto: 'Es el riesgo que obliga a medir. Aumenta con un IECA, con sal de potasio y con deshidratación.', tono: 'alto' },
      ],
      resultado: 'El beneficio y el riesgo salen del mismo receptor.',
      fuente: 'referencias 1 y 8.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Cuándo se mide el potasio',
      alt: 'El potasio y el riñón se revisan antes, a la semana, a las cuatro semanas y cada seis meses, y también ante cualquier diarrea.',
      hitos: [
        { cuando: 'Antes', titulo: 'Punto de partida', texto: 'Para empezar espironolactona, potasio de 5,0 o menos y filtración mayor de 30 [1].', tono: 'normal' },
        { cuando: '1 semana', titulo: 'Primer control', texto: 'Potasio y creatinina. Es el que más se olvida.', tono: 'alerta' },
        { cuando: '4 semanas', titulo: 'Segundo control', texto: 'También después de cada cambio de dosis [8].', tono: 'alerta' },
        { cuando: 'Cada 6 meses', titulo: 'Para siempre', texto: 'Más seguido si el riñón filtra poco o si el potasio estuvo en el límite.', tono: 'normal' },
        { cuando: 'Cualquier día', titulo: 'Diarrea, vómito o fiebre', texto: 'Llamar al médico ese mismo día. No se espera el control.', tono: 'alto' },
      ],
      nota: 'Los plazos vienen de recomendaciones de Estados Unidos. Si el médico pide controles más cercanos, valen los del médico.',
      fuente: 'referencias 1, 6 y 8.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Tres bloqueadores que no son intercambiables',
      alt: 'Espironolactona y eplerenona tienen evidencia en fracción de eyección reducida; la finerenona la tiene desde 40 % en adelante.',
      columnas: ['Qué mirar', 'Espironolactona', 'Eplerenona', 'Finerenona'],
      filas: [
        ['¿FEVI reducida?', 'Sí, menos muertes [3]', 'Sí, menos muertes [4]', 'Sin ensayo de resultados terminado [10]'],
        ['¿FEVI de 40 % o más?', 'Resultado dudoso', 'Sin ensayo propio', 'Sí, menos eventos [9]'],
        ['Dosis en el corazón', '12,5 a 25 mg al día; meta de 25 a 50 mg', '25 mg al día o cada dos días; meta de 50 mg', 'No aplica en FEVI reducida'],
        ['Efectos hormonales', 'Frecuentes', 'Raros', 'Mínimos'],
        ['Ojo con', 'Potasio y riñón', 'Potasio y medicamentos que frenan CYP3A4', 'Potasio y medicamentos que frenan CYP3A4'],
      ],
      nota: 'Con filtración entre 30 y 50 se empieza con menos. Un inhibidor de CYP3A4, incluso el jugo de toronja, puede subir la eplerenona y la finerenona.',
      fuente: 'referencias 1, 2, 8 y 10.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Tres cosas de la cocina y el cajón',
      texto: 'Sal «baja en sodio» con cloruro de potasio, suplementos de potasio y antiinflamatorios comprados sin fórmula. Pregunta por las tres cada vez que entregues un antagonista de la aldosterona.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer empezó espironolactona hace cinco semanas y viene por la segunda caja. No le han hecho ningún examen. Se siente muy bien. ¿Qué haces?',
      opciones: [
        { texto: 'Entregas y le recuerdas el control de los seis meses, porque se siente bien.', correcta: false, retro: 'El potasio alto puede no dar síntomas. A las cinco semanas ya debería tener dos controles: a la semana y a las cuatro [6].' },
        { texto: 'Le aconsejas dejarla hasta que consiga una cita con su cardiólogo.', correcta: false, retro: 'Suspenderla por tu cuenta le quita protección, y la cita puede tardar meses. Lo que falta es el examen, y eso se puede gestionar ya.' },
        { texto: 'Contactas al médico para que ordene potasio y creatinina esta semana.', correcta: true, retro: 'Eso es. Le ayudas a conseguir el examen y preguntas por sal de potasio, antiinflamatorios y diarrea.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Un hombre con fracción de eyección de 29 % leyó que la finerenona «es la moderna y no sube el potasio». Quiere cambiar su espironolactona, que tolera bien. ¿Qué le dices?',
      opciones: [
        { texto: 'Que en su caso la que tiene pruebas de evitar muertes es la que ya toma.', correcta: true, retro: 'Correcto. La finerenona se probó con fracción de eyección de 40 % o más [9]. Y también puede subir el potasio, así que exige los mismos exámenes.' },
        { texto: 'Que pida el cambio, porque lo que sirve en un corazón sirve en todos.', correcta: false, retro: 'Esa extensión es la que no se debe hacer. En fracción de eyección reducida todavía no hay un ensayo grande terminado [10].' },
        { texto: 'Que tome las dos en días alternos para juntar las ventajas de ambas.', correcta: false, retro: 'Sería duplicar el mismo bloqueo, con más riesgo de potasio alto y ningún respaldo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Revisa la espironolactona', texto: 'Abre la ficha y busca sus interacciones que suben el potasio. Cuenta cuántas se compran sin fórmula.', boton: 'Ver espironolactona', ruta: '/vademecum/espironolactona' },
    { titulo: 'El mismo potasio, visto desde el riñón', texto: 'Resuelve casos de enfermedad renal crónica, donde este bloqueo se cruza con una filtración baja.', boton: 'Resolver casos', ruta: '/casos-clinicos/enfermedad-renal-cronica' },
  ],
  ejemploResuelto: {
    titulo: '¿Se puede empezar hoy?',
    enunciado: 'A una mujer de sesenta y seis años con fracción de eyección de 33 % le formulan espironolactona 25 mg al día. Toma sacubitrilo con valsartán y bisoprolol. Su potasio es 4,7 y su filtración 42. En la bolsa trae cloruro de potasio en tabletas, que le dieron hace un año cuando le subieron la furosemida.',
    pasos: [
      { titulo: 'Revisa el potasio', accion: 'Tiene 4,7. Está por debajo de 5,0.', porque: 'Ese es el corte prudente para empezar espironolactona [1].' },
      { titulo: 'Revisa el riñón', accion: 'Filtra 42: mayor de 30, pero menor de 50.', porque: 'En ese rango se recomienda empezar con menos: 12,5 mg al día o 25 mg cada dos días [1].' },
      { titulo: 'Busca lo que ya aporta potasio', accion: 'Encuentras las tabletas de cloruro de potasio.', porque: 'Al empezar este bloqueador, los suplementos se retiran [8]. Con el sacubitrilo con valsartán ya hay otro freno que guarda potasio.' },
      { titulo: 'Llama con una propuesta clara', accion: 'Preguntas dos cosas: si suspende el suplemento y si prefiere una dosis de inicio menor.', porque: 'El medicamento es correcto. Lo que hay que ajustar es el punto de partida, y eso lo define quien formula.' },
      { titulo: 'Deja fechado el control', accion: 'Antes de que se vaya, anotas el día del examen: dentro de una semana, y otro a las cuatro.', porque: 'Sin fecha, ese control es el que se pierde [6].' },
    ],
    conclusion: 'Sí conviene empezar, con una dosis menor, sin el suplemento y con el primer potasio en una semana.',
  },
  practica: {
    titulo: 'Dos potasios, dos conductas',
    objetivo: 3,
    enunciado: 'Dos hombres toman espironolactona 25 mg al día. El primero tiene potasio de 5,6, sin síntomas, y desde hace dos semanas usa ibuprofeno para un hombro. El segundo tiene potasio de 6,2, lleva dos días con diarrea y se siente muy débil.',
    preguntas: ['¿A cuál mandas a urgencias, y por qué?', '¿Qué le dices al primero hoy?', '¿Qué suele hacer el médico con la dosis en cada caso?'],
    pistas: ['Mira el número y también cómo está la persona.', 'En el primero hay una causa que se compró sin fórmula.', 'Hay un corte para bajar la dosis y otro para detenerla.'],
    solucion: [
      'Al segundo. Un potasio de 6 o más, con debilidad y deshidratación, puede alterar el ritmo en horas. Va a urgencias ya y no toma otra dosis en el camino.',
      'Al primero le pides que deje el ibuprofeno, preguntas por sal de potasio y llamas al médico hoy para repetir el examen pronto.',
      'Con potasio entre 5,5 y 5,9 suele reducirse la dosis a la mitad. Con 6,0 o más se suspende, y se piensa en volver cuando baje de 5,5 [1]. La decisión es del médico.',
      'En los dos, suspender no tiene por qué ser para siempre. Quitada la causa, se busca recuperar la protección.',
    ],
  },
  caso: {
    titulo: 'Un antibiótico de cinco días',
    objetivo: [2, 3],
    contexto: 'Una mujer de setenta y un años con fracción de eyección de 34 % toma enalapril, carvedilol y espironolactona 25 mg. Su último potasio, hace un mes, fue 4,9. Hoy trae una fórmula de urgencias para una infección urinaria: trimetoprim con sulfametoxazol durante cinco días.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La entregas tranquilo, porque el potasio de hace un mes estaba en el rango normal.', correcta: false, retro: 'Ese número es de antes del antibiótico. El trimetoprim hace que el riñón guarde potasio, y se suma al enalapril y a la espironolactona [8].' },
      { texto: 'Le dices que suspenda la espironolactona los cinco días y la retome al terminar.', correcta: false, retro: 'Puede que el médico lo decida así, pero no te corresponde ordenarlo. Además, existe la opción de cambiar el antibiótico.' },
      { texto: 'La entregas y le recomiendas comer menos banano mientras termina el tratamiento.', correcta: false, retro: 'El banano no es el problema aquí. Lo que sube el potasio es la suma de tres medicamentos.' },
      { texto: 'Llamas a quien formuló para proponer otro antibiótico o, si no se puede, control de potasio.', correcta: true, retro: 'Correcto. Es una interacción que en una persona mayor puede actuar en pocos días. Cambiar el antibiótico es lo más sencillo, y la terapia del corazón queda intacta.' },
    ],
  },
  errores: [
    { error: 'No formularla ni reclamarla «por si sube el potasio».', correccion: 'El riesgo se maneja con exámenes. No tomarla también tiene un costo: once muertes más por cada cien en el ensayo con enfermedad grave [3].' },
    { error: 'Recomendar sal baja en sodio sin leer de qué está hecha.', correccion: 'Si tiene cloruro de potasio, no es para quien usa esta familia. Sugiere ajo, limón o hierbas.' },
    { error: 'Cambiar espironolactona por finerenona en fracción de eyección reducida.', correccion: 'La finerenona se probó desde 40 % en adelante [9]. Si el problema es hormonal, el cambio con respaldo es a eplerenona.' },
    { error: 'Esperar a que el hombre cuente que le duele el pecho.', correccion: 'Pregúntalo tú, en privado. Quien se avergüenza suele dejar el medicamento sin avisar.' },
    { error: 'Seguir igual durante una diarrea.', correccion: 'La deshidratación y este bloqueo pueden subir el potasio en horas [7]. Se llama al médico el mismo día.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el beneficio y el riesgo tienen el mismo origen?', respuesta: 'Porque la aldosterona guarda sodio, favorece cicatriz y elimina potasio. Al bloquearla se corrige lo primero, y a cambio se guarda potasio.' },
    { objetivo: 2, pregunta: '¿Qué miras antes de empezar y cuándo se repite?', respuesta: 'Potasio de 5,0 o menos y filtración mayor de 30. Se repite a la semana, a las cuatro semanas y cada seis meses, y ante cualquier enfermedad con deshidratación.' },
    { objetivo: 3, pregunta: 'El potasio está en 6,1. ¿Qué haces?', respuesta: 'Contacto médico inmediato, o urgencias si hay síntomas. Con 6,0 o más se suspende. Buscas la causa: sal de potasio, antiinflamatorios, trimetoprim o deshidratación.' },
    { objetivo: 4, pregunta: '¿Qué se sabe de la finerenona en la fracción de eyección reducida?', respuesta: 'Poco. Hay estudios cortos con un marcador en sangre y un ensayo grande sin resultados todavía. Su evidencia es de fracción de eyección de 40 % o más.' },
    { objetivo: 4, pregunta: 'Un hombre tiene dolor en las mamas con espironolactona. ¿Cuál es la salida?', respuesta: 'Informar al médico para que lo examine y considere eplerenona. Así no se pierde la protección.' },
  ],
  resumen: [
    'La aldosterona retiene sodio y llena de cicatriz el corazón. Bloquearla evita muertes [3,4].',
    'Potasio y filtración antes de empezar, a la semana, a las cuatro semanas y cada seis meses.',
    'Un potasio alto tiene causa: sal de potasio, antiinflamatorios, trimetoprim o diarrea. Búscala.',
    'Si duelen las mamas, existe la eplerenona. Pregunta en privado.',
    'La finerenona tiene evidencia desde 40 % de fracción de eyección. En la reducida, todavía no se sabe.',
  ],
  referencias: [MICHOS, BOGIN, RALES, EMPHASIS, JUURLINK, BEAVERS, LEI, CRACIUN,
    FINEARTS, VANSPALL],
  keywords: ['espironolactona insuficiencia cardíaca', 'eplerenona', 'finerenona', 'antagonista mineralocorticoide', 'potasio alto', 'hiperpotasemia', 'ginecomastia por espironolactona', 'sal de potasio', 'FEVI reducida'],
};
