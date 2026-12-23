/**
 * Clase 5. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), con atención a las secciones 5.1, 5.2, 5.3 y 6.1. Leído en lo que
 * se cita: Shebl 2012 y Shukar 2021. Solo resumen: Shebl 2009.
 *
 * Shebl 2012 compara puntajes con incidentes reportados: esos reportes recogen pocos de los
 * casos reales, y los propios autores lo dicen. La clase avisa ese límite.
 *
 * El caso de Guarne, sus personas, la escala y todas sus cifras son inventados y así se avisa.
 */
import { Q9, SHEBL09, SHEBL12, SHUKAR } from './fuentes.mjs';

export default {
  titulo: 'Novedades de ICH Q9(R1): subjetividad, formalidad, decisiones basadas en riesgo y disponibilidad',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a una clase con cuatro palabras largas y una historia corta. En 2023 la guía Q9 se revisó por primera vez, y el Curso de Gestión de Riesgos en la Calidad Farmacéutica no podía pasar de largo. Las novedades nacieron de problemas muy humanos: opinar en vez de mirar datos, llenar formatos por llenar, decidir tarde y olvidar que un medicamento que falta también hace daño.' },
  objetivo: 'El objetivo de esta clase es que apliques los cuatro temas nuevos de la guía Q9: controlar la subjetividad, escoger cuánta formalidad usar, tomar decisiones con estructura y proteger la disponibilidad del medicamento.',
  gancho: {
    titulo: 'Un dos y un ocho',
    texto: 'Guarne, Antioquia. Una planta llena ampollas de un medicamento que frena el sangrado después del parto. La máquina tiene veinticuatro años y cada vez rompe más ampollas. A veces una esquirla de vidrio salta a la ampolla vecina. El turno del día le pone puntaje a la probabilidad: dos, de diez. El turno de la noche evalúa lo mismo, en la misma máquina y con el mismo formato. Le pone ocho. Leonilde, de calidad, tiene las dos hojas en la mano. ¿A cuál le cree?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Un grupo de profesionales escucha a una compañera que señala gráficas en una pantalla.',
      pie: 'Una gráfica no elimina las opiniones. Obliga a decir de dónde salen.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/puntajes-de-equipos-frente-a-incidentes.webp', ancho: 600, alto: 568,
      alt: 'Gráfica con dos líneas para trece fallas. La línea punteada, que muestra los puntajes del equipo, sube y baja entre tres y diez. La línea continua, con los incidentes reportados, se queda entre uno y tres.',
      pie: 'Un hospital comparó lo que su equipo creía con lo que se reportó en tres años. La línea punteada son los puntajes de probabilidad. La continua, los incidentes. Casi no se parecen. Hay que leerla con cuidado: muchos incidentes nunca se reportan, así que la línea de abajo también se queda corta [3].',
      credito: { fuente: 'Shebl NA, Franklin BD, Barber N. BMC Health Serv Res. 2012;12:150, figura 1', url: 'https://doi.org/10.1186/1472-6963-12-150', licencia: 'CC BY 2.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/razones-de-desabastecimiento-en-2020.webp', ancho: 634, alto: 667,
      alt: 'Círculo azul dividido en seis partes iguales, cada una con una razón de la falta de medicamentos en Estados Unidos en 2020 y su porcentaje. La que dice desconocida tiene el 57 por ciento.',
      pie: 'Razones que se dieron para la falta de medicamentos en Estados Unidos en 2020. Las seis partes están dibujadas del mismo tamaño, así que mira los números. La razón más frecuente, con el 57 %, es «desconocida». Los problemas de fabricación suman un 8 % y las materias primas un 7 %. Más de la mitad de las veces, nadie supo decir por qué faltaba [4].',
      credito: { fuente: 'Shukar S, Zahoor F, Hayat K, et al. Front Pharmacol. 2021;12:693426, figura 4', url: 'https://doi.org/10.3389/fphar.2021.693426', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Los dos turnos usaron el mismo formato y sacaron un dos y un ocho. ¿Quién está mintiendo?',
      respuesta: 'Nadie. Lo más probable es que hayan respondido preguntas distintas sin darse cuenta. Eso es lo primero que revisa Leonilde.',
    },
    {
      pregunta: 'Si la máquina es peligrosa, ¿por qué no se apaga y ya?',
      respuesta: 'Porque hay salas de parto que dependen de esas ampollas. Apagarla también tiene un riesgo, y hay que ponerlo en la balanza.',
    },
  ],
  objetivos: [
    'Reconocer de dónde sale la subjetividad de una evaluación y cómo controlarla.',
    'Escoger el grado de formalidad según la incertidumbre, la importancia y la complejidad.',
    'Diferenciar una decisión muy estructurada, una sencilla y una basada en reglas.',
    'Incluir la disponibilidad del medicamento en una decisión de calidad.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Subjetividad', definicion: 'La parte de una evaluación que depende de quién la hace. Entra por los prejuicios, por preguntas mal planteadas y por escalas mal diseñadas [1].' },
    { icono: 'Layers', termino: 'Formalidad', definicion: 'Cuánta estructura, documentos y herramientas usa una evaluación. Va de menos a más, como un volumen, y no es un interruptor [1].' },
    { icono: 'GitBranch', termino: 'Decisión basada en riesgo', definicion: 'Una decisión que se apoya en lo que se sabe del riesgo y deja claro qué se aceptó y por qué [1].' },
    { icono: 'Package', termino: 'Disponibilidad', definicion: 'Que el medicamento esté cuando la persona lo necesita. Los problemas de calidad y de fabricación son una causa importante de que falte [1].' },
    { icono: 'Search', termino: 'Incertidumbre', definicion: 'Lo que no sabemos sobre los peligros, los daños y sus riesgos [1].' },
  ],
  mapa: {
    centro: 'Lo nuevo de la guía Q9',
    ramas: [
      { titulo: 'Subjetividad', icono: 'Users', nodos: ['Pregunta clara', 'Escala bien hecha', 'Datos antes que opiniones'] },
      { titulo: 'Formalidad', icono: 'Layers', nodos: ['Incertidumbre', 'Importancia', 'Complejidad'] },
      { titulo: 'Decisiones', icono: 'GitBranch', nodos: ['Muy estructuradas', 'Sencillas', 'Por reglas'] },
      { titulo: 'Disponibilidad', icono: 'Package', nodos: ['Variación del proceso', 'Equipos viejos', 'Proveedores'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los dos tenían razón',
      parrafos: [
        'Leonilde pudo hacer lo de siempre: sumar dos y ocho, dividir por dos y escribir un cinco. Nadie habría protestado. Y el cinco no habría significado nada.',
        'En vez de eso, sentó a los dos turnos en la misma mesa y les hizo una pregunta tonta: «Cuando pusieron el número, ¿en qué estaban pensando?».',
        'Édison, del turno del día, respondió primero. Pensaba en la ampolla que llega al hospital. Como hay una cámara que revisa cada una, casi nunca sale una con vidrio. Por eso el dos. En la noche pensaban en otra cosa: en cuántas veces se rompe una ampolla dentro de la máquina. Eso pasa a cada rato. Por eso el ocho.',
        'Después salió algo más. Édison había ayudado a comprar esa máquina cuando era joven. La conocía por el sonido. «Es noble», dijo, y se rio. El turno de la noche, en cambio, la limpiaba. Eran los que sacaban los vidrios con pinzas a las tres de la mañana. Cada quien puso el número desde el lugar donde le tocaba pararse.',
        'Ninguno mintió. Pero con esas dos hojas no se podía decidir nada. La revisión de la guía Q9 habla justamente de eso: cada persona percibe los riesgos de una manera distinta [1].',
      ],
    },
    {
      titulo: 'La opinión siempre entra, y hay que verla entrar',
      parrafos: [
        'La guía le puso nombre: **subjetividad**. Dice que puede afectar todas las etapas, y sobre todo dos: cuando buscas los peligros y cuando calculas qué tan probable y qué tan grave es el daño [1].',
        'Entra por tres puertas. La primera son las personas, con sus gustos y sus miedos. La segunda es una **pregunta mal hecha**, como la de los dos turnos. La tercera es una **escala mal diseñada**, donde el seis y el siete se distinguen solo por el ánimo de quien escribe [1].',
        'No es un problema exclusivo de Guarne. En un estudio, dos grupos de profesionales de hospitales analizaron el mismo proceso por separado. Cada uno encontró **cincuenta fallas** posibles. Solo diecisiete aparecieron en las dos listas [2]. Era gente preparada, con el mismo método y el mismo tema. Miraron el mismo cuarto y vieron muebles distintos.',
        'La guía es realista. No promete eliminar la subjetividad, porque no se puede. Pide **controlarla**: hablar de los prejuicios en voz alta, usar bien las herramientas y apoyarse en todos los datos que haya [1].',
        'Leonilde lo llevó a la práctica con tres cambios. Escribió la pregunta completa en la primera línea: «¿Con qué frecuencia sale de la planta una ampolla con vidrio?». Le puso un número real a cada nivel de la escala. Y pidió los registros antes de abrir la discusión.',
        'Entonces la cuenta fue fácil. Es un ejemplo, pero síguela. En cada lote de sesenta mil ampollas se rompen treinta, y supongamos que cada una ensucia a una vecina. En las pruebas, la cámara encontró veintinueve de cada treinta. Se escapa **una por lote**. En la escala nueva, una entre sesenta mil es un tres. Ni dos, ni ocho, ni cinco.',
      ],
    },
    {
      titulo: 'La formalidad se sube y se baja',
      parrafos: [
        'Con el tres sobre la mesa, alguien preguntó si hacía falta tanto papel. En la planta había dos costumbres. Unos querían un informe de cuarenta páginas para todo. Otros anotaban «riesgo bajo» en una esquina y seguían.',
        'La guía propone algo distinto. La **formalidad** funciona como el volumen de un radio: tiene muchos puntos entre el silencio y el máximo [1]. Tres cosas te dicen cuánto subirlo.',
        'La primera es la **incertidumbre**: cuánto te falta por saber. La segunda es la **importancia**: qué tanto pesa esa decisión en la calidad del producto. La tercera es la **complejidad**: cuántas piezas se mueven a la vez. Si las tres están altas, sube el volumen. Si las tres están bajas, no hace falta despertar al vecindario.',
        'Con el volumen alto trabajas con un equipo de varias áreas, usas una herramienta, haces un informe propio y quizá alguien con experiencia dirige la discusión. Con el volumen bajo, la evaluación puede quedar dentro de otro documento, como un control de cambios, y resolverse entre pocas personas [1]. En los dos casos se piensa. Solo cambia la estructura.',
        'Hay una excusa que la guía cierra con candado. **La falta de gente o de tiempo no justifica** bajar la formalidad [1]. El riesgo decide el volumen. La agenda no.',
        'Las ampollas tenían las tres señales encendidas. Nadie sabía cuánto iba a empeorar la máquina, el daño podía ser grave y había hospitales esperando. Aquí sí tocaba subirlo.',
      ],
    },
    {
      titulo: 'Decidir también tiene método',
      parrafos: [
        'Un análisis precioso que termina en «hay que mejorar» no decidió nada. Por eso la revisión le dedica un tema propio a las **decisiones basadas en riesgo**. Describe tres maneras de llegar a una [1].',
        'La más sencilla es la **regla**. Ya se estudió el tema, ya hay un límite escrito, y solo queda aplicarlo. Si la nevera pasa de ocho grados, el producto queda en espera. Nadie convoca un comité a medianoche.',
        'La segunda es **menos estructurada**. La decisión puede ser importante, pero el terreno es conocido y alcanza con lo que ya se sabe.',
        'La tercera es **muy estructurada**. Se ponen las opciones una al lado de otra y se compara cada una con calma antes de escoger. Es para lo importante, lo incierto y lo enredado [1]. Era el caso de Leonilde.',
        'En cualquiera de las tres deben quedar claras cuatro cosas: qué peligros hay, qué riesgo traen, qué controles hacen falta y si el riesgo que queda se puede aceptar [1]. Esa última pregunta es la que más se salta la gente. Todo control deja algo por fuera. Alguien tiene que mirar ese resto y decir, con nombre y firma, que lo acepta.',
        'Y un detalle que parece menor. Los datos tienen que ser confiables [1]. Una decisión impecable, tomada con un registro llenado de memoria, sigue siendo una apuesta.',
      ],
    },
    {
      titulo: 'Que no falte también es calidad',
      parrafos: [
        'La primera opción que se oyó en la reunión fue la valiente: «Apaguen esa máquina hoy y boten todo lo que hay en bodega». Sonaba responsable. Leonilde preguntó quién iba a llamar a las salas de parto.',
        'La guía dice que los problemas de calidad y de fabricación son una causa importante de que falten medicamentos. Y nombra tres lugares donde mirar: los **procesos que varían** demasiado, las **instalaciones y equipos viejos**, y los **proveedores** que nadie vigila [1]. La máquina de Guarne estaba en la segunda casilla desde hacía años.',
        'Así que el equipo hizo la comparación completa. Había ampollas en bodega para **cinco semanas**. Cambiar la pieza gastada tomaba **tres**. Si paraban ahora, quedaban dos semanas de margen. Si esperaban a que la máquina se dañara del todo, nadie podía prometer ese margen.',
        'Decidieron parar esa misma noche. Lo que estaba en bodega se revisó otra vez, ampolla por ampolla, antes de despachar. Avisaron a los hospitales con fechas claras. Y pidieron la cotización de una máquina nueva, porque una pieza no le quita veinticuatro años a nadie.',
        'La reparación tomó tres semanas y dos días. No faltó una sola ampolla. El turno de la noche fue el primero en probar la máquina, y esta vez Édison se quedó a limpiar con ellos. Cuando volvieron a llenar la hoja, los dos equipos pusieron el mismo número. No porque pensaran igual, sino porque por fin estaban respondiendo **la misma pregunta**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'La misma máquina, tres puntajes',
      alt: 'Barras con el puntaje de probabilidad: el turno del día puso dos, el turno de la noche puso ocho y los dos juntos, con la pregunta clara y los datos, llegaron a tres.',
      eje: 'Puntaje de probabilidad, de 1 a 10',
      barras: [
        { etiqueta: 'Turno del día, sin datos', valor: 2, rotulo: '2: pensaba en el hospital', tono: 'normal' },
        { etiqueta: 'Turno de la noche, sin datos', valor: 8, rotulo: '8: pensaba en la máquina', tono: 'alerta' },
        { etiqueta: 'Los dos, con datos', valor: 3, rotulo: '3: una de cada 60.000', tono: 'bien' },
      ],
      nota: 'El promedio de los dos primeros sería 5. No corresponde a ninguna realidad.',
      fuente: 'ejemplo inventado para esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Con el volumen alto y con el volumen bajo',
      alt: 'Comparación entre una evaluación de alta y una de baja formalidad según equipo, herramientas, documento y cuándo conviene.',
      columnas: ['Pregunta', 'Más formalidad', 'Menos formalidad'],
      filas: [
        ['¿Quién participa?', 'Un equipo de varias áreas, a veces con quien facilite', 'Pocas personas que conocen el tema'],
        ['¿Con qué herramienta?', 'Una reconocida, como una matriz o un árbol de fallas', 'Puede no usarse ninguna'],
        ['¿Dónde queda escrito?', 'En un informe propio', 'Dentro de otro documento, como un control de cambios'],
        ['¿Cuándo conviene?', 'Se sabe poco, importa mucho o es complejo', 'Se conoce bien, importa menos y es simple'],
        ['Un ejemplo', 'Vidrio en una ampolla inyectable', 'Cambio de proveedor de cinta para las cajas'],
      ],
      nota: 'Son los extremos. La mayoría de los casos queda en algún punto del medio.',
      fuente: 'ICH Q9(R1), sección 5.1 [1]; los ejemplos son propios.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: '¿Cuánta estructura necesita esta decisión?',
      alt: 'Tres preguntas en orden: si ya hay una regla se aplica; si el error no llega lejos se decide de forma sencilla; si además se sabe poco o es complejo, se decide con mucha estructura.',
      preguntas: [
        {
          pregunta: '¿Ya hay una regla escrita que dice qué hacer?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Aplícala. No hace falta una evaluación nueva.', tono: 'bien' },
            { cuando: 'No, o la situación es distinta', hacer: 'Sigue con la próxima pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: 'Si te equivocas, ¿puede dañar a alguien o dejarlo sin medicamento?',
          respuestas: [
            { cuando: 'Es muy difícil', hacer: 'Decide de forma sencilla y anota la razón.', tono: 'bien' },
            { cuando: 'Sí', hacer: 'Falta una pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Sabes poco del problema, o tiene muchas piezas?',
          respuestas: [
            { cuando: 'No, es conocido', hacer: 'Usa lo que ya se sabe. Con pocas personas y buenos datos puede bastar.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Reúne al equipo, compara opciones y escribe un informe.', tono: 'alto' },
          ],
        },
      ],
      nota: 'Es una simplificación para aprender. Tu empresa debe describir su propio criterio en el sistema de calidad.',
      fuente: 'elaboración propia a partir de ICH Q9(R1), secciones 5.1 y 5.2 [1].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'dato', dato: '17',
      titulo: 'Fallas en común',
      texto: 'Dos grupos analizaron el mismo proceso y encontraron 50 fallas cada uno. Solo 17 coincidían [2]. Si tu evaluación la hizo un solo grupo, pregúntate qué habría visto otro.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Dos personas ponen puntajes muy distintos a la misma falla. ¿Qué haces primero?',
      opciones: [
        { texto: 'Saco el promedio, porque así las dos opiniones pesan lo mismo.', correcta: false, retro: 'El promedio esconde el desacuerdo. En Guarne habría dado cinco, un número que no describía nada.' },
        { texto: 'Me quedo con el más alto, porque en calidad conviene exagerar.', correcta: false, retro: 'Parece prudente, pero gasta recursos donde no toca y no aclara por qué pensaban distinto.' },
        { texto: 'Reviso si respondieron la misma pregunta y busco los datos.', correcta: true, retro: 'Ese es el camino. Casi siempre hay una pregunta confusa o un dato que una de las dos no conocía.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un jefe dice: «Es un tema grave y sabemos poco, pero estamos cortos de personal. Hagamos una evaluación sencilla». ¿Qué dice la guía?',
      opciones: [
        { texto: 'Que la falta de recursos no justifica bajar la formalidad.', correcta: true, retro: 'Sí. La formalidad la fijan la incertidumbre, la importancia y la complejidad. Si falta gente, se reorganiza el trabajo o se detiene otra cosa.' },
        { texto: 'Que se puede, si después se completa con un informe más largo.', correcta: false, retro: 'Escribir más tarde no arregla una evaluación pobre. La decisión ya se habría tomado con poca información.' },
        { texto: 'Que se puede, si el jefe firma y asume la responsabilidad.', correcta: false, retro: 'La firma dice quién decide. No reemplaza el conocimiento que falta ni protege al paciente.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Para decidir hay que medir', texto: 'Si tus evaluaciones se quedan sin datos, empieza por escoger buenos indicadores. Aquí te mostramos cómo.', boton: 'Ver indicadores de calidad', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: '¿Dónde seguir formándote?', texto: 'Reunimos cursos gratuitos de agencias como la FDA, la OMS y la EMA, para que compares lo aprendido con otras fuentes.', boton: 'Ver los cursos gratuitos', ruta: '/articulos/formacion-gratuita-calidad-farmaceutica-fda-oms-ich-ema' },
  ],
  ejemploResuelto: {
    titulo: 'Tres opciones sobre la mesa',
    enunciado: 'Así se veía la decisión de Leonilde, paso a paso. Hay 5 semanas de inventario, la reparación tarda 3 y se escapa una ampolla con vidrio por lote de 60.000. Las cifras son inventadas.',
    pasos: [
      { titulo: 'Escribir las opciones', accion: 'A: seguir igual hasta que llegue la máquina nueva. B: parar y botar la bodega. C: parar, reparar y revisar otra vez lo que está en bodega.', porque: 'Si solo hay una opción escrita, no es una decisión. Es un anuncio.' },
      { titulo: 'Mirar el daño por mala calidad', accion: 'En A se sigue escapando vidrio en cada lote. En B no sale nada. En C sale solo lo que pasó una segunda revisión.', porque: 'La severidad es alta en las tres. Lo que cambia es la probabilidad.' },
      { titulo: 'Mirar el daño por falta', accion: 'En A no falta nada, por ahora. En B faltan 3 semanas completas. En C hay 5 semanas de producto y se necesitan 3: sobran 2.', porque: 'Una mujer que sangra y no recibe el medicamento también sufre un daño.' },
      { titulo: 'Mirar el tiempo', accion: 'Si la máquina se daña y la decisión se aplaza 4 semanas, queda 1 semana de inventario y se necesitan 3.', porque: 'La misma opción, un mes después, ya no sirve. Aplazar es una decisión, aunque nadie la firme.' },
      { titulo: 'Aceptar lo que queda', accion: 'Con C puede escaparse alguna ampolla en la segunda revisión. Se calcula, se escribe, y la dirección la acepta o pide otro control.', porque: 'El riesgo nunca llega a cero. Alguien debe mirar lo que queda y responder por ello.' },
    ],
    conclusion: 'Escogen C y la firman esa noche. El informe tiene seis páginas, con las tres opciones, los datos y las dudas. Quien lo lea dentro de dos años entenderá por qué se hizo así.',
  },
  practica: {
    titulo: 'Ponle volumen a cada caso', objetivo: 2,
    enunciado: 'Llegan tres solicitudes el mismo día. La primera: cambiar el proveedor de la cinta que cierra las cajas de cartón. La segunda: empezar a fabricar, en la misma sala, un producto que nunca se ha hecho en la planta y que es muy potente. La tercera: un lote estuvo dos horas a treinta y un grados, y ya existe un procedimiento que dice qué hacer cuando pasa de treinta.',
    preguntas: [
      '¿Qué solicitud pide más formalidad y por qué?',
      '¿Cuál se resuelve con una regla?',
      '¿Qué escribirías en la que pide menos?',
    ],
    pistas: [
      'Usa las tres señales: cuánto sabes, cuánto importa y cuántas piezas se mueven.',
      'Si el procedimiento ya contesta, no necesitas inventar la respuesta.',
      'Poca formalidad no quiere decir cero registros.',
    ],
    solucion: [
      '**La segunda pide más.** Se sabe poco, porque nunca se ha hecho. Importa mucho, porque es potente. Y es compleja: limpieza, aire, personal y equipos. Va con equipo de varias áreas, herramienta e informe propio.',
      '**La tercera va por regla.** Se aplica el procedimiento. Solo haría falta evaluar de nuevo si la situación fuera distinta de la que el procedimiento previó.',
      '**La primera pide menos.** Unas líneas en el control de cambios: qué se cambia, por qué no afecta al medicamento y qué se va a mirar en la primera entrega, por ejemplo que las cajas no se abran.',
      'Si alguien pide que los tres casos tengan el mismo formato, ya sabes qué contestarle.',
    ],
  },
  caso: {
    titulo: 'El número que hacía falta', objetivo: 1,
    contexto: 'Un equipo evalúa si puede liberar un antibiótico inyectable mientras investiga unas partículas. En la primera ronda, el puntaje supera el límite y obliga a detener el despacho. Quien dirige la reunión dice: «El hospital está sin existencias. Volvamos a votar, pensando en los pacientes que esperan». En la segunda ronda, todos bajan un punto y el resultado queda por debajo del límite.',
    pregunta: '¿Qué está pasando y qué propones?',
    opciones: [
      { texto: 'Está bien, porque la guía nueva pide pensar en la disponibilidad y esta vez el equipo sí la tuvo en cuenta.', correcta: false, retro: 'La disponibilidad cuenta, pero no vuelve menos probables las partículas. Son dos riesgos y se comparan de frente, no se esconde uno dentro del otro.' },
      { texto: 'Se cambió el puntaje para llegar a un resultado. Dejo el primero y comparo aparte liberar y no liberar.', correcta: true, retro: 'Eso es honesto. El puntaje dice lo que se sabe de las partículas. La falta del medicamento es otro riesgo y merece su propia línea en la decisión.' },
      { texto: 'Hay subjetividad, así que anulo las dos rondas y le pido a una sola persona experta que ponga el puntaje.', correcta: false, retro: 'Una sola persona también tiene prejuicios, y ahora nadie los discute. Hacen falta datos y una pregunta clara.' },
      { texto: 'El límite está mal puesto. Pido subirlo un punto para que la primera votación permita despachar el lote.', correcta: false, retro: 'Mover la meta en medio del partido es la misma trampa con otro nombre. Los límites se revisan sin un lote esperando en la puerta.' },
    ],
  },
  errores: [
    { error: 'Promediar puntajes para no discutir.', correccion: 'La diferencia es información. Pregunta qué estaba pensando cada quien antes de tocar los números.' },
    { error: 'Usar el formato largo para todo, «por si acaso».', correccion: 'La guía pide un esfuerzo a la medida [1]. Si todo es urgente y solemne, lo grave se pierde en la pila.' },
    { error: 'Terminar la evaluación sin decidir.', correccion: 'Deja escrito qué control se pone, quién lo hace, cuándo, y quién acepta el riesgo que queda.' },
    { error: 'Usar la falta del medicamento para dejar pasar un producto malo.', correccion: 'La disponibilidad se pone en la balanza junto con la calidad. No borra las exigencias de la norma.' },
    { error: 'Enterarse del inventario cuando ya se paró la máquina.', correccion: 'Pregunta por las existencias al empezar la evaluación. A veces actuar pronto es lo que evita la escasez.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué tres puertas entra la subjetividad?', respuesta: 'Por los prejuicios de las personas, por preguntas mal planteadas y por escalas mal diseñadas.' },
    { objetivo: 2, pregunta: '¿Qué tres señales te dicen cuánta formalidad usar?', respuesta: 'La incertidumbre, la importancia de la decisión y la complejidad.' },
    { objetivo: 3, pregunta: 'La nevera marcó nueve grados y tu procedimiento dice qué hacer. ¿Qué tipo de decisión es?', respuesta: 'Una decisión basada en reglas. El riesgo ya se estudió antes y solo queda aplicar lo escrito.' },
    { objetivo: 3, pregunta: '¿Qué cuatro cosas deben quedar claras al decidir?', respuesta: 'Los peligros, sus riesgos, los controles necesarios y si el riesgo que queda se puede aceptar.' },
    { objetivo: 4, pregunta: '¿En qué tres lugares de la fabricación mira la guía para evitar que falte un medicamento?', respuesta: 'En la variación de los procesos, en las instalaciones y equipos, y en los proveedores y servicios contratados.' },
  ],
  resumen: [
    'La **subjetividad** no se elimina. Se controla con una pregunta clara, una buena escala y datos [1].',
    'La **formalidad** sube con la incertidumbre, la importancia y la complejidad. La falta de recursos no es excusa para bajarla [1].',
    'Una **decisión** puede seguir una regla, ser sencilla o ser muy estructurada. Siempre dice qué riesgo se acepta [1].',
    'La **disponibilidad** hace parte de la protección del paciente. Mira procesos, equipos viejos y proveedores [1].',
    'Dos equipos preparados pueden ver cosas distintas en el mismo proceso. **Pregunta antes de promediar.**',
  ],
  referencias: [
    Q9('Secciones 3, 5.1, 5.2, 5.3, 6.1 y 7'),
    SHEBL09,
    SHEBL12,
    SHUKAR,
  ],
  keywords: [
    'novedades ICH Q9(R1)', 'subjetividad en gestión de riesgos', 'formalidad en gestión de riesgos de calidad', 'decisiones basadas en riesgo',
    'desabastecimiento de medicamentos calidad', 'ICH Q9 revisión 2023', 'incertidumbre importancia complejidad', 'sesgo en evaluación de riesgos',
  ],
};
