/**
 * Interacciones y reacciones adversas: AINE, potasio, litio y «triple amenaza». Unidad 5, clase 31.
 *
 * Los casos de Sinforoso Garnica y de la profesora Chavarro son ficticios, construidos para estudiar.
 *
 * Texto completo, al menos las partes citadas: Lapi 2013, Kunitsu 2022 y 2026, Harężlak 2022, Villa 2014, MacIntyre 2022
 * (PATH-BP), Nunes 2026 (ISBD), Pilarski 2026, Parfitt 2021, Rijal 2022, Ayach 2014, Yoshida 2025 y Hower 2026.
 * Solo el resumen: Calvo 2025, Ruschitzka 2017, Juurlink 2004, Bisogni 2016, Lim 2021, Watson 2022 y 2023,
 * Bennett 1997 y Chan 2025 (Cochrane).
 *
 * Las fuentes NO coinciden en tres puntos, y la clase lo dice:
 *   1. Triple amenaza: en Lapi 2013 la pareja no subió el riesgo y el trío sí. En Kunitsu 2026 el trío no fue peor que
 *      la pareja diurético más AINE.
 *   2. AINE y litio: Juurlink 2004 no halló más hospitalizaciones; Nunes 2026 y los casos publicados sí ven niveles más altos.
 *   3. Tiazidas y litio: Juurlink 2004 no las encontró; Bisogni 2016 incluye a algunos diuréticos entre los riesgos.
 */
import { lapi, calvo, kunitsu26, kunitsu22, harezlak, precision, villa, pathbp, topicos, decongestivos, nefritis, diasEnfermo, diasEvidencia, juurlink, bisogni, isbd, pilarski, parfitt, dialisis, nabumetona, ayach, bennett } from './fuentes.mjs';

export default {
  titulo: 'Interacciones y reacciones adversas relevantes: AINE, potasio, litio y la «triple amenaza»',
  estiloCitas: 'vancouver',
  duracion: '15 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. En la clase anterior el peligro estaba en un jarabe olvidado. Hoy está en algo que se compra sin fórmula y se carga en el bolsillo. Vamos a estudiar tres encuentros que pueden terminar en un hospital: el antiinflamatorio, el potasio y el litio. Ve con calma en las cifras, porque aquí un error hace daño. En cada una vas a saber qué haces tú y qué decide el equipo médico. Empezamos en una mina de esmeraldas de Boyacá.' },
  objetivo: 'Al terminar, vas a poder reconocer cuándo un antiinflamatorio, una fuente de potasio o un tratamiento con litio vuelven peligroso un antihipertensivo, y actuar a tiempo sin suspender nada por tu cuenta.',
  gancho: {
    titulo: 'El blíster del bolsillo',
    texto: 'Sinforoso Garnica busca esmeraldas en Muzo desde muchacho. Tiene 64 años y toma losartán e hidroclorotiazida. Entra despacio y se agarra del mostrador. Lleva dos días con diarrea. «Deme un suero y otra tira de estas», pide, y saca un blíster de **naproxeno** casi vacío. Lo compra hace diez días por un dolor de espalda. Le tomas la presión: 98 sobre 60. «Y casi no orino», agrega, como si fuera un detalle. ¿Le vendes la tira?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Personas de un servicio farmacéutico revisan y registran cajas de medicamentos en una mesa.',
      pie: 'El sistema conoce lo que entregó la farmacia. El blíster comprado en la tienda solo aparece si alguien pregunta.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/biopsia-rinon-nefritis-por-ibuprofeno.webp', ancho: 750, alto: 375,
      credito: { fuente: 'Yoshida N, Suzuki Y, Hitaka M, et al. Cureus. 2025;17(7):e87304, figura 3', url: 'https://doi.org/10.7759/cureus.87304', licencia: 'CC BY 4.0', cambios: 'sin cambios' },
      alt: 'Vista al microscopio de tejido del riñón teñido de rosado y morado, con muchas células de inflamación.',
      pie: 'Riñón de un hombre de 46 años que tomó ibuprofeno tres veces al día por una fiebre que no cedía. Las células moradas son inflamación. Es otra forma en que un AINE daña el riñón, menos común que la de esta clase [7].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/electro-ritmo-lento-por-litio-y-lisinopril.webp', ancho: 750, alto: 404,
      credito: { fuente: 'Rijal SS, Oke I, Shrestha B. Cureus. 2022;14(1):e21427, figura 1', url: 'https://doi.org/10.7759/cureus.21427', licencia: 'CC BY 3.0', cambios: 'sin cambios' },
      alt: 'Electrocardiograma con latidos lentos y separados por espacios desiguales.',
      pie: 'Corazón de una mujer de 37 años que tomaba litio y lisinopril, un IECA. Llegó con temblor y vómito, y con el riñón muy dañado. En pocas horas el litio subió de 2,0 a 3,7 y el pulso se le hizo lento. Necesitó diálisis de urgencia, y el ritmo volvió a la normalidad [21].',
    },
  ],
  activacion: [
    { pregunta: 'Cuando alguien te dice qué medicamentos toma, ¿suele nombrar los que compró sin fórmula?', respuesta: 'Pocas veces. En una revisión, una de cada cinco personas que los había comprado no lo contaba. Hay que preguntar por el dolor, no por la lista.' },
    { pregunta: 'Si un antiinflamatorio es de venta libre, ¿quiere decir que es seguro para todo el mundo?', respuesta: 'Quiere decir que se puede comprar sin fórmula. Lo seguro depende de con quién se encuentre adentro del cuerpo.' },
  ],
  objetivos: [
    'Explicar cómo se suman un AINE, un diurético y un IECA o ARA-II sobre el riñón.',
    'Reconocer las señales de daño renal agudo y decidir con qué prisa se remite.',
    'Decir qué le hacen a la presión el ibuprofeno, el naproxeno y el acetaminofén.',
    'Encontrar las fuentes escondidas de potasio en una persona con IECA o ARA-II.',
    'Anticipar una intoxicación por litio cuando cambia el tratamiento de la presión.',
  ],
  conceptos: [
    { icono: 'Pill', termino: 'AINE', definicion: 'Antiinflamatorio no esteroideo: ibuprofeno, naproxeno, diclofenaco y otros. Quitan el dolor y también aprietan el vaso por donde la sangre entra al filtro del riñón [1].' },
    { icono: 'AlertTriangle', termino: 'Triple amenaza', definicion: 'Un diurético, un IECA o ARA-II y un AINE al mismo tiempo. El nombre se propuso en Australia en el año 2000 [1].' },
    { icono: 'Droplets', termino: 'Daño renal agudo', definicion: 'El riñón pierde función en horas o días. Se define por la creatinina o por orinar muy poco [1].' },
    { icono: 'Gauge', termino: 'Margen estrecho', definicion: 'Cuando la cantidad que sirve y la que intoxica están muy cerca. El litio es el ejemplo de esta clase [2].' },
  ],
  mapa: {
    centro: 'Encuentros peligrosos',
    ramas: [
      { titulo: 'AINE', icono: 'Pill', nodos: ['Cierran la entrada', 'Suben la presión', 'Sin fórmula'] },
      { titulo: 'Triple', icono: 'AlertTriangle', nodos: ['Primeras semanas', 'Poca orina', 'Deshidratación'] },
      { titulo: 'Potasio', icono: 'Leaf', nodos: ['Sal de dieta', 'AINE', 'Suplementos'] },
      { titulo: 'Litio', icono: 'Gauge', nodos: ['Mide el nivel', 'Primer mes', 'Temblor y vómito'] },
    ],
  },
  secciones: [
    {
      titulo: 'No es la venta de una tira',
      parrafos: [
        'No se la vendes. Le ofreces una silla y haces cuatro preguntas. ¿Desde cuándo la diarrea? ¿Puede retener líquidos? ¿Cuándo orinó por última vez? ¿Qué más está tomando? Dos días. A medias. Anoche, un poquito y oscuro. Lo de la presión, «juicioso», y el naproxeno mañana y noche.',
        'Mira lo que se juntó en el mismo hombre. Un diurético que saca agua. Una diarrea que también. Un losartán. Y un antiinflamatorio. Está mareado, tiene la presión en 98 y casi no orina. Orinar muy poco durante horas ya es una señal de daño agudo del riñón [1]. **Eso es para urgencias, hoy.** No para un control de la otra semana.',
        'El naproxeno lo compró él, sin fórmula. Ese sí le pides que no lo tome más, por lo que está pasando. El losartán y la hidroclorotiazida son otra historia, porque son su tratamiento. No le dices que los deje. Lo mandas ya a donde un médico pueda decidirlo esta misma tarde, con un examen al frente.',
        'Le escribes una nota que cabe en la palma: los tres nombres, las dosis, las fechas, la diarrea, la presión y la última vez que orinó. Su sobrino lo lleva en la moto. Le pides que no lo deje solo.',
        'Con eso alcanza para el mostrador. Ahora vamos a entender qué le estaba pasando adentro.',
      ],
    },
    {
      titulo: 'Tres puntales del mismo socavón',
      parrafos: [
        'Un socavón se sostiene con maderos. Los llaman **puntales**. Si se afloja uno, los otros aguantan. Si se aflojan tres, no hay casco que sirva.',
        'El filtro del riñón también trabaja a presión, y se sostiene en tres apoyos. El primero es **el agua que llega**. El diurético la reduce, y la diarrea más. El segundo es **la entrada**: el riñón la abre con unas sustancias llamadas prostaglandinas, y el AINE no lo deja fabricarlas. El tercero es **la salida**: el riñón la aprieta para no perder presión, y el losartán se lo impide [1]. A Sinforoso le aflojaron los tres.',
        '¿Qué tan frecuente es? Pongamos los pies en la tierra. En casi medio millón de personas con antihipertensivos en el Reino Unido, el daño renal agudo ocurrió en unas siete de cada diez mil al año. Es poco. Con los tres juntos la frecuencia subió **cerca de un tercio**. En los primeros treinta días, subió un ochenta por ciento. Pasados tres meses ya no se notaba [3]. Una revisión de cinco estudios calculó el doble de riesgo, con certeza baja [4].',
        'Aquí las fuentes discuten, y conviene que lo sepas. En el estudio británico, dos medicamentos no subían el riesgo y tres sí [3]. En uno japonés de 2026, el daño venía sobre todo de **la pareja diurético y AINE**, y sumar el IECA o el ARA-II no lo empeoró. El peor diurético fue el de asa, como la furosemida [5]. La lección práctica no cambia. No esperes a contar tres para preguntar.',
        '¿Y cuándo aparece? Pronto. En los reportes de Japón, la mitad de los casos con el trío llegó **en los primeros ocho días** [6]. Un dolor de espalda dura más que eso.',
      ],
    },
    {
      titulo: 'Las señales y los números',
      parrafos: [
        'El riñón no duele cuando se cierra. Avisa de otra forma: menos orina, orina oscura, mareo, náuseas, hinchazón, cansancio raro. Por eso se pregunta «¿cuándo orinó?» con la misma naturalidad con que se pregunta por la fiebre.',
        'En el laboratorio, el daño agudo se reconoce con la guía KDIGO. La creatinina sube tres décimas en dos días, o más de la mitad en una semana. También cuenta orinar menos de medio mililitro por kilo cada hora, durante seis horas. Hay una trampa: la creatinina tarda **entre veinticuatro y treinta y seis horas** en subir [1]. Un examen casi normal el primer día no te deja tranquilo.',
        'Si el equipo médico decide que alguien necesita las tres cosas, hay una forma de cuidarlo. Creatinina y electrolitos antes de empezar. El AINE en la dosis más baja y por los días más cortos. Buena hidratación. Y peso, presión, creatinina y electrolitos dentro del primer mes, o antes si se siente mal [1].',
        'Queda el tema de los días de enfermedad. Un consenso de expertos recomienda **pausar por un tiempo** los IECA, los ARA-II, los diuréticos y los AINE cuando alguien se está deshidratando. Se retoman uno o dos días después de comer y beber normal [8]. Suena sensato. Pero nadie ha demostrado todavía que ese consejo evite daños [9]. Por eso no se improvisa. Se pregunta en una consulta tranquila, el médico lo deja por escrito, y dice a quién llamar.',
      ],
    },
    {
      titulo: '¿Y entonces qué tomo para el dolor?',
      parrafos: [
        'Es la pregunta justa, y «nada» no es una respuesta. El dolor existe.',
        'Empecemos por lo que hacen los AINE con la presión. En un ensayo con personas que tenían artritis y riesgo del corazón, cuatro meses de **ibuprofeno** subieron la sistólica casi cuatro puntos. El naproxeno, algo menos de dos, y el celecoxib no la movió [10]. Un equipo de Medellín revisó los estudios de personas que ya tomaban antihipertensivos. Los AINE les quitaban fuerza a los IECA, los ARA-II, los diuréticos y los betabloqueadores. Con los calcioantagonistas no se vio ese problema [11].',
        'Muchos pasan entonces al **acetaminofén**, y suele ser una opción más amable con el riñón. Tampoco es agua. En un ensayo con ciento diez personas hipertensas, cuatro gramos diarios durante dos semanas subieron la sistólica unos **cinco puntos** [12]. Es la dosis máxima, tomada todos los días. Una tableta suelta por un dolor de cabeza no es lo mismo. Si alguien la necesita a diario, su médico debe saberlo y hay que volver a medir la presión.',
        '¿Y las cremas? En personas mayores con otras enfermedades, el AINE en gel dio menos problemas de riñón y de potasio que el tomado. Menos no es cero: hubo más que en quienes no usaron ninguno [13]. Es una alternativa para conversar, no un permiso.',
        'Con los descongestionantes para la gripa pasa algo curioso. Todo el mundo dice que disparan la presión. Una revisión de Cochrane encontró un aumento de menos de un punto, y con una **certeza muy baja** [14]. No sabemos lo suficiente para dar tranquilidad. Si la presión no está controlada, se consulta antes.',
        'Fíjate en lo que haces tú. Preguntas dónde duele, desde cuándo y qué ha tomado. Cuentas lo que se sabe. La elección la hace quien lo trata, y un dolor de diez días ya merece una consulta.',
      ],
    },
    {
      titulo: 'El litio no perdona descuidos',
      parrafos: [
        'La misma semana, en Nobsa, entra la profesora Chavarro. Enseña danza, tiene 60 años y un trastorno bipolar **estable hace doce** gracias al litio. Trae una fórmula nueva para la presión: enalapril con hidroclorotiazida. «¿Se la puedo dejar encargada?».',
        'El litio trabaja en una franja angosta. En el Reino Unido se busca entre 0,6 y 0,8 milimoles por litro para la mayoría, y desde 1,4 ya se habla de rango tóxico [2]. En personas mayores se buscan valores más bajos: hay síntomas desde 0,8 y casos claros desde 1,2 [16]. Sale por el riñón, y el riñón lo confunde con el sodio. Si falta agua o falta sal, lo guarda [17].',
        'Ahí se cruza con el tratamiento de la presión. Un IECA subió el nivel de litio **cerca de un tercio** en un grupo pequeño de veinte personas [18]. En Canadá siguieron a más de diez mil personas mayores con litio. Las hospitalizaciones por intoxicación fueron siete veces más frecuentes en el mes que seguía a empezar un IECA. Con un diurético de asa, cinco veces [19].',
        'En ese estudio, ni las tiazidas ni los AINE alcanzaron a mostrar más riesgo [19]. Otros datos sí preocupan. Una revisión internacional de 2026 encontró que los AINE subían el nivel [16]. Hay un caso reciente de una mujer con siete años de estabilidad que llegó confundida, con temblor y caídas. Le habían aumentado el litio y un antiinflamatorio a la vez, y su riñón funcionaba bien [15]. Así que con las tiazidas y los AINE tampoco te confías.',
        'Entonces, ¿qué haces con la fórmula? **No la entregas todavía y llamas.** Le dices al médico que toma litio, cuándo fue su último nivel y cuánto dio. Él decide si escoge otra familia, o si sigue con esta, ajusta el litio y programa el examen. Lo que no puede pasar es que nadie lo mida. Medir el nivel después de empezar un diurético, un IECA o un ARA-II es **obligatorio** para quienes han revisado el tema [20]. Y también al retirarlos, porque el nivel se mueve de vuelta [18].',
        'A ella le dejas las señales en letra grande: temblor nuevo, vómito, diarrea, marcha insegura, confusión. Con cualquiera, urgencias. Y una advertencia que casi nadie da. **Que no quite la sal de golpe** por lo que leyó sobre la presión, porque el litio sube [17].',
      ],
    },
    {
      titulo: 'Volver a apuntalar',
      parrafos: [
        'Sinforoso pasó tres noches en el hospital. Llegó con la creatinina en 2,3; en mayo la tenía en 1,0. El potasio estaba en 5,8. Le pusieron líquidos, y allá decidieron qué se pausaba y cuándo volvía cada medicamento.',
        'El potasio alto no fue casualidad. Con el losartán ya salía menos. El naproxeno le cerró otro poco la puerta, y el riñón estaba a media marcha. En Singapur siguieron un mes a personas mayores que habían tomado un AINE. El daño del riñón o el potasio alto fueron **una vez y media** más frecuentes que en quienes no lo tomaron [13]. A eso se le puede sumar la sal de dieta, un jarabe viejo o un antibiótico que pocos sospechan. El **trimetoprim** también frena la salida del potasio [22]. Si viene en la fórmula de alguien con losartán, llamas antes de entregar.',
        'A las dos semanas vuelve con la creatinina en 1,1 y una hoja de su médico. Dice qué hacer si le da diarrea otra vez, qué se pausa, cuándo se retoma y a qué teléfono llama. Para la espalda está en terapia física y tiene un analgésico formulado, con fecha de terminar.',
        'Tú agregas lo tuyo. En su perfil queda escrito: «Daño renal agudo con naproxeno. **No AINE sin consultar**». Y en la caja del losartán, con letra que él sí lee: «Si me duele algo, pregunto primero».',
        'Saca del bolsillo una piedrita verde, opaca, que no vale mucho. «Es de las que uno guarda para acordarse», dice. La pone encima de la nota y las dos se van en el mismo bolsillo donde antes estaba el blíster.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Cómo se cae la presión del filtro',
      alt: 'Tres apoyos del riñón que se aflojan: el diurético reduce el agua, el AINE cierra la entrada y el IECA o ARA-II abre la salida.',
      origen: 'El riñón necesita presión para filtrar',
      nodos: [
        { icono: 'Droplets', titulo: 'Agua que llega', efecto: 'La baja el diurético', texto: 'La diarrea, el vómito y el calor la bajan más.', tono: 'alerta' },
        { icono: 'Lock', titulo: 'Vaso de entrada', efecto: 'Lo cierra el AINE', texto: 'Sin prostaglandinas no puede abrirse.', tono: 'alto' },
        { icono: 'Route', titulo: 'Vaso de salida', efecto: 'Lo abre el IECA o ARA-II', texto: 'Se va la presión que quedaba.', tono: 'alerta' },
      ],
      resultado: 'El filtro se queda sin presión. Orina menos, sube la creatinina y se guarda el potasio.',
      fuente: 'Elaborado con la referencia [1].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'El peligro está al comienzo',
      alt: 'Barras del riesgo de daño renal agudo con la triple combinación: 1,31 veces en general, 1,82 en los primeros 30 días y 1,01 después de 90 días.',
      eje: 'Veces el riesgo, comparado con no usar el AINE',
      barras: [
        { etiqueta: 'Primeros 30 días', valor: 1.82, rotulo: '1,82', tono: 'alto' },
        { etiqueta: 'Todo el tiempo', valor: 1.31, rotulo: '1,31', tono: 'alerta' },
        { etiqueta: 'Después de 90 días', valor: 1.01, rotulo: '1,01', tono: 'normal' },
      ],
      nota: 'El 1 significa igual riesgo. Quien aguanta los primeros meses puede ser, justamente, quien mejor lo tolera.',
      fuente: 'Referencia [3].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Me pide algo para el dolor',
      alt: 'Flujo para atender a una persona con antihipertensivos que pide un antiinflamatorio en la farmacia.',
      preguntas: [
        { pregunta: '¿Orina poco, está deshidratada, confundida o muy mareada?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias, con la lista de lo que toma. No le vendas un AINE.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira la lista.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Toma un diurético, un IECA, un ARA-II o litio?', respuestas: [
          { cuando: 'Sí', hacer: 'No se agrega un AINE sin que su médico lo sepa. Llama tú.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta por el riñón, el estómago y el corazón.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Enfermedad del riñón, úlcera, infarto, insuficiencia cardíaca o embarazo?', respuestas: [
          { cuando: 'Sí', hacer: 'Consulta médica antes.', tono: 'alto' },
          { cuando: 'No', hacer: 'Orienta sobre dosis y pocos días. Si el dolor sigue, que consulte.', tono: 'alerta' },
        ] },
      ],
      nota: 'Es una guía de esta clase para decidir a quién se remite. No reemplaza la valoración médica.',
      fuente: 'Elaborado con las referencias [1,11,15].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Quién hace qué',
      alt: 'Tabla con cuatro interacciones: qué puede pasar, qué hace farmacia y qué decide el equipo médico.',
      columnas: ['Encuentro', 'Puede pasar', 'Farmacia', 'Equipo médico'],
      filas: [
        ['AINE con diurético, IECA o ARA-II', 'Daño renal, presión alta', 'Preguntar, no vender, avisar', 'Escoge el analgésico y los exámenes'],
        ['Potasio con IECA o ARA-II', 'Pulso lento, debilidad', 'Buscar sal, jarabe y AINE', 'Retira la fuente y mide'],
        ['Litio con IECA o ARA-II', 'Intoxicación', 'No entregar y llamar', 'Cambia de familia o ajusta y mide'],
        ['Litio con diurético o AINE', 'Nivel más alto', 'Llamar, enseñar las señales', 'Mide el nivel'],
      ],
      fuente: 'Referencias [1,11,16,18,19,20].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Litio: señales que no esperan',
      texto: 'Temblor que antes no tenía, vómito, diarrea, marcha de borracho, confusión o mucho sueño. **Va a urgencias con el frasco**, aunque el último nivel haya salido bien. Y se dice a qué hora tomó la última dosis.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer toma solo furosemida y amlodipino. Pide ibuprofeno para la rodilla. ¿Te preocupa, si no son tres?',
      opciones: [
        { texto: 'No, porque sin un IECA o un ARA-II no existe la triple amenaza', correcta: false, retro: 'El nombre no aplica, y el riesgo sí. La pareja diurético y AINE fue la peor en el estudio japonés, y más con furosemida.' },
        { texto: 'Sí, porque un diurético de asa con un AINE ya puede dañar el riñón', correcta: true, retro: 'Eso es. No esperes a contar tres. Avisas a su médico y le preguntas por la orina y la hinchazón.' },
        { texto: 'Solo si lleva tomándolo más de tres meses seguidos', correcta: false, retro: 'Es al revés. El riesgo se concentró en los primeros días y semanas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Vómito hace un día, toma enalapril, clortalidona y diclofenaco, y orina muy poco. La creatinina de esta mañana salió casi normal. ¿Qué haces?',
      opciones: [
        { texto: 'Lo remites hoy, porque la creatinina tarda en subir', correcta: true, retro: 'Puede tardar de 24 a 36 horas. Hoy te hablan la orina, el vómito y la lista, no el número.' },
        { texto: 'Lo tranquilizas, porque el examen descarta el daño', correcta: false, retro: 'Lo descartaría si el daño fuera de ayer. Hoy el examen puede estar atrasado.' },
        { texto: 'Le pides repetir el examen dentro de dos semanas', correcta: false, retro: 'En dos semanas el riñón pudo haberse recuperado o haberse perdido. No es un plazo para esto.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Alguien toma litio y enalapril hace dos años, con niveles estables. Le van a cambiar el enalapril por amlodipino. ¿Qué recuerdas?',
      opciones: [
        { texto: 'Que ya no hace falta medir el litio, porque se fue el peligro', correcta: false, retro: 'El peligro cambió de lado. Sin el enalapril, el litio puede bajar y la persona puede recaer.' },
        { texto: 'Que el amlodipino sube el litio igual que el enalapril', correcta: false, retro: 'No es lo que muestran los estudios. El problema son los medicamentos que cambian lo que hace el riñón.' },
        { texto: 'Que el nivel también se mide al retirarlo, porque puede bajar', correcta: true, retro: 'Correcto. El nivel se mide cada vez que algo entra y cada vez que algo sale.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Lee la ficha con otros ojos',
      texto: 'Abre la ficha del naproxeno y busca con qué antihipertensivos choca. Compárala con lo que acabas de leer sobre los ARA-II.',
      boton: 'Ver el naproxeno', ruta: '/vademecum/naproxeno',
    },
    {
      titulo: 'Un riñón que ya viene golpeado',
      texto: 'Resuelve el caso de enfermedad renal crónica. Pregúntate qué cambiaría si esa persona comprara un antiinflamatorio mañana.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/enfermedad-renal-cronica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Un nivel que cambió en tres semanas',
    enunciado: 'Un relojero de 58 años toma litio. En octubre su nivel era de 0,70. En noviembre empezó ramipril. Tres semanas después tiene temblor en las manos y dos días de náuseas. El nivel de hoy es 1,05. El laboratorio lo reporta «dentro del rango de 0,6 a 1,2».',
    pasos: [
      { titulo: 'Compara con él mismo', accion: '1,05 menos 0,70 son 0,35. Entre 0,70, es un aumento del 50 %.', porque: 'El rango del laboratorio es para todos. La línea de base es la suya.' },
      { titulo: 'Busca qué cambió', accion: 'Entró un IECA hace tres semanas.', porque: 'El primer mes es el de mayor riesgo. En un estudio pequeño el nivel subió cerca de un tercio [18]. En él subió más.' },
      { titulo: 'Mira a la persona', accion: 'Temblor y náuseas nuevos.', porque: 'Son señales de toxicidad. Un nivel dentro del rango no las borra.' },
      { titulo: 'Decide la prisa', accion: 'Atención médica hoy, antes de la próxima dosis, con las fechas y los dos niveles.', porque: 'Suspender el litio por cuenta propia puede causar una recaída. La decisión se toma hoy, y la toma el equipo.' },
    ],
    conclusion: '«Dentro del rango» no siempre es «dentro de lo suyo».',
  },
  practica: {
    titulo: 'El cargador de Chimichagua', objetivo: [1, 3, 4],
    enunciado: 'En Chimichagua, a la orilla de la ciénaga, un hombre de 70 años descarga canoas. Toma enalapril, indapamida y amlodipino. Le duele el hombro hace cuatro días y una vecina le regaló diclofenaco. Usa «sal light» en las comidas. No tiene diarrea y orina bien. Marca 154 sobre 88; hace un mes estaba en 134 sobre 80.',
    preguntas: [
      '¿Qué encuentros peligrosos hay en esta historia?',
      '¿Por qué pudo subir la presión?',
      '¿Es para urgencias? Escribe qué le dices a él y qué le escribes a su médico.',
    ],
    pistas: [
      'Hay tres medicamentos que juntos tienen nombre, y un producto de cocina.',
      'Cuatro días de algo nuevo.',
      'Busca las señales de daño renal antes de decidir la prisa.',
    ],
    solucion: [
      'El trío: enalapril, indapamida y diclofenaco. Y dos cosas que suben el potasio al lado del enalapril: la sal, que hay que revisar si trae cloruro de potasio, y el mismo diclofenaco.',
      'El diclofenaco puede subirla y quitarle fuerza al enalapril y a la indapamida. También hay dolor, que la sube. El amlodipino es el que menos se afecta.',
      'No hay señales de urgencia, y sí hay que actuar hoy. A él: que no siga con el diclofenaco regalado ni con la sal hasta hablar con su médico, que tome agua mientras trabaja y que vaya a urgencias si orina poco, vomita o se siente muy débil.',
      'Al médico: «Tomó diclofenaco cuatro días con enalapril e indapamida. Usa sal con potasio. Presión de 154 sobre 88, antes 134 sobre 80. Orina bien. ¿Pedimos creatinina y potasio? ¿Qué le dejamos para el hombro?». El enalapril y la indapamida los sigue tomando mientras él contesta.',
    ],
  },
  caso: {
    titulo: 'La gripa de la profesora', objetivo: [5, 2],
    contexto: 'La médica de la profesora Chavarro le dejó amlodipino y siguió con el litio igual. Un mes después llama su hija. La profesora tiene gripa, vómito desde ayer y no come. Hoy camina «como si estuviera en un barco» y le tiemblan las manos. En la casa hay ibuprofeno.',
    pregunta: '¿Qué le dices a la hija?',
    opciones: [
      { texto: 'Que le dé ibuprofeno para la gripa y mucha agua, y llame mañana', correcta: false, retro: 'El ibuprofeno puede subir más el litio. Y con esa marcha y ese temblor, mañana es tarde.' },
      { texto: 'Que la lleve a urgencias ya y avise que toma litio', correcta: true, retro: 'Sí. El vómito la secó, el riñón guardó litio y ella tiene señales de intoxicación. El amlodipino no la protegía de una deshidratación.' },
      { texto: 'Que suspenda el litio unos días hasta que se le pase', correcta: false, retro: 'No basta con suspenderlo en la casa. Ya tiene síntomas, hay que medir el nivel y vigilar el corazón y el riñón.' },
    ],
  },
  errores: [
    { error: 'Preguntar «¿qué medicamentos toma?» y quedarse con esa lista.', correccion: 'Pregunta qué usa para el dolor, la gripa y el estómago. Los AINE se compran sin fórmula [1].' },
    { error: 'Contar hasta tres antes de preocuparse.', correccion: 'Un diurético con un AINE ya puede dañar el riñón, sobre todo la furosemida [5].' },
    { error: 'Decirle a la persona deshidratada que deje sus antihipertensivos y se quede en casa.', correccion: 'La pausa puede ser correcta, y la decide un médico ese día. Los expertos la recomiendan, con poca evidencia detrás [8,9].' },
    { error: 'Quedarse tranquilo porque el litio está «en rango».', correccion: 'Compara con el nivel anterior y mira los síntomas. En personas mayores hay efectos desde 0,8 [16].' },
    { error: 'Pensar que el acetaminofén diario no toca la presión.', correccion: 'Con cuatro gramos al día subió unos cinco puntos en dos semanas [12]. Si es diario, se avisa y se mide.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra los tres apoyos del riñón y quién afloja cada uno.', respuesta: 'El agua que llega, el diurético. La entrada, el AINE. La salida, el IECA o el ARA-II.' },
    { objetivo: 2, pregunta: '¿Qué preguntas haces para sospechar un daño renal agudo en el mostrador?', respuesta: 'Cuándo orinó y cuánto, si hay vómito o diarrea, si está mareado y qué ha tomado para el dolor.' },
    { objetivo: 3, pregunta: 'Ordena de más a menos lo que subieron la presión en los estudios: naproxeno, celecoxib, ibuprofeno.', respuesta: 'Ibuprofeno, casi cuatro puntos. Naproxeno, algo menos de dos. Celecoxib, prácticamente nada.' },
    { objetivo: 4, pregunta: 'Da tres fuentes de potasio que no salen en la fórmula.', respuesta: 'La sal de dieta, un jarabe o suplemento viejo y los AINE, que no traen potasio pero hacen que se quede.' },
    { objetivo: 5, pregunta: '¿En qué momentos se mide el litio en alguien con hipertensión?', respuesta: 'Al empezar, cambiar o retirar un diurético, un IECA o un ARA-II, cuando hay vómito o diarrea, y si aparece temblor o confusión.' },
  ],
  resumen: [
    'Diurético, IECA o ARA-II, y AINE: tres puntales que se aflojan. Con dos ya hay que preguntar.',
    'El riesgo es mayor en las primeras semanas. La señal es la orina, no el dolor.',
    'El AINE sube la presión y le quita fuerza al tratamiento. El acetaminofén a diario también cuenta.',
    'Con litio, ningún antihipertensivo nuevo se entrega sin llamar.',
    'Tú preguntas, no vendes, avisas y remites. La pausa y el cambio los decide el equipo médico.',
  ],
  referencias: [harezlak, parfitt, lapi, calvo, kunitsu26, kunitsu22, nefritis, diasEnfermo, diasEvidencia, precision, villa, pathbp, topicos, decongestivos, nabumetona, isbd, bennett, pilarski, juurlink, bisogni, dialisis, ayach],
  keywords: ['triple amenaza', 'triple whammy', 'AINE e hipertensión', 'ibuprofeno y presión arterial', 'naproxeno y losartán', 'litio y enalapril', 'intoxicación por litio', 'hiperpotasemia', 'daño renal agudo', 'acetaminofén y presión', 'interacciones de antihipertensivos'],
};
