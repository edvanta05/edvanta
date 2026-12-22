/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central (ver fuentes.mjs).
 *
 * Texto completo: Domínguez-Muñoz 2025 (guía europea de insuficiencia pancreática exocrina)
 * y Fujita 2026, el caso de una de las imágenes. Solo el resumen: Thorat 2012 y FitzSimmons 1997.
 *
 * Lo que la guía deja abierto y aquí se dice: no hay un punto de corte probado para la
 * elastasa fecal, la dosis máxima en adultos no está definida y el mejor momento dentro de
 * la comida se estudió con una comida pequeña y un procinético.
 *
 * El tope de 10.000 U/kg/día sale de FitzSimmons (niños con fibrosis quística). No se
 * traslada a adultos con pancreatitis.
 *
 * Las fichas técnicas no se abrieron: temperatura de guardado y tiempos en boca se remiten a
 * la ficha del producto. La cápsula de 25.000 U es un ejemplo; no se nombra ninguna marca.
 *
 * Cálculos propios, rehechos aparte.
 *   Anatolio: 2 × 25.000 = 50.000 por comida; 1 × 25.000 por merienda. Tres comidas y dos
 *     meriendas: 8 cápsulas, 200.000 U al día, 240 al mes.
 *   Betsabé: 40.000 con cápsulas de 10.000 = 4 por comida y 2 por merienda = 16 al día, 480
 *     al mes. Con cápsulas de 25.000: 2 y 1 = 8 al día, 240 al mes.
 *   Joaquín, 18 kg: 4 × 10.000 = 40.000 por comida = 2.222 U/kg. Con 6: 60.000 = 3.333.
 *     Al día: 3 × 40.000 + 3 × 20.000 = 180.000 = 10.000 U/kg.
 *
 * Todas las personas son ficticias.
 */
import { PEI, THORAT, FITZSIMMONS, FUJITA } from './fuentes.mjs';

export default {
  titulo: 'Terapia de reemplazo con enzimas pancreáticas',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal, y esta vez es la última. Cerramos con un tratamiento en el que la hora de la toma importa tanto como la cápsula. Vas a conocer a un orfebre que toma sus cápsulas todos los días, sin olvidar una, y aun así se está quedando sin peso.' },
  objetivo: 'El objetivo de esta clase es que reconozcas cuándo falta la enzima del páncreas, enseñes a tomarla con la comida, calcules las cápsulas que se necesitan y sepas qué revisar cuando no funciona.',
  gancho: {
    titulo: 'El cinturón de Anatolio',
    texto: 'Anatolio trabaja la filigrana en Mompox. Hace hilos de plata tan finos que hay que verlos a contraluz. Tiene una pancreatitis crónica y toma enzimas desde hace tres meses. Hoy vino por la caja nueva y, mientras busca la plata, se sube el pantalón con la otra mano. Le ha abierto dos huecos más al cinturón. «Yo soy muy juicioso», te dice. «Me tomo las seis cápsulas de una vez, en ayunas, para salir de eso». Te mira esperando una felicitación. ¿Qué le falta a un tratamiento que se cumple al pie de la letra?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional muestra un pastillero a un grupo de personas sentadas.',
      pie: 'Con las enzimas, enseñar el momento de la toma es parte del tratamiento.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/calculo-en-el-pancreas-en-tomografia.webp', ancho: 680, alto: 540,
      alt: 'Tomografía del abdomen. Una flecha blanca señala una masa muy brillante e irregular en la cabeza del páncreas.',
      pie: 'Tomografía de un hombre de 57 años con pancreatitis crónica. La flecha señala un cálculo grande en la cabeza del páncreas; brilla porque tiene calcio, igual que los huesos. Una piedra en ese sitio puede cerrarle el paso al jugo pancreático. Muchas personas con pancreatitis crónica no tienen una tan grande.',
      credito: { fuente: 'Liu Q, Wang Y, Zeng H, et al. Medicine (Baltimore). 2018;97(14):e0304, figura 1', url: 'https://doi.org/10.1097/MD.0000000000010304', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/calculo-extraido-del-pancreas.webp', ancho: 710, alto: 637,
      alt: 'Cálculo amarillento y rugoso, con forma de coral, colocado junto a una regla. Mide un poco más de dos centímetros y medio.',
      pie: 'La misma piedra, ya afuera. Mide algo más de dos centímetros y medio y tiene ramas porque creció dentro de los conductos. Sacarla destapa el camino. No le devuelve al páncreas el tejido que ya perdió, y por eso puede seguir faltando la enzima.',
      credito: { fuente: 'Liu Q, Wang Y, Zeng H, et al. Medicine (Baltimore). 2018;97(14):e0304, figura 3', url: 'https://doi.org/10.1097/MD.0000000000010304', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/materia-fecal-palida-con-grasa.webp', ancho: 907, alto: 960,
      alt: 'Frasco de laboratorio con tapa roja que contiene materia fecal blanda de color amarillo.',
      pie: 'Una muestra que dice mucho. Es de un hombre de 55 años al que años atrás le quitaron parte del estómago. La materia fecal es blanda, amarilla y pálida. Tenía insuficiencia pancreática y mejoró con las enzimas. El color orienta, pero no hace el diagnóstico: otras enfermedades del intestino también la ponen así.',
      credito: { fuente: 'Fujita N, Hashimoto K, Sekizawa A, et al. Clin J Gastroenterol. 2026;19(5):1264–72, figura 4', url: 'https://doi.org/10.1007/s12328-026-02404-2', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
  ],
  activacion: [
    {
      pregunta: 'El omeprazol se toma antes del desayuno. ¿Sirve la misma regla para las enzimas?',
      respuesta: 'No. El omeprazol viaja por la sangre hasta la célula que fabrica el ácido. La enzima no viaja: trabaja donde cae, sobre la comida. Si no hay comida, no tiene nada que hacer.',
    },
    {
      pregunta: '¿Qué pasa con la grasa del almuerzo si nadie la parte en pedazos?',
      respuesta: 'No se absorbe. Sigue de largo y sale en la materia fecal: pálida, abundante, de mal olor y difícil de vaciar.',
    },
  ],
  objetivos: [
    'Reconocer los signos y las situaciones de riesgo de la insuficiencia pancreática.',
    'Explicar por qué la enzima se toma con la comida y cómo se protege del ácido.',
    'Calcular la dosis en unidades de lipasa y convertirla en cápsulas.',
    'Seguir un orden cuando el tratamiento no funciona.',
  ],
  conceptos: [
    { icono: 'Droplets', termino: 'Insuficiencia pancreática exocrina', definicion: 'El páncreas entrega tan poca enzima que la comida no se digiere bien [1].' },
    { icono: 'Waves', termino: 'Esteatorrea', definicion: 'Grasa en la materia fecal. Se ve pálida, brillante y abundante.' },
    { icono: 'Split', termino: 'Lipasa', definicion: 'Enzima que parte la grasa. Es la que más falta hace y la que se usa para medir la dosis, en unidades.' },
    { icono: 'Package', termino: 'Microesferas con cubierta entérica', definicion: 'Granitos de menos de 2 milímetros que van dentro de la cápsula. Su cubierta resiste el ácido y se disuelve cuando el pH llega a 5,5 [1].' },
    { icono: 'TestTube', termino: 'Elastasa fecal', definicion: 'Examen de materia fecal. Cuanto más baja, más probable es la insuficiencia. No hay un corte definitivo [1].' },
  ],
  mapa: {
    centro: 'Enzimas pancreáticas',
    ramas: [
      { titulo: 'Quién las necesita', icono: 'UserCheck', nodos: ['Pancreatitis crónica', 'Cáncer o cirugía de páncreas', 'Fibrosis quística'] },
      { titulo: 'Cómo se toman', icono: 'Clock', nodos: ['Con la comida', 'También con meriendas', 'Enteras'] },
      { titulo: 'Cuánto', icono: 'Calculator', nodos: ['40.000 a 50.000 U por comida', 'La mitad en merienda'] },
      { titulo: 'Si no funciona', icono: 'Wrench', nodos: ['Horario', 'Dosis', 'Ácido', 'Otra enfermedad'] },
    ],
  },
  secciones: [
    {
      titulo: 'La fábrica que se quedó sin tijeras',
      parrafos: [
        'La grasa de un sancocho llega al intestino en gotas enormes. Son como los hilos gruesos con los que Anatolio empieza el día: así no caben en ninguna joya. Hay que cortarlos. Las tijeras se llaman **lipasa** y las fabrica el páncreas.',
        'Un páncreas sano hace muchas más tijeras de las que necesita. Por eso avisa tan tarde. La grasa solo aparece en la materia fecal cuando la producción cae más de un 90 % [1]. Para entonces la persona lleva meses o años perdiendo alimento sin saberlo.',
        '¿Quién llega a ese punto? Quien tiene pancreatitis crónica, como él. También quien tuvo una pancreatitis que destruyó tejido, un cáncer de páncreas, una cirugía de páncreas o una fibrosis quística [1]. En algunos, como tras quitar el páncreas entero, no hace falta ni un examen: se sabe que la enzima no está y se empieza de una vez.',
      ],
    },
    {
      titulo: 'Preguntas que nadie hace en voz alta',
      parrafos: [
        'La gente cuenta que perdió peso. Lo otro no lo cuenta. Tienes que preguntarlo tú, en voz baja y sin rodeos: «¿La materia fecal flota, deja aceite, cuesta bajarla?». Anatolio se pone rojo. «Las tres», dice. Y hay más: gases, retortijones y un cansancio que él le achaca a los años.',
        'Ningún síntoma alcanza por sí solo. El diagnóstico junta tres cosas: los síntomas, el estado de nutrición y una prueba de función [1]. La prueba más usada es la **elastasa fecal**. Muchos laboratorios usan 200 microgramos por gramo como frontera, pero la guía europea aclara que ese corte no está demostrado. Además, una muestra muy líquida puede dar un falso positivo.',
        'Hay un disfraz que te toca descubrir a ti. En una persona con diabetes, la diarrea y los gases se le cargan fácil a la metformina [1]. A veces es verdad. Otras veces el páncreas que ya no hace insulina tampoco está haciendo lipasa. Si además hay pérdida de peso o grasa visible, no te quedes con la explicación cómoda.',
      ],
    },
    {
      titulo: 'Unas tijeras que se dañan con el ácido',
      parrafos: [
        'La cápsula trae lipasa y otras enzimas sacadas del páncreas del **cerdo**. No existe otra opción en el mercado, y la persona tiene derecho a saberlo antes de empezar [1]. Para algunos es un asunto de fe o de convicción. Díselo con calma y dale tiempo de pensarlo.',
        'La lipasa tiene un enemigo: por debajo de un pH de 4 se destruye [1]. Y el estómago vacío de Anatolio, a las seis de la mañana, es puro ácido. Por eso la cápsula trae granitos con una cubierta que aguanta. En el estómago la cápsula se abre y los granitos se mezclan con la comida. Salen con ella al intestino, y allá, con menos ácido, la cubierta se disuelve.',
        'Mira lo que esto significa. La cubierta la defiende del ácido, pero no le consigue trabajo. Si los granitos salen solos, en ayunas, llegan al intestino y se abren sobre la nada. Cuando por fin baja el desayuno, buena parte de las tijeras ya pasó. Al almuerzo no le queda ninguna. Seis cápsulas perfectas, tomadas a la hora en que no sirven.',
        'De aquí salen dos reglas más: los granitos no se mastican ni se trituran, porque perderían la cubierta. Y si alguien no puede tragar la cápsula, se abre y se mezcla con un puré ácido. Esto último es un acuerdo de expertos, sin estudios que lo prueben [1].',
      ],
    },
    {
      titulo: 'Contar cápsulas como se cuenta plata',
      parrafos: [
        'La dosis se cuenta en unidades de lipasa, no en cápsulas. Hay cápsulas de distintas potencias, y «tómese dos» puede significar cosas muy distintas. Lee la caja.',
        'En adultos se empieza con **40.000 a 50.000 unidades en cada comida principal** y con **la mitad en las meriendas** [1]. La caja de Anatolio es de 25.000. Dos en el desayuno, dos en el almuerzo, dos en la comida. Una con cada merienda. Son ocho cápsulas al día. Él se estaba tomando seis, todas juntas.',
        '¿Antes, durante o después? Un estudio pequeño comparó los tres momentos. La digestión de la grasa se normalizó en el 50 % al tomarlas justo antes, en el 54 % justo después y en el 63 % al repartirlas durante la comida [1]. La diferencia no es grande y la comida de prueba fue una tostada con mantequilla. La lección práctica es sencilla: **con la comida**. Si son dos, una con el primer bocado y otra a la mitad.',
        '¿Y con todo lo que se come? No. Un dulce o casi cualquier fruta no la necesitan [1]. El tinto solo, tampoco. Unas empanadas, un pandebono o un vaso de leche entera, sí.',
        '¿Vale la pena tanta cuenta? En 62 personas con pancreatitis crónica, una semana de enzimas aumentó la absorción de grasa en 18,5 puntos. Con el placebo aumentó 4,1 [2].',
      ],
    },
    {
      titulo: 'Cuando se toman bien y siguen sin servir',
      parrafos: [
        'Con Anatolio el problema tiene nombre y hora. Pero algún día llegará alguien que hace todo bien y no mejora. No subas la dosis de primeras. Hay un orden.',
        'Primero, la **toma**: con qué comidas, en qué momento, si se saltó las meriendas. Segundo, la **dosis**: el médico puede duplicarla o triplicarla. Tercero, el **ácido**: si el intestino sigue ácido, la cubierta no se abre a tiempo, y un inhibidor de la bomba de protones puede ayudar. ¿Te suena? Es el mismo fármaco de la primera unidad, usado para otra cosa. Cuarto, **otra enfermedad**: bacterias de más en el intestino, enfermedad celíaca u otra causa de diarrea [1].',
        '¿Hasta dónde se puede subir? En adultos con pancreatitis nadie ha fijado un máximo [1]. En niños con fibrosis quística sí hay una advertencia seria. Con dosis altísimas, de unas 50.000 unidades por kilo al día, algunos tuvieron un estrechamiento del colon. Por eso en ellos se aconseja no pasar de 10.000 por kilo al día [3].',
        'Los efectos molestos suelen ser leves y parecidos a los del placebo. Hay dos cuidados que conviene recordar. En personas con gota o enfermedad del riñón, porque puede subir el ácido úrico en la orina. Y en personas con diabetes, porque al empezar o suspender las enzimas se han descrito cambios en la glucosa, aunque los estudios recientes los ven poco [1]. Al hombre de la muestra amarilla que viste antes le pasó: cuando volvió a absorber la comida, su insulina subió de 8 a unas 25 unidades al día [4].',
      ],
    },
    {
      titulo: 'La última joya',
      parrafos: [
        'Le pides a Anatolio que te cuente qué comió ayer. Vas anotando cápsulas al lado de cada plato, y él mismo ve el error antes de que se lo digas. «O sea que yo mandaba los obreros a la obra cuando no había ladrillos». Le escribes el horario detrás de la caja y avisas al médico del peso perdido. Acuerdan controlar el peso, las vitaminas que viajan con la grasa y los huesos, que en la pancreatitis crónica se debilitan [1].',
        'Seis semanas después el cinturón tiene un hueco sin usar. Trae cápsulas en el bolsillo de la camisa, para las empanadas del puerto. Te cuenta que ha vuelto a comer con sus nietos sin buscar primero dónde queda el baño. De eso se trataba.',
        'Y con él terminamos. Hace cuarenta clases empezaste con una célula que fabrica **ácido** y con los fármacos que la callan. Después ese ácido subió por el esófago, abrió **úlceras** y se encontró con una bacteria terca. Aprendiste que el intestino también se **mueve**, a veces de más y a veces de menos. Viste defensas que se equivocan de enemigo en la **enfermedad inflamatoria**. Y llegaste al **hígado y al páncreas**, donde un medicamento puede ser la cura, la víctima o el culpable.',
        'Si algo une las cinco unidades es una costumbre: preguntar una vez más antes de entregar la caja. A qué hora la toma. Qué más está tomando. Desde cuándo. Con esas tres preguntas ayudaste hoy a un orfebre. Mañana será otra persona, con otra bolsa y otra historia. Ya sabes por dónde empezar. Gracias por llegar hasta aquí.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'El viaje de la cápsula con el almuerzo',
      alt: 'La cápsula se abre en el estómago, los granitos se mezclan con la comida, la cubierta se disuelve en el intestino y la lipasa parte la grasa.',
      origen: 'Cápsula con el primer bocado',
      nodos: [
        { icono: 'Package', titulo: 'Estómago', efecto: 'Se abre la cápsula', texto: 'Los granitos quedan libres, con su cubierta intacta.', tono: 'normal' },
        { icono: 'Shuffle', titulo: 'Mezcla', efecto: 'Viajan con la comida', texto: 'Miden menos de 2 milímetros y salen con el alimento [1].', tono: 'normal' },
        { icono: 'Gauge', titulo: 'Intestino', efecto: 'pH de 5,5 o más', texto: 'La cubierta se disuelve y la enzima queda activa [1].', tono: 'bien' },
        { icono: 'Split', titulo: 'Grasa', efecto: 'Se parte y se absorbe', texto: 'La lipasa trabaja donde encuentra la comida.', tono: 'bien' },
      ],
      resultado: 'En ayunas ocurren los tres primeros pasos. El cuarto no.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Un día de Anatolio, corregido',
      alt: 'Ocho cápsulas de 25.000 unidades repartidas en tres comidas y dos meriendas; ninguna con la fruta ni con el tinto.',
      columnas: ['Momento', 'Qué come', 'Cápsulas de 25.000', 'Unidades de lipasa'],
      filas: [
        ['Desayuno', 'Arepa con huevo y café con leche', '2', '50.000'],
        ['Media mañana', 'Pandebono', '1', '25.000'],
        ['Almuerzo', 'Bocachico frito, arroz y yuca', '2', '50.000'],
        ['Tarde', 'Una tajada de papaya y un tinto', '0', '0'],
        ['Tarde, en el puerto', 'Una empanada', '1', '25.000'],
        ['Comida', 'Sopa con carne y plátano', '2', '50.000'],
        ['Total', 'Tres comidas y dos meriendas', '8', '200.000'],
      ],
      nota: 'Es un ejemplo con cápsulas de 25.000 unidades. La dosis de cada persona la define el médico y cambia con la grasa del plato.',
      fuente: 'Elaboración propia con las dosis de la guía europea [1].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Personas que normalizaron la digestión de la grasa',
      alt: 'El 50 % al tomarlas justo antes, el 54 % justo después y el 63 % al repartirlas durante la comida.',
      eje: 'Porcentaje de personas',
      barras: [
        { etiqueta: 'Justo antes', valor: 50, rotulo: '50 %', tono: 'normal' },
        { etiqueta: 'Justo después', valor: 54, rotulo: '54 %', tono: 'normal' },
        { etiqueta: 'Repartidas en la comida', valor: 63, rotulo: '63 %', tono: 'bien' },
      ],
      nota: 'La comida de prueba fue pequeña y se usó además un fármaco que acelera el estómago. No se estudió la toma en ayunas, lejos de la comida.',
      fuente: 'Ensayo citado por la guía europea 2025 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Las toma y no mejora: por dónde empezar',
      alt: 'Primero se revisa la toma, luego la dosis, después el ácido y por último otra enfermedad.',
      preguntas: [
        {
          pregunta: '¿Las toma con cada comida y merienda que tiene grasa, sin triturarlas?',
          respuestas: [
            { cuando: 'No', hacer: 'Corrige la toma y revisa de nuevo en unas semanas.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Pasa a la dosis.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Recibe al menos 40.000 unidades en las comidas principales?',
          respuestas: [
            { cuando: 'No', hacer: 'Informa al médico para ajustar.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'El médico valora subirla, agregar un inhibidor de la bomba o las dos cosas.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Mejoró con ese cambio?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Mantén el esquema y controla peso y nutrición.', tono: 'bien' },
            { cuando: 'No', hacer: 'Remite para buscar otra causa: bacterias de más, enfermedad celíaca u otra.', tono: 'alto' },
          ],
        },
      ],
      fuente: 'Elaboración propia a partir de la guía europea 2025 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'consejo',
      titulo: 'La frase para la caja',
      texto: '«Si el plato tiene grasa o carne, lleva cápsula. La primera, con el primer bocado». Escríbela a mano. Y agrega el número de cápsulas de cada comida, no el total del día: el total invita a tomarlas juntas.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'La elastasa fecal salió en 170 y la muestra era líquida. La persona no ha perdido peso. ¿Cómo lo lees?',
      opciones: [
        { texto: 'Confirma la insuficiencia, porque está por debajo de 200.', correcta: false, retro: 'El corte de 200 es una costumbre, no una frontera probada. Y la muestra líquida puede bajar el resultado sin razón.' },
        { texto: 'Es dudoso: convendría repetirlo con una muestra formada.', correcta: true, retro: 'Una muestra líquida da falsos positivos [1]. Sin síntomas claros ni desnutrición, falta la otra mitad del diagnóstico.' },
        { texto: 'Descarta la insuficiencia, porque el peso está estable.', correcta: false, retro: 'El peso puede tardar en cambiar. Tampoco se descarta con un solo dato.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una señora vacía la cápsula en el tinto caliente y mastica los granitos «para que actúen más rápido». ¿Qué le explicas?',
      opciones: [
        { texto: 'Que al masticarlos se rompe la cubierta que los protege.', correcta: true, retro: 'Sin la cubierta, el ácido destruye la lipasa antes de llegar al intestino. Si no puede tragar la cápsula, se usa un puré ácido y se traga sin masticar.' },
        { texto: 'Que está bien, porque así llegan ya disueltos al intestino.', correcta: false, retro: 'Llegarían inactivos. Lo que se disuelve temprano se pierde en el ácido.' },
        { texto: 'Que siga igual, pero que duplique la dosis por la pérdida.', correcta: false, retro: 'Es más barato y más seguro corregir la toma. Duplicar no arregla unos granitos sin cubierta.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Lleva dos meses con 50.000 unidades por comida, bien tomadas, y sigue con grasa en la materia fecal. ¿Qué propones?',
      opciones: [
        { texto: 'Suspenderlas, porque dos meses demuestran que no sirven.', correcta: false, retro: 'Una respuesta parcial también vale [1], y quedan pasos por probar.' },
        { texto: 'Quitar toda la grasa de la dieta para no necesitarlas.', correcta: false, retro: 'Una persona que pierde peso necesita energía. Quitar la grasa puede empeorar la desnutrición.' },
        { texto: 'Hablar con el médico sobre subir la dosis o bajar el ácido.', correcta: true, retro: 'La toma y la dosis inicial ya están bien. Siguen el aumento, el inhibidor de la bomba y, si no mejora, buscar otra causa [1].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Un viejo conocido', texto: 'Repasa cómo se toma el omeprazol y compáralo con las enzimas: horarios opuestos, razones distintas.', boton: 'Ver omeprazol', ruta: '/vademecum/omeprazol' },
    { titulo: 'El último caso del curso', texto: 'Una pancreatitis aguda, antes de que el páncreas pierda sus tijeras. Decide el manejo.', boton: 'Resolver el caso', ruta: '/casos-clinicos/pancreatitis-aguda' },
  ],
  ejemploResuelto: {
    titulo: 'Las cápsulas de Betsabé',
    enunciado: 'A Betsabé, profesora de danza en Magdalena, le quitaron el páncreas. Come tres veces al día y hace dos meriendas. El médico pide 40.000 unidades por comida y la mitad por merienda. En la farmacia hay cápsulas de 10.000. ¿Cuántas necesita al mes, y qué cambiaría si hubiera de 25.000?',
    pasos: [
      { titulo: 'Por comida', accion: '40.000 entre 10.000 son **4 cápsulas**.', porque: 'La dosis está en unidades de lipasa. La cápsula es solo el envase.' },
      { titulo: 'Por merienda', accion: '20.000 entre 10.000 son **2 cápsulas**.', porque: 'La merienda lleva la mitad [1].' },
      { titulo: 'Al día y al mes', accion: '12 más 4 son 16 al día: **480 al mes**.', porque: 'Tres comidas por 4 y dos meriendas por 2. Si le entregan 240, se queda sin la mitad del tratamiento.' },
      { titulo: 'Con cápsulas de 25.000', accion: '2 por comida y 1 por merienda: 8 al día, **240 al mes**.', porque: 'Serían 50.000 y 25.000 unidades, dentro del rango de inicio. Son la mitad de cápsulas que tragar.' },
    ],
    conclusion: 'El cambio de 40.000 a 50.000 lo aprueba el médico, no la farmacia. Se lo propones con las dos cuentas. Y le recuerdas a Betsabé que sin páncreas también falta la insulina: al empezar las enzimas conviene vigilar la glucosa.',
  },
  practica: {
    titulo: 'La mamá que quiere darle más', objetivo: [3, 4],
    enunciado: 'Joaquín tiene 5 años, pesa 18 kilos y tiene fibrosis quística. Toma 4 cápsulas de 10.000 unidades en cada una de sus tres comidas y 2 en cada una de sus tres meriendas. Para niños, la guía propone entre 500 y 2.500 unidades por kilo en cada comida [1]. Volvió la grasa en la materia fecal y la mamá quiere pasar a 6 cápsulas por comida. Cuenta que en el jardín se las dan «cuando se acuerdan, a veces al salir».',
    preguntas: [
      '¿Cuántas unidades por kilo recibe hoy en cada comida? ¿Y con 6 cápsulas?',
      '¿Cuántas recibe por kilo al día?',
      '¿Qué le propones a la mamá?',
    ],
    pistas: [
      'Multiplica las cápsulas por 10.000 y divide entre 18.',
      'Suma tres comidas y tres meriendas antes de dividir. Compara con el tope de la sección 5.',
      'Relee la última frase del enunciado.',
    ],
    solucion: [
      '**Por comida.** 40.000 entre 18 son unas **2.200** por kilo, cerca del límite alto. Con 6 cápsulas serían 60.000 entre 18, unas **3.300**: lo pasa.',
      '**Al día.** 120.000 de las comidas más 60.000 de las meriendas son 180.000. Entre 18 dan **10.000** por kilo. Ya está en el tope aconsejado [3].',
      '**La propuesta.** No subir. El problema está en el jardín: una cápsula al salir no digiere el almuerzo de hace dos horas. Escribes una instrucción corta para la profesora y avisas al equipo que lo trata.',
      'Si con la toma corregida sigue igual, se busca otra causa. El siguiente paso no es otra cápsula.',
    ],
  },
  caso: {
    titulo: 'La diarrea que tenía dueño', objetivo: [1, 4],
    contexto: 'Hortensia, de 60 años, tuvo una pancreatitis grave hace cuatro años y desde entonces tiene diabetes. Toma metformina hace tres años, sin problemas. Hace seis meses tiene gases, materia fecal pálida que flota, y ha bajado siete kilos sin proponérselo. Viene por loperamida. «Es la metformina, a todo el mundo le pasa».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes la loperamida y le pides que tome más agua.', correcta: false, retro: 'Podría detener la diarrea y dejar igual la pérdida de alimento. Siete kilos sin causa no se tapan.' },
      { texto: 'Le explicas la sospecha y la remites para estudio del páncreas.', correcta: true, retro: 'Pancreatitis grave, grasa y pérdida de peso apuntan a falta de enzima. Y perder peso sin razón obliga a descartar también un cáncer de páncreas.' },
      { texto: 'Le sugieres suspender la metformina dos semanas a ver qué pasa.', correcta: false, retro: 'La tolera hace tres años; una molestia nueva no encaja. Suspenderla por su cuenta le sube la glucosa y retrasa el estudio.' },
      { texto: 'Le das enzimas de una vez, porque casi no tienen riesgo.', correcta: false, retro: 'La idea va bien encaminada, pero necesita diagnóstico, dosis y seguimiento. Una mejoría parcial podría ocultar otra enfermedad.' },
    ],
  },
  errores: [
    { error: 'Tomar todas las cápsulas del día juntas.', correccion: 'La enzima trabaja sobre la comida que tiene al lado y sigue de largo. Se reparte con cada comida y cada merienda [1].' },
    { error: 'Tomarlas en ayunas, como el omeprazol.', correccion: 'El omeprazol necesita adelantarse. La enzima necesita acompañar.' },
    { error: 'Contar cápsulas sin mirar la potencia.', correccion: 'Una de 10.000 y una de 25.000 no se cambian una por otra. La dosis son las unidades de lipasa.' },
    { error: 'Subir la dosis antes de preguntar cómo las toma.', correccion: 'La primera revisión es la toma y la segunda, la dosis [1]. Preguntar no cuesta nada.' },
    { error: 'No mencionar que vienen del cerdo.', correccion: 'Se informa antes de empezar. Enterarse después rompe la confianza y a veces el tratamiento.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la grasa en la materia fecal es un aviso tardío?', respuesta: 'Porque aparece cuando el páncreas ya perdió más del 90 % de su producción de enzimas.' },
    { objetivo: 2, pregunta: '¿Para qué sirve la cubierta de los granitos?', respuesta: 'Protege la lipasa del ácido del estómago y se disuelve en el intestino, donde el pH llega a 5,5.' },
    { objetivo: 2, pregunta: '¿Necesita cápsula una manzana? ¿Y un pandebono?', respuesta: 'La manzana no. El pandebono sí, porque tiene grasa y proteína del queso.' },
    { objetivo: 3, pregunta: 'Con cápsulas de 25.000 unidades, ¿cuántas corresponden a una dosis inicial de un adulto?', respuesta: 'Dos con cada comida principal, que son 50.000, y una con cada merienda.' },
    { objetivo: 4, pregunta: '¿Cuál es el orden de revisión cuando no funciona?', respuesta: 'La toma, la dosis, el ácido y otra enfermedad.' },
  ],
  resumen: [
    'La grasa en la materia fecal, los gases y la **pérdida de peso** en alguien con enfermedad del páncreas obligan a pensar en falta de enzima [1].',
    'La enzima **no va en ayunas**: se mezcla con la comida. Entera, sin masticar.',
    'En adultos se empieza con **40.000 a 50.000 unidades** por comida y la mitad por merienda [1].',
    'Si no funciona: **toma, dosis, ácido, otra enfermedad**, en ese orden.',
    'Y para todo el curso: **a qué hora, qué más toma y desde cuándo**.',
  ],
  referencias: [PEI, THORAT, FITZSIMMONS, FUJITA],
  keywords: [
    'enzimas pancreáticas', 'pancreatina cómo se toma', 'insuficiencia pancreática exocrina', 'lipasa unidades dosis', 'esteatorrea', 'elastasa fecal',
    'pancreatitis crónica tratamiento', 'enzimas con las comidas', 'fibrosis quística enzimas', 'colonopatía fibrosante', 'cápsulas de pancreatina',
    'metformina y diarrea', 'farmacología gastrointestinal',
  ],
};
