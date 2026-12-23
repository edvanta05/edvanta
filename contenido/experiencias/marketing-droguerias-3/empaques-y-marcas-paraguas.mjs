/**
 * Unidad 3, clase 2. Empaques, marcas paraguas y riesgo de confusión.
 *
 * Fuentes leídas en esta tarea: Mäkinen y otros, 2024, errores de
 * dispensación reportados en farmacias de Finlandia, con su figura 4;
 * Harben y otros, 2021, etiquetas de venta libre y atención de adultos
 * mayores, con su figura 2; Larmené-Beld y otros, 2018, revisión de
 * estrategias contra etiquetas parecidas; McCoul, 2020, resumen del inventario
 * de productos nasales de venta libre; Napaporn y otros, 2022, nombres de
 * marca repetidos en Tailandia; Decreto 677 de 1995, artículos 72 y 78;
 * Decreto 2200 de 2005, artículo 19, numeral 5; Resolución 1896 de 2023,
 * artículo 3.
 *
 * Acosta, su droguería de Quibdó y la marca Gripanol son ficticios.
 */
import { MAKINEN, MCCOUL, DEC677_ROTULOS, LARMENE, NAPAPORN, HARBEN, DEC2200SF, RES1896 } from './fuentes.mjs';

export default {
  titulo: 'Empaques, marcas paraguas y riesgo de confusión',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la segunda clase de la unidad 3 del Curso de Marketing en Droguerías y Farmacias. Un empaque bien diseñado ayuda a vender. Un empaque que se parece demasiado a otro, o una marca que cubre productos distintos, puede llevar a un error de medicación. En esta clase vas a aprender a detectar esos riesgos en tu estantería.',
  },
  objetivo: 'Al terminar vas a poder detectar empaques y marcas que pueden llevar a un error de medicación.',
  gancho: {
    titulo: 'El mismo nombre, otra caja',
    texto: 'Acosta es regente de una droguería en Quibdó. Una señora vuelve preocupada: compró Gripanol para su hijo y en casa vio que la caja decía Gripanol Noche, no Gripanol Día. Además, le estaba dando acetaminofén aparte. Esa misma semana, un auxiliar entregó una concentración equivocada de un antihipertensivo cuyas cajas son casi iguales.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/factores-de-errores-de-dispensacion-en-farmacias.webp', ancho: 778, alto: 522,
      credito: { fuente: 'Mäkinen E, Holmström AR, Airaksinen M, et al. BMC Prim Care. 2024;25:183, figura 4', url: 'https://doi.org/10.1186/s12875-024-02428-y', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con el número de veces que cada factor contribuyó a errores de dispensación en farmacias de Finlandia, por año, de 2015 a 2020.',
      pie: 'De arriba abajo: factores del personal, empaques parecidos, nombres parecidos, situaciones, sustitución por genéricos y almacenamiento, entre otros. Cada color es un año. Los empaques parecidos, similar packaging, fueron el segundo factor más frecuente [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/etiquetas-de-venta-libre-con-advertencia-frontal.webp', ancho: 784, alto: 443,
      credito: { fuente: 'Harben AL, Kashy DA, Esfahanian S, et al. Cogn Res Princ Implic. 2021;6:40, figura 2', url: 'https://doi.org/10.1186/s41235-021-00307-z', licencia: 'CC BY 4.0' },
      alt: 'Cuatro versiones en inglés de la etiqueta de un analgésico ficticio con ibuprofeno: estándar o con advertencia en la cara frontal, con o sin resaltado.',
      pie: 'Arriba, la etiqueta estándar, standard label; abajo, con advertencia en la cara frontal, front warning label. A la derecha, con resaltado amarillo, highlight. Resaltar el principio activo y poner la advertencia al frente atrajo más la atención [6].',
    },
  ],
  activacion: [
    { pregunta: 'En una farmacia, ¿qué crees que contribuye más a los errores de dispensación: los empaques parecidos o las fórmulas poco claras?', respuesta: 'En Finlandia, los empaques parecidos contribuyeron al 26 % de los errores reportados; las fórmulas poco claras, a muy pocos.' },
  ],
  objetivos: [
    'Reconocer cómo los empaques y nombres parecidos contribuyen a errores de dispensación.',
    'Identificar el riesgo de las marcas paraguas que agrupan productos con principios activos distintos.',
    'Valorar estrategias de etiquetado y almacenamiento que reducen la confusión.',
    'Aplicar las reglas colombianas sobre nombres, rótulos y dispensación.',
  ],
  conceptos: [
    { icono: 'Package', termino: 'Medicamentos parecidos', definicion: 'Productos con empaques o nombres que se ven o suenan parecido y pueden confundirse al dispensar o al comprar [1].' },
    { icono: 'Tag', termino: 'Marca paraguas', definicion: 'Nombre comercial que agrupa varios productos con distintas combinaciones de principios activos [2].' },
    { icono: 'Pill', termino: 'Principio activo', definicion: 'Sustancia que produce el efecto del medicamento y que la etiqueta debe mostrar con su nombre genérico [3].' },
    { icono: 'Eye', termino: 'Letras altas', definicion: 'Estrategia que escribe en mayúsculas la parte distinta de nombres parecidos para diferenciarlos [4].' },
  ],
  mapa: {
    centro: 'Riesgo de confusión',
    ramas: [
      { titulo: 'Empaques', icono: 'Package', nodos: ['Cajas parecidas', 'Concentraciones', 'Genéricos'] },
      { titulo: 'Nombres', icono: 'Tag', nodos: ['Sufijos', 'Marcas paraguas', 'Nombre genérico'] },
      { titulo: 'Soluciones', icono: 'ShieldCheck', nodos: ['Separar en el estante', 'Lector de código', 'Resaltar el activo'] },
      { titulo: 'Norma', icono: 'Scale', nodos: ['Sin nombres confusos', 'Genérico en el rótulo', 'Verificar lo dispensado'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los empaques parecidos causan errores',
      parrafos: [
        'Finlandia tiene un sistema nacional para reportar errores de dispensación en farmacias [1]. Entre 2015 y 2020 se reportaron 19.550 errores [1]. En estudios previos, los errores más comunes fueron entregar una concentración equivocada, un medicamento equivocado o una cantidad equivocada [1]. Según el sistema y la definición, la frecuencia de estos errores ha variado entre menos del 1 % y el 55 % [1].',
        'El factor más común fue el propio personal: descuidos, cansancio o distracción, en el 36 % de los errores [1]. Le siguieron los empaques parecidos, en el 26 %, y los nombres parecidos, en el 21 % [1].',
        'Los ejemplos eran familiares. Cajas iguales para distintos tamaños, concentraciones o formas farmacéuticas [1]. Genéricos de varios fabricantes. Y nombres con terminaciones como comp, plus o forte [1]. En un reporte podía haber varios factores a la vez, así que los porcentajes no suman cien.',
        'Para una droguería, esto cambia la mirada sobre el empaque. Una caja atractiva y una línea de productos con el mismo diseño ayudan a vender. Pero si todas las concentraciones se ven iguales, el error está a un descuido de distancia.',
      ],
    },
    {
      titulo: 'Qué redujo esos errores',
      parrafos: [
        'Los errores por empaques parecidos bajaron con el tiempo: del 28 % en 2015 al 14 % en 2020 [1]. Los autores lo asocian con la tecnología [1]. En Finlandia, los medicamentos se entregan en el empaque original del fabricante [1]. Por eso la caja es lo que el paciente ve y reconoce.',
        'Desde 2019, cada caja lleva un código bidimensional que se escanea al dispensar [1]. En Finlandia se agregó una alerta en el sistema de fórmulas electrónicas que avisa si la caja escaneada no corresponde a lo prescrito [1]. El total de errores reportados bajó de 3913 en 2015 a 2117 en 2020 [1].',
        'Pero apareció otro riesgo. Los errores relacionados con la sustitución por genéricos subieron del 11 % al 24 % [1]. Cada cambio de fabricante cambia también la caja que el paciente conoce.',
        'Los pacientes y el personal siguieron siendo clave para detectar los errores [1]. La tecnología ayuda, pero no reemplaza mirar la caja ni preguntarle al paciente si es lo que suele tomar.',
      ],
    },
    {
      titulo: 'Las marcas paraguas',
      parrafos: [
        'Una marca paraguas pone el mismo nombre sobre productos distintos. Un estudio hizo inventario de los productos de venta libre para la nariz, la gripa y la alergia en farmacias de Nueva Orleans [2].',
        'Las 14 marcas más comunes sumaban 211 productos distintos [2]. Pero solo usaban 8 principios activos además de los analgésicos [2]. Las combinaciones de dos, tres o cuatro principios activos eran frecuentes [2].',
        'El autor concluye que la proliferación de productos bajo un mismo nombre es generalizada [2]. Para el comprador, el nombre de la marca no dice qué contiene el producto.',
        'El estudio identificó los principios activos uno por uno. Todos los productos contenían uno o más de estos ocho: fenilefrina, dextrometorfano, seudoefedrina, guaifenesina, clorfeniramina, bromfeniramina, difenhidramina y doxilamina [2]. Cada uno estaba en entre 10 y 261 productos distintos [2].',
        'El autor pide a los clínicos tener en cuenta que el nombre de marca es poco específico cuando hablan con sus pacientes [2]. Lo mismo vale para quien atiende el mostrador.',
        'Ese es el riesgo de Gripanol. La versión de día y la de noche comparten nombre, pero no composición. Si el producto trae acetaminofén y el cliente toma otro acetaminofén aparte, puede duplicar la dosis sin saberlo.',
      ],
    },
    {
      titulo: 'Nombres que se repiten',
      parrafos: [
        'En Tailandia, un estudio comparó los nombres de marca de tabletas y cápsulas registradas como medicamentos peligrosos o especialmente controlados, dos categorías legales de ese país [5]. Encontró 1668 nombres de marca repetidos [5]. El análisis se hizo sobre los productos registrados en 2012 ante la autoridad sanitaria de ese país [5].',
        'En el 62,9 % de los casos, el mismo fabricante usaba el mismo nombre con el mismo principio activo en varios registros [5]. En el 36,9 %, fabricantes distintos usaban el mismo nombre para el mismo principio activo [5].',
        'Hubo cuatro nombres de marca que distintos fabricantes usaban para principios activos diferentes [5]. Los autores recomiendan mejorar el registro de productos para proteger a los pacientes [5].',
        'La lección sirve en cualquier país. Extender una marca conocida a productos nuevos es una práctica generalizada [2]. Pero cada nuevo producto bajo ese nombre suma una posibilidad de confusión en el mostrador.',
      ],
    },
    {
      titulo: 'Etiquetas que se leen mejor',
      parrafos: [
        'Muchos consumidores no miran más allá de la cara frontal del empaque cuando eligen un producto de venta libre [6]. Un experimento con adultos de 65 años o más probó dos cambios en etiquetas de analgésicos ficticios [6]. Los participantes debían tener experiencia comprando y manejando sus propios medicamentos [6].',
        'En Estados Unidos, la norma ya fija el contenido y el formato de las etiquetas de venta libre [6]. Aun así, las etiquetas actuales comunican mal el riesgo. Una razón es que pocos consumidores leen el principio activo y las advertencias al comprar [6].',
        'Cada experimento reclutó a 60 participantes [6]. Resaltar el principio activo y las advertencias, y poner una advertencia en la cara frontal, aumentó la atención a esa información [6]. Los autores creen que esto puede reducir errores de medicación [6].',
        'Otra estrategia son las letras altas: escribir en mayúsculas la parte distinta de dos nombres parecidos. Las guías de las agencias de Estados Unidos y Europa no dan un consejo concluyente para evitar estos errores [4]. Una revisión encontró 16 estudios sobre cómo evitar errores por etiquetas parecidas; 11 evaluaron las letras altas [4].',
        'En seis estudios, las letras altas redujeron los errores, pero uno mostró más errores [4]. Casi todos se hicieron en laboratorio, y un estudio en un hospital no mostró efecto [4]. La estrategia ayuda a leer, pero no basta sola. En un estudio, el código de colores tampoco evitó que se confundieran jeringas [4].',
      ],
    },
    {
      titulo: 'Lo que dice la norma colombiana',
      parrafos: [
        'En Colombia, el nombre de un medicamento no puede prestarse a confusión con el de otros productos [3]. Tampoco puede indicar de forma expresa su uso o sus indicaciones [3]. Solo se admite una cifra en el nombre para indicar la concentración o para diferenciar productos con el mismo nombre básico [3].',
        'Si un medicamento se vende con nombre de marca, su etiqueta debe mostrar el nombre genérico [3]. En los medicamentos esenciales, el nombre genérico debe tener el mismo tamaño que la marca [3].',
        'La publicidad de un medicamento no puede inducir a error o confusión sobre su composición ni sus características [8]. Y quien dispensa debe verificar que lo entregado corresponda a lo prescrito [7]. El contenido de las etiquetas y los empaques requiere además la aprobación del Invima [3].',
        'Con esto, Acosta actúa. Separa en el estante las concentraciones del antihipertensivo y les pone un aviso. Ubica las versiones de Gripanol con un rótulo que dice qué contiene cada una. Y entrena al equipo para preguntar qué otros medicamentos toma el cliente.',
        'Además, Acosta acuerda con su equipo una revisión mensual de la estantería. Cada vez que llega un producto nuevo de una línea conocida, alguien compara su caja con las que ya están. Si se parecen, lo separan y lo rotulan antes de exhibirlo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Factores que contribuyeron a errores de dispensación',
      alt: 'Barras con el porcentaje de errores de dispensación en Finlandia en que contribuyó cada factor: personal 36 %, empaques parecidos 26 % y nombres parecidos 21 %.',
      eje: 'Errores reportados, en %',
      barras: [
        { etiqueta: 'Factores del personal', valor: 36, rotulo: '36 %', tono: 'normal' },
        { etiqueta: 'Empaques parecidos', valor: 26, rotulo: '26 %', tono: 'alerta' },
        { etiqueta: 'Nombres parecidos', valor: 21, rotulo: '21 %', tono: 'alerta' },
      ],
      nota: 'Un error podía tener más de un factor. 19.550 errores reportados entre 2015 y 2020.',
      fuente: 'Mäkinen y otros, 2024 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Cómo detectar el riesgo de confusión en la estantería',
      alt: 'Tabla con cinco señales de riesgo de confusión, qué revisar y qué hacer.',
      columnas: ['Señal', 'Qué revisar', 'Qué hacer'],
      filas: [
        ['Cajas iguales en varias concentraciones', 'La concentración en la cara frontal', 'Separarlas en el estante y rotularlas'],
        ['Nombres con sufijos', 'Si dice plus, forte o noche', 'Leer el nombre completo al dispensar'],
        ['Marca paraguas', 'Los principios activos de cada versión', 'Rotular qué contiene cada una'],
        ['Cambio de fabricante', 'Si el paciente conoce otra caja', 'Avisarle del cambio'],
        ['Combinación con analgésico', 'Si trae acetaminofén', 'Preguntar qué más toma'],
      ],
      fuente: 'Mäkinen y otros, 2024 [1], y McCoul, 2020 [2].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Este producto puede confundirse?',
      alt: 'Flujo de dos preguntas para decidir si un producto de la estantería tiene riesgo de confusión.',
      preguntas: [
        {
          pregunta: '¿Comparte nombre o diseño con otro producto de la estantería?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'alerta', sigue: true },
            { cuando: 'No', hacer: 'Ordénalo según su categoría.', tono: 'bien' },
          ],
        },
        {
          pregunta: '¿Tienen distinta concentración o distintos principios activos?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sepáralos, rotula la diferencia y verifica al dispensar [7].', tono: 'alerta' },
            { cuando: 'No', hacer: 'Pueden ir juntos; revisa solo la presentación.', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La marca no dice qué contiene',
      texto: 'Bajo un mismo nombre puede haber productos con principios activos distintos. Antes de recomendar o entregar una versión, lee el nombre genérico de la etiqueta, no solo la marca.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'En Finlandia, ¿en qué porcentaje de los errores de dispensación contribuyeron los empaques parecidos?',
      opciones: [
        { texto: 'En el 26 %.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'En menos del 5 % de los errores.', correcta: false, retro: 'Fue el segundo factor más frecuente.' },
        { texto: 'En todos, sin excepción alguna.', correcta: false, retro: 'Hubo otros factores, como el personal.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué encontró el inventario de productos nasales y para la gripa de venta libre?',
      opciones: [
        { texto: 'Que cada marca tenía un solo producto.', correcta: false, retro: 'Las 14 marcas sumaban 211 productos.' },
        { texto: 'Muchos productos bajo pocos nombres y pocos activos.', correcta: true, retro: 'Exacto: 211 productos con solo 8 principios activos además de los analgésicos [2].' },
        { texto: 'Que los principios activos eran casi siempre únicos.', correcta: false, retro: 'Las combinaciones eran frecuentes.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: '¿Qué muestra la evidencia sobre las letras altas?',
      opciones: [
        { texto: 'Que eliminan cualquier error de confusión en farmacias y hospitales.', correcta: false, retro: 'Un estudio mostró más errores y otro no mostró efecto.' },
        { texto: 'Que ayudan a leer, pero no bastan solas.', correcta: true, retro: 'Correcto [4].' },
        { texto: 'Que nunca se han probado en estudios.', correcta: false, retro: 'La revisión encontró 11 estudios sobre ellas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Revisa el acetaminofén', texto: 'Abre la ficha del acetaminofén y anota su dosis máxima. Piensa cuántos productos para la gripa de tu estantería lo contienen.', boton: 'Ver el acetaminofén', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Practica con un caso', texto: 'Una intoxicación por acetaminofén puede empezar con dos productos que lo contienen. Revisa el caso clínico.', boton: 'Ir al caso', ruta: '/casos-clinicos/intoxicacion-por-acetaminofen' },
  ],
  ejemploResuelto: {
    titulo: 'Acosta revisa su estantería',
    enunciado: 'Acosta tiene dos concentraciones de un antihipertensivo en cajas casi iguales y tres versiones de Gripanol con distinta composición.',
    pasos: [
      { titulo: 'Detectar', accion: 'Identifica los productos que comparten nombre o diseño.', porque: 'Los empaques y nombres parecidos contribuyen a muchos errores [1].' },
      { titulo: 'Separar', accion: 'Ubica las concentraciones en lugares distintos y les pone un aviso visible.', porque: 'Las cajas iguales para distintas concentraciones fueron un ejemplo frecuente de error [1].' },
      { titulo: 'Rotular', accion: 'Pone junto a cada versión de Gripanol un rótulo con sus principios activos.', porque: 'La marca no dice qué contiene cada producto [2].' },
      { titulo: 'Verificar', accion: 'Entrena al equipo para leer el nombre completo y preguntar qué más toma el cliente.', porque: 'Quien dispensa debe verificar lo que entrega [7].' },
    ],
    conclusion: 'La estantería deja de confundir y el equipo tiene un método para detectar el riesgo.',
  },
  practica: {
    titulo: 'El nuevo jarabe de la línea',
    objetivo: [2, 4],
    enunciado: 'Un laboratorio lanza una versión plus de un jarabe para la tos muy conocido, con el mismo diseño pero un principio activo adicional.',
    preguntas: [
      '¿Qué riesgo trae esa versión para el comprador?',
      '¿Qué debe mostrar la etiqueta según la norma?',
      '¿Qué haces en la estantería?',
    ],
    pistas: [
      'Piensa en lo que hallaron en Nueva Orleans.',
      'Recuerda la regla del nombre genérico.',
      'Revisa la tabla de señales de riesgo.',
    ],
    solucion: [
      'Que lo compre creyendo que es el mismo producto de siempre [2].',
      'El nombre genérico de sus principios activos [3].',
      'Separarla de la versión original y rotular la diferencia [1].',
    ],
  },
  caso: {
    titulo: 'La señora del Gripanol',
    objetivo: [1, 2, 4],
    contexto: 'La señora le dio a su hijo Gripanol Noche y, además, acetaminofén aparte. Ahora vuelve a la droguería preocupada.',
    pregunta: '¿Qué hace Acosta?',
    opciones: [
      { texto: 'Le cambia la caja por Gripanol Día y le dice que no se preocupe.', correcta: false, retro: 'Primero hay que saber si hubo una dosis excesiva.' },
      { texto: 'Revisa la composición y la dosis total, y orienta si debe consultar.', correcta: true, retro: 'Correcto: la marca no dice qué contiene y puede haber duplicación [2,7].' },
      { texto: 'Le explica que todas las versiones de Gripanol son iguales por dentro.', correcta: false, retro: 'Las versiones comparten nombre, pero no composición.' },
    ],
  },
  errores: [
    { error: 'Ordenar juntas todas las concentraciones porque son la misma marca.', correccion: 'Las cajas iguales para distintas concentraciones contribuyen a errores [1].' },
    { error: 'Recomendar por marca sin leer el principio activo.', correccion: 'Bajo un mismo nombre hay productos con activos distintos [2].' },
    { error: 'Confiar en que las letras altas resuelven la confusión.', correccion: 'Ayudan a leer, pero la evidencia en la práctica es limitada [4].' },
    { error: 'No avisar al paciente cuando cambia el fabricante del genérico.', correccion: 'Los errores ligados a la sustitución por genéricos aumentaron [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué terminaciones de nombres aparecieron en los errores reportados en Finlandia?', respuesta: 'Terminaciones como comp, plus o forte.' },
    { objetivo: 2, pregunta: '¿Cuántos productos sumaban las 14 marcas más comunes del inventario de Nueva Orleans?', respuesta: '211 productos distintos.' },
    { objetivo: 3, pregunta: '¿Qué cambios en la etiqueta aumentaron la atención de los adultos mayores?', respuesta: 'Resaltar el principio activo y las advertencias, y poner una advertencia en la cara frontal.' },
    { objetivo: 3, pregunta: '¿Qué tecnología se asoció con menos errores por empaques parecidos en Finlandia?', respuesta: 'El escaneo del código bidimensional de cada caja al dispensar.' },
    { objetivo: 4, pregunta: '¿Qué debe mostrar la etiqueta de un medicamento vendido con nombre de marca?', respuesta: 'El nombre genérico; en los esenciales, del mismo tamaño que la marca.' },
  ],
  resumen: [
    'Los empaques y nombres parecidos contribuyen a una parte grande de los errores de dispensación [1].',
    'Una marca paraguas agrupa productos con principios activos distintos; el nombre no dice qué contienen [2].',
    'Resaltar el activo, separar en el estante y escanear al dispensar reducen la confusión [1,6].',
    'En Colombia, los nombres no pueden prestarse a confusión y la etiqueta debe mostrar el genérico [3].',
  ],
  referencias: [MAKINEN, MCCOUL, DEC677_ROTULOS, LARMENE, NAPAPORN, HARBEN, DEC2200SF, RES1896],
  keywords: ['marcas paraguas', 'empaques parecidos', 'errores de dispensación', 'medicamentos de nombre parecido', 'seguridad del paciente', 'marketing en droguerías'],
};
