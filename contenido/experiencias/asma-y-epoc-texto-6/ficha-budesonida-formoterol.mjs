/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: GINA 2026 (resumen ejecutivo),
 *     Basheti 2017, Wei 2023, Janson 2016 y Tiwari 2024.
 *   Solo el resumen: Raaska 2002, Rennard 2009, Sharafkhaneh 2012, Jiao 2026 y
 *     Fält 2007. GOLD 2026, por la revisión de Cazzola.
 *
 * NO se pudieron abrir las fichas técnicas ni la consulta del INVIMA. La clase no
 * dice qué presentaciones se venden en Colombia ni qué indicación tiene cada una.
 *
 * Dosis. GINA nombra la presentación de 160/4,5 µg por lo que sale de la boquilla.
 * La misma aparece como 200/6 cuando la caja cuenta lo que hay adentro (unidad 2).
 *
 * Conflictos de interés: Janson, Rennard, Sharafkhaneh y Fält tuvieron apoyo del
 * fabricante de budesonida/formoterol. Janson es un ensayo de laboratorio, sin
 * pacientes, y no se nombran los aparatos para no recomendar una marca.
 *
 * Raaska: diez personas sanas, una sola inhalación de 1.000 µg y cinco días de
 * itraconazol. El promedio fue 4,2 veces, con un rango de 1,7 a 9,8.
 *
 * Jiao encontró una señal de paladar hendido con montelukast más corticoide, con
 * menos de cinco casos. Se cuenta en la ficha de montelukast, no en esta.
 *
 * Cálculos propios: Pechené, 4 al día por 22 días = 88; 120 − 88 = 32 de más, casi
 * una y media al día. Viáfara, 2 de fondo + 5 = 7; con dos más, 9, por encima de 8.
 */
import { BASHETI, FALT, GINA, GOLD, JANSON, JIAO, RAASKA, RENNARD, SHARAFKHANEH, TIWARI, WEI } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Budesonida/formoterol (fumarato dihidrato), inhalado',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. En esta ficha van dos medicamentos en un solo aparato. Ya viste por qué se juntan. Aquí aprendes a entregarlos: cuántas inhalaciones, cómo se carga, dónde se guarda y con qué no se cruza.' },
  objetivo: 'El objetivo de esta clase es que al entregar budesonida con formoterol sepas para qué se la formularon, cuentes las inhalaciones permitidas en un día, corrijas la técnica y reconozcas los medicamentos que la vuelven demasiado fuerte.',
  gancho: {
    titulo: '«Ya no me coge»',
    texto: 'Sarmiento afina pianos en Buenaventura, que es como secar ropa bajo la lluvia. Entra con el estuche de las llaves en una mano y un inhalador de polvo en la otra. «Esto ya no me coge», dice. Lleva dos años con budesonida y formoterol, y hasta marzo dormía de corrido. Ahora se despierta tosiendo. Lo abre, lo acuesta en la palma para cargarlo, sopla adentro «para limpiarlo» y aspira. Lo hace rápido, con la seguridad de quien ya se lo sabe. «¿Ve? Lo mismo de siempre». Tú acabas de contar tres cosas que no son lo mismo de siempre.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/casos-clinicos.webp', ancho: 1920, alto: 815,
      alt: 'Dos profesionales de bata blanca revisan información en una tableta.',
      pie: 'Con este inhalador, la misma caja puede ir a horas fijas, a demanda o de las dos formas. Antes de entregarlo, confirma en la fórmula cuál es.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/etiqueta-de-pasos-en-el-inhalador-de-polvo.webp', ancho: 633, alto: 570,
      credito: { fuente: 'Basheti IA, Obeidat NM, Reddel HK. NPJ Prim Care Respir Med. 2017;27:9, figura 1', url: 'https://doi.org/10.1038/s41533-017-0011-4', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos inhaladores de polvo con los pasos de uso pegados en el cuerpo del aparato, uno en árabe y otro en inglés.',
      pie: 'La etiqueta del estudio, en árabe para los pacientes y en inglés para los lectores. Trae nueve pasos. En la de cada persona se resaltaban los que hizo mal. Con ella, muchas más personas conservaron la técnica a los tres meses [5]. Puedes hacer una parecida con papel y cinta.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/placas-blancas-de-candidiasis-en-la-mejilla.webp', ancho: 750, alto: 334,
      credito: { fuente: 'Tiwari AV, Dangore-Khasbage S. Cureus. 2024;16(2):e54916, figura 1', url: 'https://doi.org/10.7759/cureus.54916', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Interior de las dos mejillas de un hombre con placas blancas; unas flechas negras las señalan.',
      pie: 'Candidiasis en las dos mejillas de un hombre de sesenta y cinco años con diabetes, que fumaba y había tomado antibióticos. Las placas se desprendían al raspar [9]. A él no se la causó un inhalador. El corticoide que se queda en la boca puede producir algo parecido, y por eso se enjuaga.',
    },
  ],
  activacion: [
    { pregunta: '¿Qué has aprendido a hacer bien y, sin darte cuenta, dejaste de hacer igual?', respuesta: 'Con un inhalador pasa lo mismo. La mano lo repite todos los días y va soltando pasos.' },
    { pregunta: 'Alguien usa budesonida con formoterol dos veces al día y hoy se ahogó. ¿Puede usar una inhalación más?', respuesta: 'Depende de para qué se lo formularon. En asma, si le dieron el plan de fondo y rescate con el mismo inhalador, sí. En la EPOC se usa otro para el rescate.' },
  ],
  objetivos: [
    'Identificar en la fórmula si el inhalador va a horas fijas, a demanda o de las dos formas.',
    'Contar las inhalaciones de un día y reconocer cuándo se pasa el tope.',
    'Corregir los pasos que más se pierden con el inhalador de polvo.',
    'Detectar un antimicótico o antiviral que multiplica la budesonida.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Combinación fija', definicion: 'Dos medicamentos en cada inhalación. Aquí, un corticoide que desinflama y un broncodilatador que abre rápido y dura horas.' },
    { icono: 'Repeat', termino: 'De mantenimiento y rescate', definicion: 'El mismo inhalador se usa a horas fijas y también cuando hay síntomas. Solo en asma.' },
    { icono: 'Droplets', termino: 'Polvo seco', definicion: 'Medicamento molido muy fino, sin gas. Sale con la fuerza de quien aspira y se daña con la humedad.' },
    { icono: 'Shuffle', termino: 'Inhibidor del CYP3A4', definicion: 'Medicamento que frena la enzima del hígado que destruye la budesonida. La que se absorbe se queda más tiempo.' },
  ],
  mapa: {
    centro: 'Budesonida con formoterol',
    ramas: [
      { titulo: 'Para qué', icono: 'Target', nodos: ['Asma: fondo y rescate', 'Asma leve: a demanda', 'EPOC: solo a horas fijas'] },
      { titulo: 'El tope del día', icono: 'Calculator', nodos: ['12 desde los 12 años', '8 de los 6 a los 11', 'Se suman todas'] },
      { titulo: 'La técnica', icono: 'Wind', nodos: ['Cargar en vertical', 'Botar el aire afuera', 'Aspirar fuerte y hondo'] },
      { titulo: 'Se cruza con', icono: 'Shuffle', nodos: ['Itraconazol, ketoconazol', 'Ritonavir', 'Betabloqueadores'] },
      { titulo: 'Se guarda', icono: 'Lock', nodos: ['Tapado y seco', 'Lejos del baño', 'Enjuagar la boca'] },
    ],
  },
  secciones: [
    {
      titulo: 'Para qué se lo dieron',
      parrafos: [
        'Antes de tocar la técnica, le haces una pregunta rara. «¿Usted para qué usa este inhalador?». Sarmiento se ríe. «Pues para el asma». Le pides más. ¿A qué horas? Dos en la mañana y dos en la noche. ¿Y si se ahoga? Otra del mismo. Eso es lo que hay que saber, porque esta caja sirve para planes distintos.',
        'En el asma hay tres. A demanda, sin horas fijas, cuando el asma es leve. A horas fijas y a demanda, con el mismo aparato. O solo a horas fijas, con otro inhalador para el ahogo. GINA, la estrategia mundial del asma, prefiere los dos primeros **desde los doce años** [1].',
        '¿Por qué sirve de rescate? Porque el formoterol abre en minutos. Otros broncodilatadores largos, como el salmeterol, se demoran. Por eso no se cambia un inhalador combinado por otro «porque también es para el asma».',
        'En la EPOC es otra historia. Se usan dos inhalaciones cada doce horas y **no se usa para el ahogo**. Esa fue la forma en que se probó [2,3]. Además, hoy se reserva para personas escogidas. Si alguien tiene EPOC sin asma, los expertos prefieren empezar por dos broncodilatadores juntos [4].',
      ],
    },
    {
      titulo: 'La cuenta del día',
      parrafos: [
        'Sarmiento tiene la presentación más usada en adultos. Cada inhalación entrega ciento sesenta microgramos de budesonida y cuatro y medio de formoterol. Vas a verla con otros números en la caja, y es la misma: unos cuentan lo que sale y otros, lo que hay adentro.',
        'Con su plan, dos en la mañana y dos en la noche son cuatro. Si se ahoga usa una más, y puede repetirla si a los pocos minutos no mejora. En una sola ocasión no se pasa de seis. En todo el día, **no se pasa de doce**. Si necesita más, no es cuestión de aguantar: tiene que verlo alguien ese mismo día [1].',
        'En niños de seis a once años el tope baja a ocho, y se usa una presentación más suave [1]. Y se suman todas: las fijas y las de rescate.',
        'La cuenta también te cuenta cómo va el asma. «¿Cuántas de más ha usado esta semana?». Sarmiento mira al techo. «Dos o tres. Cada noche». Son quince o veinte en la semana. No se pasó del tope ningún día, y aun así el asma está desafinada.',
      ],
    },
    {
      titulo: 'Tres cosas que se corrieron',
      parrafos: [
        'Ahora sí, el aparato. Le preguntas si un piano recién afinado se queda así. «Ni un mes», contesta. «Aquí la madera se hincha y las cuerdas se corren. Y nadie se da cuenta, porque se corre de a poquito». Le devuelves el inhalador. «Con esto pasa igual».',
        'No es un regaño. En Jordania enseñaron la técnica a personas con asma hasta que todas la hicieron perfecta. A los tres meses, sin nada que se las recordara, **solo una de cada ocho** la conservaba. A otras les pegaron una etiqueta con los pasos en el aparato. De ellas, dos de cada tres la conservaron [5]. Y usaban menos rescate.',
        '¿Qué se le corrió a Sarmiento? Primero, lo cargó acostado. Este tipo de aparato mide el polvo con la gravedad y se carga de pie, con la boquilla mirando al techo. Segundo, sopló adentro. El aliento trae agua y además bota la dosis. Tercero, no aguantó la respiración al final.',
        'Lo de soplar es muy común. En China, después de una clase con farmacéutico, una de cada cinco personas seguía sin botar bien el aire antes de aspirar [6]. Y fíjate que ya les habían enseñado. Por eso no preguntas «¿lo usa bien?». Le pides que te muestre.',
        'La inhalación es distinta a la del aerosol con gas. Aquí nadie empuja. Se aspira **fuerte y hondo desde el comienzo**, porque ese jalón es el que levanta el polvo.',
      ],
    },
    {
      titulo: 'Lo que hace la humedad',
      parrafos: [
        '«¿Y dónde lo guarda?». En el estuche de afinar, con la tapa suelta. Y en la noche, en el baño, para acordarse cuando se cepilla.',
        'El polvo seco es como harina muy fina. Con agua en el aire se hace grumos, y un grumo no llega al bronquio. En un laboratorio dejaron tres aparatos distintos durante tres meses en calor y humedad, como los de la costa. La parte fina, la que alcanza a llegar al pulmón, bajó en todos. En dos bajó poco. En el otro se perdieron **dos terceras partes** [7]. La prueba la pagó un fabricante, así que no la uses para escoger marca. Quédate con la idea.',
        'La solución no cuesta. Tapa cerrada hasta que suene, apenas termine. Fuera del baño y de la cocina. La boquilla se limpia con un paño seco y no se lava. Y se mira la fecha: después de abierto dura lo que diga el inserto de ese aparato, no lo que diga la caja cerrada.',
        'Para que no se le olvide la dosis sin el baño, cambias el gancho. Sarmiento se toma un tinto a las seis y otro a las seis. Ahí va: inhalador, enjuague y tinto.',
      ],
    },
    {
      titulo: 'La uña',
      parrafos: [
        'Ya tenías tres explicaciones para la tos. Pero terminas la lista igual. «¿Algo nuevo desde marzo?». Se quita el zapato izquierdo en la mitad de la droguería. Tiene hongo en la uña gorda. Mañana empieza unas cápsulas de **itraconazol** que le mandó otro médico.',
        'La budesonida que se traga o pasa a la sangre casi no se nota, porque el hígado la destruye rápido. El itraconazol frena esa limpieza. Cuando se probó en personas sanas, la budesonida en la sangre **subió cuatro veces**, y el cuerpo empezó a fabricar menos de su propio corticoide [8]. Con semanas así puede aparecer lo que casi nunca da un inhalado: cara redonda, moretones, azúcar alta y, al suspender, una falta peligrosa de corticoide propio.',
        'GINA nombra tres que hay que buscar: itraconazol, ketoconazol y ritonavir, un antiviral que va en tratamientos del VIH y de la COVID [1]. En los días de una pastilla para COVID nadie debe soltar su inhalador por su cuenta. Se consulta, porque quitarlo de golpe también es peligroso.',
        'Llamas al médico de la uña. Un hongo de la uña puede esperar una semana, y hay otras formas de tratarlo que no tocan esa enzima. No sabía lo del inhalador. Cambia el plan. Sarmiento se vuelve a poner el zapato.',
        'El otro componente también tiene cruces. El formoterol es primo del salbutamol, así que con propranolol pierde fuerza. Y da lo mismo que él: temblor y palpitaciones, sobre todo si se suman muchas en un día.',
      ],
    },
    {
      titulo: 'Afinar otra vez en marzo',
      parrafos: [
        'Falta la boca. Después de las dosis fijas se enjuaga con agua y se bota. Así baja el riesgo de ronquera y de placas blancas. Después de una de rescate no hace falta, y eso también lo dice GINA [1]. Mejor que la use rápido y no que busque un lavamanos.',
        'Si te pregunta una mujer embarazada, la respuesta tranquiliza. En más de cuarenta mil embarazos de mujeres con asma, ningún esquema de inhaladores de fondo se asoció con más malformaciones graves [10]. Y a la leche pasa tan poca budesonida que en la sangre de los bebés no se pudo medir [11]. El riesgo grande es una crisis.',
        'Le pegas a Sarmiento una tira de cinta con tres palabras, las suyas: parado, afuera, aguanto. Las letras quedan torcidas. Se la explica a la señora que espera detrás, y se la explica bien.',
        'Vuelve a las tres semanas. Duerme de corrido y no recuerda el último rescate. Le pides que te muestre. Lo carga de pie, bota el aire hacia un lado, aspira. Y suelta de una vez. «Aguanto», dice, antes de que hables, y se señala la cinta. Saca la agenda donde tiene los pianos y busca un renglón vacío en marzo. Escribe: «Colegio, dos de cola. Farmacia, pulmones».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Cuántas inhalaciones y hasta cuántas',
      alt: 'Esquemas de budesonida con formoterol según el uso: asma a demanda, asma de fondo y rescate, niños y EPOC.',
      columnas: ['Para quién', 'A horas fijas', 'En un ahogo', 'Tope al día'],
      filas: [
        ['Asma leve, desde 12 años', 'Ninguna', '1, y repetir si hace falta', '12'],
        ['Asma, fondo medio', '1 cada 12 horas', '1, y repetir', '12'],
        ['Asma más grave', '2 cada 12 horas', '1, y repetir', '12'],
        ['Niños de 6 a 11 años', '1 al día o cada 12 horas', '1, y repetir', '8'],
        ['EPOC', '2 cada 12 horas', 'Otro inhalador', '4'],
      ],
      nota: 'Asma desde los 12 años y EPOC: presentación de 160/4,5 µg, o 200/6 según la caja. Niños: 80/4,5 o 100/6. En asma, máximo 6 en una sola ocasión [1]. La presentación de 320/9 no se usa como rescate.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Una inhalación de polvo, paso a paso',
      alt: 'Seis pasos: destapar y poner de pie, cargar, botar el aire afuera, aspirar fuerte, aguantar y tapar.',
      hitos: [
        { cuando: 'Paso 1', titulo: 'De pie', texto: 'Se destapa y se sostiene con la boquilla mirando al techo.', tono: 'normal' },
        { cuando: 'Paso 2', titulo: 'Cargar', texto: 'Se gira la base hasta el tope y se devuelve hasta que suene.', tono: 'normal' },
        { cuando: 'Paso 3', titulo: 'Botar el aire', texto: 'Hacia un lado. Nunca dentro del aparato.', tono: 'alerta' },
        { cuando: 'Paso 4', titulo: 'Aspirar', texto: 'Labios cerrados. Fuerte y hondo desde el comienzo.', tono: 'bien' },
        { cuando: 'Paso 5', titulo: 'Aguantar', texto: 'Unos cinco segundos. Después se bota el aire, otra vez lejos.', tono: 'bien' },
        { cuando: 'Paso 6', titulo: 'Tapar', texto: 'De inmediato y hasta que cierre bien.', tono: 'normal' },
      ],
      nota: 'Es el orden del estudio de la etiqueta, para un inhalador de polvo que se gira [5]. Hay otros modelos, y también viene en aerosol con gas. Sigue el inserto del que entregas.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Lo que se seguía haciendo mal',
      alt: 'Después de una enseñanza, falló botar el aire el 19,8 %, el ángulo de la cabeza el 14,6 %, cargar el 10,4 % y aguantar la respiración el 8,3 %.',
      eje: 'De cada 100 personas, cuántas fallaron el paso después de aprenderlo',
      barras: [
        { etiqueta: 'Botar el aire antes', valor: 19.8, rotulo: '19,8 %', tono: 'alto' },
        { etiqueta: 'Levantar la cabeza', valor: 14.6, rotulo: '14,6 %', tono: 'alerta' },
        { etiqueta: 'Cargar la dosis', valor: 10.4, rotulo: '10,4 %', tono: 'alerta' },
        { etiqueta: 'Aguantar la respiración', valor: 8.3, rotulo: '8,3 %', tono: 'normal' },
      ],
      nota: 'Son 96 personas del occidente de China, evaluadas tras una explicación. En tu mostrador puede ser peor.',
      fuente: 'Wei y colaboradores, referencia 6.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Antes del antimicótico, el inhalador',
      texto: 'Si entregas itraconazol, ketoconazol o ritonavir, pregunta por los inhaladores. Si hay budesonida, llama. La persona no la suspende sola.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Budesonida con formoterol de un vistazo',
      alt: 'Resumen de uso, dosis, enjuague, cruces, efectos, embarazo, guardado y señales para consultar.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Para qué', 'Desinflamar y abrir. En asma puede ser también el rescate'],
        ['Antes del ejercicio', 'Se puede, si tiene el plan a demanda [1]'],
        ['Enjuague', 'Después de las fijas. No hace falta tras el rescate [1]'],
        ['No juntar sin llamar', 'Itraconazol, ketoconazol, ritonavir, propranolol'],
        ['No duplicar', 'Salmeterol u otro broncodilatador largo'],
        ['Puede sentirse', 'Temblor, palpitaciones, ronquera, placas en la boca'],
        ['Embarazo y lactancia', 'Se mantiene [10,11]'],
        ['Guardar', 'Tapado, seco y fuera del baño'],
        ['Ese mismo día', 'Si pasa el tope de inhalaciones'],
        ['Urgencias', 'Si no puede hablar de corrido o no mejora con el rescate'],
      ],
      nota: 'No se deja de golpe, aunque la persona se sienta bien. Las indicaciones y presentaciones aprobadas se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer de treinta años usa dos en la mañana y dos en la noche para el asma, y las mismas de rescate. Hoy, a las siete de la noche, ya lleva las dos de la mañana y siete de rescate. Se vuelve a ahogar. ¿Qué le dices?',
      opciones: [
        { texto: 'Que use lo que necesite, porque el corticoide la protege.', correcta: false, retro: 'Hay un tope. Lleva nueve, y con las dos de la noche llega a once.' },
        { texto: 'Que se ponga una y la vean hoy, porque está llegando al tope.', correcta: true, retro: 'Correcto. Nueve más las dos fijas son once. Le queda una. Un día así es una crisis en camino, y no se espera a mañana.' },
        { texto: 'Que se salte las dos de la noche para guardar cupo de rescate.', correcta: false, retro: 'Las fijas no se saltan en un mal día. Lo que necesita es que la valoren.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre te muestra su inhalador de polvo. Lo carga de pie, bota el aire hacia un lado, cierra los labios y aspira despacito, «para no toser». Aguanta y lo tapa. ¿Qué corriges?',
      opciones: [
        { texto: 'Nada. Hizo todos los pasos en el orden correcto.', correcta: false, retro: 'El orden está bien. Falta la fuerza: aspirando despacio, el polvo no se levanta.' },
        { texto: 'Que lo agite antes de cargarlo, como los de gas.', correcta: false, retro: 'Este polvo no se agita. Eso es de los aerosoles con gas.' },
        { texto: 'La fuerza. Le pides que aspire duro y hondo de una.', correcta: true, retro: 'Eso es. En el polvo seco, la fuerza de quien aspira es la que saca el medicamento. Si no puede hacerlo así, se avisa para cambiar de aparato.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Aplícalo en una persona con EPOC', texto: 'Resuelve un caso y fíjate en qué inhalador va a horas fijas y cuál para el ahogo.', boton: 'Resolver casos', ruta: '/casos-clinicos/epoc' },
    { titulo: 'Mide lo que ya sabes', texto: 'Un examen corto con preguntas de inhaladores, dosis y cruces.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asma-y-epoc' },
  ],
  ejemploResuelto: {
    titulo: 'Se acabó ocho días antes',
    enunciado: 'Pechené tiene cuarenta y un años y maneja una volqueta en Yumbo. Usa budesonida con formoterol: dos en la mañana, dos en la noche y las que necesite en un ahogo. Su aparato trae ciento veinte. Hoy, a los veintidós días, viene por otro. «A mí me dijeron que eso duraba el mes».',
    pasos: [
      { titulo: 'Calcula las fijas', accion: 'Cuatro al día por veintidós días son ochenta y ocho.', porque: 'Esas tenían que gastarse. No dicen nada malo.' },
      { titulo: 'Calcula las otras', accion: 'De ciento veinte sobran treinta y dos.', porque: 'Son casi una y media de rescate cada día.' },
      { titulo: 'Descarta un desperdicio', accion: '«¿Lo carga y no lo usa? ¿Se le cae? ¿Lo presta?». Dice que no a todo.', porque: 'Cada giro cuenta en el aparato, aunque nadie inhale.' },
      { titulo: 'Mira los días', accion: 'Le preguntas cuándo se ahoga. Casi siempre a las once, cuando descarga arena sin tapabocas.', porque: 'Hay un disparador claro, y se puede actuar sobre él.' },
      { titulo: 'Decide y avisa', accion: 'Entregas el nuevo, revisas la técnica y mandas la cuenta escrita a quien lo trata.', porque: 'No pasó el tope de doce. Pero necesitar rescate a diario pide revisar el plan.' },
    ],
    conclusion: 'No está «gastando mucho». Está avisando con treinta y dos inhalaciones que algo falta. Se va con tapabocas, el inhalador nuevo y una cita.',
  },
  practica: {
    titulo: 'Una noche con la niña de Viáfara',
    objetivo: [1, 2],
    enunciado: 'Viáfara te llama a las nueve de la noche desde Sibundoy. Su hija tiene ocho años y asma. Usa la presentación infantil: una en la mañana, una en la noche y una más si se ahoga. Hoy ya recibió las dos fijas y cinco de rescate. La niña está tosiendo, pero habla y toma sopa. Viáfara pregunta si le pone «dos de una vez y a dormir».',
    preguntas: ['¿Cuántas inhalaciones lleva hoy?', '¿Cuántas le quedan antes del tope?', '¿Qué le contestas?'],
    pistas: ['Las fijas también se suman.', 'El tope de seis a once años no es el de los adultos.', 'Piensa en lo que pasa a las dos de la mañana si se vuelve a ahogar.'],
    solucion: [
      'Lleva siete: dos fijas y cinco de rescate.',
      'El tope a su edad es ocho. Le queda una. Con dos llegaría a nueve.',
      'Le dices que le dé una, sentada y con calma, y que la lleve esta misma noche a que la valoren. Cinco rescates en un día ya son una crisis, aunque ahora tome sopa.',
      'Le das las señales para no esperar ni al carro de un vecino: que no pueda decir una frase, que se le hundan las costillas al respirar, que se ponga morada o que se duerma sin responder bien. Ahí se llama a la línea de emergencias.',
    ],
  },
  caso: {
    titulo: 'Dos inhaladores parecidos',
    objetivo: [1, 4],
    contexto: 'La señora Orjuela, de cincuenta y dos años, cose toldos en Soacha. Tiene asma. Desde enero usa fluticasona con salmeterol en la mañana y en la noche. Ayer tuvo ahogo y en un consultorio de paso le formularon budesonida con formoterol, «una cada vez que se ahogue». Hoy está bien y trae la fórmula nueva. No tiene salbutamol.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se lo entregas: un rescate con corticoide es mejor que el salbutamol.', correcta: false, retro: 'Es cierto para quien usa ese esquema solo. Ella ya tiene otro broncodilatador largo a horas fijas, y los sumaría.' },
      { texto: 'Le dices que deje la fluticasona con salmeterol y use solo el nuevo.', correcta: false, retro: 'Puede que el médico decida eso. Pero no lo decides tú, y quedaría sin dosis fijas.' },
      { texto: 'No le entregas nada y le pides cita para el mes entrante.', correcta: false, retro: 'Ayer se ahogó y no tiene rescate. Irse sin nada es lo más riesgoso.' },
      { texto: 'Llamas hoy a su médico para dejar un solo esquema, con rescate incluido.', correcta: true, retro: 'Correcto. GINA pide no usar este rescate en quien toma otro broncodilatador largo [1]. Hay dos salidas: el mismo inhalador para todo, o seguir con el suyo y un salbutamol. Decide quien la trata, y ella no se va sin rescate.' },
    ],
  },
  errores: [
    { error: 'Usarlo como rescate en la EPOC, porque «en el asma sí se puede».', correccion: 'Los estudios de EPOC lo usaron cada doce horas. Para el ahogo se usa otro inhalador.' },
    { error: 'Soplar dentro del aparato para limpiarlo.', correccion: 'Moja el polvo y bota la dosis. El aire se bota hacia un lado y la boquilla se limpia con un paño seco.' },
    { error: 'Contar solo las de rescate para saber si se pasó del tope.', correccion: 'Se suman todas las del día, también las fijas.' },
    { error: 'Entregar itraconazol sin preguntar por inhaladores.', correccion: 'Puede cuadruplicar la budesonida en la sangre. Se llama a quien formuló.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el formoterol sirve de rescate y el salmeterol no?', respuesta: 'Porque abre el bronquio en minutos. El salmeterol tarda más.' },
    { objetivo: 1, pregunta: '¿Cómo se usa en la EPOC?', respuesta: 'Dos inhalaciones cada doce horas, a horas fijas. El rescate es otro.' },
    { objetivo: 2, pregunta: '¿Cuál es el tope diario en asma?', respuesta: 'Doce desde los doce años y ocho de los seis a los once, sumando las fijas.' },
    { objetivo: 3, pregunta: 'Nombra dos pasos que se pierden con el tiempo.', respuesta: 'Botar el aire lejos del aparato antes de aspirar y cargarlo de pie. También aguantar la respiración.' },
    { objetivo: 4, pregunta: '¿Qué pasa con itraconazol?', respuesta: 'Frena la enzima que destruye la budesonida y sube su nivel unas cuatro veces. Puede apagar el corticoide propio.' },
    { objetivo: 3, pregunta: '¿Dónde no se guarda y por qué?', respuesta: 'En el baño ni en la cocina. La humedad hace grumos y llega menos medicamento al pulmón.' },
  ],
  resumen: [
    'Primero se aclara el plan: a demanda, a horas fijas o de las dos formas. En la EPOC, solo a horas fijas.',
    'En asma el tope es doce al día desde los doce años y ocho en niños de seis a once.',
    'El polvo se carga de pie, se bota el aire afuera y se aspira fuerte.',
    'La técnica se desafina sola. Se revisa en cada entrega y ayuda una etiqueta con los pasos.',
    'Itraconazol, ketoconazol y ritonavir multiplican la budesonida.',
  ],
  referencias: [GINA, RENNARD, SHARAFKHANEH, GOLD, BASHETI, WEI, JANSON, RAASKA, TIWARI, JIAO, FALT],
  keywords: ['budesonida formoterol', 'budesonida formoterol dosis', 'budesonida formoterol para qué sirve', 'budesonida formoterol rescate', 'inhalador de polvo seco cómo usar', 'budesonida itraconazol', 'budesonida embarazo', 'terapia MART', 'budesonida formoterol EPOC', 'cuántas inhalaciones al día'],
};
