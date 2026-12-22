/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Jaarsma 2021 (autocuidado, Heart
 *     Failure Association), Craciun 2026, Zare-Kaseb (demostrar lo aprendido) y
 *     Kusunoki (sal con potasio).
 *   Solo el resumen: Chaudhry 2007, Gudmundsson 2016, SODIUM-HF, FRESH-UP,
 *     PANDA II y Loeb 2022.
 *
 * Conversiones propias: 2 libras, 0,9 kg; 5 libras, 2,3 kg; 10 libras, 4,5 kg.
 * PANDA II: 47,0 − 41,2 = 5,8 puntos.
 *
 * NO se pudo abrir el esquema nacional de vacunación. La clase dice cómo se
 * consulta y no da edades ni gratuidad. El semáforo es un ejemplo para enseñar:
 * los límites de peso los fija quien trata a la persona.
 * Corina, su libreta y su familia son ficticias.
 */
import { CHAUDHRY, CRACIUN, FRESHUP, GUDMUNDSSON, JAARSMA, KUSUNOKI, LOEB, PANDA2, SODIUMHF, ZAREKASEB } from './fuentes.mjs';

export default {
  titulo: 'Educación al paciente con IC y autocuidado: signos de alarma, peso diario, sal, adherencia y vacunación',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Una persona con esta enfermedad pasa unas pocas horas al año con quien la atiende. El resto lo pasa en su casa, con su cocina y con su báscula. Hoy vas a aprender a dejarle algo que le sirva allá, cuando tú no estés.' },
  objetivo: 'El objetivo de esta clase es que puedas enseñarle a una persona a reconocer que su corazón se está llenando de líquido, a saber qué hacer ese mismo día, y a cuidar la sal, el agua y las vacunas sin convertir su vida en una lista de prohibiciones.',
  gancho: {
    titulo: 'Una libreta perfecta',
    texto: 'Corina atiende una posada nativa en Providencia, de seis camas y un corredor frente al mar. Hoy trae una libreta forrada en tela. Se la muestra a todo el mundo, y con razón: ochenta y tres mañanas seguidas, con fecha, hora y peso. No falta ni una. «Me dijeron que anotara, y anoto», dice. Pasas las hojas. Sesenta y ocho kilos, sesenta y ocho, sesenta y ocho. Y llegas a esta semana. Sesenta y nueve con dos. Setenta. Setenta con seis. Levantas la vista. Corina respira por la boca. «¿Y qué le dijeron que hiciera con el número?», preguntas. Ella cierra la libreta. «¿Había que hacer algo?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Una pareja mayor mide la presión arterial en su casa y anota el resultado en una hoja.',
      pie: 'Medir y anotar es la mitad del trabajo. La otra mitad es saber qué hacer con el número.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/bascula-de-piso-y-pesas-conocidas.webp', ancho: 724, alto: 250,
      credito: { fuente: 'Sanghavi F, Jinadu O, Oludare V, et al. Sensors (Basel). 2023;23(17):7418, figura 2', url: 'https://doi.org/10.3390/s23177418', licencia: 'CC BY 4.0', cambios: 'Recorte de la figura original.' },
      alt: 'Una báscula de piso y varias pesas de mano, fotografiadas por separado.',
      pie: 'En un laboratorio comprobaron una báscula con pesas conocidas. En una casa se puede hacer con una bolsa de arroz sin abrir: si la bolsa dice cinco kilos y la báscula marca siete, hay que cambiarla de sitio o cambiarla por otra.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/virus-de-la-influenza-en-filamentos.webp', ancho: 790, alto: 690,
      credito: { fuente: 'Vijayakrishnan S, Loney C, Jackson D, et al. PLoS Pathog. 2013;9(6):e1003413, figura 7', url: 'https://doi.org/10.1371/journal.ppat.1003413', licencia: 'CC BY 4.0', cambios: 'Recorte de la figura original.' },
      alt: 'Partículas del virus de la influenza vistas con microscopio electrónico: unas largas como hilos, otras cortas y otras redondas.',
      pie: 'El virus de la influenza, congelado y visto con microscopio electrónico. La barra mide ciento cincuenta millonésimas de milímetro. Los hilos, los bastones y las esferas son el mismo virus.',
    },
  ],
  activacion: [
    { pregunta: 'Corina se pesó ochenta y tres veces. ¿Qué le faltó a esa enseñanza?', respuesta: 'La segunda mitad: cuánto cambio importa, en cuántos días y a quién llamar. Un número sin instrucción es solo un número.' },
    { pregunta: 'Si solo pudieras enseñar tres cosas hoy, ¿cuáles serían?', respuesta: 'No hay una única respuesta. En esta clase vas a defender estas: qué señales vigilar, qué hacer ese mismo día y cuál medicamento no se suspende por cuenta propia.' },
  ],
  objetivos: [
    'Enseñar a pesarse bien y a actuar cuando el número cambia.',
    'Reconocer las señales de alarma y separarlas según la prisa que exigen.',
    'Hablar de sal y agua con lo que los estudios mostraron, sin exagerar.',
    'Comprobar lo que la persona entendió pidiéndole que lo cuente.',
    'Recomendar las vacunas y saber qué se puede prometer de ellas.',
  ],
  conceptos: [
    { icono: 'Hand', termino: 'Autocuidado', definicion: 'Lo que la persona hace por su cuenta para mantenerse estable, notar un cambio y responder. Las tres partes hacen falta [1].' },
    { icono: 'Scale', termino: 'Peso de referencia', definicion: 'El peso de la persona cuando está bien, sin líquido de más. Debe estar escrito, porque contra él se compara todo.' },
    { icono: 'Repeat', termino: 'Demostrar lo aprendido', definicion: 'Pedirle a la persona que explique con sus palabras lo que acaba de oír. Si no le sale, se explica de otra manera [2].' },
    { icono: 'AlertTriangle', termino: 'Señal de alarma', definicion: 'Un cambio que exige hacer algo hoy: más ahogo, no poder dormir acostado, hincharse o subir de peso en pocos días.' },
  ],
  mapa: {
    centro: 'Cuidarse en casa',
    ramas: [
      { titulo: 'Pesarse', icono: 'Scale', nodos: ['Cada mañana', 'Después de orinar', 'Misma ropa'] },
      { titulo: 'Notar', icono: 'Eye', nodos: ['Ahogo', 'Más almohadas', 'Tobillos'] },
      { titulo: 'Actuar', icono: 'Zap', nodos: ['A quién llamar', 'Cuándo ir a urgencias'] },
      { titulo: 'Comer y beber', icono: 'Droplet', nodos: ['Menos sal', 'Agua sin exceso', 'Nada de sal de potasio'] },
      { titulo: 'Prevenir', icono: 'ShieldCheck', nodos: ['Influenza', 'Neumococo', 'COVID-19'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos kilos y medio en cuatro días',
      parrafos: [
        'Corina subió más de dos kilos y medio en cuatro días. No es comida. Nadie engorda así comiendo. Es agua, y su cuerpo la está guardando.',
        'Lo notable es que el peso habló primero. En un estudio compararon a personas que terminaron hospitalizadas por falla cardíaca con otras parecidas que no. **El peso empezó a subir al menos una semana antes del ingreso.** Y entre más subía, más probable era terminar en el hospital [3].',
        'Una semana es muchísimo. Es tiempo para una llamada, un examen y un cambio de dosis. A Corina le quedaban tres días de esa semana, y los iba a gastar anotando.',
        'La regla que suele enseñarse es sencilla: **si subes más de dos kilos en tres días, avisa.** Las recomendaciones europeas la dan como punto de partida, y piden ajustarla a cada persona [1]. No es lo mismo dos kilos en alguien de cincuenta que en alguien de ciento diez.',
        'Hoy no hay tiempo para clases. Le miras las piernas, le tomas la presión y el pulso, le preguntas cómo durmió. «Sentada, en la hamaca». Llamas al centro de salud y la reciben antes del mediodía. La enseñanza de verdad empieza cuatro días después, cuando vuelve con la furosemida ajustada y sin ahogo.',
      ],
    },
    {
      titulo: 'Pesarse, pero bien',
      parrafos: [
        'Empiezan por la báscula. Al levantarse, después de ir al baño, antes de desayunar, con ropa parecida y sobre piso firme [1]. Suena quisquilloso. Pero si un día se pesa con el desayuno y otro sin él, el número cambia sin que haya pasado nada.',
        'En la primera hoja escriben, grande, su peso de referencia: sesenta y ocho. Y al lado, el teléfono. Una libreta sin esos dos datos es un diario.',
        'Ahora lo honesto. El peso no lo ve todo. En un grupo pequeño de personas con falla cardíaca y un aparato que medía el líquido del pecho, el peso solo avisó en **menos de la mitad** de las descompensaciones. Además dio falsas alarmas [4]. Alguien puede llenarse de líquido mientras pierde músculo, y la báscula no se mueve.',
        'Por eso el peso nunca va solo. Se junta con otras dos preguntas, cada mañana: ¿cómo dormí? ¿Y cómo están mis tobillos?',
        'También cuenta cuando baja. Perder peso sin buscarlo puede ser una señal de que la enfermedad avanza, y también se avisa [1]. Si además hay mareo, sed y poca orina, puede que el diurético le esté sacando demasiado.',
      ],
    },
    {
      titulo: 'El rondón de los domingos',
      parrafos: [
        '«Entonces no puedo volver a comer rondón», dice Corina, y se le apaga la cara. El rondón es pescado y caracol cocidos en leche de coco, con ñame, yuca y cola de cerdo salada. Lo cocina los domingos para los huéspedes. Es lo que mejor sabe hacer.',
        'Ten cuidado con tu próxima frase. ¿Qué dicen los estudios? Uno grande comparó una dieta muy baja en sodio con los cuidados de siempre. Se hizo en seis países, y Colombia fue uno. **No hubo menos hospitalizaciones ni menos muertes** [5]. Las personas de ese estudio no comían cantidades enormes de sal, así que tampoco autoriza a comer sin medida.',
        'La recomendación europea es menos de cinco gramos de sal al día, un poco menos de una cucharadita [1]. No es cero. Se trata de encontrar de dónde viene la mayor parte, y casi nunca es del salero.',
        'En la olla de Corina viene de la cola de cerdo y de los cubos de caldo. Entonces prueban. La cola se desala desde la noche anterior, cambiándole el agua, y se usa menos. Los cubos se van. Entran más ajo, tomillo y ají. Ella sirve su plato antes de ajustar la sal de los demás.',
        'Y una prohibición de verdad: **nada de sal de dieta hecha con potasio**. Con la espironolactona y el riñón cansado puede subirle el potasio a niveles peligrosos sin dar un solo síntoma. Hay un caso publicado: un hombre de ochenta y ocho años llegó a 7,5 con una sal que su familia le llevaba para cuidarlo [6].',
      ],
    },
    {
      titulo: 'El vaso de agua',
      parrafos: [
        '¿Y el agua? A Corina le dijeron un litro y medio, y en Providencia hace calor. Anda con la boca seca y chupa hielo a escondidas.',
        'También se estudió. En Holanda, unas quinientas personas estables siguieron una de dos indicaciones: máximo litro y medio, o beber según la sed. A los tres meses, limitarse no trajo un beneficio claro para la salud. **Lo que sí trajo fue más sed** [7].',
        'Eso vale para personas estables. Alguien muy congestionado, o con el sodio bajo, puede necesitar un límite por un tiempo, y se lo pone quien lo trata [1]. Así que no le dices «beba lo que quiera». Le propones que hagan esa pregunta en la próxima cita, y se la escribes en la libreta.',
        'Hay otro día que se planea antes: el del vómito, la diarrea o la fiebre. Ese día, seguir con todo puede secarla y dañarle el riñón. Pero suspender por su cuenta también es peligroso. **Se acuerda por escrito, con quien la trata: qué se pausa, cuándo se retoma y qué examen se hace** [8].',
        'Los medicamentos van en la misma página. El betabloqueador no se deja de golpe. Una dosis olvidada no se compensa con dos. Y nada para la gripa ni para el dolor sin preguntar.',
      ],
    },
    {
      titulo: 'Una vacuna antes de la temporada',
      parrafos: [
        'La posada recibe gente de todas partes. Gente que estornuda. «¿Usted está vacunada contra la influenza?», le preguntas. «Eso es para los niños», contesta.',
        'No. Una infección respiratoria es de los empujones que más descompensan un corazón. En China, un ensayo en hospitales ofreció la vacuna a personas internadas por falla cardíaca, antes de darles de alta. Al año, en los hospitales que la ofrecieron había muerto o reingresado el cuarenta y uno por ciento. En los demás, el cuarenta y siete [9]. **Seis personas menos de cada cien, con un pinchazo.**',
        'Otro estudio, en diez países, fue menos claro. En su medida principal no hubo una diferencia demostrada. Sí hubo menos neumonías entre los vacunados, y menos hospitalizaciones por cualquier causa [10]. Son resultados secundarios, así que no se anuncian como certeza.',
        '¿Qué le dices entonces? Que es una protección razonable, que se repite cada año y que no reemplaza ningún medicamento. Las guías recomiendan también la de neumococo y la de COVID-19, según el calendario de cada país [8]. Cuáles le tocan, y si se las cubren, se confirma en el punto de vacunación o en la página del Ministerio de Salud.',
        'Lo que no debes hacer es dejarlo en «debería vacunarse». Le escribes el día: jueves, ocho de la mañana, centro de salud.',
      ],
    },
    {
      titulo: 'Cuénteme usted',
      parrafos: [
        'Ya le explicaste mucho. Ahora viene lo que casi todo el mundo se salta. La pregunta fácil es «¿entendió?», y la respuesta siempre es sí. Corina dijo que sí hace ochenta y tres días.',
        'En vez de eso: «Doña Corina, quiero saber si me expliqué bien. Imagine que mañana se pesa y marca setenta con cinco. Cuénteme qué hace». **La prueba es para tu explicación, no para ella.** Decirlo así le quita la vergüenza.',
        'Ella piensa. «Primero miro si me pesé igual que siempre. Si sí, llamo a este número. Y si no puedo respirar, no llamo: me voy». Le salió mejor que a ti.',
        'Una revisión de nueve estudios con esta técnica encontró que, en la mayoría, el autocuidado mejoró [2]. Los estudios son pequeños y distintos entre sí. Aun así, cuesta dos minutos.',
        'Un mes después llega un sobre con una hoja de la libreta fotocopiada. Es un martes: setenta con dos. Al lado, con la misma letra pareja, dice: «Llamé a las siete. Me dijeron qué hacer. Miércoles, 69. Jueves, 68». Y al final, sin número: «El rondón quedó bueno. Nadie notó nada».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'Cuanto más sube el peso, más cerca está el hospital',
      alt: 'Frente a quien sube menos de un kilo, el riesgo de hospitalización fue 2,8 veces mayor con 1 a 2,3 kilos, 4,5 veces con 2,3 a 4,5 kilos y 7,7 veces con más.',
      eje: 'Veces que aumenta la probabilidad de hospitalización, frente a subir menos de un kilo',
      barras: [
        { etiqueta: 'Sube de 1 a 2,3 kg', valor: 2.8, rotulo: '2,8 veces', tono: 'alerta' },
        { etiqueta: 'Sube de 2,3 a 4,5 kg', valor: 4.5, rotulo: '4,5 veces', tono: 'alto' },
        { etiqueta: 'Sube más de 4,5 kg', valor: 7.7, rotulo: '7,7 veces', tono: 'alto' },
      ],
      nota: 'Estudio de 268 personas vigiladas en casa. El peso se midió en libras; la conversión es propia. Los márgenes de error son amplios.',
      fuente: 'referencia 3.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'El semáforo de la primera hoja',
      alt: 'Tabla con tres colores: verde para seguir igual, amarillo para llamar hoy y rojo para ir a urgencias.',
      columnas: ['Color', 'Qué noto', 'Qué hago'],
      filas: [
        ['Verde', 'Peso cerca del de referencia. Duermo igual. Camino igual.', 'Sigo con todo y anoto.'],
        ['Amarillo', 'Subí más de dos kilos en tres días. Tobillos más hinchados. Necesito otra almohada. Me mareo al pararme.', 'Llamo hoy al número de la libreta. No espero a la cita.'],
        ['Rojo', 'Me ahogo quieta. Me duele el pecho. Me desmayé. Estoy confundida.', 'Voy a urgencias. No llamo primero ni manejo.'],
      ],
      nota: 'Los límites de peso se ajustan a cada persona. Escribe los de ella, no los de un folleto.',
      fuente: 'adaptado de la referencia 1.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Lo que se dice, y lo que se sabe',
      alt: 'Tabla que compara consejos frecuentes sobre sal, agua, sal de dieta y peso con lo que muestran los estudios.',
      columnas: ['Se dice', 'Se sabe', 'Cómo decirlo'],
      filas: [
        ['«Cero sal»', 'Bajar mucho el sodio no redujo hospitalizaciones ni muertes [5]', '«Menos de una cucharadita al día, contando la que ya trae la comida»'],
        ['«Solo litro y medio de agua»', 'En personas estables dio más sed y ningún beneficio claro [7]', '«Preguntemos si a usted le hace falta un límite»'],
        ['«Use sal de dieta»', 'La que tiene potasio puede ser peligrosa [6]', '«Muéstreme el frasco antes de usarla»'],
        ['«Si el peso está igual, va bien»', 'El peso solo avisó en menos de la mitad de los casos [4]', '«Mire también cómo durmió y los tobillos»'],
      ],
      nota: 'Enseñar bien también es dejar de exigir lo que no ayuda.',
      fuente: 'elaboración propia con las referencias de cada fila.',
    },
    {
      tipo: 'esquema', despuesDe: 6,
      titulo: 'Una explicación que se comprueba',
      alt: 'Ciclo de cuatro pasos: explicar una cosa, pedir que la cuente, corregir la explicación y dejarla escrita.',
      origen: 'Elige una sola cosa para hoy',
      nodos: [
        { icono: 'Lightbulb', titulo: 'Explica', efecto: 'Una idea, sin tecnicismos', texto: '«Si sube dos kilos en tres días, llame».', tono: 'normal' },
        { icono: 'Users', titulo: 'Pide que te lo cuente', efecto: 'Con una situación', texto: '«Mañana marca setenta. ¿Qué hace?».', tono: 'normal' },
        { icono: 'RefreshCw', titulo: 'Corrige tu explicación', efecto: 'No a la persona', texto: 'Si no le salió, busca otras palabras o un dibujo.', tono: 'alerta' },
        { icono: 'BookOpen', titulo: 'Déjalo escrito', efecto: 'Con su letra', texto: 'El peso, el límite y el teléfono en la primera hoja.', tono: 'bien' },
      ],
      resultado: 'La próxima vez se empieza por preguntar qué recuerda.',
      nota: 'Elaboración propia a partir de la referencia 2.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La sal que parece sana',
      texto: 'La sal de dieta suele tener potasio en lugar de sodio. Con espironolactona, sacubitrilo con valsartán, enalapril o losartán puede ser peligrosa, y no da señales. Pide ver el frasco.',
      dato: 'Busca «cloruro de potasio»',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre llama: pesa lo mismo que siempre, pero lleva tres noches durmiendo en la silla porque acostado se ahoga. ¿Qué le dices?',
      opciones: [
        { texto: 'Que debe ser atendido hoy, porque ahogarse acostado es alarma aunque el peso no cambie.', correcta: true, retro: 'Correcto. El peso falla en más de la mitad de los casos [4]. No poder dormir acostado basta. Si además se ahoga quieto, va directo a urgencias.' },
        { texto: 'Que siga pesándose y que vuelva a llamar el día que la báscula suba dos kilos.', correcta: false, retro: 'La báscula puede no moverse nunca. El síntoma ya habló.' },
        { texto: 'Que duerma con más almohadas y que cuente esto en su próxima cita de control.', correcta: false, retro: 'Las almohadas alivian y esconden el problema. Necesitar más es, justamente, una señal de alarma.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer estable te cuenta que su mayor sufrimiento es la sed, por un límite de agua que alguien le puso hace dos años. ¿Qué haces?',
      opciones: [
        { texto: 'Le dices que lo olvide, porque un estudio demostró que ese límite ya no sirve.', correcta: false, retro: 'El estudio fue en personas estables, y ella puede tener una razón particular. La decisión es de quien la trata.' },
        { texto: 'Le recuerdas que la sed es el precio de estar bien, y que lo cumpla con rigor.', correcta: false, retro: 'Es un precio que quizá no tenga que pagar. En el estudio, limitarse no trajo un beneficio claro.' },
        { texto: 'Le ayudas a llevar la pregunta a su próxima cita, con lo que hoy se sabe.', correcta: true, retro: 'Eso es. Hay evidencia para revisarlo, y una persona concreta que puede tener motivos distintos [7]. Escríbele la pregunta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Prepara la conversación del diurético', texto: 'Abre la furosemida y busca cómo explicar la hora, la sed y el mareo.', boton: 'Ver furosemida', ruta: '/vademecum/furosemida' },
    { titulo: 'Educa en un caso completo', texto: 'Resuelve casos de insuficiencia cardíaca y fíjate en qué le dirías a la persona al final.', boton: 'Resolver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'Cinco minutos antes de cerrar',
    enunciado: 'Un pescador de cincuenta y nueve años salió ayer del hospital. No lee bien. Quedan cinco minutos para cerrar y su hijo lo espera en la moto. Pesa setenta y cuatro kilos, y está sin líquido de más.',
    pasos: [
      { titulo: 'Escoge una sola cosa', accion: 'El peso y qué hacer cuando sube.', porque: 'Los primeros días en casa son los de mayor riesgo. Lo demás puede esperar a la llamada.' },
      { titulo: 'Quita las palabras difíciles', accion: '«Si se llena de agua, la báscula lo sabe antes que usted».', porque: 'Una imagen se recuerda mejor que una definición.' },
      { titulo: 'Dibújalo', accion: 'Una báscula con el 74. Otra con el 76 y un teléfono al lado.', porque: 'Funciona aunque no lea, y el hijo también lo entiende.' },
      { titulo: 'Pide que lo cuente', accion: '«Explíquele a su hijo qué hace si marca setenta y seis».', porque: 'Compruebas tu explicación, y de paso le enseñas a la segunda persona de la casa.' },
      { titulo: 'Agenda lo que faltó', accion: 'Una llamada en dos días para hablar de la sal y de la vacuna.', porque: 'Diez temas en cinco minutos no dejan ninguno.' },
    ],
    conclusion: 'Se fue con un dibujo, un teléfono y una llamada pendiente. A los dos días contestó el hijo: «Setenta y cuatro, y ya lo pegamos en la nevera».',
  },
  practica: {
    titulo: 'La bolsa de mercado de don Leocadio',
    objetivo: [3, 4],
    enunciado: 'Leocadio tiene sesenta y siete años, insuficiencia cardíaca y toma espironolactona y losartán. Su hija le hizo mercado «sano». En la bolsa hay sal de dieta, atún en lata, un paquete de galletas de soda, cubos de caldo sin grasa, limones y un antigripal en sobre. Ella quiere saber si hizo bien.',
    preguntas: ['¿Qué sacas de la bolsa sin discusión?', '¿Qué se queda con condiciones?', '¿Cómo compruebas que la hija entendió?'],
    pistas: ['Lo más peligroso no tiene sodio.', 'La palabra «sin grasa» no dice nada de otra cosa que sí te importa.', 'No preguntes si entendió. Ponla en el supermercado.'],
    solucion: [
      'La sal de dieta, si tiene potasio, porque él toma espironolactona y losartán. Y el antigripal, hasta revisar qué contiene: muchos traen un descongestionante o un antiinflamatorio.',
      'Los cubos de caldo, el atún y las galletas pueden traer bastante sodio. Se comparan etiquetas, se escurre el atún y se deja el cubo para cuando no haya otra forma de dar sabor. Los limones son una gran compra.',
      'Reconoces el esfuerzo, porque lo hizo por cuidarlo. Y luego: «Imagine que mañana va por el mercado y ve otra sal que dice "baja en sodio". Cuénteme qué mira en la etiqueta».',
    ],
  },
  caso: {
    titulo: 'La vacuna que alguien leyó en un chat',
    objetivo: 5,
    contexto: 'Un hombre de setenta y dos años con insuficiencia cardíaca no quiere la vacuna de influenza. Dice que en un grupo leyó que «no sirve para el corazón» y que un estudio lo probó.',
    pregunta: '¿Cuál respuesta es más honesta?',
    opciones: [
      { texto: 'Decirle que es falso, y que la vacuna evita los infartos y las muertes.', correcta: false, retro: 'Prometes de más. Un ensayo no mostró diferencia en su medida principal. Si él lo busca, dejará de creerte.' },
      { texto: 'Contarle que un estudio no fue concluyente y que otro, en hospitales, sí vio beneficio.', correcta: true, retro: 'Correcto. Loeb no demostró diferencia en su medida principal, aunque hubo menos neumonías. PANDA II encontró menos muertes o reingresos [9,10]. Es una protección razonable, y así se dice.' },
      { texto: 'Decirle que tiene razón, y que con sus medicamentos ya está protegido.', correcta: false, retro: 'Los medicamentos no evitan una influenza, y la infección puede descompensarlo.' },
      { texto: 'Pedirle que firme que no la quiere, y dejar la constancia en la historia.', correcta: false, retro: 'Registrar está bien, pero después de conversar. Él trajo un argumento, y merece una respuesta.' },
    ],
  },
  errores: [
    { error: 'Pedir que anoten el peso sin decir qué hacer con él.', correccion: 'Deja escritos el peso de referencia, el cambio que importa y el teléfono.' },
    { error: 'Confiar solo en la báscula.', correccion: 'Junta el peso con el sueño y los tobillos. El peso solo se pierde más de la mitad de los casos [4].' },
    { error: 'Prohibir la comida que define a una persona.', correccion: 'Busca qué ingrediente trae la sal y cambia ese.' },
    { error: 'Recomendar sal de dieta sin mirar qué contiene.', correccion: 'Si tiene potasio y la persona toma medicamentos que lo retienen, no.' },
    { error: 'Terminar con «¿entendió?».', correccion: 'Pon una situación y pide que la resuelva. Lo que se comprueba es tu explicación.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo se pesa alguien correctamente?', respuesta: 'Cada mañana, después de orinar, antes de desayunar, con ropa parecida y sobre un piso firme.' },
    { objetivo: 1, pregunta: '¿Qué cambio de peso obliga a llamar?', respuesta: 'Como punto de partida, más de dos kilos en tres días. El límite se ajusta a cada persona.' },
    { objetivo: 2, pregunta: '¿Qué señales mandan a urgencias?', respuesta: 'Ahogo en reposo, dolor en el pecho, desmayo o confusión.' },
    { objetivo: 3, pregunta: '¿Qué mostró el estudio de la dieta muy baja en sodio?', respuesta: 'Que no redujo las hospitalizaciones ni las muertes. Se recomienda no pasarse, sin llegar a cero.' },
    { objetivo: 4, pregunta: '¿Cómo compruebas que alguien entendió?', respuesta: 'Le planteas una situación y le pides que cuente qué haría, aclarando que estás probando tu explicación.' },
    { objetivo: 5, pregunta: '¿Qué vacunas se recomiendan?', respuesta: 'Influenza cada año, neumococo y COVID-19, según el calendario del país. Se confirma en el punto de vacunación.' },
  ],
  resumen: [
    'El peso suele subir al menos una semana antes del hospital: esa semana es para actuar [3].',
    'Un número necesita tres cosas: un límite, un teléfono y un día.',
    'Menos sal sí, cero sal no, y sal con potasio nunca sin preguntar [5,6].',
    'Se comprueba la explicación pidiendo que la cuenten, no preguntando si entendieron [2].',
    'La vacuna de influenza se ofrece con fecha y sin promesas exageradas [9,10].',
  ],
  referencias: [JAARSMA, ZAREKASEB, CHAUDHRY, GUDMUNDSSON, SODIUMHF, KUSUNOKI, FRESHUP, CRACIUN, PANDA2, LOEB],
  keywords: ['educación al paciente', 'autocuidado en insuficiencia cardíaca', 'peso diario', 'signos de alarma', 'sal y sodio', 'restricción de líquidos', 'vacunación', 'influenza', 'sal de potasio'],
};
