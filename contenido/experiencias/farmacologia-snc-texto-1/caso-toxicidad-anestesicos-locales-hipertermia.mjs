/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): El-Boghdadly 2018, Rosenberg 2015, Toyota
 *     2023, Nendumba 2025, Cao 2026, Knuiman 2019, y la ficha de dantroleno
 *     (DailyMed, Estados Unidos).
 *   Solo resumen: Hoegberg 2016, Fettiplace 2018, Kuo 2013, Rüffert 2021,
 *     Glahn 2020, Hopkins 2021, Larach 2014 y Miller 2018.
 *   La guía europea de crisis de 2024 (Glahn, Br J Anaesth 2025) no se pudo
 *     abrir: no se cita. Conviene leerla antes de publicar.
 *
 * Puntos discutibles:
 *   - La emulsión lipídica se apoya en casos publicados y animales. El 98 % de
 *     supervivencia sale de casos publicados: no es una tasa real.
 *   - Dosis de la emulsión: El-Boghdadly 2018 (pautas de Estados Unidos y Reino
 *     Unido). Usa peso magro; aquí se simplifica a quien pesa menos de 70 kilos.
 *   - Dantroleno: 2,5 mg/kg (Rosenberg 2015); la ficha de Estados Unidos del
 *     producto concentrado parte de 1 mg/kg. La cantidad por guardar (36 y 24
 *     frascos) es consenso europeo, no norma colombiana.
 *   - No se comprobó qué presentación de dantroleno tiene registro o existencias
 *     en Colombia, y la clase lo dice.
 * Los pacientes son ficticios. Cuentas propias: 58 kg por 1,5 mL son 87 mL; por
 * 0,25 mL son 14,5 mL por minuto y 290 mL en 20 minutos; total 377 mL. 72 kg
 * por 2,5 mg son 180 mg: 9 frascos de 20 mg, 540 mL de agua y 27 g de manitol.
 * 52 kg: 78 mL, 13 mL por minuto, 195 mL en 15 minutos, total 273 mL. 90 kg:
 * 225 mg, 12 frascos, 720 mL. 36 frascos son 720 mg, 10 mg/kg para 72 kg.
 */
import {
  ELBOG, EPIDURAL, FDANTRO, FETTI, GLAHN, HOEGBERG, HOPKINS, ILE25, KNUIMAN, KUO, LARACH,
  MILLER, ROSEN, RUFFERT, TOYOTA,
} from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: toxicidad sistémica por anestésicos locales e hipertermia maligna',
  estiloCitas: 'vancouver',
  duracion: 25,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy cerramos la primera unidad con dos llamadas de urgencia en una misma mañana. Las dos vienen de cirugía, las dos asustan y las dos tienen un antídoto. Solo que no es el mismo. La diferencia la hace quien llega con la caja correcta.',
  },
  objetivo: 'Al final de esta clase vas a saber distinguir estas dos emergencias, qué antídoto lleva cada una y cuánto hay que tener listo antes de que suene el teléfono.',
  gancho: {
    titulo: 'Dos llamadas y dos cajas',
    texto: 'Nury es la química farmacéutica de una clínica de Montería. A las nueve y diez suena el teléfono. En la sala de procedimientos, a don Ramiro le acaban de dormir el brazo para operarle la muñeca, y está convulsionando. A las once vuelve a sonar. En el quirófano dos, Kevin, de 19 años, lleva media hora dormido por una apendicitis. Está rígido y el monitor no para de pitar. En el estante hay dos cajas rojas. ¿Cuál lleva Nury a cada sala?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/electrocardiograma-toxicidad-anestesico-local.webp', ancho: 564, alto: 488,
      alt: 'Dos electrocardiogramas en papel cuadriculado. El de encima es irregular y tiene una zona encerrada en un recuadro negro. El segundo muestra latidos parejos y ordenados.',
      pie: 'El corazón de una mujer de 95 años con toxicidad por bupivacaína, que recibía por un catéter epidural. En el primer trazado, marcado con la letra B, hay latidos adelantados. En el segundo ya no están. La trataron con emulsión lipídica y con un medicamento para el ritmo [1].',
      credito: { fuente: 'Cao TAT, Nguyen TT. Case Rep Anesthesiol. 2026;2026:2604746, figura 1', url: 'https://doi.org/10.1155/cria/2604746', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitó el primer trazado (A), tomado al ingreso.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/musculo-hipertermia-maligna-ryr1.webp', ancho: 750, alto: 563,
      alt: 'Cuatro fotos de músculo al microscopio. Tres muestran fibras teñidas de azul, vistas de corte. La cuarta es gris, con rayas ordenadas en los bordes y una zona central desordenada que señala una flecha.',
      pie: 'Músculo de personas con cambios en el gen RYR1, el de la hipertermia maligna. A veces se ve casi normal (A). Otras veces hay zonas desordenadas: en la foto D, la flecha señala una donde se perdieron las rayas del músculo [8]. Hay quien tiene estas zonas y no siente nada [3].',
      credito: { fuente: 'Knuiman GJ, Küsters B, Eshuis L, et al. J Neurol. 2019;266(4):876–87, figura 2', url: 'https://doi.org/10.1007/s00415-019-09209-z', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],

  activacion: [
    { pregunta: 'En la clase anterior viste que una convulsión puede ser la primera señal de un anestésico local en la sangre. ¿Por qué convulsiona alguien a quien le pusieron un fármaco que apaga nervios?', respuesta: 'Porque lo primero que se calla son los frenos del cerebro. Sin frenos, se dispara. Si el nivel sigue subiendo, se apaga del todo.' },
    { pregunta: 'Si a un paciente le sube mucho la temperatura durante una cirugía, ¿servirá el acetaminofén?', respuesta: 'En la hipertermia maligna, no. El calor no lo manda el cerebro: lo fabrica el músculo. Verás por qué en la tercera parte.' },
  ],

  objetivos: [
    'Distinguir la toxicidad por anestésicos locales y la hipertermia maligna por el fármaco y las primeras señales.',
    'Explicar cómo actúa la emulsión lipídica y calcular su dosis.',
    'Explicar por qué se produce la hipertermia maligna y qué fármacos la desatan.',
    'Calcular cuántos frascos de dantroleno y cuánta agua se necesitan.',
    'Dejar listas las dos cajas y orientar a la familia del paciente.',
  ],

  conceptos: [
    { icono: 'Droplet', termino: 'Emulsión lipídica al 20 %', definicion: 'Grasa en gotas muy pequeñas, lista para la vena. Se usa para alimentar a pacientes que no pueden comer, y aquí sirve de antídoto [2].' },
    { icono: 'Flame', termino: 'Hipertermia maligna', definicion: 'Una reacción heredada a ciertos anestésicos. El músculo se acelera sin control y fabrica calor, ácido y dióxido de carbono [3].' },
    { icono: 'Wind', termino: 'Capnografía', definicion: 'El monitor que mide el dióxido de carbono en el aire que bota el paciente. Es el humo de la fogata: sube cuando el cuerpo quema de más.' },
    { icono: 'Syringe', termino: 'Dantroleno', definicion: 'El antídoto de la hipertermia maligna. Frena la salida de calcio dentro del músculo.' },
    { icono: 'Users', termino: 'Susceptible', definicion: 'Quien heredó la tendencia. Vive normal y puede no saberlo hasta que recibe el anestésico que la desata.' },
  ],

  mapa: {
    centro: 'Dos emergencias',
    ramas: [
      { titulo: 'Anestésico local', icono: 'Zap', nodos: ['Convulsión', 'Corazón que falla', 'Emulsión lipídica'] },
      { titulo: 'Gas o succinilcolina', icono: 'Wind', nodos: ['CO2 que sube', 'Rigidez', 'Dantroleno'] },
      { titulo: 'La farmacia', icono: 'ClipboardCheck', nodos: ['Dos cajas', 'Cuentas hechas', 'Agua estéril'] },
      { titulo: 'Después', icono: 'Users', nodos: ['Vigilar', 'Avisar a la familia', 'Reportar'] },
    ],
  },

  secciones: [
    {
      titulo: 'Las nueve y diez: don Ramiro',
      parrafos: [
        'Don Ramiro tiene 64 años y pesa 58 kilos. Le pusieron bupivacaína para dormirle el brazo. Dos minutos después dijo que sentía la boca rara. Luego dejó de contestar y empezó a convulsionar.',
        'La pista más fuerte no está en el cuerpo. Está en la mesa: hay una jeringa de anestésico local recién usada. Si alguien convulsiona o pierde el pulso poco después de esa inyección, se piensa primero en toxicidad.',
        'Hay que saber que el libro no siempre se cumple. Cuatro de cada diez casos se presentan de forma rara. Uno de cada cinco empieza directo por el corazón, sin ningún aviso del cerebro [4]. Por eso nadie debería esperar a que aparezca el pito en los oídos.',
        '¿Qué se hace? Se deja de inyectar y se pide ayuda. Se asegura el aire, con oxígeno puro. Eso va de primero porque un cuerpo sin oxígeno se vuelve ácido, y el ácido empeora la intoxicación. Para la convulsión, la primera opción es una benzodiacepina, porque maltrata poco el corazón. Si no hay pulso, se comprime el pecho sin parar [4].',
        'Mientras tanto, alguien ya llamó a la farmacia. Nury toma la primera caja.',
      ],
    },
    {
      titulo: 'La grasa que saca el fármaco del corazón',
      parrafos: [
        'En la caja hay bolsas de un líquido blanco que parece leche. Es la emulsión lipídica al 20 %. ¿Por qué serviría la grasa para esto?',
        'La bupivacaína es amiga de la grasa. Cuando la sangre se llena de gotitas, el fármaco se sube a ellas. Al principio se pensó que era una esponja que lo atrapaba y ya. Hoy se cree que funciona más como un bus. Recoge el fármaco en el corazón y el cerebro, y lo deja en otros tejidos y en el hígado, donde se destruye. Además, la grasa ayuda al corazón a apretar con más fuerza [5].',
        'Un modelo por computador le puso números. En tres minutos, la emulsión bajaría un 11 % la bupivacaína del corazón. Es poco, y sus autores concluyen que la esponja sola no explica el rescate [6]. Por eso las compresiones siguen siendo tan importantes: son las que mueven la sangre hasta el corazón.',
        'La dosis depende del peso. Con 70 kilos o más se pasan 100 mililitros en dos o tres minutos, y luego entre 200 y 250 en quince o veinte. Con menos de 70 se calcula: 1,5 mililitros por kilo de entrada, y después 0,25 por kilo cada minuto [4].',
        'Haz la cuenta de don Ramiro. Son 87 mililitros de entrada. Después, 14 y medio por minuto. En veinte minutos suman 290 más. Una bolsa de 100 no alcanza ni para empezar tranquilo. Por eso la caja guarda más de lo que parece necesario.',
        '¿Qué tan buena es la prueba? Una revisión juntó 83 pacientes que la recibieron, y 81 sobrevivieron. Suena perfecto. Pero casi todos eran casos sueltos, y la gente publica más lo que sale bien [7]. No hay un ensayo grande en intoxicados, ni parece posible hacerlo [6]. Se usa porque el riesgo de no hacer nada es mucho peor.',
      ],
    },
    {
      titulo: 'Las once: Kevin',
      parrafos: [
        'Kevin pesa 72 kilos y juega fútbol. Lo durmieron con propofol, le dieron succinilcolina para pasarle el tubo y lo mantienen con sevoflurano. La anestesióloga ve que el dióxido de carbono sube. Le aumenta la ventilación al equipo, y sigue subiendo. El corazón va a 140. La mandíbula está dura como una piedra.',
        'Piensa en el músculo como una estufa. Para encenderla, la célula suelta calcio. Para apagarla, lo vuelve a guardar. La llave que lo suelta es un canal, el receptor de rianodina. En algunas familias esa llave viene defectuosa. Con ciertos anestésicos se queda abierta, y la estufa no se apaga [3].',
        'El músculo quema y quema. Gasta oxígeno, bota dióxido de carbono y ácido, se rompe y suelta potasio. El calor es consecuencia de todo eso. Aquí el nombre engaña: la fiebre no suele ser lo primero. El dióxido de carbono que sube aunque ventiles más es el aviso temprano [3]. Quien espera a que el paciente esté caliente llega tarde.',
        '¿Qué la desata? Los gases anestésicos, menos el óxido nitroso, y la succinilcolina. No la desatan el propofol, la ketamina ni los anestésicos locales [3]. Esa lista vale oro. Es la que permite operar otro día a esa misma persona, con otros fármacos.',
        'La mamá de Kevin dice que a él ya lo habían operado de niño, sin problema. No descarta nada. En promedio, estas personas han pasado por tres anestesias antes de la primera crisis [3].',
      ],
    },
    {
      titulo: 'Frascos de veinte miligramos',
      parrafos: [
        'En el quirófano ya cerraron el gas. Siguen durmiendo a Kevin por la vena y lo ventilan con fuerza. Falta apagar la estufa, y eso lo hace un solo fármaco: el dantroleno.',
        'La dosis es de 2,5 mg por kilo en la vena. Se repite cada diez o quince minutos hasta que cedan la rigidez, el ácido y la temperatura [3]. Para Kevin son 180 mg. Y aquí viene la sorpresa.',
        'El frasco clásico trae apenas 20 mg. Hay que disolverlo con 60 mililitros de agua estéril y agitarlo unos veinte segundos [9]. Kevin necesita nueve frascos y más de medio litro de agua, solo para la primera dosis. Una persona sola no da abasto. Se necesitan varias manos, y que alguien les haya enseñado antes.',
        'Hay un error que se comete con la mejor intención: disolverlo con suero. No se puede. Ni la solución salina ni la dextrosa son compatibles con este producto. Solo sirve agua estéril, sin conservante [9]. Si en la caja no está el agua, la caja no sirve.',
        'También existe un frasco concentrado de 250 mg que se disuelve con 5 mililitros [3]. Con uno solo habría bastado. No sabemos cuál tiene tu clínica. Averígualo hoy, y pregunta también cuánto tardaría en llegar si no hay ninguno.',
        'El reloj importa. En Japón revisaron 128 crisis. Entre quienes recibieron dantroleno y sobrevivieron, la mitad ya lo tenía puesto a los 45 minutos de la primera señal. Entre quienes murieron, a los 100 [10]. Eso no prueba que el retraso los matara, pero apunta en la misma dirección que todo lo demás.',
      ],
    },
    {
      titulo: 'Lo que se deja listo antes',
      parrafos: [
        'Ninguna de estas dos historias se gana corriendo. Se gana la semana anterior. Un grupo europeo recomienda dantroleno en todo sitio donde se usen esos gases o la succinilcolina. Pide 36 frascos a la mano y otros 24 en menos de una hora [11]. Treinta y seis son 720 mg. Para Kevin, serían cuatro dosis.',
        'La caja de los anestésicos locales debe estar donde se inyectan, y no en el segundo piso. Va con la emulsión, los equipos para pasarla y una tarjeta con la dosis ya escrita [4]. Nadie calcula bien con un paciente convulsionando al lado.',
        'Y ojo con un parecido peligroso. El propofol también es blanco, porque viaja en una emulsión de grasa [2]. A alguien se le puede ocurrir usarlo como antídoto. Sería un error grave: en dosis altas frena un corazón que ya está fallando [4].',
        'La temperatura también se deja lista. En un registro de Norteamérica murieron 8 de 84 personas con una crisis. Cuando nadie medía la temperatura, el riesgo de morir fue casi catorce veces mayor que cuando se medía por dentro del cuerpo [12]. Un termómetro barato puede cambiar el final.',
      ],
    },
    {
      titulo: 'De vuelta a las dos cajas',
      parrafos: [
        'A las nueve y diez, Nury llevó la caja de la emulsión. A don Ramiro se le quitó la convulsión con una benzodiacepina, y el pulso, que estaba débil, se recuperó durante la infusión. Quedó en observación. Cuando el corazón participó, se vigila al menos seis horas [4].',
        'A las once llevó la caja del dantroleno, y no fue sola. Llegó con dos auxiliares y doce botellas de agua estéril. Mientras una abría, la otra agitaba y Nury contaba en voz alta. El dióxido de carbono empezó a bajar con la segunda dosis.',
        'A Kevin lo pasaron a cuidados intensivos. Una de cada cuatro personas recae, aunque haya recibido el antídoto. Por eso la vigilancia dura entre dos y tres días [3].',
        'Al otro día, Nury habló con la mamá. Le explicó que esto se hereda, y que los hermanos de Kevin podrían tenerlo sin saberlo. Le entregó una hoja con los nombres de los fármacos prohibidos. «Esta hoja va a cada cirugía y a cada odontología con sedación», le dijo. La señora la dobló y la guardó junto a la cédula.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Dos emergencias, una al lado de la otra',
      alt: 'Tabla que compara la toxicidad por anestésicos locales y la hipertermia maligna: qué la causa, primera señal, antídoto, error que hay que evitar y vigilancia.',
      columnas: ['Pregunta', 'Toxicidad por anestésico local', 'Hipertermia maligna'],
      filas: [
        ['¿Qué la causa?', 'Bupivacaína, lidocaína y otros, en la sangre [4]', 'Gases como el sevoflurano y la succinilcolina [3]'],
        ['¿Quién la sufre?', 'Cualquiera, si llega suficiente a la sangre', 'Quien heredó la tendencia'],
        ['Primera pista', 'Boca rara, confusión, convulsión; a veces el corazón [4]', 'Dióxido de carbono que sube aunque se ventile más; rigidez [3]'],
        ['Antídoto', 'Emulsión lipídica al 20 % [4]', 'Dantroleno, 2,5 mg por kilo [3]'],
        ['Error que hay que evitar', 'Usar propofol en lugar de la emulsión', 'Disolver el dantroleno con suero [9]'],
        ['Vigilancia', 'Seis horas o más si afectó el corazón; dos si solo fue el cerebro [4]', 'Entre 48 y 72 horas, porque puede volver [3]'],
      ],
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'La estufa que no se apaga',
      alt: 'Un canal defectuoso del músculo se queda abierto por el anestésico. Salen calcio, contracción, dióxido de carbono y calor, y el dantroleno lo frena.',
      origen: 'Gas anestésico o succinilcolina',
      nodos: [
        { icono: 'DoorOpen', titulo: 'La llave se traba', efecto: 'El canal queda abierto', texto: 'El receptor de rianodina suelta calcio sin parar.', tono: 'alerta' },
        { dibujo: 'musculo', titulo: 'El músculo trabaja solo', efecto: 'Rigidez', texto: 'Quema oxígeno y energía aunque la persona esté dormida.', tono: 'alto' },
        { icono: 'Wind', titulo: 'Sale el humo', efecto: 'Sube el dióxido de carbono', texto: 'Es la señal temprana en el monitor.', tono: 'alerta' },
        { icono: 'Flame', titulo: 'Llega el calor', efecto: 'Fiebre alta, potasio, músculo roto', texto: 'La temperatura puede subir uno o dos grados cada cinco minutos [3].', tono: 'alto' },
      ],
      resultado: 'El dantroleno frena la salida de calcio. Sin calcio suelto, la estufa se apaga.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Minutos hasta el dantroleno',
      alt: 'La mediana de tiempo entre la primera señal y el dantroleno fue de 45 minutos en quienes sobrevivieron y de 100 minutos en quienes murieron.',
      eje: 'Mediana de minutos desde la primera señal',
      barras: [
        { etiqueta: 'Sobrevivieron', valor: 45, rotulo: '45 minutos', tono: 'bien' },
        { etiqueta: 'Murieron', valor: 100, rotulo: '100 minutos', tono: 'alto' },
      ],
      nota: 'Son 115 personas tratadas en Japón entre 1995 y 2020: 104 sobrevivieron y 11 murieron. Es un estudio hacia atrás, así que muestra una relación y no una causa.',
      fuente: 'Toyota 2023 [10].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Suena el teléfono: ¿qué caja llevas?',
      alt: 'Preguntas para decidir entre la caja de emulsión lipídica y la de dantroleno.',
      preguntas: [
        { pregunta: '¿Qué fármaco recibió hace poco, o le está entrando?', respuestas: [
          { cuando: 'Un anestésico local, y convulsiona o le falla el corazón', hacer: 'Caja de la emulsión. Lleva al menos 500 mililitros y la tarjeta de dosis.', tono: 'alto' },
          { cuando: 'Un gas anestésico o succinilcolina', hacer: 'Haz la segunda pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Sube el dióxido de carbono o hay rigidez?', respuestas: [
          { cuando: 'Sí, y no hay otra explicación', hacer: 'Caja del dantroleno, agua estéril y dos personas para preparar.', tono: 'alto' },
          { cuando: 'No está claro', hacer: 'Acerca la caja a la sala. Quien decide abrirla es la anestesióloga.', tono: 'alerta' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Agua estéril, nunca suero',
      texto: 'El dantroleno clásico se disuelve con 60 mililitros de agua estéril sin conservante por cada frasco de 20 mg. No con salina ni con dextrosa. Se protege de la luz y se usa antes de 6 horas. Si se sale de la vena, puede dañar la piel [9].',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En una sala, un hombre pierde el pulso un minuto después de un bloqueo con bupivacaína. No convulsionó ni se quejó. ¿Qué piensas?',
      opciones: [
        { texto: 'No puede ser toxicidad, porque siempre avisa primero con pito en los oídos.', correcta: false, retro: 'Uno de cada cinco casos empieza por el corazón, sin avisos del cerebro.' },
        { texto: 'Es una hipertermia maligna, porque apareció de repente y en una cirugía.', correcta: false, retro: 'Los anestésicos locales no la desatan. Hacen falta un gas anestésico o la succinilcolina.' },
        { texto: 'Puede ser toxicidad por la bupivacaína. Reanimación y emulsión lipídica ya.', correcta: true, retro: 'La jeringa recién usada es la mejor pista. Se reanima y se pasa la emulsión sin esperar otros síntomas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer de 80 kilos tiene una crisis de hipertermia maligna. Tienes frascos de 20 mg. ¿Cuántos preparas para la primera dosis?',
      opciones: [
        { texto: 'Diez frascos, con 600 mililitros de agua estéril.', correcta: true, retro: 'Son 80 por 2,5, es decir 200 mg. Entre 20 da diez frascos, y cada uno lleva 60 mililitros.' },
        { texto: 'Dos frascos, con 120 mililitros de agua estéril.', correcta: false, retro: 'Dos frascos son 40 mg, medio miligramo por kilo. Se queda muy corto.' },
        { texto: 'Diez frascos, con 600 mililitros de solución salina.', correcta: false, retro: 'La cantidad de frascos es correcta, pero la salina no es compatible con el dantroleno.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 2, titulo: 'Repasa las convulsiones', texto: 'Un caso para afianzar qué hacer cuando alguien convulsiona y qué papel tienen las benzodiacepinas.', boton: 'Resolver el caso de epilepsia', ruta: '/casos-clinicos/epilepsia' },
    { titulo: 'Cierra la unidad con un reto', texto: 'Preguntas de farmacovigilancia para practicar qué se reporta y con qué datos.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],

  ejemploResuelto: {
    titulo: 'La cirugía de la hermana de Kevin',
    enunciado: 'Tres meses después, Luisa, la hermana de Kevin, llega a la clínica. Tiene 23 años y le van a operar la nariz. Nunca le han puesto anestesia general. Trae la hoja doblada que Nury le dio a la mamá. Pregunta si la pueden operar o si debe olvidarse de esa cirugía.',
    pasos: [
      { titulo: 'Toma en serio el parentesco', accion: 'Nury anota en la historia: hermano con hipertermia maligna. Avisa a la anestesióloga antes de la cita.', porque: 'Se hereda. Si uno de los papás es susceptible, cada hijo tiene la mitad de las probabilidades de serlo [3].' },
      { titulo: 'Quita el miedo', accion: 'Le explica que sí se puede. La anestesióloga escogerá otros fármacos.', porque: 'La recomendación europea es dar una anestesia sin los fármacos que la desatan. Así se puede operar incluso sin dejarla hospitalizada [13].' },
      { titulo: 'Revisa la lista', accion: 'Confirma que no reciba gases anestésicos ni succinilcolina. El propofol y los anestésicos locales no son problema.', porque: 'Ninguno de esos dos la desata [3].' },
      { titulo: 'Piensa en la máquina', accion: 'Pregunta si el equipo de anestesia se va a preparar para no dejar restos de gas.', porque: 'No se sabe cuánto gas basta para desatar una crisis, y las máquinas guardan residuos. Por eso se lavan o se les ponen filtros de carbón [13].' },
      { titulo: 'No da dantroleno por si acaso', accion: 'La mamá lo pide «para prevenir». Nury le explica que no hace falta, pero que la caja estará lista.', porque: 'La misma guía recomienda evitarlo como prevención cuando la anestesia es segura [13].' },
      { titulo: 'Habla del estudio familiar', accion: 'La orienta a preguntar por la consulta de genética.', porque: 'Un resultado negativo no siempre descarta: en el Reino Unido, entre el 14 y el 23 % de las familias no tenía cambios en los genes conocidos [14].' },
    ],
    conclusion: 'A Luisa la operaron un jueves y se fue a la casa esa tarde. Lo que la protegió fue una hoja doblada.',
  },

  practica: {
    titulo: 'La tarjeta para la caja de la emulsión', objetivo: 2,
    enunciado: 'En un centro odontológico de Popayán quieren armar su primera caja. Te piden una tarjeta con un ejemplo ya calculado para una mujer delgada de 52 kilos. Usa 1,5 mililitros por kilo de entrada y luego 0,25 por kilo cada minuto, durante 15 minutos [4]. El odontólogo comenta que tienen propofol para sedación, «que también es blanco y es grasa».',
    preguntas: ['¿Cuántos mililitros van de entrada, y en cuánto tiempo?', '¿Cuánto se pasa en los 15 minutos siguientes, y cuánto suma todo?', '¿Qué le respondes sobre el propofol?'],
    pistas: ['La primera cuenta es 52 por 1,5.', 'Para la infusión, calcula primero lo de un minuto.'],
    solucion: [
      '**De entrada:** 52 por 1,5 son 78 mililitros, en dos o tres minutos.',
      '**Después:** 52 por 0,25 son 13 mililitros por minuto. En 15 minutos son 195. El total es de 273 mililitros.',
      '**Qué guardar:** una bolsa de 250 no alcanza. Si el corazón no responde, puede hacer falta repetir la dosis de entrada. Guarda al menos 500.',
      '**El propofol no sirve.** Lleva grasa, pero sobre todo lleva un anestésico que en dosis altas frena el corazón. Ponlo escrito en la tarjeta: «propofol no es el antídoto».',
    ],
  },

  caso: {
    titulo: 'La taquicardia en medio de la crisis', objetivo: [3, 5],
    contexto: 'En Neiva, un hombre de 90 kilos tiene una crisis de hipertermia maligna. Ya cerraron el gas y recibió la primera dosis de dantroleno. El corazón sigue rápido y con latidos desordenados. Un médico que llega a ayudar pide verapamilo. Tú estás preparando los frascos de la segunda dosis y lo oyes.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Alisto el verapamilo sin comentar nada, porque bajar el pulso le da descanso al corazón.', correcta: false, retro: 'Con dantroleno, los bloqueadores de calcio como el verapamilo se han asociado con potasio muy alto y colapso [9].' },
      { texto: 'Digo en voz alta que no se juntan, y sigo con los frascos de la segunda dosis de dantroleno.', correcta: true, retro: 'Es una combinación que la ficha pide evitar. El corazón va rápido por la crisis, y lo que la frena es el dantroleno.' },
      { texto: 'Dejo de preparar dantroleno, porque la arritmia demuestra que el paciente no lo tolera.', correcta: false, retro: 'La arritmia es parte de la crisis. Parar el antídoto deja la estufa encendida.' },
      { texto: 'Propongo volver a abrir el sevoflurano un rato, para que esté más dormido y se calme.', correcta: false, retro: 'El sevoflurano es lo que desató la crisis. Se le mantiene dormido por la vena.' },
    ],
  },

  errores: [
    { error: 'Esperar a que el paciente esté caliente para pensar en hipertermia maligna.', correccion: 'El aviso temprano es el dióxido de carbono que sube aunque se ventile más. No hay una señal que sea exclusiva de esta crisis, así que se busca el conjunto [15].' },
    { error: 'Guardar una sola bolsa pequeña de emulsión lipídica.', correccion: 'Un adulto delgado puede necesitar casi 400 mililitros en los primeros veinte minutos. Una bolsa de 100 cubre solo la entrada.' },
    { error: 'Descartar la hipertermia maligna porque «ya lo habían anestesiado y no pasó nada».', correccion: 'En promedio hay tres anestesias previas antes de la primera crisis [3].' },
    { error: 'Olvidar el manitol que trae el dantroleno.', correccion: 'Cada frasco clásico lleva 3 gramos. Con nueve frascos van 27. Si además piden manitol para proteger el riñón, esos gramos se cuentan [9].' },
    { error: 'Dar de alta pronto porque el paciente «ya está bien».', correccion: 'Las dos pueden volver. Seis horas como mínimo si el anestésico local tocó el corazón [4], y entre dos y tres días en la hipertermia maligna.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es la mejor pista para saber qué caja llevar?', respuesta: 'El fármaco que acaba de recibir. Anestésico local: emulsión lipídica. Gas o succinilcolina con dióxido de carbono alto o rigidez: dantroleno.' },
    { objetivo: 2, pregunta: '¿Cómo ayuda la emulsión lipídica?', respuesta: 'Funciona como un bus: recoge el fármaco en el corazón y el cerebro y lo lleva a otros tejidos y al hígado. También ayuda al corazón a contraerse.' },
    { objetivo: 3, pregunta: '¿Qué fármacos desatan la hipertermia maligna?', respuesta: 'Los gases anestésicos, menos el óxido nitroso, y la succinilcolina. No la desatan el propofol, la ketamina ni los anestésicos locales.' },
    { objetivo: 4, pregunta: '¿Cuántos frascos de 20 mg necesita un hombre de 90 kilos para la primera dosis?', respuesta: '90 por 2,5 son 225 mg. Son doce frascos y 720 mililitros de agua estéril.' },
    { objetivo: 5, pregunta: '¿Qué se le dice a la familia de quien tuvo hipertermia maligna?', respuesta: 'Que se hereda, que los parientes deben avisar antes de cualquier anestesia y que sí los pueden operar, con otros fármacos.' },
  ],

  resumen: [
    'Mira la mesa antes que el monitor: el fármaco recién puesto dice qué emergencia es.',
    'Anestésico local en la sangre: aire, benzodiacepina y **emulsión lipídica al 20 %** [4].',
    'Hipertermia maligna: el dióxido de carbono sube primero. Se cierra el gas y se pone **dantroleno, 2,5 mg por kilo** [3].',
    'El dantroleno clásico viene en frascos de 20 mg y se disuelve con agua estéril, nunca con suero.',
    'Las dos cajas, las cuentas y las personas se preparan antes. La familia también se lleva su hoja.',
  ],

  referencias: [
    EPIDURAL, ILE25, ROSEN, ELBOG, FETTI, KUO, HOEGBERG, KNUIMAN, FDANTRO, TOYOTA, GLAHN,
    LARACH, RUFFERT, MILLER, HOPKINS,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'capacitación en farmacia hospitalaria', 'hipertermia maligna',
    'dantroleno', 'emulsión lipídica al 20 %', 'toxicidad sistémica por anestésicos locales', 'succinilcolina', 'sevoflurano', 'bupivacaína', 'caso clínico de farmacología',
  ],
};
