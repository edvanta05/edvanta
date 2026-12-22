/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: Hungin 2026 (consenso sobre venta libre), guía ACG 2022,
 *     Andrawes 2025 (misoprostol), Mori 2021 (magnesio), Savarino 2017
 *     (sucralfato), Hoad 2025 (resonancia), Takbirgou 2026
 *     (imagen), y los casos de Oke 2025 y Kaur 2026;
 *   resumen: Gugler 1990 y Davies 1989 (absorción de antibióticos), Leiman
 *     2017 (alginatos), Kahrilas 2013 (bolsillo ácido), Liwanpo 2009 (levotiroxina) y Rostom 2002
 *     (misoprostol).
 *
 * Hungin 2026 fue financiado por Reckitt, que vende un alginato. La clase lo
 * dice y contrasta con Leiman, que no encontró que el alginato superara a los
 * antisecretores.
 *
 * Donde las fuentes difieren: la separación entre antiácido y antibiótico va
 * de 2 a 4 horas en Hungin; el inserto de cada antibiótico puede pedir más.
 *
 * Cálculo propio: 6 a 12 tabletas al día por dos años son entre 4.380 y 8.760.
 */
import {
  ACG, ANDRAWES, DAVIES, GUGLER, HOAD, HUNGIN, KAHRILAS, KAUR, LEIMAN, LIWANPO, MORI, OKE,
  ROSTOM, SAVARINO,
  TAKBIRGOU,
} from './fuentes.mjs';

export default {
  titulo: 'Antiácidos, alginatos y protectores de mucosa',
  estiloCitas: 'vancouver',
  duracion: 23,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy bajamos de los medicamentos famosos a los que están al lado de los chicles. El sobre que se echa en agua, la tableta de menta, la suspensión rosada. Casi nadie los llama medicamentos. Por eso casi nadie te cuenta que los está tomando.',
  },
  objetivo: 'Vas a saber qué hace cada uno, cuál recomendar según el momento del día y con qué no se puede juntar, aunque la persona diga que «eso es solo para la llenura».',
  gancho: {
    titulo: 'La pregunta que faltó',
    texto: 'Keila trabaja en la recepción de un hotel en Santa Marta. Hace cuatro días le dio fiebre y un dolor en la espalda que la doblaba. En urgencias le encontraron una infección del riñón y le formularon ciprofloxacino. Lo ha tomado completo, con alarma y todo. Pero hoy volvió la fiebre, y llega a la farmacia con los ojos brillantes a pedir algo más fuerte. Le preguntan qué otros medicamentos toma. «Ninguno», dice. Y mientras busca la fórmula en el bolso, saca y pone en el mostrador las llaves, un labial y un frasco de antiácido a medio terminar.',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp',
      ancho: 1440,
      alto: 811,
      alt: 'Un farmacéutico muestra un frasco a tres compañeros de trabajo en una sala con estantes.',
      pie: 'Un frasco que se vende sin fórmula también tiene dosis, contraindicaciones e interacciones.',
    },
    {
      tipo: 'revista',
      despuesDe: 2,
      src: '/img/clases/alginato-que-flota-en-un-vaso.webp',
      ancho: 750,
      alto: 256,
      alt: 'Tres vasos de laboratorio con un líquido transparente; en el primero la mezcla está en el fondo, en el segundo sube en grumos y en el tercero flota formando una capa.',
      pie: 'Una mezcla con alginato cae en ácido tibio. Se vuelve gel, atrapa burbujas y en unos veinte segundos flota. Es una fórmula experimental, no una marca comercial, pero el principio es el mismo [7].',
      credito: {
        fuente: 'Takbirgou H, Salami M, Askari G, et al. Drug Deliv. 2026;33(1):2616887, figura 3',
        url: 'https://doi.org/10.1080/10717544.2026.2616887',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 2,
      src: '/img/clases/balsa-de-alginato-en-resonancia.webp',
      ancho: 709,
      alto: 721,
      alt: 'Cuatro imágenes de resonancia del abdomen con flechas en inglés: el estómago lleno de líquido claro y, encima, una capa oscura y porosa.',
      pie: 'La misma balsa, ahora dentro de una persona sana. «Raft» quiere decir balsa: es la capa oscura que flota sobre el líquido claro del estómago. Se formó en los seis voluntarios [8]. El estudio muestra que flota, no cuánto alivia.',
      credito: {
        fuente: 'Hoad C, Knarr M, Aliyu A, et al. NMR Biomed. 2025;38(8):e70090, figura 3',
        url: 'https://doi.org/10.1002/nbm.70090',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
  ],

  activacion: [
    { pregunta: '¿Cuántas veces has preguntado «¿qué medicamentos toma?» y te han contestado «ninguno»?', respuesta: 'Prueba con otra pregunta: «¿Qué toma cuando algo le cae mal?». Ahí aparecen el sobre, la tableta de menta y el bicarbonato de la abuela.' },
    { pregunta: '¿Un antiácido evita que el estómago fabrique ácido?', respuesta: 'No. Apaga el que ya está. La fábrica sigue trabajando, y por eso el alivio dura poco.' },
  ],

  objetivos: [
    'Diferenciar qué hacen un antiácido, un alginato y el sucralfato.',
    'Recomendar el producto y el momento según el síntoma.',
    'Reconocer los antiácidos que no convienen con enfermedad renal, dieta sin sal o uso prolongado.',
    'Detectar y resolver la interacción de los antiácidos con antibióticos y levotiroxina.',
  ],

  conceptos: [
    { icono: 'Droplets', termino: 'Antiácido', definicion: 'Una base suave que neutraliza el ácido que ya está afuera. Los hay de aluminio, magnesio, calcio y sodio [1].' },
    { icono: 'Layers', termino: 'Alginato', definicion: 'Una sustancia sacada de algas pardas. Al tocar el ácido se vuelve gel y flota sobre lo que hay en el estómago [1].' },
    { icono: 'ShieldCheck', termino: 'Sucralfato', definicion: 'Sal de aluminio que se pega a la mucosa lastimada y la cubre. No baja el ácido de manera importante [2].' },
    { icono: 'Puzzle', termino: 'Quelación', definicion: 'Un metal, como el aluminio o el magnesio, abraza al medicamento. Forman una pareja tan grande que el intestino no la deja pasar [3].' },
    { icono: 'AlertTriangle', termino: 'Síndrome de calcio y álcalis', definicion: 'Calcio alto, riñón dañado y sangre alcalina por tomar demasiado carbonato de calcio [4].' },
  ],

  mapa: {
    centro: 'Lo que se vende sin fórmula',
    ramas: [
      { titulo: 'Apagan', icono: 'Droplets', nodos: ['Antiácidos', 'Alivian en minutos', 'Duran poco'] },
      { titulo: 'Flotan', icono: 'Layers', nodos: ['Alginatos', 'Después de comer', 'Antes de acostarse'] },
      { titulo: 'Cubren', icono: 'ShieldCheck', nodos: ['Sucralfato', 'Uso puntual', 'Embarazo'] },
      { titulo: 'No se juntan con', icono: 'AlertTriangle', nodos: ['Quinolonas', 'Tetraciclinas', 'Hierro', 'Levotiroxina'] },
      { titulo: 'Quién debe cuidarse', icono: 'Users', nodos: ['Riñón enfermo', 'Dieta sin sal', 'Quien toma calcio a puñados'] },
    ],
  },

  secciones: [
    {
      titulo: 'El extintor',
      parrafos: [
        'Un IBP cierra la fábrica. Un antiácido llega cuando ya hay fuego. Es una base suave que se encuentra con el ácido y lo convierte en sal y agua. No le pide permiso a ninguna célula. Por eso alivia rápido: entre diez y veinte minutos [1].',
        'Por eso mismo dura poco. El estómago se vacía, la fábrica sigue, y el ardor vuelve. Comparado con un placebo, el antiácido alivia a unas once personas más de cada cien [1]. Es modesto. Para un ardor de vez en cuando, suele bastar.',
        'Lo que cambia entre un frasco y otro es el metal. El **magnesio** suelta el intestino. El **aluminio** lo aprieta. Alguien tuvo la buena idea de mezclarlos para que se cancelen, y por eso casi siempre vienen juntos [1]. El **calcio** viene en las tabletas masticables. Y el **sodio** es el del bicarbonato y los sobres efervescentes, los que suenan.',
        'Con eso ya puedes leer una etiqueta y adivinar el problema. Si a alguien le dio diarrea con el antiácido nuevo, busca el magnesio. Si lleva cinco días sin ir al baño, busca el aluminio.',
      ],
    },
    {
      titulo: 'La balsa',
      parrafos: [
        'Hay un detalle del estómago que sorprende. Después de comer, el ácido recién hecho no siempre se mezcla con la comida. Se queda encima, como una nata, justo debajo de la entrada al esófago. Se le llama **bolsillo ácido**. Es el que se devuelve cuando te agachas a amarrarte los zapatos después del almuerzo. En quien sufre de reflujo, ese bolsillo queda más cerca del esófago, sobre todo al acostarse [5].',
        'El alginato está hecho para ese lugar. Al tocar el ácido se vuelve un gel. El bicarbonato que trae adentro suelta burbujas, y las burbujas lo hacen flotar. En segundos hay una balsa encima de la comida. Si algo se devuelve, lo primero que sube es la balsa [1].',
        'De ahí sale el consejo de uso, que es lo que más se dice mal. **Con el estómago vacío, la balsa no tiene dónde flotar.** Se toma después de comer y antes de acostarse. Y no se toma con un vaso grande de agua encima.',
        '¿Funciona? Al juntar catorce estudios, alivió más que un placebo o un antiácido. Frente a los medicamentos que bajan el ácido, no los superó, y los datos apuntaron a favor de ellos sin ser concluyentes [6]. Vale la pena saber también quién cuenta la historia. El consenso que más lo defiende lo pagó una empresa que vende alginatos [1]. No lo invalida. Te pide leerlo con la otra ceja levantada.',
        'Una advertencia de mostrador: la misma marca puede traer una mezcla distinta en otro país. Hay lugares donde el frasco del nombre famoso ni siquiera forma balsa [1]. Lee la composición, no la marca.',
      ],
    },
    {
      titulo: 'El parche',
      parrafos: [
        'El **sucralfato** no apaga ni flota. Se pega. Es una sal de aluminio con una atracción especial por la mucosa herida, y ahí forma una capa que la separa del ácido y de la pepsina [2].',
        'Suena perfecto, y sin embargo quedó en segundo plano. En reflujo se ha visto mejor que un placebo y parecido a los antiH2. Nadie lo ha comparado con un IBP [2]. La guía de reflujo no lo recomienda, salvo en el embarazo, porque casi no pasa a la sangre [9].',
        'En esta misma familia de protectores está el **misoprostol**. Imita a una defensa natural del estómago y previene úlceras en quien toma antiinflamatorios. Muchas personas lo dejan por la diarrea [10]. Y tiene una contraindicación que no admite distracciones: el embarazo [11]. Se pregunta siempre, con respeto y sin que oiga toda la fila.',
      ],
    },
    {
      titulo: 'El abrazo que atrapa',
      parrafos: [
        'Volvamos al frasco sobre el mostrador de Santa Marta. Era de aluminio y magnesio. Keila lo tomaba porque el antibiótico le revolvía el estómago. ¿Cuándo? «Juntos, para que no me caiga mal». Lo hacía con la mejor intención.',
        'El aluminio y el magnesio son metales con los brazos abiertos. Si se encuentran con el ciprofloxacino, lo abrazan. Forman una pareja tan grande que no cabe por la pared del intestino, y terminan los dos en el inodoro. Con estos antiácidos, la cantidad de ciprofloxacino que llega a la sangre baja entre la mitad y nueve décimas partes [12].',
        'Haz la cuenta como la haría Keila. Se tomó ocho tabletas. A su riñón pudo haberle llegado el equivalente de cuatro, o de menos de una. La bacteria sobrevivió, y además practicó.',
        'Lo más duro de esta interacción es que no avisa. No hay brote, ni mareo, ni dolor. La persona hace todo lo que le pidieron y el medicamento no llega. Después alguien escribe «falla del antibiótico» y formula uno más fuerte, cuando el que falló fue el horario.',
        'Con las tetraciclinas, como la doxiciclina, pasa igual o peor: la pérdida puede pasar del 90 % [12]. El sucralfato también atrapa a las quinolonas, porque lleva aluminio [3]. El hierro se absorbe menos. Y la levotiroxina se queda atrapada con el carbonato de calcio, con el aluminio y con el sucralfato [13]. Una tiroides que «se descontroló sola» a veces tiene al lado una tableta de menta.',
        'La regla es separar. El consenso habla de una ventana de dos a cuatro horas [1]. Algunos insertos de antibióticos piden más, así que revisa el del producto. Y en un tratamiento de siete días hay una salida más simple: dejar el antiácido hasta terminar.',
      ],
    },
    {
      titulo: 'Cuando el inofensivo hace daño',
      parrafos: [
        'Una mujer de 64 años llegó a un hospital porque se cayó y las piernas no le respondían. Le buscaron un cáncer por todas partes. El calcio estaba casi al doble de lo normal. Alguien se sentó con ella y revisó lo que tomaba. Tabletas masticables de calcio para la indigestión: de seis a doce diarias, durante más de dos años [14].',
        'No es un caso único. Un hombre de 51 llegó confundido y viendo cosas que no existían. Tomaba de quince a veinte tabletas al día, y además un diurético tiazídico, que retiene calcio [4]. Nadie se sobredosifica con algo que sabe a menta. Eso creemos.',
        'Hay otros dos perfiles para cuidar. Quien tiene **enfermedad renal** no saca bien el magnesio, y se le puede acumular. Es raro, pero cuando sube mucho da náusea, mareo y enrojecimiento, y en niveles extremos puede detener la respiración [15]. Y quien debe comer sin sal, por el corazón, la presión o una cirrosis, está bebiendo sal cada vez que destapa un sobre efervescente [1]. Para esas personas, «es natural» o «es sin fórmula» no significan nada.',
        'Queda Keila, con la fiebre en los ojos. La química farmacéutica no le vendió nada más fuerte. Una infección del riñón que vuelve con fiebre al cuarto día se valora el mismo día. Le escribió una nota para urgencias, con el antibiótico, la hora de cada toma y una línea subrayada: «antiácido con aluminio y magnesio, junto con cada dosis».',
        'El médico le tomó un cultivo nuevo y ajustó el tratamiento. Una semana después, Keila volvió por protector solar. Otra clienta decía en la fila que no tomaba ningún medicamento. Keila volteó y le dijo: «¿Y qué tiene en el bolso?».',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla',
      despuesDe: 1,
      titulo: 'Lee el metal en la etiqueta',
      alt: 'Tabla con cuatro tipos de antiácido según su metal, el efecto que suelen causar y las personas en quienes hay que evitarlos.',
      columnas: ['Metal', 'Qué se suele notar', 'Con quién tener cuidado'],
      filas: [
        ['Magnesio', 'Diarrea', 'Enfermedad renal, sobre todo en personas mayores'],
        ['Aluminio', 'Estreñimiento', 'Quien ya va poco al baño'],
        ['Calcio', 'Suele tolerarse; en exceso sube el calcio', 'Uso diario por meses, cálculos, diuréticos tiazídicos'],
        ['Sodio', 'Eructos y mucha sal', 'Presión alta, falla cardíaca, cirrosis y embarazo'],
      ],
      nota: 'Muchos productos combinan dos o más. Cuenta también el calcio de los suplementos.',
      fuente: 'Hungin y colaboradores, 2026 [1]; Oke y colaboradores, 2025 [4].',
    },
    {
      tipo: 'flujo',
      despuesDe: 3,
      titulo: '«Deme algo para la acidez»',
      alt: 'Flujo de tres preguntas: señales de alarma, frecuencia del síntoma y momento en que aparece, con la opción de venta libre para cada caso.',
      preguntas: [
        { pregunta: '¿Hay sangre, heces negras, dificultad para tragar, pérdida de peso o vómito repetido?', respuestas: [
          { cuando: 'Sí', hacer: 'Remite. No le vendas algo que apague la señal [9].', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Le pasa casi todos los días?', respuestas: [
          { cuando: 'Sí', hacer: 'Necesita una valoración, no otro frasco.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pregunta en qué momento.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuándo aparece?', respuestas: [
          { cuando: 'Ya le está ardiendo', hacer: 'Un antiácido. Revisa antes riñón, sal y otros medicamentos.', tono: 'bien' },
          { cuando: 'Después de comer o al acostarse, y siente que se le devuelve', hacer: 'Un alginato, después de comer y antes de dormir [1].', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'tabla',
      despuesDe: 4,
      titulo: 'Lo que un antiácido se lleva por delante',
      alt: 'Tabla de cinco medicamentos cuya absorción disminuye con antiácidos o sucralfato, y la conducta recomendada.',
      columnas: ['Medicamento', 'Qué pasa', 'Qué haces'],
      filas: [
        ['Ciprofloxacino y ofloxacino', 'Llega entre 50 y 90 % menos [12]', 'Suspende el antiácido durante el tratamiento o sepáralo según el inserto'],
        ['Tetraciclinas', 'Pueden llegar más de 90 % menos [12]', 'Igual. Tampoco con sucralfato'],
        ['Hierro', 'Se absorbe menos [12]', 'Separa las tomas'],
        ['Levotiroxina', 'Se absorbe menos con calcio, aluminio y sucralfato [13]', 'Levotiroxina sola en ayunas. El antiácido, varias horas después'],
        ['Ketoconazol e itraconazol', 'Se absorben menos al subir el pH [1]', 'Llama antes de entregar'],
      ],
    },
    {
      tipo: 'clave',
      variante: 'alerta',
      despuesDe: 5,
      titulo: 'Cambia la pregunta',
      texto: 'En lugar de «¿qué medicamentos toma?», prueba con «¿qué toma cuando le arde, cuando no va al baño y cuando no duerme?». Es la misma pregunta, y ahora sí trae respuesta.',
    },
  ],

  pausas: [
    {
      despuesDe: 2,
      objetivo: 2,
      pregunta: 'Un hombre toma un alginato en ayunas, con un vaso grande de agua, y dice que no le sirve. ¿Qué cambias?',
      opciones: [
        { texto: 'La marca, por una que traiga más bicarbonato.', correcta: false, retro: 'Más bicarbonato también es más sodio. El problema no está en la composición.' },
        { texto: 'La dosis, por el doble en la misma toma de ayunas.', correcta: false, retro: 'El doble de balsa en un estómago vacío sigue sin tener dónde flotar.' },
        { texto: 'El momento: después de comer y antes de acostarse.', correcta: true, retro: 'La balsa necesita comida debajo y ácido encima. Es un cambio gratis y suele ser el que faltaba.' },
      ],
    },
    {
      despuesDe: 4,
      objetivo: 4,
      pregunta: 'Una joven con acné toma doxiciclina. Le arde el estómago y pide un antiácido de aluminio y magnesio. ¿Qué propones?',
      opciones: [
        { texto: 'Revisar cómo toma la doxiciclina y evitar ese antiácido.', correcta: true, retro: 'La doxiciclina irrita el esófago si se toma acostada o sin agua. Muchas veces el ardor es eso, y el antiácido le quitaría el efecto.' },
        { texto: 'Dárselo, porque la doxiciclina se absorbe bien con todo.', correcta: false, retro: 'Es una tetraciclina. Con aluminio o magnesio puede perder casi todo su efecto.' },
        { texto: 'Cambiarlo por sucralfato, que no afecta a los antibióticos.', correcta: false, retro: 'El sucralfato lleva aluminio. Atrapa igual.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Mira la ficha completa', texto: 'El ciprofloxacino y las otras cosas con las que no se lleva bien, incluidos los lácteos.', boton: 'Ver ciprofloxacino', ruta: '/vademecum/ciprofloxacino' },
    { titulo: 'Practica la entrevista', texto: 'Preguntas de atención farmacéutica para encontrar lo que la persona no te cuenta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],

  ejemploResuelto: {
    titulo: 'Un sobre para don Chepe',
    enunciado: 'Don Chepe tiene 70 años, falla cardíaca y enfermedad renal avanzada. Le arde de vez en cuando, casi siempre al acostarse. Pide «el sobre que hace burbujas, dos cajas».',
    pasos: [
      { titulo: 'Pregunta por alarmas', accion: 'No ha bajado de peso, no hay heces negras, traga bien. Le pasa dos veces al mes.', porque: 'Antes de escoger un producto hay que saber si corresponde escogerlo.' },
      { titulo: 'Descarta por el sodio', accion: 'El sobre efervescente trae mucho sodio [1].', porque: 'Con falla cardíaca, esa sal retiene líquido. Una agriera no vale una hospitalización.' },
      { titulo: 'Descarta por el magnesio', accion: 'La suspensión de magnesio y aluminio tampoco: su riñón no saca bien el magnesio [1].', porque: 'El magnesio acumulado empieza con náusea y mareo [15]. En alguien de 70 años eso se confunde con cualquier otra cosa.' },
      { titulo: 'Ofrece lo que queda', accion: 'Cabecera alta, cena más temprano y más liviana. Y una llamada al nefrólogo para definir con qué se puede ayudar.', porque: 'Casi todos los productos de este estante tienen sodio, magnesio, aluminio o calcio. En su caso, la elección se comparte.' },
    ],
    conclusion: 'No le dijiste que no hay nada. Le dijiste que en su cuerpo un sobre no es solo un sobre.',
  },

  practica: {
    titulo: 'La tiroides de Yolima',
    objetivo: [1, 4],
    enunciado: 'Yolima, de 48 años, toma levotiroxina hace seis años, siempre en la misma dosis y con exámenes buenos. En el último control la TSH salió en 9,8. Jura que no ha fallado ni un día. Hace tres meses empezó a masticar «unas pastillitas de menta» apenas se levanta, porque amanece con agriera.',
    preguntas: ['¿Qué crees que pasó?', '¿Qué le propones a Yolima?', '¿Le subirías la dosis de levotiroxina?'],
    pistas: ['Busca qué cambió en los últimos tres meses.', '¿De qué metal suelen ser las tabletas masticables?', 'Si quitas la causa y además subes la dosis, ¿qué puede pasar dentro de dos meses?'],
    solucion: [
      'Las tabletas masticables suelen ser de carbonato de calcio. Tomadas junto con la levotiroxina, le impiden absorberse. La dosis es la misma, y llega menos.',
      'Levotiroxina sola, con agua y en ayunas. Las tabletas de calcio, varias horas después. Y hay que preguntar por esa agriera de cada mañana, que ya lleva tres meses.',
      'No de entrada. Primero se corrige la hora y se repite la TSH en el plazo que indique su médico, a quien se le avisa. Subir la dosis y quitar el calcio a la vez podría dejarla con exceso de hormona.',
    ],
  },

  caso: {
    titulo: 'La señora de las masticables',
    objetivo: [2, 3],
    contexto: 'Una mujer de 66 años compra cada semana dos frascos de tabletas de carbonato de calcio. Toma diez al día, además de un suplemento de calcio con vitamina D y un diurético tiazídico. Últimamente está estreñida, con mucha sed y «lenta de la cabeza».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le ofreces un antiácido de magnesio, que ayuda con el estreñimiento.', correcta: false, retro: 'Tratas un síntoma y pasas por encima de la causa. Sed, estreñimiento y lentitud pueden ser calcio alto.' },
      { texto: 'La remites hoy, con una nota que sume todo el calcio que recibe.', correcta: true, retro: 'Tres fuentes que elevan el calcio y tres síntomas que encajan. Hay que medirlo pronto, junto con la función del riñón.' },
      { texto: 'Le pides que baje a cinco tabletas y vuelva a verte en un mes.', correcta: false, retro: 'Un mes es mucho si el calcio ya está alto. Con esos síntomas, la valoración es el mismo día.' },
    ],
  },

  errores: [
    { error: 'Anotar «no toma medicamentos» sin preguntar por lo que compra sin fórmula.', correccion: 'Pregunta por síntomas: qué toma cuando le arde, cuando no duerme, cuando le duele.' },
    { error: 'Recomendar tomar el antiácido junto con el antibiótico «para que no caiga mal».', correccion: 'Con quinolonas y tetraciclinas se pierde casi todo el efecto [12].' },
    { error: 'Tratar al alginato como si fuera otro antiácido.', correccion: 'Su efecto principal es flotar. Va después de comer y antes de acostarse.' },
    { error: 'Creer que lo que sabe a menta no tiene dosis máxima.', correccion: 'El exceso de carbonato de calcio sube el calcio y daña el riñón [4].' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: 'En una frase: ¿qué hacen un antiácido, un alginato y el sucralfato?', respuesta: 'El antiácido apaga el ácido, el alginato flota y hace de barrera, y el sucralfato se pega a la herida.' },
    { objetivo: 2, pregunta: '¿A quién le conviene más un alginato que un antiácido?', respuesta: 'A quien siente que la comida se le devuelve después de comer o al acostarse.' },
    { objetivo: 3, pregunta: '¿Qué antiácido evitas en una persona con enfermedad renal?', respuesta: 'El que tiene magnesio, porque se le puede acumular. Los demás también se consultan.' },
    { objetivo: 4, pregunta: '¿Por qué volvió la fiebre de Keila?', respuesta: 'Tomaba el ciprofloxacino junto con un antiácido de aluminio y magnesio. Lo más probable es que casi no lo absorbiera.' },
    { objetivo: 4, pregunta: '¿Qué dos salidas hay cuando un antibiótico choca con un antiácido?', respuesta: 'Separar las tomas según el inserto o dejar el antiácido hasta terminar el antibiótico.' },
  ],

  resumen: [
    'El antiácido **apaga**, el alginato **flota** y el sucralfato **cubre**. Ninguno cierra la fábrica de ácido.',
    'El alginato va después de comer y antes de acostarse. En ayunas no tiene dónde flotar [1].',
    'El metal de la etiqueta te dice el efecto adverso y a quién no dárselo.',
    'Con quinolonas, tetraciclinas, hierro y levotiroxina, **el antiácido se separa o se suspende** [12,13].',
  ],

  referencias: [
    HUNGIN, SAVARINO, DAVIES, OKE, KAHRILAS, LEIMAN, TAKBIRGOU, HOAD, ACG, ROSTOM, ANDRAWES, GUGLER,
    LIWANPO, KAUR,
    MORI,
  ],

  keywords: [
    'antiácidos', 'alginato', 'sucralfato', 'antiácido con ciprofloxacino', 'antiácido y antibiótico', 'quelación', 'hidróxido de aluminio y magnesio',
    'carbonato de calcio exceso', 'levotiroxina y calcio', 'bolsillo ácido', 'acidez sin receta', 'antiácido en enfermedad renal',
  ],
};
