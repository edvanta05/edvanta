/**
 * Clase 20. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1), OMS TRS 981 Anexo 2 y Shebl 2012.
 * Leído en lo que se cita: Resolución 1160 de 2016, Anexo 2, numerales 13.5 y 13.7.
 * Solo resumen: Salim 2026. IEC 31010:2019: solo la página pública de la tienda.
 *
 * CÁLCULOS (comprobados con script):
 *   Llenado, escala de 1 a 10: 6×8×5 = 240, de 1.000 posibles: 24 %.
 *   Liofilizador, escala de 1 a 5: 5×3×4 = 60, de 125 posibles: 48 %.
 *   Con la escala común: poco líquido 6×6×4 = 144; tapón levantado 9×5×6 = 270.
 *   Práctica: 7×6×5 = 210 de 1.000 (21 %); 4×4×3 = 48 de 125 (38,4 %).
 *   Los porcentajes se muestran para ver el problema. No son una manera válida de comparar.
 *
 * La línea de Girardota, sus personas, las escalas y los puntajes son inventados. Descartar los
 * viales mal tapados y comprobar el vacío NO son mejoras: los exige la 1160.
 */
import { Q9, TRS981, IEC31010, SALIM, SHEBL, R1160 } from './fuentes.mjs';

export default {
  titulo: 'Cómo seleccionar y combinar herramientas de riesgo',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida a la última clase de herramientas del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Ya tienes la caja completa. Ahora falta lo que no viene en ningún manual de instrucciones: saber cuál sacar primero, cuál después y cuál dejar guardada. Vas a seguir un solo tapón de caucho a través de cinco herramientas.' },
  objetivo: 'El objetivo de esta clase es que escojas las herramientas según la decisión que hay que tomar, y que cada una le entregue algo útil a la siguiente.',
  gancho: {
    titulo: 'Tres carpetas y ningún acuerdo',
    texto: 'Miércoles, cuatro de la tarde, en una planta de Girardota. En dos meses arranca una línea nueva de frasquitos liofilizados, un polvo que se inyecta después de mezclarlo con agua. Stella, de calidad, abre las carpetas de riesgo. Hay tres. Producción hizo un AMEF y su número más alto es doscientos cuarenta. Mantenimiento hizo otro y su número más alto es sesenta. Investigación tiene una lista de peligros de hace un año. Orlando, el gerente, solo quiere saber una cosa. «Hay presupuesto para una mejora antes de arrancar. ¿Cuál? La de doscientos cuarenta, ¿no?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-habilidades.webp', ancho: 880, alto: 815,
      alt: 'Un profesional con bata explica algo con las manos a dos compañeras sentadas frente a él.',
      pie: 'Combinar herramientas también es esto: que producción, mantenimiento y calidad se expliquen lo que cada uno vio.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/diez-viales-dentro-de-un-liofilizador.webp', ancho: 710, alto: 533,
      alt: 'Diez frascos de vidrio vacíos, en fila, dentro de la cámara metálica de un liofilizador. Al fondo hay una ventana redonda.',
      pie: 'Diez frascos dentro de un liofilizador de laboratorio. Detrás hay un sensor que mira su temperatura a través de la pared. Lo usaron para ver cómo se congela cada frasco. Medir antes de opinar mejora cualquier herramienta que uses después.',
      credito: { fuente: 'Harguindeguy M, Stratta L, Fissore D, et al. Pharmaceutics. 2021;13(10):1664, figura A1', url: 'https://doi.org/10.3390/pharmaceutics13101664', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/viales-en-bandeja-lista-para-llenar.webp', ancho: 738, alto: 212,
      alt: 'A la izquierda, un soporte gris con muchos agujeros redondos. A la derecha, una caja blanca con la tapa levantada y los frascos ordenados adentro.',
      pie: 'Un soporte con un agujero para cada frasco, y una caja con los frascos en su puesto. En el estudio de donde sale la foto, los frascos se secaron de manera más pareja, también los de las orillas. A veces la mejor medida es cambiar el diseño, y no agregar otra revisión.',
      credito: { fuente: 'Daller S, Friess W, Schroeder R. Pharmaceutics. 2020;12(1):61, figura 1', url: 'https://doi.org/10.3390/pharmaceutics12010061', licencia: 'CC BY 4.0', cambios: 'Recorte: se dejó la parte de arriba de la figura.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Tú qué le responderías a Orlando? ¿La de doscientos cuarenta?',
      respuesta: 'Todavía no se puede saber. Falta preguntar con qué escala se hizo cada carpeta. Un sesenta puede ser más serio que un doscientos cuarenta.',
    },
    {
      pregunta: 'Si una herramienta es buena, ¿usar cinco es cinco veces mejor?',
      respuesta: 'No. Usar cinco sin conectarlas da cinco carpetas. Sirve cuando el resultado de una es el punto de partida de la siguiente.',
    },
  ],
  objetivos: [
    'Escoger una herramienta según la decisión y lo que se sabe.',
    'Encadenar herramientas para que cada una alimente a la siguiente.',
    'Reconocer números de riesgo que no se pueden sumar ni comparar.',
    'Decidir cuándo parar y cuándo volver a abrir el análisis.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Decisión', definicion: 'Lo que alguien tiene que resolver con el análisis. Si no hay una decisión esperando, la herramienta sobra.' },
    { icono: 'Puzzle', termino: 'Combinar', definicion: 'Usar varias herramientas en el mismo problema. La guía ICH Q9 dice que eso da flexibilidad [1].' },
    { icono: 'Route', termino: 'Entrega', definicion: 'Lo que una herramienta le pasa a la siguiente: un peligro, una causa, una falla crítica o un límite.' },
    { icono: 'Ruler', termino: 'Escala común', definicion: 'Las mismas palabras y los mismos números para todos los equipos. Sin ella, los puntajes no se comparan.' },
    { icono: 'RefreshCw', termino: 'Señal de revisión', definicion: 'Un hecho que obliga a abrir otra vez el análisis: un cambio, una queja, un dato nuevo.' },
  ],
  mapa: {
    centro: 'Escoger y combinar',
    ramas: [
      { titulo: 'La decisión', icono: 'Target', nodos: ['Quién decide', 'Para cuándo', 'Qué falta saber'] },
      { titulo: 'La cadena', icono: 'Route', nodos: ['PHA', 'Flujo e Ishikawa', 'AMEF', 'Árbol', 'HACCP'] },
      { titulo: 'Los números', icono: 'Calculator', nodos: ['Escala común', 'No sumar', 'Mirar la severidad'] },
      { titulo: 'El piso', icono: 'Gavel', nodos: ['Lo que exige la norma'] },
      { titulo: 'El cierre', icono: 'Flag', nodos: ['Cuándo parar', 'Cuándo revisar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Doscientos cuarenta contra sesenta',
      parrafos: [
        'Stella puso las dos carpetas una al lado de la otra. Producción había puntuado del uno al diez. Su falla era «el frasco queda con poco líquido»: seis por ocho por cinco, **doscientos cuarenta**. Mantenimiento había puntuado del uno al cinco. Su falla era «el tapón queda levantado»: cinco por tres por cuatro, **sesenta**.',
        'En una escala el máximo es mil. En la otra, ciento veinticinco. Orlando sacó la calculadora. «Entonces lo paso a porcentaje. Veinticuatro por ciento contra cuarenta y ocho. Gana el tapón».',
        'Es una buena sospecha, pero tampoco vale como prueba. El porcentaje supone que un cuatro de producción mide lo mismo que un dos de mantenimiento. **Nadie había comparado las palabras**. En una carpeta, la severidad más alta era «queja del cliente». En la otra, «puede causar una infección grave».',
        'La OMS dice que los puntajes son subjetivos y que hay que escribir la razón de cada uno, con el mayor detalle posible [2]. Aquí se ve por qué. Dos equipos serios habían hecho dos trabajos buenos que no se podían juntar.',
        'Tampoco se podían sumar. Un AMEF con cuarenta filas siempre sumará más que uno con diez. La suma mide **cuánto escribió el equipo**. No mide el riesgo.',
      ],
    },
    {
      titulo: 'Primero la decisión, después la caja',
      parrafos: [
        'Stella guardó las carpetas y le devolvió la pregunta a Orlando. «¿Qué tienes que decidir, y para cuándo?». Él lo pensó. En qué mejora gastar, antes de arrancar la línea, y quién lo va a firmar.',
        'Con eso ya se podía escoger. Hay tres preguntas que ayudan. La primera: **¿cuánto sabemos?** Si es una idea en papel, sirve un análisis preliminar. Si el proceso ya existe, un AMEF. La segunda: **¿hacia dónde miramos?** Hacia adelante, buscando fallas, o hacia atrás, desde una que ya pasó. La tercera: **¿qué queremos que salga?** Una lista en orden, una explicación o un límite para el turno de la noche.',
        'La guía ICH Q9 repite que ninguna herramienta, ni ningún grupo de ellas, sirve para todo. Y dice que se pueden **combinar** [1]. La OMS agrega el criterio que importa: que se usen bien y apoyen una buena evaluación [2].',
        'Si quieres un catálogo más largo, existe la norma internacional IEC 31010, sobre técnicas para evaluar riesgos. Va por su segunda edición, de dos mil diecinueve [3]. Es de pago, y la Resolución 1160 no la nombra. Usarla es decisión de tu empresa.',
        'A veces la respuesta es no usar ninguna. Si la norma ya dice qué hacer, se hace. Nadie necesita un AMEF para decidir si cumple la ley.',
      ],
    },
    {
      titulo: 'Un tapón que pasa de mano en mano',
      parrafos: [
        'Así quedó la cadena de Girardota. Investigación tenía su lista de peligros, el **PHA** de hace un año. En una línea decía: «entra humedad y el polvo se daña». La guía explica que este análisis suele abrirles el camino a otros estudios [1]. Aquí el camino se quedó sin abrir. Nadie había vuelto a mirar la lista.',
        'Con ese peligro bajaron a la planta e hicieron el **diagrama de flujo**. El frasco entra al liofilizador con el tapón puesto a medias, para que salga el vapor. Al final, una placa baja y lo empuja. Después el frasco viaja nueve metros hasta la máquina que le pone el sello de aluminio.',
        'Esos nueve metros no estaban en ninguna de las dos carpetas. Producción creía que eran de mantenimiento. Mantenimiento creía que eran de producción. **El riesgo vivía en la frontera**.',
        'Entonces hicieron **un solo AMEF**, con una escala escrita entre todos. El frasco con poco líquido quedó en seis por seis por cuatro: ciento cuarenta y cuatro. El tapón levantado, en nueve por cinco por seis: **doscientos setenta**. La falla que Orlando no iba a financiar quedó de primera. Y tenía la severidad más alta.',
        'Para esa falla hicieron el **árbol**. Mostró que entre el tapón levantado y el paciente solo había una defensa: los ojos de una persona frente a una fila que no para.',
        'El último paso fue de **HACCP**. Un sensor mide la altura de cada tapón antes del sello. El límite, en este ejemplo, es un milímetro. El frasco que lo pasa se aparta solo. De una lista polvorienta salió una instrucción que se cumple cada segundo.',
      ],
    },
    {
      titulo: 'Un hospital que contó de dos maneras',
      parrafos: [
        'Combinar herramientas también sirve para desconfiar de cada una. En un hospital de Marruecos estudiaron el agua que se usa en la diálisis. Primero hicieron un Ishikawa para buscar causas. Después, un AMEF con **treinta y nueve fallas** [4].',
        'Y ahí hicieron algo poco común. Calcularon la prioridad de dos maneras. Con el número clásico ganó una caída en el flujo del agua. Con un segundo número, que tenía en cuenta qué tan preparado estaba el hospital para manejar la falla, ganó otra: **el corte de energía** [4].',
        'Los datos eran los mismos. Cambió la pregunta. La primera era cuál falla pesa más. La segunda, cuál nos encuentra con menos defensas. Si solo hubieran hecho una cuenta, la otra falla se habría quedado callada.',
        'Hay otra razón para no apoyarse en una sola. Investigadores ingleses compararon un AMEF con los incidentes que ya estaban reportados. Concluyeron que no debería ser la única herramienta para decidir sobre la seguridad del paciente [5]. Las quejas, las desviaciones y las gráficas también hablan. La guía incluye la **estadística** entre las ayudas [1].',
      ],
    },
    {
      titulo: 'Cuándo parar y cuándo volver',
      parrafos: [
        'Antes de firmar, Stella revisó una cosa más. La Resolución 1160 ya ordena **descartar los frascos sin tapón o mal tapados** antes de poner el sello. Y pide comprobar, con muestras, que los recipientes cerrados al vacío lo hayan conservado [6]. El sensor no reemplaza esas obligaciones. Es la manera que escogió la planta para cumplir mejor la primera.',
        'El siguiente problema fue el contrario: el equipo se había entusiasmado. Alguien propuso otro árbol, para las cajas. Otro quería un ranking de proveedores. Stella preguntó: «¿Qué decisión cambia si lo hacemos?». Se miraron. Ninguna. **Ahí se paró**.',
        'La guía dice que el esfuerzo y los documentos deben ser proporcionales al riesgo [1]. Parar a tiempo también es gestión. Una herramienta de más ocupa a la gente que debería estar vigilando la línea.',
        'Las tres carpetas se volvieron una, con cuatro hojas al frente. La pregunta. La cadena, con lo que entregó cada herramienta. La decisión, con el nombre de Orlando. Y las señales para volver a abrirla: un cambio de tapón, un cambio de velocidad, más de cierto número de frascos apartados.',
        'La señal llegó pronto. En la tercera semana, el sensor apartó catorce frascos en una mañana. Antes apartaba uno o dos. Abrieron la carpeta en la hoja del flujo y caminaron los nueve metros. Un operario señaló una guía metálica recién cambiada, que rozaba los tapones. Tardaron veinte minutos.',
        'Orlando preguntó con cuál de las cinco herramientas lo habían encontrado. Stella levantó la hoja del flujo. «Con esta. Pero sin las otras cuatro no habríamos sabido que teníamos que mirar». En la unidad que sigue verás estas herramientas metidas en los procesos de todos los días.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'La misma pareja de fallas, tres maneras de contarla',
      alt: 'Tabla de ejemplo: con escalas distintas el frasco con poco líquido da 240 y el tapón 60. En porcentaje, 24 y 48. Con una escala común, 144 y 270.',
      columnas: ['Cómo se cuenta', 'Poco líquido', 'Tapón levantado', '¿Sirve para comparar?'],
      filas: [
        ['Cada equipo con su escala', '6 × 8 × 5 = 240', '5 × 3 × 4 = 60', 'No. Una llega a 1.000 y la otra a 125'],
        ['En porcentaje del máximo', '24 %', '48 %', 'No. Las palabras de cada escala son distintas'],
        ['Con una escala común', '6 × 6 × 4 = 144', '9 × 5 × 6 = **270**', 'Sí, para ordenar. Mirando también la severidad'],
      ],
      nota: 'Aun con la escala común, 270 no quiere decir «casi el doble de riesgo».',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: '¿Con qué empiezo?',
      alt: 'Cuatro preguntas en orden: si la norma ya dice qué hacer, si la falla ya ocurrió, si hay proceso y datos, y si ya se sabe dónde está el paso crítico.',
      preguntas: [
        { pregunta: '¿La norma ya dice qué hacer?', respuestas: [
          { cuando: 'Sí', hacer: 'Cúmplelo. La herramienta puede ayudarte a decidir cómo, no si lo haces.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue a la segunda pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿La falla ya ocurrió?', respuestas: [
          { cuando: 'Sí', hacer: 'Ishikawa para abrir causas. Árbol de fallos si se juntaron varias.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Sigue a la tercera pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Ya existen el proceso y sus datos?', respuestas: [
          { cuando: 'Todavía no', hacer: 'Análisis preliminar de peligros, el PHA.', tono: 'bien' },
          { cuando: 'Sí', hacer: 'Dibuja el flujo y sigue a la cuarta pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Qué necesitas que salga?', respuestas: [
          { cuando: 'Las fallas de cada paso', hacer: 'AMEF.', tono: 'bien' },
          { cuando: 'Una lista en orden', hacer: 'Matriz, o ranking y filtrado.', tono: 'bien' },
          { cuando: 'Límites para vigilar cada día', hacer: 'HACCP.', tono: 'bien' },
        ] },
      ],
      nota: 'Es una ayuda para empezar. El orden de las preguntas es nuestro, no de una norma.',
      fuente: 'elaboración propia a partir de ICH Q9, Anexo I [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'El viaje del tapón por cinco herramientas',
      alt: 'Cinco herramientas en orden y lo que entrega cada una: el PHA entrega un peligro, el flujo un lugar, el AMEF una prioridad, el árbol una debilidad y el HACCP un límite.',
      hitos: [
        { cuando: 'PHA', titulo: 'Entrega un peligro', texto: 'Entra humedad y el polvo se daña.', tono: 'normal' },
        { cuando: 'Flujo', titulo: 'Entrega un lugar', texto: 'Nueve metros entre el liofilizador y el sello, sin dueño.', tono: 'alerta' },
        { cuando: 'AMEF', titulo: 'Entrega una prioridad', texto: 'El tapón levantado: severidad 9, NPR 270.', tono: 'alto' },
        { cuando: 'Árbol', titulo: 'Entrega una debilidad', texto: 'Solo hay una defensa, y es la vista de una persona.', tono: 'alto' },
        { cuando: 'HACCP', titulo: 'Entrega un límite', texto: 'Un sensor aparta el frasco si el tapón sube más de 1 milímetro.', tono: 'bien' },
      ],
      nota: 'No siempre hacen falta las cinco. Aquí cada una contestó algo que la anterior dejó abierto.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'La prueba de la entrega',
      texto: 'Antes de abrir otra herramienta, completa esta frase: «Con lo que me dio la anterior, ahora puedo averiguar…». Si no sabes cómo terminarla, no la necesitas.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 3,
      pregunta: 'El AMEF de la línea A suma 2.300 puntos y el de la línea B suma 900. ¿Cuál línea tiene más riesgo?',
      opciones: [
        { texto: 'La línea A, porque su suma es mucho mayor.', correcta: false, retro: 'Quizá solo tiene más filas. Escribir más no vuelve más peligrosa una línea.' },
        { texto: 'Con esos totales no se puede saber.', correcta: true, retro: 'Hay que mirar las fallas más severas de cada una, con la misma escala. La suma depende de cuántas filas se escribieron.' },
        { texto: 'La línea B, porque encontró menos fallas.', correcta: false, retro: 'Podría estar mal analizada, o ser más sencilla. El total no lo dice.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Tienes doce proveedores y tiempo para auditar cuatro este año. ¿Con qué empiezas?',
      opciones: [
        { texto: 'Un AMEF completo de cada uno.', correcta: false, retro: 'Gastarías el año llenando tablas. Primero necesitas saber cuáles van adelante.' },
        { texto: 'Un árbol de fallos de los doce.', correcta: false, retro: 'El árbol explica una falla concreta. Aquí hay una lista que ordenar.' },
        { texto: 'Un ranking con dos o tres criterios.', correcta: true, retro: 'La decisión es cuáles cuatro van primero. El ranking entrega justo eso.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un AMEF señala una falla muy severa y nadie entiende cómo pasa por dos controles. ¿Qué sigue?',
      opciones: [
        { texto: 'Un árbol de fallos de esa única falla.', correcta: true, retro: 'El AMEF entregó la falla. El árbol averigua cómo se combinan las causas y si los dos controles comparten alguna.' },
        { texto: 'Un AMEF nuevo, con una escala más fina.', correcta: false, retro: 'Más números no explican la combinación. Cambia la pregunta, y con ella la herramienta.' },
        { texto: 'Un análisis preliminar de todo el producto.', correcta: false, retro: 'Ese va al comienzo, cuando se sabe poco. Aquí ya sabes qué falla te preocupa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa la idea completa', texto: 'Este artículo reúne qué es la gestión de riesgos en calidad y para qué se usa. Sirve para verla de lejos.', boton: 'Leer sobre gestión de riesgos', ruta: '/articulos/gestion-de-riesgos-en-calidad' },
    { titulo: 'Alguien va a preguntar por qué', texto: 'En una auditoría te pedirán la razón de cada herramienta. En este curso ves cómo se pregunta y cómo se responde.', boton: 'Ver el curso de auditoría', ruta: '/curso-de-auditoria-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La carpeta de la línea nueva, armada en orden',
    enunciado: 'Orlando debe escoger una mejora antes de arrancar la línea. Hay dos AMEF con escalas distintas y una lista de peligros vieja. Todo es inventado.',
    pasos: [
      { titulo: 'Escribir la decisión', accion: 'Qué mejora se financia antes de arrancar. Decide Orlando, en dos semanas.', porque: 'Con la decisión escrita se sabe cuánto análisis hace falta y cuándo parar.' },
      { titulo: 'Separar lo obligatorio', accion: 'Descartar frascos mal tapados y comprobar el vacío con muestras. Eso va, con cualquier puntaje.', porque: 'La norma es el piso. El presupuesto de mejora se discute por encima de ella.' },
      { titulo: 'Usar lo que ya existe', accion: 'Del PHA viejo sale el peligro: entra humedad y daña el polvo.', porque: 'No se empieza de cero. Un documento guardado también es conocimiento.' },
      { titulo: 'Caminar el flujo', accion: 'Aparecen nueve metros sin dueño, entre el liofilizador y el sello.', porque: 'Dos equipos separados no ven lo que queda entre los dos.' },
      { titulo: 'Un AMEF con una escala', accion: 'Poco líquido: 6 × 6 × 4 = 144. Tapón levantado: 9 × 5 × 6 = 270.', porque: 'Ahora las palabras significan lo mismo. Además, la severidad 9 ya pedía atención sin mirar el número.' },
      { titulo: 'Árbol para la primera', accion: 'Solo una defensa: la inspección a simple vista.', porque: 'El AMEF dijo cuál. El árbol dice por dónde se cuela.' },
      { titulo: 'Límite y vigilancia', accion: 'Un sensor aparta el frasco si el tapón sube más de 1 milímetro. Cada turno se prueba con frascos preparados.', porque: 'La mejora termina en algo que se mide y se registra todos los días.' },
    ],
    conclusion: 'Orlando firmó el sensor. No porque 270 sea mayor que 144, sino porque la falla es grave, tenía una sola defensa y nadie la cuidaba.',
  },
  practica: {
    titulo: 'La crema que cambia de tubo', objetivo: 3,
    enunciado: 'Tu planta va a cambiar el tubo de una crema: de aluminio a plástico. Compras hizo un AMEF con escala de 1 a 10: «el tubo llega con la impresión corrida», 7, 6 y 5. Desarrollo hizo otro con escala de 1 a 5: «el plástico suelta una sustancia en la crema», 4, 4 y 3. El gerente quiere atender primero el número mayor.',
    preguntas: [
      'Calcula los dos NPR y el máximo posible de cada escala.',
      '¿Puedes decir cuál es más serio con esos números? ¿Qué falta?',
      'Propón una cadena de dos o tres herramientas. Di qué entrega cada una.',
      '¿Qué señal te haría volver a abrir el análisis?',
    ],
    pistas: [
      'El máximo es el número más alto de la escala, multiplicado tres veces.',
      'Pregunta qué quiere decir un cuatro en severidad para Desarrollo.',
      'El cambio todavía no se ha hecho. ¿Cuánto se sabe del plástico nuevo?',
    ],
    solucion: [
      'Compras: 7 × 6 × 5 = **210**, de 1.000 posibles. Desarrollo: 4 × 4 × 3 = **48**, de 125 posibles.',
      'No. En porcentaje serían 21 % y 38,4 %, pero eso tampoco lo prueba. Falta una escala común. La sustancia puede llegar a la piel de una persona, y eso pesa más que una impresión corrida.',
      'Una posible: **PHA** del plástico nuevo, que entrega los peligros. **Flujo** del cambio, que muestra quién lo toca. **AMEF** único, que entrega las prioridades y las medidas.',
      'Un cambio de proveedor del tubo, un resultado raro en estabilidad o quejas de irritación.',
      'Puedes tener otra cadena. Está bien si cada herramienta recibe algo de la anterior y termina en una decisión.',
    ],
  },
  caso: {
    titulo: 'El informe de ciento veinte páginas', objetivo: 4,
    contexto: 'Un consultor entrega un estudio de riesgo de un cambio de etiqueta. Son ciento veinte páginas y seis herramientas. El cambio es de color, en un producto conocido. En ninguna parte dice qué se decidió ni quién decide. Te piden firmarlo hoy.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Lo firmas, porque usar seis herramientas demuestra un trabajo muy completo.', correcta: false, retro: 'Demuestra trabajo. No demuestra que alguien haya decidido algo.' },
      { texto: 'Lo devuelves para pedir una séptima, que confirme los resultados de las otras.', correcta: false, retro: 'Otra herramienta agregaría páginas. Lo que falta es la decisión.' },
      { texto: 'Pides una página con la pregunta, el riesgo principal, la decisión y quién la toma.', correcta: true, retro: 'Eso es lo que se puede firmar. Lo demás queda de soporte, y quizá sobra buena parte.' },
      { texto: 'Lo archivas sin firmar, porque un cambio de color no necesita ningún análisis.', correcta: false, retro: 'Un color puede causar confusión con otro producto. Necesita un análisis, aunque corto.' },
    ],
  },
  errores: [
    { error: 'Escoger la herramienta antes que la pregunta.', correccion: 'Escribe la decisión, quién la toma y para cuándo. La herramienta sale de ahí.' },
    { error: 'Comparar puntajes de dos equipos con escalas distintas.', correccion: 'Pónganse de acuerdo en las palabras y puntúen otra vez, juntos.' },
    { error: 'Sumar todos los NPR para saber cuál área es peor.', correccion: 'La suma crece con el número de filas. Compara las fallas más severas.' },
    { error: 'Usar varias herramientas que no se hablan.', correccion: 'Anota qué recibe cada una y qué entrega. Si no recibe nada, está suelta.' },
    { error: 'Guardar la carpeta para siempre.', correccion: 'Deja escritas las señales que obligan a abrirla: cambios, quejas o datos nuevos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué se escribe antes de escoger una herramienta?', respuesta: 'La decisión que hay que tomar, quién la toma y para cuándo.' },
    { objetivo: 2, pregunta: 'En la historia del tapón, ¿qué le entregó el AMEF al árbol?', respuesta: 'Una falla concreta: el tapón levantado. El árbol buscó por dónde se colaba.' },
    { objetivo: 3, pregunta: '¿Por qué 240 y 60 no se podían comparar?', respuesta: 'Porque venían de escalas distintas, con máximos y palabras diferentes.' },
    { objetivo: 4, pregunta: '¿Cómo sabes que ya puedes parar?', respuesta: 'Cuando otra herramienta no cambiaría ninguna decisión.' },
    { objetivo: 4, pregunta: 'Di dos señales para volver a abrir un análisis.', respuesta: 'Un cambio en el proceso y un dato que se sale de lo normal, como catorce frascos apartados en una mañana.' },
  ],
  resumen: [
    'Primero **la decisión**, después la herramienta. Y antes que las dos, lo que exige la norma.',
    'Las herramientas se **combinan** cuando el resultado de una es el comienzo de la siguiente [1].',
    'Puntajes con escalas distintas **no se comparan**. Y los NPR no se suman.',
    'Un AMEF no debería ser la única fuente para decidir [5]. Escucha también las quejas, las desviaciones y los datos.',
    'Para cuando otra herramienta no cambie nada. **Vuelve** cuando aparezca una señal.',
  ],
  referencias: [
    Q9('Principios y secciones 5 y 5.1, y Anexo I'),
    TRS981('Secciones 3.4 y 6'),
    IEC31010('Página pública de la norma, que es de pago'),
    SALIM,
    SHEBL,
    R1160('Anexo 2, productos estériles, numerales 13.5 y 13.7'),
  ],
  keywords: [
    'seleccionar herramientas de riesgo', 'combinar AMEF y HACCP', 'herramientas ICH Q9', 'IEC 31010', 'comparar NPR',
    'escala común de riesgo', 'análisis de riesgo liofilizados', 'cuándo revisar un análisis de riesgo', 'PHA AMEF FTA HACCP',
  ],
};
