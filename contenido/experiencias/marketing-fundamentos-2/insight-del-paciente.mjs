/**
 * Unidad 2, clase 1. Insight del paciente y del profesional: investigar antes
 * de comunicar.
 *
 * Leídos en el texto completo de PMC: Busetto y otros, 2020; Golder y otros,
 * 2021, con su figura 1; Gries y Fastenau, 2020, con su figura 2.
 * Resolución 8430 de 1993, artículos 2, 8, 11, 14 y 15, en el PDF del
 * Ministerio de Salud. Ley 1581 de 2012, artículos 5, 6 y 12, en la
 * compilación jurídica del INVIMA.
 *
 * Valencia y su laboratorio son ficticios.
 */
import { GRIES, BUSETTO, GOLDER, LEY1581, RES8430 } from './fuentes.mjs';

export default {
  titulo: 'Insight del paciente y del profesional: investigar antes de comunicar',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda unidad del Curso de Fundamentos del Marketing Farmacéutico. En la primera viste cómo funciona el mercado y quién decide. Ahora empieza el trabajo con las personas. En esta clase vas a aprender a formular una buena pregunta de investigación y a elegir la fuente que la responde. Sin ese paso, cualquier mensaje es una suposición.',
  },
  objetivo: 'Al terminar vas a poder diseñar una pregunta de investigación y elegir la fuente adecuada para entender a un público.',
  gancho: {
    titulo: 'La campaña que nadie había preguntado',
    texto: 'Valencia es gerente de producto en un laboratorio de Medellín. Las ventas de un antidiabético oral llevan un año quietas. En la reunión, el equipo concluye rápido que los médicos no conocen bien su eficacia. La propuesta es una campaña con más visitas y más folletos. Nadie ha hablado todavía con un médico ni con un paciente. ¿Qué tendría que saber Valencia antes de aprobar la campaña?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/modelo-conceptual-de-lo-que-importa-al-paciente-con-mieloma.webp', ancho: 709, alto: 728,
      credito: { fuente: 'Gries KS, Fastenau J. J Patient Rep Outcomes. 2020;4:74, figura 2', url: 'https://doi.org/10.1186/s41687-020-00242-5', licencia: 'CC BY 4.0' },
      alt: 'Diagrama en inglés. A la izquierda, síntomas e impactos como dolor, fatiga, náuseas, dificultad para caminar o preocupación. Las flechas los agrupan en siete conceptos que llegan a la calidad de vida relacionada con la salud.',
      pie: 'Modelo conceptual de lo que afecta a una persona con mieloma múltiple. Los síntomas de la izquierda se agrupan en síntomas de la enfermedad, del tratamiento y en la función física, cognitiva, emocional y de rol. Todos llevan a la calidad de vida, a la derecha. Los autores lo armaron antes de buscar en una red de pacientes qué conceptos aparecían de verdad [1].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/seleccion-de-tuits-sobre-antidiabeticos.webp', ancho: 776, alto: 467,
      credito: { fuente: 'Golder S, Bach M, O\'Connor K, et al. JMIR Diabetes. 2021;6(1):e24681, figura 1', url: 'https://doi.org/10.2196/24681', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés. De 10.308 tuits se quitan 515 duplicados y quedan 9.793. Se toman todos los 686 que no hablan de insulina y una muestra al azar de 3.314 sobre insulina, para un total de 4.000.',
      pie: 'Cómo se armó la muestra de un estudio de escucha social. Casi todos los tuits hablaban de insulina, así que se tomaron todos los demás antidiabéticos y una muestra al azar de los de insulina. Al final se leyeron 4.000. El diagrama muestra que escuchar redes también exige decidir qué se lee [3].',
    },
  ],
  activacion: [
    { pregunta: '¿Alguna vez viste una campaña de salud que no entendía a la gente a la que le hablaba?', respuesta: 'Pasa con frecuencia cuando el mensaje se decide en una oficina. Investigar primero evita gastar en suposiciones.' },
    { pregunta: '¿Qué crees que pesa más en un paciente que deja un medicamento: la eficacia o el costo?', respuesta: 'Depende del grupo. En un estudio de tuits sobre antidiabéticos, el costo fue el tema más comentado, por encima de la eficacia.' },
  ],
  objetivos: [
    'Explicar qué es un insight y por qué se investiga antes de comunicar.',
    'Formular una pregunta de investigación sobre un público concreto.',
    'Elegir el método o la fuente que mejor responde cada pregunta.',
    'Reconocer los límites de la escucha social y las reglas sobre datos de salud.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Insight', definicion: 'Comprensión de las razones detrás de un comportamiento observado. Muchas veces son razones invisibles o sorprendentes que solo aparecen al preguntar [2].' },
    { icono: 'Users', termino: 'Muestreo intencional', definicion: 'Elegir a propósito a los participantes para cubrir todas las variantes relevantes del público, en vez de sacarlos al azar [2].' },
    { icono: 'CheckCircle2', termino: 'Saturación', definicion: 'Punto en el que nuevas entrevistas u observaciones ya no aportan información relevante y se puede dejar de recolectar [2].' },
    { icono: 'Eye', termino: 'Escucha social', definicion: 'Análisis de lo que las personas publican en redes o foros para entender sus percepciones sobre un tema [3].' },
    { icono: 'Lock', termino: 'Dato sensible', definicion: 'Dato que afecta la intimidad de su titular o cuyo mal uso puede discriminarlo. La ley colombiana incluye en esta categoría los datos de salud [4].' },
  ],
  mapa: {
    centro: 'Investigar antes de comunicar',
    ramas: [
      { titulo: 'El insight', icono: 'Search', nodos: ['Razones detrás de la conducta', 'Lo invisible o sorprendente', 'No es una suposición'] },
      { titulo: 'La pregunta', icono: 'Target', nodos: ['Público concreto', 'Decisión que importa', 'Qué no sabemos'] },
      { titulo: 'Los métodos', icono: 'FileText', nodos: ['Documentos', 'Observación', 'Entrevistas y grupos'] },
      { titulo: 'Las redes', icono: 'Eye', nodos: ['Mucho volumen', 'Quién habla no se sabe', 'Muestra sesgada'] },
      { titulo: 'El respeto', icono: 'Lock', nodos: ['Dato sensible', 'Autorización explícita', 'Consentimiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es un insight y por qué no basta con suponer',
      parrafos: [
        'En marketing se habla mucho de insight. Es una palabra en inglés que aquí vamos a usar con un sentido preciso: la comprensión de por qué un público actúa como actúa. No es una opinión del equipo. Es algo que se descubre preguntando, observando o leyendo con método.',
        'Un ejemplo de la investigación en servicios de salud lo muestra bien. En Australia, los pacientes de comunidades aborígenes llegaban tarde o no llegaban a los servicios especializados de los hospitales [2]. Un estudio con entrevistas a pacientes y personal encontró que una de las barreras más importantes era el transporte [2]. Algunos pueblos simplemente no tenían bus hacia el hospital [2].',
        'Los autores explican por qué ese hallazgo exigía entrevistas. Un estudio cuantitativo habría contado pacientes a lo largo del tiempo. También habría podido revisar factores explicativos, pero solo los que ya se conocían o se sospechaban [2]. Para descubrir razones invisibles o sorprendentes hacen falta diseños cualitativos [2].',
        'La suposición también falla con los profesionales. Un estudio de tuits sobre antidiabéticos encontró mensajes positivos sobre los cambios en la dieta entre personas con diabetes tipo 2 [3]. Los autores concluyeron que esas personas podrían estar más abiertas al autocuidado de lo que creen los profesionales de la salud [3]. Lo que el equipo cree saber del público es justo lo que hay que poner a prueba.',
      ],
    },
    {
      titulo: 'La pregunta antes que el método',
      parrafos: [
        'La investigación cualitativa estudia la naturaleza de los fenómenos: cómo se manifiestan, en qué contexto y desde qué perspectiva se perciben [2]. Deja por fuera su magnitud y su frecuencia [2]. Una regla práctica ayuda: lo cualitativo trabaja con palabras y lo cuantitativo, con números [2].',
        'De ahí sale el principio de esta clase. No existe un método objetivamente mejor que otro. El diseño se elige según la pregunta que hay que responder: primero la pregunta, después el método [2]. Esa decisión se documenta cuando se toma y se discute al reportar los resultados [2].',
        'Una buena pregunta de mercado tiene tres partes. Nombra un público concreto, no «los médicos» en general. Señala la decisión o la conducta que importa, como iniciar, cambiar o abandonar un tratamiento. Y declara lo que no sabemos. «¿Por qué los médicos generales de atención primaria tardan en intensificar el tratamiento de la diabetes?» es una pregunta. «¿Cómo vendemos más?» no lo es.',
        'La forma de la pregunta ya indica el camino. Si pregunta cuántos o con qué frecuencia, pide números. Si pregunta por qué o cómo lo viven, pide palabras. Y si lo que interesa es lo que la gente hace y no lo que dice, pide observar [2].',
      ],
    },
    {
      titulo: 'Cuatro fuentes para entender a un público',
      parrafos: [
        'La primera fuente es el estudio de documentos: revisar materiales escritos como guías, informes, normas, archivos o cartas [2]. Para un laboratorio, eso incluye las guías de práctica clínica, la literatura publicada y los datos que ya tiene. Es barato y ordena las preguntas siguientes, pero muestra cómo deberían ser las cosas, no cómo son.',
        'La segunda es la observación. Sirve para conocer el comportamiento real en un lugar, a diferencia del comportamiento que la gente reporta [2]. El observador puede ser parte del lugar o estar afuera, tratando de no influir con su presencia [2]. Ver cómo se atiende una consulta revela cosas que nadie mencionaría en una encuesta.',
        'La tercera son las entrevistas semiestructuradas. Buscan las experiencias, opiniones y motivaciones de una persona, más que los hechos [2]. Usan preguntas abiertas y una guía de temas que se ajusta a medida que el entrevistador aprende [2]. Su ventaja frente a una encuesta escrita es que dejan aparecer temas inesperados [2].',
        'La cuarta son los grupos focales: entrevistas en grupo, por lo general de seis a ocho personas, con un moderador experto [2]. Son rápidos y relativamente baratos, y muestran cómo comparan y comparten ideas los participantes [2]. Tienen riesgos. Puede aparecer el pensamiento de grupo, y los pacientes pueden sentirse intimidados delante de profesionales de la salud [2]. Tampoco son buenos para temas sensibles [2].',
      ],
    },
    {
      titulo: 'Pocas personas bien elegidas y métodos que se combinan',
      parrafos: [
        'En la investigación cualitativa, la muestra no se saca al azar. Se busca que estén presentes todas las variantes relevantes del público, para ver el problema desde el mayor número de ángulos [2]. Por eso se usa el muestreo intencional: el equipo define antes qué tipos de participantes necesita [2].',
        'El tamaño tampoco se fija por adelantado. Se recolecta un poco, se analiza y se vuelve a recolectar para encontrar las variantes que faltan [2]. El proceso sigue hasta que ya no aparece información nueva y relevante. A ese punto se le llama saturación [2].',
        'Los métodos se pueden combinar. En el diseño explicativo secuencial, primero se hace un estudio cuantitativo y luego uno cualitativo que explica sus resultados [2]. En el exploratorio, el cualitativo va primero y orienta el cuestionario que viene después [2]. Medir desde varios ángulos para entender mejor un fenómeno se llama triangulación [2].',
        'Para Valencia, eso se traduce en un orden. Si los datos de venta muestran que el producto se estancó, las entrevistas pueden explicar por qué. Si las entrevistas revelan una barrera, una encuesta puede medir qué tan común es.',
      ],
    },
    {
      titulo: 'La escucha social: mucho volumen y poca certeza sobre quién habla',
      parrafos: [
        'Las redes sociales ofrecen miles de opiniones sin necesidad de reclutar a nadie. Un equipo analizó tuits públicos sobre antidiabéticos publicados entre enero y octubre de 2019 [3]. Codificaron a mano 4.000 tuits, y 1.664 resultaron estar relacionados con la salud [3].',
        'El tema más discutido fue el costo, con el 40,2 % de los tuits de salud [3]. Le siguieron la eficacia, con el 27,9 %, y la disponibilidad, con el 9,5 % [3]. También aparecieron cosas que los pacientes podrían ocultar a sus médicos, como comprar medicamentos en fuentes no oficiales [3]. Los grupos hablaban distinto. El costo y la eficacia dominaban los mensajes sobre diabetes tipo 1; otros tratamientos y las reacciones adversas, los de tipo 2 [3].',
        'Pero la escucha social tiene límites serios. En más de la mitad de los tuits, el 54,4 %, no se pudo saber quién escribía [3]. Solo el 2,7 % venía de profesionales de la salud [3]. El estudio no recogió datos demográficos y los usuarios de esa red tienden a ser más jóvenes que la población general [3].',
        'Otro estudio usó una red digital de pacientes con mieloma múltiple. De 230 pacientes identificados, 126 tenían textos que se podían analizar [1]. La red recogió el 93 % de los conceptos del modelo que los autores habían construido con la literatura [1]. El dolor de espalda apareció temprano, a veces antes del diagnóstico [1]. Sin embargo, la edad mediana de esos pacientes era de 57 años, frente a los 66 a 70 años típicos de la enfermedad [1]. Las redes muestran lo que dicen quienes escriben, no lo que piensa todo el público.',
      ],
    },
    {
      titulo: 'Investigar con respeto: datos de salud y consentimiento',
      parrafos: [
        'Entender a un público no autoriza a usar sus datos de cualquier manera. Para la ley colombiana, los datos relativos a la salud son datos sensibles [4]. Su tratamiento está prohibido salvo excepciones, como la autorización explícita del titular [4]. Otra excepción es la finalidad estadística o científica, siempre que se tomen medidas para suprimir la identidad de las personas [4].',
        'Al pedir la autorización, el responsable debe informar para qué se usarán los datos. También debe decir que responder las preguntas sobre datos sensibles es facultativo [4]. Nadie está obligado a contarle su diagnóstico a una empresa.',
        'Cuando el estudio es una investigación en salud con personas, rige además la Resolución 8430 de 1993. Las instituciones que investigan en humanos deben tener un comité de ética en investigación [5]. La privacidad del participante se protege, y solo se le identifica si los resultados lo requieren y él lo autoriza [5].',
        'La norma clasifica el riesgo. Las entrevistas y los cuestionarios en los que no se identifica a la persona ni se tratan aspectos sensibles de su conducta son investigación sin riesgo [5]. El consentimiento informado explica los objetivos, las molestias y los beneficios, y garantiza la libertad de retirarse sin perjuicio [5]. Incluso el estudio de tuits públicos obtuvo una exención formal de un comité de ética universitario [3].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: '¿Qué método responde tu pregunta?',
      alt: 'Flujo de tres preguntas: si se busca una cifra, si se busca entender razones y si interesa la conducta real.',
      preguntas: [
        {
          pregunta: '¿Tu pregunta empieza por cuántos o con qué frecuencia?',
          respuestas: [
            { cuando: 'Sí, necesito una cifra', hacer: 'Usa datos ya existentes o una encuesta con muestra representativa.', tono: 'normal' },
            { cuando: 'No, quiero entender algo', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Te interesa lo que la gente hace o lo que piensa y siente?',
          respuestas: [
            { cuando: 'Lo que hace en la práctica', hacer: 'Observa el lugar donde ocurre la decisión [2].', tono: 'bien' },
            { cuando: 'Lo que piensa, siente o la motiva', hacer: 'Sigue a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El tema es sensible o íntimo?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Prefiere entrevistas individuales; el grupo inhibe [2].', tono: 'alerta' },
            { cuando: 'No, y me interesa cómo se comparan las ideas', hacer: 'Un grupo focal de seis a ocho personas puede servir [2].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea',
      titulo: 'Primero la pregunta, después el método',
      texto: 'Ningún método es mejor en abstracto. Una encuesta enorme no explica un porqué, y diez entrevistas no dan una prevalencia. Escribe la pregunta antes de elegir la herramienta.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Cuatro fuentes y lo que dan',
      alt: 'Tabla con cuatro fuentes de investigación: documentos, observación, entrevista semiestructurada y grupo focal, con lo que aporta cada una y su cuidado principal.',
      columnas: ['Fuente', 'Lo que aporta', 'Cuidado principal'],
      filas: [
        ['Documentos', 'Cómo deberían ser las cosas según guías, informes y normas [2]', 'No muestran la práctica real'],
        ['Observación', 'La conducta real, no la reportada [2]', 'La presencia del observador puede influir'],
        ['Entrevista semiestructurada', 'Experiencias, opiniones y motivaciones; temas inesperados [2]', 'Exige una guía y un entrevistador que escuche'],
        ['Grupo focal', 'Cómo se comparan y comparten ideas en un grupo [2]', 'Pensamiento de grupo y temas sensibles'],
      ],
      fuente: 'Busetto y otros, 2020 [2].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'De qué hablaban los tuits sobre antidiabéticos',
      alt: 'Cinco barras con el porcentaje de tuits de salud por tema. Costo 40,2 %; eficacia 27,9 %; información 22,2 %; disponibilidad 9,5 %; falta de adherencia 7,5 %.',
      eje: 'Porcentaje de los 1.664 tuits relacionados con la salud',
      barras: [
        { etiqueta: 'Costo', valor: 40.2, rotulo: '40,2 %', tono: 'alerta' },
        { etiqueta: 'Eficacia', valor: 27.9, rotulo: '27,9 %', tono: 'normal' },
        { etiqueta: 'Información y enlaces', valor: 22.2, rotulo: '22,2 %', tono: 'normal' },
        { etiqueta: 'Disponibilidad', valor: 9.5, rotulo: '9,5 %', tono: 'normal' },
        { etiqueta: 'Falta de adherencia', valor: 7.5, rotulo: '7,5 %', tono: 'normal' },
      ],
      nota: 'Un tuit podía tocar más de un tema. Las reacciones adversas vividas aparecieron en apenas el 1,3 %.',
      fuente: 'Golder y otros, 2021 [3].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Por qué el hallazgo del transporte en Australia necesitó entrevistas?',
      opciones: [
        { texto: 'Porque era una razón invisible que un conteo no habría buscado.', correcta: true, retro: 'Correcto. Un estudio cuantitativo solo revisa los factores que ya se conocen [2].' },
        { texto: 'Porque las entrevistas siempre dan resultados más exactos.', correcta: false, retro: 'No hay un método mejor en abstracto. Sirvieron porque la pregunta era un porqué.' },
        { texto: 'Porque los hospitales no tenían registros de pacientes.', correcta: false, retro: 'El problema no era la falta de registros, sino una razón invisible para los datos.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Quieres saber qué pasa de verdad en el mostrador cuando alguien pide un antigripal. ¿Qué método eliges?',
      opciones: [
        { texto: 'Una encuesta a los dueños de droguería.', correcta: false, retro: 'Una encuesta recoge lo que se reporta, no lo que se hace.' },
        { texto: 'La observación del mostrador.', correcta: true, retro: 'Exacto. La observación muestra la conducta real, no la reportada [2].' },
        { texto: 'Un grupo focal con visitadores médicos.', correcta: false, retro: 'Los visitadores no son quienes atienden el mostrador.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál es un límite de la escucha social que mostró el estudio de tuits?',
      opciones: [
        { texto: 'Que en más de la mitad no se supo quién escribía.', correcta: true, retro: 'Correcto. El 54,4 % de los tuits no permitió saber quién escribía [3].' },
        { texto: 'Que casi todos los tuits venían de médicos.', correcta: false, retro: 'Solo el 2,7 % venía de profesionales de la salud.' },
        { texto: 'Que nadie habló del costo de los medicamentos.', correcta: false, retro: 'Al contrario: el costo fue el tema más discutido.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Mira el medicamento desde el paciente', texto: 'Revisa la ficha de metformina en el vademécum y anota tres dudas que un paciente podría tener y que valdría la pena investigar.', boton: 'Ver la ficha', ruta: '/vademecum/metformina' },
    { titulo: 'Escribe preguntas sobre un caso', texto: 'Lee el caso clínico de hipertensión arterial y redacta tres preguntas de investigación sobre lo que vive esa persona, con el método que usarías para cada una.', boton: 'Ver el caso', ruta: '/casos-clinicos/hipertension-arterial' },
  ],
  ejemploResuelto: {
    titulo: 'Valencia investiga antes de aprobar la campaña',
    enunciado: 'Valencia detiene la campaña y diseña un estudio corto para entender por qué el antidiabético no crece.',
    pasos: [
      { titulo: 'Reformular la pregunta', accion: 'Cambia «cómo vendemos más» por «por qué los médicos generales que conocen el producto no lo formulan, y por qué algunos pacientes lo dejan».', porque: 'El diseño se elige según la pregunta, así que la pregunta debe ser concreta [2].' },
      { titulo: 'Empezar por los documentos', accion: 'Revisa las guías vigentes y lo publicado sobre adherencia a antidiabéticos en el país.', porque: 'Los documentos ordenan las preguntas, aunque no muestran la práctica real [2].' },
      { titulo: 'Entrevistar con una muestra intencional', accion: 'Planea entrevistas semiestructuradas con médicos urbanos y rurales, y con pacientes que siguen y que dejaron el tratamiento. Para cuando ya no aparezca nada nuevo.', porque: 'El muestreo intencional busca todas las variantes y la saturación marca el final [2].' },
      { titulo: 'Pedir la autorización correcta', accion: 'Redacta una autorización que dice para qué se usarán los datos y que contestar sobre la salud es voluntario.', porque: 'Los datos de salud son sensibles y exigen autorización explícita [4].' },
      { titulo: 'Medir después', accion: 'Si aparece una barrera, como el costo para el paciente, diseña una encuesta para saber qué tan común es.', porque: 'En el diseño exploratorio, lo cualitativo orienta el cuestionario posterior [2].' },
    ],
    conclusion: 'Si la barrera resulta ser el costo, más folletos sobre eficacia no habrían movido nada. La investigación cambia la campaña antes de pagarla.',
  },
  practica: {
    titulo: 'Tres preguntas, tres métodos',
    objetivo: [2, 3],
    enunciado: 'Una distribuidora quiere lanzar un servicio de domicilios para pacientes crónicos. El equipo tiene tres inquietudes: cuántos pacientes de su zona usan domicilios hoy, por qué algunos desconfían de recibir medicamentos en casa y cómo se entregan en la práctica los pedidos de la competencia.',
    preguntas: [
      'Reescribe la segunda inquietud como una pregunta de investigación completa.',
      '¿Qué método responde mejor la primera inquietud?',
      '¿Qué método responde mejor la tercera?',
    ],
    pistas: [
      'Nombra el público, la conducta y lo que no sabes.',
      'Fíjate si la pregunta pide una cifra o una razón.',
      'Piensa en la diferencia entre lo que se hace y lo que se dice.',
    ],
    solucion: [
      'Por ejemplo: ¿por qué los pacientes crónicos mayores de la zona desconfían de recibir sus medicamentos a domicilio?',
      'Una encuesta o datos ya existentes, porque pide una cifra.',
      'La observación, porque interesa la conducta real y no la reportada [2].',
    ],
  },
  caso: {
    titulo: 'El grupo de pacientes en el auditorio',
    objetivo: [3, 4],
    contexto: 'Un laboratorio quiere saber cómo viven los pacientes los efectos sexuales de un antidepresivo. El equipo propone reunir a doce pacientes en un auditorio, con dos médicos de la empresa presentes, y grabar la conversación para usarla en la publicidad.',
    pregunta: '¿Qué harías con esta propuesta?',
    opciones: [
      { texto: 'Aprobarla, porque un grupo grande da más información.', correcta: false, retro: 'Un grupo así inhibe en temas íntimos y la presencia de médicos puede intimidar [2].' },
      { texto: 'Cambiarla por entrevistas individuales con autorización explícita.', correcta: true, retro: 'Correcto. El tema es sensible y los datos de salud exigen autorización explícita [2,4].' },
      { texto: 'Leer redes sociales y usar los nombres de quienes escriben.', correcta: false, retro: 'Las redes no dicen quién habla y los datos de salud son sensibles [3,4].' },
    ],
  },
  errores: [
    { error: 'Diseñar la campaña con lo que el equipo cree del público.', correccion: 'Lo que se cree es justo lo que hay que poner a prueba; las razones invisibles solo aparecen al investigar [2].' },
    { error: 'Elegir el método antes de escribir la pregunta.', correccion: 'El diseño se elige según la pregunta, no al revés [2].' },
    { error: 'Usar un grupo focal para un tema íntimo.', correccion: 'Los grupos focales no son buenos para temas sensibles; mejor entrevistas individuales [2].' },
    { error: 'Tomar lo que dicen las redes como la opinión de todos los pacientes.', correccion: 'En la escucha social muchas veces no se sabe quién habla y la muestra se inclina hacia quienes más escriben [1,3].' },
    { error: 'Pedir datos de salud sin explicar que responder es voluntario.', correccion: 'La ley exige informar que las respuestas sobre datos sensibles son facultativas [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es un insight en el sentido de esta clase?', respuesta: 'La comprensión verificada de por qué un público actúa como actúa, no una suposición del equipo.' },
    { objetivo: 2, pregunta: '¿Qué tres partes tiene una buena pregunta de investigación de mercado?', respuesta: 'Un público concreto, la decisión o conducta que importa y lo que no sabemos.' },
    { objetivo: 3, pregunta: '¿Qué método eliges si te interesa la conducta real y no la reportada?', respuesta: 'La observación.' },
    { objetivo: 3, pregunta: '¿Cuándo se deja de hacer entrevistas en un estudio cualitativo?', respuesta: 'Cuando se alcanza la saturación: ya no aparece información nueva y relevante.' },
    { objetivo: 4, pregunta: '¿Qué tema dominó los tuits de salud sobre antidiabéticos?', respuesta: 'El costo, con el 40,2 %.' },
    { objetivo: 4, pregunta: '¿Qué tipo de dato son los datos de salud para la ley colombiana?', respuesta: 'Datos sensibles: su tratamiento exige, entre otras excepciones, la autorización explícita del titular.' },
  ],
  resumen: [
    'Un insight es la comprensión de por qué un público actúa como actúa; muchas razones son invisibles hasta que se investiga [2].',
    'Primero se escribe la pregunta y después se elige el método: cifras para cuánto, palabras para por qué, observación para lo que se hace [2].',
    'La muestra cualitativa se elige a propósito y se detiene en la saturación; los métodos se pueden combinar [2].',
    'La escucha social da volumen, pero no dice quién habla ni representa a todo el público [1,3].',
    'Los datos de salud son sensibles: exigen autorización explícita y respeto por la privacidad del participante [4,5].',
  ],
  referencias: [GRIES, BUSETTO, GOLDER, LEY1581, RES8430],
  keywords: ['insight del paciente', 'investigación de mercados farmacéuticos', 'investigación cualitativa', 'escucha social', 'grupo focal', 'datos sensibles de salud'],
};
