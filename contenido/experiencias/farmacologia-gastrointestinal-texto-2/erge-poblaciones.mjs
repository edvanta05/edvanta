/**
 * Fuentes abiertas en PubMed y PubMed Central el 22-dic-2026.
 *   Texto completo: revisión de ERGE en el embarazo (Altuwaijri, 2022),
 *     frecuencia en el embarazo (Khurmatullina, 2025), alginato en el embarazo
 *     (Senthilkumaran, 2026), guía pediátrica NASPGHAN y ESPGHAN (Rosen, 2018),
 *     consenso chino de personas mayores (2024), criterios de Beers (2023),
 *     guía del ACG (Katz, 2022) y los casos de Roro (2021) y Saadah (2012).
 *   Solo resumen: preeclampsia (Lambert, 2014) y úlceras por medicamentos (Dağ, 2014).
 *
 * Diferencias entre fuentes: la revisión de Altuwaijri pone el sucralfato
 * después de los antiácidos; el ACG los pone juntos, con el alginato, en el
 * primer escalón. El consenso chino acepta IBP a demanda en mayores; Beers pide
 * no pasar de 8 semanas sin una razón. Se cuentan las dos.
 *
 * Cálculos propios: 26, 33 y 56 % por trimestre son datos del metaanálisis.
 *   Ejemplo: 10 semanas × 7 = 70 días; 70 − 56 = 14 días de más.
 *   Práctica: 8 tomas × 120 mL = 960 mL; 960 ÷ 6 kg = 160 mL por kg.
 *   La cifra de 160 mL por kg es solo la cuenta; la clase no da un límite
 *   porque ninguna fuente abierta lo fija.
 * Milena, Dayro, Hermes y los demás son personajes ficticios.
 */
import { PEDIATRIA, PREECLAMPSIA, DOXI, BEERS, MAYORES_CHINA, EMBARAZO_FRECUENCIA, EMBARAZO, ACG_ERGE, ALGINATO, PILDORA } from './fuentes.mjs';

export default {
  titulo: 'Poblaciones especiales: ERGE en embarazo, pediatría y adulto mayor',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Abre el cajón de medicinas de cualquier casa y vas a encontrar un frasco que usan todos. El de la abuela, el de la fiebre del niño, el que «a mí me sirvió». Te damos la bienvenida al Curso de Farmacología Gastrointestinal, en una clase que cabe entera en uno de esos cajones. Hoy hay un solo frasco de omeprazol y tres personas que lo quieren usar: una mujer embarazada, un bebé y un abuelo. Vas a decidir quién lo necesita. Te adelanto que la respuesta sorprende.' },
  objetivo: 'Que puedas atender el reflujo en el embarazo, en un bebé y en una persona mayor sin copiarle a ninguno lo que le sirvió al otro. Y que reconozcas, en cada uno, la señal que parece acidez y no lo es.',
  gancho: {
    titulo: 'El frasco de la casa',
    texto: 'Milena cose uniformes en Quibdó. Tiene 31 años y 28 semanas de embarazo. Llega con un frasco de omeprazol en la mano y una lista en el celular. «Es que en la casa todos tenemos acidez», dice, y se ríe. Lee la lista. Uno: ella, que ya no puede acostarse sin que le queme el pecho. Dos: su sobrino Dayro, de tres meses, que devuelve la leche después de cada toma. «Mi hermana quiere abrirle la cápsula en el tetero». Tres: su papá, Hermes, de 78, que desde el lunes siente un dolor en el centro del pecho cuando traga. «¿Nos alcanza con este frasco, o llevo dos?». Es una pregunta sencilla. Y si la contestas rápido, te equivocas tres veces.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos mujeres, una mayor y una joven, miran una tableta en la mesa de su casa; al lado hay un organizador de pastillas y una taza de café.',
      pie: 'En la casa se decide mucho más de lo que se cuenta en la farmacia. Pregunta siempre quién más usa ese medicamento.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/surcos-en-esofago-de-un-nino.webp', ancho: 600, alto: 510,
      alt: 'Vista de endoscopia de un esófago infantil: la pared tiene líneas profundas que corren a lo largo, como surcos.',
      pie: 'El esófago de un niño con esofagitis eosinofílica, una inflamación de tipo alérgico. Mira las líneas que corren a lo largo de la pared: se llaman surcos. En ese estudio los tenían 17 de 18 niños. Se puede confundir con reflujo porque también duele y dificulta tragar. La foto sola no basta: el diagnóstico necesita biopsia.',
      credito: { fuente: 'Saadah OI, Aburiziza AJ, Abu Shakra RI. Gastroenterol Res Pract. 2012;2012:328253, figura 1', url: 'https://doi.org/10.1155/2012/328253', licencia: 'CC BY 3.0', cambios: 'Recorte: panel a.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/esofagitis-por-capsula-de-doxiciclina.webp', ancho: 896, alto: 817,
      alt: 'Vista de endoscopia de la mitad del esófago: zonas rojas y heridas con bordes irregulares, y un resto de medicamento pegado a la pared.',
      pie: 'La mitad del esófago de un conductor de 50 años. Hay heridas y, pegado a la pared, un resto de la cápsula de doxiciclina que las causó. Llegó con un dolor de pecho tan fuerte que los médicos pensaron primero en el corazón, e hicieron bien. Es una sola persona. No significa que todo el que toma doxiciclina termine así.',
      credito: { fuente: 'Roro GM, Folvik G, Louis L, et al. BMC Gastroenterol. 2021;21:486, figura 2', url: 'https://doi.org/10.1186/s12876-021-02063-2', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'De las tres personas de la lista, ¿a cuál verías primero y por qué?',
      respuesta: 'A Hermes. Un dolor en el pecho a los 78 años no se llama acidez hasta que alguien haya mirado el corazón.',
    },
    {
      pregunta: 'Un bebé que devuelve leche, sube de peso y sonríe, ¿está enfermo?',
      respuesta: 'Lo más probable es que no. Devolver leche es muy común en los primeros meses, y casi siempre se resuelve con el tiempo.',
    },
  ],
  objetivos: [
    'Ordenar los escalones del tratamiento del reflujo durante el embarazo.',
    'Diferenciar un bebé que regurgita de un bebé con señales de alarma.',
    'Reconocer la lesión del esófago por una pastilla y enseñar a prevenirla.',
    'Preguntar por la razón y la duración de un IBP en una persona mayor.',
  ],
  conceptos: [
    { icono: 'Waves', termino: 'Regurgitación', definicion: 'Salida de leche o comida a la boca sin esfuerzo. En los bebés es frecuente y normal; no equivale a vómito ni a enfermedad [1].' },
    { icono: 'ShieldCheck', termino: 'Alginato', definicion: 'Sustancia de las algas que forma una capa flotante sobre el contenido del estómago y le dificulta subir.' },
    { icono: 'AlertTriangle', termino: 'Preeclampsia', definicion: 'Enfermedad del embarazo con presión alta que aparece después de la semana 20. Puede dar dolor en la boca del estómago, dolor de cabeza y cambios en la visión [2].' },
    { icono: 'Pill', termino: 'Esofagitis por medicamento', definicion: 'Herida que deja una pastilla cuando se queda pegada en el esófago y se deshace ahí. La causan sobre todo algunos antibióticos, los AINE y el alendronato [3].' },
    { icono: 'ClipboardList', termino: 'Criterios de Beers', definicion: 'Lista de medicamentos que conviene evitar o vigilar en personas mayores. La publica la sociedad estadounidense de geriatría [4].' },
  ],
  mapa: {
    centro: 'Un frasco, tres personas',
    ramas: [
      { titulo: 'Milena', icono: 'Users', nodos: ['Costumbres primero', 'Antiácido con calcio o alginato', 'Cuidado: preeclampsia'] },
      { titulo: 'Dayro', icono: 'Droplet', nodos: ['Regurgitar es normal', 'Sin omeprazol', 'Buscar alarmas'] },
      { titulo: 'Hermes', icono: 'Clock', nodos: ['Primero el corazón', 'La pastilla y el agua', '¿Por qué toma el IBP?'] },
      { titulo: 'Tu regla', icono: 'Flag', nodos: ['Mismo síntoma', 'Distinta pregunta'] },
    ],
  },
  secciones: [
    {
      titulo: 'El orden de la lista no es el orden de atender',
      parrafos: [
        'Milena leyó su lista en el orden en que la escribió. Tú la vas a leer en otro. Lo primero que haces es saltar al final. ¿Cómo está Hermes ahora mismo? ¿Tiene ahogo, sudor frío, dolor que le corre por el brazo? En las personas mayores, el dolor del pecho se estudia como si fuera del corazón hasta demostrar lo contrario [5].',
        'Milena lo llama por teléfono, delante de ti. Contesta él, molesto porque le interrumpieron el dominó. No suda, no se ahoga. Le duele cuando traga, y solo entonces. Ya lo vieron ayer en el puesto de salud: el electrocardiograma salió normal y le dijeron «es acidez». Bien. Alguien miró el corazón. Entonces hay tiempo para pensar, y volveremos a él.',
        'Quédate con esta idea, porque es toda la clase. **El mismo síntoma hace tres preguntas distintas.** En Milena la pregunta es qué se puede tomar sin riesgo para el bebé. En Dayro, si hace falta tomar algo. En Hermes, si lo que le duele es de verdad reflujo.',
      ],
    },
    {
      titulo: 'Milena: subir despacio',
      parrafos: [
        'La acidez en el embarazo es tan común que casi parece parte del paquete. Al reunir veintiún estudios, la tenía cerca de una de cada cuatro mujeres en los primeros tres meses. En los últimos tres, más de la mitad [6]. Las hormonas aflojan la puerta que separa el estómago del esófago, y el útero empuja desde el otro lado [7]. Casi siempre se va después del parto [8].',
        'El tratamiento sube por escalones, y empieza sin medicamentos. Comidas más pequeñas. Tres horas entre la cena y la cama. La cabecera levantada, y dormir sobre el **lado izquierdo** [7]. Milena cena a las nueve y se acuesta a las nueve y media, porque a esa hora el bebé la deja quieta. Ese es su primer escalón, y nadie se lo había preguntado.',
        'Si no alcanza, vienen los antiácidos. La revisión que seguimos prefiere los que llevan **calcio**, en dosis normales [7]. En exceso también hacen daño: demasiado carbonato de calcio puede subir el calcio en la sangre y afectar el riñón. ¿Cuáles no? El **bicarbonato de sodio**, el remedio de cocina de tantas casas, porque puede retener líquido y alterar la sangre de la madre y del bebé. Tampoco el trisilicato de magnesio por tiempo largo [7].',
        'La guía estadounidense pone en ese mismo escalón al alginato y al sucralfato [8]. Con el alginato, los pocos estudios en embarazadas muestran alivio y buena tolerancia. Son pocos y pequeños, así que lo decimos con esa modestia [9].',
        '¿Y el omeprazol del frasco? No está prohibido. Los estudios en embarazadas no han mostrado un aumento claro de malformaciones. Pero se deja para cuando lo demás falla, y lo decide su médico [7]. Hoy, a Milena, no le hace falta.',
      ],
    },
    {
      titulo: 'La acidez que no es acidez',
      parrafos: [
        'Antes de que Milena guarde el antiácido, hazle tres preguntas más. ¿Te duele la cabeza? ¿Ves luces o borroso? ¿El dolor es una punzada fija en la boca del estómago o debajo de las costillas derechas?',
        'Después de la semana 20 existe una enfermedad que puede disfrazarse de mala digestión. Se llama **preeclampsia**. Sube la presión y puede dañar el hígado, el riñón y el cerebro. Un dolor persistente en la parte alta del abdomen es una de sus señales graves, igual que el dolor de cabeza y los cambios en la visión [2].',
        'Por eso, en una embarazada de más de veinte semanas, tómale la presión. Es un gesto de un minuto. La de Milena está en 112 sobre 68. No le duele la cabeza, y su ardor sube y baja con la comida, como el de siempre. Puede irse tranquila, sabiendo qué la haría correr a urgencias.',
      ],
    },
    {
      titulo: 'Dayro: el valor de no dar nada',
      parrafos: [
        'La hermana de Milena quiere abrir la cápsula en el tetero. Antes de asustarla, pregunta. ¿Sube de peso? Sí, la enfermera la felicitó. ¿Cómo devuelve la leche? Le sale por la boca, sin fuerza, y se queda tan contento. ¿Fiebre, sangre, vómito verde? Nada.',
        'Dayro no está enfermo. Es lo que algunos pediatras llaman, con cariño, un vomitador feliz. Devolver leche es normal en los primeros meses, y las guías son tajantes: **no se dan medicamentos para bajar el ácido a un bebé sano porque regurgita o porque llora** [1].',
        '¿Por qué tanta firmeza con algo que parece inofensivo? Por dos razones. La primera es que no sirve. Hay cinco ensayos en bebés, y en ninguno el omeprazol o sus parientes alivió más que el placebo [1]. La segunda es que el ácido también defiende. Quitarlo sin motivo deja la puerta más abierta a las infecciones.',
        'Entonces, ¿qué se ofrece? Tiempo y ajustes. Tomas más pequeñas y más seguidas, sin forzar el final del tetero. A veces, leche espesada, si el pediatra lo indica. Y algo que contradice el consejo de muchas abuelas: para dormir, **boca arriba y en una superficie plana**. Ni de lado, ni con la cuna inclinada [1].',
        'Lo que sí cambia todo son las alarmas. Vómito con fuerza en cada toma, vómito verde o con sangre, fiebre, pérdida de peso, mucho sueño o una mollera abultada. También que empiece después de los seis meses, o que siga pasado el año [1]. Con cualquiera de ellas, ese bebé va al médico el mismo día. En los niños mayores, que ya saben decir «me quema», sí se puede probar un tratamiento de cuatro a ocho semanas. Y si no mejoran, hay que buscar otra cosa, como una esofagitis de origen alérgico [1].',
      ],
    },
    {
      titulo: 'Hermes: la culpa era del vaso de agua',
      parrafos: [
        'Volvamos al dominó. En las personas mayores el reflujo engaña. Muchas no sienten ardor aunque tengan el esófago lastimado: en un estudio, la mitad de quienes tenían esofagitis no lo sentía. Y la intensidad del ardor no dice qué tan grave es el daño [5].',
        'Pero a Hermes le duele **al tragar**, y le empezó el lunes. Un síntoma con fecha de inicio pide otra pregunta: ¿qué cambió ese día? Milena revisa. El domingo le recetaron doxiciclina para una herida infectada en la pierna. ¿Y cómo se la toma? «En la cama, con un sorbito, para no levantarme al baño».',
        'Ahí está. La cápsula se quedó pegada a mitad de camino y se deshizo contra la pared. Se llama esofagitis por medicamento. En una serie de 48 personas, más de ocho de cada diez habían tomado la pastilla con poca agua o acostadas. Y la mitad de los casos eran por doxiciclina o tetraciclina [10].',
        'El remedio no está en el frasco de omeprazol. Está en un vaso de agua completo, sentado o de pie, y sin acostarse durante al menos quince minutos [3]. Pero Hermes ya tiene la herida y sigue tomando la cápsula que la causó. Así que llamas a quien la formuló. Hay que decidir hoy si se cambia el antibiótico, porque la pierna también importa.',
        'De paso, revisas lo demás. Toma un medicamento para la presión de la familia de los antagonistas del calcio. Esos fármacos pueden aflojar la puerta del esófago y empeorar un reflujo, igual que los nitratos y algunos sedantes [5]. No se suspende por eso. Se anota y se conversa con el médico.',
      ],
    },
    {
      titulo: 'Entonces, ¿de quién era el frasco?',
      parrafos: [
        'Falta una pregunta que casi se nos escapa. Si nadie lo necesita, ¿quién lo compró? «Es de mi papá», dice Milena. «Lo toma hace como dos años. Desde que salió del hospital». ¿Por qué se lo mandaron? Silencio. Ni ella ni Hermes lo saben.',
        'Esa escena se repite en miles de casas. Los criterios de Beers piden evitar un IBP de forma continua por más de ocho semanas en personas mayores, **salvo que haya una razón**. Lo asocian con diarrea por una bacteria llamada Clostridioides difficile, con neumonía y con fracturas [4]. Asociar no es demostrar que las cause. Pero basta para no seguir dándolo por costumbre.',
        'Las razones válidas existen, y conviene saberlas. Lesiones del esófago, Barrett, un AINE todos los días, corticoides por la boca, o el intento de suspenderlo que ya falló una vez [4]. Si Hermes tiene alguna, el omeprazol se queda. Si no, su médico puede planear el retiro. Tú no lo suspendes: haces la pregunta y la dejas por escrito.',
        'Milena salió de tu farmacia con un antiácido, una hoja de papel y ningún omeprazol nuevo. En la hoja, tres renglones. Para ella: cenar a las siete, lado izquierdo, y correr si le duele la cabeza o ve luces. Para Dayro: nada, y boca arriba. Para Hermes: agua, de pie, y una llamada al médico esta misma tarde. El frasco de la casa resultó ser de uno solo, y ni siquiera él sabía por qué.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'La acidez crece con el embarazo',
      alt: 'La acidez aparece en 26 de cada cien mujeres en el primer trimestre, 33 en el segundo y 56 en el tercero.',
      eje: 'Porcentaje de embarazadas con reflujo.',
      barras: [
        { etiqueta: 'Primer trimestre', valor: 26, rotulo: '26 %', tono: 'normal' },
        { etiqueta: 'Segundo trimestre', valor: 33, rotulo: '33 %', tono: 'normal' },
        { etiqueta: 'Tercer trimestre', valor: 56, rotulo: '56 %', tono: 'alerta' },
      ],
      nota: 'Reúne 21 estudios de varios países, con 9.497 mujeres. La cifra cambia mucho de un estudio a otro.',
      fuente: 'elaborado con la referencia 6.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los escalones del reflujo en el embarazo',
      alt: 'Primero costumbres, luego antiácidos con calcio o alginato, después sucralfato o antihistamínicos H2 y al final un IBP; el bicarbonato queda por fuera.',
      columnas: ['Escalón', 'Qué se usa', 'Qué cuidar'],
      filas: [
        ['1. Costumbres', 'Comidas pequeñas, tres horas antes de dormir, lado izquierdo, cabecera levantada [7]', 'Preguntar el horario real de la cena'],
        ['2. Alivio local', 'Antiácido con calcio o alginato [7,8]', 'Dosis normales: el exceso de calcio también daña'],
        ['3. Si persiste', 'Sucralfato, o un antagonista H2 junto al antiácido [7]', 'Lo indica el médico'],
        ['4. Si nada alcanza', 'Un IBP [7]', 'Decisión médica. No está prohibido, pero no es el comienzo'],
        ['Por fuera', 'Bicarbonato de sodio y trisilicato de magnesio [7]', 'Retiene líquido y altera la sangre; el trisilicato, sobre todo en uso largo'],
      ],
      nota: 'Las guías no ordenan igual el sucralfato: la estadounidense lo pone en el segundo escalón [8].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Embarazo de más de 20 semanas y dolor en la boca del estómago',
      texto: 'Toma la presión y pregunta por dolor de cabeza y visión borrosa o con luces. **Si la presión está en 140 sobre 90 o más, o hay cualquiera de esos síntomas, va a urgencias** [2]. No le vendas un antiácido para probar.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Un bebé que devuelve la leche',
      alt: 'Si hay alarmas, va al médico el mismo día; si sube de peso y está contento, se ajustan las tomas y no se da medicamento.',
      preguntas: [
        { pregunta: '¿Vómito verde o con sangre, fiebre, mucho sueño, mollera abultada o vómito con fuerza en cada toma?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias o consulta el mismo día.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Baja de peso o no gana lo esperado? ¿Empezó después de los seis meses o sigue pasado el año?', respuestas: [
          { cuando: 'Sí', hacer: 'Cita con pediatría pronto. Puede no ser reflujo.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Tomas más pequeñas y seguidas. Dormir boca arriba y plano. Sin medicamento.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la referencia 1.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Cómo una cápsula termina haciendo una herida',
      alt: 'Poca agua y acostarse dejan la cápsula pegada al esófago; ahí se deshace y quema la pared, y aparece dolor al tragar.',
      origen: 'Una cápsula de doxiciclina a la hora de dormir',
      nodos: [
        { icono: 'Droplet', titulo: 'Un sorbo', efecto: 'La cápsula no baja', texto: 'Con poca agua, la gelatina se pega a la pared del esófago [3].', tono: 'alerta' },
        { icono: 'Clock', titulo: 'A la cama', efecto: 'La gravedad deja de ayudar', texto: 'Acostarse enseguida la deja detenida, casi siempre en la parte media [3].', tono: 'alerta' },
        { icono: 'Flame', titulo: 'Se deshace', efecto: 'Lastima la pared', texto: 'El medicamento sale concentrado en un solo punto y abre una herida.', tono: 'alto' },
        { icono: 'CheckCircle2', titulo: 'Lo que la evita', efecto: 'Agua y tiempo', texto: 'Más de medio vaso de agua, de pie o sentado, y quince minutos sin acostarse [3].', tono: 'bien' },
      ],
      resultado: 'Dolor al tragar que empieza de un día para otro. Pregunta qué medicamento es nuevo.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: 'Una mujer con 34 semanas cuenta que calma la acidez con una cucharadita de bicarbonato en agua. ¿Qué le propones?',
      opciones: [
        { texto: 'Seguir igual, porque es un remedio natural y barato.', correcta: false, retro: 'Que esté en la cocina no lo hace inocente. Puede retener líquido y alterar la acidez de la sangre [7].' },
        { texto: 'Pasar a omeprazol, porque ya está en el último trimestre.', correcta: false, retro: 'El trimestre no salta escalones. El IBP queda para cuando lo demás falla.' },
        { texto: 'Tomarle la presión y cambiarlo por un antiácido con calcio.', correcta: true, retro: 'Primero se descarta que ese dolor sea otra cosa. Después, un antiácido con calcio en dosis normales reemplaza bien al bicarbonato.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Cuál de estos bebés necesita que lo vean hoy?',
      opciones: [
        { texto: 'El de dos meses que hoy vomitó verde dos veces.', correcta: true, retro: 'El vómito verde puede indicar que el intestino está tapado. Es una urgencia, no reflujo.' },
        { texto: 'El de cuatro meses que mancha tres baberos al día.', correcta: false, retro: 'Si gana peso y está contento, los baberos son un problema de lavandería, no de salud.' },
        { texto: 'El de tres meses que llora al final de la tarde.', correcta: false, retro: 'El llanto de la tarde es muy común en un bebé sano y no se trata con un IBP [1].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Un hombre de 70 años toma alendronato en la noche, ya acostado, con un sorbo. Le duele al tragar desde ayer. ¿Qué es lo más urgente?',
      opciones: [
        { texto: 'Darle un antiácido y enseñarle a tomarlo sentado la próxima.', correcta: false, retro: 'La enseñanza es buena, pero llega tarde: la herida ya puede estar ahí y él seguiría tomando lo que la causa.' },
        { texto: 'Pedirle que no tome otra dosis hasta hablar con su médico hoy.', correcta: true, retro: 'El alendronato es una de las causas conocidas [3]. Hay que frenar la agresión, valorar la herida y luego enseñar.' },
        { texto: 'Explicarle que a su edad el ardor es normal y pasa solo.', correcta: false, retro: 'No es ardor, es dolor al tragar, y tiene fecha de inicio. A ninguna edad es normal.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Revisa la cápsula que hirió a Hermes', texto: 'Mira en la doxiciclina cómo se toma y qué preguntar antes de entregarla.', boton: 'Ver la doxiciclina', ruta: '/vademecum/doxiciclina' },
    { titulo: 'Pon a prueba tus preguntas', texto: 'Practica la entrevista y la remisión con preguntas de atención farmacéutica.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Las preguntas detrás del omeprazol de Hermes',
    enunciado: 'El médico de Hermes contestó tu nota. Pide datos: desde cuándo toma omeprazol, por qué y si algo lo justifica. En la historia dice que lo empezaron en el hospital por una neumonía, hace dos años. No toma AINE, ni corticoides, ni anticoagulantes. Nunca le han hecho una endoscopia. Vamos a preparar la respuesta.',
    pasos: [
      { titulo: 'Compara el tiempo con el límite', accion: 'Dos años son unas 104 semanas. Los criterios de Beers hablan de ocho [4].', porque: 'El número no obliga a suspender. Obliga a buscar la razón.' },
      { titulo: 'Busca la razón de ayer', accion: 'Lo empezaron durante una hospitalización, y esa hospitalización ya terminó.', porque: 'Muchos IBP se inician en el hospital y nadie los revisa después. Ese es el hallazgo principal.' },
      { titulo: 'Busca una razón de hoy', accion: 'Sin AINE, sin corticoides, sin lesiones conocidas ni intento previo de retiro.', porque: 'Si hubiera una sola de esas razones, la conclusión sería la contraria.' },
      { titulo: 'Mira el momento', accion: 'Hoy tiene una herida reciente en el esófago.', porque: 'Retirar el IBP justo ahora sería mala idea. Primero que sane; el retiro se planea después.' },
      { titulo: 'Escribe una propuesta corta', accion: '«Sin indicación actual conocida. Sugiero mantenerlo hasta que sane el esófago y valorar el retiro en el próximo control».', porque: 'Una nota de dos líneas se lee. Una de dos páginas se archiva.' },
    ],
    conclusion: 'El frasco no era un error: fue útil en un momento y nadie volvió a preguntar. Se queda unas semanas más, por una razón nueva, y esta vez con fecha de revisión.',
  },
  practica: {
    titulo: 'La hermana de Milena vuelve', objetivo: [2],
    enunciado: 'Dos semanas después entra la mamá de Dayro. El niño ya tiene tres meses y medio y pesa 6 kilos. «Sigue devolviendo», dice. Le da ocho teteros al día de 120 mililitros, y le insiste hasta que lo termina. La abuela le consiguió una almohada para dormirlo inclinado. También le ofrecieron domperidona en otra farmacia. Sube bien de peso y no tiene ninguna alarma.',
    preguntas: [
      '¿Cuánta leche recibe al día, y cuánto es por cada kilo?',
      '¿Qué dos cosas de esta historia cambiarías hoy, y cuál no aceptarías?',
      '¿Qué le dirías sobre la almohada?',
    ],
    pistas: [
      'Multiplica el número de teteros por el volumen y luego divide por el peso.',
      'Fíjate en el verbo «insistir», y en el medicamento que le ofrecieron.',
      'Piensa en cómo recomiendan las guías que duerma un bebé, aunque regurgite.',
    ],
    solucion: [
      '**960 mililitros al día, unos 160 por kilo.** 8 × 120 = 960; 960 ÷ 6 = 160. Lleva esa cifra al control de crecimiento: el volumen adecuado lo define pediatría.',
      '**Cambiarías la insistencia y la almohada.** Tomas más pequeñas y más seguidas, y parar cuando el niño se retira. **No aceptarías la domperidona**: la guía pediátrica sugiere no usarla para el reflujo [1].',
      '**La almohada sale de la cuna.** Dormir inclinado o de lado no se recomienda en bebés, ni siquiera con reflujo. Boca arriba y plano [1].',
      'Si pensaste en cambiar de leche, guarda la idea: la prueba con una fórmula especial existe, pero para casos que no mejoran y con el pediatra.',
    ],
  },
  caso: {
    titulo: 'Una acidez de madrugada', objetivo: [1],
    contexto: 'Son las seis de la mañana. Yesenia, con 33 semanas de embarazo, espera a que abras. Pasó la noche con un dolor fijo en la boca del estómago que se le corre a la derecha. Ya tomó dos antiácidos y no cedió. Le duele la cabeza «por no dormir». Pide algo más fuerte. Le tomas la presión: 148 sobre 96. La repites a los cinco minutos y sale casi igual.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le ofrezco un alginato y le pido que vuelva por la tarde.', correcta: false, retro: 'El alginato sirve para el reflujo. Este dolor no cede, no cambia con la comida y viene con presión alta.' },
      { texto: 'Le sugiero dormir sobre el lado izquierdo y tomar mucha agua.', correcta: false, retro: 'Es un buen consejo para otra persona. Aquí se pierde tiempo que ella y el bebé necesitan.' },
      { texto: 'La envío a urgencias de maternidad ya, con la presión anotada.', correcta: true, retro: 'Más de 20 semanas, presión alta, dolor persistente arriba y dolor de cabeza: puede ser preeclampsia grave [2]. No va sola, y la nota viaja con ella.' },
      { texto: 'Le consigo cita con su ginecólogo para esta misma semana.', correcta: false, retro: 'Una semana es demasiado. Es una sospecha que se resuelve en horas y en un hospital.' },
    ],
  },
  errores: [
    { error: 'Abrir una cápsula de omeprazol en el tetero de un bebé sano.', correccion: 'No alivia más que un placebo y quita una defensa contra las infecciones. Un bebé que regurgita y crece bien no necesita medicamento [1].' },
    { error: 'Decirle a una embarazada que no puede tomar nada.', correccion: 'Sí hay opciones, y sufrir en silencio no es un tratamiento. Se empieza por las costumbres y se sube por escalones.' },
    { error: 'Llamar acidez a cualquier dolor de pecho de una persona mayor.', correccion: 'Primero el corazón. Después, preguntar si duele al tragar y qué medicamento es nuevo.' },
    { error: 'Entregar doxiciclina diciendo solo la hora.', correccion: 'Falta lo que evita la herida: vaso de agua completo, de pie o sentado, y quince minutos sin acostarse [3].' },
    { error: 'Suspender por tu cuenta un IBP antiguo.', correccion: 'Puede haber una razón que no conoces. Pregunta, escribe lo que encontraste y deja la decisión al médico.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué va antes que cualquier medicamento en la acidez del embarazo?', respuesta: 'Comidas pequeñas, tres horas entre la cena y la cama, cabecera levantada y dormir sobre el lado izquierdo.' },
    { objetivo: 1, pregunta: '¿Qué antiácido casero se evita en el embarazo?', respuesta: 'El bicarbonato de sodio. Puede causar retención de líquido y alterar la sangre de la madre y del bebé.' },
    { objetivo: 2, pregunta: '¿Por qué no se da omeprazol a un bebé que solo regurgita?', respuesta: 'Porque en los ensayos no alivió más que el placebo, y porque el ácido ayuda a defenderse de las infecciones.' },
    { objetivo: 2, pregunta: 'Nombra tres alarmas en un bebé que devuelve la leche.', respuesta: 'Vómito verde o con sangre, pérdida de peso y fiebre. También mucho sueño, mollera abultada o vómito con fuerza en cada toma.' },
    { objetivo: 3, pregunta: 'Dolor al tragar que empezó de un día para otro. ¿Qué preguntas?', respuesta: 'Qué medicamento es nuevo, con cuánta agua lo toma y si se acuesta enseguida.' },
    { objetivo: 4, pregunta: 'Nombra dos razones que justifican un IBP de largo plazo en una persona mayor.', respuesta: 'Lesiones del esófago o Barrett, y el uso diario de un AINE. También los corticoides por la boca o un retiro que ya falló.' },
  ],
  resumen: [
    'El mismo ardor hace **tres preguntas distintas** según quién lo siente.',
    'En el embarazo se **sube por escalones**, y después de la semana 20 se toma la presión.',
    'Un bebé que regurgita y crece bien **no necesita medicamento**. Las alarmas cambian todo.',
    'Dolor al tragar de aparición repentina: busca **la pastilla y el vaso de agua**.',
    'En una persona mayor, un IBP necesita **una razón y una fecha de revisión**.',
  ],
  referencias: [PEDIATRIA, PREECLAMPSIA, DOXI, BEERS, MAYORES_CHINA, EMBARAZO_FRECUENCIA, EMBARAZO, ACG_ERGE, ALGINATO, PILDORA],
  keywords: ['acidez en el embarazo', 'reflujo en bebés', 'omeprazol en bebés', 'esofagitis por doxiciclina', 'ibp en adulto mayor', 'criterios de beers omeprazol'],
};
