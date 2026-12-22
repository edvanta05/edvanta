/**
 * Fuentes abiertas en PubMed Central el 22-dic-2026, todas en texto completo:
 *   guía del ACG sobre ERGE (Katz, 2022), actualización de la AGA (Yadlapati,
 *   2022), metaanálisis de terapia a demanda (Kang, 2022) y caso clínico de
 *   Quach (2021).
 * Las potencias relativas y el dato de 83 % frente a 56 % vienen de la guía del
 * ACG, que cita los estudios originales; los originales no se abrieron.
 *
 * Diferencia entre fuentes: la AGA deja IBP continuo desde esofagitis grado B;
 * el ACG lo exige en C y D y en Barrett; Kang admite a demanda en A y B.
 *
 * Cálculos propios: 0,84 × 30 = 25,2 días; 0,55 × 30 = 16,5 días.
 *   269 ÷ 2.958 = 9,1 %; 208 ÷ 2.838 = 7,3 %.
 *   Ejemplo: 11 × 1 = 11 cápsulas frente a 30; 30 − 11 = 19 al mes; 19 × 12 = 228.
 *   Práctica: 22 de 30 = 73 %.
 * Argemiro, Delfina y los demás son personajes ficticios.
 */
import { ACG_ERGE, AGA_ERGE, LEIOMIOMA, DEMANDA } from './fuentes.mjs';

export default {
  titulo: 'ERGE: escalonamiento terapéutico, IBP a dosis estándar o doble y terapia a demanda',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Hay medicamentos que fallan porque son débiles. Y hay medicamentos que fallan porque alguien se los toma a la hora equivocada. Te damos la bienvenida al Curso de Farmacología Gastrointestinal, a la clase de la acidez que sube. Hoy vas a subir y a bajar una escalera con una persona que trabaja de noche. Verás cuándo toca subir un peldaño, cuándo toca bajarlo y cuándo toca dejar la escalera y mirar por dentro.' },
  objetivo: 'Al final de esta clase vas a poder decidir, con alguien que dice «esto ya no me hace», si el problema es la dosis, la hora o el diagnóstico. Son tres respuestas muy distintas, y solo una se arregla con más miligramos.',
  gancho: {
    titulo: 'La voz de la madrugada',
    texto: 'Argemiro tiene la voz más conocida de Armenia, y casi nadie le ha visto la cara. Presenta un programa de radio de once de la noche a cinco de la mañana. Llega a tu farmacia a las seis, recién salido de la cabina, con los audífonos colgados al cuello. Se aclara la garganta dos veces antes de hablar. «Deme omeprazol, pero del de cuarenta. El de veinte ya no me hace». Lleva tres meses con ardor en el pecho. Se le sube hasta la garganta, sobre todo cuando se acuesta. Le preguntas cómo lo toma. «Juicioso», responde. «En ayunas, como dice todo el mundo. Llego a la casa, me lo tomo y me acuesto». Lo dice con orgullo. Y ahí está el problema.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan cajas con un lector de códigos frente a estantes llenos de medicamentos.',
      pie: 'Dos cajas iguales pueden terminar en dos resultados distintos. La diferencia suele estar en lo que se dijo al entregarlas.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/esofagitis-leve-grado-a.webp', ancho: 650, alto: 478,
      alt: 'Vista de endoscopia del final del esófago: pared rosada y lisa, con una rayita rojiza corta cerca del borde donde empieza el estómago.',
      pie: 'El final de un esófago visto con endoscopia. Busca la rayita rojiza: es una lesión corta, de grado A, la más leve de la escala. Es fácil pasarla por alto. También por eso las guías no la aceptan como prueba suficiente de reflujo. La foto viene de un estudio sobre técnicas de imagen y no dice qué sentía esa persona.',
      credito: { fuente: 'Takeda T, Asaoka D, Abe D, et al. BMC Gastroenterol. 2020;20:356, figura 2', url: 'https://doi.org/10.1186/s12876-020-01511-9', licencia: 'CC BY 4.0', cambios: 'Recorte: panel a.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/ulcera-de-esofago-con-reflujo.webp', ancho: 740, alto: 272,
      alt: 'Dos vistas de endoscopia. A la izquierda, una úlcera con fondo blanquecino en el esófago; a la derecha, el estómago visto hacia arriba, con una bolsa junto a la entrada.',
      pie: 'La mujer de 28 años de la que habla la lectura. A la izquierda, una úlcera al final del esófago. A la derecha, una hernia: parte del estómago se asoma hacia el tórax. Todo parecía explicar el reflujo, y aun así faltaba el diagnóstico principal. Es un solo caso, y muy raro. Su lección es volver a mirar.',
      credito: { fuente: 'Quach DT, Le LH, Ho QDD. Case Rep Med. 2021;2021:9925224, figura 1', url: 'https://doi.org/10.1155/2021/9925224', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Argemiro dice que toma el omeprazol en ayunas. ¿Qué le falta a esa frase para que sirva de algo?',
      respuesta: 'Le falta la comida de después. Estar en ayunas no basta: el medicamento necesita que venga una comida, y él se acuesta.',
    },
    {
      pregunta: 'Si alguien no mejora con una dosis correcta, bien tomada, ¿siempre toca doblarla?',
      respuesta: 'Es una opción, no la única. También se puede cambiar por otro más potente. Y si aun así no mejora, hay que preguntarse si de verdad es reflujo.',
    },
  ],
  objetivos: [
    'Corregir la hora de un IBP a partir del horario real de la persona.',
    'Decidir entre continuar, doblar o cambiar el IBP cuando la respuesta es incompleta.',
    'Reconocer cuándo el ardor ya no se trata en el mostrador y necesita una endoscopia.',
    'Identificar quién puede pasar a terapia a demanda y quién no debe dejar el IBP.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'ERGE', definicion: 'Enfermedad por reflujo gastroesofágico. El contenido del estómago sube y causa molestias o lesiones. Sus síntomas típicos son la acidez, que quema detrás del pecho, y la regurgitación, que devuelve líquido sin esfuerzo [1].' },
    { icono: 'Pill', termino: 'Dosis estándar', definicion: 'La dosis habitual de cada inhibidor de la bomba de protones, o IBP, una vez al día. En el omeprazol son 20 mg.' },
    { icono: 'Layers', termino: 'Dosis doble', definicion: 'La dosis habitual, dos veces al día: antes del desayuno y antes de la cena. Mantiene mejor el control que tomar las dos juntas [1].' },
    { icono: 'Hand', termino: 'Terapia a demanda', definicion: 'Tomar el IBP solo cuando aparecen los síntomas y dejarlo cuando se van [1].' },
    { icono: 'Gauge', termino: 'Escala de Los Ángeles', definicion: 'Clasifica las lesiones del esófago en cuatro grados. La A es la más leve y la D, la más extensa.' },
  ],
  mapa: {
    centro: 'La escalera del reflujo',
    ramas: [
      { titulo: 'Antes de subir', icono: 'Clock', nodos: ['¿A qué hora lo toma?', '¿Viene una comida después?', '¿Cuántos días lo olvida?'] },
      { titulo: 'Subir', icono: 'Layers', nodos: ['Dos veces al día', 'O un IBP más potente'] },
      { titulo: 'Dejar de subir', icono: 'Search', nodos: ['Señales de alarma', 'Endoscopia', '¿Es otra cosa?'] },
      { titulo: 'Bajar', icono: 'Repeat', nodos: ['Dosis más baja que sirva', 'A demanda', 'Nunca con daño grave'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un medicamento que necesita que comas',
      parrafos: [
        'Para entender a Argemiro hay que recordar algo de las bombas de protones, esas máquinas que sueltan ácido en el estómago. Un inhibidor de la bomba de protones, un **IBP**, solo puede pegarse a las bombas que están trabajando. Las que duermen se le escapan. ¿Y qué las despierta? La comida [1].',
        'Por eso la instrucción completa tiene dos partes. Se toma **entre treinta y sesenta minutos antes de comer**, y después se come [1]. La mitad de esa frase se perdió en el camino. La gente recuerda «en ayunas» y olvida lo que viene luego.',
        'Mira ahora el día de Argemiro. Llega a la casa a las seis de la mañana. Toma la cápsula con el estómago vacío y se duerme. Las bombas duermen con él. Cuando por fin se levanta y almuerza, a las dos de la tarde, casi todo el medicamento ya se fue. Hizo lo que le dijeron. Solo que se lo dijeron para otra vida.',
        'No es un detalle menor. En un estudio que recoge la guía, las personas con buen control tomaban su IBP el 84 % de los días. Las que seguían mal lo tomaban apenas el 55 % [1]. Entre una y otra no había un medicamento mejor. Había constancia.',
        'Entonces no le vendes el de cuarenta. Le preguntas a qué hora come por primera vez después de dormir. «A las dos», contesta. Pues a la una y media. Esa es su mañana.',
      ],
    },
    {
      titulo: 'Ocho semanas, y una pregunta antes de empezar',
      parrafos: [
        'Corregir la hora es el primer peldaño. Pero antes de poner a alguien en la escalera hay que saber si puede subir. Con acidez y regurgitación típicas, sin señales de alarma, las guías aceptan empezar sin exámenes. Un IBP en dosis estándar, una vez al día. La americana habla de ocho semanas [1]. La otra gran sociedad de ese país acepta entre cuatro y ocho [2].',
        'La pregunta previa es por las **señales de alarma**. Dificultad para tragar. Pérdida de peso. Vómito persistente. Sangrado. Anemia. Con cualquiera de ellas, el camino es la endoscopia, no la caja [1].',
        'Y hay una que se pasa por alto porque se parece demasiado. El dolor en el pecho. Antes de llamarlo reflujo, alguien tiene que mirar el corazón [1]. A Argemiro le preguntas si el ardor aparece al subir escaleras, si se le va al brazo, si suda. No. Le aparece acostado, después de comer, y le devuelve un líquido amargo. Puede empezar.',
        'De paso, hablas de sus costumbres. Cena un tamal a las cuatro de la mañana, en la cabina, y a las seis está acostado. Las guías sugieren no comer en las dos o tres horas previas a dormir, levantar la cabecera si molesta de noche y bajar de peso cuando sobra [1]. No le entregas la lista entera. Escoges una sola: mover el tamal para la una.',
      ],
    },
    {
      titulo: 'Cuando la dosis correcta no alcanza',
      parrafos: [
        'A Argemiro le bastó con el reloj. Pero no siempre es así. Se calcula que hasta cuatro de cada diez personas siguen con molestias a pesar del IBP [1]. ¿Qué haces con ellas?',
        'Lo primero, otra vez, la hora y los olvidos. Cuando un ensayo se propuso corregir la toma en personas que no respondían, algunas mejoraron con ese solo cambio [1]. Fue más o menos una de cada nueve. No son todas. Pero es gratis, y es tu especialidad.',
        'Si la toma está bien y el ardor sigue, hay dos maneras de subir. Una es **doblar**: la misma dosis, dos veces al día, antes del desayuno y antes de la cena. La otra es **cambiar** a un IBP más potente, una vez al día [2]. Fíjate en una trampa frecuente. Dos cápsulas juntas en la mañana no equivalen a una y una. Repartidas mantienen el ácido controlado durante más horas [1].',
        '¿Y cambiar de IBP sirve? Depende de qué esperes. Miligramo a miligramo no son iguales. La dosis estándar de pantoprazol baja el ácido bastante menos que la de omeprazol; la de rabeprazol, casi el doble. Pero esa diferencia de laboratorio se encoge en las personas. Cuando se compara cuántos esófagos sanan, la ventaja es tan pequeña que hay que tratar a veinticinco para que uno más se beneficie [1]. Cambiar de marca es un intento razonable, no una promesa.',
      ],
    },
    {
      titulo: 'La escalera tiene un último peldaño',
      parrafos: [
        'Después de dos meses a dosis doble, bien tomada, no hay más miligramos que valgan. Eso se llama **ERGE refractaria** [1]. Y es el momento de cambiar la pregunta. Ya no es «¿cuánto le doy?». Es «¿y si no era reflujo?».',
        'Escucha lo que le pasó a una mujer de 28 años, en un caso publicado. Ardor y dolor en el pecho desde hacía más de un año. Le hicieron una endoscopia: úlcera en el esófago y una hernia. Todo encajaba con el reflujo. Con la dosis habitual no mejoró. Con la dosis doble, la úlcera cerró. Pero al bajarla, el dolor volvió en una semana. Los médicos volvieron a mirar, esta vez con más cuidado. Dentro de la pared del esófago había un tumor benigno de ocho centímetros [3].',
        'Casos así son rarísimos. Pero enseñan algo que se repite todos los días. Mejorar con un IBP no demuestra que haya reflujo. Y una endoscopia con lesiones mínimas, de grado A, tampoco basta para asegurarlo [1]. Para confirmarlo a veces hay que medir el ácido durante uno o varios días, con un sensor en el esófago y sin tomar el medicamento [2].',
        'Tu papel en este punto es sencillo de decir y difícil de hacer. No vender la tercera caja. Escribir qué tomó, a qué hora, cuántas semanas y qué pasó. Esa hoja vale más que el siguiente IBP.',
      ],
    },
    {
      titulo: 'Bajar también es tratar',
      parrafos: [
        'Aquí viene la parte que casi nadie explica. Quien mejora no tiene por qué quedarse en lo alto de la escalera. Las guías piden **buscar la dosis más baja que funcione** y, si se puede, suspender [1,2]. Lo que ocurre en la vida real es otra cosa: la fórmula se renueva cada mes, y nadie recuerda por qué empezó.',
        'Una forma de bajar es la **terapia a demanda**. La persona toma su IBP cuando aparece el ardor y lo deja cuando se va. ¿Funciona? En personas sin lesiones, un ensayo comparó omeprazol a demanda con placebo. A los seis meses seguían controladas 83 de cada cien, frente a 56 [1].',
        'Frente al uso diario, el balance es honesto y con matices. Un análisis de once ensayos encontró que las dos maneras fallan en una proporción parecida. El alivio fue un poco mejor con el uso continuo. Y a demanda se gastó cerca de la mitad de las cápsulas [4]. No es gratis ni es mágico. Es un trato: algo menos de comodidad a cambio de mucho menos medicamento.',
        'Pero ese trato no es para todo el mundo. Con lesiones graves, de grado C o D, suspender es casi garantía de recaída: en seis meses vuelve prácticamente toda la gente. Lo mismo vale para el esófago de Barrett, un cambio del tejido que exige vigilancia. **A esas personas no se les propone bajar a demanda** [1].',
        'Queda una zona gris, y conviene que la conozcas. Con lesiones de grado B, una sociedad americana prefiere dejar el IBP de forma continua [2]. El análisis de los once ensayos considera razonable el uso a demanda en lesiones leves [4]. Ahí decide el médico, que vio la endoscopia.',
      ],
    },
    {
      titulo: 'Lo que pasó con la voz',
      parrafos: [
        'Argemiro volvió a las cuatro semanas. No traía los audífonos. «Me cambió la vida una hora», dijo. Tomaba el omeprazol de veinte a la una y media de la tarde, el tamal pasó a ser un sánduche a la una de la mañana, y dormía de corrido.',
        'Completó las ocho semanas y, como piden las guías, se intentó suspender. A los quince días el ardor regresó. ¿Fracaso? No. Era información. Volvía al dejar el medicamento, y eso pide una endoscopia. Mejor aún si se hace entre dos y cuatro semanas después de suspenderlo, para que las lesiones no estén escondidas [1]. Salió limpia, sin heridas y sin Barrett.',
        'Con ese papel en la mano, su médica le propuso tomarlo a demanda. A ti te tocó traducirlo. Cuando arda, una cápsula media hora antes de la primera comida, y los días que haga falta. Cuando pase, se guarda la caja. Y si algún mes la gasta completa, vuelve a consulta, porque algo cambió.',
        'El último mes abrió la caja once días. La semana de las fiestas de la ciudad, cinco seguidos. «Con tanto aguardiente», confesó al aire, sin decir de qué hablaba. Tú, que ese día lo estabas oyendo, sí entendiste.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'La mañana de una persona empieza cuando despierta',
      texto: 'No digas «en la mañana» ni «en ayunas». Pregunta: **¿a qué hora comes por primera vez después de dormir?** Y resta media hora. Sirve para quien trabaja de noche, para quien no desayuna y para quien madruga a las tres.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'La misma cápsula en dos horarios',
      alt: 'Al tomarla a las seis de la mañana y dormir, el omeprazol no encuentra bombas activas; al tomarla a la una y media, media hora antes de comer, sí las encuentra.',
      hitos: [
        { cuando: '6:00 a. m.', titulo: 'Antes: la toma y se acuesta', texto: 'Estómago vacío y sin comida después. Las bombas están en reposo.', tono: 'alerta' },
        { cuando: '2:00 p. m.', titulo: 'Antes: almuerza sin protección', texto: 'La comida despierta las bombas cuando ya queda muy poco medicamento.', tono: 'alto' },
        { cuando: '1:30 p. m.', titulo: 'Después: la toma al levantarse', texto: 'Falta media hora para su primera comida del día.', tono: 'normal' },
        { cuando: '2:00 p. m.', titulo: 'Después: almuerza', texto: 'Las bombas se activan y el medicamento está ahí para unirse a ellas.', tono: 'bien' },
      ],
      fuente: 'elaborado con la referencia 1. Horario de un caso ficticio.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Cuánto bajan el ácido las dosis estándar',
      alt: 'Frente al omeprazol, que vale 1, el pantoprazol llega a 0,23 y el rabeprazol a 1,82: difieren mucho en el laboratorio, aunque la curación cambia poco.',
      eje: 'Potencia frente al omeprazol, que vale 1.',
      barras: [
        { etiqueta: 'Pantoprazol', valor: 0.23, rotulo: '0,23', tono: 'alerta' },
        { etiqueta: 'Lansoprazol', valor: 0.9, rotulo: '0,90', tono: 'normal' },
        { etiqueta: 'Omeprazol', valor: 1, rotulo: '1,00', tono: 'normal' },
        { etiqueta: 'Esomeprazol', valor: 1.6, rotulo: '1,60', tono: 'bien' },
        { etiqueta: 'Rabeprazol', valor: 1.82, rotulo: '1,82', tono: 'bien' },
      ],
      referencia: { valor: 1, texto: 'omeprazol' },
      nota: 'Mide acidez en 24 horas, no curación. En las personas las diferencias son mucho menores.',
      fuente: 'elaborado con la referencia 1.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '«Esto ya no me hace»: qué preguntar y en qué orden',
      alt: 'Primero se descartan alarmas, luego se corrige la hora, después se sube a doble dosis o a otro IBP y, si dos meses no bastan, se estudia si es reflujo.',
      preguntas: [
        { pregunta: '¿Hay alarma o dolor en el pecho sin estudiar?', respuestas: [
          { cuando: 'Dolor con esfuerzo, sudor o falta de aire', hacer: 'Urgencias: primero el corazón.', tono: 'alto' },
          { cuando: 'Dificultad para tragar, peso perdido, sangrado, vómito o anemia', hacer: 'Remitir para endoscopia.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Lo toma media hora antes de comer, casi todos los días?', respuestas: [
          { cuando: 'No', hacer: 'Corregir la hora y volver a mirar en cuatro semanas. Misma dosis.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Consultar con el médico para subir un peldaño.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Ya completó ocho semanas a dosis doble?', respuestas: [
          { cuando: 'No', hacer: 'Dos veces al día, o un IBP más potente una vez al día.', tono: 'normal' },
          { cuando: 'Sí y sigue igual', hacer: 'Dejar de subir. Endoscopia y estudio del reflujo.', tono: 'alerta' },
        ] },
      ],
      fuente: 'elaborado con las referencias 1 y 2.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: '¿Quién puede bajar a demanda?',
      alt: 'Sin lesiones se puede usar a demanda; con grado C o D y con Barrett se mantiene el IBP; en los grados A y B las fuentes no coinciden.',
      columnas: ['Lo que mostró la endoscopia', '¿A demanda?', 'Por qué'],
      filas: [
        ['Sin lesiones', 'Sí, si mejoró con el IBP', 'Dos de cada tres recaen al suspender del todo, y a demanda se controlan [1]'],
        ['Grado A', 'Suele poderse', 'Es una lesión leve; no confirma por sí sola el reflujo [1,4]'],
        ['Grado B', 'Las fuentes no coinciden', 'Una sociedad prefiere IBP continuo [2]; un análisis de ensayos lo acepta a demanda [4]'],
        ['Grado C o D', 'No', 'Casi todas las personas recaen en seis meses sin IBP [1]'],
        ['Esófago de Barrett', 'No', 'Necesita IBP de mantenimiento y vigilancia [1]'],
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Yesenia es panadera. Trabaja desde las tres de la mañana, desayuna a las nueve y toma el omeprazol a las tres, al salir de casa. ¿Qué le sugieres?',
      opciones: [
        { texto: 'Que siga a las tres, porque a esa hora está en ayunas.', correcta: false, retro: 'Está en ayunas, pero faltan seis horas para comer. Las bombas siguen en reposo cuando el medicamento pasa.' },
        { texto: 'Que lo tome hacia las ocho y media, antes de desayunar.', correcta: true, retro: 'Queda a media hora de su primera comida. Puede poner la cápsula junto al delantal y una alarma en el horno.' },
        { texto: 'Que lo tome con el desayuno, para que no se le olvide.', correcta: false, retro: 'Es mejor que olvidarlo, pero llega tarde. Se busca que el medicamento esté listo cuando la comida despierte las bombas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Alguien toma bien su omeprazol de 20 mg desde hace ocho semanas y sigue con ardor, sin alarmas. El médico decide doblar. ¿Cómo conviene repartirlo?',
      opciones: [
        { texto: 'Una antes del desayuno y otra antes de la cena.', correcta: true, retro: 'Dos tomas mantienen el control durante más horas que una sola toma con las dos dosis [1].' },
        { texto: 'Las dos juntas antes del desayuno, por comodidad.', correcta: false, retro: 'Es más cómodo, pero controla el ácido durante menos horas. Las bombas que despiertan en la noche quedan libres.' },
        { texto: 'Una antes del desayuno y otra al apagar la luz.', correcta: false, retro: 'La toma de acostarse rinde menos que la de antes de la cena, porque no viene una comida después [1].' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Cuatro personas mejoraron con el IBP y quieren dejarlo. ¿A cuál NO le conviene pasar a demanda?',
      opciones: [
        { texto: 'A quien tuvo una endoscopia sin ninguna lesión.', correcta: false, retro: 'Es la persona ideal para intentarlo: en ese grupo se hicieron los ensayos.' },
        { texto: 'A quien solo tiene ardor después de comidas pesadas.', correcta: false, retro: 'Si no hay lesiones, el uso a demanda encaja muy bien con molestias ocasionales.' },
        { texto: 'A quien tuvo una esofagitis de grado D ya sanada.', correcta: true, retro: 'Que haya sanado no quita el riesgo. Sin IBP, las lesiones graves vuelven casi siempre [1].' },
        { texto: 'A quien viaja mucho y olvida el medicamento.', correcta: false, retro: 'Ese no es un motivo para prohibirlo. A demanda puede ser incluso más fácil de cumplir.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Confirma la dosis estándar', texto: 'Revisa las presentaciones y la forma de tomar el omeprazol antes de sugerir un cambio.', boton: 'Ver el omeprazol', ruta: '/vademecum/omeprazol' },
    { titulo: 'Decide con otra persona', texto: 'Un caso de reflujo con preguntas sobre síntomas, tratamiento y seguimiento.', boton: 'Resolver el caso', ruta: '/casos-clinicos/reflujo-gastroesofagico' },
  ],
  ejemploResuelto: {
    titulo: 'El calendario de Argemiro',
    enunciado: 'Argemiro quiere saber si vale la pena el uso a demanda. El último mes, de treinta días, abrió la caja once. Vamos a comparar con el uso diario, y a poner una señal que le avise cuándo volver a consulta.',
    pasos: [
      { titulo: 'Cuenta lo que gastó', accion: 'Una cápsula en 11 de 30 días = 11 cápsulas.', porque: 'A demanda no significa «de vez en cuando». Hay que anotar los días para saber qué está pasando.' },
      { titulo: 'Compara con el uso diario', accion: '30 − 11 = 19 cápsulas menos en el mes. En un año parecido: 19 × 12 = 228.', porque: 'En los ensayos el ahorro rondó la mitad [4]. Él gastó algo menos que eso.' },
      { titulo: 'Pregunta por el resto de los días', accion: 'En los 19 días sin cápsula, ¿tuvo ardor y lo aguantó, o estuvo bien?', porque: 'Gastar poco no es un logro si la persona está sufriendo en silencio.' },
      { titulo: 'Pon la señal de regreso', accion: 'Si un mes pasa de 20 días, o aparece dificultad para tragar, pérdida de peso o sangrado, consulta.', porque: 'El límite de 20 días es un acuerdo práctico para este caso, no una cifra de las guías. Las alarmas sí lo son.' },
    ],
    conclusion: 'Argemiro pasó de treinta cápsulas a once, sin síntomas los demás días. El uso a demanda le está funcionando. Y sabe exactamente qué lo haría volver.',
  },
  practica: {
    titulo: 'La caja de Delfina', objetivo: [1, 2, 4],
    enunciado: 'Delfina vende arepas en Calarcá. Hace un año le encontraron una esofagitis de grado C, que sanó con esomeprazol de 40 mg al día. Hoy te cuenta que el ardor volvió. Le revisas el blíster del mes: de treinta cápsulas faltan 22. Las toma «cuando se acuerda», a veces después de almorzar. Una vecina le recomendó lo que hace Argemiro: tomarlas solo cuando arda. No tiene señales de alarma.',
    preguntas: [
      '¿Qué porcentaje de los días tomó el medicamento?',
      '¿Le conviene copiar el plan de Argemiro?',
      '¿Hay que doblarle la dosis hoy?',
    ],
    pistas: [
      'Divide las cápsulas que faltan entre los días del mes.',
      'Busca qué pasa con el grado C cuando se suspende el IBP.',
      'Recuerda qué se revisa siempre antes de subir un peldaño.',
    ],
    solucion: [
      '**22 ÷ 30 = 73 % de los días.** Y varias de esas tomas fueron después de comer, así que la protección real es menor.',
      '**No.** Argemiro no tenía lesiones; ella tuvo grado C. A esas personas se les mantiene el IBP todos los días, porque sin él recaen casi siempre [1]. El plan de la vecina la pondría en riesgo.',
      '**Todavía no.** Primero la hora y la constancia: media hora antes de su primera comida, todos los días. Pero hay que avisar al médico ahora, porque los síntomas volvieron en alguien con lesiones graves. Él decide si adelanta una endoscopia.',
      'La clave no era el porcentaje. Era notar que dos personas con el mismo ardor necesitan planes contrarios.',
    ],
  },
  caso: {
    titulo: 'La tercera caja', objetivo: [2, 3],
    contexto: 'Arcesio, de 57 años, pide su tercera caja de rabeprazol de 20 mg. Lleva diez semanas tomándolo dos veces al día, media hora antes del desayuno y de la cena, sin olvidos. Lo formuló un médico general. El ardor sigue casi igual. No ha bajado de peso ni tiene dificultad para tragar. Te pregunta si existe «uno más fuerte todavía».',
    pregunta: '¿Qué respuesta le sirve más?',
    opciones: [
      { texto: 'Pasarlo a esomeprazol, que tal vez le funcione mejor que este.', correcta: false, retro: 'El rabeprazol ya está entre los más potentes, y lo toma doble. Otro cambio solo retrasa el estudio.' },
      { texto: 'Agregar una tercera toma del mismo medicamento antes de acostarse.', correcta: false, retro: 'No hay un peldaño más. Además, la toma de acostarse es la que menos rinde.' },
      { texto: 'Escribir lo que ha tomado y remitirlo para endoscopia y estudio.', correcta: true, retro: 'Cumplió más de ocho semanas a dosis doble bien tomada: es una ERGE refractaria [1]. Toca confirmar si es reflujo. Tu hoja le ahorra al especialista empezar de cero.' },
      { texto: 'Suspender todo hoy, porque es evidente que no tiene reflujo.', correcta: false, retro: 'Puede que no lo tenga, pero todavía no se sabe. Y suspender un tratamiento formulado le corresponde al médico.' },
    ],
  },
  errores: [
    { error: 'Decir solo «en ayunas».', correccion: 'Falta la mitad: media hora antes de comer, y después comer. Sin comida, el IBP encuentra pocas bombas activas [1].' },
    { error: 'Doblar la dosis sin preguntar cómo la toma.', correccion: 'Una parte de quienes no responden mejora solo con corregir la hora. Esa pregunta va antes que cualquier miligramo.' },
    { error: 'Dar las dos dosis juntas en la mañana.', correccion: 'Repartidas, antes del desayuno y antes de la cena, controlan el ácido durante más horas [1].' },
    { error: 'Creer que si el IBP alivia, entonces era reflujo.', correccion: 'El alivio orienta, pero no confirma. Otras causas también mejoran un tiempo y después vuelven.' },
    { error: 'Ofrecer el uso a demanda a cualquiera que ya se siente bien.', correccion: 'Pregunta antes por la endoscopia. Con grado C, grado D o Barrett el IBP se mantiene [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el IBP necesita una comida después?', respuesta: 'Porque solo se une a las bombas que están trabajando, y la comida es la que las activa.' },
    { objetivo: 1, pregunta: '¿Qué pregunta reemplaza a «¿lo toma en ayunas?»?', respuesta: '¿A qué hora comes por primera vez después de dormir? Y se resta media hora.' },
    { objetivo: 2, pregunta: 'Nombra las dos maneras de subir un peldaño.', respuesta: 'La misma dosis dos veces al día, o un IBP más potente una vez al día.' },
    { objetivo: 3, pregunta: '¿Cuándo se habla de ERGE refractaria y qué sigue?', respuesta: 'Cuando persiste después de ocho semanas a dosis doble bien tomada. Sigue la endoscopia y confirmar si de verdad hay reflujo.' },
    { objetivo: 3, pregunta: 'Dolor en el pecho que alguien llama acidez. ¿Qué va primero?', respuesta: 'Descartar un problema del corazón. Después se piensa en el reflujo.' },
    { objetivo: 4, pregunta: '¿Qué se gana y qué se cede con el uso a demanda?', respuesta: 'Se gasta cerca de la mitad del medicamento. A cambio, el alivio puede ser un poco menor que con el uso diario.' },
  ],
  resumen: [
    'Antes de subir la dosis, **mira el reloj**: media hora antes de comer, y con comida después.',
    'La dosis doble se **reparte**: antes del desayuno y antes de la cena.',
    'Dos meses de dosis doble sin mejoría no piden otra caja. Piden **revisar el diagnóstico**.',
    'Si la persona mejoró, **también hay que bajar**: a la dosis más pequeña que sirva o a demanda.',
    'Con grado C, grado D o Barrett **no se baja a demanda**, aunque la persona se sienta muy bien.',
  ],
  referencias: [ACG_ERGE, AGA_ERGE, LEIOMIOMA, DEMANDA],
  keywords: ['erge tratamiento escalonado', 'omeprazol dosis doble', 'ibp a demanda', 'cómo tomar omeprazol', 'erge refractaria', 'esofagitis los ángeles'],
};
