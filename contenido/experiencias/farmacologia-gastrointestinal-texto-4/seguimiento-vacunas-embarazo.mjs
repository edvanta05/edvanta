/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: guía AGA de colitis (2024) y de Crohn (2025), resúmenes de la
 *     guía BSG 2025, consenso australiano de evaluación y vacunas (Leong 2025),
 *     guía canadiense de vacunas vivas (2021), Sousa 2024 (reproducción), Chen
 *     2025 (riñón), Moss 2022, Faye 2026 y Turbayne 2022;
 *   resumen: STRIDE-II (2021) y consenso mundial de embarazo (2025).
 *
 * No se pudo abrir el texto completo del consenso mundial de embarazo ni la guía
 * ECCO: sus recomendaciones se citan solo a través de Sousa 2024.
 * No se encontró una fuente abierta con el intervalo en semanas entre una vacuna
 * viva y el inicio del biológico: la clase no da una cifra. Tampoco se afirma qué
 * vacunas trae el esquema colombiano.
 *
 * Divergencias que se muestran: vacunas vivas en bebés expuestos (6 a 12 meses en
 * Sousa/ECCO/EMA; la guía canadiense no hizo recomendación); suspensión del
 * metotrexato y de los JAK antes del embarazo; control renal con mesalazina.
 *
 * Cálculo propio: 8 reacciones de 215 = 3,7 % (coincide con la fuente).
 */
import { STRIDE, AGACU, BSGCU, TURBAYNE, RINON, MOSS, AGACROHN, MAYORES, LEONG, CAG, EMBARAZO, PREGNANCY } from './fuentes.mjs';

export default {
  titulo: 'Monitorización, vacunación y embarazo en pacientes con EII',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hasta aquí hablamos de medicamentos. Hoy hablamos de fechas: la del examen, la de la vacuna y la de un bebé que viene en camino. Casi todo lo que sale mal en esta enfermedad empieza con una fecha que nadie anotó.' },
  objetivo: 'El objetivo de esta clase es que puedas armar el calendario de una persona con enfermedad inflamatoria intestinal: qué se mide y cuándo, qué vacunas van antes, qué medicamentos siguen en el embarazo y cuáles no.',
  gancho: {
    titulo: 'La mujer de las colmenas',
    texto: 'Adriana cría abejas en las afueras de Villa de Leyva. Tiene treinta y un años y sabe que una colmena no se abre en cualquier fecha. Hace tres semanas supo que está embarazada. Esa misma noche leyó en un foro que los biológicos le hacen daño al bebé, y la jeringa de adalimumab se quedó en la nevera, detrás de la miel. Ya van dos dosis sin poner. Tiene enfermedad de Crohn y llevaba un año y medio sin una sola molestia. Hoy entra a tu farmacia por ácido fólico. Pide también algo para el cólico. «Es normal con el embarazo, ¿cierto?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Un grupo de personas conversa alrededor de una mesa con una profesional que muestra un folleto ilustrado.',
      pie: 'Las dudas sobre embarazo y vacunas se resuelven mejor antes de que haya una prueba positiva.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pared-intestinal-en-ecografia.webp', ancho: 708, alto: 388,
      alt: 'Ecografía del intestino en dos cortes. Unas marcas amarillas miden la pared: entre 5,6 y 6,8 milímetros.',
      pie: 'Una pared intestinal engrosada, vista por ecografía. Las marcas amarillas la miden: llega a 6,8 milímetros. En el estudio se consideró anormal por encima de tres. Los pacientes eran niños, y el grosor no dice por sí solo cuál es la causa. Sirve porque no usa radiación, no duele y se puede repetir.',
      credito: { fuente: 'Dell’Era A, Cannatelli R, Ferretti F, et al. J Ultrasound. 2023;26(4):815–22, figura 1', url: 'https://doi.org/10.1007/s40477-023-00800-9', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/resonancia-en-embarazo-con-crohn.webp', ancho: 600, alto: 664,
      alt: 'Resonancia del abdomen de una mujer embarazada. Se ve el feto en el útero y, a un lado, un asa de colon gruesa señalada con dos flechas.',
      pie: 'Resonancia de una mujer con Crohn en la semana diecinueve. En la parte inferior de la imagen se ve el útero con el bebé. La flecha continua marca vasos dilatados y la punteada, un tramo de colon engrosado: la enfermedad estaba activa. En el embarazo se busca la inflamación con métodos sin radiación, no se deja de buscar.',
      credito: { fuente: 'Stern MD, Kopylov U, Ben-Horin S, et al. BMC Gastroenterol. 2014;14:146, figura 1', url: 'https://doi.org/10.1186/1471-230X-14-146', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si una persona con esta enfermedad se siente bien, ¿para qué medirle algo?',
      respuesta: 'Porque la inflamación puede volver antes que los síntomas, y porque varios medicamentos hacen daño sin avisar. Las dos cosas se ven primero en un examen.',
    },
    {
      pregunta: '¿Qué será más peligroso para un embarazo: el tratamiento o la enfermedad activa?',
      respuesta: 'Casi siempre, la enfermedad activa. Se relaciona con parto antes de tiempo, bajo peso y pérdidas. La mayoría de los tratamientos puede seguir, con excepciones que hay que conocer.',
    },
  ],
  objetivos: [
    'Armar el calendario de exámenes según el medicamento y el momento del tratamiento.',
    'Decidir qué vacunas se pueden poner antes y durante la inmunosupresión.',
    'Distinguir qué medicamentos siguen en el embarazo y la lactancia y cuáles se suspenden antes.',
    'Orientar sobre las vacunas del bebé expuesto a un biológico antes de nacer.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Tratar por objetivos', definicion: 'Fijar metas con fecha y ajustar el tratamiento si no se cumplen. No basta con sentirse mejor.' },
    { icono: 'TestTube', termino: 'Calprotectina fecal', definicion: 'Una proteína de los neutrófilos que se mide en la materia fecal. Sube cuando el intestino está inflamado.' },
    { icono: 'ShieldCheck', termino: 'Vacuna no viva', definicion: 'La que no contiene un microbio capaz de multiplicarse. Se puede poner durante el tratamiento.' },
    { icono: 'Biohazard', termino: 'Vacuna viva', definicion: 'La que lleva un microbio debilitado. En alguien con las defensas frenadas podría causar la enfermedad.' },
    { icono: 'Users', termino: 'Paso por la placenta', definicion: 'El transporte de anticuerpos de la madre al bebé. Aumenta en la segunda mitad del embarazo y también lleva biológicos.' },
  ],
  mapa: {
    centro: 'Tres calendarios para una persona',
    ramas: [
      { titulo: 'Laboratorio', icono: 'TestTube', nodos: ['Calprotectina para la inflamación', 'Hemograma e hígado con tiopurinas', 'Creatinina con mesalazina', 'Lípidos con inhibidores JAK'] },
      { titulo: 'Vacunas', icono: 'ShieldCheck', nodos: ['Revisar al diagnóstico', 'No vivas: en cualquier momento', 'Vivas: antes, nunca durante'] },
      { titulo: 'Embarazo', icono: 'Users', nodos: ['Buscarlo en remisión', 'Los biológicos siguen', 'Metotrexato y JAK se suspenden antes'] },
      { titulo: 'Bebé', icono: 'CalendarClock', nodos: ['Vacunas no vivas a tiempo', 'Vivas: decisión con pediatría', 'Un carné con la última dosis'] },
    ],
  },
  secciones: [
    {
      titulo: 'Sentirse bien no es la meta completa',
      parrafos: [
        'Un apicultor no espera a que las abejas se mueran para revisar la colmena. Levanta la tapa cuando todo parece en orden. Con esta enfermedad ocurre igual.',
        'Un grupo internacional reunió a expertos y revisó cientos de estudios para escribir las metas. A corto plazo, que se alivien los síntomas y que bajen los marcadores de inflamación. A largo plazo, que la mucosa sane y que la persona recupere su vida: su trabajo, su energía, su calidad de vida [1].',
        'Esas metas tienen fecha. Con una terapia avanzada, la guía estadounidense propone buscar una respuesta en los primeros tres meses. La remisión de síntomas y exámenes, entre los tres y los seis. La mejoría en la endoscopia, entre los seis y los doce [2].',
        'La calprotectina ayuda a no hacer una colonoscopia cada vez que hay una duda. En colitis, la guía británica lee así los valores: por debajo de cien microgramos por gramo, es probable que la mucosa esté tranquila. Por encima de doscientos, conviene pensar en mirar otra vez [3]. En medio queda una zona gris, y ahí importa más la tendencia que un número suelto.',
        'Adriana llevaba dieciocho meses bien. Su última calprotectina, antes del embarazo, fue de 60. Ese dato, guardado en tu perfil, hoy vale mucho.',
      ],
    },
    {
      titulo: 'Un examen para cada medicamento',
      parrafos: [
        'La otra mitad del laboratorio no busca la enfermedad. Busca el daño del tratamiento. Y cada medicamento esconde el suyo en un lugar distinto.',
        'Las tiopurinas lo esconden en la médula y el hígado. Cuando se usan con alopurinol, el control es cada dos semanas al comienzo [4]. Ya estables, cada tres a seis meses [5]. La mesalazina lo esconde en el riñón: una vez al año, según la guía británica, o cada seis meses, según otros autores [5,6]. Los inhibidores JAK mueven los lípidos, que se repiten entre cuatro y seis semanas después de empezar [7].',
        'El corticoide lo esconde en el hueso. Una revisión de 2026 pide densidad ósea desde el diagnóstico, y con más razón si hubo ciclos repetidos [8]. Los inmunomoduladores y los anti-TNF, en la piel.',
        'Y está el cáncer de colon. Con años de inflamación, el riesgo sube a partir del séptimo, más o menos. La colonoscopia de vigilancia se programa cada uno a cinco años, según el riesgo de cada persona [8].',
        'No tienes que pedir nada de esto. **Tienes que saber cuál falta.** Una nota corta al médico, «no encuentro creatinina desde marzo», puede evitar un daño que nadie estaba buscando.',
      ],
    },
    {
      titulo: 'La vacuna que se puede y la que no',
      parrafos: [
        'Hay una pregunta que ordena todo el tema. ¿La vacuna está viva?',
        'Las que no están vivas se pueden poner en cualquier momento. Influenza, neumococo, hepatitis B, tétanos, virus del papiloma, COVID-19 y la recombinante contra el zóster están en ese grupo. Un consenso australiano las pide o las ofrece antes de una terapia avanzada, según la edad y el riesgo [9]. Si ya empezó el tratamiento, igual se ponen. Quizá protejan un poco menos con anti-TNF. Menos es mejor que nada.',
        'Las vivas son otra historia. Sarampión, rubéola y paperas van juntas en una. También están la varicela y la fiebre amarilla. Si la persona es susceptible y todavía no recibe inmunosupresores, la guía canadiense recomienda poner la triple viral. Si ya los recibe, sugiere no hacerlo [10]. Con la fiebre amarilla el consenso australiano es más duro: está contraindicada durante la inmunosupresión, y se han descrito muertes [9].',
        '¿Cuántas semanas antes? Depende de la vacuna y del medicamento, y no hay una cifra única que sirva para todas. Lo que sí está claro es el orden. El carné se revisa el día del diagnóstico, no el día de la primera infusión.',
        'Pero hay un límite. Si la enfermedad es grave y el tratamiento no puede esperar, no se retrasa por una vacuna [10]. Y en el embarazo, las vivas no se ponen [9].',
      ],
    },
    {
      titulo: 'Antes de que haya una prueba positiva',
      parrafos: [
        'La conversación sobre el embarazo suele llegar tarde. Debería empezar con el diagnóstico, y volver entre tres y seis meses antes de buscarlo [11].',
        'La primera recomendación no habla de medicamentos. Habla de calma. Lo ideal es llevar al menos tres meses en remisión, sin corticoides, antes de concebir [11]. Quien empieza el embarazo con la enfermedad activa tiene más riesgo de bajo peso, de pérdida y de muerte fetal [3].',
        'Después se revisa la fórmula. Hay dos grupos que se suspenden antes. El metotrexato, entre tres y seis meses según una revisión europea, o tres según la guía británica. Los inhibidores JAK, cuatro semanas en la primera y tres meses en la segunda [3,11]. Cuando las fuentes difieren así, la fecha la fija el médico. Tú te aseguras de que exista.',
        'Con sulfasalazina hay un detalle fácil de pasar por alto. La mujer necesita más ácido fólico, dos miligramos al día. El hombre suele cambiarse a mesalazina, porque la sulfasalazina baja sus espermatozoides mientras la toma [11].',
        'Y ya que hablamos de ellos: los hombres pueden seguir con tiopurinas y biológicos cuando buscan un hijo. Los datos actuales también permiten el metotrexato [11]. Muchos lo suspenden por miedo, y recaen.',
      ],
    },
    {
      titulo: 'Nueve meses con tratamiento',
      parrafos: [
        'Volvamos a la jeringa detrás de la miel.',
        'El adalimumab es un anticuerpo. En las primeras semanas casi no atraviesa la placenta. Pasa más desde el segundo trimestre. Con todo, al reunir casi siete mil embarazos con anti-TNF, los resultados fueron parecidos a los de la población general [11]. La guía británica recomienda continuar los anti-TNF, el vedolizumab y el ustekinumab durante todo el embarazo y la lactancia [3].',
        'Antes se aconsejaba parar en el tercer trimestre. En un estudio francés, quienes pararon antes de la semana veinticuatro recayeron más, y sus bebés no tuvieron menos infecciones [11]. Otros autores no encontraron ese aumento de recaídas. Con todo sobre la mesa, la recomendación es seguir. En ese estudio, **suspender no protegió al bebé y expuso a la madre**.',
        'Un consenso mundial de 2025 lo resume en un principio que vale la pena repetir en el mostrador: la salud de la madre es lo que mejor cuida la salud del bebé [12].',
        'También siguen la mesalazina y, si ya la tomaba, la azatioprina. Lo que no se hace es empezar una tiopurina en pleno embarazo: es lenta y puede traer pancreatitis [3,11]. Los corticoides se usan si hace falta, vigilando la glucosa. Y para saber si hay inflamación, la calprotectina sigue siendo útil. La hemoglobina y la albúmina cambian por el embarazo mismo y engañan [11].',
        'Le dices a Adriana lo que piensas. El cólico quizá no sea del embarazo. Llamas a su gastroenteróloga desde el mostrador.',
      ],
    },
    {
      titulo: 'El carné del bebé',
      parrafos: [
        'La calprotectina salió en 410. El Crohn estaba despertando. Adriana volvió a su adalimumab esa semana, y en la doce el cólico ya no estaba. Te pidió que le apuntaras las fechas en la libreta donde lleva las colmenas.',
        'En el séptimo mes trajo otra pregunta. La suegra había oído que al bebé no se le podían poner vacunas. Es mitad cierto, y las mitades hay que separarlas.',
        'Las vacunas no vivas se ponen a tiempo, todas. Con las vivas hay que pensar. El adalimumab tarda unos cuatro meses en promedio en salir del cuerpo del bebé, y en algunos hasta nueve. El infliximab tarda siete en promedio y hasta doce [11]. Mientras tanto, un microbio vivo podría aprovecharse.',
        'La que más preocupa es la BCG, la de la tuberculosis. Se han reportado cinco muertes en bebés expuestos a anti-TNF [11]. Por eso la recomendación europea es esperar entre seis y doce meses para las vivas, o hasta que el medicamento no se detecte [11]. La guía canadiense prefirió no recomendar ni a favor ni en contra en los primeros seis meses [10]. Y donde hay mucha tuberculosis, esperar también tiene un costo.',
        'En los países que aplican la BCG al nacer, eso se decide **antes del parto**. En la sala de recién nacidos nadie va a preguntar por una jeringa.',
        'Martín nació en la semana treinta y nueve. En la primera hoja de su carné alguien pegó una nota: «Madre con adalimumab. Última dosis: 14 de agosto. Consultar antes de vacunas vivas». La letra es tuya. La miel que te mandaron también.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'Qué se espera después de empezar una terapia avanzada',
      alt: 'Respuesta de síntomas en los primeros tres meses, remisión clínica y de laboratorio de tres a seis meses y mejoría endoscópica de seis a doce.',
      hitos: [
        { cuando: 'Antes', titulo: 'Punto de partida', texto: 'Inflamación confirmada, infecciones descartadas, vacunas revisadas y exámenes de base.', tono: 'normal' },
        { cuando: 'Primeros 3 meses', titulo: 'Respuesta', texto: 'Menos deposiciones, menos sangre, menos dolor.', tono: 'alerta' },
        { cuando: '3 a 6 meses', titulo: 'Remisión', texto: 'Sin síntomas, y con proteína C reactiva y calprotectina controladas.', tono: 'bien' },
        { cuando: '6 a 12 meses', titulo: 'Mucosa', texto: 'La endoscopia muestra que el intestino mejoró o sanó.', tono: 'bien' },
      ],
      nota: 'Plazos de la guía AGA de colitis, 2024 [2]. Si una meta no se cumple, se revisa el plan.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Qué vigilar con cada tratamiento',
      alt: 'Mesalazina: creatinina. Tiopurinas y metotrexato: hemograma e hígado. Inhibidores JAK: lípidos y hemograma. Corticoides: hueso y glucosa.',
      columnas: ['Tratamiento', 'Qué se mide', 'Cuándo'],
      filas: [
        ['Mesalazina', 'Creatinina', 'Al empezar, a los 2 o 3 meses y luego cada año [5]; otros autores, cada 6 meses [6]'],
        ['Azatioprina', 'Hemograma y pruebas hepáticas', 'Seguidos al comienzo; estable, cada 3 a 6 meses [5]'],
        ['Metotrexato', 'Hemograma y pruebas hepáticas', 'De rutina durante el tratamiento [7]'],
        ['Anti-TNF', 'Tuberculosis y hepatitis B', 'Antes; tuberculosis cada año si hay riesgo de exposición [9]'],
        ['Inhibidores JAK', 'Lípidos, hemograma, hígado', 'Antes; lípidos de nuevo a las 4 a 6 semanas [7]'],
        ['Corticoides', 'Densidad ósea, glucosa, presión', 'Densidad ósea desde el diagnóstico [8]'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Se puede poner esta vacuna?',
      alt: 'Las vacunas no vivas se ponen siempre; las vivas, solo sin inmunosupresión y sin embarazo, y sin retrasar un tratamiento urgente.',
      preguntas: [
        {
          pregunta: '¿Es una vacuna viva?',
          respuestas: [
            { cuando: 'No', hacer: 'Se puede poner, antes o durante el tratamiento.', tono: 'bien' },
            { cuando: 'Sí', hacer: 'Seguir preguntando.', tono: 'alerta', sigue: true },
          ],
        },
        {
          pregunta: '¿Toma inmunosupresores o está embarazada?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No ponerla. Consultar con el equipo tratante.', tono: 'alto' },
            { cuando: 'No', hacer: 'Seguir.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El tratamiento puede esperar?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Ponerla ya y acordar con el médico la fecha de inicio.', tono: 'bien' },
            { cuando: 'No', hacer: 'Empezar el tratamiento. La vacuna no lo retrasa.', tono: 'alerta' },
          ],
        },
      ],
      nota: 'Elaboración propia a partir de la guía canadiense, 2021 [10], y del consenso australiano, 2025 [9]. En el embarazo, cada vacuna se confirma con obstetricia.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Embarazo y lactancia, medicamento por medicamento',
      alt: 'Mesalazina, tiopurinas ya iniciadas, anti-TNF, vedolizumab y ustekinumab continúan; metotrexato e inhibidores JAK se suspenden antes.',
      columnas: ['Medicamento', 'Embarazo', 'Lactancia'],
      filas: [
        ['Mesalazina', 'Continúa [11]', 'Compatible [11]'],
        ['Corticoides', 'Si hacen falta; vigilar glucosa [11]', 'Compatibles [11]'],
        ['Azatioprina', 'Continúa si ya la tomaba; no iniciarla [3]', 'Compatible [11]'],
        ['Anti-TNF', 'Continúan [3]', 'Compatibles [3]'],
        ['Vedolizumab y ustekinumab', 'Continúan [3]', 'Compatibles [3]'],
        ['Metotrexato', 'Contraindicado: suspender 3 a 6 meses antes [11]', 'Contraindicado [11]'],
        ['Tofacitinib y upadacitinib', 'Evitar: suspender entre 4 semanas y 3 meses antes [3,11]', 'Evitar [11]'],
      ],
      nota: '«Continúa» no quiere decir sin control: gastroenterología y obstetricia lo siguen juntas.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Nadie suspende sola',
      texto: 'Si una mujer con esta enfermedad te cuenta que está embarazada, la primera pregunta es: «¿Dejó algún medicamento?». Con metotrexato o un inhibidor JAK, se llama al médico ese mismo día. Con los demás, se le pide que no los deje hasta hablar con él.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre con mesalazina desde hace cuatro años está perfecto. Su último examen fue el del diagnóstico. ¿Qué falta?',
      opciones: [
        { texto: 'La creatinina, aunque no tenga ningún síntoma.', correcta: true, retro: 'Sí. El daño renal es raro, no avisa y puede aparecer años después. Se pide al menos una vez al año.' },
        { texto: 'Un nivel de mesalazina para ajustar la dosis.', correcta: false, retro: 'La mesalazina actúa en la mucosa. Su nivel en la sangre no guía el tratamiento.' },
        { texto: 'Nada, mientras siga sin sangre y sin diarrea.', correcta: false, retro: 'Sentirse bien no descarta un problema en el riñón. Por eso se busca.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer con infliximab y azatioprina viajará a una zona con fiebre amarilla. Nunca se vacunó. ¿Qué le dices?',
      opciones: [
        { texto: 'Que se la ponga ya, porque el viaje la expone más que la vacuna.', correcta: false, retro: 'Es una vacuna viva y está contraindicada con inmunosupresión. Se han descrito muertes.' },
        { texto: 'Que deje el infliximab un mes y después se la ponga.', correcta: false, retro: 'Un mes no asegura que recuperó las defensas, y puede recaer. Eso no se decide en el mostrador.' },
        { texto: 'Que no se la ponga y que consulte si puede cambiar el viaje.', correcta: true, retro: 'Correcto. Se evita la vacuna, se reconsidera el viaje y el médico orienta cómo protegerse de los mosquitos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cuál de estas personas tiene que cambiar su tratamiento antes de buscar un bebé?',
      opciones: [
        { texto: 'La mujer con ustekinumab y dos años en remisión.', correcta: false, retro: 'El ustekinumab puede continuar durante el embarazo. Llega en el mejor momento posible.' },
        { texto: 'La mujer con metotrexato y un año en remisión.', correcta: true, retro: 'Sí. Causa malformaciones y abortos. Se suspende meses antes y se confirma que el reemplazo la mantiene bien.' },
        { texto: 'El hombre con azatioprina y seis meses en remisión.', correcta: false, retro: 'Los hombres pueden seguir con tiopurinas. Suspenderla lo expone a una recaída.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Un examen que se lee en dos tiempos', texto: 'La anemia es el hallazgo más común en estos controles. Practica cómo saber de dónde viene.', boton: 'Ver el caso de anemia ferropénica', ruta: '/casos-clinicos/anemia-ferropenica' },
    { titulo: 'El hueso que nadie mira', texto: 'Años de corticoides dejan huella. Repasa cómo se detecta y se trata la osteoporosis.', boton: 'Ver el caso de osteoporosis', ruta: '/casos-clinicos/osteoporosis' },
  ],
  ejemploResuelto: {
    titulo: 'La libreta de Mateo',
    enunciado: 'Mateo tiene 24 años y Crohn recién diagnosticado, moderado. En seis semanas empezará adalimumab con azatioprina. Su carné solo muestra las vacunas de la infancia, con una dosis de triple viral. No sabe si le dio varicela. Hepatitis B: los tres marcadores negativos. Te pide que le digas qué hacer primero.',
    pasos: [
      { titulo: 'Separa vivas y no vivas', accion: 'Vivas: triple viral y, si es susceptible, varicela. No vivas: hepatitis B, influenza, neumococo, papiloma y refuerzo de tétanos.', porque: 'Las vivas solo caben antes de empezar. Las otras pueden seguir después.' },
      { titulo: 'Pide lo que falta saber', accion: 'Anticuerpos contra sarampión y varicela.', porque: 'Con una sola dosis y sin recuerdo de la enfermedad no se sabe si está protegido.' },
      { titulo: 'Ordena por fecha', accion: 'Esta semana, los anticuerpos y las no vivas. Si es susceptible, las vivas apenas llegue el resultado.', porque: 'El intervalo antes del biológico lo define el médico. Cada día que se gana al comienzo ayuda.' },
      { titulo: 'Agrega el laboratorio', accion: 'TPMT, hemograma, hígado y tuberculosis, en la misma toma de sangre.', porque: 'Un solo pinchazo resuelve cuatro preguntas, y ninguna queda para el día de la primera dosis.' },
    ],
    conclusion: 'Primero los anticuerpos y las vacunas no vivas; luego las vivas, si le hacen falta y el calendario alcanza. Si el Crohn empeora, el tratamiento no espera.',
  },
  practica: {
    titulo: 'Tres llamadas en una mañana',
    objetivo: [1, 3, 4],
    enunciado: 'Contestas el teléfono. Primera: Natalia, con Crohn e infliximab, tiene un bebé de dos meses y mañana le ponen vacunas de hepatitis B, tétanos y rotavirus. Segunda: Óscar toma azatioprina y su esposa quiere quedar en embarazo; él ya la suspendió. Tercera: Pilar, en la semana diez, usa mesalazina y sulfato ferroso, y pregunta si debe parar.',
    preguntas: [
      '¿Qué le dices a Natalia sobre cada vacuna?',
      '¿Qué le dices a Óscar?',
      '¿Y a Pilar?',
    ],
    pistas: ['Una de las tres vacunas del bebé está viva.', 'Lo que vale para la mujer no siempre vale para el hombre.'],
    solucion: [
      'Natalia: hepatitis B y tétanos no son vivas y se ponen a tiempo. La de rotavirus sí es viva. En los estudios no se vieron daños graves en bebés expuestos, pero la recomendación europea es individualizar. Que lo hable hoy con pediatría, con la fecha de su última infusión.',
      'Óscar: los hombres pueden seguir con azatioprina. Dejarla lo expone a una recaída, y la enfermedad activa también afecta la fertilidad. Que llame hoy a su médico para reiniciarla.',
      'Pilar: no debe parar. La mesalazina continúa en el embarazo. Se revisa además que tome ácido fólico y que tenga creatinina reciente.',
      'En las tres llamadas, el miedo iba en la dirección equivocada. Anota el hecho en el perfil para que el próximo turno diga lo mismo.',
    ],
  },
  caso: {
    titulo: 'Un positivo inesperado',
    objetivo: 3,
    contexto: 'Diana tiene 27 años y artritis asociada al Crohn. Se aplica metotrexato cada domingo. Hoy es jueves, tiene once días de retraso y la prueba de embarazo salió positiva. Llora. Pregunta si con dejar el metotrexato y tomar más ácido fólico basta.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le dices que no se aplique más y le consigues cita médica hoy mismo.', correcta: true, retro: 'Sí. Está contraindicado y ya hubo exposición. Necesita una valoración urgente y una conversación clara, sin juicios, sobre los riesgos y sus opciones.' },
      { texto: 'Le recomiendas duplicar el ácido fólico y esperar la primera ecografía.', correcta: false, retro: 'El ácido fólico no borra la exposición. Esperar semanas le quita tiempo para decidir con información.' },
      { texto: 'Le pides que siga hasta el control, porque suspender puede activar el Crohn.', correcta: false, retro: 'Ese consejo sirve para la mayoría de los tratamientos, pero no para el metotrexato. Este no se continúa.' },
      { texto: 'Le aseguras que con dosis bajas semanales no hay riesgo para el bebé.', correcta: false, retro: 'No es cierto. Se asocia con pérdidas y malformaciones. Tranquilizar con un dato falso le hace daño.' },
    ],
  },
  errores: [
    { error: 'Aconsejar que se suspenda todo cuando hay un embarazo.', correccion: 'La mayoría de los tratamientos continúa. La enfermedad activa es más peligrosa para el bebé que un biológico.' },
    { error: 'Decir que con inmunosupresores no se puede poner ninguna vacuna.', correccion: 'Solo las vivas están restringidas. Las demás se ponen, y son más necesarias que nunca.' },
    { error: 'Retrasar todas las vacunas de un bebé cuya madre usó un biológico.', correccion: 'Las no vivas van a tiempo. La duda es solo con las vivas, y se resuelve con pediatría.' },
    { error: 'Dejar de vigilar porque la persona lleva un año sin síntomas.', correccion: 'La inflamación y el daño de algunos medicamentos pueden avanzar en silencio. El calendario sigue.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué examen no invasivo ayuda a saber si volvió la inflamación?', respuesta: 'La calprotectina fecal. También sirve en el embarazo. Se mira la tendencia, no solo un valor.' },
    { objetivo: 2, pregunta: '¿Qué pregunta ordena todas las decisiones sobre vacunas?', respuesta: 'Si la vacuna está viva. Las que no lo están se pueden poner en cualquier momento.' },
    { objetivo: 2, pregunta: '¿Se retrasa un tratamiento urgente para poner una vacuna?', respuesta: 'No. La guía canadiense dice que no debe retrasarse por ese motivo.' },
    { objetivo: 3, pregunta: '¿Cuáles medicamentos de esta unidad se suspenden antes de buscar un embarazo?', respuesta: 'En la mujer, el metotrexato y los inhibidores JAK. En el hombre, lo usual es cambiar la sulfasalazina por mesalazina.' },
    { objetivo: 4, pregunta: '¿Por qué preocupa la BCG en un bebé expuesto a un anti-TNF?', respuesta: 'Porque está viva y el medicamento puede seguir en su cuerpo por meses. Se han reportado muertes.' },
  ],
  resumen: [
    'Las metas tienen fecha: síntomas, exámenes y mucosa. Sentirse bien es solo la primera.',
    'Cada medicamento tiene su examen. Tu trabajo es notar cuál falta.',
    'Las vacunas no vivas se ponen siempre. Las vivas, antes de la inmunosupresión y nunca en el embarazo.',
    'El embarazo se busca en remisión. Los biológicos y la mesalazina siguen; el metotrexato y los inhibidores JAK se suspenden antes.',
    'Un bebé expuesto recibe sus vacunas no vivas a tiempo. Para las vivas, la decisión se toma antes de que nazca.',
  ],
  referencias: [STRIDE, AGACU, BSGCU, TURBAYNE, RINON, MOSS, AGACROHN, MAYORES, LEONG, CAG, EMBARAZO, PREGNANCY],
  keywords: ['calprotectina', 'monitorización', 'vacunas', 'embarazo', 'lactancia', 'BCG', 'enfermedad inflamatoria intestinal'],
};
