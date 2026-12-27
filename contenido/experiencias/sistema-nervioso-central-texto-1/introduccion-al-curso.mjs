/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Página oficial del Fondo Nacional de Estupefacientes (Ministerio de Salud y Protección
 * Social), leída el 27-dic-2026: qué es el FNE, los medicamentos de monopolio del Estado y de
 * control especial, y su trabajo de asistencia técnica en el manejo seguro de opioides.
 * ABECÉ del FNE con el Consejo Profesional de Medicina Veterinaria y Zootecnia, de donde se
 * toman el marco legal (Resolución 1478 de 2006 y Resolución 315 de 2020) y las definiciones
 * de dispensación, estupefaciente y acto administrativo, que son transversales. Texto en
 * PubMed Central: Wu 2023 (barrera hematoencefálica).
 *
 * NO se abrieron: los textos completos de las resoluciones ni datos de carga de enfermedad
 * neurológica en Colombia; la clase no da cifras epidemiológicas.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Introducción al curso: el químico farmacéutico frente a la farmacología del SNC',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta primera clase es el mapa: qué vas a ver, por qué estos medicamentos son distintos de los demás y qué te corresponde a ti en Colombia, donde buena parte de ellos tiene un control legal estricto. Al terminar sabrás por qué un error aquí se nota más y qué puedes hacer para evitarlo.' },
  objetivo: 'El objetivo de esta clase es que ubiques tu papel frente a los medicamentos del sistema nervioso y conozcas el marco que los regula en Colombia.',
  gancho: {
    titulo: 'Tres preguntas que nadie quiere responder',
    texto: 'Una mujer llega con una fórmula de clonazepam escrita en papel común y pregunta por qué no se la pueden entregar. Un hombre dice que su mamá, con cáncer, lleva dos semanas sin su morfina porque «no hay en ningún lado». Y una estudiante pregunta por qué a su abuela, que vive sola, le formularon tres medicamentos que dan sueño. Las tres preguntas son del mismo curso. Y las tres tienen respuesta.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/anuncio-de-tonico-para-los-nervios-1935.webp', ancho: 744, alto: 1346,
      alt: 'Anuncio de prensa de 1935 con el dibujo de un hombre de gafas sentado a su escritorio, bajo un título en sueco y un texto largo.',
      pie: 'Un anuncio sueco de 1935 que promete «nervios fuertes» a los hombres que dirigen empresas. No nombra ninguna enfermedad. Los medicamentos del cerebro se han vendido así durante un siglo, y esa historia explica buena parte del control que hoy tienen.',
      credito: { fuente: 'O’Hagan LA, Runefelt L. J Hist Med Allied Sci. 2024;81(3):255–81, figura 2', url: 'https://doi.org/10.1093/jhmas/jrae033', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/perfil-de-medico-en-documento-de-ventas-de-opioides.webp', ancho: 669, alto: 501,
      alt: 'Diapositiva en inglés titulada perfil del médico, con el nombre tachado, que enumera su personalidad, qué tan accesible es y sus puntos sensibles.',
      pie: 'Diapositiva interna de 2014 de una empresa que vendía un aerosol de fentanilo en Estados Unidos; se conoció por un juicio. Describe a un médico y anota, como punto sensible, «la religión». El blanco de la venta no era el paciente: era quien firmaba la fórmula.',
      credito: { fuente: 'Lee C, Tsui A, Xu S, et al. BMC Public Health. 2024;24:2153, figura 4', url: 'https://doi.org/10.1186/s12889-024-19642-z', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué un error con un medicamento del sistema nervioso suele notarse más que con otros?', respuesta: 'Porque afecta la conciencia, el equilibrio y la respiración. Una dosis de más no da un examen alterado: da una caída, una confusión o un paro respiratorio.' },
    { pregunta: '¿Qué hace que en Colombia muchos de estos medicamentos tengan trámites especiales?', respuesta: 'Que están sometidos a fiscalización por su potencial de abuso y desvío, y por eso los controla el Fondo Nacional de Estupefacientes [1].' },
  ],
  objetivos: [
    'Describir qué cubre el curso y cómo se conecta cada unidad.',
    'Explicar qué hace distintos a los medicamentos del sistema nervioso.',
    'Ubicar el marco colombiano de los medicamentos de control especial.',
    'Reconocer las intervenciones farmacéuticas que más cambian desenlaces aquí.',
  ],
  conceptos: [
    { icono: 'Landmark', termino: 'Fondo Nacional de Estupefacientes', definicion: 'Unidad del Ministerio de Salud que regula las sustancias sometidas a fiscalización y los medicamentos que las contienen [1].' },
    { icono: 'FileLock', termino: 'Medicamento de control especial', definicion: 'El que contiene una sustancia fiscalizada y exige recetario oficial, registros y reportes [2].' },
    { icono: 'HandHeart', termino: 'Dispensación', definicion: 'El acto farmacéutico de entregar el medicamento junto con la información y el asesoramiento para usarlo bien [2].' },
    { icono: 'Brain', termino: 'Barrera hematoencefálica', definicion: 'La pared que separa la sangre del cerebro y decide qué medicamento entra [3].' },
  ],
  mapa: {
    centro: 'El curso',
    ramas: [
      { titulo: 'Bases', icono: 'Brain', nodos: ['Neurotransmisores', 'Barrera y farmacocinética', 'Anestesia'] },
      { titulo: 'Dolor', icono: 'Activity', nodos: ['Opioides', 'Tolerancia y rotación', 'Control especial'] },
      { titulo: 'Otros bloques', icono: 'Layers', nodos: ['Epilepsia', 'Parkinson y demencia', 'Psicofármacos'] },
      { titulo: 'Lo tuyo', icono: 'UserCheck', nodos: ['Dispensar bien', 'Detectar sumas peligrosas', 'Cumplir el control', 'Educar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué vas a ver y en qué orden',
      parrafos: [
        'El curso empieza por lo que explica todo lo demás. En esta primera unidad verás los **neurotransmisores y sus receptores**. También la **barrera hematoencefálica**. Y la **anestesia**, general y local, con un caso de las dos urgencias que más asustan en un quirófano.',
        'Después viene el **dolor**. Cómo funciona y cómo actúan los opioides. Qué pasa con la tolerancia y la dependencia. Y cómo se maneja todo eso en Colombia, donde esos medicamentos son de control especial.',
        'Luego, los grandes bloques clínicos: **epilepsia**, **Parkinson y demencias**, y los **psicofármacos**, que tienen su propio curso pero aparecen aquí en lo esencial.',
        'Verás también por qué estos medicamentos han tenido siempre una relación tensa con la publicidad. El anuncio de 1935 de esta clase prometía nervios fuertes sin nombrar enfermedad alguna, y esa forma de vender nunca desapareció del todo [4].',
        'El hilo que los une es siempre el mismo: qué receptor toca el medicamento, si llega al cerebro, qué le hace el cuerpo y qué puede salir mal.',
        'Y hay un hilo paralelo que no es farmacológico: el **marco legal**. En este grupo, más que en ningún otro, lo que puedes hacer está definido por una norma.',
      ],
    },
    {
      titulo: 'Por qué estos medicamentos son distintos',
      parrafos: [
        'Hay cuatro razones, y conviene tenerlas claras desde el principio.',
        'La primera es **la pared**. El cerebro está protegido por una barrera que decide qué entra [3]. Eso vuelve impredecible lo que en otros órganos sería sencillo: dos medicamentos parecidos pueden comportarse de forma opuesta según crucen o no.',
        'La segunda es **lo que está en juego**. Estos medicamentos tocan la conciencia, el equilibrio, el ánimo y la respiración. Un error no se traduce en un examen alterado: se traduce en una caída, una confusión o un accidente.',
        'Hay una consecuencia curiosa de todo esto: con estos medicamentos aparecen hallazgos que asustan y no significan nada, como una orina de color verde durante una sedación, y otros que parecen menores y sí importan, como un temblor nuevo. Saber cuál es cuál es buena parte del oficio.',
        'La tercera es **el tiempo**. Unos actúan en segundos y otros tardan semanas, y eso cambia por completo lo que hay que explicarle a la persona para que no abandone el tratamiento.',
        'La cuarta es **el control legal**. Muchos de ellos están sometidos a fiscalización, y eso significa recetario oficial, registros, reportes y responsabilidades concretas para el servicio farmacéutico [2].',
      ],
    },
    {
      titulo: 'El marco colombiano, en lo que te toca',
      parrafos: [
        'El **Fondo Nacional de Estupefacientes** es la unidad del Ministerio de Salud encargada de regular las sustancias sometidas a fiscalización y los medicamentos que las contienen [1]. Es quien autoriza, vigila y lleva el control de lo que entra, circula y se usa en el país.',
        'Dos normas se repiten todo el tiempo. La **Resolución 1478 de 2006** fija el control de la importación, la distribución, la dispensación, la compra, la venta, la destrucción y el uso de estas sustancias. La **Resolución 315 de 2020** actualiza los listados de lo fiscalizado, lo de monopolio del Estado y lo de control especial [2].',
        'De ahí salen tres consecuencias prácticas. Primera: se prescriben en **recetario oficial**, no en papel común. Segunda: se llevan **registros y reportes** de lo que entra y sale. Tercera: alguien responde por ellos. Es el **director técnico**, inscrito ante el Fondo o ante el fondo rotatorio de su departamento [2].',
        'Y hay una definición que vale la pena leer con calma, porque es la nuestra. Dispensación es «el acto farmacéutico de entregar los medicamentos al paciente, junto con la información y asesoramiento necesarios para su uso adecuado» [2]. No dice entregar. Dice entregar **con** información.',
        'El Fondo también hace trabajo en terreno. Su página documenta jornadas de asistencia técnica en hospitales sobre el manejo seguro de opioides. En la agenda de esas jornadas están el dolor, la administración segura y el consumo problemático [1].',
      ],
    },
    {
      titulo: 'El otro problema: el que no recibe',
      parrafos: [
        'Es fácil pensar que todo el riesgo está en el exceso. En los medicamentos del sistema nervioso hay un segundo problema, y es el contrario.',
        'El hombre del comienzo, cuya mamá lleva dos semanas sin morfina, no es un caso raro. El acceso a opioides para el dolor depende de una cadena de trámites, existencias y autorizaciones, y cada eslabón que falla deja a alguien con dolor.',
        'La otra cara también existe y conviene mirarla sin ingenuidad. La diapositiva de esta clase viene del análisis de documentos internos de fabricantes de opioides, que perfilaban a los médicos uno por uno para aumentar sus prescripciones [5]. El control nació de episodios así.',
        'Algo parecido pasa con los psicofármacos y los antiepilépticos: una interrupción de tratamiento puede significar una recaída o una convulsión, y muchas veces la causa no es clínica, es administrativa.',
        'Por eso el control no es solo vigilar que no se desvíe: es también **asegurar que llegue a quien lo necesita**. Las dos cosas son parte del mismo trabajo.',
        'Entre esos dos extremos, el desvío y la falta de acceso, está tu trabajo diario. Y casi siempre consiste en lo mismo: anticiparse. Un trámite iniciado con tiempo, un inventario revisado, una llamada hecha antes de que se acabe la caja.',
        'En lo cotidiano, eso significa avisar a tiempo cuando se está agotando un medicamento de control, conocer los plazos de los trámites y no dejar que una persona se entere el día que se le acaba la caja.',
      ],
    },
    {
      titulo: 'Cuatro cosas que hace el farmacéutico aquí',
      parrafos: [
        'Antes de la lista, una idea que ordena el resto. En este grupo, el trabajo farmacéutico no se mide por lo que entregas. Se mide por lo que detectas antes de entregar y por lo que la persona entiende cuando se va.',
        'Terminemos con lo concreto. En este curso vas a volver una y otra vez a cuatro intervenciones.',
        '**Dispensar con información.** Es la definición legal de lo que haces [2]. En este grupo significa decir cuándo empieza el efecto, cuánto tarda, qué no se mezcla y qué hacer si se olvida una dosis.',
        '**Detectar las sumas.** Dos sedantes, un opioide con una benzodiacepina, tres medicamentos que dan sueño en una persona mayor que vive sola. Esa revisión salva más vidas que cualquier dato que memorices.',
        '**Cumplir y sostener el control.** Recetario oficial, registros, inventarios y reportes, con todo lo que eso implica de orden y de tiempo [2].',
        '**Educar y acompañar.** Explicar por qué un antidepresivo tarda semanas, por qué una benzodiacepina no se deja de golpe y por qué el dolor tratado no es una adicción.',
        'Volvamos a las tres preguntas del comienzo. La fórmula en papel común no se puede entregar porque ese medicamento exige recetario oficial [2]. La morfina que no aparece es un problema de acceso que alguien tiene que destrabar, y tú puedes empezar. Y la abuela con tres medicamentos que dan sueño necesita que alguien los sume y llame a su médico. Ninguna de las tres respuestas estaba en una tabla de dosis.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'El curso de un vistazo',
      alt: 'El curso avanza de las bases a la anestesia, el dolor, la epilepsia, el Parkinson y los psicofármacos.',
      columnas: ['Bloque', 'Qué vas a ver', 'Para qué te sirve'],
      filas: [
        ['Bases', 'Neurotransmisores, receptores y barrera [3]', 'Predecir efectos y tiempos'],
        ['Anestesia', 'Inhalados, intravenosos y locales', 'Reconocer sus urgencias y preparar el servicio'],
        ['Dolor', 'Opioides, tolerancia y control especial', 'Dispensar bien y defender el acceso'],
        ['Epilepsia', 'Antiepilépticos y sus interacciones', 'Evitar interrupciones y errores de cambio'],
        ['Parkinson y demencia', 'Levodopa y otros tratamientos', 'Acompañar tratamientos largos'],
        ['Psicofármacos', 'Lo esencial de ansiedad, ánimo y psicosis', 'Explicar tiempos y efectos adversos'],
      ],
      fuente: 'elaborado para la clase con el temario del curso.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Recetario oficial, no papel común',
      texto: 'Un medicamento de control especial exige prescripción en recetario oficial y deja registro. No es un trámite administrativo: es la condición legal para dispensarlo.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Dos normas que conviene ubicar',
      alt: 'La Resolución 1478 de 2006 regula el control de las sustancias fiscalizadas y la Resolución 315 de 2020 actualiza los listados.',
      columnas: ['Norma', 'De qué trata', 'Qué implica para ti'],
      filas: [
        ['**Resolución 1478 de 2006**', 'Control de importación, distribución, dispensación, compra, venta, destrucción y uso de sustancias fiscalizadas [2]', 'Define los procedimientos del servicio farmacéutico'],
        ['**Resolución 315 de 2020**', 'Actualiza los listados de sustancias fiscalizadas, de monopolio del Estado y de control especial [2]', 'Dice qué medicamento entra en el control'],
        ['Vigilancia', 'A cargo del Fondo Nacional de Estupefacientes y los fondos rotatorios [1]', 'Es la entidad que autoriza y a la que se reporta'],
      ],
      nota: 'Confirma siempre la versión vigente: los listados y los trámites se actualizan por circular.',
      fuente: 'página del Fondo Nacional de Estupefacientes [1] y su ABECÉ de medicamentos de control especial [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Llega una fórmula de un medicamento del sistema nervioso',
      alt: 'Se revisa si es de control especial, después las sumas de sedantes y al final la información que se entrega.',
      preguntas: [
        { pregunta: '¿Es un medicamento de control especial?', respuestas: [
          { cuando: 'Sí', hacer: 'Verificar recetario oficial, vigencia y registros antes de entregar [2].', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Seguir con la revisión del resto de la lista.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma otros medicamentos que den sueño o frenen la respiración?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar a quien formuló antes de entregar: los efectos se suman.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preparar la información de la entrega.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La persona sabe cuándo empieza el efecto y qué no debe hacer?', respuestas: [
          { cuando: 'No', hacer: 'Explicarlo: sin eso no hay dispensación, solo entrega [2].', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Confirmar el seguimiento y cuándo vuelve.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con el marco del Fondo Nacional de Estupefacientes [1,2].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué hace que un error con estos medicamentos sea más visible que con otros?',
      opciones: [
        { texto: 'Que siempre son más caros que los demás.', correcta: false, retro: 'El costo varía mucho y no tiene que ver con el riesgo clínico.' },
        { texto: 'Que afectan la conciencia, el equilibrio y la respiración.', correcta: true, retro: 'Por eso el error se ve como una caída, una confusión o un accidente, no como un examen alterado.' },
        { texto: 'Que todos requieren exámenes de sangre frecuentes.', correcta: false, retro: 'Algunos sí, como el litio o ciertos antiepilépticos, pero no es la regla.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una señora lleva dos semanas sin conseguir la morfina de su mamá. ¿Cómo encaja eso en el control de medicamentos?',
      opciones: [
        { texto: 'No encaja: el control solo busca evitar el desvío.', correcta: false, retro: 'El control también debe asegurar la disponibilidad para uso médico legítimo.' },
        { texto: 'Es la otra cara del control: que llegue a quien lo necesita.', correcta: true, retro: 'La falta de acceso a opioides para el dolor es un problema reconocido, y el Fondo trabaja en el manejo seguro de estos medicamentos [1].' },
        { texto: 'Es un problema exclusivo de la familia, que no consultó a tiempo.', correcta: false, retro: 'Casi siempre hay eslabones administrativos de por medio, y ahí el farmacéutico puede intervenir.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira un medicamento de control especial', texto: 'Cómo actúa el clonazepam, qué vigilar y por qué no se suspende de golpe.', boton: 'Consultar la ficha', ruta: '/vademecum/clonazepam' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'La fórmula en papel común',
    enunciado: 'Una mujer de 38 años llega con una fórmula de clonazepam escrita en una hoja de recetario corriente, firmada por un médico. Está molesta: dice que en otra droguería se la entregaron sin problema. Tienes que explicarle y resolver, no solo negarte.',
    pasos: [
      { titulo: 'Empieza por reconocer su molestia', accion: 'Le dices que entiendes, que la fórmula parece válida y que el problema no es ella.', porque: 'Sin eso, la conversación se vuelve un conflicto y nadie escucha.' },
      { titulo: 'Explica la razón, no la regla', accion: 'Le cuentas que ese medicamento está sometido a control y exige recetario oficial [2].', porque: 'Una norma explicada se acepta mejor que una norma recitada.' },
      { titulo: 'Señala qué significa el antecedente', accion: 'Le dices que si en otro lugar se la entregaron así, allí se incumplió.', porque: 'El control existe porque estos medicamentos se desvían, y eso también la protege a ella.' },
      { titulo: 'Resuelve', accion: 'Le indicas cómo obtener la prescripción en el formato correcto y en qué plazo.', porque: 'Negar sin ofrecer salida deja a la persona sin tratamiento.' },
      { titulo: 'Cierra con lo clínico', accion: 'Aprovechas para preguntarle desde cuándo lo toma y quién la controla.', porque: 'Una benzodiacepina de largo plazo sin seguimiento es un problema aparte.' },
    ],
    conclusion: 'Se fue sin el medicamento, pero con la explicación, la ruta y una pregunta clínica que nadie le había hecho.',
  },
  practica: {
    titulo: 'La abuela y los tres medicamentos', objetivo: [4],
    enunciado: 'Una estudiante te cuenta que su abuela de 81 años, que vive sola, toma un antihistamínico viejo para dormir, un relajante muscular por dolor de espalda y clonazepam que le recetaron hace años. Se cayó en la cocina la semana pasada. Ninguno de los tres se lo revisa el mismo médico.',
    preguntas: ['¿Qué tienen en común los tres?', '¿Por qué importa que viva sola?', '¿Qué haces?'],
    pistas: ['Piensa en el efecto, no en el nombre.', 'Piensa en quién la encuentra si se cae.', 'No te corresponde suspender nada.'],
    solucion: [
      '**Los tres deprimen el sistema nervioso.** Dos actúan sobre el mismo freno y el antihistamínico viejo además bloquea acetilcolina, lo que produce confusión en personas mayores.',
      '**Porque una caída sin nadie cerca cambia el desenlace.** Y porque la confusión en casa pasa desapercibida hasta que algo grave ocurre.',
      '**Reúnes la lista y la llevas a quien la controla**, agrupada por efecto. Explicas la caída y el riesgo de la suma. A la nieta le dices que no suspenda nada por su cuenta, sobre todo el clonazepam, que no se deja de golpe.',
    ],
  },
  caso: {
    titulo: 'Se está agotando el medicamento', objetivo: [3],
    contexto: 'En el inventario ves que quedan existencias de un medicamento de control especial para unos diez días, y hay pacientes en tratamiento continuo. El trámite de reposición puede tardar más que eso.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Esperar a que se agote del todo y avisar en ese momento.', correcta: false, retro: 'Cuando se agota ya hay pacientes sin tratamiento, y el trámite tarda igual.' },
      { texto: 'Iniciar ya el trámite y avisar.', correcta: true, retro: 'El control también busca la disponibilidad para uso médico legítimo [1]: anticiparse es parte del trabajo.' },
      { texto: 'Repartir lo que queda en dosis menores entre todos.', correcta: false, retro: 'Eso no es decisión del servicio farmacéutico y deja a todos subtratados.' },
      { texto: 'Sugerir a los pacientes que lo compren en otra ciudad.', correcta: false, retro: 'Traslada el problema a la familia y no resuelve el desabastecimiento.' },
    ],
  },
  errores: [
    { error: 'Tratar la dispensación como una entrega.', correccion: 'La definición incluye la información y el asesoramiento para usar bien el medicamento [2].' },
    { error: 'Ver el control especial solo como papeleo.', correccion: 'Es el marco legal que permite usar estos medicamentos y evitar su desvío [1,2].' },
    { error: 'Pensar que el único riesgo es el exceso.', correccion: 'La falta de acceso al tratamiento del dolor es el otro problema, y también es tuyo.' },
    { error: 'Revisar la lista de medicamentos por nombres comerciales.', correccion: 'Agrupar por efecto muestra las sumas de sedantes que nadie había visto.' },
    { error: 'Dar por hecho que la persona sabe cuándo empieza el efecto.', correccion: 'En este grupo, esa información decide si el tratamiento se sostiene o se abandona.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Con qué empieza el curso y por qué?', respuesta: 'Con neurotransmisores, barrera y anestesia, porque explican los tiempos y los efectos de todo lo demás.' },
    { objetivo: 2, pregunta: 'Menciona dos razones por las que estos medicamentos son distintos.', respuesta: 'La barrera que decide qué entra al cerebro y lo que está en juego: conciencia, equilibrio y respiración.' },
    { objetivo: 3, pregunta: '¿Qué es el Fondo Nacional de Estupefacientes?', respuesta: 'La unidad del Ministerio de Salud que regula las sustancias fiscalizadas y los medicamentos que las contienen.' },
    { objetivo: 3, pregunta: '¿Qué exige un medicamento de control especial?', respuesta: 'Recetario oficial, registros y reportes, con un responsable inscrito ante el Fondo.' },
    { objetivo: 4, pregunta: '¿Qué significa dispensar, según la norma?', respuesta: 'Entregar el medicamento junto con la información y el asesoramiento para su uso adecuado.' },
    { objetivo: 4, pregunta: 'Nombra dos intervenciones que cambian desenlaces aquí.', respuesta: 'Detectar la suma de sedantes y explicar cuándo empieza el efecto de cada medicamento.' },
  ],
  resumen: [
    'El curso va de las **bases** a la anestesia, el dolor, la epilepsia, el Parkinson y los psicofármacos.',
    'Estos medicamentos son distintos por **la barrera**, por lo que está en juego, por sus tiempos y por su control legal.',
    'En Colombia, el **Fondo Nacional de Estupefacientes** regula las sustancias fiscalizadas [1].',
    'El control tiene dos caras: evitar el desvío y **asegurar el acceso** de quien necesita el tratamiento.',
    'Dispensar, según la norma, es entregar **con información y asesoramiento** [2].',
  ],
  referencias: [
    { cita: 'Fondo Nacional de Estupefacientes, Ministerio de Salud y Protección Social. Portal institucional: medicamentos de control especial y monopolio del Estado [Internet]. Bogotá: Minsalud [citado 27 dic 2026]. Disponible en: https://fne.minsalud.gov.co/', url: 'https://fne.minsalud.gov.co/' },
    { cita: 'Fondo Nacional de Estupefacientes, Consejo Profesional de Medicina Veterinaria y Zootecnia de Colombia. ABECÉ para el uso de medicamentos de control especial [Internet]. Bogotá: Minsalud [citado 27 dic 2026]. Disponible en: https://fne.minsalud.gov.co/', url: 'https://fne.minsalud.gov.co/' },
    { cita: 'Wu D, Chen Q, Chen X, Han F, Chen Z, Wang Y. The blood-brain barrier: structure, regulation, and drug delivery. Signal Transduct Target Ther. 2023;8:217.', url: 'https://doi.org/10.1038/s41392-023-01481-w' },
    { cita: 'O’Hagan LA, Runefelt L. “Nerves Need Nourishment”: Advertising Phospho-Energon Pills in Early Twentieth-Century Sweden. J Hist Med Allied Sci. 2024;81(3):255-81.', url: 'https://doi.org/10.1093/jhmas/jrae033' },
    { cita: 'Lee C, Tsui A, Xu S, Apollonio DE. Evaluation of the strategies opioid manufacturers used to recruit health professionals and encourage overprescribing: an analysis of industry documents. BMC Public Health. 2024;24:2153.', url: 'https://doi.org/10.1186/s12889-024-19642-z' },
  ],
  keywords: ['farmacología del sistema nervioso central', 'medicamentos de control especial', 'Fondo Nacional de Estupefacientes', 'Resolución 1478 de 2006', 'dispensación', 'rol del químico farmacéutico', 'acceso a opioides'],
};
