/**
 * Clase 14. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1) y OMS TRS 981 Anexo 2. De Madi 2026 se leyeron la introducción,
 * los defectos por formulación y las conclusiones. Solo resumen: Salim 2026.
 *
 * CÁLCULOS (comprobados con script). Catorce lotes, seis afectados:
 *   rápida (55 rpm o más): 7 lotes, 5 afectados = 71 %; lenta: 7 lotes, 1 afectado = 14 %
 *   con polvo devuelto: 6 lotes, 3 afectados = 50 %; sin polvo: 8 lotes, 3 afectados = 38 %
 *   prueba: 40 rpm, 0 de 200; 60 rpm, 18 de 200 = 9 %
 *
 * La planta de Cota, sus personas y todas esas cifras son inventadas. Las seis categorías de
 * Ishikawa son costumbre de la industria: ICH Q9 nombra el diagrama, pero no fija categorías.
 */
import { Q9, TRS981, MADI, SALIM } from './fuentes.mjs';

export default {
  titulo: 'Diagrama de Ishikawa y diagramas de flujo para identificar peligros',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Riesgos en la Calidad Farmacéutica. En esta clase vas a usar papel, lápiz y zapatos cómodos. Las dos herramientas que verás son las más sencillas de la unidad, y también las que más se dibujan sin salir de la oficina. Aquí las vamos a sacar a caminar.' },
  objetivo: 'El objetivo de esta clase es que dibujes el proceso como ocurre de verdad y lo uses con un diagrama de Ishikawa para llegar a causas que se puedan comprobar.',
  gancho: {
    titulo: 'La tableta que se abre como una galleta',
    texto: 'Miércoles, diez y cuarto de la mañana, en una planta de Cota. Libardo, operario de tableteado, le muestra algo a Bernarda. Toma una tableta recién hecha, la aprieta por los lados y se abre en dos capas, como una galleta rellena. Van seis lotes con el mismo problema en dos meses. En la oficina ya hay un diagrama de Ishikawa, muy bonito, pegado en la pared. Tiene veintitrés causas. La primera dice «falta de capacitación». Bernarda pregunta cuáles de las veintitrés se comprobaron. Nadie contesta.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/equipo-carrera-farmaceutica-movil.webp', ancho: 1000, alto: 760,
      alt: 'Tres profesionales de pie revisan juntos la información de unas tabletas digitales.',
      pie: 'Quien opera, quien mantiene y quien analiza ven pedazos distintos del mismo proceso. El dibujo los junta.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/tableta-abierta-en-capas-y-con-burbujas.webp', ancho: 1400, alto: 729,
      alt: 'Dos fotos de tabletas sobre fondo azul oscuro. La de la izquierda está de canto y tiene grietas largas que la separan en capas. La de la derecha tiene una pequeña burbuja levantada en la cara.',
      pie: 'Dos formas en que se nota el aire atrapado al comprimir. A la izquierda, la tableta se separó en capas. A la derecha quedó una burbuja en la cara. Son defectos parecidos al que Libardo mostró en su mano.',
      credito: { fuente: 'Madi C, Bertels J, Mazel V. Int J Pharm X. 2026;12:100730, figura 1', url: 'https://doi.org/10.1016/j.ijpx.2026.100730', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tableta-dentro-de-la-matriz-y-recien-expulsada.webp', ancho: 1400, alto: 672,
      alt: 'Dos fotos de una tableta blanca. A la izquierda se ve desde arriba, dentro del molde de la prensa. A la derecha se ve de lado, recién salida y partida en capas.',
      pie: 'La misma clase de tableta, antes y después de salir del molde. A la izquierda todavía está adentro y ya se rompió. Quien la busque dañada en el empaque llega tarde: el problema nació al comprimir.',
      credito: { fuente: 'Madi C, Bertels J, Mazel V. Int J Pharm X. 2026;12:100730, figura 10', url: 'https://doi.org/10.1016/j.ijpx.2026.100730', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Por qué «falta de capacitación» aparece en casi todos los diagramas de Ishikawa?',
      respuesta: 'Porque es cómoda. Nadie la discute y nadie la comprueba. Una causa útil se puede ir a mirar: qué día, qué máquina, qué lote.',
    },
    {
      pregunta: 'Si te pidieran dibujar tu trabajo de esta mañana, ¿se parecería al procedimiento escrito?',
      respuesta: 'Casi nunca es idéntico. En esas diferencias, que todos conocen y nadie anota, suelen esconderse los peligros.',
    },
  ],
  objetivos: [
    'Dibujar un diagrama de flujo del proceso real, con sus vueltas y sus pasos no escritos.',
    'Armar un diagrama de Ishikawa que parta de un problema bien descrito.',
    'Convertir cada causa en una pregunta que se conteste con un dato.',
    'Comparar grupos de lotes para decidir qué causa probar primero.',
  ],
  conceptos: [
    { icono: 'Route', termino: 'Diagrama de flujo', definicion: 'El dibujo de los pasos de un proceso, en orden. Sirve si cubre todas las operaciones y controles, y se corrige cuando algo cambia [1].' },
    { icono: 'Network', termino: 'Diagrama de Ishikawa', definicion: 'Un dibujo con forma de espina de pescado. En la cabeza va el problema y en las espinas las causas posibles, por grupos. También se llama de causa y efecto [2].' },
    { icono: 'Search', termino: 'Causa posible', definicion: 'Algo que podría explicar el problema y todavía no se ha comprobado. Estar en el diagrama no la vuelve cierta.' },
    { icono: 'Layers', termino: 'Laminación', definicion: 'Defecto en que la tableta se separa en capas. Hay varios tipos, y uno se debe al aire que queda atrapado al comprimir [3].' },
  ],
  mapa: {
    centro: 'Del problema a la causa',
    ramas: [
      { titulo: 'El problema', icono: 'Flag', nodos: ['Qué se ve', 'Cuándo y en cuántos lotes'] },
      { titulo: 'El camino', icono: 'Route', nodos: ['Ir y mirar', 'Vueltas y esperas', 'Lo que no está escrito'] },
      { titulo: 'Las espinas', icono: 'Network', nodos: ['Seis grupos', 'Causas concretas'] },
      { titulo: 'La prueba', icono: 'CheckCircle2', nodos: ['Pregunta', 'Dato', 'Ensayo corto'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un dibujo bonito que no servía',
      parrafos: [
        'El diagrama de la pared tenía todo lo que se espera. Una espina de pescado, seis grupos de causas y flechas parejas. Se hizo en una reunión de una hora, con café. Le faltaba una sola cosa: nadie había bajado a mirar.',
        'Las herramientas de esta clase aparecen de primeras en el anexo de la guía ICH Q9. Ella las presenta como métodos sencillos para organizar datos y facilitar decisiones [2]. Fíjate en la palabra **datos**. Un diagrama lleno de opiniones organiza opiniones.',
        'Además, las tabletas que se abren se han estudiado mucho. Hay por lo menos tres maneras distintas en que una tableta termina en capas. Una de ellas ocurre porque el polvo trae aire, la máquina comprime muy rápido y el aire no alcanza a salir [3].',
        'Hay otro dato útil en ese estudio. En una de las mezclas, la tableta ya estaba rota **dentro del molde**, antes de salir [3]. Si Bernarda hubiera buscado golpes en el empaque, habría perdido semanas en el lugar equivocado.',
        'Entonces la pregunta no es «¿qué causas se nos ocurren?». Es otra: ¿en qué parte del camino puede nacer esto? Para contestarla hace falta el camino.',
      ],
    },
    {
      titulo: 'El diagrama de flujo se hace caminando',
      parrafos: [
        'Bernarda tomó una hoja y se fue con Libardo desde el cuarto de pesaje. Puso una regla: «Dibujamos lo que veamos, no lo que diga el procedimiento». Empezó con un borde claro. La primera caja era la mezcla lista. La última, la tableta en su recipiente.',
        'Cada caja llevaba un verbo: cargar, comprimir, sacudir el polvo, pesar, guardar. Los controles se dibujaron con otra forma, para distinguirlos. La Organización Mundial de la Salud sugiere justo eso: que el diagrama cubra **todas las operaciones y todos los controles**, y que también mires el paso anterior y el siguiente [1].',
        'A la mitad del recorrido, Libardo recogió el polvo que cae alrededor de la máquina y lo echó otra vez en la tolva. Lo hizo sin pensarlo. Bernarda dejó de escribir. «¿Eso está en el procedimiento?». Él miró la hoja. «No. Pero siempre lo hacemos, para no botar».',
        'Ese es el valor de caminar. En el papel había cinco pasos. En el piso había seis, y el sexto era una flecha que **se devolvía**. Ese polvo fino guarda más aire y no estaba en ninguna lista.',
        'Cuando dibujes el tuyo, busca cuatro cosas: las vueltas, las esperas, los cambios de turno y lo que alguien hace «para ayudar». No escribas nombres de culpables. Escribe pasos. Si la gente siente que la van a regañar, la flecha que se devuelve desaparece del dibujo.',
        'Después muéstrale el dibujo a otro turno. Si dicen «nosotros lo hacemos distinto», ganaste un dato. Y cuando el proceso cambie, corrige el dibujo y deja constancia [1].',
      ],
    },
    {
      titulo: 'La espina de pescado empieza por la cabeza',
      parrafos: [
        'Con el camino claro, ahora sí se dibuja el pescado. Empieza por la cabeza, que es el problema. La de la pared decía «Tabletas defectuosas». Eso no ayuda. Bernarda escribió: «Seis de catorce lotes del producto, entre septiembre y noviembre, tienen tabletas que se abren en capas al apretarlas».',
        'Luego vienen las espinas. La industria acostumbra usar seis grupos: máquina, material, método, personas, medición y ambiente. Es una **costumbre**, no una exigencia. La guía nombra el diagrama y no fija grupos [2]. Si uno no aplica, quítalo.',
        'El grupo sirve para no olvidar rincones. Lo que importa es lo que escribes en cada espina. «Máquina» no es una causa. «La prensa va a sesenta vueltas por minuto y antes iba a cuarenta» sí lo es, porque se puede ir a mirar.',
        'Haz lo mismo con la que más se repite. «Falta de capacitación» se convierte en algo como «el turno de la noche no conoce el ajuste de compresión previa». Ahora hay un turno, un ajuste y una pregunta.',
        'Una advertencia. El diagrama **no dice cuál causa es la verdadera**, ni cuál pesa más. Tampoco se resuelve por votación. Lo más votado es, casi siempre, lo que más se ha comentado en el pasillo.',
      ],
    },
    {
      titulo: 'De la espina al dato',
      parrafos: [
        'Al lado de cada causa, Bernarda agregó dos columnas: qué pregunta la comprueba y dónde está el dato. De veintitrés causas quedaron seis que se podían contestar esa misma semana. Dos parecían fuertes: la velocidad de la prensa y el polvo devuelto.',
        'Buscó los registros de los catorce lotes. Primero los separó por velocidad. En siete lotes la prensa fue rápida, a cincuenta y cinco vueltas por minuto o más. Cinco salieron mal. En los otros siete fue más lenta, y solo uno salió mal.',
        'Después los separó por el polvo. Con polvo devuelto hubo seis lotes, y fallaron tres. Sin polvo devuelto hubo ocho, y también fallaron tres. La mitad contra algo más de la tercera parte. La diferencia es pequeña, y con tan pocos lotes puede ser casualidad.',
        'La velocidad quedó de primera sospechosa. Eso coincide con el estudio: cuando el defecto se debe al aire atrapado, la velocidad con que se aplica la fuerza es lo que más influye [3]. Pero ojo. Una coincidencia en los registros **todavía no es una prueba**. Los lotes rápidos podían tener otra cosa en común.',
        'Por eso hicieron un ensayo corto, con la misma mezcla y el mismo día. A cuarenta vueltas por minuto, ninguna de doscientas tabletas se abrió. A sesenta, se abrieron dieciocho. Es un nueve por ciento. Ahí sí hubo una causa comprobada.',
        'Este orden sirve en muchos lugares. En un hospital de Marruecos usaron un Ishikawa para buscar las causas de las fallas en el agua de diálisis. Con esa base armaron después un AMEF de treinta y nueve fallas [4]. El pescado abrió la conversación y la tabla la ordenó.',
      ],
    },
    {
      titulo: 'Lo que quedó en la pared',
      parrafos: [
        'Mantenimiento contó algo que nadie había preguntado. La velocidad se había subido en agosto, para cumplir con un pedido grande. Funcionó bien con otro producto y se quedó así. Nadie lo registró como un cambio.',
        'La planta fijó cuarenta como velocidad máxima para ese producto. Lo hizo con un control de cambios, no con un papelito pegado en la máquina. Si más adelante quieren ir más rápido, tendrán que probar puntos intermedios. También podrían estudiar la compresión previa, que en este tipo de defecto ayuda a sacar el aire [3].',
        'El polvo devuelto no quedó absuelto. Que no fuera la causa principal no lo vuelve correcto. Se prohibió mientras se estudia, porque era un paso sin aprobar y sin registro.',
        'Los tres lotes siguientes salieron sin tabletas abiertas. Son pocos para cantar victoria, así que Bernarda dejó escrito que revisará diez. La vigilancia también hace parte del trabajo: la guía recomienda revisar los resultados cuando aparece información nueva [2].',
        'El diagrama viejo ya no está en la pared. En su lugar hay una hoja arrugada, con un tachón y una flecha que se devuelve. Libardo la señala cuando llega alguien nuevo. «Esa la dibujé yo», dice.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'El camino real de la tableta',
      alt: 'Seis pasos del tableteado de ejemplo: cargar la tolva, comprimir, sacudir el polvo, pesar una muestra, recoger el polvo y guardar. Recoger el polvo no estaba escrito y devuelve material a la tolva.',
      origen: 'Mezcla lista para comprimir',
      nodos: [
        { icono: 'Filter', titulo: '1. Cargar la tolva', efecto: 'Paso escrito', texto: 'Entra la mezcla. También entra aire con el polvo.', tono: 'normal' },
        { icono: 'Gauge', titulo: '2. Comprimir', efecto: 'Paso escrito', texto: 'La velocidad se cambió en agosto y nadie lo registró.', tono: 'alerta' },
        { icono: 'Package', titulo: '3. Sacudir el polvo', efecto: 'Paso escrito', texto: 'La tableta sale y se limpia.', tono: 'normal' },
        { icono: 'ClipboardCheck', titulo: '4. Pesar una muestra', efecto: 'Control', texto: 'Mide el peso. No avisa si la tableta se abre.', tono: 'normal' },
        { icono: 'RefreshCw', titulo: 'Recoger el polvo', efecto: 'No estaba escrito', texto: 'Vuelve a la tolva, al paso 1.', tono: 'alto' },
        { icono: 'CheckCircle2', titulo: '5. Guardar', efecto: 'Paso escrito', texto: 'Las tabletas pasan a su recipiente.', tono: 'normal' },
      ],
      resultado: 'Cinco pasos en el papel y seis en el piso. El que faltaba es el que se devuelve.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'El Ishikawa de Bernarda',
      alt: 'Seis grupos de causas del ejemplo: máquina, material, método, personas, medición y ambiente. Cada uno tiene una causa concreta que se puede ir a mirar.',
      origen: 'Causas posibles, por grupo',
      nodos: [
        { icono: 'Settings', titulo: 'Máquina', texto: 'La prensa va a 60 vueltas por minuto y antes iba a 40.', tono: 'alerta' },
        { icono: 'FlaskConical', titulo: 'Material', texto: 'Llegó un lote de excipiente con polvo más fino.', tono: 'normal' },
        { icono: 'Workflow', titulo: 'Método', texto: 'El polvo recogido vuelve a la tolva.', tono: 'alerta' },
        { icono: 'Users', titulo: 'Personas', texto: 'El turno de la noche no conoce el ajuste de compresión previa.', tono: 'normal' },
        { icono: 'Ruler', titulo: 'Medición', texto: 'La prueba de dureza no detecta capas.', tono: 'normal' },
        { icono: 'Droplets', titulo: 'Ambiente', texto: 'La humedad del cuarto subió en octubre.', tono: 'normal' },
      ],
      resultado: 'La cabeza del pescado: 6 de 14 lotes tienen tabletas que se abren en capas.',
      nota: 'Las dos resaltadas fueron las más fuertes. Todas siguen siendo sospechas hasta que haya un dato.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Cada causa, con su pregunta',
      alt: 'Tabla de ejemplo con cinco causas, la pregunta que comprueba cada una, dónde está el dato y qué se encontró.',
      columnas: ['Causa posible', 'Pregunta', 'Dónde se mira', 'Qué se encontró'],
      filas: [
        ['Prensa rápida', '¿Fallan más los lotes a 55 vueltas o más?', 'Registro de fabricación', '**5 de 7**, contra 1 de 7 en los lentos'],
        ['Polvo devuelto', '¿Fallan más los lotes donde se devolvió?', 'Libro del operario', '**3 de 6**, contra 3 de 8 sin devolver'],
        ['Excipiente más fino', '¿Los lotes malos usaron ese lote de excipiente?', 'Hoja de pesaje', '2 de 6 lo usaron'],
        ['Humedad del cuarto', '¿Subió en los días malos?', 'Registro del ambiente', 'Dentro del límite en los 14 lotes'],
        ['Turno de la noche', '¿Los lotes malos son de noche?', 'Firmas del registro', '3 de día y 3 de noche'],
      ],
      nota: 'Las cifras son inventadas. Con catorce lotes solo se escoge qué probar primero, no se demuestra una causa.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: '¿Qué separa a los lotes malos de los buenos?',
      alt: 'Cuatro barras con el porcentaje de lotes afectados: prensa rápida 71, prensa lenta 14, con polvo devuelto 50 y sin polvo devuelto 38.',
      eje: 'Porcentaje de lotes con tabletas que se abren',
      barras: [
        { etiqueta: 'Prensa rápida', valor: 71, rotulo: '71 %: 5 de 7', tono: 'alto' },
        { etiqueta: 'Prensa lenta', valor: 14, rotulo: '14 %: 1 de 7', tono: 'bien' },
        { etiqueta: 'Con polvo devuelto', valor: 50, rotulo: '50 %: 3 de 6', tono: 'alerta' },
        { etiqueta: 'Sin polvo devuelto', valor: 38, rotulo: '38 %: 3 de 8', tono: 'alerta' },
      ],
      nota: 'La velocidad separa mucho a los dos grupos. El polvo los separa poco.',
      fuente: 'ejemplo inventado, elaboración propia.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'Una causa útil se puede ir a mirar',
      texto: 'Si no puedes decir qué registro, qué persona o qué ensayo la confirma, todavía es una frase. Escríbela otra vez, con un lugar, una fecha o un número.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Recorres un proceso y un operario hace algo que no está en el procedimiento. ¿Qué pones en tu diagrama?',
      opciones: [
        { texto: 'Lo que dice el procedimiento, porque es la versión aprobada.', correcta: false, retro: 'Así el paso nuevo queda invisible. El diagrama debe mostrar lo que ocurre, y la diferencia se atiende después.' },
        { texto: 'Lo que viste, y marcas que no está escrito.', correcta: true, retro: 'Eso conserva el dato. Ese paso puede ser el peligro que buscas, o una buena idea que nadie ha aprobado.' },
        { texto: 'Nada, hasta que el jefe del área diga cuál es la forma correcta.', correcta: false, retro: 'Mientras esperas, el paso se olvida o se esconde. Anótalo primero y consulta después.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Cuál de estas cabezas de pescado sirve mejor para empezar?',
      opciones: [
        { texto: '«Mala calidad del producto en el último trimestre».', correcta: false, retro: 'Tiene fecha, pero «mala calidad» puede ser cualquier cosa. Cada persona pensará en un defecto distinto.' },
        { texto: '«Tabletas defectuosas por exceso de velocidad».', correcta: false, retro: 'Esa cabeza ya trae la respuesta. Si la causa va en el problema, nadie buscará otra.' },
        { texto: '«4 de 10 lotes de mayo tienen tabletas con bordes rotos».', correcta: true, retro: 'Dice qué se ve, en cuántos lotes y cuándo. Con eso ya se pueden comparar los buenos y los malos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'De diez lotes hechos con el equipo A fallaron seis. De diez hechos con el equipo B fallaron cinco. ¿Qué concluyes?',
      opciones: [
        { texto: 'Que el equipo casi no los separa y conviene buscar otra diferencia.', correcta: true, retro: 'Seis y cinco de diez es casi lo mismo. Con tan pocos lotes, esa diferencia puede ser casualidad.' },
        { texto: 'Que el equipo A es la causa, porque falló más veces.', correcta: false, retro: 'Falló una vez más. Eso no alcanza para señalarlo, y podrías parar un equipo que no tiene la culpa.' },
        { texto: 'Que ninguno de los dos equipos tiene relación con el problema.', correcta: false, retro: 'Tampoco se puede asegurar. Los dos pueden compartir la misma falla.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Cuando la causa aparece, sigue la acción', texto: 'En el curso de desviaciones y CAPA aprendes a investigar una falla y a comprobar que la medida funcionó.', boton: 'Ver el curso de desviaciones y CAPA', ruta: '/curso-de-gestion-de-desviaciones-y-capa' },
    { titulo: 'Tu diagrama también es un documento', texto: 'Este artículo te ayuda a decidir qué se documenta en un sistema de calidad y qué sobra.', boton: 'Leer sobre documentación', ruta: '/articulos/documentacion-sgc-que-si-y-que-no' },
  ],
  ejemploResuelto: {
    titulo: 'De veintitrés causas a una',
    enunciado: 'Estos son los pasos de Bernarda, con sus cuentas. Seis de catorce lotes salieron con tabletas que se abren. Todas las cifras son inventadas.',
    pasos: [
      { titulo: 'Escribir la cabeza', accion: 'Anota: «6 de 14 lotes, entre septiembre y noviembre, tienen tabletas que se abren en capas al apretarlas».', porque: 'Con lotes buenos y malos del mismo periodo hay algo que comparar.' },
      { titulo: 'Caminar el proceso', accion: 'Dibuja cinco pasos escritos y encuentra uno que no lo está: el polvo recogido vuelve a la tolva.', porque: 'El diagrama de flujo le entregó una causa que la reunión no había nombrado.' },
      { titulo: 'Convertir causas en preguntas', accion: 'A cada causa le agrega qué dato la comprueba. Las que no tienen dato posible se reescriben o se sacan.', porque: 'Una causa que no se puede comprobar no ayuda a decidir.' },
      { titulo: 'Comparar por velocidad', accion: 'Lotes rápidos: 5 de 7, que es el 71 %. Lotes lentos: 1 de 7, que es el 14 %. Suma: 6 de 14.', porque: 'La suma tiene que dar los mismos seis lotes del comienzo. Si no da, falta un registro.' },
      { titulo: 'Comparar por polvo', accion: 'Con polvo devuelto: 3 de 6, el 50 %. Sin polvo: 3 de 8, el 38 %. Suma otra vez: 6 de 14.', porque: 'La diferencia es pequeña. Esta causa pasa al segundo lugar, pero no se borra.' },
      { titulo: 'Probar', accion: 'Con la misma mezcla: 0 de 200 tabletas se abren a 40 vueltas y 18 de 200 a 60. Eso es el 9 %.', porque: 'Al cambiar una sola cosa, el resultado se le puede atribuir a esa cosa.' },
    ],
    conclusion: 'El pescado no encontró la causa. La encontraron los registros y un ensayo de una mañana. El dibujo sirvió para saber qué registros abrir y qué ensayo hacer.',
  },
  practica: {
    titulo: 'El jarabe con grumos', objetivo: 3,
    enunciado: 'En tu planta, cinco de doce lotes de un jarabe salieron con grumos este semestre. Una compañera ya llenó el Ishikawa. En él se lee: «mala agitación», «materia prima mala», «falta de compromiso», «temperatura» y «error humano». Todo es inventado.',
    preguntas: [
      '¿Cuáles de esas causas no se pueden ir a mirar tal como están escritas?',
      'Reescribe tres para que se contesten con un dato.',
      '¿Qué dos grupos de lotes compararías para la temperatura?',
      '¿Qué te falta para dibujar el diagrama de flujo?',
    ],
    pistas: [
      'Pregúntale a cada causa: ¿cuál?, ¿cuándo?, ¿comparado con qué?',
      '«Error humano» esconde un paso. Busca qué paso.',
      'Para comparar necesitas lotes buenos además de los malos.',
    ],
    solucion: [
      'Ninguna de las cinco se puede comprobar así. «Falta de compromiso» es la peor, porque además acusa sin decir a quién ni de qué.',
      '**Mala agitación** pasa a ser: «¿los lotes con grumos se agitaron menos de los treinta minutos pedidos?». El dato está en el registro.',
      '**Materia prima mala** pasa a ser: «¿los cinco lotes usaron el mismo lote de azúcar?». **Error humano** pasa a ser: «¿alguien agregó el polvo de una sola vez, en lugar de hacerlo poco a poco?».',
      'Para la temperatura, separa los doce lotes en dos grupos: los que se mezclaron por debajo del rango y los que estuvieron dentro. Cuenta cuántos fallaron en cada uno.',
      'Falta ir a ver un lote completo, con quien lo fabrica, y preguntarle qué hace cuando aparece un grumo.',
    ],
  },
  caso: {
    titulo: 'Hay que cerrar hoy', objetivo: 4,
    contexto: 'Es viernes. De ocho lotes de una crema, tres salieron con burbujas. En la reunión votaron las causas del Ishikawa y ganó «temperatura del agua», con siete de nueve votos. Los registros muestran que la temperatura fue la misma en los ocho lotes. El jefe dice: «Ya votamos. Escribe esa causa y cerramos hoy».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La escribes como causa, porque el equipo tiene más experiencia que los registros.', correcta: false, retro: 'La experiencia ayuda a proponer causas. Pero si la temperatura fue igual en los buenos y en los malos, no explica la diferencia.' },
      { texto: 'La escribes como «causa probable» y agregas una capacitación para el personal.', correcta: false, retro: 'Suena prudente, pero los datos ya la contradicen. Y la capacitación no corrige algo que nadie ha encontrado.' },
      { texto: 'Dices que el dato la descarta y buscas otra diferencia entre los malos y los buenos.', correcta: true, retro: 'Lo que es igual en todos los lotes no separa a los malos. La investigación sigue abierta, con una causa menos y un próximo paso.' },
      { texto: 'Repites la votación, sin la temperatura en la lista, y registras la nueva ganadora.', correcta: false, retro: 'Votar otra vez da otra opinión. Lo que falta es un dato, no una segunda vuelta.' },
    ],
  },
  errores: [
    { error: 'Dibujar el proceso desde la oficina, con el procedimiento en la mano.', correccion: 'Camínalo con quien lo hace y marca las diferencias. La que nadie escribió puede ser el peligro.' },
    { error: 'Poner la causa dentro del problema.', correccion: 'En la cabeza va lo que se ve, en cuántos lotes y cuándo. La explicación viene después.' },
    { error: 'Llenar las seis espinas porque el formato las trae.', correccion: 'Los grupos son una ayuda para la memoria. La guía no los exige [2]. Quita los que no apliquen.' },
    { error: 'Tratar el Ishikawa como una conclusión.', correccion: 'Es una lista de sospechas. La conclusión llega con registros comparados y, si se puede, un ensayo.' },
    { error: 'Mirar solo los lotes malos.', correccion: 'Si todos los buenos también fueron rápidos, la velocidad no explica nada. Siempre compara con los buenos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué cuatro cosas conviene buscar al recorrer un proceso?', respuesta: 'Las vueltas, las esperas, los cambios de turno y lo que alguien hace para ayudar sin que esté escrito.' },
    { objetivo: 2, pregunta: '¿Qué debe decir la cabeza del pescado?', respuesta: 'Qué se ve, en cuántos lotes y en qué fechas. Nunca la causa.' },
    { objetivo: 3, pregunta: 'Convierte «mal mantenimiento» en algo que se pueda comprobar.', respuesta: 'Por ejemplo: «¿los lotes malos se hicieron después de vencida la fecha del mantenimiento?». El dato está en la hoja de vida del equipo.' },
    { objetivo: 4, pregunta: 'Fallaron 5 de 7 lotes rápidos y 1 de 7 lentos. ¿Ya demostraste la causa?', respuesta: 'No. Tienes una sospecha fuerte. Falta un ensayo donde cambie solo la velocidad.' },
    { objetivo: 4, pregunta: '¿Para qué sirve sumar otra vez los lotes de cada comparación?', respuesta: 'Para comprobar que no se perdió ninguno. Si la suma no da el total del comienzo, falta un registro.' },
  ],
  resumen: [
    'El **diagrama de flujo** se hace caminando y muestra lo que ocurre, incluidas las vueltas que nadie escribió.',
    'El **Ishikawa** parte de un problema con números y fechas. Sus grupos son costumbre, no obligación [2].',
    'Cada causa necesita **una pregunta y un dato**. Si no se puede ir a mirar, se escribe otra vez.',
    'Compara los lotes malos con los buenos. Después, prueba cambiando una sola cosa.',
    'Los dos diagramas ordenan sospechas. **La causa la confirma la evidencia.**',
  ],
  referencias: [
    TRS981('Sección 3.3'),
    Q9('Secciones 4.6 y 5 y Anexo I, I.1'),
    MADI,
    SALIM,
  ],
  keywords: [
    'diagrama de Ishikawa farmacéutico', 'espina de pescado calidad', 'diagrama de flujo de proceso farmacéutico', 'causa raíz en calidad farmacéutica',
    'laminación de tabletas', 'identificar peligros proceso farmacéutico', 'ICH Q9 diagrama causa efecto', 'las seis M de Ishikawa',
  ],
};
