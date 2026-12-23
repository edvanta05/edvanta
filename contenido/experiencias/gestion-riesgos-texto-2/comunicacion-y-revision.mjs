/**
 * Clase 11. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2, Ruepp 2021, Masada 2019, Shabangu 2022 y
 * Vromans 2020. Leído en lo que se cita: Resolución 1160, Anexo 1. Solo resumen: Cohen Sedgh
 * 2021 y Abe 2020.
 *
 * Vromans: con la palabra «frecuente» sola, la media estimada fue 67,5 %; con «10 de cada
 * 100» al lado, 33,6 %; el valor real era 10 %. Con «muy frecuente», 74,9 y 53,7; real, 40.
 * Las medias de la figura (70,1 y 32,9, por ejemplo) son de cada subgrupo, por eso difieren.
 * Abe: 40 grados y 75 % de humedad durante 8 semanas; marca A, de 0,19 a 116 ppm; marca B,
 * de 2,89 a 18 ppm; límite, 0,32 ppm.
 * El límite de 1 por cada 100.000 es un riesgo teórico adicional por exposición de toda la vida.
 *
 * El laboratorio de El Espinal, Myriam, Evelio, la carta y los 14 lotes son inventados. No se
 * afirma qué ordenó el INVIMA en 2018: no se pudo comprobar.
 */
import { Q9, RUEPP, MASADA, TRS981, R1160, SEDGH, SHABANGU, VROMANS, ABE } from './fuentes.mjs';

export default {
  titulo: 'Comunicación y revisión del riesgo',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hay evaluaciones que se firman, se guardan y no se vuelven a abrir. Hoy vamos a abrir una. Es de hace unos años, está bien hecha y quien la firmó hizo su trabajo. Aun así, un jueves de julio dejó de servir. Vas a ver cómo se revisa un riesgo cuando el mundo cambia, y cómo se le cuenta a la gente sin asustarla y sin esconderle nada.' },
  objetivo: 'El objetivo de esta clase es que sepas cuándo volver a abrir una evaluación, a quién contarle un riesgo y cómo decirlo para que la persona entienda y pueda actuar.',
  gancho: {
    titulo: 'La carpeta de la impureza',
    texto: 'Julio de 2018, El Espinal, Tolima. En las noticias dicen que un medicamento para la tensión, el valsartán, apareció en varios países con una sustancia que podría causar cáncer. Myriam trabaja en un laboratorio que hace tabletas de valsartán. Baja al archivo y busca la evaluación de 2016. La encuentra. «Impurezas de la materia prima: riesgo bajo. Aceptado». La firma es la suya. En ese momento suena el teléfono. Es Evelio, el regente de una droguería del centro: «Tengo a seis señores en el mostrador. ¿Qué les digo?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica le explica a un hombre mayor cómo usar su organizador de medicamentos.',
      pie: 'Aquí termina toda comunicación del riesgo: en una persona que pregunta si puede seguir tomando su pastilla.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/impureza-ndma-junto-al-valsartan.webp', ancho: 662, alto: 401,
      alt: 'Gráfica con una línea que sube y baja. Un pico muy pequeño, señalado como NDMA, está lejos de un pico enorme señalado como valsartán.',
      pie: 'Así se ve la impureza en un equipo de laboratorio, en Japón. Cada pico es una sustancia. El del valsartán se sale de la gráfica. El de la NDMA es ese montecito, y el recuadro lo muestra ampliado [3]. Un pico pequeño puede importar mucho. Su tamaño no dice cuánto daño hace.',
      credito: { fuente: 'Masada S, Tsuji G, Arai R, et al. Sci Rep. 2019;9:11852, figura 3', url: 'https://doi.org/10.1038/s41598-019-48344-5', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/palabras-frente-a-numeros-en-riesgos.webp', ancho: 784, alto: 630,
      alt: 'Cuatro gráficas con dos curvas cada una. La roja, de quienes leyeron solo palabras, está corrida hacia porcentajes altos. La azul, de quienes leyeron también el número, está más a la izquierda.',
      pie: 'En rojo, quienes leyeron solo la palabra. En azul, quienes leyeron la palabra y el número. En las gráficas de la izquierda la respuesta correcta era diez de cada cien. Los de la curva roja imaginaron mucho más. Los de la azul se acercaron, aunque muchos siguieron por encima [8]. Eran 141 personas que se imaginaban un caso.',
      credito: { fuente: 'Vromans RD, Pauws SC, Bol N, et al. BMC Med Inform Decis Mak. 2020;20:277, figura 2', url: 'https://doi.org/10.1186/s12911-020-01296-7', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'La evaluación de 2016 decía «bajo». ¿Myriam se equivocó?',
      respuesta: 'Con lo que se sabía entonces, no. Nadie estaba buscando esa sustancia ahí. El problema aparece si hoy la carpeta se queda como está.',
    },
    {
      pregunta: 'Si te dicen que un efecto es «frecuente», ¿en cuántas personas de cada cien piensas?',
      respuesta: 'Guarda tu número. En un rato lo comparas con el que pensaron otras 141 personas.',
    },
  ],
  objetivos: [
    'Reconocer qué hechos obligan a volver a abrir una evaluación de riesgo.',
    'Fijar cada cuánto se revisa un riesgo según su nivel.',
    'Decidir a quién se le comunica un riesgo, qué necesita saber y en qué momento.',
    'Redactar un mensaje sobre un riesgo con números claros y una acción concreta.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'Revisión del riesgo', definicion: 'Volver a mirar los resultados de la gestión de riesgos cuando hay conocimiento o experiencia nuevos. Es una parte permanente del proceso [1].' },
    { icono: 'Users', termino: 'Comunicación del riesgo', definicion: 'Compartir información sobre el riesgo y su manejo entre quienes deciden y los demás. Puede ocurrir en cualquier etapa [1].' },
    { icono: 'CalendarClock', termino: 'Disparador', definicion: 'El hecho que obliga a abrir la carpeta. Puede estar planeado, como una auditoría, o llegar sin avisar, como una falla o un retiro [1].' },
    { icono: 'Microscope', termino: 'Nitrosaminas', definicion: 'Familia de impurezas que se pueden formar al fabricar o guardar algunos medicamentos. La más conocida es la NDMA. Varias se consideran posibles causas de cáncer [2].' },
  ],
  mapa: {
    centro: 'Abrir y contar',
    ramas: [
      { titulo: 'Cuándo se abre', icono: 'CalendarClock', nodos: ['En la fecha puesta', 'Con un cambio', 'Con una queja o una falla', 'Con una noticia'] },
      { titulo: 'Qué se pregunta', icono: 'Search', nodos: ['¿Qué sabemos hoy?', '¿Sigue siendo aceptable?', '¿El control funciona?'] },
      { titulo: 'A quién se cuenta', icono: 'Users', nodos: ['Quien decide', 'La autoridad', 'Clínicas y droguerías', 'Quien lo toma'] },
      { titulo: 'Cómo se cuenta', icono: 'FileText', nodos: ['Qué pasó', 'Qué tan grande es', 'Qué hacer hoy', 'Cuándo habrá más'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una firma de hace dos años',
      parrafos: [
        'Lo que decían las noticias era cierto. En junio de 2018 se conoció que el valsartán de un fabricante de materia prima tenía **NDMA**, una sustancia que podría causar cáncer. En Europa empezó una revisión. Primero fue el valsartán, después toda su familia y más tarde todos los medicamentos de uso humano [2].',
        '¿Cómo pudo pasar inadvertida? No fue por descuido del que analizaba. Los ensayos de pureza que pedían las farmacopeas no la mencionaban. Unos investigadores japoneses tuvieron que desarrollar un método para verla bien [3]. Uno encuentra lo que busca, y nadie la buscaba.',
        'Myriam releyó su hoja de 2016. Proveedor aprobado, análisis completos, ninguna queja. Todo verdad. «Riesgo bajo» era una conclusión razonable con esos datos.',
        'Lo difícil era aceptar lo que seguía. **Una evaluación correcta puede dejar de serlo sin que nadie haya hecho nada mal.** Basta con que se sepa algo nuevo.',
      ],
    },
    {
      titulo: 'Qué abre una carpeta',
      parrafos: [
        'La **revisión** es la última etapa del ciclo y la que más se queda en promesa. ICH Q9 dice que debe ser una parte permanente del proceso y que los resultados se revisan para tener en cuenta el conocimiento nuevo [1].',
        'Hay dos clases de llamadas. Unas están en el calendario: la revisión anual del producto, una auditoría, un control de cambios. Otras no avisan: la investigación de una falla, un retiro, una noticia [1]. La de El Espinal era de las segundas.',
        '¿Y cada cuánto se mira si no pasa nada? Depende del riesgo. La guía pide que la frecuencia se base en el nivel de riesgo [1]. No propone una tabla de meses. Esa parte la pone cada empresa, y conviene escribirla: lo que más puede dañar se mira más seguido.',
        'La OMS da ejemplos que ayudan a no olvidarse. Un equipo nuevo, un proveedor distinto, una reorganización del personal. También las quejas, las devoluciones y las tendencias [4]. Fíjate en la reorganización. A veces no cambió la máquina: se jubiló la persona que sabía oírla.',
        'Al abrir la carpeta hay que hacerse la pregunta incómoda. No basta con comprobar que los controles siguen puestos. Se pregunta si lo que un día aceptamos **se puede seguir aceptando** [1]. Myriam escribió en la primera hoja: «Decisión de 2016, suspendida hasta saber más».',
      ],
    },
    {
      titulo: 'Seis señores en el mostrador',
      parrafos: [
        'El teléfono seguía ahí. Evelio necesitaba una respuesta y Myriam todavía no la tenía. Le dijo tres cosas: «Aún no sabemos si el nuestro tiene la impureza. Ya lo estamos analizando. Que nadie deje la pastilla sin hablar con su médico, porque la tensión sin tratar también hace daño. Mañana a las tres te llamo, sepamos o no».',
        'Parece poco. Pero mira lo que hizo. Dijo lo que sabía, dijo lo que no, dio una instrucción y puso una hora. Eso es **comunicar**, y ocurrió antes de tener el resultado. La guía lo permite en cualquier etapa [1].',
        'Esa noche hizo una lista de quiénes tenían que saberlo. La directora técnica, para decidir. El proveedor, para responder. La autoridad sanitaria. Los hospitales y las droguerías. Y las personas que toman la pastilla. A cada uno le hacía falta algo distinto.',
        'Con la autoridad no era opcional. La Resolución 1160 **obliga** a informarle si el fabricante está considerando una acción por un posible defecto, y también si va a hacer un retiro [5]. Que además se le explique bien al paciente es una buena práctica que ninguna casilla recuerda.',
        'Ese vaivén de información fue difícil en muchas partes. En un estudio con autoridades de varios países africanos, el reto principal que contaron fue la comunicación con las empresas [6]. Muchas contestaban poco o no contestaban. Un riesgo mal contado le quita tiempo a quien tiene que decidir.',
      ],
    },
    {
      titulo: 'Una palabra no pesa lo mismo para todos',
      parrafos: [
        'Los análisis los hizo un laboratorio externo, con un método nuevo, y tardaron dos semanas. Myriam llamó a Evelio cada vez que lo había prometido, aunque fuera para decirle que seguían esperando. Al fin llegaron. De catorce lotes, trece estaban por debajo del límite. Uno lo pasaba. Había que retirarlo y escribir una carta.',
        'El primer borrador decía: «Se detectó una impureza potencialmente cancerígena. El riesgo es bajo». Evelio lo leyó y se lo devolvió. «Mis clientes van a ver una sola palabra, y no es la última».',
        'Tenía buen ojo. En Estados Unidos, justo después de los retiros de julio de 2018, se dispararon los reportes de tumores entre quienes tomaban estos medicamentos. Era demasiado pronto para que la pastilla los hubiera causado. Los autores creen que las noticias pudieron alarmar a la gente [7].',
        '¿Y si se usan palabras más suaves? Tampoco alcanza. En un estudio, 141 personas leyeron que un efecto era «frecuente». Quienes vieron solo la palabra pensaron, en promedio, en unos sesenta y ocho de cada cien. Quienes vieron además el número pensaron en treinta y cuatro. El número que tenían escrito delante era diez [8].',
        'De ahí salen dos lecciones. El número ayuda bastante. Y no hace todo el trabajo: hay que decir también qué significa y qué hacer. ¿Recuerdas la cifra que pensaste al comienzo? Compárala ahora.',
      ],
    },
    {
      titulo: 'La carta que sí salió',
      parrafos: [
        'La versión final cabía en media página. «Un lote de nuestro valsartán, con este número, tiene más impureza de la permitida. El límite se calcula para que, si alguien lo toma toda la vida, el riesgo adicional de cáncer no pase de una persona de cada cien mil. Mire el número en su caja. Si es ese, cámbielo en la droguería hoy mismo. No deje de tomar su medicina mientras tanto. Si tiene dudas, llame a este teléfono».',
        'Los límites de esas impurezas se pensaron así, para una exposición de toda la vida y un riesgo muy pequeño [2]. Decirlo de esa manera no lo esconde ni lo agranda. Los seis señores volvieron al mostrador. Evelio les ayudó a buscar el lote en la caja. Dos lo tenían.',
        'En el archivo, la hoja de 2016 no se rompió ni se corrigió. Myriam le puso delante la de 2018, con la razón del cambio, el ensayo nuevo para cada lote y una fecha de revisión. Quien lea la carpeta dentro de diez años verá las dos decisiones y entenderá ambas.',
        'La historia tiene una cola. En 2019 apareció la misma impureza en la ranitidina, un medicamento para la acidez. Ahí el problema no venía solo de la fábrica. Unos investigadores guardaron tabletas ocho semanas con calor y humedad, y en una de las marcas la cantidad se multiplicó por seiscientos [9].',
        'Cuando Myriam leyó la noticia no esperó a que llamara Evelio. Fue al archivo y abrió otra carpeta, la de almacenamiento. La pregunta ya no era solo cómo llega la materia prima. También era qué le pasa mientras espera en una bodega del Tolima, a treinta y ocho grados. Eso es revisar bien: que una lección aprendida en un producto te haga mirar los demás.',
        'Nos falta la clase más humana de la unidad. ¿Qué haces cuando dos personas serias miran la misma tableta y una ve un detalle y la otra ve un peligro?',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 2,
      titulo: 'Un hallazgo que fue creciendo',
      alt: 'Cuatro momentos: en junio de 2018 se conoce la impureza en el valsartán; luego se revisa toda su familia; en 2019 aparece en la ranitidina, y después la revisión europea cubre todos los medicamentos de uso humano.',
      hitos: [
        { cuando: 'Junio de 2018', titulo: 'Valsartán', texto: 'Se conoce la NDMA en la materia prima de un fabricante.', tono: 'alto' },
        { cuando: 'Meses después', titulo: 'Los demás sartanes', texto: 'La revisión europea se amplía a los que tienen una estructura parecida.', tono: 'alerta' },
        { cuando: '2019', titulo: 'Ranitidina', texto: 'Aparece en otro tipo de medicamento. En 2020 se suspende en la Unión Europea.', tono: 'alto' },
        { cuando: 'Después', titulo: 'Todos los de uso humano', texto: 'Se les pide a los fabricantes evaluar el riesgo de cada producto.', tono: 'normal' },
      ],
      nota: 'Cada punto era una razón para volver a abrir las evaluaciones propias, aunque el producto fuera otro.',
      fuente: 'elaboración propia con datos de Ruepp y colaboradores [2].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'A cada quien, lo que necesita',
      alt: 'Cinco destinatarios con lo que necesitan saber y cuándo: la dirección técnica, el proveedor, la autoridad sanitaria, las droguerías y hospitales, y las personas que toman el medicamento.',
      columnas: ['A quién', 'Qué necesita saber', 'Cuándo'],
      filas: [
        ['Dirección técnica', 'Qué se sabe, qué no y qué opciones hay', 'El mismo día'],
        ['Proveedor', 'Qué lotes y qué análisis se le piden', 'El mismo día'],
        ['Autoridad sanitaria', 'Qué se encontró y qué se va a hacer', 'Cuando se considera una acción, sin esperar al final'],
        ['Droguerías y hospitales', 'Lote, qué hacer con las cajas y qué decir', 'Antes que las personas, o al mismo tiempo'],
        ['Quien lo toma', 'Si es su caja, qué hacer hoy y a quién llamar', 'Apenas haya una instrucción clara'],
      ],
      nota: 'Avisar a la autoridad es obligación del fabricante [5]. El orden y los plazos de esta tabla son una propuesta nuestra.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: '«Frecuente», según quién lo lea',
      alt: 'Con la palabra sola, las personas estimaron en promedio 67,5 de cada cien; con la palabra y el número, 33,6. El valor real era 10.',
      eje: 'Personas de cada cien que imaginaron',
      barras: [
        { etiqueta: 'Leyeron solo «frecuente»', valor: 67.5, rotulo: '67,5', tono: 'alto' },
        { etiqueta: 'Leyeron «frecuente» y «10 de cada 100»', valor: 33.6, rotulo: '33,6', tono: 'alerta' },
        { etiqueta: 'Lo que decía el dato', valor: 10, rotulo: '10', tono: 'bien' },
      ],
      nota: 'Promedios de un estudio sobre efectos de tratamientos contra el cáncer, en personas que imaginaban la situación.',
      fuente: 'datos de Vromans y colaboradores [8].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Un mensaje en cuatro frases',
      texto: 'Qué pasó. Qué tan grande es, con un número y una comparación. Qué hacer hoy. Cuándo habrá noticias. Si falta la tercera, solo queda el susto.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Cuál de estos hechos obliga a abrir la evaluación de un jarabe?',
      opciones: [
        { texto: 'Se cambió el color de las carpetas del archivo de calidad.', correcta: false, retro: 'No toca el producto, ni el proceso, ni lo que se sabe de ellos.' },
        { texto: 'Llegó un proveedor nuevo para el azúcar que se usa en la mezcla.', correcta: true, retro: 'Un cambio de proveedor puede traer impurezas o un comportamiento distinto. Lo que se aceptó era con el azúcar de antes.' },
        { texto: 'Se terminó el año y la carpeta se ve un poco vieja.', correcta: false, retro: 'La edad de la carpeta no dice nada. Se abre en la fecha que se fijó o cuando algo cambia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Todavía no tienes el resultado y un hospital pregunta si suspende el producto. ¿Qué contestas?',
      opciones: [
        { texto: 'Que no hay nada que informar hasta tener el resultado definitivo.', correcta: false, retro: 'Ese silencio también comunica. El hospital decidirá solo, con lo que vea en las noticias.' },
        { texto: 'Que el producto es seguro, para no crear una alarma innecesaria.', correcta: false, retro: 'Aún no lo sabes. Si el resultado sale mal, nadie volverá a creerte.' },
        { texto: 'Lo que sabes, lo que falta, qué hacer hoy y a qué hora vuelves a llamar.', correcta: true, retro: 'Eso hizo Myriam con Evelio. Comunicar no exige tener la respuesta completa. Exige decir en qué punto vas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué frase le sirve más a una persona que toma el medicamento?',
      opciones: [
        { texto: '«Una de cada mil cajas gotea. Si la suya está húmeda, cámbiela hoy».', correcta: true, retro: 'Tiene el tamaño del problema, cómo reconocerlo y qué hacer.' },
        { texto: '«Se identificó una no conformidad de bajo impacto en el envase primario».', correcta: false, retro: 'Es correcta y no la entiende casi nadie. Tampoco dice qué hacer.' },
        { texto: '«Existe la posibilidad de que algunas cajas presenten problemas».', correcta: false, retro: '¿Cuántas son «algunas»? ¿Qué problema? Cada quien va a imaginar algo diferente.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Lo que se sabe del valsartán hoy', texto: 'Repasa para qué se usa, cómo se toma y qué se vigila. Es la información que necesita quien atiende el mostrador.', boton: 'Ver la ficha', ruta: '/vademecum/valsartan' },
    { titulo: 'Practica cómo se investiga una señal', texto: 'Un reporte que aparece demasiado pronto puede hablar de las noticias y no del medicamento. El examen de farmacovigilancia te ayuda a distinguirlo.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'La jeringa que cambió de letra',
    enunciado: 'Un fabricante cambia la tinta de la escala de una jeringa que viene con un anticonvulsivante para niños. Al mes, una enfermera avisa que el 5 parece un 6. La evaluación del año pasado decía «riesgo de leer mal la dosis: bajo, aceptado». Los datos son un ejemplo.',
    pasos: [
      { titulo: 'Reconocer el disparador', accion: 'Hay dos: un cambio de tinta y un aviso de una enfermera. Se abre la carpeta el mismo día.', porque: 'Lo aceptado se refería a la tinta anterior.' },
      { titulo: 'Volver a preguntar', accion: 'Se les muestra la jeringa a veinte personas. Cuatro leyeron 6 donde decía 5.', porque: 'Una prueba corta cambia una opinión por un dato: veinte de cada cien.' },
      { titulo: 'Decidir', accion: 'El riesgo ya no es aceptable. Se detiene la entrega y se vuelve a la tinta anterior.', porque: 'La decisión de hace un año no obliga a mantenerla.' },
      { titulo: 'Contarlo', accion: 'A la autoridad, qué lotes y qué se hará. A los hospitales, cómo reconocer la jeringa. A las familias: «Si el 5 de su jeringa se parece a un 6, pida otra en la farmacia. Siga dando la medicina».', porque: 'Cada grupo recibe lo que puede usar. Suspender un anticonvulsivante de golpe es peligroso, y por eso va la última frase.' },
      { titulo: 'Poner la próxima fecha', accion: 'Se mira de nuevo en tres meses, con otra prueba de lectura.', porque: 'Sin un dato nuevo no se sabrá si volver a la tinta de antes lo arregló.' },
    ],
    conclusion: 'La enfermera escribió dos renglones y evitó una serie de errores. Por eso cada queja merece que alguien pregunte: ¿esto cambia algo que habíamos aceptado?',
  },
  practica: {
    titulo: 'Reescribe el aviso', objetivo: [2, 3, 4],
    enunciado: 'Un laboratorio encuentra que las tabletas de un lote de levotiroxina, la hormona que se toma en el hipotiroidismo, pierden fuerza más rápido de lo esperado. Quien tenga ese lote podría estar tomando un poco menos de lo que le recetaron. El borrador del aviso dice: «Por precaución, y debido a un resultado fuera de especificación, se recomienda a los usuarios estar atentos». El riesgo de este producto estaba calificado como medio y se revisaba cada dos años.',
    preguntas: [
      'Escribe el aviso para quien toma la tableta, en cuatro frases.',
      '¿A quién más hay que contarle y qué necesita cada uno?',
      '¿Dejarías la revisión cada dos años? Explica.',
    ],
    pistas: [
      '«Estar atentos» no es una acción. ¿Qué puede hacer la persona con su caja?',
      'Piensa en quién decide, quién vigila, quién entrega y quién receta.',
      'La frecuencia va con el nivel de riesgo. ¿El nivel sigue siendo el mismo?',
    ],
    solucion: [
      '**Una versión posible:** «Un lote de levotiroxina, el número tal, puede tener un poco menos de medicina de la que dice la caja. Mire el número en la suya. Si es ese, cámbiela en la farmacia y siga tomándola todos los días. Si se siente más cansado o con mucho frío, cuéntele a su médico y llévele la caja».',
      '**También:** la dirección técnica, para decidir el retiro. La autoridad sanitaria, porque es obligación del fabricante. Las farmacias, para saber qué hacer con las cajas. Y los médicos, que podrían ver un examen alterado y subir la dosis sin necesidad.',
      '**La frecuencia debería cambiar.** El nivel subió, al menos hasta entender la causa. Una opción es mirar cada tres meses durante el primer año.',
      'Si tu aviso no dice cómo reconocer la caja, vuelve a leerlo con ojos de paciente. Es lo primero que va a buscar.',
    ],
  },
  caso: {
    titulo: '«Eso no nos toca»', objetivo: [1, 2],
    contexto: 'Trabajas en un laboratorio que fabrica un medicamento para la diabetes. Una revista informa que, en otro país, encontraron una impureza en un producto parecido, pero de otro fabricante y con otra materia prima. Tu jefe lee la noticia y dice: «Eso no nos toca. Nuestra revisión es en noviembre y ahí lo miramos». Estamos en marzo.',
    pregunta: '¿Qué le propones?',
    opciones: [
      { texto: 'Retirar el producto del mercado hoy, mientras se aclara lo que pasó afuera.', correcta: false, retro: 'Todavía no se sabe si el producto tiene la impureza. Dejar a las personas sin su medicina también es un daño.' },
      { texto: 'Esperar a noviembre, porque el calendario existe para no trabajar con las noticias.', correcta: false, retro: 'El calendario fija el máximo de espera. No impide abrir la carpeta antes.' },
      { texto: 'Escribir al proveedor y, si contesta que todo está bien, dejar la carpeta cerrada.', correcta: false, retro: 'Preguntarle es útil. Pero su respuesta es un dato más, no la revisión completa.' },
      { texto: 'Abrirla esta semana con una pregunta corta: ¿podría formarse en la nuestra?', correcta: true, retro: 'Es información nueva sobre un producto parecido. Una revisión corta puede terminar en «no aplica», y eso también se escribe.' },
    ],
  },
  errores: [
    { error: 'Corregir o reemplazar la evaluación vieja como si nunca hubiera existido.', correccion: 'Guarda las dos, con la fecha y la razón del cambio. La historia de la decisión también es información.' },
    { error: 'Esperar a tener todo confirmado para hablar.', correccion: 'Di lo que sabes, lo que no, qué hacer mientras tanto y cuándo vuelves a informar.' },
    { error: 'Usar palabras como «bajo» o «frecuente» sin un número.', correccion: 'Pon la cantidad con una base conocida, como «una de cada mil», y explica qué significa.' },
    { error: 'Dar la noticia del riesgo sin decir qué hacer.', correccion: 'Termina siempre con una acción que la persona pueda cumplir hoy.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué clases de hechos abren una evaluación?', respuesta: 'Los planeados, como auditorías, revisiones del producto y cambios. Y los que no avisan, como fallas, quejas, retiros o conocimiento nuevo.' },
    { objetivo: 2, pregunta: '¿De qué depende la frecuencia de la revisión?', respuesta: 'Del nivel de riesgo. ICH Q9 no fija meses; cada empresa los escribe y los justifica.' },
    { objetivo: 3, pregunta: '¿Por qué Myriam llamó antes de tener el resultado?', respuesta: 'Porque Evelio tenía personas esperando. Le dio una instrucción segura y una hora para la siguiente llamada.' },
    { objetivo: 4, pregunta: '¿Qué cuatro cosas lleva un buen mensaje sobre un riesgo?', respuesta: 'Qué pasó, qué tan grande es, qué hacer hoy y cuándo habrá más noticias.' },
    { objetivo: 4, pregunta: '¿Un número basta para que todos entiendan igual?', respuesta: 'No. Ayuda mucho, pero en el estudio las personas siguieron imaginando más de lo que decía. Hay que explicarlo.' },
  ],
  resumen: [
    'Una evaluación correcta **caduca** cuando aparece conocimiento nuevo.',
    'La carpeta se abre **en la fecha fijada** y también **cuando algo cambia** [1].',
    'La frecuencia depende del **nivel de riesgo**, no de la costumbre.',
    'Se comunica **desde el comienzo**: lo que se sabe, lo que no y qué hacer mientras tanto.',
    'Un número con su explicación y **una acción para hoy** valen más que «riesgo bajo».',
  ],
  referencias: [
    Q9('Secciones 4.5 y 4.6, y sección 7, definiciones'),
    RUEPP,
    MASADA,
    TRS981('Numerales 3.6, 3.8 y 4.5'),
    R1160('Anexo 1, numerales 5.10 y 6.5'),
    SHABANGU,
    SEDGH,
    VROMANS,
    ABE,
  ],
  keywords: [
    'comunicación del riesgo', 'revisión del riesgo ICH Q9', 'nitrosaminas en medicamentos', 'NDMA valsartán',
    'retiro de producto comunicación', 'reabrir evaluación de riesgo', 'explicar riesgos con números', 'frecuencia de revisión del riesgo',
  ],
};
