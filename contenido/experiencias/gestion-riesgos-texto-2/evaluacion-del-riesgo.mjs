/**
 * Clase 9. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), Morelli 2023, Romanowski 2026 y Daehn 2021. Leído en lo que se
 * cita: OMS TRS 981 Anexo 2 y Resolución 1160, Anexo 1.
 *
 * Los porcentajes 24,4 %, 19,5 %, 17,1 % y 5 % son de Teuchner y colaboradores; se leyeron
 * citados en Daehn y así se dice en la clase. Daehn midió la punta del frasco, no el líquido.
 * Frasco contaminado no es lo mismo que ojo infectado: la clase lo aclara.
 *
 * El laboratorio de La Estrella, Mariela, Gustavo, la escala y la tabla de peligros son
 * inventados. Escala: menos de 1 de cada mil, baja; de 1 a 50, media; más de 50, alta.
 * Con ella, 2 % = 20 de cada mil, media; 24,4 % = 244 de cada mil, alta.
 */
import { Q9, ROMANOWSKI, MORELLI, DAEHN, TRS981, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Evaluación del riesgo: identificación de peligros, análisis y valoración',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. La clase pasada terminamos con una buena pregunta. Hoy la contestamos. Vas a hacer tres cosas, siempre en el mismo orden: buscar lo que puede salir mal, pensar qué tan probable y qué tan grave es, y compararlo con un límite que ya estaba puesto. El orden importa más de lo que parece, y una gota para los ojos nos lo va a mostrar.' },
  objetivo: 'El objetivo de esta clase es que sepas identificar peligros, analizar cada uno con los datos que tengas y valorar el resultado frente a un criterio, sin esconder lo que todavía no sabes.',
  gancho: {
    titulo: 'Doce peligros y ninguno en el baño de la casa',
    texto: 'En La Estrella, un laboratorio prepara el lanzamiento de unas lágrimas artificiales. Serán en frasco de varios usos y sin conservante, porque la gente las pide así. Mariela, que es microbióloga, dirige la evaluación. Al final de la mañana el tablero tiene doce peligros: el agua, el filtro, los guantes, el aire. Todos de la planta. Entonces Gustavo, el de la bodega, levanta la mano: «Mi mamá usa de esas. Abre un frasco en enero, se toca el ojo con la punta y lo guarda al lado del cepillo de dientes. ¿Eso dónde va?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-calidad.webp', ancho: 820, alto: 815,
      alt: 'Un hombre con bata levanta un frasco pequeño y lo mira a contraluz.',
      pie: 'Mirar el frasco es parte del trabajo. Hay peligros que solo se ven cuando sigues al frasco hasta la casa.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/ulcera-de-cornea-por-lagrimas-contaminadas.webp', ancho: 800, alto: 517,
      alt: 'Un ojo muy rojo, con una mancha blanca sobre la parte oscura y líquido claro acumulado en el borde de abajo.',
      pie: 'El ojo de una mujer de 72 años en Estados Unidos, en 2023. La mancha blanca es una úlcera, una herida abierta por la infección. En el frasco de lágrimas que ella usaba creció la misma bacteria [3]. Es un solo caso: muestra qué tan grave puede ser, no cada cuánto ocurre.',
      credito: { fuente: 'Morelli MK, Kloosterboer A, Fulton SA, et al. Antimicrob Agents Chemother. 2023;67(7):e00277-23, figura 1', url: 'https://doi.org/10.1128/aac.00277-23', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/goteros-con-la-punta-marcada.webp', ancho: 749, alto: 723,
      alt: 'Varios frascos de gotas para los ojos, destapados, con un círculo rojo alrededor de la punta por donde sale la gota.',
      pie: 'Los círculos rojos marcan la punta, el lugar donde el equipo de Hamburgo pasó un hisopo para buscar bacterias. De 245 muestras, cinco estaban contaminadas [5]. Eran frascos de un quirófano, usados por personal entrenado y durante pocos días. No representan un frasco de casa.',
      credito: { fuente: 'Daehn T, Schneider A, Knobloch J, et al. Sci Rep. 2021;11:20364, figura 1', url: 'https://doi.org/10.1038/s41598-021-99892-8', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué crees que los doce peligros del tablero eran de la planta?',
      respuesta: 'Porque todas las personas de la mesa trabajan ahí. Uno ve primero lo que tiene cerca. Por eso conviene seguir el producto hasta quien lo usa.',
    },
    {
      pregunta: 'Si te digo «riesgo medio», ¿qué entiendes tú y qué entendería tu jefe?',
      respuesta: 'Es muy posible que cosas distintas. Una palabra así solo sirve cuando antes se escribió qué significa.',
    },
  ],
  objetivos: [
    'Identificar peligros con varias fuentes, siguiendo el producto hasta el paciente.',
    'Analizar la probabilidad y la severidad del daño con los datos disponibles.',
    'Valorar el resultado frente a un criterio escrito antes de empezar.',
    'Reconocer la incertidumbre y decir qué tan firme es el dato que usaste.',
  ],
  conceptos: [
    { icono: 'Search', termino: 'Identificar peligros', definicion: 'Buscar de forma ordenada qué podría hacer daño. Responde a la pregunta «¿qué puede salir mal?» [1].' },
    { icono: 'Gauge', termino: 'Analizar el riesgo', definicion: 'Estimar qué tan probable es el daño y qué tan grave sería. En algunas herramientas también cuenta si se alcanza a detectar [1].' },
    { icono: 'Scale', termino: 'Valorar el riesgo', definicion: 'Comparar lo analizado con un criterio dado, teniendo en cuenta qué tan fuerte es la evidencia [1].' },
    { icono: 'Eye', termino: 'Incertidumbre', definicion: 'Lo que no se sabe del todo. Viene de los vacíos de conocimiento, de lo que varía y de lo que podría no detectarse [1].' },
    { icono: 'Droplets', termino: 'Frasco multidosis', definicion: 'El que se abre una vez y se usa muchas. Suele llevar un conservante, o una boquilla especial, para que lo que entre no crezca [2].' },
  ],
  mapa: {
    centro: 'Evaluar un riesgo',
    ramas: [
      { titulo: '1. Identificar', icono: 'Search', nodos: ['Datos de antes', 'El recorrido del producto', 'Personas que saben', 'Quejas y preocupaciones'] },
      { titulo: '2. Analizar', icono: 'Gauge', nodos: ['¿Qué tan probable?', '¿Qué tan grave?', '¿Se alcanza a notar?'] },
      { titulo: '3. Valorar', icono: 'Scale', nodos: ['El criterio ya escrito', '¿Está por encima?', 'Fuerza del dato'] },
      { titulo: 'Lo que no se sabe', icono: 'Eye', nodos: ['Se escribe', 'Dice qué medir'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que pasó con unas gotas',
      parrafos: [
        'A comienzos de 2023, en Estados Unidos, empezó a enfermarse gente que no tenía nada en común. Vivían en estados distintos y no se conocían. Una de ellas fue una mujer de 72 años con una herida en el ojo que no respondía a los antibióticos. En su frasco de lágrimas artificiales creció la misma bacteria que tenía en la córnea [3].',
        'Eran 81 personas. Catorce perdieron visión y cuatro murieron [2]. Las lágrimas venían en frasco de varios usos y no llevaban conservante. Además, parece que se fabricaron sin seguir las buenas prácticas [2].',
        'Después, un grupo de investigadores hizo una prueba sencilla. Puso la bacteria del brote en lágrimas que sí tenían conservante. En veinticuatro horas ya no podían encontrarla. Creen que el brote se habría podido evitar [2].',
        'Mariela conocía esta historia. Por eso el tablero estaba lleno de peligros de fabricación. Miró hacia donde había ocurrido el desastre, y era natural. Pero el frasco no se queda en la fábrica.',
      ],
    },
    {
      titulo: 'Primero, salir a buscar',
      parrafos: [
        '**Identificar** es la parte más parecida al trabajo de un detective. Todavía no se puntúa nada. Solo se pregunta qué podría salir mal y qué consecuencias tendría [1].',
        'ICH Q9 menciona cuatro lugares donde buscar: los datos históricos, el análisis teórico, la opinión de personas informadas y las preocupaciones de los interesados [1]. En palabras de todos los días: lo que ya pasó, lo que podría pasar según el proceso, lo que saben los que saben y lo que le inquieta a la gente.',
        'La OMS agrega un consejo práctico: hacer la lista de todos los riesgos que uno esperaría de forma razonable, paso por paso [4]. Mariela borró «planta» del tablero y dibujó el camino completo. Fabricar, envasar, transportar, vender, abrir, usar, guardar, volver a usar, botar.',
        'En «usar» aparecieron cinco peligros nuevos en diez minutos. La punta que toca las pestañas. Los dedos. El frasco abierto por meses. La tapa que se pierde. Dos hermanas que comparten el mismo gotero.',
        'Cada uno se escribió como una historia corta, con causa y final: «La punta toca el ojo, entran bacterias, crecen dentro del frasco y la gota siguiente infecta a la persona». Escrito así ya se ve dónde se podría cortar la cadena. «Contaminación», a secas, no deja ver nada.',
        'La mamá de Gustavo no era una anécdota. Era una fuente de información, y la única de la mesa que había usado el producto como lo usan los clientes.',
      ],
    },
    {
      titulo: 'Después, qué tan probable y qué tan grave',
      parrafos: [
        'Ahora sí se **analiza**. Tomemos el peligro de la mamá: la punta toca el ojo, entran bacterias y crecen, porque no hay conservante.',
        '¿Qué tan grave sería? Lo de 2023 contesta. Se puede perder la vista. En la escala que habían acordado, eso era severidad alta.',
        'Hay herramientas que añaden una tercera pregunta: ¿se alcanzaría a notar a tiempo [1]? Aquí la respuesta era mala. El líquido se ve transparente aunque tenga bacterias. Nadie en su casa podría darse cuenta antes de ponerse la gota.',
        '¿Qué tan probable? Mariela encontró un estudio alemán. En un hospital de Hamburgo tomaron 245 muestras de la punta de frascos multidosis y cinco tenían bacterias [5]. Dos de cada cien. «Probabilidad media», escribió. Alguien respiró aliviado.',
        'Aquí Gustavo volvió a preguntar, y otra vez era una buena pregunta. «¿Esos frascos quién los usaba?». Enfermeras y cirujanos, en un quirófano. Menos de una semana. Y con conservante.',
        'El mismo artículo traía otro dato, unos párrafos más adelante. En un estudio anterior, los frascos que usaban los propios pacientes estaban contaminados en veinticuatro de cada cien [5]. Doce veces más. **El primer número era correcto. Solo que contestaba otra pregunta.**',
        'Fíjate en lo que vale cada dato. Antes de usarlo, pregúntale tres cosas: ¿a quién midieron?, ¿en qué condiciones?, ¿se parece a lo mío?',
      ],
    },
    {
      titulo: 'Lo que falta también se escribe',
      parrafos: [
        '¿Entonces veinticuatro de cada cien pacientes van a perder la vista? No, y conviene decirlo con calma. Una punta con bacterias no es un ojo infectado. Casi siempre son bacterias de la piel, y el ojo sabe defenderse. Los autores dicen que las infecciones por esta causa parecen poco frecuentes, aunque hay casos descritos [5].',
        'La definición de riesgo habla de la probabilidad **del daño** [1]. No de la probabilidad de que algo se ensucie. Entre la punta sucia y la úlcera hay varios pasos, y nadie en la mesa sabía cuántos frascos llegan hasta el final. Menos aún sin conservante.',
        'Mariela no inventó un número. Escribió: «No sabemos cuántos frascos contaminados terminan en infección. El estudio que tenemos es de frascos con conservante. El nuestro no lleva». Eso es **incertidumbre**, y ICH Q9 pide mostrarla. Dice que ayuda a quien decide a saber hasta dónde puede confiar en el resultado [1].',
        'No saber tampoco es permiso para poner lo más cómodo. Con un daño tan serio y un vacío tan grande, el equipo usó el dato de los pacientes, dejó la probabilidad en alta y anotó qué estudio haría falta para bajarla. Sería uno corto: tocar con el dedo la punta de cincuenta frascos, guardarlos un mes en el laboratorio y contar qué creció, sin ponérselos a nadie. El vacío dejó de ser una excusa y se volvió una tarea con nombre y fecha.',
      ],
    },
    {
      titulo: 'Al final, comparar',
      parrafos: [
        'Falta **valorar**. Es la parte más corta, siempre que alguien haya hecho la tarea antes. Consiste en poner el resultado al lado de un criterio y preguntar si pasa o no pasa [1].',
        'El criterio se escribe primero. Mariela lo había dejado en la primera hoja: severidad alta con probabilidad alta es **no aceptable**. No se lanza así. ¿Y si no hubiera estado escrito? Con la campaña lista y los frascos pagados, habrían encontrado alguna razón para llamarlo «medio».',
        'También estaba escrito qué quería decir cada palabra. «Alta» era más de cincuenta frascos de cada mil. ICH Q9 permite usar palabras como alto, medio y bajo, y pide definirlas con el mayor detalle posible [1]. Sin eso, dos personas usan la misma palabra para cosas distintas y salen de la reunión creyendo que se entendieron.',
        'La escala es una **práctica propia** de la empresa. La guía es una **recomendación**. Pero hay un borde que no se mueve con ningún puntaje. En Colombia, la Resolución 1160 exige fabricar los productos de manera que no pongan en riesgo al paciente por falta de seguridad, calidad o eficacia [6]. Ninguna casilla verde compensa eso.',
        'El lanzamiento no salió en marzo. El gerente preguntó cuál era el problema y Mariela le mostró una sola fila de la tabla. Él la leyó dos veces y dijo: «Mi suegra también lo guarda en el baño». Ahí se acabó la discusión.',
        '¿Qué hicieron con el frasco? Tenían dos caminos: ponerle un conservante o cambiar la boquilla. Cada uno traía su propio problema. Eso ya es controlar, y es justo lo que nos toca en la próxima clase.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'El frasco sigue después de la planta',
      alt: 'El recorrido del frasco en cuatro momentos con un peligro en cada uno: la planta, el viaje, el uso y el baño de la casa.',
      origen: 'Un frasco de lágrimas sin conservante',
      nodos: [
        { icono: 'Factory', titulo: 'En la planta', efecto: 'Falla el filtro', texto: 'Se veía desde el comienzo. Hay controles y ensayos.', tono: 'normal' },
        { icono: 'Package', titulo: 'En el viaje', efecto: 'La tapa se afloja', texto: 'Apareció al dibujar el transporte.', tono: 'alerta' },
        { icono: 'Droplets', titulo: 'Al usarlo', efecto: 'La punta toca el ojo', texto: 'Lo dijo Gustavo, el de la bodega.', tono: 'alto' },
        { icono: 'CalendarClock', titulo: 'En el baño', efecto: 'Abierto varios meses', texto: 'Lo que entró tiene tiempo para crecer.', tono: 'alto' },
      ],
      resultado: 'Los dos peligros más serios no estaban en la primera lista.',
      nota: 'Caso inventado para esta clase.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'El mismo frasco en distintas manos',
      alt: 'Puntas de frascos contaminadas de cada cien: quirófano 5, consulta externa 17,1, hospitalización 19,5 y uso por los pacientes 24,4.',
      eje: 'Frascos contaminados, de cada cien',
      barras: [
        { etiqueta: 'En el quirófano', valor: 5, rotulo: '5', tono: 'bien' },
        { etiqueta: 'En consulta externa', valor: 17.1, rotulo: '17,1', tono: 'alerta' },
        { etiqueta: 'En hospitalización', valor: 19.5, rotulo: '19,5', tono: 'alerta' },
        { etiqueta: 'Usados por los pacientes', valor: 24.4, rotulo: '24,4', tono: 'alto' },
      ],
      nota: 'Son datos de un estudio anterior, tal como los cita el artículo de Hamburgo. En Hamburgo, también en quirófano, fueron 2 de cada cien. Contaminado no quiere decir que la persona se infecte.',
      fuente: 'Teuchner y colaboradores, citados por Daehn y colaboradores [5].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Cuatro filas de la evaluación',
      alt: 'Cuatro peligros con probabilidad, severidad y valoración: falla del filtro, medio; punta que toca el ojo, no aceptable; gota seca que tapa la boquilla, aceptable; dos personas comparten el frasco, medio.',
      columnas: ['Peligro', 'Probabilidad', 'Severidad', 'Valoración', 'Qué no sabemos'],
      filas: [
        ['Falla el filtro en la planta', 'Baja', 'Alta', 'Medio: reducir', 'Nada relevante: hay ensayo en cada lote'],
        ['La punta toca el ojo y crecen bacterias', 'Alta', 'Alta', 'No aceptable', 'Cuántos frascos llegan a infectar'],
        ['Dos personas comparten el frasco', 'Media', 'Media', 'Medio: reducir', 'Qué tan común es en Colombia'],
        ['Se seca una gota y tapa la boquilla', 'Media', 'Baja', 'Aceptable, con seguimiento', 'Si la gente la destapa con una aguja'],
      ],
      nota: 'Ejemplo nuestro. Probabilidad: baja, menos de 1 frasco de cada mil; media, de 1 a 50; alta, más de 50. Severidad: baja, molestia que pasa sola; media, necesita tratamiento y se recupera; alta, daño permanente o muerte.',
      fuente: 'elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato',
      titulo: 'Tres preguntas para cualquier número',
      texto: '¿A quién midieron? ¿En qué condiciones? ¿Se parece a lo mío? Si una respuesta es «no», el número todavía ayuda, pero no decide solo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Tu lista de peligros de un jarabe solo habla de mezclar y envasar. ¿Qué haces?',
      opciones: [
        { texto: 'Darla por buena, porque la planta solo responde por lo que fabrica.', correcta: false, retro: 'El daño lo recibe el paciente, y puede empezar en la cuchara con que mide la dosis.' },
        { texto: 'Ponerle puntaje ya, y agregar lo demás si después sobra tiempo.', correcta: false, retro: 'Se puntuaría una lista incompleta. Lo que no está escrito no recibe ni un cero.' },
        { texto: 'Seguir el frasco hasta la casa y preguntarle a quien lo usa.', correcta: true, retro: 'Así aparecieron los peligros más serios de La Estrella. Primero se completa la lista y después se analiza.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un estudio halló 2 frascos contaminados de cada cien, en un quirófano. Tu producto se usa en casa. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que mi probabilidad también es de dos de cada cien, porque es un dato publicado.', correcta: false, retro: 'Publicado no quiere decir aplicable. Cambian las manos, el lugar y los días de uso.' },
        { texto: 'Que el dato ayuda, pero debo buscar uno de frascos usados en casa.', correcta: true, retro: 'Eso es. En el mismo artículo estaba: veinticuatro de cada cien cuando los usan los pacientes [5].' },
        { texto: 'Que los estudios no sirven y es mejor votar entre los que están en la mesa.', correcta: false, retro: 'Un dato imperfecto sigue siendo mejor punto de partida que un voto. Se usa y se dice su límite.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Cuándo se escribe el criterio que separa lo aceptable de lo que no?',
      opciones: [
        { texto: 'Antes de analizar, para que el resultado no lo acomode.', correcta: true, retro: 'Así es. Si se escribe después, la tentación es poner la raya justo encima del resultado.' },
        { texto: 'Después de ver los resultados, para ajustarlo a la realidad.', correcta: false, retro: 'Eso convierte cualquier resultado en aceptable. El criterio deja de servir.' },
        { texto: 'Cuando lo pida un inspector, porque es un requisito formal.', correcta: false, retro: 'Lo necesitas tú para decidir. Escribirlo por encargo y al final no ayuda a nadie.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: '¿De dónde sale un dato de laboratorio?', texto: 'Para saber cuánto vale un número hay que saber cómo se obtuvo. En este curso se trabajan los ensayos de calidad, incluidos los microbiológicos.', boton: 'Conocer el curso', ruta: '/curso-de-control-de-calidad-de-medicamentos' },
    { titulo: 'Sigue con las señales que llegan de los pacientes', texto: 'El examen de farmacovigilancia te ayuda a repasar cómo se recogen y se interpretan los avisos de quienes usan el medicamento.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],
  ejemploResuelto: {
    titulo: 'El tapón de seguridad que nadie puede abrir',
    enunciado: 'Un laboratorio cambia la tapa de un jarabe para el dolor por una a prueba de niños. La pregunta ya está escrita: «¿La tapa nueva puede hacer que una persona mayor deje su medicina o la guarde mal, y salga lastimada?». Los datos son un ejemplo.',
    pasos: [
      { titulo: 'Definir las palabras', accion: 'Escriben que «alta» es más de cinco personas de cada cien, y que un daño «alto» es una hospitalización o algo peor.', porque: 'Se define antes de mirar cualquier dato.' },
      { titulo: 'Identificar', accion: 'Prestan la tapa a treinta personas mayores. Doce no pudieron abrirla. Tres dijeron: «Yo la dejo destapada».', porque: 'Dejarla destapada no estaba en la lista. Salió al ver a la gente usarla.' },
      { titulo: 'Analizar', accion: 'Tres de treinta son diez de cada cien: probabilidad alta. Un nieto que toma del frasco abierto podría terminar en el hospital: severidad alta.', porque: 'El peligro que la tapa quería evitar volvió por otra puerta.' },
      { titulo: 'Decir lo que no se sabe', accion: '«Treinta personas son pocas. No sabemos cuántas viven con niños».', porque: 'El dato alcanza para preocuparse. No alcanza para dar una cifra exacta.' },
      { titulo: 'Valorar', accion: 'Según el criterio, no es aceptable así. Pasa a control.', porque: 'La decisión la toma la regla escrita, no el entusiasmo por la tapa nueva.' },
    ],
    conclusion: 'La tapa no era mala. Le faltaba probarse con quienes la iban a usar. En una mañana con treinta personas salió más que en tres reuniones.',
  },
  practica: {
    titulo: 'Evalúa un inhalador con contador', objetivo: [1, 2, 4],
    enunciado: 'Una empresa va a vender un inhalador con una ventanita que muestra cuántas dosis quedan. En las pruebas de fábrica, el contador falló en 3 de cada 1.000. Falla de dos maneras: a veces marca más dosis de las que hay y a veces menos. El criterio dice: probabilidad media, de 1 a 50 de cada mil; severidad alta, si puede morir o quedar con daño permanente. Alta con media se debe reducir antes de vender.',
    preguntas: [
      '¿Las dos maneras de fallar tienen la misma severidad? Explica por qué.',
      'Haz la valoración de la más grave.',
      'Escribe dos cosas que no sabes y que cambiarían tu respuesta.',
    ],
    pistas: [
      'Imagina a la persona en plena crisis de asma. ¿Qué dice la ventanita en cada caso?',
      'El dato es de la fábrica. ¿Qué le pasa al inhalador dentro de un bolso?',
      'Busca la palabra «reducir» en el criterio.',
    ],
    solucion: [
      '**No.** Si marca de menos, la persona bota un inhalador que todavía servía: pierde dinero. Si marca de más, cree que tiene medicina y en la crisis no sale nada.',
      '**La grave es marcar de más.** Severidad alta. Probabilidad media, porque 3 de cada mil está entre 1 y 50. Según el criterio, hay que reducirla antes de vender.',
      '**No sabemos** cuántas de esas tres fallas marcan de más. Si fueran pocas, la probabilidad de la grave bajaría.',
      '**Tampoco sabemos** si el contador falla más con golpes o arena. El dato es de un aparato nuevo en una mesa.',
      'Si respondiste con una sola severidad para «falla el contador», sepáralas. Un peligro con dos finales distintos se escribe en dos filas.',
    ],
  },
  caso: {
    titulo: 'La casilla incómoda', objetivo: [3, 4],
    contexto: 'Faltan dos semanas para lanzar una crema. En la evaluación, una fila quedó en «no aceptable». El jefe de proyecto revisa y dice: «La probabilidad está en alta porque no tenemos datos. Sin datos no se puede afirmar que sea alta. Pónganla en baja mientras llegan, y así seguimos».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que sí, porque sin datos lo neutral es empezar por el valor más bajo.', correcta: false, retro: 'Lo más bajo no es neutral. Es afirmar que casi nunca pasa, y tampoco hay datos para decir eso.' },
      { texto: 'Que se borra la fila, porque un riesgo sin datos no se puede evaluar.', correcta: false, retro: 'Borrarla esconde el vacío. Quien decide debe saber que existe.' },
      { texto: 'Que se deja como está, se escribe el vacío y se busca el dato que falta.', correcta: true, retro: 'No saber es una razón para averiguar, no para bajar el puntaje. Si el dato llega y es bueno, la fila cambia con argumentos.' },
      { texto: 'Que se ponga en media, para que ninguno de los dos tenga que ceder.', correcta: false, retro: 'Es un acuerdo entre dos personas, no una estimación. El riesgo del paciente no se negocia por la mitad.' },
    ],
  },
  errores: [
    { error: 'Puntuar mientras se hace la lista.', correccion: 'Primero termina de buscar. El puntaje apaga la conversación y se quedan peligros por fuera.' },
    { error: 'Tomar la probabilidad de que algo falle como si fuera la probabilidad del daño.', correccion: 'Escribe los pasos que hay entre la falla y la persona. Di cuáles conoces y cuáles no.' },
    { error: 'Usar un dato porque está publicado, sin mirar de dónde salió.', correccion: 'Pregunta a quién midieron, en qué condiciones y si se parece a lo tuyo.' },
    { error: 'Escribir «alto», «medio» y «bajo» sin decir qué significan.', correccion: 'Define cada palabra con una cantidad o una consecuencia, y hazlo antes de empezar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres partes de la evaluación, en orden?', respuesta: 'Identificar los peligros, analizar el riesgo y valorarlo frente a un criterio.' },
    { objetivo: 1, pregunta: '¿Dónde se pueden buscar peligros?', respuesta: 'En los datos de antes, en el recorrido del proceso, en las personas que saben y en las preocupaciones de quienes usan el producto.' },
    { objetivo: 2, pregunta: '¿Por qué el dos de cada cien no servía para el frasco de La Estrella?', respuesta: 'Porque era de un quirófano, con personal entrenado, pocos días de uso y conservante. El frasco nuevo iba a la casa y no lo llevaba.' },
    { objetivo: 3, pregunta: '¿Qué necesita la valoración para no volverse una negociación?', respuesta: 'Un criterio escrito antes, con palabras definidas.' },
    { objetivo: 4, pregunta: '¿Qué se hace con lo que no se sabe?', respuesta: 'Se escribe, se explica cómo afecta el resultado y se dice qué dato haría falta.' },
  ],
  resumen: [
    'Evaluar son tres pasos en orden: **identificar, analizar y valorar** [1].',
    'La lista de peligros se completa **siguiendo el producto hasta quien lo usa**.',
    'Un número vale por **a quién se midió y en qué condiciones**. El de un quirófano no es el de una casa.',
    'Lo que importa es la probabilidad **del daño**, no solo la de la falla.',
    'El criterio y las palabras se definen **antes**. Lo que no se sabe **se escribe**.',
  ],
  referencias: [
    Q9('Secciones 4.3 y 5.3, y sección 7, definiciones'),
    ROMANOWSKI,
    MORELLI,
    TRS981('Numeral 3.4'),
    DAEHN,
    R1160('Anexo 1, capítulo de gestión de calidad, numeral 1.3'),
  ],
  keywords: [
    'evaluación del riesgo farmacéutico', 'identificación de peligros', 'análisis de riesgo probabilidad severidad', 'valoración del riesgo',
    'incertidumbre ICH Q9', 'colirios multidosis contaminación', 'lágrimas artificiales Pseudomonas', 'criterio de aceptación del riesgo',
  ],
};
