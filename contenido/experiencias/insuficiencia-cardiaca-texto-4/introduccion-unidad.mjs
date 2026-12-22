/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Craciun 2026 (organización de la guía
 *     de 2026, fases del hospital, terapia fundamental y adicional), Duggan 2026
 *     (qué se usa y qué no con la fracción conservada), Beltrame 2026 (hierro),
 *     Gómez-Mesa 2024 y el caso clínico de Kurisu 2026.
 *   Solo el resumen: Javaloyes 2019, Vaduganathan 2022, Damman 2026 y Jhund 2024.
 *
 * NO se pudo abrir la guía ESC de 2026: lo que se dice de ella es lo que recoge
 * Craciun. El término nuevo «descompensada» y el corte en 50 % vienen de ahí.
 *
 * Esta clase es el mapa de la unidad. Las dosis, los criterios de hierro y las
 * cifras de cada ensayo están en las clases 23 a 27.
 *
 * Cálculo propio: 76,0 % + 17,1 % = 93,1 % de las personas llegaron húmedas, es
 * decir, 93 de cada cien (Javaloyes).
 */
import { BELTRAME, CRACIUN, DAMMAN, DUGGAN, GOMEZMESA, JAVALOYES, JHUND, VADUGANATHAN } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: IC descompensada, terapias adicionales e IC con FEVI preservada',
  estiloCitas: 'vancouver',
  duracion: 20,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Empezamos la cuarta unidad con dos hermanos que se quieren mucho y se intercambian de todo: recetas, chismes y, desde hace un mes, pastillas. Tienen el mismo diagnóstico escrito en el mismo papel. Y casi nada de lo que le sirve a uno le sirve igual a la otra.' },
  objetivo: 'El objetivo de esta clase es que, frente a alguien con insuficiencia cardíaca, puedas decir en cuál de tres situaciones está: se descompensó, necesita algo más que las cuatro familias o tiene la fracción de eyección preservada.',
  gancho: {
    titulo: 'La misma enfermedad, dicen ellos',
    texto: 'Toribio repara acordeones en Valledupar. Tiene sesenta y seis años, una fracción de eyección de 30 % y fama de cumplido: toma sus cuatro familias a la hora exacta. Aun así, en octubre pasó seis días en el hospital. Hoy entra con su hermana Virgelina, de setenta y uno. Ella saca un ecocardiograma que dice 62 %. Debajo, la misma frase que en el de él: «insuficiencia cardíaca». «Como tenemos lo mismo, le estoy dando de las mías», explica Toribio. Virgelina asiente, orgullosa. «Y aquí venimos con dos preguntas», sigue él. «Por qué me hospitalizaron si yo me tomo todo. Y por qué a ella no le hacen nada».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un farmacéutico de bata blanca muestra un frasco a cinco compañeros con uniforme azul, junto al mostrador.',
      pie: 'Antes de discutir una pastilla, el equipo se pone de acuerdo en qué situación está la persona. Es la pregunta de toda esta unidad.',
    },
    {
      tipo: 'revista', despuesDe: 2,
      src: '/img/clases/derrame-pleural-bilateral-en-tomografia.webp', ancho: 1400, alto: 1403,
      credito: { fuente: 'Kurisu S, Fujiwara H. Cureus. 2026;18(9):e116676, figura 2', url: 'https://doi.org/10.7759/cureus.116676', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Corte de tomografía del tórax. Una franja gris de líquido ocupa la parte de atrás de los dos pulmones; dos flechas rojas señalan la del lado derecho.',
      pie: 'Las flechas señalan líquido alrededor del pulmón derecho; en el izquierdo hay menos. Es un hombre de 94 años que llegó con una semana de ahogo. Su fracción de eyección era de 70 %: un corazón que exprime bien también puede inundar el pecho. Una imagen así no dice, ella sola, por qué se descompensó.',
    },
    {
      tipo: 'revista', despuesDe: 3,
      src: '/img/clases/dedalera-hojas-y-flores.webp', ancho: 673, alto: 314,
      credito: { fuente: 'Negroni MS, Marengo A, Caruso D, et al. Case Rep Cardiol. 2019;2019:9707428, figura 1', url: 'https://doi.org/10.1155/2019/9707428', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'A la izquierda, dos hojas verdes, alargadas y rugosas. A la derecha, una planta con racimos de flores rosadas en forma de campana.',
      pie: 'Esta planta se llama dedalera, y de ella salieron los digitálicos. En Milán, una mujer se intoxicó al cocinar cinco hojas que le habían vendido como borraja. La dosis que ayuda está muy cerca de la que hace daño. Por eso hoy se usan tabletas medidas y nunca la hoja.',
    },
  ],
  activacion: [
    { pregunta: 'Toribio toma todo bien y aun así lo hospitalizaron. ¿Eso prueba que el tratamiento no sirve?', respuesta: 'No. El tratamiento baja el riesgo, no lo borra. Lo que sigue es buscar qué lo descompensó y revisar si le falta algo.' },
    { pregunta: '¿Por qué a Virgelina podría no servirle una pastilla que a su hermano le salva la vida?', respuesta: 'Porque su corazón exprime bien, y el problema es otro: no se deja llenar. Varios medicamentos que alargan la vida cuando la fracción está reducida no han mostrado eso en ella.' },
  ],
  objetivos: [
    'Reconocer una insuficiencia cardíaca descompensada y nombrar las tres fases de su atención.',
    'Explicar qué es una terapia adicional y qué debe revisarse antes de pedirla.',
    'Diferenciar lo que tiene respaldo en fracción de eyección preservada de lo que solo lo tiene en la reducida.',
    'Orientar a una persona hacia la situación que le corresponde y decidir cuándo remitir.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Descompensada', definicion: 'Insuficiencia cardíaca que empeora y pide atención pronta, casi siempre por líquido acumulado. Desde 2026 la guía europea usa esta palabra en lugar de «aguda» [1].' },
    { icono: 'Layers', termino: 'Terapia fundamental', definicion: 'La base que se le ofrece a casi toda persona según su fracción de eyección. Con la reducida son cuatro familias; con la preservada, dos [1].' },
    { icono: 'Puzzle', termino: 'Terapia adicional', definicion: 'Medicamento que se suma a la base cuando la persona cumple una condición concreta: un ritmo, un pulso, una fracción o un examen [1].' },
    { icono: 'Scale', termino: 'Fracción de eyección preservada', definicion: 'Cincuenta por ciento o más, sin haber estado antes por debajo. El corazón exprime bien, pero se llena con dificultad [1].' },
  ],
  mapa: {
    centro: 'Unidad 4: ¿en cuál está?',
    ramas: [
      { titulo: 'Se descompensó', icono: 'AlertTriangle', nodos: ['Clase 23: en el hospital', 'Clase 24: la salida'] },
      { titulo: 'Necesita algo más', icono: 'Puzzle', nodos: ['Clase 25: ivabradina, vericiguat, digitálicos', 'Clase 26: hierro'] },
      { titulo: 'Fracción preservada', icono: 'Scale', nodos: ['Clase 27: qué le sirve', 'Clase 28: un caso completo'] },
      { titulo: 'En las tres', icono: 'Search', nodos: ['Buscar la causa', 'Revisar lo que toma', 'Fijar la próxima cita'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos fuelles',
      parrafos: [
        'Toribio trae las manos con olor a cera y cuero. Le pides que te explique cómo se daña un acordeón, y se le olvida que venía por otra cosa. «El fuelle se daña de dos maneras», dice. «Se afloja y ya no empuja el aire. O se pone tieso y no abre. Suena mal en los dos casos, pero el arreglo no es el mismo».',
        'Ahí está la clase entera. El corazón de Toribio es el fuelle flojo: recibe sangre, pero exprime poca. El de Virgelina es el fuelle tieso: exprime bien, pero no se deja llenar. En los dos, la sangre se represa detrás. En los dos aparecen el ahogo y los tobillos hinchados.',
        'Por eso el papel dice lo mismo. La guía europea de 2026 los separa con un solo número. **Por debajo de cincuenta por ciento, fracción reducida. De cincuenta en adelante, preservada** [1]. Treinta y sesenta y dos caen en lados distintos de esa raya.',
        'Virgelina no es una rareza. El registro colombiano de insuficiencia cardíaca reunió, entre 2017 y 2019, a setecientas noventa y nueve personas con la fracción preservada en sesenta centros del país [2]. Tenían en promedio setenta y un años. Como ella.',
      ],
    },
    {
      titulo: 'La noche de octubre',
      parrafos: [
        'La primera pregunta era de él. ¿Por qué lo hospitalizaron? Le pides que cuente la semana anterior, no la noche. Entonces aparece todo. Subió tres kilos en ocho días. Durmió sentado dos noches. Y un vecino le había regalado unas tabletas para el dolor de espalda.',
        'Eso tiene nombre: insuficiencia cardíaca descompensada. Antes se decía «aguda», y la palabra engañaba. Parecía que el cuerpo fallaba de golpe. **En muchas personas empeora poco a poco, y hay días para darse cuenta** [1].',
        'Casi siempre el problema es agua. En un estudio con más de once mil personas que llegaron a urgencias en España, noventa y tres de cada cien estaban congestionadas [3]. Las tabletas del vecino importan por eso: muchos antiinflamatorios hacen retener sal y agua. No hubo una falla del tratamiento. Hubo un empujón.',
        'El hospital trabaja en tres tiempos. Primero salva la noche: aire, presión, líquido y causa. Después estabiliza y empieza a reponer lo que faltaba. Al final prepara la salida y las primeras semanas en casa [1]. A Toribio le hicieron bien los dos primeros. Del tercero le quedó una hoja sin fecha de control.',
      ],
    },
    {
      titulo: 'Cuando las cuatro ya están',
      parrafos: [
        'Él insiste. «Pero si yo me tomo las cuatro. ¿No habrá una quinta?».',
        'La palabra «quinta» confunde. Suena a que el tratamiento es una escalera y falta un peldaño. No es así. Las terapias adicionales son piezas para un daño concreto. Toribio lo entiende enseguida: a ningún acordeón se le cambian los pitos si lo que suena mal es una correa.',
        'Cada pieza tiene su condición. La ivabradina pide un ritmo normal y un pulso que sigue rápido a pesar del betabloqueador. El vericiguat se piensa en quien empeoró hace poco. Los digitálicos, digoxina y digitoxina, ayudan a no volver al hospital, aunque no alargan la vida [4]. El hierro por la vena es para quien tiene poco hierro circulando, y eso se mide en la sangre [5].',
        '**Ninguna reemplaza una familia que falte ni una dosis que se quedó baja** [1]. Antes de pedir algo más se revisa lo que ya hay. ¿Llegó a la dosis que tolera? ¿La toma? ¿La consigue? Esa revisión es trabajo tuyo, y muchas veces la «quinta» resulta ser la segunda, que nunca subió.',
      ],
    },
    {
      titulo: 'Las pastillas de la hermana',
      parrafos: [
        'Le toca a Virgelina. ¿Qué le ha dado Toribio? Bisoprolol y sacubitrilo con valsartán, dice él. «Las buenas». Ella se ha mareado dos veces en la cocina.',
        'Las dos son excelentes para un fuelle flojo. Para el tieso, la historia es distinta. Una revisión práctica de 2026 aconseja evitar el betabloqueador con la fracción preservada, salvo que haya angina o una fibrilación auricular que controlar. Y no usar de rutina el sacubitrilo con valsartán, salvo para la presión [6].',
        '«O sea que para ella no hay nada». Sí hay, y dos cosas con respaldo. **Un inhibidor de SGLT2 y un antagonista del receptor mineralocorticoide forman su terapia fundamental** [1]. Al reunir cinco ensayos, el primero bajó las hospitalizaciones con cualquier fracción de eyección [7]. El segundo también las redujo en personas como ella, aunque menos que en la fracción reducida [8].',
        'Virgelina pregunta si entonces su enfermedad es la suave. Tampoco. Los ahogos son iguales, las hospitalizaciones también cuentan, y suele venir acompañada: presión alta, obesidad, diabetes, fibrilación auricular, riñones cansados. Por eso su tratamiento tiene dos capas. La primera es la base. La segunda depende de lo que ella traiga encima [1]. De eso trata casi toda la clase veintisiete.',
        'Conviene decirle la verdad completa. En un corazón que exprime bien, ningún medicamento ha demostrado por sí solo, en un ensayo hecho para eso, que evite la muerte cardiovascular [1]. Lo que se gana son menos hospitalizaciones y mejores días. Para alguien que quiere seguir cocinando para doce, no es poco.',
        'Falta una advertencia que va con cariño. En esa casa se prestaron pastillas porque nadie les explicó que había dos fuelles. No fue descuido, fue lógica con un dato de menos. Regañar no lo arregla. Lo arregla que cada uno sepa decir su número y el nombre de lo suyo.',
      ],
    },
    {
      titulo: 'Cada quien con su caja',
      parrafos: [
        'Haces tres cosas antes de que se vayan. La primera es la más urgente: Virgelina no puede seguir con las pastillas de su hermano. Le tomas la presión, y está en ciento dos sobre sesenta. Pero un betabloqueador no se suelta de golpe sin preguntar. Llamas al centro donde la atienden, cuentas qué tomó y por cuántos días, y pides que la vean hoy. Allá le dirán cómo dejarlas y qué le corresponde a ella.',
        'La segunda es para Toribio. Sale con una lista de sus dosis de hoy, junto a la dosis que se busca. El bisoprolol se quedó en la mitad desde marzo. Eso va subrayado para su cardióloga. También va el pulso, el peso y el nombre de las tabletas del vecino. Y falta una cita. Después de una descompensación conviene saber de la persona en los primeros días y revisarla en una o dos semanas [1]. Toribio salió hace cinco, y nadie lo ha llamado.',
        'La tercera es para los dos. Subir de peso en pocos días, dormir sentado o amanecer con los tobillos hinchados: se avisa ese mismo día. **Con ahogo en reposo, desmayo o confusión no se avisa. Se va a urgencias.**',
        'Tres semanas después llega un mensaje de voz. Se oye un acordeón y, encima, la voz de ella: «Ya tengo mis propias pastillas. Son dos y me hacen orinar más. Y a mi hermano le subieron la que estaba bajita». El acordeón se detiene. «Dígale que el de ella no estaba flojo», grita Toribio desde el fondo. «Estaba tieso. Yo ya le había dicho».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Toribio y Virgelina, lado a lado',
      alt: 'Los dos hermanos comparten síntomas, pero difieren en la fracción de eyección, en la base del tratamiento y en lo que esa base ha demostrado.',
      columnas: ['Qué se compara', 'Fracción reducida (Toribio)', 'Fracción preservada (Virgelina)'],
      filas: [
        ['Número', 'Menos de 50 %', '50 % o más, sin haber estado antes por debajo'],
        ['Qué falla', 'Exprime poco', 'Se llena con dificultad'],
        ['Qué siente', 'Ahogo, cansancio, hinchazón', 'Ahogo, cansancio, hinchazón'],
        ['Base del tratamiento', 'Cuatro familias', 'iSGLT2 y antagonista mineralocorticoide'],
        ['Qué ha demostrado esa base', 'Menos muertes y menos hospitalizaciones', 'Menos hospitalizaciones; en muerte no hay prueba firme'],
      ],
      nota: 'El diurético alivia la congestión en los dos. No cuenta como parte de la base porque no se ha probado que cambie el curso de la enfermedad.',
      fuente: 'referencia 1.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Los tres tiempos de una descompensación',
      alt: 'Primero se asegura la respiración, la presión y la causa; luego se estabiliza; al final se prepara la salida y el control temprano.',
      hitos: [
        { cuando: 'Primeras horas', titulo: 'Manejo inicial', texto: 'Aire, presión, líquido y causa. ¿Llega suficiente sangre a los órganos?', tono: 'alto' },
        { cuando: 'Días en el hospital', titulo: 'Estabilización', texto: 'Sale el líquido. Se empieza o se retoma la terapia fundamental.', tono: 'alerta' },
        { cuando: 'Antes de salir y después', titulo: 'La salida', texto: 'Lista de medicamentos, peso de referencia y cita en una o dos semanas.', tono: 'bien' },
      ],
      nota: 'El tercer tiempo no termina en la puerta del hospital: incluye las primeras semanas en la casa.',
      fuente: 'referencia 1.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿En cuál de las tres está?',
      alt: 'Primero se descarta que esté empeorando; luego se mira la fracción de eyección y, si es reducida, se revisa la base antes de pensar en algo adicional.',
      preguntas: [
        { pregunta: '¿Empeoró en los últimos días?', respuestas: [
          { cuando: 'Ahogo en reposo, desmayo o confusión', hacer: 'Urgencias ahora', tono: 'alto' },
          { cuando: 'Subió de peso, se hinchó o duerme sentado', hacer: 'Avisar hoy al equipo y buscar la causa', tono: 'alerta' },
          { cuando: 'Está estable', hacer: 'Pasa a la siguiente pregunta', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuál es su fracción de eyección?', respuestas: [
          { cuando: '50 % o más, y siempre ha sido así', hacer: 'Revisar iSGLT2, antagonista mineralocorticoide y sus otras enfermedades', tono: 'normal' },
          { cuando: 'Menos de 50 %', hacer: 'Pasa a la siguiente pregunta', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tiene las cuatro familias en la dosis que tolera?', respuestas: [
          { cuando: 'No', hacer: 'Completar o subir la base, con su médico', tono: 'alerta' },
          { cuando: 'Sí, y sigue con síntomas', hacer: 'Preguntar por ritmo, pulso, hierro y hospitalizaciones recientes', tono: 'normal' },
        ] },
      ],
      fuente: 'referencia 1; elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Primero la base, después la pieza',
      texto: 'Una terapia adicional no arregla una base incompleta. Si falta una familia o quedó en dosis de inicio, ese es el primer mensaje para quien la formula.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer con insuficiencia cardíaca subió dos kilos en cuatro días y anoche durmió con tres almohadas. Hoy conversa sin ahogarse. ¿Qué le dices?',
      opciones: [
        { texto: 'Que espere una semana más, porque descompensarse es algo que ocurre de golpe.', correcta: false, retro: 'Muchas personas empeoran poco a poco. Estos cuatro días son la ventana para actuar antes de que llegue a urgencias.' },
        { texto: 'Que se está descompensando y que hoy mismo hay que avisarle a su equipo.', correcta: true, retro: 'Correcto. Peso y almohadas cuentan la misma historia: líquido. Si aparece ahogo en reposo, ya no se avisa, se va a urgencias.' },
        { texto: 'Que duplique hoy la furosemida por su cuenta y nos cuente cómo amanece.', correcta: false, retro: 'Hay personas con un plan escrito que lo permite. Si ella no lo tiene, cambiar la dosis sin saber su presión, su riñón y su potasio es un riesgo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre de 78 años con fracción de eyección de 60 % pregunta cuál medicamento «le alarga la vida». ¿Qué respuesta es honesta?',
      opciones: [
        { texto: 'El betabloqueador, porque alarga la vida en cualquier insuficiencia cardíaca.', correcta: false, retro: 'Ese dato viene de la fracción reducida. Con la preservada se aconseja evitarlo, salvo angina o fibrilación auricular [6].' },
        { texto: 'Ninguno sirve con esa fracción, así que basta con quitarle el líquido.', correcta: false, retro: 'Sí hay tratamiento con respaldo. El iSGLT2 y el antagonista mineralocorticoide bajan las hospitalizaciones [7,8].' },
        { texto: 'Hay dos que evitan hospitalizaciones; en muerte no hay una prueba firme.', correcta: true, retro: 'Eso es lo que se sabe hoy [1]. Decirlo así no le quita valor al tratamiento: le quita una promesa que nadie puede cumplir.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mide desde dónde arrancas', texto: 'Responde el examen de insuficiencia cardíaca antes de seguir. Guarda tu resultado y repítelo al terminar la unidad.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-insuficiencia-cardiaca' },
    { titulo: 'Clasifica casos reales', texto: 'Abre los casos de insuficiencia cardíaca y, antes de leer las opciones, di en cuál de las tres situaciones está cada persona.', boton: 'Ver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'La quinta pastilla que no hacía falta',
    enunciado: 'Una mujer de 59 años con fracción de eyección de 32 % toma carvedilol 6,25 mg cada doce horas, enalapril 10 mg cada doce horas y espironolactona 25 mg al día. Sigue cansándose al subir una cuadra. No tiene edema y su peso no cambia. Presión 124 sobre 76, pulso 84 regular. Leyó en internet sobre el vericiguat y quiere que se lo formulen.',
    pasos: [
      { titulo: 'Descarta que esté empeorando', accion: 'Peso estable, sin edema y con síntomas iguales desde hace meses: no está descompensada.', porque: 'Si lo estuviera, lo primero sería el líquido y la causa, no una terapia nueva.' },
      { titulo: 'Ubica la fracción', accion: 'Con 32 % es reducida. Su base son cuatro familias.', porque: 'La fracción decide qué base se compara con lo que toma [1].' },
      { titulo: 'Cuenta las familias', accion: 'Tiene tres. No aparece un inhibidor de SGLT2.', porque: 'Una familia ausente pesa más que cualquier pieza adicional.' },
      { titulo: 'Mira las dosis', accion: 'El carvedilol está en 6,25 mg cada doce horas, con pulso de 84 y presión de 124.', porque: 'Hay espacio para preguntar si se puede subir. Un pulso rápido con dosis baja es una pista.' },
      { titulo: 'Escribe la pregunta correcta', accion: 'Propones revisar el iSGLT2 que falta y la dosis del carvedilol, y anotas su interés por el vericiguat.', porque: 'El vericiguat se piensa en quien empeoró hace poco y ya tiene la base [1]. No es el caso de hoy.' },
    ],
    conclusion: 'No necesita una quinta pastilla: le falta la cuarta y una dosis se quedó corta. Eso es lo que va en la nota para su médico.',
  },
  practica: {
    titulo: 'Tres turnos, tres situaciones',
    objetivo: [2, 4],
    enunciado: 'Llegan tres personas con insuficiencia cardíaca. Ramón, fracción de 28 %, subió cuatro kilos en una semana y no aguanta estar acostado. Lucía, fracción de 35 %, toma las cuatro familias en la dosis que tolera, está estable y en su último control tenía el hierro circulante bajo. Pedro, fracción de 58 %, toma solo furosemida y nunca ha tenido la fracción por debajo de cincuenta.',
    preguntas: ['¿En qué situación está cada persona?', '¿A quién atiendes primero y qué haces?', '¿Qué pregunta le llevas al médico de Lucía y cuál al de Pedro?'],
    pistas: ['Busca primero a quien está empeorando.', 'Lucía ya tiene la base completa.', 'Compara lo que toma Pedro con las dos familias que le corresponden.'],
    solucion: [
      'Ramón está descompensado. Lucía puede necesitar una terapia adicional. Pedro tiene la fracción preservada y su base está incompleta.',
      'Primero Ramón. Cuatro kilos y no poder acostarse piden valoración médica hoy; con ahogo en reposo, urgencias. Mientras tanto averiguas qué tomó y qué dejó de tomar.',
      'Al de Lucía le preguntas si conviene el hierro por la vena, con el examen en la mano [5]. No le recomiendas tabletas de hierro por tu cuenta.',
      'Al de Pedro le preguntas si puede recibir un iSGLT2 y un antagonista mineralocorticoide, según su riñón y su potasio [1]. La furosemida alivia, pero sola no es su tratamiento.',
    ],
  },
  caso: {
    titulo: 'El esposo previsor',
    objetivo: [3, 4],
    contexto: 'Un hombre pide metoprolol para su esposa, de 76 años. Ella tiene insuficiencia cardíaca con fracción de 65 %, está estable y no tiene angina ni arritmias. Nadie se lo formuló. Él lo leyó en un folleto: «los betabloqueadores salvan vidas en insuficiencia cardíaca».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se lo entregas en dosis baja, porque el folleto dice la verdad sobre esa familia.', correcta: false, retro: 'El folleto habla de la fracción reducida. Además es un medicamento con fórmula, y ella no la tiene.' },
      { texto: 'Le dices que con esa fracción no existe tratamiento y que solo queda controlar la sal.', correcta: false, retro: 'Existe. El iSGLT2 y el antagonista mineralocorticoide son su base [1]. Decirle que no hay nada la deja sin buscar lo que sí le sirve.' },
      { texto: 'Le sugieres sacubitrilo con valsartán, que es más nuevo y sirve para cualquier fracción.', correcta: false, retro: 'Con la fracción preservada no se usa de rutina [6]. Lo nuevo no siempre es lo indicado.' },
      { texto: 'Le explicas la diferencia, no se lo entregas y propones revisar en consulta qué base le falta.', correcta: true, retro: 'Correcto. Ese dato es de otra fracción de eyección. La pregunta útil para su médico es si ya recibe las dos familias que le corresponden.' },
    ],
  },
  errores: [
    { error: 'Creer que «insuficiencia cardíaca» es un solo tratamiento.', correccion: 'Pregunta siempre por la fracción de eyección. De ella depende cuáles medicamentos tienen respaldo [1].' },
    { error: 'Pensar que una hospitalización prueba que el tratamiento fracasó.', correccion: 'Busca primero la causa: un antiinflamatorio, una dosis perdida, una infección o un ritmo nuevo.' },
    { error: 'Pedir una terapia adicional con la base incompleta.', correccion: 'Cuenta las cuatro familias y mira las dosis. Lo adicional va después [1].' },
    { error: 'Prometerle años de vida a quien tiene la fracción preservada.', correccion: 'Lo demostrado son menos hospitalizaciones. En muerte cardiovascular no hay un ensayo que lo pruebe por sí solo [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué ya no se habla de insuficiencia cardíaca «aguda»?', respuesta: 'Porque muchas personas empeoran poco a poco, a lo largo de días. «Descompensada» describe mejor lo que pasa y recuerda que hay tiempo para avisar.' },
    { objetivo: 1, pregunta: 'Nombra los tres tiempos de la atención en el hospital.', respuesta: 'El manejo inicial, la estabilización y la salida, que incluye las primeras semanas en la casa.' },
    { objetivo: 2, pregunta: '¿Qué revisas antes de pensar en una terapia adicional?', respuesta: 'Que tenga las familias que le corresponden, en la dosis que tolera, y que de verdad las tome y las consiga.' },
    { objetivo: 3, pregunta: '¿Cuáles dos familias forman la base con la fracción preservada?', respuesta: 'Un inhibidor de SGLT2 y un antagonista del receptor mineralocorticoide. Las dos reducen hospitalizaciones.' },
    { objetivo: 4, pregunta: 'Alguien estable te pregunta por «la quinta pastilla». ¿Cuál es tu primera pregunta?', respuesta: 'Cuál es su fracción de eyección. Después revisas qué familias toma y en qué dosis, y con eso orientas la consulta.' },
  ],
  resumen: [
    'La misma frase en dos papeles puede ser dos problemas: un corazón que exprime poco o uno que no se deja llenar.',
    'Descompensarse suele tomar días. El peso y las almohadas avisan antes que el ahogo.',
    'Lo adicional se suma a una base completa, y cada pieza tiene su condición [1].',
    'Con la fracción preservada, la base son dos familias que evitan hospitalizaciones [7,8].',
  ],
  referencias: [CRACIUN, GOMEZMESA, JAVALOYES, DAMMAN, BELTRAME, DUGGAN, VADUGANATHAN, JHUND],
  keywords: ['insuficiencia cardíaca descompensada', 'terapia adicional', 'FEVI preservada', 'terapia fundamental', 'ivabradina', 'vericiguat', 'digitálicos', 'hierro intravenoso', 'guía ESC 2026'],
};
