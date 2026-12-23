/**
 * Unidad 1, clase 1. Qué hace distinto al marketing de medicamentos.
 *
 * Fuentes leídas completas: la Resolución 1896 de 2023, el capítulo V del
 * Decreto 334 de 2022, el artículo 458 de la Ley 9 de 1979, los artículos 156
 * y 177 de la Ley 100 de 1993 y la Resolución 4320 de 2004, derogada, todos en
 * la compilación jurídica del INVIMA. Artículos leídos completos en PMC:
 * Agudelo-González, 2024; Lee y otros, 2024; Spurling y otros, 2010. Leídos en
 * el resumen de PubMed: Harben y otros, 2021; Mintzes y otros, 2026;
 * Schwartz y Woloshin, 2019.
 *
 * Quintero, el analgésico y su campaña son ficticios. La etiqueta de la imagen
 * es de una marca inventada para un experimento.
 */
import { RES1896, HARBEN, AGUDELO, LEY9, LEY100, LEE, SPURLING, MINTZES, SCHWARTZ, DEC334, RES4320 } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: qué hace distinto al marketing de medicamentos',
  estiloCitas: 'vancouver',
  duracion: '30 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Fundamentos del Marketing Farmacéutico. Este curso es la puerta de entrada a la escuela. Hoy vas a responder una pregunta que parece sencilla: ¿por qué un medicamento no se vende como una gaseosa? La respuesta tiene tres partes, y las tres vuelven en cada clase. No necesitas experiencia en mercadeo. Solo trae una campaña que hayas visto y te haya llamado la atención.',
  },
  objetivo: 'Al terminar vas a poder explicar qué cambia cuando el producto es un medicamento y vas a revisar una idea de campaña con esas condiciones antes de producirla.',
  gancho: {
    titulo: 'La campaña que siempre funcionaba',
    texto: 'Quintero vendió gaseosas durante diez años. Ahora es gerente de producto en un laboratorio de Bogotá. Su primera tarea es lanzar un analgésico de venta libre. Llega con una idea que nunca le falló: un médico famoso, en bata, que mira a la cámara y dice «el alivio más rápido del mercado». Y para empujar la venta, un termo de regalo para el dependiente de droguería que más cajas despache. Su jefa le pide una semana antes de aprobarla. Quintero no entiende la demora. Guarda las tres piezas de su idea: el médico, la frase y el termo.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/instituciones.webp', ancho: 1000, alto: 667,
      alt: 'Una mujer presenta unas gráficas a varias personas sentadas alrededor de una mesa de reuniones.',
      pie: 'Una idea de campaña se discute antes de producirse. En medicamentos, esa reunión incluye una pregunta que en otros mercados casi no existe: ¿esto se puede decir?',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/etiqueta-de-venta-libre-con-datos-del-medicamento.webp', ancho: 786, alto: 446,
      credito: { fuente: 'Harben AL, Kashy DA, Esfahanian S, et al. Cogn Res Princ Implic. 2021;6:40, figura 1', url: 'https://doi.org/10.1186/s41235-021-00307-z', licencia: 'CC BY 4.0' },
      alt: 'Caja de una marca inventada de descongestionante con el principio activo y una advertencia en la cara principal, y al lado la etiqueta completa con usos, advertencias e instrucciones.',
      pie: 'La caja de una marca inventada para un experimento en Estados Unidos. Las flechas azules señalan el principio activo y una advertencia puesta en el frente. Los investigadores probaron si así las personas mayores de sesenta y cinco años notaban mejor la información crítica. La notaron mejor que con las etiquetas comunes.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/anuncio-de-pildoras-con-testimonio-1919.webp', ancho: 750, alto: 1368,
      credito: { fuente: 'Agudelo-González ÁL. Hist Cienc Saude Manguinhos. 2024;31:e2024011, figura 1', url: 'https://doi.org/10.1590/S0104-59702024000100011', licencia: 'CC BY 4.0' },
      alt: 'Anuncio de prensa de 1919 con dos mujeres sentadas. Una se ve cansada y la otra, elegante, le recomienda unas píldoras. El texto enumera síntomas que desaparecieron.',
      pie: 'Anuncio publicado en la prensa colombiana el 26 de agosto de 1919. Una amiga le cuenta a otra que estaba «abatida, agotada, sin fuerzas» hasta que tomó unas píldoras. Remata: «Tú sufres lo mismo. ¿Por qué no las pruebas?». Testimonio, lista de síntomas y empujón a automedicarse: hoy las tres cosas están reguladas.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/perfil-de-medico-en-documento-de-ventas-de-opioides.webp', ancho: 669, alto: 501,
      credito: { fuente: 'Lee C, Tsui A, Xu S, et al. BMC Public Health. 2024;24:2153, figura 4', url: 'https://doi.org/10.1186/s12889-024-19642-z', licencia: 'CC BY 4.0' },
      alt: 'Diapositiva en inglés titulada perfil del médico, con el nombre tachado. Enumera su personalidad, si es accesible, sus puntos sensibles, si habla para la competencia y cómo lo ven sus colegas.',
      pie: 'Diapositiva interna de 2014 de una empresa que vendía un aerosol de fentanilo en Estados Unidos. Se conoció por un juicio. Describe a un médico: «tranquilo», «muy accesible», y como punto sensible, «la religión». El blanco de la venta no era el paciente. Era quien firmaba la fórmula.',
    },
  ],
  activacion: [
    { pregunta: 'Piensa en la última gaseosa que compraste y en el último medicamento. ¿En cuál de las dos compras podías saber, al terminar, si habías elegido bien?', respuesta: 'En la gaseosa, casi siempre: te gustó o no. En el medicamento, muchas veces no. Si el dolor se fue, quizá se habría ido solo. Si apareció un efecto adverso, quizá no lo relacionas.' },
    { pregunta: '¿Quién decidió el último medicamento que tomaste: tú, un médico, un farmacéutico o un anuncio?', respuesta: 'Casi nunca decide una sola persona. Esa es la segunda condición que vas a estudiar hoy.' },
  ],
  objetivos: [
    'Explicar por qué quien compra un medicamento no puede juzgarlo como juzga otros productos.',
    'Reconocer que en el medicamento quien elige, quien usa y quien paga pueden ser personas distintas.',
    'Interpretar lo que muestran las revisiones sobre el efecto de la promoción en la prescripción.',
    'Identificar los principios que la Resolución 1896 de 2023 exige a toda comunicación de medicamentos.',
    'Revisar una idea de campaña con estas condiciones antes de producirla.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Asimetría de información', definicion: 'Una de las partes sabe mucho más que la otra sobre lo que se negocia. La norma colombiana prohíbe aprovechar la falta de información del consumidor [1].' },
    { icono: 'Target', termino: 'Promoción', definicion: 'Toda actividad informativa y de persuasión que busca inducir la prescripción, la dispensación, la compra o el uso de un medicamento, sea cual sea el medio [1].' },
    { icono: 'Globe', termino: 'Publicidad', definicion: 'Toda comunicación que promueve, directa o indirectamente, la venta de medicamentos con información que influye en las decisiones de consumo [1].' },
    { icono: 'FileText', termino: 'Información no publicitaria', definicion: 'La información técnica y científica aprobada en el registro sanitario. No puede llevar mensajes promocionales [1].' },
    { icono: 'Tag', termino: 'Condición de venta', definicion: 'La que el INVIMA asigna en el registro sanitario: bajo fórmula facultativa o de venta libre. De ella depende a quién se le puede hablar [1].' },
  ],
  mapa: {
    centro: 'Qué hace distinto al marketing de medicamentos',
    ramas: [
      { titulo: 'Asimetría', icono: 'Scale', nodos: ['Quien compra sabe menos', 'No se prueba antes', 'El error se paga en salud'] },
      { titulo: 'Decisión repartida', icono: 'Users', nodos: ['Prescribe', 'Dispensa', 'Paga', 'Usa'] },
      { titulo: 'Evidencia', icono: 'LineChart', nodos: ['La promoción mueve la fórmula', 'Regalos y pagos, peor calidad', 'Más gasto, menos sanciones'] },
      { titulo: 'Reglas', icono: 'Gavel', nodos: ['Decreto 334 de 2022', 'Resolución 1896 de 2023', 'Control posterior del INVIMA'] },
      { titulo: 'El profesional', icono: 'BadgeCheck', nodos: ['Vende con evidencia', 'Revisa antes de producir', 'Mide lo que cambia'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un producto que el comprador no puede juzgar solo',
      parrafos: [
        'Cuando compras una gaseosa, tú eres el juez. La pruebas y sabes si te gustó. Con un medicamento pasa algo distinto: muchas veces no puedes saber si funcionó. El dolor de cabeza se pudo ir solo. La gripa se cura con o sin jarabe. Y el daño, cuando llega, puede tardar meses.',
        'A eso se le llama asimetría de información. Quien fabrica, prescribe o vende sabe mucho más que quien usa. En otros mercados esa diferencia se corrige con la experiencia del comprador. En el medicamento, la experiencia engaña con frecuencia.',
        'La norma colombiana lo reconoce de forma expresa. Prohíbe que la publicidad de medicamentos abuse de la confianza del consumidor o se aproveche de su falta de información e inexperiencia [1]. Ninguna regla de las gaseosas dice algo parecido.',
        'Ni siquiera la información obligatoria se lee sola. En un experimento con personas mayores, la mayoría no se fijaba en el principio activo ni en las advertencias de la caja [2]. Al resaltarlas y ponerlas al frente, la atención mejoró. Lo que se dice importa. Cómo y dónde se dice también.',
      ],
    },
    {
      titulo: 'Lo que enseñó un siglo de anuncios',
      parrafos: [
        'Esta preocupación no es nueva. Un historiador colombiano revisó los anuncios de medicamentos de la prensa del país entre 1903 y 1945. Encontró las mismas tres armas una y otra vez: el testimonio de una mujer curada, la lista de síntomas para que la lectora se reconociera y la voz genérica de un médico [3].',
        'Las fórmulas eran secretas. Ningún comprador sabía qué tomaba. Algunos de esos productos para el dolor del parto eran derivados de la morfina, y causaban que los recién nacidos dejaran de respirar [3]. El anuncio prometía alivio. El riesgo no aparecía en ninguna parte.',
        'Funcionaban tan bien que un mismo aviso se publicó sin cambiar una coma en 1903 y otra vez en 1929 [3]. Desde finales de los años veinte, el cuerpo médico presionó al gobierno para regular ese mercado [3]. Medio siglo después, la Ley 9 de 1979 le encargó al Ministerio de Salud reglamentar la publicidad de los productos farmacéuticos [4].',
        'Mira el anuncio de 1919 que acompaña esta sección. Si Quintero lo viera, reconocería su propia idea: alguien con autoridad que garantiza el resultado. Han pasado más de cien años. La tentación sigue intacta.',
      ],
    },
    {
      titulo: 'Quien elige no siempre es quien usa ni quien paga',
      parrafos: [
        'En una tienda, quien elige, quien paga y quien consume suelen ser la misma persona. En el medicamento esos papeles se separan. El médico elige con la fórmula. La droguería dispensa. El paciente lo toma. Y muchas veces paga un tercero.',
        'En Colombia, ese tercero tiene nombre. La Ley 100 de 1993 creó un plan de salud para todos los afiliados que incluye medicamentos esenciales [5]. Las entidades promotoras de salud deben garantizar que ese plan llegue a sus afiliados [5]. Así, el que usa el medicamento muchas veces no ve su precio.',
        'Esa separación cambia a quién se le habla. Una empresa de opioides en Estados Unidos lo entendió con crudeza. Sus documentos internos, revelados en un juicio, muestran que buscaba médicos con poca experiencia en dolor y clínicas con menos controles [6]. Hacía perfiles de cada médico, con sus puntos sensibles, y les pagaba a los que más formulaban para dar charlas a sus colegas [6].',
        'Sus directivos fueron declarados culpables en 2019, y la empresa pagó 225 millones de dólares para cerrar los cargos [6]. El caso muestra el extremo. La lección vale para todos: cuando quien decide no es quien sufre la consecuencia, la tentación de influir crece.',
      ],
    },
    {
      titulo: 'Lo que muestra la investigación sobre la promoción',
      parrafos: [
        'Mucha gente cree que los médicos son inmunes a la promoción. La evidencia no lo apoya. Una revisión de 2010 reunió cincuenta y ocho estudios sobre la información que los laboratorios dan a los médicos [7]. Treinta y ocho estudios encontraron que los médicos expuestos formulaban con más frecuencia. Con raras excepciones, la exposición se asoció con fórmulas más frecuentes, más costosas o de menor calidad, o con ningún cambio. Los autores no hallaron evidencia de una mejora neta [7].',
        'Una revisión Cochrane de 2026 amplió la mirada a noventa y tres estudios [8]. Recibir regalos y pagos de la industria se asoció con fórmulas menos apropiadas y más numerosas. Casi nueve de cada diez estudios eran de Estados Unidos [8]. Falta saber cuánto de eso se repite en Colombia.',
        'La escala ayuda a entender por qué importa. En Estados Unidos, el gasto en mercadeo médico pasó de diecisiete mil setecientos a veintinueve mil novecientos millones de dólares entre 1997 y 2016 [9]. Lo que más creció fue la publicidad al público. Lo que más se gastó fue la promoción a profesionales, y dentro de ella, las muestras gratis [9].',
        'Un dato más incomoda. En esos mismos años, las piezas enviadas a revisión de la autoridad casi se triplicaron. Las cartas por publicidad engañosa bajaron de ciento cincuenta y seis a once [9]. Más publicidad y menos vigilancia no es una buena combinación.',
      ],
    },
    {
      titulo: 'Las reglas colombianas en pocas palabras',
      parrafos: [
        'Todo empieza por la condición de venta que el INVIMA asigna en el registro sanitario. Si el medicamento se vende con fórmula, su publicidad solo puede llegar a los profesionales que prescriben, por canales restringidos [10]. Está prohibida en medios masivos, plataformas digitales y redes sociales [10].',
        'Si es de venta libre, sí puede anunciarse al público, con requisitos. Hasta 2023, esa publicidad necesitaba autorización previa del INVIMA [11]. El Decreto 334 de 2022 dispuso que ya no la requiriera, y el instituto la vigila después de publicada [10]. Hay que informarle de cada pieza antes de difundirla [1].',
        'La Resolución 1896 de 2023 es la norma vigente. Rige desde el 1 de enero de 2024 y derogó la anterior [1]. Sus principios valen para toda comunicación. Debe favorecer el uso racional, promover la consulta al profesional y la lectura del inserto, y no sugerir que el producto evita ir al médico [1]. Debe ser veraz, equilibrada y completa [1].',
        'Tres reglas tocan de frente la idea de Quintero. La publicidad no puede apoyarse en recomendaciones ni testimonios de profesionales de la salud [1]. No puede atribuir como exclusivas características que cumplen todos los medicamentos, ni exagerar sus bondades [1]. Y ninguna promoción de venta libre puede dar incentivos en dinero o en especie al personal que vende el producto [1].',
      ],
    },
    {
      titulo: 'Qué clase de profesional busca formar este curso',
      parrafos: [
        'Nada de esto significa que el marketing farmacéutico sobre. La gente necesita saber que un producto existe, para qué sirve y cómo se usa bien. La propia norma le pide a la comunicación que eduque y que promueva el buen uso [1]. Esa es una tarea de marketing.',
        'El curso tiene cuatro unidades. En esta vas a conocer el mercado y a quién decide. En la segunda, a investigar al paciente y al profesional y a construir una propuesta de valor que la evidencia sostenga. En la tercera, el producto a lo largo de su vida, con los genéricos y el precio. En la cuarta armarás un plan y lo medirás por lo que cambia, no por lo que se hizo [1,7].',
        'Vuelve Quintero. Al final de la semana entiende la demora. El médico en bata está prohibido. La frase del alivio más rápido necesita una prueba que no tiene, y aun con ella se acerca a la exageración. El termo para el dependiente es justo el incentivo que la norma excluye [1]. Su jefa no le negó la campaña. Le pidió una mejor.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Tres condiciones que cambian el marketing',
      alt: 'Tres recuadros: asimetría de información, decisión repartida y regulación. Juntos explican por qué un medicamento no se comunica como un producto de consumo.',
      nodos: [
        { icono: 'Scale', titulo: 'Asimetría de información', efecto: 'El comprador no puede juzgar solo', texto: 'No sabe si funcionó ni qué riesgo corre. Por eso se prohíbe aprovechar su falta de información.', tono: 'alerta' },
        { icono: 'Users', titulo: 'Decisión repartida', efecto: 'Elige uno, usa otro, paga un tercero', texto: 'El mensaje cambia según se dirija a quien prescribe, a quien dispensa o a quien usa.', tono: 'normal' },
        { icono: 'Gavel', titulo: 'Regulación', efecto: 'Qué, a quién y por dónde', texto: 'La condición de venta decide si se puede hablarle al público o solo al profesional.', tono: 'normal' },
      ],
      resultado: 'Una idea de campaña se revisa con las tres antes de producirse. Si falla en una, no se lanza.',
      nota: 'Elaboración propia con los principios de la Resolución 1896 de 2023 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'De los anuncios de prensa a la norma vigente',
      alt: 'Línea de tiempo de 1903 a 2024 con siete momentos de la publicidad y la regulación de medicamentos en Colombia.',
      hitos: [
        { cuando: '1903', titulo: 'Un aviso que no cambia', texto: 'Se publica un anuncio de un tónico que aparecerá idéntico en 1929 [3].', tono: 'normal' },
        { cuando: '1919', titulo: '«Yo estaba como tú»', texto: 'Testimonio, síntomas y una invitación a automedicarse [3].', tono: 'alerta' },
        { cuando: 'Finales de los años veinte', titulo: 'Los médicos piden reglas', texto: 'El cuerpo médico presiona para regular los medicamentos de patente [3].', tono: 'normal' },
        { cuando: '1979', titulo: 'Ley 9', texto: 'Encarga al Ministerio de Salud reglamentar la publicidad de productos farmacéuticos [4].', tono: 'bien' },
        { cuando: '2004', titulo: 'Resolución 4320', texto: 'La publicidad de venta libre requiere autorización previa del INVIMA [11].', tono: 'normal' },
        { cuando: '2022', titulo: 'Decreto 334', texto: 'Dispone eliminar la aprobación previa. Queda el control posterior [10].', tono: 'normal' },
        { cuando: '2024', titulo: 'Resolución 1896', texto: 'Empieza a regir la norma vigente, que derogó la de 2004 [1].', tono: 'bien' },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Gasto en mercadeo médico en Estados Unidos, 1997 y 2016',
      alt: 'Cuatro barras. Mercadeo médico total: 17,7 mil millones de dólares en 1997 y 29,9 en 2016. Publicidad al público: 2,1 en 1997 y 9,6 en 2016.',
      eje: 'Miles de millones de dólares de 2016',
      barras: [
        { etiqueta: 'Total, 1997', valor: 17.7, rotulo: '17,7', tono: 'normal' },
        { etiqueta: 'Total, 2016', valor: 29.9, rotulo: '29,9', tono: 'alto' },
        { etiqueta: 'Publicidad al público, 1997', valor: 2.1, rotulo: '2,1', tono: 'normal' },
        { etiqueta: 'Publicidad al público, 2016', valor: 9.6, rotulo: '9,6', tono: 'alto' },
      ],
      nota: 'Incluye medicamentos, campañas sobre enfermedades, servicios de salud y pruebas de laboratorio. En Colombia no se permite anunciar al público medicamentos con fórmula.',
      fuente: 'Schwartz y Woloshin, 2019 [9].',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Un producto de consumo frente a un medicamento',
      alt: 'Tabla que compara un producto de consumo y un medicamento en cinco aspectos: quién elige, cómo se juzga, qué se puede prometer, a quién se le habla y quién responde.',
      columnas: ['Aspecto', 'Producto de consumo', 'Medicamento'],
      filas: [
        ['Quién elige', 'Quien compra', 'Con fórmula, el prescriptor; sin fórmula, el usuario con consejo'],
        ['Cómo se juzga', 'Por la experiencia propia', 'Por la evidencia; la experiencia engaña'],
        ['Qué se puede prometer', 'Lo que el mercado crea', 'Solo lo aprobado en el registro sanitario'],
        ['A quién se le habla', 'A cualquiera, por cualquier medio', 'Depende de la condición de venta'],
        ['Testimonios', 'Permitidos', 'Prohibidos si son de profesionales de la salud'],
        ['Quién responde', 'La marca', 'El titular, el tercero, el influenciador y quien difunde'],
      ],
      fuente: 'Decreto 334 de 2022 y Resolución 1896 de 2023 [10,1].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'La norma derogada no se cita',
      texto: 'La Resolución 4320 de 2004 dejó de regir. Si un manual interno todavía la nombra, está desactualizado: la vigente es la 1896 de 2023.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una persona toma un jarabe para la tos y a los cinco días se siente bien. Concluye que el jarabe funcionó. ¿Qué falla en ese razonamiento?',
      opciones: [
        { texto: 'Nada, porque la mejoría ocurrió después de tomar el jarabe.', correcta: false, retro: 'Que algo pase después no prueba que lo haya causado. Muchas toses mejoran solas en esos días.' },
        { texto: 'Que la tos pudo mejorar sola, y su experiencia no lo distingue.', correcta: true, retro: 'Eso es. Por eso el comprador de medicamentos no puede juzgar como juzga una gaseosa.' },
        { texto: 'Que debió tomar el jarabe por más días para estar seguro.', correcta: false, retro: 'Más días no resuelven el problema. Seguiría sin saber qué habría pasado sin el jarabe.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Qué encontraron las dos revisiones sobre la promoción dirigida a los médicos?',
      opciones: [
        { texto: 'Que los médicos no cambian su prescripción por la promoción.', correcta: false, retro: 'Las revisiones encontraron cambios: fórmulas menos apropiadas, más numerosas o más costosas.' },
        { texto: 'Que la promoción mejora la calidad de la prescripción en general.', correcta: false, retro: 'La revisión de 2010 no halló evidencia de una mejora neta en la prescripción.' },
        { texto: 'Que se asocia con peor calidad, más cantidad o más costo, o con nada.', correcta: true, retro: 'Correcto. Son asociaciones, casi todas de Estados Unidos, pero apuntan en la misma dirección.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un anuncio de un antigripal de venta libre dice: «Con esto no tendrá que ir al médico». ¿Qué principio de la Resolución 1896 de 2023 rompe?',
      opciones: [
        { texto: 'El que pide no sugerir que el producto evita consultar a un profesional.', correcta: true, retro: 'Exacto. La norma pide promover la consulta, no reemplazarla.' },
        { texto: 'El que exige incluir el precio del producto en pesos colombianos.', correcta: false, retro: 'El precio se exige en la venta por sitios web, no como principio de toda publicidad.' },
        { texto: 'Ninguno, porque los productos de venta libre se compran sin fórmula.', correcta: false, retro: 'Que no requiera fórmula no permite decir que reemplaza la consulta.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Mira qué información trae un analgésico de venta libre', texto: 'Abre la ficha del acetaminofén y busca sus advertencias. Piensa cuáles de ellas lee de verdad quien lo compra.', boton: 'Ver acetaminofén', ruta: '/vademecum/acetaminofen' },
    { titulo: 'Pon a prueba lo que sabes de norma', texto: 'Responde el examen de asuntos regulatorios y anota las preguntas sobre publicidad que te costaron.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Revisar la idea de Quintero antes de producirla',
    enunciado: 'La campaña tiene tres piezas: un médico en bata que recomienda el analgésico, la frase «el alivio más rápido del mercado» y un termo para el dependiente que más venda. El producto es de venta libre.',
    pasos: [
      { titulo: 'Confirma la condición de venta', accion: 'El registro sanitario dice venta libre. Se puede anunciar al público, informando antes al INVIMA cada pieza.', porque: 'Si fuera de venta con fórmula, la campaña al público se acabaría aquí [10].' },
      { titulo: 'Revisa quién habla', accion: 'El médico en bata se retira. La publicidad no puede apoyarse en testimonios de profesionales de la salud.', porque: 'La autoridad del profesional pesa justo porque el comprador no puede juzgar solo [1].' },
      { titulo: 'Revisa lo que se promete', accion: 'La frase se cambia por una indicación aprobada, dicha sin superlativos. Si se compara con otros, se necesita prueba y respeto por la competencia.', porque: 'No se puede exagerar ni atribuir como exclusivo lo que comparten otros productos [1].' },
      { titulo: 'Revisa el incentivo', accion: 'El termo para el dependiente se elimina. Se puede pensar en una promoción permitida para el consumidor, como un empaque con contenido adicional.', porque: 'Se prohíben los incentivos en dinero o en especie al personal que vende el producto [1].' },
      { titulo: 'Agrega lo obligatorio', accion: 'Se incluyen las leyendas: que es un medicamento, que no se exceda el consumo, el registro sanitario, leer la etiqueta y consultar si los síntomas persisten.', porque: 'Son las que exige la norma para la publicidad de venta libre [1].' },
    ],
    conclusion: 'La campaña sobrevive, pero distinta. Pierde el atajo de la autoridad y gana una promesa que se puede defender.',
  },
  practica: {
    titulo: 'El reel del antibiótico',
    objetivo: [2, 5],
    enunciado: 'Una agencia le propone a un laboratorio un video corto para redes sociales sobre su amoxicilina. Muestra a una madre que le da el jarabe a su hijo y dice: «Pídele a tu médico la de siempre». El laboratorio también quiere enviar el video, por correo, a los pediatras de su base de datos.',
    preguntas: [
      '¿Quién elige, quién usa y quién paga en este caso?',
      '¿Se puede publicar el video en redes sociales? ¿Por qué?',
      '¿Qué tendría que cambiar el material que se envía a los pediatras?',
    ],
    pistas: [
      'La amoxicilina se vende con fórmula médica.',
      'Revisa qué canales prohíbe el Decreto 334 de 2022 para estos medicamentos.',
      'La publicidad a prescriptores tiene contenidos obligatorios.',
    ],
    solucion: [
      'Elige el pediatra con la fórmula. Usa el niño, y su madre lo administra. Paga la familia o su entidad de salud, según el caso.',
      'No. La publicidad de medicamentos con fórmula está prohibida en redes sociales y medios masivos [10]. Además, el mensaje busca que la madre presione al médico.',
      'Debe llegar solo a profesionales que prescriben, de forma individual. Tiene que incluir indicaciones, contraindicaciones, efectos adversos, advertencias, el nombre genérico y la bibliografía en que se basa [10,1].',
    ],
  },
  caso: {
    titulo: 'La jefa de Quintero pide una sola decisión',
    objetivo: [4, 5],
    contexto: 'Después de la revisión, Quintero tiene una semana y presupuesto para cambiar solo una pieza antes del lanzamiento. Las otras dos se lanzarán como están. Su jefa le pide que elija cuál corregir primero.',
    pregunta: '¿Qué le recomiendas?',
    opciones: [
      { texto: 'Ninguna: lanzarlas todas y corregir si el INVIMA lo pide después.', correcta: false, retro: 'El control posterior no es un permiso. Cada pieza debe cumplir desde antes de salir, y el titular responde por ella.' },
      { texto: 'Corregir la frase del alivio más rápido, que es la más visible.', correcta: false, retro: 'La frase sí debe cambiar, pero dejar las otras dos supone lanzar dos infracciones claras.' },
      { texto: 'No lanzar con una sola corrección, porque las tres piezas incumplen.', correcta: true, retro: 'Correcto. El médico, la frase y el termo chocan con la norma. Se aplaza el lanzamiento o se lanza solo lo que cumple.' },
    ],
  },
  errores: [
    { error: 'Creer que un medicamento de venta libre se anuncia como cualquier producto.', correccion: 'Puede anunciarse al público, pero con las leyendas obligatorias, sin exagerar y avisando antes al INVIMA [1].' },
    { error: 'Pensar que, como ya no hay aprobación previa, cualquier pieza se puede publicar.', correccion: 'Se eliminó la aprobación previa, no la responsabilidad. El INVIMA vigila después y puede ordenar el retiro [10,1].' },
    { error: 'Suponer que los médicos no se dejan influir por la promoción.', correccion: 'Las revisiones encuentran asociaciones con fórmulas menos apropiadas, más numerosas o más costosas [7,8].' },
    { error: 'Usar la Resolución 4320 de 2004 como guía.', correccion: 'Fue derogada. La norma vigente es la Resolución 1896 de 2023, obligatoria desde enero de 2024 [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la experiencia propia no basta para juzgar un medicamento?', respuesta: 'Porque muchos síntomas mejoran solos y muchos daños tardan en aparecer. El usuario no puede saber qué habría pasado sin el producto.' },
    { objetivo: 2, pregunta: 'En un medicamento con fórmula, ¿quién elige, quién dispensa, quién usa y quién puede pagar?', respuesta: 'Elige el prescriptor, dispensa la droguería, usa el paciente y muchas veces paga la entidad de salud.' },
    { objetivo: 3, pregunta: '¿Qué se asoció con fórmulas menos apropiadas en la revisión Cochrane de 2026?', respuesta: 'Recibir regalos y pagos de la industria farmacéutica.' },
    { objetivo: 4, pregunta: '¿Cuál es la norma vigente sobre publicidad de medicamentos en Colombia y desde cuándo rige?', respuesta: 'La Resolución 1896 de 2023 del Ministerio de Salud. Es obligatoria desde el 1 de enero de 2024.' },
    { objetivo: 4, pregunta: '¿Puede un anuncio de venta libre usar el testimonio de un médico?', respuesta: 'No. La publicidad no puede apoyarse en recomendaciones ni testimonios de profesionales de la salud.' },
    { objetivo: 5, pregunta: '¿Qué tres preguntas haces antes de aprobar una pieza?', respuesta: 'Cuál es la condición de venta, si lo que se promete está aprobado y no se exagera, y si hay incentivos o voces prohibidas.' },
  ],
  resumen: [
    'Quien compra un medicamento no puede juzgarlo solo: la norma prohíbe aprovechar esa desventaja.',
    'Elige uno, usa otro y muchas veces paga un tercero. Por eso la promoción se dirige a quien decide.',
    'La promoción a profesionales se asocia con fórmulas de peor calidad, más numerosas o más costosas.',
    'La condición de venta decide a quién se le habla. La Resolución 1896 de 2023 fija los principios.',
    'Una campaña se revisa antes de producirse: quién habla, qué promete y qué incentiva.',
  ],
  referencias: [RES1896, HARBEN, AGUDELO, LEY9, LEY100, LEE, SPURLING, MINTZES, SCHWARTZ, DEC334, RES4320],
  keywords: ['marketing farmacéutico', 'publicidad de medicamentos', 'Resolución 1896 de 2023', 'asimetría de información', 'promoción de medicamentos', 'venta libre'],
};
