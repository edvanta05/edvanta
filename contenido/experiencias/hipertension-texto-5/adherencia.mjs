/**
 * Adherencia al tratamiento antihipertensivo. Unidad 5, clase 28.
 *
 * El caso de Baldomero Ospitia es ficticio, construido para estudiar.
 *
 * Texto completo: Mackenzie 2022 (TIME), Bermon 2021 (TXT2HEART Colombia), Pathak 2022, Frias 2017 e Inoue 2026.
 * Solo el resumen: Burnier 2025, Burnier y Egan 2019, Perera 2026, Lane 2022, Poulter 2020, Parati 2021,
 * Choudhry 2018, Redfern 2024, Hedegaard 2016, Parra 2021 y Guzmán-Tordecilla 2020.
 *
 * Pathak 2022 es el informe de un simposio pagado por un laboratorio. De ahí se toma un solo dato, que no habla de ningún producto.
 */
import { burnier25, burnierEgan, pathak, poulter, perera, lane, guzman, spc, time, stic, txt2heart, sms, hedegaard, parra, blister, sensor, awdishu } from './fuentes.mjs';

export default {
  titulo: 'Adherencia al tratamiento antihipertensivo: medición, barreras e intervenciones',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Hipertensión Arterial. En la clase pasada encontramos a alguien que no reclamaba sus cajas. Hoy viene un caso más difícil: las reclama todas, cumplido, y la presión no baja. Vamos a aprender a preguntar sin que la persona se defienda, a medir la adherencia sin creerle de más a ningún método y a buscar la razón antes que el remedio. Nos acompaña un hombre que arregla acordeones en La Guajira y que sabe de cosas que se quedan mudas.' },
  objetivo: 'Al terminar, vas a poder averiguar si una persona se toma sus antihipertensivos, descubrir qué se lo impide y escoger una ayuda que responda a esa razón.',
  gancho: {
    titulo: 'Las tres cajas completas',
    texto: 'Baldomero Ospitia tiene 55 años y arregla acordeones en Villanueva, La Guajira. Lo buscan de tres departamentos. Toma valsartán, amlodipino e hidroclorotiazida, y reclama las tres cajas cada mes sin fallar. Hoy marca **166 sobre 98**. Trae una remisión en la mano: «hipertensión resistente, valorar cuarto medicamento». Le preguntas si se toma las tabletas. «Claro», contesta, y se mira las manos. ¿Le crees, no le crees, o cambias la pregunta?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos mujeres de una misma familia conversan en la sala de su casa, con un pastillero sobre la mesa.',
      pie: 'Las tabletas se toman en la casa, entre conversaciones, afanes y visitas. Ahí es donde un plan funciona o se cae.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/pastillas-y-sensor-ingerible.webp', ancho: 736, alto: 338,
      credito: { fuente: 'Frias J, Virdi N, Raja P, et al. J Med Internet Res. 2017;19(7):e246, figura 1', url: 'https://doi.org/10.2196/jmir.7833', licencia: 'CC BY 4.0', cambios: 'recorte del original' },
      alt: 'Cápsulas y tabletas junto a un sensor diminuto. Debajo, dibujos de un parche, una tableta digital, un servidor y una pantalla unidos por flechas.',
      pie: 'Un sensor que se traga con la tableta. Un parche lo detecta y envía el dato al teléfono y al equipo de salud. En un estudio pequeño, a las cuatro semanas la sistólica bajó 22 puntos con él y 13 sin él [8]. El equipo también ajustó más el tratamiento en ese grupo, así que no todo se debe al aparato.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/tomografia-blister-tragado.webp', ancho: 785, alto: 590,
      credito: { fuente: 'Inoue T, Kobayashi H. Cureus. 2026;18(8):e114270, figura 1', url: 'https://doi.org/10.7759/cureus.114270', licencia: 'CC BY 4.0', cambios: 'recorte del original' },
      alt: 'Corte de tomografía del abdomen con un objeto pequeño y brillante dentro del intestino.',
      pie: 'Una mujer de más de noventa años, con demencia, cortaba el empaque con tijeras para separar cada tableta. Se tragó un pedazo con todo y plástico, y le perforó el intestino [16]. Si armas un pastillero, la tableta va sin empaque o con el blíster entero.',
    },
  ],
  activacion: [
    { pregunta: 'Piensa en el último antibiótico que te formularon. ¿Terminaste todas las dosis a la hora indicada?', respuesta: 'Casi nadie contesta que sí sin dudar. Y eran siete días. Baldomero lleva seis años, por algo que no siente.' },
    { pregunta: 'Si alguien reclama todas sus cajas a tiempo, ¿puedes afirmar que se las toma?', respuesta: 'No. Sabes que las tiene. Entre tenerlas y tomarlas hay un trecho, y en ese trecho ocurre esta clase.' },
  ],
  objetivos: [
    'Preguntar por las tomas de una forma que permita decir la verdad.',
    'Reconocer si la persona no empezó, toma a medias o abandonó.',
    'Comparar los métodos para medir la adherencia y decir qué deja por fuera cada uno.',
    'Identificar la barrera principal y proponer una ayuda que le corresponda.',
    'Explicar por qué se revisa la adherencia antes de agregar otro medicamento.',
  ],
  conceptos: [
    { icono: 'CheckCircle2', termino: 'Adherencia', definicion: 'Qué tanto coincide lo que la persona toma con lo que acordó con su equipo. Tiene tres momentos: empezar, tomar como se indicó y continuar [1].' },
    { icono: 'Flag', termino: 'Resistencia aparente', definicion: 'Presión alta con tres o más medicamentos, sin haber descartado que las dosis no se toman o que la medida esté mal hecha [2].' },
    { icono: 'FlaskConical', termino: 'Prueba química', definicion: 'Examen de sangre u orina que busca si el medicamento está en el cuerpo. Se hace con permiso de la persona [3].' },
    { icono: 'Puzzle', termino: 'Barrera', definicion: 'Lo que se atraviesa entre la persona y su tableta. Puede ser plata, miedo, horario, molestias u olvido.' },
  ],
  mapa: {
    centro: 'Adherencia',
    ramas: [
      { titulo: 'Preguntar', icono: 'Search', nodos: ['Sin juzgar', 'El día de ayer', 'Dejar hablar'] },
      { titulo: 'Tres momentos', icono: 'Repeat', nodos: ['No empezó', 'Toma a medias', 'Abandonó'] },
      { titulo: 'Medir', icono: 'Ruler', nodos: ['Relato', 'Entregas', 'Sensores', 'Prueba química'] },
      { titulo: 'Por qué se calla', icono: 'Puzzle', nodos: ['Conseguir', 'Querer', 'Poder'] },
      { titulo: 'El arreglo', icono: 'Shuffle', nodos: ['Una sola tableta', 'Hora cómoda', 'Conversación'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una pregunta que se contesta sola',
      parrafos: [
        '«¿Se las toma?» solo tiene una respuesta educada. Baldomero la dio. Quien contesta que no se expone a un regaño, y nadie viene a la farmacia por un regaño.',
        'No es cosa de él. En cinco países de Europa les preguntaron a más de dos mil seiscientas personas con tratamiento para la presión. Seis de cada diez aseguraron que su adherencia era **perfecta**. Y cuando fallaban, solo trece de cada cien se lo contaban a su médico siempre o casi siempre [4].',
        'Así que cambias la pregunta. No le pides un juicio, le pides un relato. «Don Baldomero, cuénteme el día de ayer desde que se levantó. ¿En qué momento se cruzó con las tabletas?». Contar un día es fácil. Nadie siente que lo están examinando.',
        'Él se rasca la barba. «Me levanté, hice café, arreglé la moto… Ayer no me tocaban». ¿Cómo así que no le tocaban? «Me tocan hoy. Un día sí y otro no». Se calla de golpe, como quien habló de más.',
        'No lo corrijas todavía. Ya tienes algo enorme: reclama treinta de cada caja y toma quince. La presión no está resistiendo nada. **Está recibiendo la mitad del tratamiento.** Falta lo más importante, que es dónde está la otra mitad.',
      ],
    },
    {
      titulo: 'Tres momentos para quedarse por fuera',
      parrafos: [
        'Quienes estudian este tema dividen la adherencia en tres partes [1]. Sirven porque cada una se arregla distinto.',
        'La primera es **empezar**. Hay gente que sale con la fórmula y nunca la reclama. En una encuesta de Estados Unidos le pasó a entre veinte y treinta de cada cien fórmulas nuevas [5]. Es un dato de otro país, con otro sistema de salud. En el tuyo no lo sabes hasta que cruzas la lista de lo formulado con la de lo entregado.',
        'La segunda es **tomarlo como se indicó**. Aquí vive Baldomero. También quien parte la tableta para que rinda, o quien toma una dosis doble cuando se siente «alterado».',
        'La tercera es **continuar**. Es la persona que lo hizo bien ocho meses, se sintió curada y dejó de venir.',
        'La farmacia puede ver la primera y la tercera sin preguntar nada, porque dejan una bolsa sin dueño. La segunda no deja rastro. Hay que conversarla.',
      ],
    },
    {
      titulo: 'Ningún método ve la casa por dentro',
      parrafos: [
        '¿Y si la persona no cuenta nada? Hay otras formas de medir. Ninguna es perfecta, y quienes las comparan reconocen que no existe un patrón de oro para el día a día [6].',
        '**Las entregas** te dicen qué salió de la farmacia. Con Baldomero habrían dado cien sobre cien. **Contar tabletas** ayuda, aunque basta con botar unas para quedar bien. **Los cuestionarios** son rápidos; en un hospital de Dinamarca sirvieron poco para descubrir a quien fallaba [7]. **Los sensores** registran cada apertura del frasco o cada tableta que llega al estómago, y cuestan bastante.',
        'La más directa es la **prueba química**. Una muestra de sangre u orina muestra si el medicamento está. Un grupo de expertos la recomienda cuando la hipertensión parece resistente. También cuando se agregó un segundo medicamento y la sistólica bajó menos de diez puntos. Piden dos cosas más: el permiso de la persona, y sentarse a hablar del resultado con ella [3]. No es una prueba para atrapar a nadie.',
        '¿Por qué tanto interés en la resistente? Porque al hacer esas pruebas, entre **veinticinco y ochenta de cada cien** personas no estaban tomando todo lo formulado. A una parte no le encontraron nada en la sangre. Y ni el equipo ni la propia persona lo habían sospechado bien [2].',
        'Por eso, antes del cuarto medicamento va esta conversación. La decisión es de medicina. El dato puede ser tuyo.',
      ],
    },
    {
      titulo: 'Aire, manos y lengüeta',
      parrafos: [
        'Le cuentas a Baldomero que muchas personas dejan sus tabletas y que no es fácil saber por qué. Se le prende el oficio.',
        '«A mí me traen acordeones mudos», dice, «y todos quieren que les cambie los pitos. Casi nunca toca. Para que suene hacen falta tres cosas. Que le entre **aire** al fuelle. Que alguien quiera **tocarlo**. Y que la **lengüeta** esté libre y no pegada. Uno busca cuál falta. Si cambia la pieza que no es, daña el acordeón y sigue mudo».',
        'Tómale la palabra. El aire es **conseguir** el medicamento. Hay autorización, plata, transporte y existencias. Las manos son **querer** tomarlo. Ahí están el miedo a los efectos, lo que dijo un primo, la idea de que solo hace falta cuando duele la cabeza. La lengüeta es **poder** hacerlo en la vida real: los turnos, cuatro horarios, la memoria, unas manos con artrosis que no abren el frasco.',
        'En América Latina los estudios encuentran sobre todo tres obstáculos: las molestias que causan los medicamentos, las pautas complicadas y el olvido [9]. En la encuesta europea pesaron además la depresión, el estrés, los problemas familiares y **haber oído cosas malas sobre las tabletas** [4]. Fíjate en que varias no se resuelven con una alarma.',
        '«Entonces, ¿a usted qué le falta?», le preguntas. Baja la voz. En marzo su hermano Abel perdió el trabajo y quedó sin afiliación. También sufre de la presión. Desde entonces comparten las cajas: un día uno, un día el otro. «Yo no iba a dejar a mi hermano sin nada», dice. Faltaba aire, y ni siquiera era en su acordeón.',
      ],
    },
    {
      titulo: 'Arreglar la pieza que es',
      parrafos: [
        'Ahora sí tiene sentido hablar de soluciones. Unas tienen mejor respaldo que otras.',
        '**Juntar los medicamentos en una sola tableta** es de lo más sólido. De veintitrés estudios que midieron adherencia, dieciocho la encontraron mejor con la combinación. La sistólica quedó unos cuatro puntos más baja a las doce semanas [10]. La formula el médico. Tú puedes contarle que existe y que la persona toma tres por separado.',
        '**Escoger una hora cómoda** también ayuda, y durante años se creyó que la noche protegía más. En el Reino Unido siguieron cinco años a más de veintiún mil personas. Unas tomaban su tratamiento en la mañana y otras en la noche. Tuvieron **los mismos** infartos, derrames y muertes cardiovasculares. La conclusión fue simple: que cada quien lo tome a la hora que mejor le funcione [11].',
        '**Conversar con tiempo** funciona y cuesta. En el hospital danés, los farmacéuticos dedicaron más de dos horas por persona, entre la revisión, la entrevista y las llamadas [7]. En otro ensayo, la enseñanza individual de enfermería subió un poco la adherencia y bajó la sistólica casi cuatro puntos en seis meses [12].',
        '**Los mensajes de texto** suenan modernos y prometen más de lo que cumplen. En Colombia se probaron con novecientas treinta personas que ya habían tenido un evento cardiovascular. Al año no cambiaron ni la adherencia ni la presión [13]. Una revisión de Cochrane tampoco encontró certeza [14]. Un recordatorio le sirve a quien olvida. A Baldomero le habría sonado el teléfono, y a la mañana siguiente le habría dado las tabletas a Abel.',
        'Y un dato para mantener los pies en la tierra. En Estados Unidos, un programa por teléfono con farmacéuticos logró que la gente tomara mejor sus medicamentos. El control de las enfermedades no mejoró de forma clara [15]. **Tomar más tabletas es el medio.** Lo que cuentas como resultado es la presión.',
      ],
    },
    {
      titulo: 'Volvió a sonar',
      parrafos: [
        'Lo primero que le dices es que lo hizo por cariño, porque es verdad. Después viene lo otro. Con medio tratamiento ninguno de los dos está protegido. Y Abel toma tres medicamentos que nadie le formuló, sin que le hayan medido el potasio ni mirado los riñones.',
        '«Yo le dije a la doctora que sí me las tomaba. ¿Ahora cómo le digo que no?». Le ofreces escribir la nota entre los dos, con su permiso y sin culpas. **«Toma el tratamiento día por medio. Lo comparte con su hermano, que está sin afiliación. Pide ayuda para él. ¿Se puede revisar esto antes del cuarto medicamento?»**. Para Abel llamas a trabajo social del centro de salud. Consigues una consulta el jueves.',
        'La médica guardó la remisión en el cajón. Le pidió a Baldomero volver a la toma diaria, con creatinina y potasio a las tres semanas, como quien empieza [17]. También avisó que podía marearse los primeros días. Eso se te habría pasado si lo tratas como un simple olvido.',
        'A las cinco semanas marca 138 sobre 84. Le falta un poco para la meta, y ahora se sabe sobre qué se está ajustando. El cuarto medicamento no hizo falta.',
        'Abel salió con su propia fórmula, que resultó distinta. Un solo medicamento y otra dosis. Cuando se lo cuentas, Baldomero saca del bolsillo dos lengüetas de acero y las pone en el mostrador. «Vea que se parecen», dice. «Pero cada una da su nota».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Dónde se pierde una tableta',
      alt: 'Tres momentos de la adherencia: empezar, tomar como se indicó y continuar, con la señal que deja cada uno.',
      origen: 'Sale la fórmula del consultorio',
      nodos: [
        { icono: 'Package', titulo: 'Empezar', efecto: 'Señal: nunca reclamó', texto: 'Compara lo formulado con lo entregado.', tono: 'alerta' },
        { icono: 'CalendarClock', titulo: 'Tomar como se indicó', efecto: 'No deja señal', texto: 'Las cajas salen a tiempo. Solo se sabe conversando o midiendo.', tono: 'alto' },
        { icono: 'Repeat', titulo: 'Continuar', efecto: 'Señal: dejó de venir', texto: 'Suele pasar cuando la persona se siente bien.', tono: 'alerta' },
      ],
      resultado: 'El de la mitad es el que más engaña. Baldomero reclamaba todo y tomaba la mitad.',
      fuente: 'Los tres momentos son de la referencia [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Qué ve y qué no ve cada método',
      alt: 'Tabla que compara relato, entregas, conteo, sensores y prueba química según lo que muestran y lo que se les escapa.',
      columnas: ['Método', 'Muestra', 'Se le escapa'],
      filas: [
        ['Pregunta abierta', 'La razón', 'Lo que da pena decir'],
        ['Registro de entregas', 'Si la tiene en casa', 'Si la toma'],
        ['Conteo de tabletas', 'Cuántas faltan', 'Si se botaron'],
        ['Sensor', 'Fecha y hora', 'El porqué, y cuesta'],
        ['Prueba química', 'Si está en el cuerpo', 'Qué pasó los otros días'],
      ],
      nota: 'Lo más útil es juntar dos: uno que mida y uno que explique.',
      fuente: 'Elaborada con las referencias [3,6,7].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Lo que se dice y lo que se encuentra',
      alt: 'Barras: 60 de cada 100 personas dicen tener adherencia perfecta y 13 de cada 100 le cuentan siempre o casi siempre a su médico cuando fallan.',
      eje: 'De cada cien personas con tratamiento',
      barras: [
        { etiqueta: 'Dice que nunca falla', valor: 60, rotulo: '60', tono: 'normal' },
        { etiqueta: 'Suele avisarle al médico cuando falla', valor: 13, rotulo: '13', tono: 'alto' },
      ],
      nota: 'Encuesta por internet en cinco países de Europa. En Colombia puede ser distinto.',
      fuente: 'Referencia [4].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Qué le falta para que suene?',
      alt: 'Flujo de tres preguntas para encontrar la barrera de adherencia y escoger una ayuda.',
      preguntas: [
        { pregunta: '¿Tiene el medicamento en la casa, y es solo para esa persona?', respuestas: [
          { cuando: 'No', hacer: 'Conseguir: revisa autorización, costo, horario y si lo comparte con alguien.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Pregunta qué piensa de él.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Le preocupa, le molesta o cree que no lo necesita?', respuestas: [
          { cuando: 'Sí, hay una molestia', hacer: 'Descríbela con fechas y avisa a quien formula. No se suspende por cuenta propia.', tono: 'alerta' },
          { cuando: 'Sí, hay miedo o dudas', hacer: 'Querer: escucha primero y explica después.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Mira el día a día.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Se le olvida o se le enreda?', respuestas: [
          { cuando: 'Se le olvida', hacer: 'Poder: pegarlo a una costumbre, alarma o pastillero.', tono: 'bien' },
          { cuando: 'Se le enreda', hacer: 'Pide simplificar: menos horarios o una sola tableta.', tono: 'bien' },
        ] },
      ],
      nota: 'Puede haber más de una. Empieza por la que la persona nombre primero.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'Cuando alguien retoma todo junto',
      texto: 'Si una persona llevaba meses sin tomar su tratamiento, avisa antes de que lo retome completo. Puede bajarle mucho la presión o cambiar el potasio. **El equipo médico decide con qué dosis empieza** y qué examen pide.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estas preguntas le da más espacio a la verdad?',
      opciones: [
        { texto: '«¿Usted sí se está tomando juicioso las tabletas?»', correcta: false, retro: 'Trae la respuesta adentro. Quien falla solo puede mentir o quedar mal.' },
        { texto: '«Cuénteme cómo le fue ayer con las tabletas»', correcta: true, retro: 'Pide un relato corto y reciente. En los detalles aparece lo que un «sí» habría tapado.' },
        { texto: '«¿Sabe lo que le puede pasar si no se las toma?»', correcta: false, retro: 'Asusta y cierra. Quizá salga con miedo, y tú te quedas sin saber qué pasó.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'El registro muestra entregas perfectas durante un año. ¿Qué puedes concluir?',
      opciones: [
        { texto: 'Que la persona ha tenido los medicamentos disponibles en casa', correcta: true, retro: 'Hasta ahí llega ese dato. Descarta un problema para conseguirlos y nada más.' },
        { texto: 'Que la persona toma bien el tratamiento y falta otra dosis', correcta: false, retro: 'Ese salto casi le cuesta un cuarto medicamento a Baldomero.' },
        { texto: 'Que el registro está errado, porque la presión sigue alta', correcta: false, retro: 'Puede estar perfecto. Lo que pasa es que no mide lo que ocurre después de la entrega.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una mujer dejó el amlodipino porque se le hinchan los tobillos. ¿Qué ayuda le corresponde?',
      opciones: [
        { texto: 'Una alarma en el teléfono, a la misma hora todos los días', correcta: false, retro: 'No lo olvidó: lo dejó por una razón. La alarma le recordaría los tobillos.' },
        { texto: 'Un pastillero semanal con cada día marcado en letra grande', correcta: false, retro: 'Es bueno para quien se enreda. Ella sabe muy bien cuál tableta dejó.' },
        { texto: 'Avisar de la hinchazón a quien formula, con fechas y dosis', correcta: true, retro: 'La razón es la molestia. Ya viste que hay salidas, y las decide el equipo médico.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Mira las molestias que nadie cuenta',
      texto: 'Abre la ficha de la hidroclorotiazida y subraya tres efectos que podrían hacer que alguien la deje sin avisar.',
      boton: 'Ver la hidroclorotiazida', ruta: '/vademecum/hidroclorotiazida',
    },
    {
      titulo: 'Ponte a prueba con lo aprendido',
      texto: 'Haz el examen de hipertensión. En cada caso con la presión alta, pregúntate primero si el tratamiento se está tomando.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-hipertension-arterial',
    },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta que no cuadra',
    enunciado: 'Una profesora toma enalapril dos veces al día. Reclamó 60 tabletas hace 30 días y trae el frasco. Quedan 21. Dice que «casi nunca» se le pasa. Su presión en la mañana está bien y en la noche sube a 152 sobre 90.',
    pasos: [
      { titulo: 'Haz la resta', accion: 'Salieron 60 y quedan 21. Tomó 39.', porque: 'Debía haber tomado 60. Son 65 de cada 100.' },
      { titulo: 'Busca el patrón', accion: 'Preguntas por la mañana y por la noche, cada una aparte.', porque: 'Si tomó las 30 de la mañana, solo tomó 9 de la noche. Eso encaja con la presión que sube de noche.' },
      { titulo: 'Pregunta la razón', accion: '«¿Qué pasa en su casa a la hora de la segunda?».', porque: 'Cuenta que se duerme calificando y la deja para mañana. Le falta poder.' },
      { titulo: 'Lleva una propuesta', accion: 'Escribes a su médico: falla la dosis de la noche. ¿Conviene un esquema de una toma al día?', porque: 'Simplificar tiene buen respaldo. Cambiar la pauta le corresponde a él.' },
    ],
    conclusion: 'El número 65 no le dice nada a nadie. «Se le pasa la de la noche» ya es un problema con solución.',
  },
  practica: {
    titulo: 'El turno de las cinco', objetivo: [2, 4, 5],
    enunciado: 'Una mujer de 49 años recoge café en Pitalito. Toma losartán en la mañana y otra vez en la noche, y amlodipino al almuerzo. Marca 158 sobre 96. Le quieren agregar un diurético. Sale a las cinco de la mañana, almuerza en el corte y guarda las tabletas en la cocina. «La de la mañana sí. La del almuerzo, cuando me acuerdo de echarla al bolsillo. La de la noche, si no me gana el sueño».',
    preguntas: [
      '¿En cuál de los tres momentos está el problema?',
      '¿Falta conseguir, querer o poder? ¿Hay algo más que valga la pena revisar?',
      'Escribe la nota para su médica en tres frases.',
    ],
    pistas: [
      'Empezó y no ha abandonado.',
      'No habló de miedo ni de plata. Pregúntalo de todos modos.',
      'Cuenta las tomas del día y piensa en cuántas podrían juntarse.',
    ],
    solucion: [
      'Está en la mitad: lo toma, pero no como se indicó. Las entregas saldrían completas y no avisarían nada.',
      'Falta poder, por los horarios y el lugar donde guarda las tabletas. Antes de cerrar el tema se pregunta también por molestias, por costo y por lo que ha oído del losartán.',
      'Podría ser así: «Falla la dosis del almuerzo y la de la noche por su horario de trabajo. La de las cinco de la mañana no se le pasa. Antes de agregar el diurético, ¿se podría dejar todo en una toma, o en una sola tableta?».',
      'No le juntas tú las tres tomas. La dosis y la frecuencia las cambia quien formula. Mientras llega la respuesta, acuerdan que las tabletas del almuerzo vivan en el morral del trabajo.',
    ],
  },
  caso: {
    titulo: 'La caja que sigue sellada', objetivo: [4, 1],
    contexto: 'Baldomero te manda a un cliente suyo, panadero, de 47 años. Le formularon enalapril hace quince días. La caja está sellada. «Leí que eso daña los riñones», dice. Tiene la presión en 150 sobre 94 y una creatinina normal de este mes.',
    pregunta: '¿Por dónde empiezas?',
    opciones: [
      { texto: 'Por preguntarle qué leyó exactamente y qué es lo que más teme', correcta: true, retro: 'Así sabes qué contestar. Después le explicas que se controla con un examen y por qué su médico lo eligió. Lo que falta es querer.' },
      { texto: 'Por darle un pastillero con alarma para que empiece esta noche', correcta: false, retro: 'No se le ha olvidado nada. Decidió no empezar, y tiene una razón que nadie ha escuchado.' },
      { texto: 'Por decirle que en internet solo escriben cosas sin fundamento', correcta: false, retro: 'Lo que leyó tiene una parte cierta: la creatinina se vigila. Si lo descalificas, no vuelve a contarte nada.' },
    ],
  },
  errores: [
    { error: 'Pedir otro medicamento apenas la presión no baja con tres.', correccion: 'Primero se revisa la medida y si las dosis se toman. En la resistencia aparente falla entre un cuarto y ocho de cada diez [2].' },
    { error: 'Ofrecerle una alarma a todo el mundo.', correccion: 'Sirve para el olvido. El miedo, la plata y las molestias piden otra cosa [4,9].' },
    { error: 'Insistir en la noche porque «protege más».', correccion: 'Con más de veintiún mil personas no hubo diferencia. Vale la hora que la persona pueda cumplir [11].' },
    { error: 'Usar una prueba química para sorprender a alguien.', correccion: 'Se pide permiso antes y se conversa el resultado después [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Escribe una pregunta sobre las tomas que no invite a mentir.', respuesta: 'Por ejemplo: «Cuénteme el día de ayer desde que se levantó. ¿En qué momento se cruzó con las tabletas?».' },
    { objetivo: 2, pregunta: '¿Cuál de los tres momentos no deja señal en la farmacia?', respuesta: 'Tomarlo como se indicó. Las cajas salen a tiempo y nada parece raro.' },
    { objetivo: 3, pregunta: '¿Qué muestra el registro de entregas y qué no?', respuesta: 'Muestra que la persona tiene el medicamento. No muestra si lo toma.' },
    { objetivo: 4, pregunta: 'Nombra las tres razones y un arreglo para cada una.', respuesta: 'Conseguir: arreglar la entrega o el costo. Querer: escuchar el miedo y explicar. Poder: una sola tableta, una hora cómoda o un recordatorio.' },
    { objetivo: 5, pregunta: '¿Por qué revisar la adherencia antes del cuarto medicamento?', respuesta: 'Porque muchas resistencias aparentes son dosis que no se toman. Agregar otro no arregla eso y suma riesgos.' },
  ],
  resumen: [
    'Pide que te cuenten el día de ayer. Un relato dice más que un «sí».',
    'La persona puede no empezar, tomar a medias o abandonar. Tomar a medias no deja señal.',
    'Ningún método basta. Junta uno que mida con una conversación que explique.',
    'Busca qué falta: conseguir, querer o poder. Después escoge el arreglo.',
    'Antes de agregar un medicamento, averigua si los otros se toman.',
  ],
  referencias: [burnierEgan, perera, lane, burnier25, pathak, poulter, hedegaard, sensor, guzman, spc, time, parra, txt2heart, sms, stic, blister, awdishu],
  keywords: ['adherencia al tratamiento antihipertensivo', 'cumplimiento terapéutico', 'hipertensión resistente aparente', 'barreras de adherencia', 'combinación en una sola tableta', 'hora de tomar el antihipertensivo', 'entrevista farmacéutica', 'conteo de tabletas'],
};
