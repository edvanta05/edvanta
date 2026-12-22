/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: Sperber 2026 (encuesta con los criterios
 *     Roma V), Hernández-Velásquez 2023 (Colombia), guía AGA-ACG de
 *     estreñimiento 2023, Kulai 2016 y Hussain 2021 (casos de las imágenes).
 *   solo resumen en PubMed: Corsetti 2026 (capítulo de Roma V), guías AGA 2022
 *     de los dos subtipos, guía ACG 2021, Black 2020, ATLANTIS 2023 y
 *     Hanna-Jairala 2025 (encuesta latinoamericana).
 *
 * Los criterios cambiaron en mayo de 2026. Lo que la clase dice de Roma V sale
 * de Sperber: el umbral bajó a 3 días al mes, volvió la molestia junto al dolor
 * y se excluye el dolor continuo. El capítulo completo de Roma V no se pudo
 * abrir, y por eso no se transcribe la lista entera de criterios.
 *
 * Cifras colombianas: se buscó en PubMed algo más reciente que el estudio de
 * 2023 sobre tratamiento en personas adultas y no se encontró. La encuesta de
 * 2025 es de especialistas de 14 países de América Latina.
 *
 * Fuera de la clase: dosis de linaclotida, rifaximina, eluxadolina y alosetrón,
 * y su disponibilidad en Colombia, que no se verificó.
 *
 * Cálculo propio: 311 de 380 es 81,8 %, unas cuatro de cada cinco personas.
 */
import { CORSETTI, SPERBER, HERNANDEZ, AGASIID, BLACK, ATLANTIS, AGACIC, AGASIIE, ACGSII, HANNA, HUSSAIN, KULAI } from './fuentes.mjs';

export default {
  titulo: 'Síndrome de intestino irritable: abordaje farmacológico por subtipo',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hay enfermedades que salen en una foto y otras que solo salen en un relato. El intestino irritable es de las segundas: la colonoscopia es normal, los exámenes son normales y la persona sigue mal. Hoy aprendes a oír ese relato, a ponerle el apellido correcto y a escoger el medicamento que corresponde a cada uno.' },
  objetivo: 'El objetivo de esta clase es que reconozcas el subtipo de intestino irritable, elijas el tratamiento que le va a cada uno y detectes lo que se parece y no lo es.',
  gancho: {
    titulo: 'Cinco cajas en una bolsa de panadería',
    texto: 'Mónica es panadera en Armenia y tiene veintinueve años. Pone sobre tu mostrador una bolsa de papel con cinco cajas: hioscina, hidróxido de aluminio, omeprazol, loperamida y bisacodilo. Lleva tres años con dolor de barriga y ha visto a cuatro médicos. «Unos días no salgo del baño y me tomo la loperamida. Después paso tres días sin ir y me tomo la otra. Me hicieron de todo y salió bien. El último me dijo que eran los nervios». Mira las cajas como quien mira un rompecabezas ajeno. «¿Cuál de estas es la mía?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Personal de un servicio farmacéutico revisa y registra cajas de medicamentos.',
      pie: 'Cada caja de la bolsa de Mónica se escogió por el síntoma de ese día. Puestas juntas, no forman un tratamiento.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/vellosidades-aplanadas-por-olmesartan.webp', ancho: 778, alto: 258,
      alt: 'Dos biopsias del duodeno al microscopio: la superficie se ve casi plana, sin las prolongaciones normales.',
      pie: 'Duodeno de un hombre de 68 años con cinco semanas de diarrea y pérdida de peso. Deberían verse vellosidades, como dedos largos. Están aplanadas. Parecía enfermedad celíaca y la prueba era negativa. Tomaba olmesartán para la presión desde hacía tres o cuatro años [12].',
      credito: { fuente: 'Kulai T, Arnason T, MacIntosh D, et al. Can J Gastroenterol Hepatol. 2016;2016:6091571, figura 1', url: 'https://doi.org/10.1155/2016/6091571', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles (a) y (b), sin rótulos.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/vellosidades-recuperadas-sin-olmesartan.webp', ancho: 748, alto: 560,
      alt: 'Biopsia del duodeno al microscopio: se distinguen vellosidades altas y separadas.',
      pie: 'El mismo hombre, catorce semanas después de suspender el olmesartán. Las vellosidades volvieron y la diarrea se había ido en dos semanas. Ningún medicamento para el intestino irritable lo habría curado [12].',
      credito: { fuente: 'Kulai T, Arnason T, MacIntosh D, et al. Can J Gastroenterol Hepatol. 2016;2016:6091571, figura 2', url: 'https://doi.org/10.1155/2016/6091571', licencia: 'CC BY 4.0', cambios: 'Recorte: borde inferior.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/colitis-colagenosa-en-biopsia.webp', ancho: 746, alto: 489,
      alt: 'Biopsia del colon al microscopio, con una banda rosada gruesa justo debajo de la superficie.',
      pie: 'Otra imitadora: la colitis colagenosa. Por la cámara el colon se veía casi normal; la banda rosada solo aparece en la biopsia. La mujer, de 56 años, tenía entre veinte y treinta deposiciones diarias, también de noche. Al revisar sus medicamentos encontraron un antidepresivo que puede estar relacionado, y se suspendió [11].',
      credito: { fuente: 'Hussain MS, Balagoni H, Dwivedi S, et al. Cureus. 2021;13(9):e18299, figura 4', url: 'https://doi.org/10.7759/cureus.18299', licencia: 'CC BY 3.0', cambios: 'Recorte: borde superior.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si la colonoscopia es normal, ¿el dolor es imaginario?',
      respuesta: 'No. La colonoscopia muestra la pared, no cómo se mueve ni cómo siente. En el intestino irritable falla la comunicación entre el intestino y el cerebro, y eso no se ve con una cámara.',
    },
  ],
  objetivos: [
    'Describir los criterios de intestino irritable y sus subtipos según la deposición.',
    'Escoger el tratamiento para el dolor y para cada subtipo, con la fuerza de su evidencia.',
    'Explicar por qué se usa un antidepresivo a dosis baja sin que la persona se sienta juzgada.',
    'Reconocer señales y medicamentos que imitan un intestino irritable.',
  ],
  conceptos: [
    { icono: 'Network', termino: 'Eje intestino-cerebro', definicion: 'La conversación permanente entre los nervios del intestino y el cerebro. En el intestino irritable esa señal llega amplificada.' },
    { icono: 'ClipboardList', termino: 'Roma V', definicion: 'La versión de 2026 de los criterios con los que se diagnostican estos trastornos en todo el mundo. Reemplaza a Roma IV.' },
    { icono: 'Split', termino: 'Subtipo', definicion: 'El apellido del síndrome: con estreñimiento, con diarrea, mixto o sin clasificar. Se decide por la forma de la deposición en los días malos.' },
    { icono: 'Waves', termino: 'Antiespasmódico', definicion: 'Fármaco que relaja el músculo del intestino para aliviar el cólico. La hioscina es un ejemplo.' },
    { icono: 'Gauge', termino: 'Neuromodulador', definicion: 'Medicamento que baja el volumen de la señal de dolor. La amitriptilina a dosis pequeña se usa con ese fin.' },
  ],
  mapa: {
    centro: 'Intestino irritable: primero el apellido',
    ramas: [
      { titulo: 'Reconocer', icono: 'Search', nodos: ['Dolor o molestia unido al cambio en la deposición', 'Diario de dos semanas sin laxante ni loperamida', 'Buscar alarmas'] },
      { titulo: 'Con estreñimiento', icono: 'Lock', nodos: ['Psilio', 'Polietilenglicol: mueve, no quita el dolor', 'Linaclotida: la recomendación más firme'] },
      { titulo: 'Con diarrea', icono: 'Droplets', nodos: ['Loperamida: frena, no quita el dolor', 'Rifaximina', 'Pruebas de celiaquía y calprotectina'] },
      { titulo: 'Dolor, en cualquiera', icono: 'Zap', nodos: ['Antiespasmódicos', 'Aceite de menta', 'Amitriptilina a dosis baja'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una alarma con el volumen muy alto',
      parrafos: [
        'Apartas las cajas y le dices a Mónica algo que nadie le había dicho: «Lo que usted tiene existe». Se le aflojan los hombros.',
        'Piensa en la alarma de un carro. Está hecha para sonar si rompen el vidrio. Hay alarmas tan sensibles que suenan cuando pasa una moto. El carro no tiene nada roto; el sensor está mal ajustado. En el intestino irritable pasa algo parecido. Un gas o una comida normales producen una señal que el cerebro recibe como dolor.',
        'Durante años se le llamó trastorno funcional, y mucha gente entendió «inventado». Hoy se habla de **trastornos de la interacción entre el intestino y el cerebro**. El nombre importa: dice dónde está la falla.',
        'También cambió la regla para reconocerlo. En mayo de 2026 salieron los criterios Roma V [1]. Antes se pedía dolor un día a la semana. Ahora bastan **tres días al mes**, y vuelve a contar la molestia, no solo el dolor. Si el dolor es continuo, sin descanso, se piensa en otra cosa. Con ese cambio la proporción de personas con el diagnóstico subió de casi cuatro a ocho y media de cada cien [2]. No se enfermó más gente. Se movió la raya.',
      ],
    },
    {
      titulo: 'El apellido que casi nadie anota',
      parrafos: [
        'El síndrome tiene apellidos: con estreñimiento, con diarrea, mixto y sin clasificar. El apellido decide la caja. Y casi siempre falta.',
        'Un estudio revisó las historias clínicas de trescientas ochenta personas con este diagnóstico en Colombia. **En cuatro de cada cinco no había subtipo.** En ninguna estaban anotados los criterios. ¿Qué les formularon? A la mitad, hidróxido de aluminio, que es para la acidez. A otra mitad, hioscina [3]. La bolsa de Mónica no es un descuido de ella. Es un retrato.',
        'Averiguar el apellido es barato. Se necesita un cuaderno y dos semanas: qué día dolió, cómo fue la deposición, qué comió, qué tomó. Hay una condición que se olvida. **No se puede clasificar a alguien que toma loperamida el lunes y bisacodilo el jueves.** Lo que se ve son las cajas, no la enfermedad.',
        'Le propones eso. Dos semanas sin ninguna de las dos, mientras pide su cita, y un renglón por día. «¿Y si me toca un día feo en la panadería?». Lo escribe también, le dices. Ese renglón es el que más sirve.',
      ],
    },
    {
      titulo: 'Para el dolor, sirva el apellido que sirva',
      parrafos: [
        'El dolor es lo que todos comparten, y hay tres opciones.',
        'Los **antiespasmódicos**, como la hioscina, relajan el músculo. La recomendación existe y es débil, porque las pruebas son de baja calidad [4]. Funcionan mejor si se toman antes de lo que dispara el cólico, por ejemplo una comida, y no todo el día por costumbre. Dan boca seca y pueden estreñir.',
        'El **aceite de menta** sorprende. Cuando se compararon cincuenta y un estudios, quedó de primero para los síntomas en general. Lo siguieron los antidepresivos tricíclicos. Hay que decirlo completo: solo trece de esos estudios tenían bajo riesgo de error [5]. Que quede de primero en una tabla no lo vuelve seguro ni definitivo, y puede dar acidez.',
        'La tercera opción es la que más explicación necesita: la **amitriptilina a dosis baja**. En Inglaterra se la dieron a personas que no habían mejorado con lo primero. Empezaron con diez miligramos por la noche y subieron hasta treinta según la respuesta. A los seis meses estaban mejor que con placebo [6].',
        'Si entregas esa caja en silencio, la persona lee «antidepresivo» y no vuelve. Dile esto: **«A esta dosis no trata la depresión. Baja el volumen de la alarma»**. Cuéntale que da sueño, que por eso es de noche, y que se demora semanas. A quien ya vive con estreñimiento puede empeorárselo.',
      ],
    },
    {
      titulo: 'Con estreñimiento y con diarrea',
      parrafos: [
        'Si manda el **estreñimiento**, se empieza por fibra soluble, como el psilio, y poco a poco. El polietilenglicol ayuda a ir al baño, pero en los estudios de estreñimiento no quitó el dolor [7]. Sirve saberlo: si Mónica va todos los días y le sigue doliendo, no es que falte más laxante. La linaclotida hace las dos cosas [7]. Es el único fármaco con recomendación fuerte en este grupo [8].',
        'Si manda la **diarrea**, primero hay dos exámenes que no pueden faltar. Uno es la prueba de celiaquía en sangre. El otro es la calprotectina en la deposición, que detecta inflamación [9]. Después viene la loperamida: reduce las idas al baño y no se espera de ella que quite el dolor. Su recomendación es débil. La rifaximina, un antibiótico que casi no se absorbe, tiene mejores pruebas [4]. Entre especialistas de América Latina es una de las que más se formulan [10].',
        'La misma lista tiene nombres que quizá nunca veas en tu ciudad: eluxadolina, alosetrón, tenapanor. Que una guía de Estados Unidos los recomiende no significa que se vendan aquí. Antes de mencionarle uno a alguien, averigua si existe.',
        'Hay una sorpresa. Los antidepresivos más conocidos, los que suben la serotonina, **no se recomiendan** para el intestino irritable en ninguno de los dos subtipos [4] [8]. Si alguien los toma por ansiedad, sigue con ellos. Lo que no hay que esperar es que le arreglen el colon.',
      ],
    },
    {
      titulo: 'Lo que se hace pasar por intestino irritable',
      parrafos: [
        'Un diagnóstico que se hace oyendo tiene un riesgo: que alguien deje de oír. Hay cosas que este síndrome no hace. No despierta a la persona a las tres de la mañana para ir al baño. No hace perder peso. No da sangre, ni fiebre, ni anemia. No suele estrenarse a los sesenta años.',
        'Y hay un imitador que está en tu terreno: **los medicamentos**. El olmesartán, para la presión, puede aplanar el intestino delgado después de años de uso. La persona pierde peso y tiene diarrea, y la prueba de celiaquía sale negativa. Al suspenderlo, el intestino se recupera [12]. Algunos antidepresivos se han relacionado con una colitis que solo se ve en la biopsia [11]. La metformina, el magnesio de los antiácidos y las purgas escondidas también cuentan.',
        'Ningún médico tiene la lista completa de lo que compra una persona. Tú sí puedes tenerla. Pregunta siempre qué empezó antes de que empezara la diarrea, aunque hayan pasado años.',
      ],
    },
    {
      titulo: 'El cuaderno de harina',
      parrafos: [
        'Mónica vuelve a los veinte días con un cuaderno manchado de harina. Lo hojean juntos. De catorce días, nueve con dolor. Deposiciones duras casi siempre, pequeñas. La diarrea apareció dos veces, y las dos fueron al día siguiente de un bisacodilo que se tomó «por desespero».',
        'No tenía dos enfermedades que se turnaban. **Tenía estreñimiento, y la diarrea la ponía la caja.** La loperamida del día siguiente la devolvía al comienzo. Con el cuaderno en la mano, la doctora escribió el apellido por primera vez en tres años. Le dejó psilio, hioscina solo antes del almuerzo de los sábados, que es cuando más trabaja, y una cita en un mes. Si no basta, ya hablaron de lo que sigue: hay opciones con recomendación más firme [8].',
        'De las cinco cajas se quedó con una. El omeprazol y el hidróxido de aluminio no tenían nada que hacer ahí. Las otras dos se anulaban entre ellas. «O sea que la mía no estaba en la bolsa», dice. Estaba en el cuaderno.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'La misma enfermedad con dos reglas distintas',
      alt: 'Gráfico de barras: 3,9 % de las personas adultas cumplían los criterios Roma IV y 8,5 % los Roma V.',
      eje: 'Personas adultas que cumplen los criterios, %',
      barras: [
        { etiqueta: 'Roma IV: 1 día por semana', valor: 3.9, rotulo: '3,9 %', tono: 'normal' },
        { etiqueta: 'Roma V: 3 días al mes', valor: 8.5, rotulo: '8,5 %', tono: 'alerta' },
      ],
      nota: 'Son encuestas por internet en personas adultas de varios países. Al leer un estudio, mira con cuál versión se hizo el diagnóstico.',
      fuente: 'Sperber et al., 2026.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Un fármaco para cada problema',
      alt: 'Tabla con el problema principal, el fármaco, la fuerza de la recomendación y lo que se debe explicar.',
      columnas: ['Lo que manda', 'Opción', 'Recomendación', 'Qué explicar'],
      filas: [
        ['Dolor', 'Antiespasmódico', 'Condicional', 'Antes de lo que dispara el cólico'],
        ['Dolor', 'Amitriptilina a dosis baja', 'Condicional', 'De noche; tarda semanas; puede estreñir'],
        ['Estreñimiento', 'Polietilenglicol', 'Condicional', 'Ayuda a ir al baño, no al dolor'],
        ['Estreñimiento', 'Linaclotida', 'Fuerte', 'Puede dar diarrea'],
        ['Diarrea', 'Loperamida', 'Condicional', 'Menos deposiciones, el mismo dolor'],
        ['Diarrea', 'Rifaximina', 'Condicional', 'Es un curso con fórmula, no un uso continuo'],
        ['Cualquiera', 'Antidepresivos que suben la serotonina', 'En contra', 'No los suspendas si son por otra razón'],
      ],
      nota: 'La disponibilidad cambia de un país a otro y conviene comprobarla.',
      fuente: 'Guías AGA, 2022.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Es de verdad un intestino irritable?',
      alt: 'Flujo de tres preguntas: señales de alarma, medicamentos nuevos y relación del dolor con la deposición.',
      preguntas: [
        { pregunta: '¿Hay sangre, pérdida de peso, fiebre, anemia, diarrea de noche o empezó después de los 50?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir para estudio. No cambiar de antiespasmódico.', tono: 'alto' },
          { cuando: 'No', hacer: 'Seguir.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Algún medicamento pudo empezar antes que los síntomas?', respuestas: [
          { cuando: 'Sí', hacer: 'Anotarlo y contárselo a quien lo formuló.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Seguir.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿El dolor va y viene, y se relaciona con ir al baño?', respuestas: [
          { cuando: 'Sí', hacer: 'Diario de dos semanas para encontrar el subtipo.', tono: 'bien' },
          { cuando: 'No', hacer: 'Pensar en otra causa y remitir.', tono: 'alerta' },
        ] },
      ],
      fuente: 'Elaborado con la guía ACG, 2021, y Sperber et al., 2026.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea', titulo: 'La frase que salva la amitriptilina',
      texto: '«A esta dosis no trata la depresión: le baja el volumen a la señal de dolor». Dila antes de que la persona lea la caja en su casa.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una persona alterna loperamida y laxantes según el día. ¿Qué subtipo tiene?',
      opciones: [
        { texto: 'Mixto, porque pasa de un extremo al otro', correcta: false, retro: 'Podría ser, pero los medicamentos producen el mismo vaivén. Falta saber cómo es sin ellos.' },
        { texto: 'Con diarrea, porque es lo que más la afecta', correcta: false, retro: 'El subtipo depende de la forma de la deposición, no de cuál síntoma molesta más.' },
        { texto: 'No se sabe hasta verla sin esos medicamentos', correcta: true, retro: 'Exacto. Dos semanas de diario sin ninguno de los dos aclaran más que otro examen.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un hombre con subtipo de estreñimiento toma polietilenglicol. Va al baño a diario y le sigue doliendo. ¿Qué piensas?',
      opciones: [
        { texto: 'Que el laxante hizo su parte y ahora hay que tratar el dolor', correcta: true, retro: 'Correcto. Es momento de hablar de un antiespasmódico, de la amitriptilina con cuidado o de la linaclotida.' },
        { texto: 'Que necesita el doble de laxante para que ceda el dolor', correcta: false, retro: 'Ya va al baño a diario. Más laxante le dará diarrea y el mismo dolor.' },
        { texto: 'Que el diagnóstico es falso, porque no mejoró del todo', correcta: false, retro: 'El polietilenglicol no quita el dolor, así que esta respuesta era de esperar.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Prepara la explicación de la amitriptilina',
      texto: 'Efectos en el sueño, la boca seca y el corazón, y con qué otros medicamentos se cruza.',
      boton: 'Consultar amitriptilina', ruta: '/vademecum/amitriptilina',
    },
    {
      titulo: 'Practica con una persona como Mónica',
      texto: 'Haz las preguntas, encuentra el subtipo y defiende tu elección.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/sindrome-de-intestino-irritable',
    },
  ],
  ejemploResuelto: {
    titulo: 'Leer un diario de catorce días',
    enunciado: 'Jairo, 38 años, guía de caminatas en Salento, trae su diario. De 14 días tuvo 8 con dolor. En 6 de esos 8 la deposición fue líquida o pastosa y en 2 fue normal. El dolor aparece antes de ir y se calma después. No toma nada. Ya tiene prueba de celiaquía negativa y calprotectina normal.',
    pasos: [
      { titulo: 'Busca alarmas', accion: 'No hay sangre, pérdida de peso ni síntomas de noche.', porque: 'Si hubiera una, el diario se queda en segundo lugar.' },
      { titulo: 'Comprueba la relación', accion: 'El dolor llega antes de ir al baño y cede después.', porque: 'Sin esa relación, no es este síndrome.' },
      { titulo: 'Saca la proporción', accion: '6 de 8 días malos con deposición suelta = 75 %. Ninguna dura.', porque: 'El subtipo sale de la forma de la deposición en los días con síntomas, no del número de visitas.' },
      { titulo: 'Ponle el apellido', accion: 'Con diarrea.', porque: 'Predomina lo suelto y no hay deposiciones duras que lo vuelvan mixto.' },
      { titulo: 'Empareja', accion: 'Loperamida antes de una caminata larga, y un antiespasmódico si el cólico es lo que lo detiene. Si vuelve sin mejoría, que pregunte por rifaximina o amitriptilina.', porque: 'La loperamida resuelve la urgencia; el dolor necesita otra herramienta.' },
    ],
    conclusion: 'El diario convirtió «me va mal del estómago» en un subtipo, y el subtipo en una lista corta de opciones.',
  },
  practica: {
    titulo: 'Explícale la caja a Deisy', objetivo: 3,
    enunciado: 'Deisy, de 33 años, tiene intestino irritable con diarrea. Le formularon amitriptilina de 10 mg por la noche. En el mostrador lee «antidepresivo», se pone roja y dice: «Ese doctor también cree que estoy loca. Mejor deme más hioscina». Conduce una ruta escolar desde las cinco de la mañana.',
    preguntas: [
      '¿Qué le dices sobre el motivo de la fórmula?',
      '¿Qué efecto te preocupa por su trabajo y qué propones?',
      '¿Cuándo debería esperar un cambio y qué hace si no lo nota la primera semana?',
    ],
    pistas: [
      'Piensa en la alarma y su volumen.',
      'Se levanta de madrugada y transporta niños.',
      'El estudio midió la mejoría a los seis meses.',
    ],
    solucion: [
      'Que esa dosis es mucho menor que la usada en depresión y se busca bajar la señal de dolor que sale del intestino. Le creyeron: por eso la formularon.',
      'El sueño de la mañana. Que la empiece un viernes, la tome temprano en la noche y no conduzca si amanece con sueño. Si sigue así, que avise antes de volver a la ruta.',
      'Que tarda semanas y la dosis suele subirse poco a poco. No la duplica por su cuenta ni la suspende al tercer día.',
      'En su caso, lo de estreñir puede incluso ayudar. Le preguntas además por otros medicamentos y por problemas del corazón.',
    ],
  },
  caso: {
    titulo: 'El colon irritable de los sesenta y tres', objetivo: 4,
    contexto: 'Rubén tiene 63 años. Hace cuatro meses le dijeron «colon irritable» en una consulta corta. Hace seis deposiciones líquidas al día, dos de ellas de madrugada, y ha perdido nueve kilos. No ve sangre. La prueba de celiaquía salió negativa. Toma olmesartán para la presión desde hace tres años y viene por más loperamida y por algo «más fuerte».',
    pregunta: '¿Qué es lo más acertado?',
    opciones: [
      { texto: 'Sugerir rifaximina, que tiene mejores pruebas que la loperamida', correcta: false, retro: 'Las tiene para el intestino irritable, y aquí ese diagnóstico no se sostiene: hay pérdida de peso y diarrea nocturna.' },
      { texto: 'Decirle que suspenda el olmesartán hoy y vuelva en dos semanas', correcta: false, retro: 'Sospechas bien. Pero dejaría la presión sin control y nadie estaría siguiendo lo demás que puede tener.' },
      { texto: 'Remitirlo pronto y escribir que el olmesartán puede ser la causa', correcta: true, retro: 'Correcto. Edad, peso y diarrea nocturna piden estudio, y tu nota agrega una causa que se resuelve con un cambio de antihipertensivo.' },
      { texto: 'Darle amitriptilina a dosis baja, porque ya probó lo primero', correcta: false, retro: 'Es una segunda línea para otra enfermedad. Aquí taparía el síntoma y se perdería tiempo.' },
    ],
  },
  errores: [
    { error: 'Decirle a la persona que «son los nervios».', correccion: 'Es un trastorno de la comunicación entre intestino y cerebro. Decirlo así cambia si vuelve o no.' },
    { error: 'Tratar el síntoma de cada día con una caja distinta.', correccion: 'Loperamida y laxante alternados crean el vaivén que quieren corregir. Primero el diario y el subtipo.' },
    { error: 'Entregar amitriptilina sin explicar para qué es.', correccion: 'La persona lee «antidepresivo» y la deja. Se explica la dosis, el horario y el tiempo que tarda.' },
    { error: 'Dar por cerrado el diagnóstico cuando hay pérdida de peso o diarrea nocturna.', correccion: 'Eso no lo hace el intestino irritable. Se remite y se revisan los medicamentos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué cambió en los criterios de 2026 frente a los anteriores?', respuesta: 'Bastan tres días al mes, en lugar de uno por semana, y vuelve a contar la molestia además del dolor. Se excluye el dolor continuo.' },
    { objetivo: 1, pregunta: '¿Cómo se encuentra el subtipo?', respuesta: 'Con un diario de unas dos semanas sobre la forma de la deposición, sin tomar laxantes ni antidiarreicos durante esos días.' },
    { objetivo: 2, pregunta: '¿Qué fármaco tiene la recomendación más firme en el subtipo con estreñimiento?', respuesta: 'La linaclotida, que mejora el estreñimiento y también el dolor. El polietilenglicol ayuda a ir al baño, no al dolor.' },
    { objetivo: 3, pregunta: '¿Cómo explicas la amitriptilina a dosis baja?', respuesta: 'Como un medicamento que baja el volumen de la señal de dolor. Se toma de noche porque da sueño, tarda semanas y la dosis es menor que la usada en depresión.' },
    { objetivo: 4, pregunta: '¿Cuáles síntomas no encajan con un intestino irritable?', respuesta: 'Diarrea que despierta de noche, pérdida de peso, sangre, fiebre, anemia o un comienzo después de los cincuenta.' },
  ],
  resumen: [
    'El intestino irritable es una falla en la comunicación entre intestino y cerebro; los exámenes normales no lo niegan.',
    'Los criterios Roma V, de 2026, piden dolor o molestia tres días al mes, unidos al cambio en la deposición.',
    'El subtipo decide el fármaco, y se encuentra con un diario sin laxantes ni loperamida.',
    'Linaclotida para el estreñimiento, rifaximina o loperamida para la diarrea; antiespasmódico, menta o amitriptilina baja para el dolor.',
    'Pérdida de peso, sangre o diarrea nocturna: se remite. Y se pregunta por olmesartán y otros medicamentos.',
  ],
  referencias: [CORSETTI, SPERBER, HERNANDEZ, AGASIID, BLACK, ATLANTIS, AGACIC, AGASIIE, ACGSII, HANNA, HUSSAIN, KULAI],
  keywords: ['síndrome de intestino irritable', 'criterios Roma V', 'amitriptilina a dosis baja', 'linaclotida', 'rifaximina', 'antiespasmódicos', 'aceite de menta', 'olmesartán y diarrea'],
};
