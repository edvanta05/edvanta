/**
 * Unidad 2, clase 2. Revisión de piezas: afirmaciones, advertencias y
 * evidencia.
 *
 * Fuentes leídas completas: Resolución 1896 de 2023, artículos 3, 15, 17 y 18,
 * en la compilación jurídica del INVIMA; criterios éticos de la OMS de 1988,
 * en IRIS. Artículos leídos en el texto completo de PMC: Santiago, Bucher y
 * Nordmann, 2008, con su figura 1 y sus tablas 2 a 4; Zetterqvist y Mulinari,
 * 2013, con su figura 3; Mena, Sisa y Teran, 2022, con sus tablas 1 a 3.
 *
 * Restrepo, el antiácido y su pieza son ficticios.
 */
import { SANTIAGO, RES1896, ZETTERQVIST2013, MENA, OMS1988 } from './fuentes.mjs';

export default {
  titulo: 'Revisión de piezas: afirmaciones, advertencias y evidencia',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de esta unidad del Curso de Publicidad y Promoción Ética de Medicamentos. Ya conoces lo que un anuncio de venta libre debe decir y lo que no puede decir. Ahora vas a aprender a revisarlo como lo haría un equipo regulatorio. Pieza por pieza, frase por frase, con un registro de cada corrección.',
  },
  objetivo: 'Al terminar vas a poder revisar una pieza con una lista de verificación y documentar cada corrección.',
  gancho: {
    titulo: 'Una pieza para el viernes',
    texto: 'Restrepo es analista regulatoria en una agencia de Medellín. El jueves en la tarde le llega una pieza para redes de un antiácido de venta libre. Dice «Alivio en minutos, clínicamente comprobado», muestra a un hombre comiendo picante a medianoche y cita un estudio al pie. El cliente quiere publicarla el viernes. ¿Por dónde empieza Restrepo, y cómo deja constancia de lo que encuentre?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/afirmaciones-de-anuncios-contrastadas-con-sus-estudios.webp', ancho: 600, alto: 756,
      credito: { fuente: 'Santiago MG, Bucher HC, Nordmann AJ. BMC Med Inform Decis Mak. 2008;8:61, figura 1', url: 'https://doi.org/10.1186/1472-6947-8-61', licencia: 'CC BY 2.0' },
      alt: 'Diagrama de flujo en inglés que parte de 2.068 anuncios de medicamentos en revistas médicas suizas y termina en 78 comparaciones entre una afirmación publicitaria y el estudio que la respalda.',
      pie: 'Así se revisa una afirmación con método. De 2.068 anuncios en seis revistas médicas suizas, los autores se quedaron con los de analgésicos, psicofármacos y medicamentos digestivos que citaban estudios. Al final contrastaron 78 pares de afirmación y estudio, uno por uno. La palabra claims significa afirmaciones; references, referencias [1].',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/demora-en-sancionar-anuncios-enganosos-en-suecia.webp', ancho: 782, alto: 601,
      credito: { fuente: 'Zetterqvist AV, Mulinari S. PLoS One. 2013;8(5):e62609, figura 3', url: 'https://doi.org/10.1371/journal.pone.0062609', licencia: 'CC BY 4.0' },
      alt: 'Cuatro gráficos de puntos en inglés. Arriba, las semanas que pasaron entre la publicación de un anuncio engañoso y la decisión que lo sancionó; abajo, cuántos anuncios se imprimieron mientras tanto. A la derecha se comparan los casos de la vigilancia activa con los de quejas externas.',
      pie: 'Cada punto es un caso de publicidad engañosa de antidepresivos en Suecia entre 1994 y 2003. En los paneles A y C se ve cuántas semanas pasaron hasta la sanción; en B y D, cuántos anuncios se imprimieron entretanto. Los puntos negros son casos detectados por la vigilancia activa del propio sistema; los demás nacieron de quejas. Los de vigilancia activa se resolvieron más rápido [3].',
    },
  ],
  activacion: [
    { pregunta: 'Si una pieza cita un estudio al pie, ¿ya está respaldada?', respuesta: 'No necesariamente. Hay que leer el estudio y ver si dice lo que la pieza afirma.' },
    { pregunta: '¿Qué pasa si una pieza con un error ya salió al aire?', respuesta: 'Puede circular semanas antes de que alguien la retire. Por eso la revisión vale más antes de publicar.' },
  ],
  objetivos: [
    'Explicar por qué la revisión debe hacerse antes de publicar y no esperar el control posterior.',
    'Contrastar una afirmación publicitaria con el estudio que la respalda.',
    'Verificar las advertencias, las omisiones y el contexto de una pieza con la Resolución 1896 de 2023.',
    'Documentar cada hallazgo con la regla que incumple y la corrección que propone.',
  ],
  conceptos: [
    { icono: 'FileSearch', termino: 'Afirmación no respaldada', definicion: 'Frase publicitaria que el estudio citado no sostiene: contradice sus hallazgos, exagera la eficacia, generaliza sin base o no tiene relación con él [1].' },
    { icono: 'Eye', termino: 'Control posterior', definicion: 'Vigilancia que el INVIMA hace después de que la publicidad se difunde; si encuentra una transgresión, ordena el retiro inmediato [2].' },
    { icono: 'AlertTriangle', termino: 'Omisión engañosa', definicion: 'Dejar por fuera información de modo que la pieza induzca a error. La norma la prohíbe igual que una afirmación falsa [2].' },
    { icono: 'ClipboardList', termino: 'Registro de revisión', definicion: 'Documento que anota cada hallazgo, la regla que incumple, la corrección y la evidencia que la sostiene.' },
  ],
  mapa: {
    centro: 'Revisar una pieza',
    ramas: [
      { titulo: 'Por qué antes', icono: 'Clock', nodos: ['Control posterior', 'Semanas al aire', 'Retiro y sanción'] },
      { titulo: 'Afirmaciones', icono: 'FileSearch', nodos: ['Leer el estudio', 'Exageración', 'Evidencia sesgada'] },
      { titulo: 'Advertencias', icono: 'AlertTriangle', nodos: ['Cinco leyendas', 'Sin omisiones', 'Restricciones de uso'] },
      { titulo: 'Contexto', icono: 'Eye', nodos: ['Imágenes', 'Público', 'Tono'] },
      { titulo: 'Constancia', icono: 'ClipboardList', nodos: ['Hallazgo', 'Regla', 'Corrección'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué revisar antes de publicar',
      parrafos: [
        'En Colombia, la publicidad de venta libre no necesita aprobación previa del INVIMA. Se le informa antes de difundirla y el Instituto ejerce un control posterior basado en el riesgo [2]. Si encuentra una transgresión, ordena el retiro inmediato, sin perjuicio de medidas de seguridad y procesos sancionatorios [2].',
        'Control posterior significa que la pieza sale primero y se revisa después. El peso de hacerlo bien recae en quien la publica. Y la experiencia de otros países muestra que esperar la sanción es costoso para el público.',
        'Suecia es un ejemplo estudiado. Entre 1994 y 2003, 247 de 722 anuncios de antidepresivos en la revista médica sueca incumplieron el código de la industria, el 34 % [3]. Entre la publicación de una afirmación engañosa y la decisión que la sancionaba pasaron en mediana 15 semanas [3]. En una cuarta parte de los casos pasaron 47 semanas o más [3].',
        'Mientras tanto, los anuncios seguían imprimiéndose: siete por caso en mediana, y 15 o más en una cuarta parte de los casos [3]. Las multas sumaron cerca de 108.000 euros, apenas el 0,009 % de las ventas de antidepresivos del periodo [3]. Hubo una diferencia reveladora: los casos detectados por la vigilancia activa del propio sistema se resolvieron más rápido que los que dependieron de quejas externas [3]. Buscar los errores, en vez de esperar a que alguien los denuncie, acorta el tiempo en que llegan al público. La lección para Restrepo es simple: el mejor momento para corregir es antes del viernes.',
      ],
    },
    {
      titulo: 'Primer filtro: el registro sanitario y la categoría',
      parrafos: [
        'Toda revisión empieza por el registro sanitario. La promoción debe corresponder con lo aprobado en él y con su inserto autorizado [2]. Está prohibido difundir en medios masivos información por fuera del registro [2].',
        'Restrepo abre el registro del antiácido y anota tres cosas: la condición de venta, las indicaciones aprobadas y las contraindicaciones. Con eso puede juzgar todo lo demás. Una pieza que habla de una indicación que no está en el registro no se corrige con una leyenda: se rehace.',
        'También comprueba la categoría. La pieza debe indicar de manera clara y visible la categoría del producto según su registro [2]. Si el antiácido es un medicamento, la pieza debe decirlo.',
        'Este filtro no es un trámite menor. En Ecuador, un estudio analizó 667 anuncios de productos de salud en televisión durante 2020 [4]. La mayoría sugería un uso indiscriminado, permanente e innecesario, incluso en personas sanas [4]. Muchos no mencionaban restricciones de uso en niños, en el embarazo o en la lactancia [4].',
      ],
    },
    {
      titulo: 'Cada afirmación contra su fuente',
      parrafos: [
        'Una cita al pie no garantiza nada. En Suiza, un estudio revisó anuncios de revistas médicas de 2005 que citaban estudios científicos [1]. Contrastó 78 pares de afirmación y estudio citado [1]. Solo el 47 % de las afirmaciones estaba respaldado por su referencia [1].',
        'El 21 % no estaba respaldado y el 32 % se basaba en evidencia potencialmente sesgada [1]. Las razones de las afirmaciones no respaldadas fueron afirmaciones falsas, exageraciones de la eficacia, generalizaciones injustificadas, ausencia de relación con el estudio y resultados de laboratorio o de animales trasladados a humanos [1].',
        'La evidencia sesgada también tiene rostro conocido. Hubo afirmaciones que solo citaban un resumen de congreso, estudios con sesgo de selección o con sesgo de publicación [1]. Además, en el 60 % de los pares al menos un autor del estudio trabajaba para la empresa que vendía el medicamento, y ningún estudio declaraba ese conflicto de interés [1]. La mayoría de las afirmaciones, el 84 %, hablaba de la eficacia en términos cualitativos, sin cifras [1]. Los anuncios estudiados eran para profesionales, pero el método sirve para cualquier pieza: leer el estudio completo y preguntar si dice exactamente lo que la frase promete.',
        'La norma colombiana pide lo mismo. Prohíbe hacer un uso incorrecto de datos técnicos o de citas de investigaciones, y usar mal las estadísticas para exagerar [2]. «Alivio en minutos, clínicamente comprobado» exige un estudio que mida el alivio en minutos, con el producto, en la población de la indicación.',
      ],
    },
    {
      titulo: 'Advertencias y lo que la pieza calla',
      parrafos: [
        'El segundo bloque de la revisión son las advertencias. Restrepo comprueba que estén las cinco leyendas del medicamento de venta libre y que sean visibles, legibles, fijas y proporcionales [2]. Si la pieza es para radio, que se enuncien todas [2].',
        'Después busca lo que falta. La norma prohíbe inducir a error a prescriptores, dispensadores o usuarios, tanto por afirmación como por omisión [2]. La OMS también advierte contra las omisiones que puedan inducir a un uso injustificado del medicamento [5].',
        'Una omisión típica es callar a quién no le conviene el producto. Si el registro trae contraindicaciones relevantes, la pieza no puede sugerir que sirve para todos. El estudio de Ecuador encontró justamente eso: anuncios que no mencionaban restricciones en niños, embarazo o lactancia [4].',
        'Otra omisión es la del patrocinio. En ninguno de los segmentos de salud de los noticieros ecuatorianos se declaró quién los financiaba [4]. La OMS pide que el material promocional no se diseñe para disfrazar su verdadera naturaleza [5].',
      ],
    },
    {
      titulo: 'El contexto: imágenes, tono y público',
      parrafos: [
        'Una pieza también afirma con imágenes. La norma prohíbe mensajes, símbolos o imágenes que induzcan a error sobre los resultados, los beneficios o la indicación aprobada [2]. Un hombre que come picante a medianoche y sonríe puede sugerir que el antiácido permite excesos sin consecuencias.',
        'Restrepo revisa además el tono. Están prohibidas las expresiones que generen miedo o angustia, los elementos que atraigan a menores de edad y los que exalten un género de modo engañoso o discriminatorio [2]. Tampoco puede apoyarse en recomendaciones ni testimonios de profesionales de la salud [2].',
        'El lugar donde aparece la pieza importa. En Ecuador, los noticieros concentraban siete veces más ofertas de productos de salud por hora que la programación general [4]. Allí se anunciaban sobre todo productos para la potencia sexual [4]. Un anuncio dentro de un espacio informativo puede confundirse con una noticia.',
        'Por eso la revisión mira la pieza completa: lo que dice, lo que muestra, cómo suena y dónde va a aparecer.',
      ],
    },
    {
      titulo: 'Dejar constancia: el registro de revisión',
      parrafos: [
        'Revisar sin dejar constancia es revisar a medias. Cada hallazgo debe anotarse con cuatro datos: qué dice la pieza, qué regla incumple, qué corrección se propone y en qué evidencia se apoya. Ese registro protege al equipo si el INVIMA pregunta en el control posterior.',
        'El método importa. En el estudio suizo, dos revisores independientes clasificaron cada afirmación con criterios definidos de antemano [1]. Su acuerdo fue alto, con índices kappa entre 0,71 y 0,77 [1]. Cuando no coincidían, decidían por consenso o con un tercer revisor [1].',
        'Un equipo regulatorio puede copiar esa disciplina. Una lista de verificación fija, dos miradas sobre cada pieza y una regla para resolver desacuerdos. Así la revisión deja de depender del criterio de una sola persona un jueves en la tarde.',
        'La norma, además, pide que la información de la promoción esté disponible durante el tiempo que dure, por el medio y el término que el titular haya comunicado al INVIMA [2]. El registro de revisión es la mejor manera de cumplirlo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Control posterior no es permiso',
      texto: 'Que el INVIMA revise después no quiere decir que se pueda publicar cualquier cosa. Mientras nadie la retira, una pieza engañosa sigue llegando al público.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Qué tan respaldadas estaban las afirmaciones citadas',
      alt: 'Tres barras con el porcentaje de 78 pares de afirmación y estudio: respaldadas 47 %, basadas en evidencia potencialmente sesgada 32 %, no respaldadas 21 %.',
      eje: 'Porcentaje de los 78 pares de afirmación y estudio',
      barras: [
        { etiqueta: 'Respaldadas', valor: 47, rotulo: '47 %', tono: 'bien' },
        { etiqueta: 'Evidencia potencialmente sesgada', valor: 32, rotulo: '32 %', tono: 'alerta' },
        { etiqueta: 'No respaldadas', valor: 21, rotulo: '21 %', tono: 'alerta' },
      ],
      nota: 'Anuncios de analgésicos, psicofármacos y medicamentos digestivos en revistas médicas suizas, 2005.',
      fuente: 'Santiago, Bucher y Nordmann, 2008 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'El orden de la revisión',
      alt: 'Flujo de tres preguntas en orden: si la pieza corresponde al registro, si cada afirmación tiene respaldo y si las advertencias y el contexto cumplen la norma.',
      preguntas: [
        {
          pregunta: '¿Todo lo que dice la pieza está en el registro sanitario?',
          respuestas: [
            { cuando: 'No', hacer: 'Detén la revisión y pide rehacer la pieza [2].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Sigue con las afirmaciones.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Cada afirmación está respaldada por el estudio que cita?',
          respuestas: [
            { cuando: 'No, o el estudio es débil', hacer: 'Reescribe la frase para que diga solo lo que el estudio muestra [1].', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Sigue con advertencias y contexto.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Están las leyendas y no hay omisiones, imágenes engañosas ni miedo?',
          respuestas: [
            { cuando: 'No', hacer: 'Anota cada hallazgo y su corrección en el registro.', tono: 'alerta' },
            { cuando: 'Sí', hacer: 'Aprueba la pieza y archiva el registro de revisión.', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Un modelo de registro de revisión',
      alt: 'Tabla con tres hallazgos de la pieza del antiácido, la regla que incumple cada uno y la corrección propuesta.',
      columnas: ['Hallazgo', 'Regla', 'Corrección'],
      filas: [
        ['«Clínicamente comprobado» con un estudio en adultos sanos', 'Uso incorrecto de citas de investigaciones', 'Citar solo lo que el estudio midió, en su población'],
        ['Hombre que come picante a medianoche', 'Imágenes que inducen a error sobre el beneficio', 'Mostrar el síntoma sin sugerir excesos'],
        ['Leyendas en letra mínima', 'Leyendas visibles, legibles y proporcionales', 'Agrandar y fijar las cinco leyendas'],
      ],
      fuente: 'Resolución 1896 de 2023, artículos 3 y 15 [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuánto tiempo pasaba en Suecia, en mediana, entre un anuncio engañoso y su sanción?',
      opciones: [
        { texto: 'Unos pocos días hábiles.', correcta: false, retro: 'Fue mucho más: semanas.' },
        { texto: 'Quince semanas, y en una cuarta parte, 47 o más.', correcta: true, retro: 'Correcto. Mientras tanto se seguían imprimiendo anuncios [3].' },
        { texto: 'Nunca se sancionaba ninguno de esos anuncios.', correcta: false, retro: 'Sí se sancionaban, pero tarde y con multas bajas.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En el estudio suizo, ¿qué proporción de afirmaciones estaba respaldada por el estudio citado?',
      opciones: [
        { texto: 'Casi todas, porque citaban estudios.', correcta: false, retro: 'Citar no es respaldar.' },
        { texto: 'Menos de la mitad, el 47 %.', correcta: true, retro: 'Exacto. El resto no estaba respaldado o usaba evidencia sesgada [1].' },
        { texto: 'Ninguna de las que se revisaron.', correcta: false, retro: 'Casi la mitad sí lo estaba.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Por qué puede ser engañosa una pieza que no dice nada falso?',
      opciones: [
        { texto: 'Porque puede callar información que induce a error.', correcta: true, retro: 'Correcto. La norma prohíbe inducir a error por omisión [2].' },
        { texto: 'Porque toda pieza publicitaria es engañosa por naturaleza.', correcta: false, retro: 'No. Una pieza puede ser veraz y completa.' },
        { texto: 'Porque no cita ningún estudio en su pie de página.', correcta: false, retro: 'No citar estudios no la vuelve engañosa por sí solo.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa un registro real de indicaciones', texto: 'Abre la ficha del omeprazol y anota sus indicaciones y contraindicaciones. Es el tipo de información con la que se juzga una pieza de un producto para la acidez.', boton: 'Ver la ficha', ruta: '/vademecum/omeprazol' },
    { titulo: 'Pon a prueba tu criterio regulatorio', texto: 'El examen de asuntos regulatorios te ayuda a afianzar las reglas que se aplican al revisar una pieza.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Restrepo revisa el antiácido',
    enunciado: 'Restrepo aplica la lista de verificación a la pieza del antiácido antes del viernes.',
    pasos: [
      { titulo: 'Registro', accion: 'Confirma que la indicación aprobada es el alivio de la acidez ocasional en adultos.', porque: 'La pieza debe corresponder con lo aprobado en el registro [2].' },
      { titulo: 'Afirmación', accion: 'Lee el estudio citado y ve que midió el efecto a los 30 minutos, no «en minutos», y en voluntarios sanos.', porque: 'Una afirmación que generaliza más allá del estudio no está respaldada [1].' },
      { titulo: 'Imagen', accion: 'Pide cambiar la escena de medianoche por una que muestre el síntoma sin invitar a excesos.', porque: 'Las imágenes no pueden inducir a error sobre el beneficio [2].' },
      { titulo: 'Advertencias', accion: 'Verifica las cinco leyendas y pide agrandarlas y fijarlas.', porque: 'Deben ser visibles, legibles y proporcionales [2].' },
      { titulo: 'Constancia', accion: 'Registra cada hallazgo con su regla, su corrección y la evidencia, y lo comparte con el cliente.', porque: 'Un registro claro sostiene la revisión ante el control posterior [2].' },
    ],
    conclusion: 'La pieza sale el lunes y no el viernes, pero sale corregida y con constancia de cada cambio.',
  },
  practica: {
    titulo: 'El jarabe para la tos',
    objetivo: [2, 4],
    enunciado: 'Una pieza de un jarabe de venta libre dice: «Elimina la tos de toda la familia. Eficacia demostrada». El estudio citado es un resumen de congreso con 40 adultos. La imagen muestra a dos niños pequeños jugando felices.',
    preguntas: [
      '¿Qué problema tiene el respaldo de «Eficacia demostrada»?',
      '¿Qué generalización injustificada hace la pieza?',
      'Escribe una línea del registro de revisión para uno de los hallazgos.',
    ],
    pistas: [
      'Recuerda qué tipo de evidencia se consideró potencialmente sesgada.',
      'Compara la población del estudio con la de la pieza.',
      'Usa las columnas hallazgo, regla y corrección.',
    ],
    solucion: [
      'Se apoya solo en un resumen de congreso, que el estudio suizo consideró evidencia potencialmente sesgada [1].',
      'Extiende a toda la familia, incluidos niños, un resultado obtenido en adultos [1].',
      'Hallazgo: niños en la imagen sin respaldo para ellos. Regla: imágenes que inducen a error sobre la indicación. Corrección: mostrar solo la población aprobada [2].',
    ],
  },
  caso: {
    titulo: 'El cliente que quiere publicar ya',
    objetivo: [1],
    contexto: 'El cliente de Restrepo insiste: «Publiquemos el viernes. Si el INVIMA encuentra algo, lo retiramos». La pieza tiene una afirmación sin respaldo.',
    pregunta: '¿Qué responde Restrepo?',
    opciones: [
      { texto: 'Que está bien, porque el control del INVIMA es posterior.', correcta: false, retro: 'El control posterior no autoriza a publicar errores conocidos.' },
      { texto: 'Que se corrija antes de publicarla, sin excepción.', correcta: true, retro: 'Correcto. En Suecia, los anuncios engañosos circularon semanas antes de la sanción [3].' },
      { texto: 'Que la publique sin leyendas para ganar espacio.', correcta: false, retro: 'Eso agrega otra infracción.' },
    ],
  },
  errores: [
    { error: 'Dar por respaldada una afirmación porque tiene cita.', correccion: 'Solo el 47 % de las afirmaciones citadas en el estudio suizo estaba respaldado por su referencia [1].' },
    { error: 'Publicar y esperar a que el INVIMA revise.', correccion: 'El control posterior llega después; en Suecia, los anuncios engañosos circularon 15 semanas en mediana [3].' },
    { error: 'Revisar solo el texto y no las imágenes.', correccion: 'Las imágenes tampoco pueden inducir a error sobre el beneficio o la indicación [2].' },
    { error: 'Mirar lo que la pieza dice y no lo que calla.', correccion: 'La norma prohíbe inducir a error por omisión [2].' },
    { error: 'Corregir sin dejar constancia.', correccion: 'Un registro con hallazgo, regla y corrección sostiene la revisión; dos revisores con criterios fijos logran mejor acuerdo [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué puede ordenar el INVIMA si en el control posterior encuentra una transgresión?', respuesta: 'El retiro inmediato de la publicidad, además de medidas de seguridad y procesos sancionatorios.' },
    { objetivo: 2, pregunta: '¿Cuáles son las razones por las que una afirmación no está respaldada?', respuesta: 'Afirmación falsa, exageración de la eficacia, generalización injustificada, ausencia de relación con el estudio o traslado a humanos de resultados de laboratorio o animales.' },
    { objetivo: 2, pregunta: '¿Qué tipo de cita se consideró evidencia potencialmente sesgada?', respuesta: 'Por ejemplo, citar solo un resumen de congreso o estudios con sesgo de selección o de publicación.' },
    { objetivo: 3, pregunta: '¿Qué restricciones omitían muchos anuncios del estudio de Ecuador?', respuesta: 'Las de uso en niños, en el embarazo y en la lactancia.' },
    { objetivo: 4, pregunta: '¿Qué cuatro datos debe tener cada línea del registro de revisión?', respuesta: 'Qué dice la pieza, qué regla incumple, qué corrección se propone y en qué evidencia se apoya.' },
  ],
  resumen: [
    'El control del INVIMA es posterior: la responsabilidad de revisar recae en quien publica, y esperar la sanción deja circular piezas engañosas [2,3].',
    'La revisión empieza por el registro sanitario y la categoría del producto [2].',
    'Cada afirmación se contrasta con su estudio: en Suiza, menos de la mitad estaba respaldada [1].',
    'Se revisan las leyendas, las omisiones, las imágenes y el contexto, y cada hallazgo se documenta con su regla y su corrección [2,4].',
  ],
  referencias: [SANTIAGO, RES1896, ZETTERQVIST2013, MENA, OMS1988],
  keywords: ['revisión de piezas publicitarias', 'afirmaciones publicitarias', 'evidencia', 'Resolución 1896 de 2023', 'control posterior', 'lista de verificación'],
};
