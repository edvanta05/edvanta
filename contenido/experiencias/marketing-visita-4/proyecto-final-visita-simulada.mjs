/**
 * Unidad 4, clase 3. Proyecto final: preparar y simular una visita completa.
 *
 * Fuentes leídas en esta tarea: Bartlett y otros, 2022, simulación con
 * compañeros, video y rúbrica en farmacia, con su figura 1; Tyrrell y otros,
 * 2025, simulador con inteligencia artificial frente a actores, con su
 * figura 1; Najström y otros, 2025, autoevaluación frente a evaluación del
 * instructor; Domlyn y otros, 2025; Mintzes y otros, 2013; criterios éticos
 * de la OMS de 1988; Resolución 2024015321 de 2024 del Invima, artículo
 * sobre plazos de reporte; Ley 1581 de 2012, artículo 4.
 *
 * Henao, su laboratorio y el médico de Cartago son ficticios.
 */
import { BARTLETT, NAJSTROM, DOMLYN, OMS1988, MINTZES2013, TYRRELL, RES15321, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: preparar y simular una visita completa',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al proyecto final del Curso de Visita Médica y Comunicación Basada en Evidencia. Vas a preparar una visita, simularla, calificarte con una rúbrica y dejar un registro de seguimiento. Aquí ves cómo lo hace una visitadora paso a paso.',
  },
  objetivo: 'Al terminar vas a poder preparar, simular y autoevaluar una visita completa con su registro de seguimiento.',
  gancho: {
    titulo: 'Ensayar antes de entrar',
    texto: 'Henao visita médicos generales en Cartago para un laboratorio con una metformina de liberación prolongada. La próxima semana verá por primera vez a un médico conocido por sus preguntas difíciles. Su jefe le propone algo que nunca ha hecho: grabar la visita con una compañera antes de hacerla de verdad.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/practica-simulada-con-rubrica-y-video.webp', ancho: 737, alto: 557,
      credito: { fuente: 'Bartlett A, Pace J, Arora A, et al. Pharmacy (Basel). 2022;11(1):5, figura 1', url: 'https://doi.org/10.3390/pharmacy11010005', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flujo en inglés de una actividad de práctica: repasar los medicamentos, simular con un compañero y un instructor, grabarse y calificarse con una rúbrica.',
      pie: 'Así practicaban estudiantes de farmacia de la Universidad de Sídney. A la izquierda, las simulaciones: con un compañero, peer, con un instructor, demonstrator, y grabadas en video. A la derecha, el portafolio, portfolio: calificación con rúbrica, grading rubric, y una reflexión escrita sobre el desempeño [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/escala-de-autoevaluacion-de-habilidades-de-consulta.webp', ancho: 781, alto: 505,
      credito: { fuente: 'Tyrrell EG, Sandhu SK, Berry K, et al. JMIR Form Res. 2025;9:e71667, figura 1', url: 'https://doi.org/10.2196/71667', licencia: 'CC BY 4.0', cambios: 'Recorte: solo las preguntas de habilidades de comunicación.' },
      alt: 'Cuestionario en inglés con once afirmaciones sobre habilidades de consulta, cada una calificada de 1 a 10.',
      pie: 'Escala de autoevaluación de un ensayo con estudiantes de medicina. Cada habilidad se califica de 1, nada capaz, a 10, muy capaz: iniciar la consulta, explorar con preguntas abiertas y cerradas, estructurar, comunicar la cantidad justa de información y cerrar con resumen y seguimiento [6].',
    },
  ],
  activacion: [
    { pregunta: '¿Cómo sabrías si tu última visita fue buena, sin preguntarle al médico?', respuesta: 'Con una rúbrica fija, una grabación y la opinión de otra persona que use la misma rúbrica.' },
  ],
  objetivos: [
    'Preparar una visita completa con objetivo, perfil, mensajes clave e información de seguridad.',
    'Simular la visita con un compañero o un simulador y grabarla.',
    'Autoevaluar la simulación con una rúbrica y contrastarla con otra mirada.',
    'Elaborar un registro de seguimiento con preguntas, compromisos y eventos adversos.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Simulación', definicion: 'Ensayo de la visita con alguien que hace de profesional, con un guion de preguntas y objeciones.' },
    { icono: 'ClipboardCheck', termino: 'Rúbrica', definicion: 'Lista de aspectos observables con una escala, que permite calificar igual a cualquier visita [2].' },
    { icono: 'Eye', termino: 'Autoevaluación', definicion: 'Calificación que cada quien hace de su propio desempeño, mejor si se apoya en una grabación y una rúbrica.' },
    { icono: 'FileText', termino: 'Registro de seguimiento', definicion: 'Nota que deja qué se habló, qué quedó pendiente, qué se reportó y cuándo se vuelve [3].' },
  ],
  mapa: {
    centro: 'Visita simulada',
    ramas: [
      { titulo: 'Preparar', icono: 'Target', nodos: ['Objetivo', 'Perfil', 'Mensajes y seguridad'] },
      { titulo: 'Simular', icono: 'Users', nodos: ['Compañero o simulador', 'Guion de objeciones', 'Grabación'] },
      { titulo: 'Autoevaluar', icono: 'ClipboardCheck', nodos: ['Rúbrica', 'Otra mirada', 'Dónde te sobrevaloras'] },
      { titulo: 'Registrar', icono: 'FileText', nodos: ['Pendientes', 'Eventos adversos', 'Próximo contacto'] },
    ],
  },
  secciones: [
    {
      titulo: 'El encargo: una visita completa, ensayada',
      parrafos: [
        'Tu proyecto final reúne todo el curso en una sola visita. Vas a entregar cuatro cosas: la preparación en una página, la grabación de la simulación, tu rúbrica calificada y el registro de seguimiento.',
        'La visita sigue las seis fases que viste en la unidad 3: introducción, evaluación de necesidades, mensajes clave, manejo de objeciones, resumen y cierre [3]. Una simulación de 10 a 15 minutos alcanza para recorrerlas todas.',
        'Ensayar no es un lujo. Los criterios éticos de la OMS piden que el empleador forme a sus visitadores, también en conducta ética [4]. Y proponen exponerlos a la opinión de los profesionales y del público, sobre todo en lo que toca a los riesgos [4]. Una simulación con observadores hace justamente eso.',
      ],
    },
    {
      titulo: 'Preparar: objetivo, perfil, mensajes y seguridad',
      parrafos: [
        'Henao escribe su preparación en una página. Pone un objetivo medible, lo que sabe del médico, dos mensajes clave con su fuente y las preguntas que espera. Cada mensaje sale del inserto aprobado y de un estudio que leyó completo.',
        'Después agrega la seguridad, que suele faltar. En un estudio de cuatro ciudades, solo el 1,7 % de las promociones dio la información mínima de seguridad [5]. Esa información era una indicación, un evento adverso serio, uno común y una contraindicación, sin afirmaciones de seguridad sin matices [5].',
        'El estudio reunió 1692 promociones reportadas por 255 médicos de Montreal, Vancouver, Sacramento y Toulouse [5]. Los eventos adversos serios se mencionaron solo en el 5 a 6 % de ellas [5]. Aun así, los médicos dijeron estar dispuestos a recetar el medicamento en el 64 % de las visitas [5]. Las reglas pesan: en Toulouse, con normas francesas más estrictas, el 61 % de las promociones dio alguna información de daño, frente al 34 % en Montreal y Vancouver [5].',
        'Henao usa esa misma lista como requisito. Si su preparación no tiene los cuatro elementos, no está lista para simular.',
      ],
    },
    {
      titulo: 'Simular: con quién y cómo',
      parrafos: [
        'En la Universidad de Sídney, los estudiantes de farmacia de tercer año practicaban la consejería con casos simulados [1]. Los casos salían de los 50 medicamentos más dispensados del país [1]. Hacían 28 escenarios: en los ejercicios entre compañeros, quien observaba calificaba con una rúbrica [1]. Siete de esos casos se hacían con un instructor [1]. Cada estudiante escogía con qué compañero practicar, y los comentarios no se filtraban antes de entregarse [1].',
        'En cada sesión, cada estudiante grababa en video una consejería con un compañero, la calificaba con la misma rúbrica y escribía una reflexión [1]. En grupos focales con 47 estudiantes, varios valoraron poder repetir la grabación cuando se equivocaban [1]. También dijeron que calificar cada intento con la rúbrica se volvía tedioso y que la retroalimentación a veces era inconsistente [1]. Los autores concluyen que hace falta conectar mejor esta práctica con el trabajo real [1].',
        'La persona que hace de médico puede ser un compañero o un simulador. Un ensayo en dos escuelas de medicina del Reino Unido comparó un paciente virtual con inteligencia artificial y actores [6]. El simulador reconocía la voz y permitía una conversación libre en ambos sentidos [6]. Cada estudiante pasó por las dos formas, en un orden asignado al azar [6]. De 396 estudiantes, 378 respondieron al menos una encuesta [6].',
        'Ambas formas mejoraron las habilidades de comunicación que los estudiantes reportaban [6]. El simulador mejoró un poco menos y dejó menos satisfechos a los estudiantes [6]. Costó 33,48 libras por estudiante, frente a 61,75 con actores [6]. Los autores lo ven como una forma más barata de ampliar la formación de profesionales de la salud [6].',
        'Henao elige a una compañera con experiencia. Le da un guion con el perfil del médico y tres objeciones que espera, sin decirle en qué orden. Graban la visita con el celular.',
      ],
    },
    {
      titulo: 'Autoevaluar con un instrumento',
      parrafos: [
        '¿Sirve calificarse a uno mismo? Depende de cómo se haga. Los estudios sobre comunicación son contradictorios: en algunos los estudiantes de medicina coinciden con sus instructores y en otros, con estudiantes de odontología, no hay correlación [2].',
        'En la Universidad de Estocolmo, estudiantes de psicología hicieron entrevistas de 15 minutos grabadas en video [2]. En la fase principal, 173 estudiantes revisaron sus videos en grupos pequeños [2]. Estudiantes e instructores los calificaron con el mismo instrumento de 11 aspectos, en una escala de 1, insuficiente, a 4, hábil [2]. El ejercicio se repitió una semana después [2]. El instrumento incluía aspectos como mostrar interés en la persona y escuchar de forma activa; si un aspecto no se observaba, se marcaba como no aplicable [2].',
        'La autoevaluación fue precisa en el puntaje total y en dos de los tres factores, reflexión y estructura [2]. En el tercero, atención, los estudiantes sobrestimaron cuánto habían avanzado [2].',
        'La lección para tu proyecto es concreta. Usa una rúbrica fija, mira la grabación y pide a otra persona que califique con la misma rúbrica. Donde sus puntajes no coincidan, ahí está tu punto ciego.',
      ],
    },
    {
      titulo: 'El registro de seguimiento',
      parrafos: [
        'Una visita no termina al salir del consultorio. El registro anota qué profesional se visitó, cuánto duró y qué barreras mencionó [3]. Henao agrega las preguntas que quedaron pendientes, con fecha de respuesta, y el material que dejó, como un resumen de una página o una tarjeta de bolsillo [3].',
        'Si el médico contó un evento adverso, el registro lo pasa ese mismo día al área de farmacovigilancia. El titular del registro sanitario debe comunicar al Invima los eventos serios dentro de 15 días calendario [7]. Los no serios, dentro de 90 días [7]. Esos plazos empiezan al día siguiente de conocer el evento [7]. Si después llega información nueva, el seguimiento se reporta con el mismo código: en 15 días para los serios y en 30 para los no serios [7].',
        'El registro guarda datos personales del médico, así que se protege. La ley exige medidas técnicas, humanas y administrativas que eviten su pérdida, consulta o uso no autorizado [8]. Henao anota solo lo necesario para el seguimiento.',
      ],
    },
    {
      titulo: 'La entrega y cómo se califica',
      parrafos: [
        'Henao revisa su grabación con la rúbrica y luego la compara con la de su compañera. Coinciden en casi todo, salvo en el cierre: ella se puso un cuatro y su compañera un dos, porque no propuso un compromiso concreto. Repite el cierre y lo graba otra vez.',
        'Tu entrega se califica en cuatro partes. La preparación tiene objetivo, perfil, mensajes con fuente y los cuatro elementos de seguridad. La simulación recorre las seis fases. La autoevaluación compara tu rúbrica con otra y dice qué vas a cambiar.',
        'El registro, por último, deja claro qué sigue: preguntas con fecha, compromisos, eventos reportados y la fecha del próximo contacto. Con eso, la siguiente visita empieza donde terminó esta.',
        'Este proyecto no es un trámite académico. La OMS recuerda que el empleador responde por lo que su visitador dice y hace, y que en cada visita debe ofrecerse información completa y sin sesgo [4]. Una visita ensayada y registrada es la mejor prueba de que eso se cumplió.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Simulador con inteligencia artificial frente a actores',
      alt: 'Barras con la mejora en habilidades reportadas, 1,14 puntos con el simulador y 1,50 con actores, en una escala de 10.',
      eje: 'Mejora en la escala de 1 a 10',
      barras: [
        { etiqueta: 'Simulador con inteligencia artificial', valor: 1.14, rotulo: '1,14', tono: 'normal' },
        { etiqueta: 'Actores', valor: 1.5, rotulo: '1,50', tono: 'bien' },
      ],
      nota: 'Habilidades de comunicación reportadas por los propios estudiantes antes y después de una sesión. Satisfacción: 8,09 con el simulador y 9,21 con actores.',
      fuente: 'Tyrrell y otros, 2025 [6].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Rúbrica de la visita simulada',
      alt: 'Tabla con seis fases de la visita, qué se observa en cada una y la pregunta para calificarla de 1 a 4.',
      columnas: ['Fase', 'Qué se observa', 'Pregunta para calificarte de 1 a 4'],
      filas: [
        ['Introducción', 'Saludo, motivo y tiempo disponible', '¿Acordé cuánto tiempo teníamos?'],
        ['Necesidades', 'Preguntas abiertas antes de presentar', '¿Supe qué necesitaba antes de hablar?'],
        ['Mensajes clave', 'Dos mensajes con su fuente', '¿Cada afirmación tenía su estudio?'],
        ['Seguridad', 'Indicación, evento serio, evento común y contraindicación', '¿Di los cuatro elementos?'],
        ['Objeciones', 'Escuchar completa la objeción y responder con un dato', '¿Respondí lo que preguntó?'],
        ['Resumen y cierre', 'Compromiso concreto y fecha de seguimiento', '¿Quedó claro qué sigue?'],
      ],
      fuente: 'Elaboración propia a partir de Domlyn y otros [3] y Mintzes y otros [5].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Qué hacer con lo que pasó en la visita',
      alt: 'Flujo con tres preguntas para decidir qué se registra y a quién se avisa después de una visita.',
      preguntas: [
        {
          pregunta: '¿El médico contó un evento adverso?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pásalo hoy a farmacovigilancia con los datos que tengas', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Quedó una pregunta sin responder?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Anótala con una fecha de respuesta', tono: 'normal' },
            { cuando: 'No', hacer: 'Pasa a la siguiente pregunta', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Hubo un compromiso?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Anota cuál y cuándo lo revisarás', tono: 'bien' },
            { cuando: 'No', hacer: 'Anota la barrera que mencionó', tono: 'normal' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'info',
      titulo: 'Lo que no se registra no se puede seguir',
      texto: 'Una pregunta sin fecha de respuesta se olvida. Un evento adverso que no llega a farmacovigilancia no cuenta los días que exige la norma.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Qué cuatro elementos forman la información mínima de seguridad del estudio de cuatro ciudades?',
      opciones: [
        { texto: 'Precio, presentación comercial, dosis diaria y laboratorio.', correcta: false, retro: 'Esos datos no hablan de seguridad.' },
        { texto: 'Indicación, evento serio, evento común y contraindicación.', correcta: true, retro: 'Correcto [5].' },
        { texto: 'Eficacia, ensayo pivote, guía clínica y testimonio de un colega.', correcta: false, retro: 'Faltan los daños y la contraindicación.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En el estudio de Estocolmo, ¿en qué factor sobrestimaron los estudiantes su avance?',
      opciones: [
        { texto: 'En la estructura de la entrevista.', correcta: false, retro: 'Ahí la autoevaluación fue precisa.' },
        { texto: 'En la atención al entrevistado.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'En la reflexión sobre lo escuchado.', correcta: false, retro: 'Ahí la autoevaluación fue precisa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿En cuántos días calendario debe el titular comunicar al Invima un evento adverso serio?',
      opciones: [
        { texto: 'En 15 días.', correcta: true, retro: 'Correcto [7].' },
        { texto: 'En 90 días.', correcta: false, retro: 'Ese plazo es para los no serios.' },
        { texto: 'En un año.', correcta: false, retro: 'El plazo es mucho más corto.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa la metformina', texto: 'Antes de preparar tus mensajes y la información de seguridad, repasa la ficha de la metformina.', boton: 'Ver la metformina', ruta: '/vademecum/metformina' },
    { titulo: 'Repasa la farmacovigilancia', texto: 'Tu registro de seguimiento incluye eventos adversos. Pon a prueba lo que sabes con el examen de farmacovigilancia.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'La visita ensayada de Henao',
    enunciado: 'Henao debe preparar, simular y registrar su primera visita al médico de las preguntas difíciles.',
    pasos: [
      { titulo: 'Preparación', accion: 'Escribe objetivo, perfil, dos mensajes con su fuente y los cuatro elementos de seguridad.', porque: 'La información mínima de seguridad casi nunca se da [5].' },
      { titulo: 'Simulación', accion: 'Graba 12 minutos con una compañera que hace de médico y lanza tres objeciones.', porque: 'Grabar permite repetir y revisar, como en la práctica de Sídney [1].' },
      { titulo: 'Autoevaluación', accion: 'Se califica con la rúbrica y compara con la calificación de su compañera.', porque: 'La autoevaluación con instrumento fijo y video puede ser precisa, pero tiene puntos ciegos [2].' },
      { titulo: 'Ajuste', accion: 'Repite el cierre, donde los puntajes no coincidieron, y lo graba de nuevo.', porque: 'La diferencia entre dos miradas señala qué practicar.' },
      { titulo: 'Registro', accion: 'Deja preguntas con fecha, compromiso, eventos reportados y próximo contacto.', porque: 'Los eventos serios tienen un plazo de 15 días para llegar al Invima [7].' },
    ],
    conclusion: 'Henao llega a la visita real con su cierre ensayado y un registro listo para usar.',
  },
  practica: {
    titulo: 'Tu visita simulada',
    objetivo: [1, 2, 3],
    enunciado: 'Elige un medicamento que conozcas y un perfil de médico. Prepara, simula y califica tu visita.',
    preguntas: [
      '¿Qué debe tener tu página de preparación?',
      '¿Qué le darás a la persona que hace de médico?',
      '¿Cómo vas a contrastar tu autoevaluación?',
    ],
    pistas: [
      'Piensa en objetivo, perfil, mensajes y seguridad.',
      'Piensa en el perfil y las objeciones del médico.',
      'Piensa en la misma rúbrica aplicada por otra persona.',
    ],
    solucion: [
      'Objetivo medible, perfil, dos mensajes con fuente y los cuatro elementos de seguridad [5].',
      'Un guion con el perfil del médico y tres objeciones, sin decirle el orden.',
      'Pidiendo a otra persona que califique la grabación con la misma rúbrica [2].',
    ],
  },
  caso: {
    titulo: 'El evento que contó el médico',
    objetivo: [4],
    contexto: 'En la visita real, el médico le cuenta a Henao que una paciente con la metformina del laboratorio fue hospitalizada por un problema que él cree relacionado. Henao tiene tres visitas más ese día.',
    pregunta: '¿Qué hace Henao con esa información?',
    opciones: [
      { texto: 'La anota y la reporta cuando cierre el mes.', correcta: false, retro: 'Los eventos serios tienen un plazo de 15 días [7].' },
      { texto: 'La registra y la pasa hoy a farmacovigilancia.', correcta: true, retro: 'Correcto: el plazo corre desde que se conoce el evento [7].' },
      { texto: 'Le dice al médico que no tiene relación con el producto.', correcta: false, retro: 'No se descarta la relación sin evaluarla.' },
    ],
  },
  errores: [
    { error: 'Preparar solo los beneficios.', correccion: 'La preparación incluye indicación, evento serio, evento común y contraindicación [5].' },
    { error: 'Simular sin grabar.', correccion: 'La grabación permite repetir, revisar y calificar [1].' },
    { error: 'Confiar solo en la propia calificación.', correccion: 'Se contrasta con otra persona que use la misma rúbrica [2].' },
    { error: 'Dejar los eventos adversos para el informe mensual.', correccion: 'Se pasan el mismo día a farmacovigilancia; los serios tienen 15 días [7].' },
    { error: 'Anotar en el registro más datos de los necesarios.', correccion: 'Se guarda lo necesario y se protege contra el uso no autorizado [8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué contiene la página de preparación?', respuesta: 'Objetivo medible, perfil, dos mensajes con fuente, preguntas esperadas y los cuatro elementos de seguridad.' },
    { objetivo: 2, pregunta: '¿Qué resultado tuvo el simulador con inteligencia artificial frente a los actores?', respuesta: 'Ambos mejoraron las habilidades reportadas; el simulador un poco menos, con menor satisfacción y menor costo.' },
    { objetivo: 2, pregunta: '¿Por qué los estudiantes de Sídney valoraban grabarse?', respuesta: 'Porque podían repetir la grabación cuando se equivocaban.' },
    { objetivo: 3, pregunta: '¿Qué condiciones ayudaron a que la autoevaluación fuera precisa en Estocolmo?', respuesta: 'El mismo instrumento para estudiantes e instructores y entrevistas grabadas en video.' },
    { objetivo: 4, pregunta: '¿En cuántos días debe comunicarse al Invima un evento adverso no serio?', respuesta: 'Dentro de 90 días calendario.' },
    { objetivo: 4, pregunta: 'Nombra cuatro cosas que debe dejar el registro de seguimiento.', respuesta: 'Preguntas con fecha, compromisos, eventos reportados y fecha del próximo contacto.' },
  ],
  resumen: [
    'El proyecto final es una visita preparada, simulada, autoevaluada y registrada.',
    'La preparación incluye la información mínima de seguridad, que casi nunca se da [5].',
    'Simular con un compañero o un simulador y grabar permite repetir y revisar [1,6].',
    'La autoevaluación funciona mejor con una rúbrica fija, video y otra mirada [2].',
    'El registro deja pendientes, compromisos y eventos adversos, que tienen plazos de reporte [7].',
  ],
  referencias: [BARTLETT, NAJSTROM, DOMLYN, OMS1988, MINTZES2013, TYRRELL, RES15321, LEY1581],
  keywords: ['simulación de visita médica', 'proyecto final de visita médica', 'rúbrica de visita médica', 'autoevaluación de comunicación', 'registro de seguimiento de visita', 'farmacovigilancia en la visita'],
};
