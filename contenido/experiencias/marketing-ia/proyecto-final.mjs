/**
 * Clase 8. Fuentes: Liu S 2024 (figura 3), Chew 2025 (resumen y figura 3), guía de la OMS de
 * 2024, Circular 002 de 2024 de la SIC; Resolución 1896 de 2023, artículos 14, 15 y 39.
 *
 * El plan, las cifras de la campaña y la política son inventados para el caso. La cuenta:
 * con cartel, de 8 a 27 preguntas por semana (+19); sin cartel, de 9 a 13 (+4); 19 − 4 = 15.
 */
import { CHEW, LIUCOMENTARIOS, OMSLMM, RES1896, SIC002, revista } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: una campaña con inteligencia artificial en diez días',
  estiloCitas: 'vancouver',
  duracion: 35,
  bienvenida: { texto: 'Te damos la bienvenida a la última clase del Curso de Marketing Farmacéutico con Inteligencia Artificial. Hoy juntas todo lo que hiciste. Vas a armar un plan de diez días, vas a escoger cómo medirlo y vas a dejar escritas las reglas para la próxima. Al final, tu campaña queda lista para mostrársela a tu jefe.' },
  objetivo: 'Al terminar, vas a tener un plan de diez días con responsables, dos indicadores que sirvan para decidir y una política de una página para usar inteligencia artificial.',
  gancho: {
    titulo: 'Mil doscientos corazones',
    texto: 'Un mes después. Mireya presenta la campaña ante la gerencia. En la primera lámina: «1.240 me gusta». El gerente financiero levanta la mano. «¿Y eso qué quiere decir?». Silencio. Yuliana abre su Excel. «En las droguerías con cartel, **las preguntas de "¿será gripa o alergia?" pasaron de 8 a 27 por semana**. En las que no lo tenían, de 9 a 13». El gerente se acomoda en la silla. **«Eso sí. Cuénteme más»**.',
  },
  ilustraciones: [
    revista('comentarios-que-mejoran-el-aviso', 0,
      'Dos ciclos. Arriba, los comentarios se resumen con IA y entran a una revisión. Abajo, los comentarios nuevos actualizan el resumen y se avisa a los responsables.',
      'Dos maneras de aprender de los comentarios, dibujadas para un hospital. Arriba, se resumen de vez en cuando y alguien los revisa. Abajo, los nuevos van llegando y el equipo recibe los temas que aparecen [1]. Una campaña funciona igual: lo que la gente dice después de verla es el comienzo de la siguiente.'),
    revista('educacion-en-farmacia-por-indicador', 4,
      'Cuatro gráficos de un ensayo con 154 personas con rinitis. En el de síntomas de las dos últimas semanas hay diferencia entre grupos; en los demás, no.',
      'Un farmacéutico educó a personas con rinitis y se comparó con la atención de siempre. Mira los cuatro paneles. En el C, los síntomas de las dos últimas semanas, hubo diferencia. En conocimiento, en síntomas de las últimas doce horas y en adherencia, no [4]. Si hubieran medido una sola cosa, habrían contado otra historia.'),
  ],
  activacion: [
    { pregunta: 'De tu última campaña, ¿qué número contaste? ¿Alguien cambió una decisión por ese número?', respuesta: 'Si nadie hizo nada distinto, era un adorno. Hoy escoges uno que obligue a decidir.' },
    { pregunta: 'De la clase 7: ¿qué hace falta para que una pieza esté aprobada?', respuesta: 'Dos firmas, una versión y una fecha en el registro. Y, si es publicidad, su número de identificación.' },
  ],
  objetivos: [
    'Repartir una campaña en diez días, con un responsable por tarea.',
    'Decidir en qué momentos entra la inteligencia artificial y en cuáles se detiene.',
    'Escoger dos indicadores y compararlos con un grupo sin campaña.',
    'Escribir una política de uso de una página.',
  ],
  conceptos: [
    { icono: 'CalendarClock', termino: 'Punto de parada', definicion: 'El momento del plan en que nada avanza hasta que una persona apruebe.' },
    { icono: 'Flag', termino: 'Línea de base', definicion: 'Cómo estaban las cosas antes de empezar. Sin ella no hay con qué comparar.' },
    { icono: 'Split', termino: 'Grupo de comparación', definicion: 'Lugares parecidos que no reciben la campaña. Muestran qué habría pasado sin ella.' },
    { icono: 'BarChart3', termino: 'Métrica de adorno', definicion: 'Un número que se ve bien y no ayuda a decidir.' },
    { icono: 'Scale', termino: 'Política de uso', definicion: 'Una página que dice para qué se usa la IA, qué no entra y quién responde.' },
  ],
  mapa: {
    centro: 'Tu campaña en diez días',
    ramas: [
      { titulo: 'Preparar', icono: 'Layers', nodos: ['Proyecto', 'Ficha y leyendas', 'Comentarios'] },
      { titulo: 'Producir', icono: 'FileText', nodos: ['Hallazgo', 'Evidencia', 'Cuatro piezas'] },
      { titulo: 'Parar', icono: 'Hand', nodos: ['Área médica', 'Regulatorio', 'Número de identificación'] },
      { titulo: 'Medir', icono: 'LineChart', nodos: ['Línea de base', 'Con y sin cartel', 'Dos indicadores'] },
      { titulo: 'Aprender', icono: 'RefreshCw', nodos: ['Biblioteca', 'Política', 'Siguiente idea'] },
    ],
  },
  secciones: [
    {
      titulo: 'El plan, día por día',
      parrafos: [
        'La agencia pedía tres semanas. Yuliana propuso diez días hábiles y puso una condición: **no quitar ninguna revisión**. ¿De dónde salió el tiempo entonces? De escribir desde cero, de ordenar a mano y de esperar versiones.',
        '**Días 1 y 2: preparar.** Proyecto, instrucciones, ficha, leyendas y comentarios sin nombres. **Día 3: escuchar.** Clasificar, comprobar y escribir el hallazgo. **Día 4: respaldar.** La doctora Ledesma confirma qué se puede decir.',
        '**Días 5 y 6: producir.** Cuatro piezas, dos vueltas y la prueba de los tres segundos. **Días 7 y 8: parar.** Tres miradas, dos firmas y la comunicación al Invima. **Día 9: preparar la medición.** **Día 10: salir** con lo que esté listo.',
        'Fíjate en «lo que esté listo». La publicidad de venta libre se informa antes al Invima y lleva su número de identificación [2]. Ese número no depende de ti. **Si el día 10 no ha llegado, el cartel espera** y sale la historia educativa, que no nombra el producto.',
        'Un detalle que salvó el plan: cada mañana, diez minutos de pie frente al tablero. Tres preguntas y nada más. ¿Qué quedó listo ayer? ¿Qué sale hoy? ¿Quién está esperando a quién? La última es la que destraba. El día 6 apareció ahí que Saúl esperaba un cartel que todos creían enviado.',
      ],
    },
    {
      titulo: 'Dónde entra la IA y dónde se detiene',
      parrafos: [
        'Mira tu plan con el semáforo de la primera clase. En cada tarea escribe quién la hace: la IA, una persona, o la IA y después una persona. Si una tarea dice solo «IA», vuelve a pensarla.',
        'En la campaña de Caracolí, Claude trabajó en seis de los diez días. Clasificó comentarios, llenó la ficha de evidencia, escribió borradores, hizo la primera pasada de revisión y ayudó a armar la tabla de resultados.',
        'Hubo tres puntos de parada. Después del hallazgo, porque todo lo demás depende de esa frase. Después de la evidencia, porque una pieza sin respaldo es trabajo perdido. Y antes de publicar. **En un punto de parada nadie avanza «mientras tanto»**. Avanzar mientras tanto es como se cuelan los errores.',
        'La Organización Mundial de la Salud lo pide para el uso de estos modelos en salud: que las personas conserven el control de las decisiones [3]. En un plan, eso se ve en una columna con nombres.',
      ],
    },
    {
      titulo: 'Escoger qué medir',
      parrafos: [
        'Mil doscientos me gusta. ¿Qué harías distinto si fueran seiscientos? Si la respuesta es «nada», ese número es un adorno.',
        'Un buen indicador se parece a lo que querías cambiar. La campaña buscaba que la gente **preguntara**. Entonces se cuenta eso: cuántas personas preguntan en el mostrador si lo suyo es gripa o alergia. Una rayita en una hoja por cada pregunta. Nada de nombres.',
        'El segundo indicador cuida. Cuántas personas se remitieron al médico y cuántos avisos llegaron a farmacovigilancia. Si la campaña funciona, este número **puede subir**, y es una buena noticia.',
        'Dos indicadores bastan. En un ensayo con 154 personas con rinitis, la educación del farmacéutico mejoró los síntomas de las dos últimas semanas. No se vio diferencia en el conocimiento, en la adherencia ni en la calidad de vida [4]. Quien mida solo lo que salió bien se engaña. Quien no mida nada, también.',
      ],
    },
    {
      titulo: 'Comparar con honestidad',
      parrafos: [
        'Yuliana escogió doce droguerías parecidas. Seis recibieron el cartel y seis siguieron igual. Durante dos semanas **antes** de empezar, todas contaron las preguntas. Esa es la línea de base.',
        'Al mes, las del cartel pasaron de 8 a 27 preguntas por semana. Subieron 19. Las otras pasaron de 9 a 13. Subieron 4 sin cartel, quizá porque llegó la temporada de alergias. La cuenta justa es 19 menos 4: **quince preguntas más por semana que se le pueden atribuir al cartel**.',
        'Si hubiera mirado solo las seis del cartel, habría dicho diecinueve. Se ve mejor y no es cierto.',
        'Son doce droguerías y un mes. Alcanza para decidir si se imprime para otras cincuenta. No alcanza para decir que funciona en todo el país. Escríbelo así en el informe. Los jefes le creen más a quien pone el límite que a quien lo esconde.',
        'Claude ayudó a armar la tabla y a redactar el resumen. La resta la hizo el Excel, y Yuliana la comprobó con lápiz. **Las cuentas van en la hoja de cálculo.** Ahí se ven y cualquiera las repite.',
        '¿Y si el resultado hubiera sido malo? También sirve. Si las preguntas suben igual con cartel y sin él, el cartel no hizo nada y te ahorraste imprimir otros cincuenta. Escribe por qué crees que pasó y qué probarías distinto. Un equipo que cuenta lo que no funcionó aprende el doble de rápido.',
      ],
    },
    {
      titulo: 'Una página de reglas',
      parrafos: [
        'En la última reunión, Jhon preguntó algo muy sencillo: «¿Y yo puedo hacer esto con mi cuenta personal?». Nadie supo qué decirle. Esa tarde escribieron la política.',
        'Cabe en una página y tiene seis respuestas. **Para qué** la usamos. **Con qué** herramienta y qué cuenta. **Qué no entra**: datos personales, precios reservados, planes sin publicar. **Quién revisa** cada tipo de pieza. **Dónde queda** el registro. **A quién avisar** si algo sale mal.',
        'Sobre los datos, la Superintendencia de Industria y Comercio pide pensar los riesgos antes de usar inteligencia artificial y demostrar qué se hizo para cuidarlos [5]. La página de reglas, la lista de lo que no entra y el registro son tu manera de demostrarlo.',
        'Léela cada seis meses. Las herramientas cambian, las normas también, y la gente del equipo.',
        '¿Y los comentarios nuevos? Entraron treinta y uno el primer mes. Ya no decían «vivo con gripa». Decían: *«Mi hija tiene lo mismo, ¿a ella qué le doy?»*. Yuliana abrió una hoja en blanco, le puso el número uno y sonrió. **Ahí estaba la siguiente campaña.**',
      ],
    },
    {
      titulo: 'Cinco consejos para seguir solo',
      parrafos: [
        '**Uno: pide el plan y después recórtalo.** «Propón un plan de diez días para esta campaña, con responsable y punto de parada. Marca lo que podría quitar si solo tengo cinco». Ver qué sobra enseña más que ver qué falta.',
        '**Dos: haz una reunión de malas noticias.** Antes de salir, pide: «Es dentro de un mes y la campaña fracasó. Escribe cinco razones creíbles». Escoge las dos que más te asusten y pon a alguien a cuidarlas.',
        '**Tres: que te ayude a leer tus números.** Sube la tabla sin nombres y pregunta: «¿Qué otra cosa, aparte del cartel, podría explicar este cambio?». La temporada de alergias salió de ahí.',
        '**Cuatro: guarda lo que aprendiste el mismo día.** «Con estas notas, escribe media página: qué repetir, qué no y qué probar». Súbela al proyecto. La próxima campaña empieza con esa memoria.',
        '**Cinco: enseña a alguien.** Siéntate con una persona de tu equipo y hagan juntos la primera clase. Vas a notar qué entiendes de verdad. Y tu equipo deja de depender de la única que sabe.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Diez días hábiles, con tres paradas',
      alt: 'Plan de diez días: preparar, escuchar, respaldar, producir, revisar, preparar la medición y salir, con tres puntos donde se espera una aprobación.',
      hitos: [
        { cuando: 'Días 1 y 2', titulo: 'Preparar', texto: 'Proyecto, instrucciones, ficha, leyendas y comentarios sin nombres.' },
        { cuando: 'Día 3', titulo: 'Escuchar', texto: 'Clasificar, comprobar y escribir el hallazgo. Parada 1: Mireya lo aprueba.', tono: 'alerta' },
        { cuando: 'Día 4', titulo: 'Respaldar', texto: 'Ficha de evidencia. Parada 2: la doctora Ledesma dice qué se puede decir.', tono: 'alerta' },
        { cuando: 'Días 5 y 6', titulo: 'Producir', texto: 'Cuatro piezas, dos vueltas y prueba de los tres segundos.' },
        { cuando: 'Días 7 y 8', titulo: 'Revisar', texto: 'Tres miradas y comunicación al Invima. Parada 3: dos firmas.', tono: 'alto' },
        { cuando: 'Día 9', titulo: 'Preparar la medición', texto: 'Doce droguerías, hojas de conteo y línea de base completa.' },
        { cuando: 'Día 10', titulo: 'Salir', texto: 'Solo lo que tenga firmas y, si es publicidad, su número.', tono: 'bien' },
      ],
      nota: 'Plan inventado para el caso. La línea de base se empezó a contar dos semanas antes.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Quién hace qué',
      alt: 'Seis tareas con lo que hace la IA, lo que hace una persona y quién firma. En todas hay una persona responsable.',
      columnas: ['Tarea', 'La IA', 'La persona', 'Responde'],
      filas: [
        ['Comentarios', 'Clasifica y marca dudas', 'Comprueba una muestra y lee las dudas', 'Yuliana'],
        ['Hallazgo', 'Propone tres frases', 'Escoge una y le pone su límite', 'Mireya'],
        ['Evidencia', 'Llena la ficha con citas', 'Lee el artículo y une los números', 'Dra. Ledesma'],
        ['Piezas', 'Escribe borradores', 'Edita y prueba con cinco personas', 'Yuliana'],
        ['Revisión', 'Primera pasada', 'Lee la pieza completa y decide', 'Saúl y Dra. Ledesma'],
        ['Resultados', 'Redacta el resumen', 'Hace las cuentas en Excel', 'Yuliana'],
      ],
      nota: 'Nombres del caso. En tu plan pon nombres de verdad, no áreas.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Preguntas de «¿gripa o alergia?» por semana',
      alt: 'Con cartel pasaron de 8 a 27 preguntas por semana; sin cartel, de 9 a 13. La diferencia atribuible es 15.',
      eje: 'Preguntas por semana, promedio por droguería',
      barras: [
        { etiqueta: 'Con cartel, antes', valor: 8, rotulo: '8', tono: 'neutro' },
        { etiqueta: 'Con cartel, después', valor: 27, rotulo: '27', tono: 'bien' },
        { etiqueta: 'Sin cartel, antes', valor: 9, rotulo: '9', tono: 'neutro' },
        { etiqueta: 'Sin cartel, después', valor: 13, rotulo: '13', tono: 'alerta' },
      ],
      nota: '27 − 8 = 19. 13 − 9 = 4. Y 19 − 4 = 15 preguntas más por semana. Seis droguerías en cada grupo.',
      fuente: 'datos inventados para el caso.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'La pregunta que bota las métricas de adorno',
      texto: '**«Si este número fuera la mitad, ¿qué haría distinto?»**. Si no tienes respuesta, no lo pongas en la primera lámina.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'La doctora Ledesma está enferma y no ha aprobado la evidencia. ¿Qué haces con las piezas?',
      opciones: [
        { texto: 'Avanzo con los diseños para no perder tiempo.', correcta: false, retro: 'Si cambia la frase, botas los diseños. Y todos van a querer defender lo ya hecho.' },
        { texto: 'Busco a quien esté autorizado para reemplazarla.', correcta: true, retro: 'Un punto de parada necesita un reemplazo con nombre. Ponlo en el plan desde el primer día.' },
        { texto: 'Le pido a la IA que apruebe la evidencia.', correcta: false, retro: 'Ella llenó la ficha. No puede ser también quien la firma.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Con cartel: de 10 a 30. Sin cartel: de 10 a 18. ¿Cuánto le atribuyes al cartel?',
      opciones: [
        { texto: '20 preguntas más.', correcta: false, retro: 'Es lo que subió en total. Le falta restar lo que subió sin cartel.' },
        { texto: '12 preguntas más.', correcta: true, retro: '20 menos 8. Es menos vistoso, y es lo que puedes defender.' },
        { texto: '30 preguntas.', correcta: false, retro: 'Ese es el punto de llegada. Diez ya estaban antes de empezar.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Vuelve al paciente', texto: 'Una campaña funciona si a alguien le va mejor. Mira cómo termina este caso y qué habría ayudado antes.', boton: 'Abrir el caso', ruta: '/casos-clinicos/rinitis-alergica' },
    { titulo: 'Comprueba lo que te llevas', texto: 'Antes de presentar tu campaña, mide tus bases regulatorias. Es la parte que la inteligencia artificial no firma por ti.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'El informe de una página',
    enunciado: 'Mireya pide «una sola página para la gerencia». Yuliana tiene doce tablas. ¿Cómo la arma?',
    pasos: [
      { titulo: 'Empieza por la decisión', accion: '«Proponemos llevar el cartel a cincuenta droguerías más».', porque: 'Quien lee quiere saber qué se le pide. Lo demás es para convencerse.' },
      { titulo: 'Un número con su comparación', accion: '«Quince preguntas más por semana que en las droguerías sin cartel».', porque: 'Un número solo no dice si es mucho.' },
      { titulo: 'Lo que cuidamos', accion: '«Nueve personas remitidas al médico y dos avisos a farmacovigilancia, enviados el mismo día».', porque: 'Muestra que la campaña no solo vende.' },
      { titulo: 'El límite', accion: '«Doce droguerías, un mes, temporada de alergias».', porque: 'Lo va a preguntar alguien. Mejor si lo dices tú.' },
      { titulo: 'Lo que sigue', accion: '«Decidir antes del viernes. Costo: el de imprimir cincuenta carteles».', porque: 'Una página sin fecha se archiva.' },
    ],
    conclusion: 'Cinco frases. Claude redactó la primera versión y Yuliana cambió el orden: la decisión estaba al final.',
  },
  practica: {
    titulo: 'Tu campaña', objetivo: [1, 2, 3, 4],
    enunciado: 'Escoge un producto de venta libre, un cosmético o un servicio de tu farmacia. Arma tu campaña de diez días con lo que hiciste en las siete clases. Si no tienes producto propio, usa la ficha de Laboratorios Caracolí.',
    preguntas: [
      '¿Cuál es tu hallazgo y con cuántos comentarios lo sustentas?',
      '¿Cuál es tu idea central y qué la respalda?',
      '¿Quiénes firman en cada punto de parada?',
      '¿Qué dos indicadores vas a contar y contra qué los comparas?',
    ],
    pistas: [
      'Lo que hacen, por qué y qué podemos cambiar.',
      'Si no encuentras respaldo, cambia la frase.',
      'Nombre, apellido y un reemplazo.',
      'Uno que se parezca a lo que quieres cambiar y otro que cuide.',
    ],
    solucion: [
      'No hay una respuesta única. Compara tu plan con esta lista. **Hallazgo:** una frase, con el número de comentarios, el canal y las fechas.',
      '**Idea:** cabe en un cartel y tiene al lado la frase de la ficha o la referencia que la sostiene, con el DOI abierto.',
      '**Piezas:** al menos dos, una educativa y una publicitaria, sin mezclar.',
      '**Paradas:** tres, con nombre y reemplazo. **Registro:** versión, firmas y fechas.',
      '**Medición:** línea de base de dos semanas, lugares con campaña y lugares sin ella.',
      'Si te faltan dos o más, todavía no es una campaña. Es un buen borrador, y ya sabes qué sigue.',
    ],
  },
  caso: {
    titulo: 'El día 10', objetivo: [1, 2],
    contexto: 'Es el día 10. La historia educativa tiene sus dos firmas. El cartel también, pero no ha llegado su número de identificación. El correo a droguerías nombra el producto y nadie recuerda si se comunicó al Invima. Mireya pregunta: «¿Salimos hoy o no?».',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Salir con todo: dos de tres están firmadas.', correcta: false, retro: 'Las firmas no reemplazan el trámite. Dos piezas saldrían incumpliendo.' },
      { texto: 'Esperar a que todo esté completo.', correcta: false, retro: 'Es seguro, y pierdes días que ya te ganaste. La educativa puede empezar hoy.' },
      { texto: 'Salir con la historia; cartel y correo esperan.', correcta: true, retro: 'Sale lo que está listo. Saúl confirma hoy el trámite del correo y el registro dice qué falta. Así se cumple el día 10 sin saltarse nada.' },
      { texto: 'Quitarle el nombre del producto al cartel y sacarlo.', correcta: false, retro: 'Es otra pieza y otra versión. Tendría que pasar de nuevo por las tres miradas.' },
    ],
  },
  errores: [
    { error: 'Ganar tiempo quitando revisiones.', correccion: 'Gánalo en los borradores. Las paradas son lo último que se toca.' },
    { error: 'Empezar a contar el día del lanzamiento.', correccion: 'Cuenta desde dos semanas antes. Sin línea de base no hay comparación.' },
    { error: 'Pedirle a la IA las cuentas finales y copiarlas.', correccion: 'Haz las operaciones en Excel. Que la IA te ayude a explicarlas.' },
    { error: 'Prohibir la IA o permitirlo todo.', correccion: 'Una página de reglas claras sirve más que cualquiera de los dos extremos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿De dónde salió el tiempo para pasar de tres semanas a diez días?', respuesta: 'De no escribir desde cero, no ordenar a mano y no esperar versiones. No se quitó ninguna revisión.' },
    { objetivo: 2, pregunta: '¿Cuáles fueron los tres puntos de parada?', respuesta: 'Después del hallazgo, después de la evidencia y antes de publicar.' },
    { objetivo: 3, pregunta: '¿Por qué se restan las droguerías sin cartel?', respuesta: 'Porque ahí también subieron las preguntas, por otras razones. Esa parte no es del cartel.' },
    { objetivo: 3, pregunta: '¿Para qué sirve el segundo indicador?', respuesta: 'Para cuidar: cuántas remisiones y cuántos avisos a farmacovigilancia hubo.' },
    { objetivo: 4, pregunta: 'Nombra las seis respuestas de la política de uso.', respuesta: 'Para qué, con qué, qué no entra, quién revisa, dónde queda y a quién avisar.' },
  ],
  resumen: [
    'Diez días alcanzan si el tiempo se gana **en los borradores y no en las revisiones**.',
    'Tres paradas con **nombre y reemplazo**: hallazgo, evidencia y publicación.',
    'Sale **lo que está listo**. La publicidad espera su número de identificación [2].',
    'Mide dos cosas y compáralas con **lugares sin campaña**.',
    'Deja **una página de reglas**. Y vuelve a escuchar: ahí empieza la siguiente.',
  ],
  referencias: [LIUCOMENTARIOS, RES1896, OMSLMM, CHEW, SIC002],
  keywords: ['campaña farmacéutica con inteligencia artificial', 'plan de campaña de diez días', 'indicadores de marketing farmacéutico', 'política de uso de IA en la empresa', 'medir una campaña en droguerías', 'proyecto final marketing'],
};
