/**
 * Clase 6. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en lo que se cita: ICH Q8(R2), parte II y apéndices; ICH Q10, secciones 1 a 3; las
 * preguntas y respuestas de ICH sobre las tres guías (R5, 2024); ICH Q9(R1); Lalić-Popović 2022
 * (humedad y liberación), Kim 2022 (espacio de diseño) y Mateus 2019 (diagrama de causas).
 *
 * ICH Q8 y Q10 son guías: recomiendan. Un cambio al registro sanitario en Colombia sigue sus
 * propias normas; la clase solo lo advierte, sin entrar en el trámite.
 *
 * El caso de Jamundí, sus personas y todas las cifras de disolución y humedad son inventados.
 */
import { LALIC, Q8, MATEUS, KIM, Q10, Q9, QA } from './fuentes.mjs';

export default {
  titulo: 'Integración de la QRM con ICH Q8 (desarrollo) e ICH Q10 (sistema de calidad farmacéutico)',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Bienvenida, bienvenido a la última clase de la primera unidad del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hasta aquí la gestión de riesgos caminó sola. Hoy se encuentra con dos compañeras: la guía de desarrollo y la guía del sistema de calidad. Suena a mucho papel. En realidad es la historia de algo que una persona sabía y otra necesitaba, y de los tres años que tardaron en hablarse.' },
  objetivo: 'El objetivo de esta clase es que entiendas cómo se conectan las guías Q8, Q9 y Q10 de ICH, y que uses esa conexión para que lo aprendido al diseñar un medicamento llegue a quien lo fabrica.',
  gancho: {
    titulo: 'La tableta que falla cuando llueve',
    texto: 'En una planta de Jamundí, Valle, hay una tableta que se porta bien casi todo el año. En febrero, perfecta. En julio, perfecta. En abril y en octubre, cuando se sueltan las lluvias, algunos lotes no se disuelven a tiempo. Van tres años así. Cada vez se abre una investigación, y cada vez aparece un culpable distinto: el equipo, el reactivo, la persona que hizo el ensayo. Servio, jefe de producción, pone los informes en fila sobre la mesa y mira las fechas. ¿Qué tienen en común?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-calidad.webp', ancho: 820, alto: 815,
      alt: 'Un profesional con gafas y guantes morados observa un frasco pequeño a contraluz en un laboratorio.',
      pie: 'Un ensayo te dice que algo falló. No siempre te cuenta por qué.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/causas-que-afectan-la-calidad-de-un-gel.webp', ancho: 793, alto: 489,
      alt: 'Diagrama en forma de espina de pescado, en inglés. Seis ramas de causas, entre ellas instalaciones, fórmula, personal, fármaco y proceso, llegan a la calidad del gel.',
      pie: 'Unos investigadores portugueses diseñaban un gel de morfina para heridas dolorosas. Antes de mezclar nada, dibujaron todo lo que podía afectar su calidad: instalaciones, fórmula, personal, fármaco, proceso. Es una evaluación de riesgos hecha durante el desarrollo [5].',
      credito: { fuente: 'Mateus D, Marto J, Trindade P, et al. Pharmaceutics. 2019;11(2):76, figura 2', url: 'https://doi.org/10.3390/pharmaceutics11020076', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/espacio-de-diseno-de-una-tableta.webp', ancho: 800, alto: 532,
      alt: 'Gráfica con la cantidad de estabilizante en un eje y el porcentaje de desintegrante en el otro. Una zona blanca, rodeada de gris y limitada por líneas de colores, señala las combinaciones que cumplen todos los límites.',
      pie: 'El mapa de una tableta para la presión arterial. Cada punto es una receta posible, con más o menos de dos ingredientes. En la zona blanca se cumplen todos los límites a la vez. En la zona gris falla por lo menos uno. Las líneas de colores son esos límites. Los autores lo hicieron después de una evaluación de riesgos [6].',
      credito: { fuente: 'Kim JE, Park YJ. Pharmaceutics. 2022;14(2):377, figura 5', url: 'https://doi.org/10.3390/pharmaceutics14020377', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Mira solo las fechas: abril, octubre, abril, octubre. ¿Qué investigarías tú?',
      respuesta: 'La lluvia, o mejor, la humedad del aire. Si algo falla con calendario, casi nunca es un descuido de alguien. Es una condición que vuelve.',
    },
  ],
  objetivos: [
    'Explicar qué aporta cada guía: Q8 al diseño, Q9 a las decisiones y Q10 al sistema.',
    'Conectar una característica crítica del producto con los materiales y pasos que la afectan.',
    'Diferenciar moverse dentro de un espacio de diseño, salirse de él y hacer un cambio.',
    'Usar lo aprendido en el desarrollo para resolver un problema de planta.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Atributo crítico de calidad', definicion: 'Una característica del producto que debe quedar dentro de un límite para que funcione y sea seguro, como la velocidad a la que se disuelve [1].' },
    { icono: 'Gauge', termino: 'Parámetro crítico de proceso', definicion: 'Una condición de fabricación que, si varía, cambia un atributo crítico. Por eso se vigila o se controla [1]. Puede ser un tiempo, una temperatura o una fuerza.' },
    { icono: 'Puzzle', termino: 'Espacio de diseño', definicion: 'Las combinaciones de materiales y condiciones que demostraron dar un producto de calidad [1].' },
    { icono: 'ClipboardCheck', termino: 'Estrategia de control', definicion: 'El conjunto de controles que asegura que el producto salga bien: materias primas, proceso, equipos y ensayos [1].' },
    { icono: 'BookOpen', termino: 'Gestión del conocimiento', definicion: 'La forma ordenada de conseguir, guardar, analizar y compartir lo que se sabe de un producto y de su proceso [2].' },
  ],
  mapa: {
    centro: 'Tres guías, un medicamento',
    ramas: [
      { titulo: 'Q8: diseñar', icono: 'FlaskConical', nodos: ['Qué debe lograr', 'Qué lo puede afectar', 'Cómo se controla'] },
      { titulo: 'Q9: decidir', icono: 'Scale', nodos: ['Qué importa más', 'Qué se acepta', 'Qué se revisa'] },
      { titulo: 'Q10: sostener', icono: 'RefreshCw', nodos: ['Seguimiento', 'Acciones correctivas', 'Cambios', 'Revisión de la dirección'] },
      { titulo: 'El hilo', icono: 'BookOpen', nodos: ['Conocimiento que pasa del desarrollo a la planta', 'Datos que regresan de la planta'] },
    ],
  },
  secciones: [
    {
      titulo: 'Seis informes y ninguna respuesta',
      parrafos: [
        'Servio tenía seis investigaciones cerradas. Todas bien escritas, con firmas y con acciones. Capacitar al analista. Calibrar el equipo. Cambiar el reactivo. Cada una resolvió su lote. Ninguna evitó el siguiente.',
        'Lo que nunca había hecho era ponerlas juntas. Entonces apareció el calendario. Los lotes malos caían siempre en las dos temporadas de lluvia.',
        'No era una idea rara. La **humedad** puede cambiar la velocidad con que una tableta suelta el fármaco, y cuánto cambia depende de los otros ingredientes. Un grupo lo midió con tabletas de lamotrigina, un medicamento para la epilepsia. Las guardó en aire húmedo y en aire seco. Todo dependió del **desintegrante**, el ingrediente que ayuda a que la tableta se deshaga. Entre las recetas hechas con lactosa, las que llevaban poco liberaron menos fármaco. Las que llevaban más casi no lo sintieron [3].',
        'Ya tenía una sospechosa. Le faltaba saber en qué parte del proceso entraba, cuánta humedad era demasiada y cuánto tiempo hacía falta. Pidió presupuesto para un estudio de cuatro meses. La respuesta llegó por un camino que no esperaba: una visita.',
        'Marcelina había desarrollado esa tableta seis años atrás, en otra sede. Vino a Jamundí por otro asunto. Pasó por el cuarto donde el granulado espera antes de la prensa, sintió el aire pesado en la cara y dijo, tranquila: «¿Lo dejan aquí toda la noche? Eso ya sabíamos que lo daña».',
      ],
    },
    {
      titulo: 'Q8, o cómo diseñar sin adivinar',
      parrafos: [
        'Vamos a lo que hizo Marcelina seis años antes. Siguió las ideas de la guía **ICH Q8**, la del desarrollo farmacéutico. La guía propone empezar por el final: ¿qué tiene que lograr este medicamento en la persona que lo toma? [1].',
        'De ahí salen las características que no se pueden perder. Se llaman **atributos críticos de calidad**. En esta tableta, uno era disolverse a tiempo. Si no se disuelve, el fármaco puede pasar de largo, y es casi como no haberla tomado.',
        'Después viene la pregunta que ya conoces: ¿qué puede salir mal? Aquí entra la gestión de riesgos, y muy temprano. La guía la usa para **conectar** los materiales y las condiciones del proceso con esos atributos [1]. Se hace una lista larga de sospechosos, se ordenan por importancia y se gastan los experimentos en los primeros. Nadie tiene plata para probarlo todo.',
        'La lista de Marcelina tenía veintitrés sospechosos. Al ordenarlos quedaron cuatro. Uno era el tiempo que el granulado pasa en aire húmedo antes de comprimirse. Lo probó y encontró el límite: con más de sesenta por ciento de humedad, no debía esperar más de **cuatro horas**. Lo escribió en la página ochenta y siete de su informe.',
        'La guía también acepta un camino más sencillo, sin tantos estudios. Es válido [4]. Pero cuanto menos sabes, más tienes que apoyarte en revisar el producto al final. Y revisar al final fue lo que Servio llevaba tres años haciendo.',
      ],
    },
    {
      titulo: 'El mapa de las recetas que funcionan',
      parrafos: [
        'Hay una idea de la guía Q8 que suena a película: el **espacio de diseño**. En la cocina lo usas sin saberlo. Un arroz queda bien con más fuego y menos tiempo, o con menos fuego y más tiempo. Lo que no aguanta es mucho fuego y mucho tiempo juntos.',
        'Eso es lo valioso. No son límites sueltos para cada cosa, sino las **combinaciones** que dan un buen resultado. La guía insiste en ese punto. Probar cada condición por separado enseña mucho, pero juntar esos límites no forma un espacio de diseño [1].',
        '¿Y para qué sirve en la planta? Para saber cuánto te puedes mover. Si la autoridad aprobó ese espacio, moverte adentro no se considera un cambio al registro. Eso sí, por dentro de la empresa **igual lo evalúas** en tu sistema de cambios [2]. Si te sales sin querer, es una desviación y se investiga [4]. Y si quieres un espacio más grande, tienes que demostrarlo y seguir el trámite que pida la norma de tu país.',
        'No todos los productos tienen uno, y nadie está obligado a tenerlo. Lo que sí necesitan todos es una **estrategia de control**: la suma de lo que revisas y ajustas para que el lote salga bien [4]. En la tableta de Jamundí, a esa estrategia le faltaba una pieza. Marcelina la conocía. El procedimiento de la planta, no.',
      ],
    },
    {
      titulo: 'Q10, la casa donde vive todo',
      parrafos: [
        '¿Cómo se perdió la página ochenta y siete? Nadie la escondió. El informe se entregó, se archivó y se cumplió la fecha. En la planta recibieron un procedimiento que decía «comprimir después de granular». Sin horas y sin humedad.',
        'Para ese tipo de huecos existe la guía **ICH Q10**. Describe un sistema de calidad que acompaña al medicamento toda la vida: desarrollo, traslado a la planta, fabricación comercial y retiro del mercado [2]. No reemplaza las buenas prácticas de manufactura. Las une.',
        'Su motor tiene cuatro piezas. **Seguimiento** del proceso y del producto, para ver venir los problemas. **Acciones correctivas y preventivas**. **Gestión de cambios**. Y **revisión de la dirección**, para que quien decide sepa lo que está pasando [2].',
        'Y tiene dos cosas que hacen girar las cuatro. Una es la gestión de riesgos. La otra es la **gestión del conocimiento** [2]. Van juntas por una razón muy simple. Si no sabes, no puedes evaluar bien. Y si sabes, pero lo guardas en un cajón de otra sede, es casi igual que no saber.',
        'Las propias preguntas y respuestas de ICH lo dicen sin adornos: lo que se aprendió en el desarrollo, incluidas las razones por las que algo es crítico, debe estar **disponible en el sitio donde se fabrica** [4]. No basta con mandar el «qué». Hay que mandar el «por qué».',
      ],
    },
    {
      titulo: 'La página que por fin llegó',
      parrafos: [
        'Esa tarde, Servio y Marcelina se sentaron con dos documentos: el informe viejo y las seis investigaciones. Los lotes malos habían esperado entre siete y catorce horas, en semanas de mucha humedad. Los buenos de esas mismas semanas, menos de cuatro. La respuesta llevaba seis años escrita.',
        'Ahora mira cómo se reparten el trabajo las tres guías. La **Q8** había producido el conocimiento: este paso, esta humedad, este tiempo. La **Q9** ayudó a decidir: el daño importa, la probabilidad es alta en dos temporadas del año, hace falta un control [7]. Y la **Q10** le dio dónde vivir a la decisión: un cambio evaluado, un procedimiento nuevo y un seguimiento mes a mes.',
        'El cambio fue pequeño. El granulado se comprime el mismo día o espera en recipientes cerrados, en un cuarto seco. Un medidor avisa si la humedad sube. Costó menos que una sola de las seis investigaciones.',
        'Falta el camino de regreso, que casi todo el mundo olvida. La planta también aprende. Servio mandó los datos de esos tres años al equipo de desarrollo, y con ellos ajustaron el límite para la próxima tableta de la familia. El conocimiento fue y volvió.',
        'Llegó octubre. Llovió como llueve en el Valle, de lado y con ganas. Servio revisó los resultados uno por uno. Todos cumplían. Buscó en su escritorio la fila de los seis informes y los guardó juntos, por primera vez, en la misma carpeta. En la portada escribió la fecha y una frase: **preguntarle a quien lo diseñó**.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1,
      titulo: 'La misma tableta en tres momentos',
      alt: 'Porcentaje de fármaco disuelto a los treinta minutos: noventa y dos en febrero, setenta y uno en abril con espera de doce horas, y noventa y uno en octubre después del cambio. El límite es ochenta.',
      eje: 'Fármaco disuelto a los 30 minutos, por ciento',
      barras: [
        { etiqueta: 'Febrero, tiempo seco', valor: 92, rotulo: '92 %', tono: 'bien' },
        { etiqueta: 'Abril, lluvia y 12 horas de espera', valor: 71, rotulo: '71 %: no cumple', tono: 'alto' },
        { etiqueta: 'Octubre, lluvia y con el control nuevo', valor: 91, rotulo: '91 %', tono: 'bien' },
      ],
      referencia: { valor: 80, texto: 'Mínimo: 80 %' },
      nota: 'Llovía igual en abril y en octubre. Lo que cambió fue el control.',
      fuente: 'ejemplo inventado para esta clase.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'El riesgo cambia de pregunta con la edad del producto',
      alt: 'Cuatro etapas de la vida de un medicamento, desarrollo, traslado a la planta, fabricación comercial y retiro, con la pregunta de riesgo de cada una.',
      hitos: [
        { cuando: 'Desarrollo', titulo: 'Diseñar', texto: '¿Qué materiales y condiciones pueden dañar lo que el paciente necesita?', tono: 'normal' },
        { cuando: 'Traslado', titulo: 'Entregar', texto: '¿Qué sabe quien lo diseñó que la planta todavía no sabe?', tono: 'alerta' },
        { cuando: 'Fabricación', titulo: 'Sostener y mejorar', texto: '¿Qué está cambiando sin que nos demos cuenta?', tono: 'bien' },
        { cuando: 'Retiro', titulo: 'Cerrar bien', texto: '¿Quién se queda sin tratamiento y qué pasa con lo que ya está en la calle?', tono: 'normal' },
      ],
      nota: 'Las etapas son de ICH Q10. Las preguntas son nuestras, para recordarlas mejor.',
      fuente: 'ICH Q10, sección 1 [2].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Quién hace qué con la humedad de Jamundí',
      alt: 'Comparación entre las guías Q8, Q9 y Q10 según su pregunta, su producto y su papel en el caso de la humedad.',
      columnas: ['Guía', 'Su pregunta', 'Lo que entrega', 'En Jamundí'],
      filas: [
        ['Q8: desarrollo', '¿Qué hace que este producto funcione?', 'Conocimiento y estrategia de control', 'El límite de cuatro horas'],
        ['Q9: riesgos', '¿Qué importa más y qué hacemos?', 'Una decisión razonada', 'Controlar la espera y la humedad'],
        ['Q10: sistema', '¿Cómo logramos que dure?', 'Cambios, seguimiento y revisión', 'Procedimiento nuevo y datos cada mes'],
      ],
      nota: 'Las tres son recomendaciones de ICH. No hay un certificado de ICH Q10.',
      fuente: 'ICH Q8(R2) [1], ICH Q9(R1) [7], ICH Q10 [2] y preguntas y respuestas de ICH [4].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Manda también el porqué',
      texto: 'Cuando entregues un procedimiento, agrega una línea por cada límite: qué pasa si no se cumple. Un letrero que solo dice «máximo cuatro horas» se negocia un viernes por la tarde. Si además dice que después no se disuelve, se respeta.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En el desarrollo de una crema, ¿cuál de estos sería un atributo crítico de calidad?',
      opciones: [
        { texto: 'La cantidad de fármaco que hay en cada gramo.', correcta: true, retro: 'Sí. Es una característica del producto, y si se sale del límite el paciente recibe más o menos de lo que necesita.' },
        { texto: 'La velocidad de la mezcladora durante el proceso.', correcta: false, retro: 'Es una condición del proceso. Puede ser crítica, justamente porque cambia un atributo, pero no es el atributo.' },
        { texto: 'El precio del recipiente en que se va a envasar.', correcta: false, retro: 'Importa para el negocio. No describe si la crema funciona ni si es segura.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 1,
      pregunta: 'Un equipo dice: «Tenemos un sistema de cambios, acciones correctivas y seguimiento. Pero nadie sabe por qué se escogieron los límites». ¿Qué les falta?',
      opciones: [
        { texto: 'Más auditorías internas, para encontrar los límites que fallan.', correcta: false, retro: 'Una auditoría puede mostrar el hueco, pero no trae de vuelta el conocimiento que se perdió.' },
        { texto: 'Gestión del conocimiento, una de las dos bases de la guía Q10.', correcta: true, retro: 'Eso es. Tienen las cuatro piezas del motor y les falta parte de lo que las mueve. Sin el porqué, cada cambio es una apuesta.' },
        { texto: 'Un certificado ICH Q10, para demostrar que el sistema está completo.', correcta: false, retro: 'Ese certificado no existe. La guía es una recomendación, y el papel no enseña por qué el límite es de cuatro horas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: '¿Cómo se arma un sistema de calidad?', texto: 'Si la guía Q10 te dejó con ganas de ver el panorama completo, este artículo explica las piezas de un sistema de gestión.', boton: 'Conocer el sistema', ruta: '/articulos/que-es-un-sistema-de-gestion-de-calidad' },
    { titulo: 'Cuando el lote ya falló', texto: 'Servio cerró seis investigaciones sin llegar a la causa. Aquí puedes ver cómo se maneja una desviación paso a paso.', boton: 'Leer sobre desviaciones', ruta: '/articulos/gestionar-no-conformidad' },
  ],
  ejemploResuelto: {
    titulo: 'Del paciente al medidor de humedad',
    enunciado: 'Servio y Marcelina quieren dejar escrita la cadena completa, para que nadie tenga que volver a descubrirla. Empiezan por la persona y terminan en la pared del cuarto. Las cifras son un ejemplo.',
    pasos: [
      { titulo: 'Lo que el paciente necesita', accion: 'Escriben: «Que el dolor ceda pronto después de tomar la tableta».', porque: 'El diseño empieza por el final. Si se empieza por la máquina, se controla lo fácil y no lo importante.' },
      { titulo: 'El atributo crítico', accion: 'Anotan: «Se disuelve por lo menos el 80 % en 30 minutos».', porque: 'Es la traducción de esa necesidad a algo que se puede medir en el laboratorio.' },
      { titulo: 'Lo que lo puede dañar', accion: 'De 23 factores posibles, la evaluación dejó 4. Uno es la espera del granulado con más del 60 % de humedad.', porque: 'Aquí trabaja la gestión de riesgos: ordena y permite estudiar 4 cosas en lugar de 23.' },
      { titulo: 'El límite', accion: 'Con aire húmedo, máximo 4 horas de espera.', porque: 'Sale de los experimentos del desarrollo. No es una costumbre ni un número redondo.' },
      { titulo: 'El control y su seguimiento', accion: 'Recipientes cerrados, medidor con alarma y una gráfica mensual de disolución junto a la humedad.', porque: 'El control evita el problema. La gráfica avisa si algo empieza a moverse antes de que falle un lote.' },
    ],
    conclusion: 'La cadena cabe en media página: persona, atributo, causa, límite y control. Si alguien propone quitar el medidor dentro de cinco años, sabrá qué está quitando.',
  },
  practica: {
    titulo: 'Un desintegrante más barato', objetivo: 4,
    enunciado: 'Compras encontró otro proveedor para el desintegrante de la misma tableta. Cuesta 18 % menos y su certificado cumple la especificación. Piden aprobarlo esta semana. Tienes a mano el informe de desarrollo, y en la página 41 dice: «El tamaño de partícula del desintegrante cambia la disolución. Usamos siempre partículas finas».',
    preguntas: [
      '¿Qué atributo crítico está en juego?',
      '¿Qué dato le falta al certificado del nuevo proveedor?',
      '¿Qué papel cumple aquí cada una de las tres guías?',
    ],
    pistas: [
      '¿Para qué sirve un desintegrante? Piensa en lo que pasaría si trabajara más despacio.',
      'Cumplir una especificación solo dice algo de lo que la especificación mide.',
      'Una guía trae el dato, otra ayuda a decidir y otra ordena el cambio.',
    ],
    solucion: [
      '**El atributo:** la disolución. Un desintegrante distinto puede hacer que la tableta se deshaga más tarde.',
      '**El dato que falta:** el tamaño de partícula. Si la especificación no lo pide, el certificado puede cumplir y el material ser diferente en lo que importa.',
      '**Q8** aporta la página 41. **Q9** ayuda a evaluar el riesgo: el daño es que la persona no se alivie y la probabilidad no se conoce, así que hay que probar. **Q10** ordena el cambio: evaluarlo antes, hacer lotes de prueba y mirar si funcionó después.',
      'La respuesta para Compras es «todavía no», con una lista corta de lo que hace falta. Y de paso, se agrega el tamaño de partícula a la especificación. También hay que revisar si el cambio debe informarse a la autoridad.',
    ],
  },
  caso: {
    titulo: 'Seis minutos por fuera', objetivo: 3,
    contexto: 'Una planta tiene un espacio de diseño aprobado para un jarabe. Permite mezclar entre 20 y 35 minutos, según la temperatura. Hoy el reloj falló y un lote se mezcló 41 minutos. El producto se ve igual. Alguien dice: «No pasa nada. El espacio de diseño sirve justo para eso, para tener flexibilidad. Pongamos que ahora llega hasta 45 y sigamos».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Acepto, porque un espacio de diseño da flexibilidad y unos minutos de más no cambian un jarabe.', correcta: false, retro: 'La flexibilidad está adentro. Los 41 minutos quedaron afuera, donde nadie ha demostrado que el jarabe siga bien.' },
      { texto: 'Rechazo el lote de una vez, porque salirse del espacio de diseño demuestra que el producto quedó malo.', correcta: false, retro: 'Salirse no demuestra que esté malo. Demuestra que no se sabe. Primero se investiga y después se decide.' },
      { texto: 'Lo anoto como un cambio menor, porque el tiempo de mezcla ya estaba descrito en el espacio aprobado.', correcta: false, retro: 'Un cambio se planea y se evalúa antes. Esto fue una falla del reloj, y llamarla cambio la esconde.' },
      { texto: 'Lo trato como una desviación, investigo el lote y dejo aparte la idea de ampliar el espacio de diseño.', correcta: true, retro: 'Son dos temas. El lote se investiga por lo que ocurrió hoy. Ampliar el espacio exige estudios, una evaluación y el trámite que corresponda.' },
    ],
  },
  errores: [
    { error: 'Tratar cada lote malo como un caso aislado.', correccion: 'Pon las investigaciones juntas y busca qué se repite: fechas, equipos, proveedores, turnos.' },
    { error: 'Pasar a la planta el procedimiento sin las razones.', correccion: 'Entrega también por qué cada límite está ahí. ICH pide que ese conocimiento esté disponible donde se fabrica [4].' },
    { error: 'Creer que un espacio de diseño es una lista de rangos sueltos.', correccion: 'Son combinaciones estudiadas en conjunto. La suma de rangos probados uno por uno no lo reemplaza [1].' },
    { error: 'Buscar una certificación en ICH Q10.', correccion: 'No existe. Es una guía para mejorar el sistema de calidad, y se nota en los resultados, no en un diploma [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Di en una palabra qué hace cada guía: Q8, Q9 y Q10.', respuesta: 'Q8 diseña, Q9 decide y Q10 sostiene. Las tres comparten el mismo conocimiento.' },
    { objetivo: 1, pregunta: '¿Cuáles son las dos bases que hacen funcionar el sistema de la guía Q10?', respuesta: 'La gestión del conocimiento y la gestión de riesgos de calidad.' },
    { objetivo: 2, pregunta: '¿Para qué se hace una evaluación de riesgos tan temprano, en el desarrollo?', respuesta: 'Para ordenar los factores que pueden dañar un atributo crítico y gastar los experimentos en los más importantes.' },
    { objetivo: 3, pregunta: 'Te mueves dentro del espacio de diseño aprobado. ¿Hay que evaluar algo?', respuesta: 'Sí. No se considera un cambio al registro, pero la empresa lo evalúa en su propio sistema de cambios.' },
    { objetivo: 4, pregunta: 'Una falla vuelve cada vez que llueve. ¿Qué documento buscarías antes de pedir un estudio nuevo?', respuesta: 'El informe de desarrollo. Quizá alguien ya estudió la humedad y escribió el límite.' },
  ],
  resumen: [
    '**Q8** produce el conocimiento, **Q9** ayuda a decidir con él y **Q10** hace que la decisión dure [1,2,7].',
    'Un **atributo crítico** traduce lo que el paciente necesita. La evaluación de riesgos lo conecta con materiales y proceso [1].',
    'Dentro del **espacio de diseño** te mueves con respaldo. Salirte sin querer es una desviación [4].',
    'La guía Q10 se apoya en la **gestión del conocimiento** y en la **gestión de riesgos** [2].',
    'El porqué de cada límite debe llegar **a donde se fabrica**. Y lo que aprende la planta debe volver.',
  ],
  referencias: [
    Q8('Parte II, secciones 1 y 2, glosario y apéndices 1 y 2'),
    Q10('Secciones 1.5, 1.6, 3.1 y 3.2'),
    LALIC,
    QA('Secciones 1.1, 2.3 y 3'),
    MATEUS,
    KIM,
    Q9('Secciones 4, 5 y Anexo II'),
  ],
  keywords: [
    'ICH Q8 Q9 Q10', 'integración gestión de riesgos ICH Q10', 'espacio de diseño farmacéutico', 'atributos críticos de calidad',
    'calidad por diseño QbD', 'gestión del conocimiento ICH Q10', 'estrategia de control', 'sistema de calidad farmacéutico',
  ],
};
