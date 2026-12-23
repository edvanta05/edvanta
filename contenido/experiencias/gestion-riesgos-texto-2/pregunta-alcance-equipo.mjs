/**
 * Clase 8. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2 y Liu Q 2024. Leído en lo que se cita:
 * Resolución 1160, Anexo 1. Solo resumen: Rietveld 2015.
 *
 * Del parche de rotigotina: Liu dice que en 2008 se retiró en Estados Unidos y en Europa y
 * que la forma nueva es ocho veces menos soluble. Rietveld dice que la agencia europea pidió
 * reformular. No se afirma cuántos pacientes se afectaron: no está en estas fuentes.
 *
 * El laboratorio de Girón, Clemencia, su equipo, las muestras y los resultados son
 * inventados: 24 parches de reserva, 12 en cuarto y 12 en nevera; 5 y 0 con cristales.
 */
import { Q9, TRS981, LIUQ, RIETVELD, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Inicio del proceso: definir la pregunta de riesgo, el alcance y el equipo',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. ¿Has salido de una reunión de dos horas sin saber qué se decidió? Casi siempre el problema no fue la gente. Fue que nadie escribió qué se quería averiguar. Hoy vamos a quedarnos en ese momento, el primero del proceso. Es corto, no necesita fórmulas y de él depende todo lo demás.' },
  objetivo: 'El objetivo de esta clase es que sepas escribir una pregunta de riesgo que se pueda responder, ponerle bordes para que no crezca sin control y sentar a la mesa a las personas que hacen falta.',
  gancho: {
    titulo: 'Copos de nieve en un parche',
    texto: 'Clemencia trabaja en el área de estabilidad de un laboratorio de Girón. Una mañana saca de la gaveta unos parches de reserva, de los que se pegan en la piel para el párkinson. Los pone contra la ventana. Adentro, donde debería verse una lámina lisa, hay unas manchitas blancas con puntas, como copos de nieve. Llama a una reunión. La convocatoria dice: «¿Los cristales son un riesgo?». Van tres reuniones y siete personas. Cada una ha contestado algo distinto, y todas tienen razón.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo reunido en una mesa larga mira una pantalla con gráficos que una persona explica.',
      pie: 'Una mesa llena no garantiza una respuesta. Primero hay que ponerse de acuerdo en la pregunta.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/cristal-de-parche-de-rotigotina.webp', ancho: 728, alto: 275,
      alt: 'A la izquierda, un cristal redondo y con puntas visto al microscopio. A la derecha, seis fotos en gris de superficies, unas con cristales y otras lisas.',
      pie: 'El círculo de la izquierda es un cristal visto de cerca. Las fotos grises son de un microscopio electrónico: unas superficies tienen cristales y otras están lisas [2]. Son mezclas de investigación, no el parche que se vende. Sirven para entender el problema, no para juzgar una marca.',
      credito: { fuente: 'Liu Q, Li X, Liu B, et al. Pharmaceutics. 2024;16(5):630, figura 2', url: 'https://doi.org/10.3390/pharmaceutics16050630', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cristales-segun-la-cantidad-de-medicamento.webp', ancho: 793, alto: 552,
      alt: 'Cuatro filas de fotos grises de microscopio. En las dos de encima las superficies se ven lisas. En las dos de debajo, las dos primeras columnas tienen cristales y las otras dos no.',
      pie: 'Cuatro mezclas, una por columna, a los 30 y a los 90 días. En las dos primeras filas la lámina lleva la mitad del medicamento y no hay cristales. En las dos últimas lleva el doble, y aparecen con claridad en dos de las cuatro mezclas [2]. Por eso el alcance tiene que decir de qué concentración se habla. Las palabras en inglés son los nombres de los ingredientes.',
      credito: { fuente: 'Liu Q, Li X, Liu B, et al. Pharmaceutics. 2024;16(5):630, figura 3', url: 'https://doi.org/10.3390/pharmaceutics16050630', licencia: 'CC BY 4.0', cambios: 'Recorte: las cuatro primeras filas.' },
    },
  ],
  activacion: [
    {
      pregunta: '«¿Los cristales son un riesgo?». ¿Para quién, cuándo y comparado con qué?',
      respuesta: 'La pregunta no lo dice. Por eso cada persona llenó el hueco con lo que más conoce y contestó una pregunta diferente.',
    },
    {
      pregunta: 'Recuerda un problema que tu equipo discutió mucho. ¿Qué decisión estaba esperando esa respuesta?',
      respuesta: 'Si te cuesta recordarla, es probable que nadie la haya dicho. Cuando la decisión está escrita, la discusión se acorta.',
    },
  ],
  objetivos: [
    'Convertir una duda general en una pregunta de riesgo que se pueda responder con datos.',
    'Fijar el alcance: qué entra, qué queda por fuera y qué se está suponiendo.',
    'Escoger el equipo según lo que hace falta saber, y separar a quien facilita de quien decide.',
    'Dejar listo un inicio con antecedentes, recursos, plazo y decisión esperada.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Pregunta de riesgo', definicion: 'La frase que dice qué se quiere averiguar, incluidos los supuestos que muestran por dónde podría venir el problema [1].' },
    { icono: 'Route', termino: 'Alcance', definicion: 'Los bordes del trabajo: qué producto, qué pasos, qué lotes y qué periodo se van a mirar, y cuáles no.' },
    { icono: 'Lightbulb', termino: 'Supuesto', definicion: 'Algo que se da por cierto sin haberlo comprobado todavía. Escrito, se puede revisar. Callado, se convierte en error.' },
    { icono: 'UserCheck', termino: 'Quien decide', definicion: 'La persona con la competencia y la autoridad para tomar decisiones sobre el riesgo a tiempo. La guía le pide también coordinar áreas y asegurar recursos [1].' },
    { icono: 'Users', termino: 'Quien facilita', definicion: 'Conoce el método y cuida la conversación. Ayuda a que todos hablen y a que nadie se salga de la pregunta. No necesita ser quien más sabe del producto.' },
  ],
  mapa: {
    centro: 'Un buen inicio',
    ramas: [
      { titulo: 'La pregunta', icono: 'Target', nodos: ['Producto y etapa', 'Daño al paciente', 'Condiciones y tiempo', 'Decisión que espera'] },
      { titulo: 'El alcance', icono: 'Route', nodos: ['Lo que entra', 'Lo que no entra', 'Los supuestos'] },
      { titulo: 'El equipo', icono: 'Users', nodos: ['Quien sabe del producto', 'Quien sabe del paciente', 'Quien facilita', 'Quien decide'] },
      { titulo: 'El arranque', icono: 'CalendarClock', nodos: ['Antecedentes', 'Recursos', 'Plazo', 'Entregable'] },
    ],
  },
  secciones: [
    {
      titulo: 'El cristal que obligó a cambiar un medicamento',
      parrafos: [
        'Los copos de Clemencia tienen un antecedente famoso. La **rotigotina** es un medicamento para el párkinson que viene en parche. La persona se lo pega en la piel y el fármaco va entrando poco a poco. Para que entre, tiene que estar disuelto en la lámina.',
        'En 2008, en parches que ya se vendían, aparecieron cristales. No eran suciedad. Era el mismo medicamento, ordenado de otra manera. Esa forma nueva se disuelve ocho veces menos que la original, y el parche se retiró en Estados Unidos y en Europa [2].',
        'Lo curioso es que nadie había hecho nada malo ese día. Resultó que la forma con que se había diseñado el parche no era la más estable. La otra era cuestión de tiempo. La agencia europea pidió cambiar la fórmula [3].',
        'Imagínate la primera reunión de esa empresa, con un parche en la mesa y una mancha blanca adentro. ¿Qué preguntarías tú? La respuesta depende de la silla en que estés sentada o sentado. Y ahí empieza el problema de Girón.',
      ],
    },
    {
      titulo: 'Una pregunta, cuatro respuestas',
      parrafos: [
        'Volvamos a la sala. La convocatoria decía «¿Los cristales son un riesgo?». La jefa de calidad entendió: ¿es una contaminación? Mandó analizar y contestó que no. Producción entendió: ¿se dañó la máquina? Revisaron y contestaron que no.',
        'Mercadeo entendió: ¿los clientes van a reclamar? Dijeron que sí. Y el médico asesor preguntó algo que nadie había pensado: «¿Y al paciente le está llegando la dosis?». Silencio.',
        'Tres reuniones, siete personas y cuatro preguntas distintas con el mismo título. **Cuando la pregunta está mal hecha, la gente no se queda callada: contesta la suya.**',
        'ICH Q9 lo advierte. Todo empieza con una descripción del problema o una pregunta de riesgo bien definida. Con ella se vuelve fácil saber qué información buscar y qué herramienta usar [1]. También dice que las preguntas mal definidas son una de las puertas por donde entra la subjetividad [1]. Es decir, que cada quien termine midiendo según su manera de ver las cosas.',
      ],
    },
    {
      titulo: 'Cómo se arma una pregunta que se puede responder',
      parrafos: [
        'Clemencia borró el tablero y escribió seis palabras en columna: producto, etapa, condiciones, tiempo, daño, decisión. Luego obligó a la mesa a llenarlas.',
        '¿Qué **producto**? El parche de una sola concentración, porque en las otras no se han visto cristales. ¿En qué **etapa**? Guardado, después de fabricado. ¿En qué **condiciones**? A temperatura de cuarto. ¿En cuánto **tiempo**? Antes de su fecha de vencimiento.',
        'La quinta costó más. ¿Qué **daño**? «Que salga feo», dijo alguien. El médico negó con la cabeza. Con el párkinson, si un día entra menos medicamento, la persona puede quedarse rígida, no poder levantarse, caerse. Eso es lo que hay que evitar. ICH Q9 lo pone como punto de llegada: toda evaluación del riesgo debe conectar, al final, con la protección del paciente [1].',
        'Y la sexta, la que casi siempre se olvida: ¿qué **decisión** espera esta respuesta? Había tres lotes en la bodega, listos para salir. O salían o no salían.',
        'La pregunta quedó así: «¿Los cristales que aparecen en el parche guardado a temperatura de cuarto hacen que entregue menos medicamento antes de vencerse, tanto que el paciente lo note? Lo necesitamos para decidir si salen los tres lotes de la bodega». Es larga. Pero léela otra vez y verás que ya te dice qué experimento hacer.',
        'Una prueba rápida para la tuya: pásasela a alguien de otra área. Si te puede decir qué dato la contestaría, sirve. Si te pregunta «¿a qué te refieres?», todavía no.',
      ],
    },
    {
      titulo: 'Los bordes del problema',
      parrafos: [
        'Una buena pregunta atrae a otras. Que si el proveedor. Que si el empaque. Que si los demás productos. Todas pueden ser válidas y ninguna cabe en diez días. Por eso hay que decir qué queda **dentro** y qué queda **fuera**.',
        'Clemencia dejó adentro los tres lotes, el almacenamiento y la entrega del medicamento a través de la piel. Dejó afuera las otras concentraciones. Tenía sentido: en los ensayos publicados, con la mitad del medicamento la lámina seguía lisa a los noventa días [2]. También dejó afuera el diseño de una fórmula nueva. Eso último lo anotó aparte, para no perderlo. Lo que se saca del alcance se nombra. Si no, alguien creerá que se revisó.',
        'Tampoco conviene cerrar tanto que no se vea nada. La Organización Mundial de la Salud recomienda dibujar el proceso y pensar en los pasos que van antes y después del que se estudia [4]. Un parche viaja, pasa por una droguería y termina en un cajón del baño. Si solo miras tu bodega, el riesgo te espera en la puerta.',
        'Falta escribir lo que se está **suponiendo**. El equipo daba por hecho que los cristales salían por el calor. Nadie lo había comprobado. Quedó en la hoja con un signo de interrogación al lado. Ese signo iba a ahorrarles una equivocación.',
      ],
    },
    {
      titulo: 'Quién se sienta a la mesa',
      parrafos: [
        'Ahora sí, el equipo. La guía dice que por lo general, aunque no siempre, estas evaluaciones las hace un grupo de varias áreas. Junta a quienes conocen el tema con quienes conocen el método [1]. Fíjate en el «no siempre». Un problema pequeño lo puede llevar una persona. Este no era pequeño.',
        'Clemencia usó una regla sencilla. En lugar de preguntar «¿a quién invito?», preguntó **«¿qué necesitamos saber y quién lo sabe?»**. Alguien que entienda de cristales. Alguien que mida cuánto medicamento sale del parche. El médico. La persona que maneja la bodega, porque sabe a qué temperatura está de verdad. Mercadeo no hacía falta en la mesa. Había que contarle el resultado.',
        'Como en la planta nadie sabía de cristales, buscaron a una profesora de química. La OMS acepta invitar expertos de afuera, siempre que su papel quede claro [4]. Ella aportaba conocimiento. No firmaba por la empresa.',
        'Dos papeles no deben confundirse. Clemencia **facilitaba**: cuidaba el tiempo y la pregunta. La directora técnica **decidía**. Si la misma persona modera y además tiene la última palabra, los demás empiezan a contestar lo que ella quiere oír.',
        'Completaron el inicio con lo que pide ICH Q9: antecedentes, líder y recursos, un plazo, qué se va a entregar y a qué nivel se decide [1]. Diez días, una página, y la decisión en manos de la dirección técnica. En Colombia, además, investigar una desviación como esta y dejarla registrada es **obligación** del fabricante [5]. La pregunta bien escrita es una buena práctica que vuelve útil esa investigación.',
        'Al noveno día tenían respuesta. De doce parches guardados en el cuarto, cinco mostraban cristales y entregaban menos medicamento. De doce en la nevera, ninguno. El supuesto del calor era cierto a medias: los que tenían más cristales venían del borde de la caja, los más golpeados. Sin aquel signo de interrogación habrían comprado una nevera y dejado la caja igual. Los tres lotes no salieron. La fórmula nueva, esa que habían dejado por fuera, pasó a ser el siguiente proyecto.',
        'Tres reuniones no habían podido con el tema. Una pregunta de tres renglones, sí. En la clase que viene la respondemos por dentro: cómo se identifica un peligro, cómo se analiza y con qué se compara.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Lo que cada quien entendió',
      alt: 'La misma pregunta vaga produjo cuatro preguntas distintas: si es contaminación, si falló la máquina, si habrá reclamos y si al paciente le llega la dosis.',
      origen: '«¿Los cristales son un riesgo?»',
      nodos: [
        { icono: 'Microscope', titulo: 'Calidad', efecto: '¿Es una contaminación?', texto: 'Respondió que no, y era verdad.', tono: 'normal' },
        { icono: 'Factory', titulo: 'Producción', efecto: '¿Se dañó la máquina?', texto: 'Respondió que no, y también era verdad.', tono: 'normal' },
        { icono: 'BarChart3', titulo: 'Mercadeo', efecto: '¿Habrá reclamos?', texto: 'Respondió que sí. Nadie sabía qué hacer con eso.', tono: 'alerta' },
        { icono: 'UserCheck', titulo: 'El médico', efecto: '¿Le llega la dosis?', texto: 'Nadie tenía el dato. Era la pregunta importante.', tono: 'alto' },
      ],
      resultado: 'Cuatro respuestas correctas y ninguna decisión.',
      nota: 'Caso inventado para esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'De la duda a la pregunta',
      alt: 'Seis partes de una pregunta de riesgo con su versión vaga y su versión útil: producto, etapa, condiciones, tiempo, daño y decisión.',
      columnas: ['Parte', 'Como estaba', 'Como quedó'],
      filas: [
        ['Producto', 'Los parches', 'Una concentración, tres lotes'],
        ['Etapa', 'No se decía', 'Guardado, después de fabricado'],
        ['Condiciones', 'No se decían', 'Temperatura de cuarto'],
        ['Tiempo', 'No se decía', 'Antes de la fecha de vencimiento'],
        ['Daño', '«Un riesgo»', 'Entra menos medicamento y el paciente empeora'],
        ['Decisión', 'No se decía', 'Si salen o no los tres lotes'],
      ],
      nota: 'Las seis partes son una ayuda nuestra para escribir. ICH Q9 pide una pregunta bien definida con sus supuestos, y no fija una plantilla [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Una frase para empezar',
      texto: '«¿Qué tan probable es que este producto, en estas condiciones y antes de esta fecha, le cause este daño a quien lo usa? Lo necesitamos para decidir esto». Cambia cada «este» por algo concreto.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'Diez días bien puestos',
      alt: 'Plan de ejemplo de diez días: el día uno se escribe la pregunta, el dos se define el alcance y el equipo, del tres al ocho se buscan datos, el nueve se analizan y el diez se decide.',
      hitos: [
        { cuando: 'Día 1', titulo: 'La pregunta', texto: 'Se escribe con sus seis partes y la lee alguien de afuera.', tono: 'normal' },
        { cuando: 'Día 2', titulo: 'Alcance y equipo', texto: 'Lo que entra, lo que no, los supuestos y quién decide.', tono: 'normal' },
        { cuando: 'Días 3 a 8', titulo: 'Datos', texto: 'Se comparan parches del cuarto con parches de la nevera.', tono: 'alerta' },
        { cuando: 'Día 9', titulo: 'Respuesta', texto: 'Cinco de doce con cristales en el cuarto. Ninguno en la nevera.', tono: 'alto' },
        { cuando: 'Día 10', titulo: 'Decisión', texto: 'La directora técnica resuelve que los lotes no salen.', tono: 'bien' },
      ],
      nota: 'Plazos y resultados de ejemplo. Un problema más complejo puede necesitar meses.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 1,
      pregunta: '¿Cuál de estas preguntas ya se puede empezar a responder con datos?',
      opciones: [
        { texto: '¿Qué tan segura es la bodega para los medicamentos que guardamos ahora?', correcta: false, retro: '«Segura» puede significar robo, calor o incendio. Falta el producto, el daño y la decisión.' },
        { texto: '¿Hay que preocuparse por el calor en la temporada seca que se acerca?', correcta: false, retro: 'Invita a opinar, no a medir. No dice qué producto ni qué podría pasarle.' },
        { texto: '¿Pierde efecto el jarabe A si pasa tres días a 35 grados, para saber si lo despachamos?', correcta: true, retro: 'Tiene producto, condición, tiempo, daño y decisión. Ya sabes qué ensayo pedir.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'En plena evaluación, alguien propone revisar también otros dos productos. ¿Qué haces?',
      opciones: [
        { texto: 'Anotarlo aparte, con responsable, y seguir con el alcance acordado.', correcta: true, retro: 'La idea no se pierde y el equipo termina a tiempo. Lo que se deja por fuera se nombra.' },
        { texto: 'Incluirlos de una vez, para no tener que reunirse otra vez después.', correcta: false, retro: 'El trabajo se triplica y el plazo no. Los tres lotes siguen esperando en la bodega.' },
        { texto: 'Decirle que eso no es el tema y continuar sin escribirlo en ningún lado.', correcta: false, retro: 'Puede que tenga razón. Si no se anota, nadie volverá a acordarse.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Con qué criterio escoges a las personas del equipo?',
      opciones: [
        { texto: 'Una persona por cada área, para que nadie se sienta excluido.', correcta: false, retro: 'Es una regla amable y llena la mesa. No garantiza que esté quien sabe la respuesta.' },
        { texto: 'Por lo que hay que saber para contestar la pregunta.', correcta: true, retro: 'Primero el conocimiento que falta, después el nombre. Si no está en la empresa, se busca afuera.' },
        { texto: 'Los jefes, porque ellos después tienen que firmar.', correcta: false, retro: 'Quien decide debe estar informado. Pero el dato de la bodega lo tiene quien la maneja.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Hacer hablar a una mesa también se aprende', texto: 'Este curso trabaja cómo preguntar, escuchar y llevar una conversación difícil. Es justo lo que hace quien facilita.', boton: 'Conocer el curso', ruta: '/curso-de-comunicacion-asertiva' },
    { titulo: 'Practica con preguntas ya escritas', texto: 'El examen de asuntos regulatorios trae casos cortos. Antes de contestar cada uno, identifica el producto, el daño y la decisión.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Las cápsulas que se pegan',
    enunciado: 'Una droguería avisa que las cápsulas de un antibiótico llegan pegadas unas a otras dentro del frasco. El correo interno que circula dice: «Revisar tema cápsulas, urgente». Hay que convertirlo en un inicio.',
    pasos: [
      { titulo: 'Contar el hecho', accion: '«Dos frascos del lote 14, abiertos en una droguería sin aire acondicionado, tenían las cápsulas pegadas».', porque: 'Un hecho con lugar y lote ya descarta muchas explicaciones.' },
      { titulo: 'Escribir la pregunta', accion: '«¿La humedad de una droguería sin aire acondicionado pega o ablanda las cápsulas antes de vencerse, y hace que la persona tome una dosis distinta? Lo necesitamos para decidir si cambiamos el frasco».', porque: 'Une el producto, la condición, el tiempo, el daño y la decisión.' },
      { titulo: 'Poner los bordes', accion: 'Entran el lote 14, el frasco actual y el transporte. Queda por fuera el blíster, que no ha tenido avisos.', porque: 'Decir lo que no se revisa evita malentendidos después.' },
      { titulo: 'Anotar los supuestos', accion: '«Suponemos que la tapa cierra bien». Con una pregunta al lado: ¿alguien lo midió?', porque: 'Si el supuesto es falso, el culpable es la tapa y no el clima.' },
      { titulo: 'Escoger a la gente', accion: 'Quien desarrolló el frasco, quien analiza las cápsulas, la persona de la droguería por teléfono y alguien que facilite. Decide la dirección técnica.', porque: 'Cada uno tiene una parte de la respuesta. Nadie está por cortesía.' },
    ],
    conclusion: 'El correo tenía cuatro palabras y no permitía hacer nada. El inicio cabe en media página y mañana mismo alguien puede medir una tapa. El caso es inventado.',
  },
  practica: {
    titulo: 'Arregla la convocatoria', objetivo: [1, 2, 3],
    enunciado: 'Te llega esta invitación: «Reunión sobre los riesgos del agua. Asisten todos los jefes». Preguntas un poco y averiguas tres cosas. En el tanque que alimenta la preparación de un jarabe infantil se han contado más bacterias desde que llovió fuerte. El conteo sigue dentro del límite, pero sube cada semana. Y el viernes hay que decidir si se fabrica el lote grande de diciembre.',
    preguntas: [
      'Escribe la pregunta de riesgo con sus seis partes.',
      'Di una cosa que entra en el alcance, una que no y un supuesto.',
      '¿Quiénes hacen falta de verdad y quién decide?',
    ],
    pistas: [
      'El daño no es «que suban las bacterias». Sigue el agua hasta el niño.',
      'Piensa en lo que todos dan por cierto sobre el filtro o sobre el límite.',
      'Alguien toma las muestras cada semana. ¿Está en la lista de jefes?',
    ],
    solucion: [
      '**Una versión posible:** «Si las bacterias del tanque siguen subiendo a este ritmo, ¿puede el jarabe de diciembre contaminarse antes de vencerse y enfermar a un niño? Lo necesitamos el jueves, para decidir si fabricamos el lote grande».',
      '**Entra:** el tanque y los pasos que siguen hasta el frasco. **No entra:** el agua de los baños y las oficinas, que va por otra tubería.',
      '**Supuesto:** «El filtro está funcionando». Vale la pena preguntar cuándo se probó por última vez.',
      '**Hacen falta** quien toma las muestras, quien sabe de microbiología, quien mantiene el tanque y alguien que facilite. **Decide** la dirección técnica.',
      'Si tu pregunta se quedó en «¿el agua cumple?», mira otra vez. Eso ya se sabe: cumple. Lo que preocupa es hacia dónde va.',
    ],
  },
  caso: {
    titulo: 'La mesa de catorce', objetivo: [3, 4],
    contexto: 'Una empresa de tabletas va a evaluar el riesgo de cambiar el proveedor de un colorante. El gerente de operaciones quiere citar a catorce personas, moderar él mismo y tomar la decisión al final de la reunión. «Así salimos de eso en una mañana», dice. No hay antecedentes reunidos ni pregunta escrita.',
    pregunta: '¿Qué le propones?',
    opciones: [
      { texto: 'Aceptar, porque con todos presentes nadie podrá decir después que no lo sabía.', correcta: false, retro: 'Asistir no es aportar. Catorce personas sin pregunta producen catorce opiniones.' },
      { texto: 'Escribir antes la pregunta, citar a cinco que sepan y que modere otra persona.', correcta: true, retro: 'El gerente puede decidir, y conviene que otro facilite. Con la pregunta y los antecedentes listos, la mañana sí alcanza.' },
      { texto: 'Hacerlo por correo, para que cada área mande su puntaje y se saque un promedio.', correcta: false, retro: 'Sin conversación, cada quien puntúa una pregunta distinta. El promedio de cosas distintas no significa nada.' },
      { texto: 'Contratar a un experto externo para que él haga la evaluación y también la firme.', correcta: false, retro: 'Puede aportar mucho. Pero la decisión y la responsabilidad siguen siendo de la empresa.' },
    ],
  },
  errores: [
    { error: 'Usar el tema como si fuera la pregunta: «el agua», «los cristales», «el proveedor».', correccion: 'Escribe producto, condición, tiempo, daño y decisión. Si falta uno, la discusión se va por ahí.' },
    { error: 'Preguntar por lo que incomoda a la empresa y no por lo que le pasa al paciente.', correccion: 'Sigue el hilo hasta quien usa el medicamento. El reclamo es una consecuencia, no el daño.' },
    { error: 'Dejar cosas por fuera del alcance sin decirlo.', correccion: 'Escríbelas con nombre. Quien lea el informe debe saber qué no se revisó.' },
    { error: 'Esconder la respuesta dentro de la pregunta: «¿Por qué los cristales no son un problema?».', correccion: 'Escríbela de manera que las dos respuestas sean posibles. Si solo cabe una, no hace falta evaluar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué seis partes ayudan a escribir una pregunta de riesgo?', respuesta: 'Producto, etapa, condiciones, tiempo, daño y decisión.' },
    { objetivo: 1, pregunta: '¿Cómo compruebas rápido que tu pregunta sirve?', respuesta: 'Se la muestras a alguien de otra área. Si te puede decir qué dato la contestaría, está lista.' },
    { objetivo: 2, pregunta: '¿Para qué se escriben los supuestos?', respuesta: 'Para poder comprobarlos. Un supuesto callado se vuelve un error que nadie vio entrar.' },
    { objetivo: 3, pregunta: '¿Por qué conviene separar a quien facilita de quien decide?', respuesta: 'Porque si modera quien tiene la última palabra, los demás tienden a contestar lo que esa persona espera.' },
    { objetivo: 4, pregunta: '¿Qué más debe quedar listo, aparte de la pregunta y el equipo?', respuesta: 'Los antecedentes, los recursos, el plazo, lo que se va a entregar y quién decide.' },
  ],
  resumen: [
    'Una pregunta vaga recibe **respuestas correctas a preguntas distintas**.',
    'La buena pregunta nombra **producto, etapa, condiciones, tiempo, daño y decisión**.',
    'El alcance dice lo que entra **y lo que no**. Los supuestos se escriben para comprobarlos.',
    'El equipo se escoge por **lo que hay que saber**. Quien facilita y quien decide son personas distintas siempre que se pueda.',
    'ICH Q9 pide además **antecedentes, recursos, plazo y nivel de decisión** antes de empezar [1].',
  ],
  referencias: [
    Q9('Secciones 4.1, 4.2, 4.3 y 5.3, y sección 7, definición de quienes deciden'),
    LIUQ,
    RIETVELD,
    TRS981('Numerales 3.2, 3.3 y 4.2'),
    R1160('Anexo 1, numeral 1.2, literal j'),
  ],
  keywords: [
    'pregunta de riesgo', 'alcance de evaluación de riesgos', 'equipo interdisciplinario QRM', 'ICH Q9 inicio del proceso',
    'facilitador de gestión de riesgos', 'cristales en parches transdérmicos', 'rotigotina polimorfismo', 'supuestos en gestión de riesgos',
  ],
};
