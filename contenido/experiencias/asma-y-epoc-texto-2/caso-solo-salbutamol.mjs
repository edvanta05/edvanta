/**
 * El caso de Maritza, el de Pedronel y todo lo que se cuenta de ellos es ficticio.
 *
 * Fuentes abiertas el 22-dic-2026:
 *   texto completo: resumen ejecutivo de GINA 2026 (Reddel 2026) y Nwaru 2020
 *     (SABINA, Suecia);
 *   leídas en sus partes clave, en PubMed Central: Hsieh 2023 y Liegeois 2025.
 * Solo resumen: Visser 2024, McEwin 2026, Gildon 2018, Crcarevska 2026, Suissa
 *   2000, Cochrane de Crossingham 2021, PRACTICAL (Hardy 2019) y MANDALA (Papi 2022).
 *
 * GINA 2026 no se abrió en su página: se cita por el artículo de su comité
 * científico.
 *
 * Cálculos propios: 14 × 200 = 2.800 inhalaciones; 2.800 ÷ 365 = 7,7 al día;
 * 7,7 × 7 = 53,7 por semana. Pedronel: 5 × 200 = 1.000 al año, 2,7 al día; budesonida
 * retirada 3 de 12 meses = 25 %. Crossingham: 109 − 52 = 57 por cada 1.000;
 * 1.000 ÷ 57 = 17,5.
 *
 * Lo que no se da por falta de comprobación: puntos de corte del cuestionario de
 * control del asma y qué inhaladores están registrados o cubiertos en Colombia. La
 * clase usa las cuatro preguntas de control de GINA.
 *
 * Diferencia entre fuentes: el grupo de mayor consumo en Nwaru es de once envases o
 * más al año, y mide muerte por cualquier causa.
 */

import { VISSER, GINA, CROSSINGHAM, NWARU, HSIEH, LIEGEOIS, MCEWIN, SUISSA, PRACTICAL, MANDALA, CRCAREVSKA, GILDON } from './fuentes.mjs';

export default {
  titulo: 'Caso: paciente con asma que solo usa salbutamol y presenta sobreuso',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Llegaste al final de la unidad, y te doy la bienvenida al caso clínico del Curso de Farmacoterapia del Asma y la EPOC. Hoy no hay medicamento nuevo que aprender. Hay una panadera de Manizales, un historial de compras y una decisión que tomar en menos de quince minutos. Vas a usar todo lo que vimos: las familias, el conteo, los corticoides y la forma de conversar.' },
  objetivo: 'El objetivo de esta clase es que resuelvas, paso a paso, el caso de una persona con asma que solo usa salbutamol: descartar la urgencia, medir el sobreuso, buscar la causa, proponer una salida y hacer seguimiento.',
  gancho: {
    titulo: 'El catorce',
    texto: 'Son las nueve de la mañana en Manizales y Maritza entra con harina en las pestañas. Es panadera. Tiene treinta y ocho años y asma desde la adolescencia. «Mi salbutamol de siempre», pide, y pone los billetes exactos. Tú abres el historial por costumbre. Es el envase número catorce en doce meses. No hay ningún otro inhalador en la lista. Ninguno. «¿Cómo ha estado?», preguntas. «Divinamente. Con este me controlo». Tose, se da la vuelta, dispara dos veces frente a la vitrina y sonríe. «¿Ve? Ya». Detrás de ella hay tres personas en la fila.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Tres personas del servicio farmacéutico revisan cajas y las leen con un lector de códigos; una de ellas organiza los estantes.',
      pie: 'El registro de lo que se entrega guarda señales clínicas. Solo sirven si alguien las mira.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/bronquio-normal-y-asma-fatal.webp', ancho: 642, alto: 353,
      alt: 'Dos cortes de bronquio vistos al microscopio. El primero, sin asma, tiene la luz abierta y la pared delgada. El segundo, de una persona que murió por asma, tiene mucho músculo y la luz tapada por moco.',
      pie: 'Dos bronquios al microscopio. El primero, de una niña o un niño de once años sin asma, está abierto. El segundo es de alguien de quince años que murió por asma: más músculo, pared gruesa y un tapón de moco que cierra el paso. Los rótulos están en inglés [5].',
      credito: { fuente: 'Hsieh A, Assadinia N, Hackett TL. Front Physiol. 2023;14:1113100, figura 1', url: 'https://doi.org/10.3389/fphys.2023.1113100', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tapon-de-moco-en-asma.webp', ancho: 436, alto: 360,
      alt: 'Seis cortes de bronquio al microscopio en dos filas: la primera de asma y la segunda de EPOC. En cada fila hay un bronquio sin enfermedad, uno enfermo y abierto, y uno enfermo y lleno de moco.',
      pie: 'Seis bronquios. La primera fila es de asma y la segunda de EPOC. En cada una, de izquierda a derecha: sin enfermedad, enfermo pero abierto, y tapado por moco. Relajar el músculo no destapa el último [6].',
      credito: { fuente: 'Liegeois MA, Hsieh A, Al-Fouadi M, et al. J Clin Invest. 2025;135(6):e186889, figura 2', url: 'https://doi.org/10.1172/JCI186889', licencia: 'CC BY 4.0', cambios: 'Recorte: solo los paneles A a F.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Antes de seguir: ¿cuáles serían tus tres primeras preguntas para Maritza?',
      respuesta: 'Anótalas y compáralas al final. Una debería buscar peligro inmediato, otra debería medir el control y otra debería averiguar por qué no usa nada más.',
    },
    {
      pregunta: 'Una alarma de humo suena todos los días en una panadería. ¿Qué harías: quitarle la batería o mirar el horno?',
      respuesta: 'Mirar el horno, claro. Pues el salbutamol, usado solo, le quita el sonido a la alarma.',
    },
  ],
  objetivos: [
    'Descartar en el primer minuto una crisis que necesite urgencias.',
    'Convertir el historial de compras en consumo diario y nivel de riesgo.',
    'Averiguar por qué la persona usa solo el rescate y qué la está enfermando.',
    'Redactar una remisión clara con las alternativas que tienen respaldo.',
    'Planear el seguimiento y saber cuándo intervenir antes.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Historial de entregas', definicion: 'La lista de lo que se ha llevado una persona. En Holanda, cuatro de cada cinco personas señaladas por ese historial confirmaron que usaban demasiado rescate [1].' },
    { icono: 'Target', termino: 'Control del asma', definicion: 'Lo que pasó en las últimas cuatro semanas. GINA mira cuatro cosas: síntomas de día, despertares, uso del rescate y limitación [2].' },
    { icono: 'Users', termino: 'Asma ocupacional', definicion: 'Asma causada o empeorada por algo del trabajo, como la harina. La pista es que mejora los días libres. Si se sospecha, se remite pronto [2].' },
    { icono: 'RefreshCw', termino: 'Rescate con antiinflamatorio', definicion: 'Un solo inhalador que alivia y desinflama a la vez, cada vez que hay síntomas. El más estudiado es budesonida con formoterol [3].' },
  ],
  mapa: {
    centro: 'Catorce envases en un año',
    ramas: [
      { titulo: '1. ¿Es urgencia?', icono: 'AlertTriangle', nodos: ['Habla en frases', 'Respira sin esfuerzo', 'El alivio dura'] },
      { titulo: '2. ¿Cuánto usa?', icono: 'Calculator', nodos: ['2.800 inhalaciones al año', 'Casi ocho al día', 'Grupo de mayor riesgo'] },
      { titulo: '3. ¿Por qué?', icono: 'Search', nodos: ['Miedo o costo', 'Nadie se lo explicó', 'Harina en el trabajo'] },
      { titulo: '4. ¿Qué se propone?', icono: 'FileText', nodos: ['Siempre con corticoide', 'Nota corta al médico', 'No quitar el rescate'] },
      { titulo: '5. ¿Y después?', icono: 'RefreshCw', nodos: ['Llamar en dos días', 'Revisar al mes', 'Contar envases'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primer minuto: ¿hay fuego ahora?',
      parrafos: [
        'La fila espera, pero esto va primero. Antes de hablar del año, miras el ahora. ¿Maritza dice frases completas? ¿Levanta los hombros para respirar? ¿Tiene los labios de su color? ¿El alivio le dura lo de siempre, o ya necesita repetirlo a la media hora?',
        'Ella habla de corrido, camina bien y te cuenta un chiste. No es una crisis. Si lo fuera, la conversación se acaba ahí: salbutamol con cámara, una llamada y urgencias. **Nadie hace educación con alguien que se está ahogando.**',
        'Queda una pregunta más, y se hace en voz baja. «¿Alguna vez ha estado hospitalizada o le han puesto un tubo por el asma?». Contesta que hace dos años pasó una noche en urgencias. Le dieron nebulizaciones, unas tabletas y la mandaron a casa con el salbutamol. El resumen de GINA 2026 pide justo lo contrario: que nadie salga de una crisis sin un tratamiento que lleve corticoide inhalado, y que se revise todo en los días siguientes [2]. Ahí empezó este caso.',
      ],
    },
    {
      titulo: 'Segundo minuto: la cuenta',
      parrafos: [
        'Catorce envases de doscientas inhalaciones son dos mil ochocientas. Repartidas en el año, casi ocho cada día. Ella dijo «divinamente». El historial dice otra cosa, y no la está acusando: le está mostrando algo que ella no ve.',
        '¿Qué significa ese número? En Suecia, las personas que retiraban once envases o más al año tuvieron más del doble de muertes que quienes retiraban dos o menos [4]. Es un grupo, no un destino. Maritza no está condenada. Está en la lista de las personas que hay que atender hoy y no el mes entrante.',
        'Luego haces las cuatro preguntas de control sobre el último mes. Síntomas de día: todos los días. Despertares: dos o tres por semana. Rescate: a diario. Limitación: ya no sube a pie desde el centro. Para GINA, con tres o cuatro respuestas de esas el asma no está controlada [2]. Ella tiene las cuatro. **«Me controlo con este» quería decir «me aguanto con este».**',
      ],
    },
    {
      titulo: 'Tercer minuto: mirar el horno',
      parrafos: [
        'En la panadería de Maritza hay una alarma de humo. Si suena y alguien le quita la batería, vuelve el silencio y el pan se sigue quemando. El salbutamol le ha quitado el sonido a su asma durante años. Lo que hay detrás es esto: músculo grueso, pared inflamada y, en los casos peores, moco que tapa el bronquio por completo [5].',
        'Ese moco importa. El tapón es espeso, está pegado a la pared y lleno de células de la inflamación [6]. Relajar un músculo no lo deshace. Por eso hay crisis en las que el salbutamol de toda la vida, de pronto, no hace nada. No falló el inhalador. Era lo único que había.',
        'Ahora, la pregunta que casi nadie hace: «¿Y por qué no usa otro?». En un estudio con personas que usaban demasiado rescate, algunas conocían el riesgo y aun así no hacían nada [7]. Regañar no sirve con quien ya sabe. Maritza mira la harina de sus manos. «Una vez me dieron uno anaranjado. Mi mamá dijo que eso era cortisona y que me iba a hinchar. Además, no me hacía nada».',
        'Falta el horno de verdad. «¿Cuándo está peor?». «A las tres de la mañana, cuando cierno la harina». «¿Y en vacaciones?». Se queda pensando. «En Coveñas no lo usé ni una vez». Esa respuesta cambia el caso. La harina puede estar causando o empeorando su asma, y GINA pide remitir pronto cuando se sospecha del trabajo [2].',
      ],
    },
    {
      titulo: 'Las salidas que tienen respaldo',
      parrafos: [
        'Todas empiezan igual: el salbutamol deja de estar solo. En Canadá, por cada envase más de corticoide inhalado al año bajó la muerte por asma [8]. No hace falta que Maritza elija un inhalador. Eso lo hace el médico. Pero conviene que tú sepas qué opciones le puedes nombrar.',
        'La primera ruta usa un solo aparato, budesonida con formoterol. Sirve para aliviar y, según la gravedad, también se usa todos los días. En asma leve, usarlo solo cuando hay síntomas dejó menos de la mitad de las crisis que el alivio solo [3]. Y frente a budesonida diaria más un alivio aparte, también hubo menos crisis graves [9]. GINA la prefiere [2]. Para alguien que ama su rescate tiene una ventaja enorme: cada alivio trae su antiinflamatorio.',
        'La segunda ruta es la clásica: un corticoide inhalado todos los días, solo o con un broncodilatador largo, y el salbutamol aparte. Funciona si la persona se lo aplica. También se estudió un rescate que junta salbutamol y budesonida, con menos crisis graves [10].',
        'Con síntomas diarios y despertares, Maritza no parece tener asma leve. Lo más probable es que necesite algo cada día. **Por eso remites con el dato completo, y no recomiendas un inhalador en el mostrador.**',
      ],
    },
    {
      titulo: 'La nota de seis renglones',
      parrafos: [
        'Un buen informe se lee en veinte segundos. Escribes: «Mujer de treinta y ocho años con asma. Catorce salbutamol en doce meses, sin corticoide inhalado. Síntomas diarios, dos o tres despertares por semana. Una atención en urgencias hace dos años. Empeora al cernir harina y mejora en vacaciones. Solicito valoración esta semana para iniciar tratamiento con corticoide inhalado y estudiar relación con el trabajo».',
        'No dice «sugiero suspender el salbutamol». Eso la dejaría sin alivio mientras tanto. Tampoco dice qué marca usar. Da los hechos y pide dos cosas concretas.',
        'Le entregas el envase catorce. Sí, se lo entregas. Le muestras cómo agitar antes de cada disparo y le explicas que el corticoide inhalado no es la cortisona de la que hablaba su mamá: la dosis es pequeña y va al pulmón. Lo más común es la ronquera, y con cámara y enjuague se puede reducir. Y le dejas escrito cuándo no esperar: si no puede terminar una frase, si el alivio no le dura, si se despierta ahogada y no mejora. GINA pide que toda persona con asma tenga ese plan en la mano [2].',
      ],
    },
    {
      titulo: 'Lo que pasa después',
      parrafos: [
        'La llamas a los dos días. La vio el médico. Le formuló budesonida con formoterol, una inhalación por la mañana y otra por la noche, y la misma para aliviar. También la mandó a salud laboral. Maritza duda. «¿Entonces ya no uso el azul?». Le confirmas que con ese esquema el alivio es el mismo aparato, y que anote cuántas veces lo necesita. Si un día suma más de doce inhalaciones, consulta ese mismo día [2].',
        'Al mes la revisas en el servicio. Le pides que lo use delante de ti. Sopla dentro del aparato antes de aspirar. Lo corriges. Vale la pena: en farmacias de Macedonia del Norte, el uso correcto subió de siete a casi nueve de cada diez personas entre la primera y la segunda visita [11]. En una clínica de Estados Unidos, el farmacéutico que atendía los pedidos de rescate logró facilitar una cita de control para la mitad de las familias [12]. Es un trabajo sencillo que casi nadie hace.',
        'A los tres meses, el historial de Maritza tiene cero salbutamol. En la panadería, un compañero se encarga de cernir y ella usa mascarilla. Todavía tose algunos lunes, y el especialista no ha terminado el estudio. No todo está resuelto.',
        'Una mañana deja sobre el mostrador una bolsa tibia. «Es de la primera hornada», dice. «Hoy la amasé yo, y no sonó la alarma». Tú miras la bolsa, miras la lista y borras una marca roja que llevaba allí catorce envases.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1, titulo: 'El primer minuto',
      alt: 'Diagrama de decisión: si la persona no completa frases o el alivio no dura, va a urgencias; si está estable, se revisa si tuvo crisis graves y se continúa con la cuenta.',
      preguntas: [
        { pregunta: '¿Completa frases y respira sin esfuerzo?', respuestas: [
          { cuando: 'No', hacer: 'Salbutamol con cámara y urgencias. La educación espera.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Pregunta cuánto dura el alivio.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El alivio dura menos que antes o necesita repetir muy seguido?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración médica hoy mismo.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pregunta por crisis anteriores.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Ha estado hospitalizada, intubada o en urgencias por asma?', respuestas: [
          { cuando: 'Sí', hacer: 'Tiene más riesgo. Cita en días, no en semanas.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue con la cuenta y las cuatro preguntas.', tono: 'normal' },
        ] },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Las cuatro preguntas del último mes',
      alt: 'Tabla con las cuatro preguntas de control del asma según GINA, lo que respondió Maritza y si suma o no.',
      columnas: ['Pregunta', 'Lo que respondió Maritza', '¿Suma?'],
      filas: [
        ['¿Síntomas de día más de dos veces por semana?', 'Todos los días', 'Sí'],
        ['¿Algún despertar por asma?', 'Dos o tres por semana', 'Sí'],
        ['¿Alivio más de dos veces por semana?', 'Varias veces al día', 'Sí'],
        ['¿Alguna actividad limitada?', 'Ya no sube a pie', 'Sí'],
      ],
      nota: 'Ninguna: bien controlada. Una o dos: control parcial. Tres o cuatro: no controlada. Resultado de Maritza: cuatro.',
      fuente: 'Reddel HK, et al. Am J Respir Crit Care Med. 2026;212(12):2919-42.',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Aliviar solo, o aliviar y desinflamar',
      alt: 'Gráfico de barras: con alivio solo, 109 de cada 1.000 personas con asma leve tuvieron una crisis que necesitó corticoide en tableta; con budesonida y formoterol a demanda, 52.',
      eje: 'Personas con una crisis que necesitó corticoide en tableta, por cada 1.000',
      barras: [
        { etiqueta: 'Alivio de acción rápida, solo', valor: 109, rotulo: '109', tono: 'alto' },
        { etiqueta: 'Budesonida con formoterol, a demanda', valor: 52, min: 40, max: 68, rotulo: '52', tono: 'bien' },
      ],
      nota: '2.997 personas con asma leve. Maritza está peor que ellas: el dato muestra la dirección, no lo que le pasará.',
      fuente: 'Crossingham I, et al. Cochrane Database Syst Rev. 2021;5(5):CD013518.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6, titulo: 'El seguimiento de Maritza',
      alt: 'Línea de tiempo del seguimiento: día cero, remisión; día dos, llamada; mes uno, revisión de técnica; mes tres, conteo de envases y revisión médica.',
      hitos: [
        { cuando: 'Día 0', titulo: 'Entrega y nota', texto: 'Se entrega el rescate, se escribe la remisión y se dejan las señales de urgencia.', tono: 'alerta' },
        { cuando: 'Día 2', titulo: 'Llamada', texto: '¿La vieron? ¿Qué le formularon? ¿Entendió cuál es para aliviar?', tono: 'normal' },
        { cuando: 'Mes 1', titulo: 'Técnica y control', texto: 'Muestra cómo lo usa. Se repiten las cuatro preguntas.', tono: 'normal' },
        { cuando: 'Mes 3', titulo: 'Nuevo conteo', texto: 'Envases retirados, trabajo y cita con el especialista.', tono: 'bien' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Se entrega y se remite: las dos cosas',
      texto: 'Entregar sin preguntar deja todo igual. Negar el rescate pone en peligro. Lo que cambia la historia es entregar, contar, escribir y llamar. Tres envases o más en un año ya activan ese camino.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Imagina que Maritza hubiera entrado hablando de a dos palabras y con el inhalador recién usado sin efecto. ¿Qué haces?',
      opciones: [
        { texto: 'Le explicas el riesgo del sobreuso y llamas a su médico para pedir una cita.', correcta: false, retro: 'Eso es para después. Ahora no le entra aire, y su rescate no respondió.' },
        { texto: 'Le vendes un segundo inhalador, por si el primero estaba vacío, y observas.', correcta: false, retro: 'Pierdes minutos. Puedes usar otro con cámara, pero mientras llega la ambulancia.' },
        { texto: 'Pides ayuda, das salbutamol con cámara y la envías a urgencias.', correcta: true, retro: 'Correcto. No completar frases y no responder al rescate son señales de crisis grave.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Cuál dato del relato de Maritza obliga a remitirla también a salud laboral?',
      opciones: [
        { texto: 'Que empeora al cernir harina y mejora en vacaciones.', correcta: true, retro: 'Esa es la pista clásica. Si el trabajo la enferma, ningún inhalador basta por sí solo.' },
        { texto: 'Que tiene asma desde la adolescencia y nunca la dejó del todo.', correcta: false, retro: 'Tener asma de antes no lo descarta: el trabajo puede empeorar un asma que ya existía. Pero la pista es otra.' },
        { texto: 'Que su mamá le dijo que el corticoide la iba a hinchar.', correcta: false, retro: 'Eso explica por qué no usa tratamiento. Es una barrera, no una exposición.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Cuál frase no debería ir en la nota para el médico?',
      opciones: [
        { texto: '«Catorce envases de salbutamol en doce meses, sin corticoide inhalado».', correcta: false, retro: 'Es el dato central. Debe ir, y de primero.' },
        { texto: '«Le suspendí el salbutamol hasta que usted la valore».', correcta: true, retro: 'Exacto: esa no va, porque eso no se hace. La dejarías sin alivio.' },
        { texto: '«Se despierta ahogada dos o tres veces por semana».', correcta: false, retro: 'Debe ir. Le muestra la gravedad y ayuda a elegir el tratamiento.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Resuelve otro caso de asma', texto: 'Hazlo con la misma ruta: urgencia, cuenta, causa, propuesta y seguimiento.', boton: 'Ir al caso de asma', ruta: '/casos-clinicos/asma' },
    { titulo: 'Cierra la unidad con el examen', texto: 'Reúne broncodilatadores, corticoides y controladores en un solo intento. Si fallas una, vuelve a la clase de esa familia.', boton: 'Hacer el examen avanzado', ruta: '/examenes/examen-avanzado-de-asma-y-epoc' },
  ],
  ejemploResuelto: {
    titulo: 'Del historial al riesgo, con lápiz',
    enunciado: 'El sistema muestra catorce envases de salbutamol en doce meses, cada uno de 200 inhalaciones. Maritza dice que nadie más usa su inhalador y que no los ha perdido.',
    pasos: [
      { titulo: 'Total del año', accion: '14 por 200 son 2.800 inhalaciones.', porque: 'Primero la cantidad completa. Así no te enredas con las unidades.' },
      { titulo: 'Por día', accion: '2.800 entre 365 son 7,7 inhalaciones.', porque: 'Es el número que ella puede reconocer: casi cuatro veces al día, de a dos.' },
      { titulo: 'Por semana, contra la meta', accion: '7,7 por 7 son cerca de 54. La meta de GINA es no necesitar alivio más de dos veces por semana.', porque: 'La distancia se ve sola. No hace falta agregar adjetivos.' },
      { titulo: 'Ubica el riesgo', accion: 'Está en el grupo de once envases o más: 2,35 veces las muertes de quienes usan dos o menos.', porque: 'Sirve para decidir la prisa de la cita. No se le dice a la paciente como sentencia.' },
    ],
    conclusion: 'Con lápiz y un historial ya sabes tres cosas: usa demasiado, no está controlada y su cita es para esta semana. Lo que no sabes es por qué. Eso solo lo responde ella.',
  },
  practica: {
    titulo: 'Pedronel dice que sí lo usa',
    objetivo: [2, 4],
    enunciado: 'Pedronel tiene cincuenta y dos años y pinta carros en Sogamoso. Le formularon budesonida diaria y salbutamol a demanda. En doce meses retiró cinco salbutamol de 200 inhalaciones y tres budesonidas, cada una para un mes. Te dice: «Yo soy juicioso, uso los dos». Se despierta con tos una vez por semana.',
    preguntas: [
      '¿Cuántas inhalaciones de salbutamol usa al día, en promedio?',
      '¿Qué porcentaje de la budesonida ha retirado?',
      '¿En qué se diferencia de Maritza?',
      'Escribe la nota para su médico en cuatro renglones.',
    ],
    pistas: [
      'Cinco envases de doscientas, repartidos en el año.',
      'Debía retirar doce. Retiró tres.',
      'Uno no tiene el tratamiento. El otro lo tiene formulado.',
      'Piensa también en lo que respira cuando pinta.',
    ],
    solucion: [
      'Son 1.000 inhalaciones al año, 2,7 al día. Pasa el límite de tres envases y del uso de dos veces por semana.',
      'Tres de doce: 25 %. De cada cuatro meses, tuvo medicamento para uno.',
      'Maritza nunca recibió corticoide. Pedronel sí, y no lo usa como cree. Antes de subirle la dosis hay que saber por qué: costo, olvido, molestias o la idea de que es solo para los días malos.',
      '«Hombre de 52 años con asma. Cinco salbutamol y tres de doce budesonidas en un año. Un despertar por semana. Pinta con pistola y refiere tos en el taller. Solicito revisar adherencia, valorar un solo inhalador para alivio y mantenimiento, y estudiar exposición laboral».',
    ],
  },
  caso: {
    titulo: 'Seis meses después',
    objetivo: 5,
    contexto: 'Maritza lleva seis meses bien. No tose de noche y usa su inhalador de budesonida con formoterol casi solo por la mañana y la noche. Te dice: «Ya me curé. Voy a guardar este y compro un azul por si acaso».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que es buena idea, porque seis meses sin síntomas muestran que el asma ya se fue.', correcta: false, retro: 'Está bien porque se trata. Volver al alivio solo es regresar al envase catorce.' },
      { texto: 'Que el médico puede bajar la dosis, pero sin quitar el corticoide.', correcta: true, retro: 'Correcto. Con al menos tres meses de control se puede bajar un escalón. Lo que no se hace es volver al salbutamol solo.' },
      { texto: 'Que debe seguir con la misma dosis toda la vida, sin preguntar.', correcta: false, retro: 'Tampoco. Bajar a la dosis mínima que la mantenga bien es parte del buen tratamiento.' },
    ],
  },
  errores: [
    { error: 'Creerle a «estoy controlado» sin preguntar más.', correccion: 'La gente se acostumbra. Haz las cuatro preguntas del último mes y compara con el historial.' },
    { error: 'Pedir la cita «cuando pueda».', correccion: 'Con once envases o más, sin corticoide, la valoración es esta semana. Ayuda a conseguirla.' },
    { error: 'Agregar el inhalador nuevo sin aclarar qué pasa con el viejo.', correccion: 'Si el esquema usa budesonida con formoterol para aliviar, el salbutamol deja de ser el rescate de todos los días. Se dice y se escribe.' },
    { error: 'Tratar el bronquio y olvidar el trabajo.', correccion: 'Harina, pintura y desinfectantes pueden causar o empeorar el asma. Pregunta siempre cómo está en vacaciones.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué miras antes de hablar de sobreuso?', respuesta: 'Si completa frases, si respira con esfuerzo, si el alivio dura y si ha tenido crisis graves. Si hay peligro, urgencias.' },
    { objetivo: 2, pregunta: 'Alguien retira nueve envases de 200 en un año. ¿Cuántas inhalaciones usa al día?', respuesta: '9 por 200 son 1.800; entre 365, 4,9 al día. Está muy por encima de lo esperado.' },
    { objetivo: 3, pregunta: '¿Qué tres razones pueden explicar que alguien use solo salbutamol?', respuesta: 'Que nunca le formularon corticoide, que lo dejó por miedo, costo o molestias, o que no entendió para qué era.' },
    { objetivo: 4, pregunta: '¿Qué datos lleva una buena remisión?', respuesta: 'Envases en doce meses, si tiene corticoide, síntomas y despertares, crisis previas, exposición en el trabajo y una petición concreta con plazo.' },
    { objetivo: 4, pregunta: '¿Qué tienen en común todas las rutas que recomienda GINA?', respuesta: 'Que el alivio nunca va solo: en todas hay corticoide inhalado.' },
    { objetivo: 5, pregunta: '¿Qué revisas en el control del primer mes?', respuesta: 'La técnica vista por ti, las cuatro preguntas de control, cuántas veces necesitó aliviarse y si entendió qué inhalador es para qué.' },
  ],
  resumen: [
    'Primero la urgencia, después la cuenta, luego la causa.',
    'Catorce envases son casi ocho inhalaciones diarias. «Me controlo» puede querer decir «me aguanto».',
    'El salbutamol solo apaga la alarma. El corticoide inhalado mira el horno.',
    'La remisión lleva hechos y una petición. El rescate no se quita.',
    'El caso no termina con la entrega: se llama, se revisa la técnica y se vuelve a contar.',
  ],
  referencias: [VISSER, GINA, CROSSINGHAM, NWARU, HSIEH, LIEGEOIS, MCEWIN, SUISSA, PRACTICAL, MANDALA, CRCAREVSKA, GILDON],
  keywords: ['caso clínico de asma', 'sobreuso de salbutamol', 'budesonida formoterol', 'asma ocupacional', 'remisión farmacéutica', 'seguimiento farmacoterapéutico'],
};
