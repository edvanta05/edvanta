/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: GINA 2026 (resumen ejecutivo),
 *     Paljarvi 2022, Landau 2026 y Sidam 2023.
 *   Solo el resumen: Knorr 2000 y 2001, Chauhan 2012, Clarridge 2021, Paljarvi
 *     2024, Wintzell 2025, Karonen 2010 y 2012, Hauser 2008, Sarkar 2009, Cavero
 *     2017, Jiao 2026 y Datta 2017.
 *
 * NO se pudieron abrir las fichas técnicas, la consulta del INVIMA ni LactMed. Por
 * eso no se cita la presentación en granulado para menores de dos años, ni la hora
 * de la toma, ni el fenobarbital. Están en la monografía del sitio, con su ficha.
 *
 * Sueño y ánimo. Las fuentes no coinciden y la unidad 2 lo explica con números. Aquí
 * solo se dice que no coinciden y qué se hace.
 *
 * Gemfibrozilo: 4,5 veces en Karonen 2010 y 4,3 en Karonen 2012, en personas sanas
 * y con una dosis. Nadie ha medido si eso produce más pesadillas. La clase lo dice.
 *
 * Vasculitis: Hauser encontró más casos en los tres meses siguientes a empezar, y
 * advierte que pudo ser el asma que ya empeoraba. El artículo de la imagen no
 * menciona montelukast.
 *
 * Embarazo: Sarkar, 180 embarazos y una malformación grave. Cavero, sin aumento
 * claro, con rango amplio, y más partos antes de tiempo. Jiao, sin aumento de
 * malformaciones graves; con montelukast más corticoide vio una señal de paladar
 * hendido basada en menos de cinco casos.
 *
 * Cálculos propios: Ariza, 30 − 9 = 21 tabletas en 43 días, 49 %.
 */
import { CAVERO, CHAUHAN12, CLARRIDGE, DATTA, GINA, HAUSER, JIAO, KARONEN10, KARONEN12, KNORR00, KNORR01, LANDAU, PALJARVI22, PALJARVI24, SARKAR, SIDAM, WINTZELL } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Montelukast (sódico), oral',
  estiloCitas: 'vancouver',
  duracion: 21,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Cerramos las fichas con la única que no se inhala. Una tableta al día parece lo más sencillo del curso. Y es justo ahí donde se cuelan tres errores: la talla, la hora del ahogo y el silencio sobre el sueño.' },
  objetivo: 'El objetivo de esta clase es que al entregar montelukast verifiques la tableta que corresponde a la edad, aclares para qué no sirve y dejes a la familia sabiendo qué cambios del sueño y del ánimo debe contarte.',
  gancho: {
    titulo: 'Una caja para tres',
    texto: 'La señora Toloza tiene un almacén de zapatos en Floridablanca y poca paciencia para las filas. En su casa toman montelukast los tres: ella, el niño de nueve años y la niña de cuatro. «Se me acabaron las de ellos», dice, «pero yo resolví». Abre la mano. Trae una tableta color crema partida en cuatro pedazos, todos distintos. «La mía es de diez. Le doy media al niño y un cuartico largo a la niña. Diez entre dos, cinco. La cuenta da, ¿no?». Así va una semana.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/vademecum.webp', ancho: 1920, alto: 815,
      alt: 'Una farmacéutica de bata blanca consulta un libro junto a los estantes.',
      pie: 'La dosis por edad se consulta, no se recuerda. Pregunta los años cumplidos en cada entrega, porque los niños cambian de presentación mientras la fórmula sigue igual.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/eosinofilos-en-moco-nasal-de-rinitis.webp', ancho: 485, alto: 290,
      credito: { fuente: 'Sidam S, P. AM, Khurana U, et al. Cureus. 2023;15(6):e40913, figura 2', url: 'https://doi.org/10.7759/cureus.40913', licencia: 'CC BY 3.0', cambios: 'Recorte: paneles B y C.' },
      alt: 'Dos imágenes de microscopio con células teñidas de rosa y morado en moco de la nariz.',
      pie: 'Moco de la nariz de una persona con rinitis alérgica, visto al microscopio. De cada 100 células de la muestra, 38 eran eosinófilos. Los leucotrienos ayudan a llamarlos. En ese estudio, tener más células no significó tener más síntomas [6].',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/manchas-moradas-en-la-pierna-por-vasculitis.webp', ancho: 605, alto: 455,
      credito: { fuente: 'Landau B, Kettner M, Fousse M, et al. Front Immunol. 2026;17:1926608, figura 2', url: 'https://doi.org/10.3389/fimmu.2026.1926608', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
      alt: 'Pierna con muchas manchas moradas pequeñas repartidas desde el tobillo hasta la rodilla.',
      pie: 'Pierna de una mujer de treinta y dos años con asma y sinusitis. Son manchas moradas por inflamación de los vasos pequeños [17]. El artículo no las relaciona con montelukast. Se muestran para que las reconozcas: si aparecen en alguien con asma, tome lo que tome, se consulta ese día.',
    },
  ],
  activacion: [
    { pregunta: 'Un zapato talla 38 cortado por la mitad, ¿le sirve a un niño que calza 19?', respuesta: 'No. Tiene la mitad del cuero, pero no la forma. Con algunas tabletas pasa lo mismo.' },
    { pregunta: 'Si alguien está ahogado, ¿una tableta de montelukast lo alivia?', respuesta: 'No. Es para prevenir. En el ahogo va el inhalador de rescate.' },
  ],
  objetivos: [
    'Escoger la presentación de montelukast según la edad cumplida.',
    'Explicar para qué sirve, para qué no y por qué no reemplaza al inhalador.',
    'Dar la advertencia sobre sueño y ánimo, y decir qué hacer si aparece un cambio.',
    'Reconocer el cruce con gemfibrozilo y las señales de una vasculitis.',
  ],
  conceptos: [
    { icono: 'Ruler', termino: 'Dosis por edad', definicion: 'La que se fija por años cumplidos y no por kilos. En el montelukast hay tres tamaños para mayores de dos años.' },
    { icono: 'Pill', termino: 'Tableta masticable', definicion: 'Se muerde y se deshace en la boca. El cuerpo no la recibe igual que una recubierta.' },
    { icono: 'Flame', termino: 'Leucotrienos', definicion: 'Señales que aprietan el bronquio e hinchan la nariz. El montelukast tapa el sitio donde se pegan.' },
    { icono: 'Eye', termino: 'Efecto neuropsiquiátrico', definicion: 'Cambio en el sueño, el ánimo o la conducta. Va desde una pesadilla hasta ideas de hacerse daño.' },
  ],
  mapa: {
    centro: 'Montelukast oral',
    ramas: [
      { titulo: 'La talla', icono: 'Ruler', nodos: ['2 a 5 años: 4 mg', '6 a 14 años: 5 mg', '15 o más: 10 mg'] },
      { titulo: 'Sí sirve', icono: 'ShieldCheck', nodos: ['Prevenir, una vez al día', 'Sumarlo al inhalador', 'Ahogo por ejercicio'] },
      { titulo: 'No sirve', icono: 'XCircle', nodos: ['En pleno ahogo', 'En vez del corticoide', 'Doble dosis'] },
      { titulo: 'Preguntar', icono: 'Eye', nodos: ['¿Cómo duerme?', '¿Cómo está de genio?', '¿Ha tenido depresión?'] },
      { titulo: 'Avisar', icono: 'AlertTriangle', nodos: ['Gemfibrozilo', 'Manchas moradas', 'Hormigueo en los pies'] },
    ],
  },
  secciones: [
    {
      titulo: 'La talla no se corta',
      parrafos: [
        'Le pides los pedazos y los pones sobre el vidrio. Ninguno es la mitad de nada. «Señora Toloza, si llega una mamá con un niño que calza diecinueve y usted solo tiene treinta y ocho, ¿lo corta?». Se ríe. «Me demandan».',
        'El montelukast tiene tallas. De dos a cinco años, cuatro miligramos. De seis a catorce, cinco. Desde los quince, diez [1,2]. Las dos primeras son **masticables**. La de diez es recubierta y se traga entera. Es una sola al día en todas.',
        '¿Y por qué no da la cuenta? Porque la tableta masticable se fabricó aparte y se probó en niños. Buscaron la que dejara en la sangre de un niño lo mismo que la de diez deja en un adulto [1]. Media tableta de adulto nadie la midió. No es un veneno. Es que esta semana no sabemos cuánto recibió cada uno.',
        'Le preguntas la edad exacta de los niños. El de nueve, cinco miligramos. La de cuatro, cuatro. Dentro de dos años ella cambiará de talla, aunque la fórmula vieja siga diciendo lo mismo. Eso también se mira en cada entrega: **los años cumplidos hoy**.',
        'Y una cosa de la casa. Las masticables saben a dulce, y una niña de cuatro años no distingue. Van en un sitio alto y las da siempre un adulto. «Una sola, a la misma hora», le dices. «Si un día se olvida, al otro día es una. No dos».',
      ],
    },
    {
      titulo: 'Para qué no es',
      parrafos: [
        '«La niña se ahogó el jueves y le di otro pedacito». Ahí paras todo lo demás. ¿Cómo está ahora? Bien, en el jardín. ¿Usó el inhalador? «No, porque ya le había dado la pastilla».',
        'El montelukast **no abre un bronquio que se está cerrando**. Tapa una de las señales de la inflamación, y eso ayuda a que haya menos días malos. En niños pequeños se vio mejoría desde el primer día [2]. Pero mejorar el día no es quitar un ahogo. Para eso está el salbutamol con espaciador, siempre a la mano.',
        'Tampoco reemplaza al corticoide inhalado. Con la tableta sola hay más crisis que con el inhalador solo [3]. Por eso el inhalador se queda, aunque la tableta sea más fácil de dar. GINA, la estrategia mundial del asma, la deja como una alternativa con menos respaldo [4].',
        'Muchas familias la reciben también por la nariz: estornudos, congestión, picazón. Sirve algo. La agencia de Estados Unidos pide reservarla en la rinitis para quien no mejora con otras opciones [5]. El motivo viene enseguida.',
      ],
    },
    {
      titulo: 'Lo que nadie le dijo',
      parrafos: [
        '«¿Le contaron que puede cambiar el sueño o el genio?». La señora Toloza deja de mirar el celular. No. Nadie.',
        'A la mayoría no le pasa nada. A algunas personas les llegan pesadillas, insomnio, irritabilidad, tristeza o ansiedad. Unas pocas han tenido ideas de hacerse daño. Los estudios grandes no coinciden en cuánto sube el riesgo. En unos subió un poco [7,8] y en otro no cambió [9]. Con esa duda abierta, GINA pide avisar a todos, **a cualquier edad** [4].',
        'No lo digas como una amenaza. Dilo con una tarea. «Antes de empezar, fíjese cómo duerme. Las primeras semanas, pregúntele cada mañana. Si algo cambia, me llama ese día y no le da la siguiente tableta hasta que hablemos con el médico». Con un niño pequeño se mira lo que hace, porque no te va a decir «estoy triste»: grita dormido, muerde, no quiere ir al jardín.',
        'Y si alguien habla de morirse o de desaparecer, no es una llamada. Es urgencias, en compañía y en ese momento.',
      ],
    },
    {
      titulo: 'Tres de la mañana',
      parrafos: [
        'La señora se queda pensando. «¿Y a mí también?». A ella también. «Es que me estoy despertando a las tres. Con unos sueños rarísimos, que el almacén se inunda. Yo pensé que era diciembre».',
        '¿Desde cuándo? Hace tres semanas. El montelukast lo toma hace un año. Entonces no puedes señalarlo de una. Preguntas qué cambió hace tres semanas. «Ah, las de los triglicéridos». Saca una tira de **gemfibrozilo**.',
        'El hígado destruye el montelukast sobre todo con una enzima, y el gemfibrozilo la frena. En personas sanas, tomar los dos juntos **multiplicó por más de cuatro** el montelukast en la sangre [10,11]. Con un antimicótico como el itraconazol, en cambio, no pasó nada. Es al revés que con la budesonida, y conviene no confundirlos.',
        '¿Ese aumento causa los sueños? Nadie lo ha medido. Puede ser el cruce, puede ser diciembre. Pero tienes un cambio, una fecha y un mecanismo. Alcanza para llamar. Le pides que esta noche no tome el montelukast y hablas con su médico delante de ella.',
      ],
    },
    {
      titulo: 'Lo raro y lo que preguntan las embarazadas',
      parrafos: [
        'Entre lo común están el dolor de cabeza y el malestar de estómago. Suelen pasar. Hay algo muy raro que conviene tener en la cabeza. Es una **vasculitis**, una inflamación de los vasos pequeños que aparece en personas con asma y eosinófilos altos.',
        'Se reconoce por manchas moradas en las piernas, hormigueo o debilidad en un pie, fiebre y un asma que empeora. Un estudio la vio con más frecuencia en los tres meses después de iniciar montelukast. Sus autores no saben si la causó la tableta, o si se empezó la tableta porque la enfermedad ya venía asomándose [12]. A ti eso no te cambia la conducta: ese día la ve un médico.',
        'En el embarazo los datos son tranquilizadores, aunque no enormes. En ciento ochenta embarazos con montelukast hubo una malformación grave, parecido a lo que ocurre sin él [13]. En estudios de población más grandes tampoco se vio un aumento claro [14,15]. Uno de ellos vio una posible señal en el paladar al sumarlo al corticoide, con menos de cinco casos. Con tan pocos no se puede concluir nada. Si le está ayudando, no lo suelta sola. Lo habla en el control.',
        'En la lactancia pasa muy poco a la leche. Al bebé le llega **menos de una centésima** de la dosis de la mamá, ajustada por peso [16]. Son solo siete mujeres, pero el número es muy bajo. Y se pregunta lo mismo: cómo duerme ella y cómo duerme el bebé.',
      ],
    },
    {
      titulo: 'Cada uno con el suyo',
      parrafos: [
        'El médico cambia el gemfibrozilo por otro tratamiento y deja en pausa el montelukast de la señora. Quiere ver qué pasa con los sueños. Mientras tanto ella sigue con su inhalador de fondo, que es el que más la cuida [3]. Le propones una libreta en la mesa de noche: la hora en que se despierta y una palabra. Así el médico va a tener algo mejor que un recuerdo.',
        'Sacas dos cajas para los niños. Ella pide un marcador y escribe grande en cada una, como en las cajas del almacén: «9 años, 5» y «4 años, 4». Debajo del número de la niña agrega otra fecha. «Es cuando cumple seis. Ahí le cambia el pie». Le revisas también el salbutamol. Tenía el contador en cero.',
        'Pasa en enero, con prisa. El almacén ya no se inunda. Sueña cosas normales, dice, como que se le pierden las llaves. No sabremos si fue el cruce o si fue que pasó diciembre. El niño duerme bien. La niña se ahogó una noche y esta vez supo quién tenía el inhalador. «¿Y los pedacitos?», preguntas. Los trajo en un sobre, los cuatro, para botar en tu caneca. «Ninguno era la mitad», dice. «Los medí con la regla de los zapatos».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'La tableta según los años cumplidos',
      alt: 'De 2 a 5 años, 4 mg masticable. De 6 a 14 años, 5 mg masticable. Desde los 15 años, 10 mg recubierta.',
      columnas: ['Edad', 'Una al día', 'Cómo se toma'],
      filas: [
        ['2 a 5 años', '4 mg [2]', 'Masticada'],
        ['6 a 14 años', '5 mg [1]', 'Masticada'],
        ['15 años o más', '10 mg [1]', 'Entera, con agua'],
      ],
      nota: 'Es la misma dosis para asma y para rinitis. En menores de dos años lo define pediatría. Si se olvida una, se toma la siguiente a su hora, sin doblar.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'La tableta previene, no rescata',
      texto: 'Quien toma montelukast también necesita un inhalador de rescate y saber dónde está.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Qué preguntar y cuándo',
      alt: 'Antes de empezar se pregunta por el sueño y antecedentes; en las primeras semanas, por cambios; en cada entrega se repite y se mira la edad.',
      hitos: [
        { cuando: 'Antes', titulo: 'Punto de partida', texto: '¿Cómo duerme hoy? ¿Ha tenido depresión o ansiedad?', tono: 'normal' },
        { cuando: 'Primeras semanas', titulo: 'Cada mañana', texto: '¿Pesadillas? ¿Más irritable? ¿Más triste?', tono: 'alerta' },
        { cuando: 'Si algo cambia', titulo: 'Ese mismo día', texto: 'No se da la siguiente y se llama al médico.', tono: 'alerta' },
        { cuando: 'Si habla de morir', titulo: 'Urgencias', texto: 'De inmediato y en compañía.', tono: 'alto' },
        { cuando: 'Cada entrega', titulo: 'Otra vez', texto: 'Sueño, genio, edad cumplida e inhalador de fondo.', tono: 'bien' },
      ],
      nota: 'Nadie puede decir hasta qué semana hay que vigilar. Por eso la pregunta se repite en cada entrega.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Montelukast en la sangre, según con qué se toma',
      alt: 'Si solo vale 1, con itraconazol sigue en 1 y con gemfibrozilo sube a 4,3 veces.',
      eje: 'Cuántas veces la cantidad que hay al tomarlo solo',
      barras: [
        { etiqueta: 'Solo', valor: 1, rotulo: '1', tono: 'normal' },
        { etiqueta: 'Con itraconazol', valor: 1, rotulo: 'Sin cambio', tono: 'bien' },
        { etiqueta: 'Con gemfibrozilo', valor: 4.3, rotulo: '4,3 veces', tono: 'alto' },
      ],
      nota: 'Once personas sanas y una sola dosis de 10 mg. El itraconazol no produjo un cambio importante. No se midieron el sueño ni el ánimo.',
      fuente: 'Karonen y colaboradores, referencia 11.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Montelukast de un vistazo',
      alt: 'Resumen de uso, dosis, límites, advertencias, cruces, embarazo, lactancia y señales de urgencia.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Para qué', 'Prevenir en asma. En rinitis, si lo demás no alcanza [5]'],
        ['No es para', 'El ahogo, ni para reemplazar el corticoide inhalado'],
        ['Dosis', 'Una al día, según la edad. No se parte la de adulto'],
        ['Advertir siempre', 'Sueño, ánimo y conducta, a cualquier edad [4]'],
        ['No juntar sin llamar', 'Gemfibrozilo'],
        ['Con itraconazol', 'No cambia. La budesonida sí'],
        ['Embarazo', 'No se suspende sola; se conversa en el control'],
        ['Lactancia', 'Pasa muy poco a la leche [16]'],
        ['Ese mismo día', 'Pesadillas nuevas, tristeza, manchas moradas, hormigueo'],
        ['Urgencias', 'Ideas de hacerse daño, o un ahogo que no cede'],
      ],
      nota: 'Las indicaciones y presentaciones vigentes se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un papá reclama montelukast masticable de 4 mg para su hija. Al preguntarle, la niña cumplió seis años en octubre. La fórmula es de agosto. ¿Qué haces?',
      opciones: [
        { texto: 'Entregas la de 4 mg, porque es lo que dice la fórmula.', correcta: false, retro: 'Cuando se escribió era correcta. Hoy la niña está en otra talla.' },
        { texto: 'Le dices que le dé una y cuarto hasta la próxima cita.', correcta: false, retro: 'Partir tabletas para llegar a cinco no da una dosis confiable.' },
        { texto: 'Llamas a quien formula para actualizarla a la de 5 mg.', correcta: true, retro: 'Eso es. De seis a catorce años son cinco miligramos. De paso preguntas cómo duerme y si usa su inhalador.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer cuenta que su hijo de siete años grita dormido desde hace diez días. Empezó montelukast hace dos semanas. De día juega normal y no ha hablado de hacerse daño. ¿Qué le dices?',
      opciones: [
        { texto: 'Que hoy no le dé la tableta y hable hoy mismo con el médico.', correcta: true, retro: 'Correcto. La fecha coincide y no hace falta probar que fue la tableta. Confirma además con qué queda protegida el asma.' },
        { texto: 'Que siga un mes más, porque el cuerpo se acostumbra solo.', correcta: false, retro: 'No hay por qué esperar. Un cambio así se atiende el mismo día.' },
        { texto: 'Que se la dé en la mañana para que no le altere la noche.', correcta: false, retro: 'Cambiar la hora no resuelve la sospecha y retrasa la llamada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa la monografía', texto: 'Busca las presentaciones y fíjate en una que esta clase no trata: la de los más pequeños.', boton: 'Ver montelukast', ruta: '/vademecum/montelukast' },
    { titulo: 'La misma tableta, otra nariz', texto: 'Resuelve un caso de rinitis alérgica y decide qué va antes del montelukast.', boton: 'Resolver casos', ruta: '/casos-clinicos/rinitis-alergica' },
  ],
  ejemploResuelto: {
    titulo: 'Las nueve que sobraron',
    enunciado: 'Ariza maneja un taxi en Tuluá. Viene por el montelukast de su hija de once años. La última caja, de treinta tabletas, la reclamó hace cuarenta y tres días y todavía le quedan nueve. «Se la damos cuando la oímos silbar. Y le hace, ¿oyó? Al rato se le pasa».',
    pasos: [
      { titulo: 'Verifica la talla', accion: 'Once años, masticable de cinco miligramos. Está bien.', porque: 'Es lo primero, y toma cinco segundos.' },
      { titulo: 'Haz la cuenta', accion: 'Usó veintiuna en cuarenta y tres días. Es la mitad.', porque: 'La caja dice lo mismo que él: la dan solo a veces.' },
      { titulo: 'Busca qué quitó el silbido', accion: '«¿Y ese rato qué más hacen?». La sientan, le ponen dos de salbutamol y le abren la ventana.', porque: 'El alivio fue del inhalador. La tableta se llevó el crédito.' },
      { titulo: 'Explica con una frase', accion: '«Esta es de todos los días, para que silbe menos. La azul es para cuando silba».', porque: 'Con dos funciones claras nadie tiene que adivinar.' },
      { titulo: 'Pregunta lo que falta', accion: 'Duerme bien y está de buen genio. No tiene inhalador de fondo.', porque: 'Silba tan seguido que gastó veintiuna. Hay que contárselo al médico.' },
    ],
    conclusion: 'Ariza se va con la cuenta anotada para la cita del viernes. Lo que la niña necesita quizá no sea tomar más juiciosa la tableta, sino un corticoide inhalado. Eso lo decide su médico.',
  },
  practica: {
    titulo: 'Quince años y mal genio',
    objetivo: [1, 2, 3],
    enunciado: 'Bohórquez cumplió quince años en noviembre. Juega baloncesto en Chía y toma montelukast masticable de 5 mg desde los doce. Su papá pide otra caja y consejo: «Ahora se ahoga en los partidos y le estamos dando dos antes de jugar». Después baja la voz. «Está insoportable. No duerme, no come con nosotros. Será la edad». Tiene fluticasona, pero la usa «de vez en cuando».',
    preguntas: ['¿Qué dosis le corresponde por edad?', '¿Sirven dos tabletas antes del partido?', '¿Le entregas la de 10 mg hoy?', '¿Qué haces con lo del genio?'],
    pistas: ['Mira la edad de hoy, no la de la primera fórmula.', 'Piensa qué hace el montelukast y qué hace el salbutamol.', 'Hay algo en este relato que va antes que la dosis.'],
    solucion: [
      'Por edad le corresponde la de diez miligramos, desde que cumplió quince.',
      'Dos juntas antes del partido no abren el bronquio a tiempo. Para antes de jugar puede necesitar un inhalador, y eso se define en consulta. El problema de fondo es la fluticasona de vez en cuando.',
      'Hoy no. Antes de subir una dosis hay que aclarar el cambio de sueño y de ánimo. Puede ser la adolescencia y puede ser la tableta. No se decide en el mostrador.',
      'Le pides no dar la siguiente y llamas hoy a su médico. Le preguntas al papá si ha dicho que no quiere vivir o si se ha hecho daño. Si la respuesta es sí, o si no lo sabe y está preocupado, lo valoran en urgencias. Y le explicas que la fluticasona se usa todos los días mientras tanto.',
    ],
  },
  caso: {
    titulo: 'Manchas en las canillas',
    objetivo: [4],
    contexto: 'Manjarrés tiene cuarenta y seis años y afila cuchillos en Sincelejo. Tiene asma difícil y sinusitis. Hace dos meses empezó montelukast. Hoy pide una crema: le salieron manchas moradas en las canillas que no pican y no se borran al apretarlas. También arrastra un poco el pie derecho desde el domingo y ha tenido fiebre.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes una crema con corticoide y le pides que vuelva en una semana.', correcta: false, retro: 'No es alergia de la piel: no pica y no se borra. En una semana el nervio del pie puede dañarse más.' },
      { texto: 'Le dices que deje el montelukast y que las manchas se quitan solas.', correcta: false, retro: 'No sabemos si la tableta tuvo que ver. Y dejarla no trata una inflamación de los vasos.' },
      { texto: 'Le sugieres un antialérgico, porque empezó hace poco un medicamento.', correcta: false, retro: 'Una alergia común no debilita un pie ni da fiebre.' },
      { texto: 'Lo mandas hoy a urgencias, con la lista de lo que toma y desde cuándo.', correcta: true, retro: 'Correcto. Asma, manchas moradas, fiebre y un pie débil hacen pensar en una vasculitis. Necesita exámenes hoy. Lo del montelukast lo aclara el equipo que lo reciba.' },
    ],
  },
  errores: [
    { error: 'Partir la tableta de adulto para un niño.', correccion: 'La masticable es otra presentación, probada en niños. Se consigue la de su edad.' },
    { error: 'Dar una tableta extra en un ahogo.', correccion: 'No abre el bronquio. Se usa el rescate con espaciador.' },
    { error: 'Dejar el corticoide inhalado porque «ya toma la pastilla».', correccion: 'Con la tableta sola hay más crisis. El inhalador se mantiene.' },
    { error: 'Entregarlo sin hablar del sueño para no asustar.', correccion: 'Si la familia no sabe, no une las pesadillas con la tableta. Se avisa siempre, con calma.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dosis le corresponde a un niño de cinco años y a uno de siete?', respuesta: 'Cuatro miligramos al de cinco y cinco miligramos al de siete. Las dos masticables, una al día.' },
    { objetivo: 1, pregunta: '¿Desde qué edad se usa la de diez?', respuesta: 'Desde los quince años cumplidos.' },
    { objetivo: 2, pregunta: '¿Qué usa en un ahogo quien toma montelukast?', respuesta: 'Su inhalador de rescate. Otra tableta no ayuda.' },
    { objetivo: 3, pregunta: '¿A quién se le advierte sobre el sueño y el ánimo?', respuesta: 'A todas las personas, a cualquier edad, y a la familia si es un niño.' },
    { objetivo: 4, pregunta: '¿Por qué importa el gemfibrozilo?', respuesta: 'Frena la enzima que destruye el montelukast y lo sube más de cuatro veces.' },
    { objetivo: 4, pregunta: '¿Qué señales en alguien con asma hacen pensar en una vasculitis?', respuesta: 'Manchas moradas que no se borran, hormigueo o debilidad en un pie, fiebre y un asma que empeora.' },
  ],
  resumen: [
    'La dosis va por edad cumplida: cuatro, cinco o diez miligramos, una vez al día.',
    'La tableta de adulto no se parte para un niño.',
    'Previene. No quita un ahogo ni reemplaza el corticoide inhalado.',
    'Si cambia el sueño o el ánimo, no se da la siguiente y se llama ese día. Si hay ideas de hacerse daño, urgencias.',
    'Con gemfibrozilo sube más de cuatro veces en la sangre.',
  ],
  referencias: [KNORR00, KNORR01, CHAUHAN12, GINA, CLARRIDGE, SIDAM, PALJARVI22, PALJARVI24, WINTZELL, KARONEN10, KARONEN12, HAUSER, SARKAR, CAVERO, JIAO, DATTA, LANDAU],
  keywords: ['montelukast', 'montelukast dosis por edad', 'montelukast para qué sirve', 'montelukast niños', 'montelukast pesadillas', 'montelukast efectos secundarios', 'montelukast gemfibrozilo', 'montelukast embarazo', 'montelukast lactancia', 'montelukast 4 mg 5 mg 10 mg'],
};
