/**
 * Unidad 4, clase 22. Seguimiento en EPOC, triple terapia y retiro del corticoide.
 *
 * Fuentes: GOLD 2026 según Agustí y otros y Cazzola y otros, leídos completos.
 * De IMPACT, ETHOS, la revisión Cochrane de triple terapia, la de neumonía, WISDOM,
 * su análisis por eosinófilos, SUNSET, la guía europea de retiro y el estudio
 * iCODEC se leyó el resumen de PubMed. GINA 2026, en su resumen ejecutivo.
 *
 * Cálculos propios: 1,21 menos 0,91 en IMPACT y 3,3 % menos 1,9 % en la revisión
 * Cochrane, llevados a cien personas. Son estudios distintos y la clase lo dice.
 * La línea de tiempo del retiro es una propuesta de seguimiento, no una pauta
 * probada: WISDOM bajó en tres pasos y SUNSET lo hizo de una vez.
 *
 * El caso de Caicedo y Rentería y los demás son ficticios.
 */
import { CAZZOLA, AGUSTI, IMPACT, ETHOS, VANGEFFEN, KEW, ERS20, WISDOM, WATZ, SUNSET, GINA, ICODEC } from './fuentes.mjs';

export default {
  titulo: 'Seguimiento en EPOC: triple terapia, eosinófilos y retiro del corticoide inhalado',
  estiloCitas: 'vancouver',
  duracion: '21 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Ya sabes con qué se empieza. Hoy viene lo difícil: qué hacer cuando la persona vuelve. A unas les falta un corticoide inhalado y a otras les sobra. Vas a distinguirlas con tres pistas: el problema que persiste, las crisis del último año y los eosinófilos.',
  },
  objetivo: 'Al terminar vas a poder orientar el seguimiento de una persona con EPOC, reconocer a quién le sirve la triple terapia y proponer con seguridad la revisión de un corticoide que ya no se justifica.',
  gancho: {
    titulo: 'Dos primos y una marimba',
    texto: 'Caicedo construye marimbas de chonta en Guapi. Afina cada tabla quitando una viruta y golpeando otra vez. «Si uno rebaja de más, la nota no vuelve», explica. Tiene sesenta y siete años, EPOC y cinco de usar salmeterol con fluticasona. Lleva dos años sin crisis, pero hace catorce meses tuvo neumonía. Su primo Rentería usa dos broncodilatadores y este año ya va por la segunda tanda de prednisona. Quieren saber quién de los dos está mal formulado. La respuesta es incómoda: puede que los dos.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica revisa un organizador de pastillas junto a un hombre mayor de gafas, los dos sentados a la mesa.',
      pie: 'El seguimiento se hace sentado y sin afán. Aquí se descubre si el inhalador falla, si se usa mal o si nunca se usó.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/defensas-del-bronquio-en-epoc.webp', ancho: 1400, alto: 1135,
      credito: { fuente: 'Di Stefano A, Dossena F, Gnemmi I, et al. Respir Res. 2022;23:200, figura 2', url: 'https://doi.org/10.1186/s12931-022-02125-3', licencia: 'CC BY 4.0' },
      alt: 'Cuatro cortes de bronquio al microscopio con zonas teñidas de café, más intensas en los dos de la izquierda que en los de la derecha.',
      pie: 'Bronquios de dos personas con EPOC. A la izquierda, alguien cuya función pulmonar se mantuvo; a la derecha, alguien que la perdió rápido. Lo café son defensas propias de la mucosa, y a la derecha hay menos. La EPOC no inflama igual a todos. El estudio no probó que un inhalador cambie esto.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/neumonia-por-hongo-en-mujer-con-epoc.webp', ancho: 800, alto: 821,
      credito: { fuente: 'Teixeira da Silva F, Romano M, Esteves A, et al. Cureus. 2020;12(9):e10238, figura 1', url: 'https://doi.org/10.7759/cureus.10238', licencia: 'CC BY 3.0' },
      alt: 'Radiografía de tórax de frente con una mancha blanca extensa en la parte alta del pulmón derecho.',
      pie: 'Una mujer de ochenta y dos años con EPOC y falla cardiaca. La mancha es una neumonía por el hongo Aspergillus. Un mes antes había recibido catorce días de corticoide sistémico, no inhalado. Un solo caso no prueba la causa. Recuerda que el corticoide de la EPOC, por cualquier vía, pide vigilancia.',
    },
  ],
  activacion: [
    { pregunta: 'Rentería sigue teniendo crisis con dos broncodilatadores. ¿Qué tendrías que saber antes de pensar en un corticoide?', respuesta: 'Si lo usa todos los días y bien, y cuántos eosinófilos tiene. Una parte de los «fracasos» son errores de técnica o dosis que nunca se aplicaron.' },
    { pregunta: 'Si a Caicedo le va bien, ¿para qué tocarle el inhalador?', respuesta: 'Porque quizá le va bien por el broncodilatador, y el corticoide solo le está sumando riesgo de neumonía. Eso se revisa; no se da por hecho.' },
  ],
  objetivos: [
    'Separar, en el seguimiento, el problema del ahogo del problema de las crisis.',
    'Reconocer cuándo la triple terapia tiene un beneficio esperable y cuánto cuesta en neumonías.',
    'Interpretar los eosinófilos como una pista gradual, no como un interruptor.',
    'Identificar a quién se le puede retirar el corticoide inhalado, a quién no, y con qué se queda.',
    'Acompañar un retiro: qué se vigila, cuándo y qué señales obligan a volver.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Triple terapia inhalada', definicion: 'Un LABA, un LAMA y un corticoide inhalado. Puede venir en un solo dispositivo o repartida en dos.' },
    { icono: 'Microscope', termino: 'Eosinófilos altos', definicion: 'Trescientos o más por microlitro de sangre. En ese rango la respuesta al corticoide inhalado es más probable [1].' },
    { icono: 'BadgeCheck', termino: 'Retiro del corticoide inhalado', definicion: 'Dejar el corticoide y mantener los broncodilatadores de acción larga. Es una decisión médica con seguimiento, no un olvido.' },
    { icono: 'Archive', termino: 'Tratamiento heredado', definicion: 'El que alguien recibe desde hace años sin que nadie haya vuelto a preguntar por qué. En la EPOC suele ser corticoide con LABA.' },
  ],
  mapa: {
    centro: 'Seguimiento de la EPOC',
    ramas: [
      { titulo: 'Antes de mover', icono: 'Eye', nodos: ['Técnica', 'Adherencia', 'Diagnóstico'] },
      { titulo: 'Persiste el ahogo', icono: 'Wind', nodos: ['Cambiar dispositivo', 'Rehabilitación', 'Buscar otra causa'] },
      { titulo: 'Persisten las crisis', icono: 'Flame', nodos: ['Dos broncodilatadores bien usados', 'Triple según eosinófilos'] },
      { titulo: 'El precio', icono: 'Scale', nodos: ['Neumonía', 'Candidiasis y ronquera'] },
      { titulo: 'Retirar', icono: 'RefreshCw', nodos: ['Sin crisis', 'Menos de 300 eosinófilos', 'Sin asma', 'Quedan los broncodilatadores'] },
      { titulo: 'No retirar', icono: 'Lock', nodos: ['Asma', '300 eosinófilos o más', 'Crisis reciente'] },
    ],
  },
  secciones: [
    {
      titulo: 'Golpear la tabla antes de rebajarla',
      parrafos: [
        'Un constructor de marimbas no corta de memoria. Golpea, escucha y decide. El seguimiento de la EPOC funciona igual, y casi siempre se salta el primer paso. La persona dice «sigo mal» y alguien agrega un medicamento.',
        'GOLD pide lo contrario. Antes de escalar se revisan la técnica y la adherencia, en cada visita [2]. Buena parte de los tratamientos que «no funcionan» funcionarían si llegaran al pulmón.',
        'Después haz una pregunta que ordena todo: ¿qué es lo que persiste? Puede ser el ahogo de cada día. Pueden ser las crisis. Suenan parecido, pero llevan a caminos distintos. El ahogo se trata con aire y movimiento. Las crisis, a veces, con un antiinflamatorio.',
      ],
    },
    {
      titulo: 'Si lo que sigue es el ahogo',
      parrafos: [
        'A quien usa un solo broncodilatador se le puede pasar a dos. Hasta ahí es sencillo. El error llega después, cuando ya tiene los dos y todavía se ahoga. La tentación es sumar un corticoide.',
        'GOLD advierte contra esa escalada automática. Si el ahogo sigue con dos broncodilatadores, se revisa el dispositivo, se corrige la técnica, se ofrece rehabilitación y se buscan otras causas [1].',
        'Las otras causas no son un detalle. El corazón que falla, la anemia, la ansiedad y el peso de más también ahogan. Ninguna mejora con un inhalador. Desde el mostrador puedes notar pistas: tobillos hinchados, palpitaciones, ahogo al acostarse. Eso no se escala; se remite.',
      ],
    },
    {
      titulo: 'Si lo que sigue son las crisis',
      parrafos: [
        'Aquí sí entra el corticoide. A quien se exacerba con dos broncodilatadores bien usados, GOLD le propone pasar a la triple, sobre todo con eosinófilos altos [1].',
        'Un ensayo comparó las tres opciones en 10 355 personas durante un año. Con la triple hubo 0,91 episodios por persona. Con corticoide y LABA, 1,07. Con los dos broncodilatadores, 1,21 [3]. Otro ensayo con 8509 personas y otros medicamentos dio el mismo orden [4].',
        'Ahora la letra pequeña. Más del 70 % de quienes entraron a esos estudios ya venían usando corticoide. A los que les tocó la pareja de broncodilatadores se lo quitaron el primer día [1]. Una parte de la ventaja de la triple podría ser, en realidad, el daño de ese retiro brusco.',
        '¿Y los eosinófilos? Son una perilla, no un interruptor. Por debajo de cien se espera poco del corticoide. Por encima de trescientos, bastante. En el medio hay una zona gris, donde pesan el número y la gravedad de las crisis. Una revisión que reunió los grandes ensayos encontró esa misma pendiente. Con eosinófilos altos, la triple redujo las crisis cerca de un tercio frente a dos broncodilatadores. Con eosinófilos bajos, apenas un 13 % [5].',
        'Pide que el conteo se haga lejos de una crisis y de una tanda de prednisona. El corticoide por boca hace caer los eosinófilos y te deja un número engañoso.',
        'Queda un asunto de mostrador. La triple puede venir en un solo dispositivo o armarse con dos. Si son dos, revisa que no se repita una familia y que la persona sepa usar ambos, porque a veces piden maniobras opuestas. Si la triple llega nueva y en casa queda la pareja anterior, alguien va a terminar usando las dos.',
      ],
    },
    {
      titulo: 'Lo que se paga por el corticoide',
      parrafos: [
        'El corticoide inhalado baja las defensas del bronquio justo donde la EPOC ya las tenía bajas. El precio más serio es la neumonía. En aquella revisión, las neumonías graves pasaron de 1,9 % con dos broncodilatadores a 3,3 % con la triple [5].',
        'El riesgo sube con la dosis [1]. También podría depender de la molécula: una revisión más antigua vio más neumonías con fluticasona que con budesonida. Pero ningún ensayo las había enfrentado directamente, y no hubo diferencia en las más graves [6]. Es una pista, no una sentencia.',
        'No es motivo para tenerle miedo. En la misma revisión hubo menos muertes con la triple, aunque con certeza baja [5]. La cuenta sale a favor en quien se exacerba y tiene eosinófilos altos. Sale en contra en quien no se exacerba. El medicamento es el mismo; cambia la persona.',
        'Al que lo recibe enséñale tres cosas. Enjuagarse y escupir después de cada dosis. Consultar si hay fiebre, dolor al respirar o flema nueva. Y no suspenderlo solo cuando se sienta bien.',
      ],
    },
    {
      titulo: 'Quitar una viruta: el retiro',
      parrafos: [
        '¿Se puede retirar? Sí, en la persona correcta. La guía europea lo sugiere cuando no hay crisis frecuentes. Dice que no, con fuerza, si hay 300 eosinófilos o más. Y exige dejar uno o dos broncodilatadores de acción larga [7]. GOLD 2026 va en la misma línea y pide no hacerlo tras una crisis o una hospitalización reciente [1].',
        '¿Qué pasó en los ensayos? En uno, 2485 personas con EPOC grave dejaron la fluticasona en tres pasos, a lo largo de doce semanas. No tuvieron más crisis que quienes siguieron con ella. Sí perdieron unos 40 mililitros de función pulmonar [8].',
        'Cuando miraron dentro del grupo apareció la excepción. Con 300 eosinófilos o más, retirar el corticoide sí trajo más crisis [9]. Otro ensayo lo quitó de un día para otro en 1053 personas sin crisis frecuentes. El resultado fue el mismo: sin diferencia en general, y peor con eosinófilos altos [10].',
        'La marimba sirve otra vez. Rebajar una tabla que ya suena bien es un riesgo que solo se toma con motivo. Pero aquí la tabla sí se puede reponer: si las crisis vuelven, el corticoide vuelve.',
        '¿Y si alguien heredó el corticoide con un LABA y además tiene crisis? Ahí no se retira: se completa. Con cien eosinófilos o más, GOLD propone subir a la triple. Con menos de cien, prefiere en general pasar a los dos broncodilatadores. Pero aclara que ese número solo no basta para negar el corticoide. En alguien con crisis graves y repetidas, todavía puede valer la pena [1].',
        'Con asma no hay nada que discutir. El corticoide inhalado se queda, aunque haya cero crisis y pocos eosinófilos [11].',
      ],
    },
    {
      titulo: 'Quién de los dos estaba mal formulado',
      parrafos: [
        'Caicedo lleva cinco años con un tratamiento heredado. No tiene asma, no se exacerba, tuvo una neumonía y sus eosinófilos están en 70 y 90. GOLD propone revisar justo a personas como él y considerar el paso a LABA con LAMA [1]. Eso le cuentas al médico, y él decide el cambio. No le quitaron el tratamiento. Le cambiaron el corticoide por un segundo broncodilatador.',
        'Rentería hace el camino inverso. Le revisas la técnica y es buena. Los retiros están completos. Sus eosinófilos son 380 y 410. Con dos crisis en el año, es candidato claro a la triple.',
        'Los dos salen de Guapi con una fórmula nueva, y ninguna es «más fuerte» que la otra. Casos como el de Caicedo abundan. En China revisaron 33 243 historias de consultas de atención farmacéutica. Tres de cada cuatro pacientes usaban corticoide inhalado, y a la mayoría se le podía plantear el retiro [12]. En Colombia no encontramos un estudio igual. Es una buena pregunta para tu propio servicio.',
        'Fíjate en lo que hiciste con los dos. No escogiste por la edad, ni por la marca, ni por cuál se veía más enfermo. Golpeaste la tabla, escuchaste y mostraste el sonido a quien tiene la herramienta.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 2, titulo: '¿Qué es lo que persiste?',
      alt: 'Árbol de decisiones: primero técnica y adherencia, luego si persiste el ahogo o las crisis, y por último el nivel de eosinófilos.',
      preguntas: [
        { pregunta: '¿Usa el inhalador todos los días y con buena técnica?', respuestas: [
          { cuando: 'No', hacer: 'Corrige eso y revisa otra vez en pocas semanas. Todavía no se escala.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Pregunta qué persiste.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Persiste el ahogo o persisten las crisis?', respuestas: [
          { cuando: 'Solo el ahogo', hacer: 'Dos broncodilatadores, dispositivo adecuado, rehabilitación y búsqueda de otras causas. Sin corticoide.', tono: 'normal' },
          { cuando: 'Las crisis', hacer: 'Mira los eosinófilos.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Cuántos eosinófilos tiene, con dos broncodilatadores?', respuestas: [
          { cuando: '300 o más', hacer: 'Triple terapia: es donde más se espera de ella.', tono: 'alto' },
          { cuando: 'Entre 100 y 299', hacer: 'Se discute según el número y la gravedad de las crisis.', tono: 'alerta' },
          { cuando: 'Menos de 100', hacer: 'Poco beneficio esperado. El especialista considera otras opciones.', tono: 'normal' },
        ] },
      ],
      nota: 'La decisión de escalar es médica. Elaboración propia a partir de GOLD 2026 [1,2].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Episodios por persona al año en el ensayo IMPACT',
      alt: 'Tres barras: 0,91 episodios con la triple, 1,07 con corticoide y LABA y 1,21 con LAMA y LABA.',
      eje: 'Episodios moderados o graves por persona y por año',
      barras: [
        { etiqueta: 'Triple terapia', valor: 0.91, rotulo: '0,91', tono: 'bien' },
        { etiqueta: 'Corticoide con LABA', valor: 1.07, rotulo: '1,07', tono: 'alerta' },
        { etiqueta: 'LAMA con LABA', valor: 1.21, rotulo: '1,21', tono: 'alto' },
      ],
      nota: 'Participaron personas con síntomas y con crisis previas. No representan a quien nunca se exacerba. Lo financió el fabricante.',
      fuente: 'Ensayo IMPACT, 2018 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: '¿Se puede plantear el retiro?',
      alt: 'Tabla con cinco datos del paciente, lo que favorece el retiro del corticoide y lo que lo frena.',
      columnas: ['Qué miras', 'A favor de retirar', 'En contra'],
      filas: [
        ['Crisis del último año', 'Ninguna', 'Dos o más, o una hospitalización reciente'],
        ['Eosinófilos, en dos mediciones', 'Menos de 100', '300 o más'],
        ['Asma, ahora o en la infancia', 'Descartada', 'Presente o dudosa'],
        ['Daños del corticoide', 'Neumonía, candidiasis que vuelve', 'Ninguno'],
        ['Broncodilatadores', 'Quedan uno o dos de acción larga', 'Quedaría sin tratamiento de base'],
      ],
      nota: 'Entre 100 y 299 eosinófilos se decide caso por caso.',
      fuente: 'Guía europea de 2020 y GOLD 2026 según Cazzola y otros [1,7].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'Cómo acompañar el cambio',
      alt: 'Cinco momentos del retiro: antes, el día del cambio, primer mes, tres meses y un año, con la tarea de cada uno.',
      hitos: [
        { cuando: 'Antes', titulo: 'Punto de partida', texto: 'Anota síntomas, uso del rescate, crisis del año y eosinófilos.', tono: 'normal' },
        { cuando: 'Día del cambio', titulo: 'Un inhalador sale y otro entra', texto: 'Retira de la casa el anterior para que no queden dos LABA. Revisa la técnica del nuevo.', tono: 'alerta' },
        { cuando: 'Primer mes', titulo: 'Primera llamada', texto: 'Pregunta por ahogo, flema y rescate. Que respire igual es buena noticia.', tono: 'normal' },
        { cuando: 'Tres meses', titulo: 'Control médico', texto: 'Se compara con el punto de partida y, si se puede, se repite la espirometría.', tono: 'normal' },
        { cuando: 'Un año', titulo: 'Balance', texto: 'Si hubo crisis, el médico decide si el corticoide vuelve.', tono: 'bien' },
      ],
      nota: 'Propuesta nuestra. Los ensayos lo retiraron por pasos o de una vez, y no hay un calendario único probado [8,10].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', dato: '1,9 % y 3,3 %',
      titulo: 'Neumonías graves, sin corticoide y con él',
      texto: 'Son unas catorce más por cada mil personas. Vale la pena si se evitan crisis. No vale la pena si no las había.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una señora usa bien sus dos broncodilatadores. No ha tenido crisis, pero sigue ahogada al barrer. ¿Qué camino sigue?',
      opciones: [
        { texto: 'Agregarle un corticoide inhalado para completar la triple terapia.', correcta: false, retro: 'No tiene crisis. El corticoide le sumaría riesgo de neumonía sin resolver el ahogo.' },
        { texto: 'Rehabilitación y búsqueda de otras causas, empezando por el corazón.', correcta: true, retro: 'Es lo que propone GOLD cuando persiste el ahogo con dos broncodilatadores.' },
        { texto: 'Duplicar la dosis de los dos broncodilatadores que ya recibe.', correcta: false, retro: 'Más dosis trae temblor, palpitaciones o retención de orina, y poco aire de más.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [2, 3],
      pregunta: '¿En cuál de estas personas la triple terapia tiene más sentido?',
      opciones: [
        { texto: 'Dos crisis este año y eosinófilos de 420, con buena técnica.', correcta: true, retro: 'Reúne las tres condiciones: crisis, eosinófilos altos y un tratamiento bien usado que no alcanzó.' },
        { texto: 'Ninguna crisis, eosinófilos de 80 y una neumonía el año pasado.', correcta: false, retro: 'Es el retrato de alguien a quien el corticoide le puede hacer más daño que bien.' },
        { texto: 'Dos crisis este año y tres meses sin reclamar el inhalador.', correcta: false, retro: 'Primero hay que averiguar por qué no lo reclama. No se escala lo que no se usa.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Don Quiñones usa triple terapia, no se exacerba hace tres años y tiene eosinófilos de 350. El médico pregunta si le retira el corticoide. ¿Qué dice la evidencia?',
      opciones: [
        { texto: 'Que se puede, porque lleva tres años sin crisis.', correcta: false, retro: 'Con 300 eosinófilos o más, retirarlo se acompañó de más crisis, aun en personas estables.' },
        { texto: 'Que se puede si se baja en tres pasos durante doce semanas.', correcta: false, retro: 'Bajar despacio no borró el riesgo en quienes tenían eosinófilos altos.' },
        { texto: 'Que mejor no: con ese conteo, el retiro trajo más crisis.', correcta: true, retro: 'Así lo recomienda con fuerza la guía europea, y GOLD 2026 lo desaconseja.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa por qué la prednisona confunde el conteo', texto: 'Abre la ficha de la prednisona y busca sus efectos sobre la sangre. Te ayuda a leer un cuadro hemático tomado en plena crisis.', boton: 'Ver prednisona', ruta: '/vademecum/prednisona' },
    { titulo: 'Reconoce la neumonía a tiempo', texto: 'Es el daño que más importa vigilar con el corticoide inhalado. Practica con el caso y anota las tres primeras señales.', boton: 'Ir al caso de neumonía', ruta: '/casos-clinicos/neumonia-adquirida-en-la-comunidad' },
  ],
  ejemploResuelto: {
    titulo: 'Poner crisis y neumonías en la misma balanza',
    enunciado: 'Quieres explicar la triple terapia con números. Usas dos fuentes: IMPACT, con 1,21 crisis por persona al año con dos broncodilatadores y 0,91 con la triple [3]; y la revisión Cochrane, con neumonías graves en 1,9 % y 3,3 % [5].',
    pasos: [
      { titulo: 'Lleva las crisis a cien personas', accion: '1,21 por 100 son 121 crisis. 0,91 por 100 son 91. La diferencia es de 30 crisis menos al año.', porque: 'Los decimales por persona no dicen nada. Cien vecinos, sí.' },
      { titulo: 'Lleva las neumonías a cien personas', accion: '3,3 menos 1,9 da 1,4 neumonías graves más.', porque: 'Tienen que estar en la misma escala para compararse.' },
      { titulo: 'Compara', accion: '30 crisis menos frente a 1 o 2 neumonías graves más.', porque: 'En personas como las del ensayo, el balance favorece a la triple.' },
      { titulo: 'Cambia de persona', accion: 'Repite la cuenta con alguien que no se exacerba: cero crisis para evitar y el mismo riesgo de neumonía.', porque: 'El beneficio depende del riesgo de partida. El daño, mucho menos.' },
    ],
    conclusion: 'La cuenta mezcla dos estudios y no pretende ser exacta. Muestra por qué el mismo inhalador es una buena idea para Rentería y una mala para Caicedo.',
  },
  practica: {
    titulo: 'La bolsa de la lechera',
    objetivo: [4, 5],
    enunciado: 'Pachón vende leche en Garzón. Tiene setenta y tres años y EPOC. Usa budesonida con formoterol desde 2018. Nunca tuvo asma ni alergias. En tres años no ha necesitado corticoides ni antibióticos. Le han tratado cuatro veces una candidiasis de la boca. Sus eosinófilos: 110 y 60. El médico te escribe: «¿Qué opina de cambiarla a dos broncodilatadores?».',
    preguntas: [
      '¿Qué datos apoyan el cambio?',
      '¿Falta algún dato antes de decidir?',
      '¿Cómo la acompañas en el primer mes?',
    ],
    pistas: [
      'Repasa las cinco filas de la tabla de retiro.',
      'Mira qué pasa con el inhalador viejo cuando llega el nuevo.',
      'Piensa qué señal te haría llamar al médico antes de la cita.',
    ],
    solucion: [
      'La apoyan: tres años sin crisis, eosinófilos bajos en dos mediciones, sin asma y un daño repetido, la candidiasis. Quedaría con dos broncodilatadores de acción larga, como pide la guía europea [7].',
      'Falta ver su técnica. Una mala técnica y la falta de enjuague también explican la candidiasis. Y conviene saber cómo está su función pulmonar hoy, para tener con qué comparar.',
      'El día del cambio entregas el nuevo, retiras el anterior y practicas la técnica. La llamas a las dos o tres semanas. Si aparece más ahogo, flema de otro color o necesita el rescate a diario, avisas al médico sin esperar.',
      'Le dejas claro que no se le quitó el tratamiento y que el corticoide puede volver si hace falta.',
    ],
  },
  caso: {
    titulo: 'El retiro que llegó demasiado pronto',
    objetivo: [4, 5],
    contexto: 'Un bibliotecario de setenta años sale del hospital tras cinco días por una exacerbación. Usaba triple terapia. Tiene 260 eosinófilos, medidos en plena hospitalización y con prednisolona. En la fórmula de salida aparecen solo LABA y LAMA. Al lado, una nota: «Se suspende corticoide inhalado por riesgo de neumonía».',
    pregunta: '¿Qué le planteas a quien formuló?',
    opciones: [
      { texto: 'Que acaba de tener una crisis grave y que ese conteo no es confiable.', correcta: true, retro: 'Correcto. GOLD desaconseja el retiro tras una hospitalización, y la prednisolona baja los eosinófilos. El valor real puede ser más alto.' },
      { texto: 'Que está bien, porque 260 es menos que el corte de 300 eosinófilos.', correcta: false, retro: 'El número se tomó con prednisolona, que lo hace bajar. Además, la crisis reciente ya pesa en contra.' },
      { texto: 'Que mejor le deje solo el corticoide y suspenda un broncodilatador.', correcta: false, retro: 'Los broncodilatadores de acción larga son la base. El corticoide solo no trata la EPOC.' },
    ],
  },
  errores: [
    { error: 'Agregar corticoide porque la persona se sigue ahogando.', correccion: 'El corticoide se justifica por las crisis. Para el ahogo, revisa técnica, dispositivo, rehabilitación y otras causas [1].' },
    { error: 'Leer los eosinófilos de un cuadro hemático tomado en urgencias.', correccion: 'La crisis y la prednisolona cambian el valor. Se repite en fase estable.' },
    { error: 'Negar el corticoide a todo el que tenga menos de 100 eosinófilos.', correccion: 'GOLD aclara que ese número, solo, no basta para descartarlo. Cuentan también la frecuencia y la gravedad de las crisis [1].' },
    { error: 'Retirar el corticoide y no dejar nada en su lugar.', correccion: 'La guía europea pide mantener uno o dos broncodilatadores de acción larga [7].' },
    { error: 'Dejar en la casa el inhalador anterior.', correccion: 'Quedan dos LABA y la persona puede usar ambos. El cambio se cierra cuando el viejo sale del cajón.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos problemas hay que separar en el seguimiento?', respuesta: 'El ahogo de todos los días y las crisis. El primero se trabaja con broncodilatadores, rehabilitación y otras causas. El segundo puede necesitar un corticoide.' },
    { objetivo: 2, pregunta: '¿A quién le sirve más la triple terapia?', respuesta: 'A quien sigue teniendo crisis con dos broncodilatadores bien usados, sobre todo con 300 eosinófilos o más.' },
    { objetivo: 2, pregunta: '¿Cuál es su costo más serio?', respuesta: 'La neumonía. En una revisión, las graves pasaron de 1,9 % a 3,3 %.' },
    { objetivo: 3, pregunta: '¿Cuándo no te fías de un conteo de eosinófilos?', respuesta: 'Cuando se tomó durante una crisis, con corticoide sistémico o una sola vez.' },
    { objetivo: 4, pregunta: '¿A quién no se le retira el corticoide inhalado?', respuesta: 'A quien tiene asma, 300 eosinófilos o más, o una crisis u hospitalización reciente.' },
    { objetivo: 5, pregunta: '¿Qué vigilas en el primer mes después del retiro?', respuesta: 'Ahogo, flema, uso del rescate y que no quede en casa el inhalador anterior.' },
  ],
  resumen: [
    'Antes de agregar algo, comprueba que lo que hay se usa bien y a diario.',
    'El ahogo que persiste no pide corticoide. Las crisis que persisten, a veces sí.',
    'La triple terapia ayuda más mientras más altos estén los eosinófilos, y cobra su precio en neumonías.',
    'El corticoide se puede retirar en quien no se exacerba, no tiene asma y tiene eosinófilos bajos. Los broncodilatadores se quedan.',
    'Un retiro bien hecho tiene fecha, vigilancia y camino de regreso.',
  ],
  referencias: [CAZZOLA, AGUSTI, IMPACT, ETHOS, VANGEFFEN, KEW, ERS20, WISDOM, WATZ, SUNSET, GINA, ICODEC],
  keywords: ['triple terapia en EPOC', 'eosinófilos', 'retiro del corticoide inhalado', 'seguimiento de la EPOC', 'neumonía y corticoide inhalado', 'GOLD 2026'],
};
