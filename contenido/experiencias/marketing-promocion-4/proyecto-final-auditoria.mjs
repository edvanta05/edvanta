/**
 * Unidad 4, clase 3. Proyecto final: auditoría de cumplimiento de una
 * campaña.
 *
 * Fuentes leídas en esta tarea: Barlage y Seifert, 2025, auditoría de los
 * catálogos de dos farmacias en línea de Alemania, con sus figuras 2 y 8;
 * Chimukuche y otros, 2024, promociones de medicamentos en redes de
 * Sudáfrica frente a los criterios de la OMS; Amoozegar y otros, 2025;
 * Resolución 1896 de 2023, artículos 3, 15, 17, 18 y 43; Decreto 334 de
 * 2022; Ley 1581 de 2012, artículos 5 y 6.
 *
 * Medina, su cadena de droguerías de Tuluá y el antigripal son ficticios.
 */
import { BARLAGE, RES1896, DEC334, CHIMUKUCHE, AMOOZEGAR, LEY1581 } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: auditoría de cumplimiento de una campaña',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al proyecto final del Curso de Publicidad y Promoción Ética de Medicamentos. Vas a auditar una campaña completa, pieza por pieza, y a entregar un informe con hallazgos y correcciones. En esta clase hacemos juntos una auditoría de ejemplo para que luego hagas la tuya.',
  },
  objetivo: 'Al terminar vas a poder auditar una campaña completa y entregar un informe con hallazgos y correcciones.',
  gancho: {
    titulo: 'Seis piezas, una semana',
    texto: 'Medina es analista de cumplimiento en una cadena de droguerías de Tuluá. La campaña de invierno de un antigripal de venta libre ya está al aire: una cuña de radio, un video corto, una publicación de una influenciadora, un afiche, un catálogo digital y un mensaje de WhatsApp a los clientes. La gerente le pide una auditoría antes de que la haga el Invima.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/metodo-para-auditar-un-catalogo-de-farmacia-en-linea.webp', ancho: 750, alto: 367,
      credito: { fuente: 'Barlage L, Seifert R. Naunyn Schmiedebergs Arch Pharmacol. 2024;398(2):1925–47, figura 2', url: 'https://doi.org/10.1007/s00210-024-03370-7', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de flechas en inglés del método para comparar los datos de un catálogo de farmacia en línea con los requisitos de la ley alemana de publicidad de medicamentos.',
      pie: 'A la izquierda, las dos fuentes de comparación: los requisitos formales, formal requirements, y el prospecto, package leaflet. En el centro, los datos del catálogo tabulados y codificados por cada obligación de la ley, Section 4 HWG. A la derecha, los resultados en gráficos y tablas [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/cumplimiento-de-dos-catalogos-de-farmacias-en-linea.webp', ancho: 678, alto: 449,
      credito: { fuente: 'Barlage L, Seifert R. Naunyn Schmiedebergs Arch Pharmacol. 2024;398(2):1925–47, figura 8', url: 'https://doi.org/10.1007/s00210-024-03370-7', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de red en inglés con el porcentaje de cumplimiento de cinco datos obligatorios en los catálogos de dos farmacias en línea.',
      pie: 'Cada punta es un dato obligatorio: indicaciones, indications; advertencia de etanol, ethanol warning; principio activo, active ingredient; nombre de marca, brand name; y aviso de medicamento tradicional. La línea azul es la farmacia 1 y la naranja, la farmacia 2. La advertencia de etanol cumplió en el 100 % de una y en el 36,6 % de la otra [1].',
    },
  ],
  activacion: [
    { pregunta: 'Si tuvieras que auditar una campaña, ¿contra qué compararías cada pieza?', respuesta: 'Contra la norma de publicidad y contra el registro sanitario y el inserto del producto.' },
  ],
  objetivos: [
    'Definir el alcance, los criterios y el método de una auditoría de campaña.',
    'Revisar cada pieza contra la norma y contra el registro del producto.',
    'Clasificar los hallazgos según su riesgo y proponer una corrección para cada uno.',
    'Presentar un informe de auditoría con hallazgos, correcciones y seguimiento.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Inventario de piezas', definicion: 'Lista de todas las piezas de la campaña, con su canal, fecha, responsable y estado de comunicación al Invima.' },
    { icono: 'FileCheck', termino: 'Criterio de auditoría', definicion: 'Requisito contra el cual se compara cada pieza: la norma, el registro sanitario y el inserto [1,2].' },
    { icono: 'AlertTriangle', termino: 'Hallazgo', definicion: 'Diferencia documentada entre lo que dice la pieza y lo que exige el criterio.' },
    { icono: 'RefreshCw', termino: 'Acción correctiva', definicion: 'Cambio concreto, con responsable y fecha, que elimina el hallazgo y su causa.' },
  ],
  mapa: {
    centro: 'Auditoría de una campaña',
    ramas: [
      { titulo: 'Preparar', icono: 'ClipboardList', nodos: ['Inventario', 'Criterios', 'Dos revisores'] },
      { titulo: 'Revisar', icono: 'Search', nodos: ['Registro e inserto', 'Leyendas', 'Canal'] },
      { titulo: 'Clasificar', icono: 'Gauge', nodos: ['Crítico', 'Mayor', 'Menor'] },
      { titulo: 'Entregar', icono: 'FileText', nodos: ['Informe', 'Correcciones', 'Seguimiento'] },
    ],
  },
  secciones: [
    {
      titulo: 'El encargo: auditar antes que la autoridad',
      parrafos: [
        'El Invima no aprueba la publicidad de venta libre antes de publicarla: la revisa después, con enfoque de riesgo [2]. Eso deja a la empresa la tarea de revisar su campaña completa. Tu proyecto final es esa revisión.',
        'Elige una campaña real o simulada de un medicamento de venta libre con al menos cinco piezas en canales distintos. Tu entrega tiene tres partes: la matriz de auditoría, el informe de hallazgos y una presentación de diez minutos.',
        'Una auditoría no es una opinión sobre si la campaña gusta. Es una comparación documentada entre cada pieza y unos criterios fijados antes de empezar. Si dos personas aplican el mismo método, deben llegar a hallazgos parecidos.',
        'La vara general está en la norma. La publicidad debe ser precisa, equilibrada, honesta, objetiva, completa y entendible para el consumidor [2]. No puede usar mal los datos técnicos, las citas de investigaciones ni las estadísticas para exagerar [2]. Tu auditoría convierte esos principios en preguntas concretas para cada pieza.',
      ],
    },
    {
      titulo: 'Paso 1: inventario, criterios y método',
      parrafos: [
        'Medina empieza por el inventario. Anota cada pieza, su canal, la fecha, quién la publicó y si se informó al Invima. Sin inventario, la auditoría deja piezas por fuera.',
        'Luego fija los criterios. El primero es el registro sanitario y su inserto: la publicidad debe corresponder a lo aprobado [2]. El segundo son los requisitos de las piezas, las leyendas y las prohibiciones de la Resolución 1896 [2]. Entre las leyendas están «Es un medicamento», «No exceder su consumo», el número de registro sanitario y «Si los síntomas persisten, consultar al médico» [2]. El tercero es la comunicación previa al Invima de las piezas y sus medios [2,3].',
        'Un estudio alemán muestra un método útil. Los autores revisaron los catálogos de primavera y verano de 2023 de dos farmacias en línea, en las categorías de alergia, resfriado y aparato digestivo [1]. Tomaron los datos del catálogo y de un índice farmacéutico de referencia [1]. Tabularon y codificaron los datos de cada medicamento por cada obligación de la ley [1]. Luego los compararon con el prospecto del producto [1].',
        'Otro estudio, en Sudáfrica, revisó anuncios de medicamentos en sitios de farmacias, Facebook, Twitter y WhatsApp [4]. Dos personas del equipo evaluaron cada anuncio de forma independiente [4]. Tener dos revisores reduce los hallazgos que dependen del criterio de una sola persona.',
      ],
    },
    {
      titulo: 'Paso 2: cada pieza contra su fuente',
      parrafos: [
        'Las auditorías publicadas muestran qué suele fallar. En Alemania se incluyeron 143 medicamentos de una farmacia y 102 de la otra [1]. La primera cumplió el 75 % de la información obligatoria y la segunda el 64 % [1].',
        'En el catálogo de la segunda farmacia faltaba la indicación en el 17 % de los medicamentos [1]. El 64 % de los que contenían etanol no tenía la advertencia correspondiente, y el 31 % de los que tenían un solo principio activo no lo nombraba [1]. En la primera, el aviso sobre riesgos y efectos adversos no se presentaba de forma clara para el consumidor [1]. También faltaba la indicación en el 6 % de sus medicamentos [1].',
        'En Sudáfrica se revisaron 14 anuncios del primer año de la pandemia de covid-19 [4]. Ocho de ellos, el 57 %, no mencionaban efectos adversos, y diez, el 71 %, no indicaban las reacciones adversas importantes [4]. Algunos omitían el principio activo, la marca o el fabricante [4]. Entre los que no nombraban el principio activo había anuncios de hidroxicloroquina, lopinavir y aspirina [4]. Los autores piden vigilancia continua y colaboración entre autoridades, empresas y plataformas digitales [4].',
        'Con esos antecedentes, Medina revisa cada pieza con las mismas preguntas: qué promete, si eso está en el registro, qué leyendas lleva, si se leen y por qué canal sale.',
      ],
    },
    {
      titulo: 'Paso 3: clasificar los hallazgos',
      parrafos: [
        'No todos los hallazgos pesan igual. Esta clase propone tres niveles. Crítico: la pieza no debe seguir al aire. Mayor: debe corregirse antes de volver a publicarla. Menor: se corrige en la siguiente versión.',
        'Son críticos los anuncios de medicamentos con fórmula al público, las promesas fuera del registro y las piezas que no se informaron al Invima. La norma ordena suspender de inmediato la publicidad que no cuenta con esa comunicación [2].',
        'El afiche de Medina dice «el antigripal que los médicos recomiendan». La publicidad de venta libre no puede apoyarse en recomendaciones ni testimonios de profesionales de la salud [2]. Es un hallazgo crítico.',
        'La publicación de la influenciadora sale por su cuenta personal. La norma solo admite publicidad de venta libre en redes por canales oficiales del titular, el fabricante, el importador, las droguerías, los almacenes de cadena y las grandes superficies [2]. También es crítico.',
        'El video corto lleva las leyendas en un texto que corre al final. Las leyendas en medios digitales deben ser visibles, legibles en contraste y fijas [2]. El texto que corre dificulta leer el riesgo [5]. Es un hallazgo mayor.',
      ],
    },
    {
      titulo: 'Paso 4: corregir y verificar',
      parrafos: [
        'Cada hallazgo lleva una acción correctiva con responsable y fecha. Para los críticos, la primera acción es retirar la pieza en todos los canales, incluidas las réplicas.',
        'Algunas piezas pueden quedar en regla sin cambios. Las droguerías pueden replicar la publicidad que el titular ya informó al Invima sin volver a informarla [2]. Medina confirma que el laboratorio informó la cuña, así que la réplica de la cadena cumple. También comprueba que la cuña enuncie todas las leyendas, como exige la norma para la radio [2]. Verifica además que el registro no haya cambiado: si un cambio afecta la publicidad informada, esta pierde vigencia de inmediato [2].',
        'El catálogo digital también puede estar exento de la comunicación previa. Para eso debe mostrar solo la foto de la cara principal, el principio activo, la concentración, la forma farmacéutica, la presentación, el registro y el precio, sin aludir a las indicaciones [2].',
        'El mensaje de WhatsApp sale por el canal oficial de la cadena, pero se envió a clientes elegidos por sus compras de antigripales. Los datos relativos a la salud son sensibles y su tratamiento exige, por regla general, autorización explícita [6]. Medina lo marca como hallazgo mayor hasta verificar esas autorizaciones.',
      ],
    },
    {
      titulo: 'El informe y la entrega',
      parrafos: [
        'El informe abre con un resumen de una página: cuántas piezas se revisaron, cuántos hallazgos hubo por nivel y qué se hizo con los críticos. Después vienen el alcance, el método y la tabla de hallazgos. Como en la auditoría alemana, presenta los resultados por criterio en tablas y gráficos [1].',
        'Cada fila de la tabla dice la pieza, el hallazgo, el criterio que incumple, el nivel, la corrección, el responsable y la fecha. Incluye también las piezas conformes y la razón por la que cumplen. Cierra con el seguimiento: cuándo y quién verificará que las correcciones se hicieron.',
        'Antes de entregar, revisa tu matriz con otra persona, como hicieron los estudios publicados. Si no coinciden en un hallazgo, vuelvan al criterio y decidan con la norma en la mano. Recuerda para qué sirve todo esto: los autores alemanes concluyeron que, con ese nivel de cumplimiento, no se garantizaba la protección del consumidor [1].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Criterios para auditar una pieza de venta libre',
      alt: 'Tabla con cinco criterios de auditoría, la fuente de cada uno y la pregunta que se hace a cada pieza.',
      columnas: ['Criterio', 'Fuente', 'Pregunta a la pieza'],
      filas: [
        ['Contenido', 'Registro sanitario e inserto', '¿Todo lo que promete está aprobado?'],
        ['Leyendas', 'Resolución 1896, artículo 15', '¿Están todas, fijas y legibles?'],
        ['Prohibiciones', 'Resolución 1896, artículos 3 y 17', '¿Exagera, usa testimonios de profesionales o crea falsas expectativas?'],
        ['Canal', 'Resolución 1896, artículo 17', '¿Sale por un canal oficial?'],
        ['Comunicación', 'Resolución 1896, artículo 18; Decreto 334', '¿Se informó al Invima o está exenta?'],
      ],
      fuente: 'Resolución 1896 de 2023 [2]; Decreto 334 de 2022 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Lo que omitían 14 anuncios de medicamentos en Sudáfrica',
      alt: 'Barras: 57 % de los anuncios no mencionaba efectos adversos y 71 % no indicaba las reacciones adversas importantes.',
      eje: 'Anuncios, en %',
      barras: [
        { etiqueta: 'Sin efectos adversos', valor: 57, rotulo: '8 de 14', tono: 'alerta' },
        { etiqueta: 'Sin reacciones adversas importantes', valor: 71, rotulo: '10 de 14', tono: 'alerta' },
      ],
      nota: 'Anuncios en sitios de farmacias y redes sociales durante el primer año de la pandemia de covid-19.',
      fuente: 'Chimukuche y otros, 2024 [4].',
    },
    {
      tipo: 'esquema', despuesDe: 4, titulo: 'Tres niveles de hallazgo',
      alt: 'Esquema con tres niveles de hallazgo, crítico, mayor y menor, y la acción que corresponde a cada uno.',
      nodos: [
        { icono: 'AlertTriangle', titulo: 'Crítico', efecto: 'Retirar ya', texto: 'Promesas fuera del registro, testimonios de profesionales, canal no oficial o pieza no informada [2].', tono: 'alerta' },
        { icono: 'ClipboardCheck', titulo: 'Mayor', efecto: 'Corregir antes de republicar', texto: 'Leyendas que corren o no se leen, datos de clientes sin autorización verificada [2,6].', tono: 'alerta' },
        { icono: 'CheckCircle2', titulo: 'Menor', efecto: 'Corregir en la próxima versión', texto: 'Detalles de forma que no cambian lo que entiende el público.', tono: 'normal' },
      ],
      resultado: 'Cada hallazgo, sin importar su nivel, lleva una corrección con responsable y fecha.',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Hallazgos de la auditoría de Medina',
      alt: 'Tabla con las seis piezas de la campaña, el hallazgo de cada una, su nivel y la corrección propuesta.',
      columnas: ['Pieza', 'Hallazgo', 'Nivel', 'Corrección'],
      filas: [
        ['Cuña replicada', 'El titular la informó', 'Conforme', 'Ninguna'],
        ['Video corto', 'Leyendas en texto que corre', 'Mayor', 'Leyendas fijas durante el video'],
        ['Influenciadora', 'Cuenta personal', 'Crítico', 'Retirar; publicar por la cuenta oficial'],
        ['Afiche', '«Los médicos recomiendan»', 'Crítico', 'Retirar; quitar la frase'],
        ['Catálogo', 'Cumple las condiciones de exención', 'Conforme', 'Ninguna'],
        ['WhatsApp', 'Clientes elegidos por sus compras', 'Mayor', 'Verificar autorizaciones antes de reenviar'],
      ],
      fuente: 'Resolución 1896 de 2023 [2]; Ley 1581 de 2012 [6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'info',
      titulo: 'Conforme también es un hallazgo',
      texto: 'Documenta las piezas que cumplen y por qué. Si el Invima pregunta, tendrás la prueba de que se revisaron.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En la auditoría alemana de catálogos, ¿contra qué se comparó la información de cada medicamento?',
      opciones: [
        { texto: 'Contra el prospecto del producto.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'Contra los catálogos de la competencia.', correcta: false, retro: 'La comparación fue con la fuente oficial del producto.' },
        { texto: 'Contra la opinión de los clientes.', correcta: false, retro: 'Una auditoría compara con criterios fijos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué nivel tiene un afiche de venta libre que dice «los médicos lo recomiendan»?',
      opciones: [
        { texto: 'Menor, porque se trata solo de una frase corta.', correcta: false, retro: 'La frase incumple una prohibición expresa.' },
        { texto: 'Crítico: se apoya en profesionales.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Conforme, siempre que el producto sea eficaz.', correcta: false, retro: 'La eficacia no autoriza el testimonio de profesionales.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 2,
      pregunta: '¿Cuándo puede una droguería replicar una pieza sin informarla otra vez al Invima?',
      opciones: [
        { texto: 'Cuando el titular ya la informó al Invima.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Cuando la pieza lleva menos de un mes al aire.', correcta: false, retro: 'El tiempo al aire no da la exención.' },
        { texto: 'Cuando la publica solo en su cuenta de WhatsApp.', correcta: false, retro: 'El canal no da la exención.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Revisa la loratadina', texto: 'Antes de auditar una pieza de un antialérgico, compara sus afirmaciones con la ficha de la loratadina.', boton: 'Ver la loratadina', ruta: '/vademecum/loratadina' },
    { titulo: 'Repasa los asuntos regulatorios', texto: 'Tu auditoría se apoya en la norma sanitaria. Pon a prueba lo que sabes con el examen de asuntos regulatorios.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'La auditoría de Medina en cinco pasos',
    enunciado: 'Medina debe auditar las seis piezas de la campaña de invierno del antigripal en una semana.',
    pasos: [
      { titulo: 'Inventario', accion: 'Lista las seis piezas con canal, fecha, responsable y estado de comunicación.', porque: 'Sin inventario, alguna pieza queda sin revisar.' },
      { titulo: 'Criterios', accion: 'Fija como criterios el registro, el inserto y la Resolución 1896.', porque: 'La publicidad debe corresponder a lo aprobado en el registro [2].' },
      { titulo: 'Revisión', accion: 'Revisa cada pieza con otra persona y tabula los resultados por criterio.', porque: 'Así lo hicieron las auditorías publicadas [1,4].' },
      { titulo: 'Clasificación', accion: 'Marca dos hallazgos críticos, dos mayores y dos piezas conformes.', porque: 'La norma ordena retirar de inmediato lo que no cumple [2].' },
      { titulo: 'Informe', accion: 'Entrega el resumen, la tabla de hallazgos, las correcciones y la fecha de seguimiento.', porque: 'Un hallazgo sin corrección ni fecha no cambia nada.' },
    ],
    conclusion: 'La campaña sigue al aire con cuatro piezas en regla y dos retiradas para corregir.',
  },
  practica: {
    titulo: 'Tu propia auditoría',
    objetivo: [1, 2, 4],
    enunciado: 'Elige una campaña de un medicamento de venta libre que veas en redes, radio o droguerías, y prepara la primera versión de tu matriz de auditoría.',
    preguntas: [
      '¿Qué columnas tendrá tu inventario?',
      '¿Contra qué documentos compararás cada pieza?',
      '¿Qué secciones tendrá tu informe?',
    ],
    pistas: [
      'Piensa en canal, fecha, responsable y comunicación al Invima.',
      'Piensa en el producto y en la norma.',
      'Piensa en lo que necesita leer primero la gerencia.',
    ],
    solucion: [
      'Pieza, canal, fecha, responsable y si se informó al Invima.',
      'El registro sanitario, el inserto y la Resolución 1896 [2].',
      'Resumen, alcance, método, tabla de hallazgos, correcciones y seguimiento.',
    ],
  },
  caso: {
    titulo: 'La campaña ya funciona',
    objetivo: [3, 4],
    contexto: 'La gerente lee el informe de Medina y pregunta si es necesario retirar el afiche, porque las ventas subieron 20 % desde que se colgó.',
    pregunta: '¿Qué responde Medina?',
    opciones: [
      { texto: 'Que se deje hasta que termine la temporada de gripa.', correcta: false, retro: 'Un hallazgo crítico no espera a la temporada.' },
      { texto: 'Que se retire ya y se reemplace por una versión sin la frase.', correcta: true, retro: 'Correcto: el testimonio de profesionales está prohibido [2].' },
      { texto: 'Que se deje y se agregue una leyenda al pie del afiche.', correcta: false, retro: 'Una leyenda no corrige una prohibición.' },
    ],
  },
  errores: [
    { error: 'Auditar solo las piezas propias y olvidar las réplicas.', correccion: 'El inventario incluye cada canal donde aparece la pieza.' },
    { error: 'Revisar las piezas sin criterios fijados antes.', correccion: 'Cada pieza se compara con el registro, el inserto y la norma [1,2].' },
    { error: 'Tratar todos los hallazgos igual.', correccion: 'Los críticos se retiran ya; los mayores se corrigen antes de republicar.' },
    { error: 'Dar por cumplida una pieza porque lleva leyendas.', correccion: 'Las leyendas deben ser fijas y legibles, no un texto que corre [2,5].' },
    { error: 'Entregar hallazgos sin correcciones ni fechas.', correccion: 'Cada hallazgo lleva acción, responsable y seguimiento.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué conviene que dos personas revisen cada pieza?', respuesta: 'Para reducir los hallazgos que dependen del criterio de una sola persona.' },
    { objetivo: 2, pregunta: '¿Qué proporción de la información obligatoria cumplieron los dos catálogos alemanes?', respuesta: 'El 75 % uno y el 64 % el otro.' },
    { objetivo: 2, pregunta: '¿Qué condiciones exime a un catálogo de la comunicación previa al Invima?', respuesta: 'Mostrar solo la cara principal, el principio activo, la concentración, la forma, la presentación, el registro y el precio, sin indicaciones.' },
    { objetivo: 3, pregunta: '¿Qué nivel tiene una pieza de venta libre publicada en la cuenta personal de una influenciadora?', respuesta: 'Crítico: no es un canal oficial.' },
    { objetivo: 4, pregunta: '¿Qué debe decir cada fila de la tabla de hallazgos?', respuesta: 'Pieza, hallazgo, criterio, nivel, corrección, responsable y fecha.' },
  ],
  resumen: [
    'Una auditoría compara cada pieza con criterios fijados antes: registro, inserto y norma [1,2].',
    'Las auditorías publicadas encuentran indicaciones, advertencias y efectos adversos que faltan [1,4].',
    'Los hallazgos se clasifican: los críticos se retiran ya y los mayores se corrigen antes de republicar.',
    'Algunas piezas cumplen sin cambios, como las réplicas de publicidad ya informada [2].',
    'El informe cierra con correcciones, responsables, fechas y seguimiento.',
  ],
  referencias: [BARLAGE, RES1896, DEC334, CHIMUKUCHE, AMOOZEGAR, LEY1581],
  keywords: ['auditoría de publicidad de medicamentos', 'proyecto final de promoción', 'cumplimiento regulatorio', 'Resolución 1896 de 2023', 'hallazgos y correcciones', 'publicidad de venta libre'],
};
