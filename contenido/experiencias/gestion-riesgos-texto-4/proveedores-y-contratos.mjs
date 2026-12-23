/**
 * Clase 26. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en el texto oficial descargado: Resolución 1160 de 2016, Anexo 1, numerales 7.1 a 7.17
 * y 8.7 a 8.9. De ahí salen la evaluación previa del proveedor según su historial y la naturaleza
 * del material, el derecho a auditar escrito en el contrato, la prohibición de subcontratar sin
 * autorización previa y la responsabilidad del contratante de evaluar la competencia del contratista.
 * Leído en el texto oficial: ICH Q9(R1), Anexo II.5.
 * Leído en lo que se cita: ICH Q7, capítulo 7; ICH Q10, sección 2.7.
 *
 * Los datos del tamizaje en Nigeria vienen del resumen del artículo de Lächele y colaboradores,
 * consultado en PubMed: 260 muestras; 4 falsificadas identificadas por inspección visual, sobre
 * todo por errores de ortografía en el etiquetado y nombres de fabricante no verificables; de las
 * 20 muestras que se desviaron más del 20 por ciento del contenido declarado en la valoración,
 * solo 7, el 35 por ciento, salieron no conformes en cromatografía en capa delgada; con el
 * análisis de imagen la sensibilidad subió al 62,5 por ciento y la especificidad bajó al 75,2.
 *
 * La planta de Riosucio, sus proveedores y sus personas son inventados. Los pesos del puntaje y
 * las bandas son un ejemplo: las escalas las decide cada empresa.
 * Cuentas comprobadas con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas26.py.
 */
import { R1160, Q9, Q7, Q10, LACHELE, HAUK } from './fuentes.mjs';

export default {
  titulo: 'Gestión de riesgos de proveedores y fabricantes por contrato',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Bienvenida, bienvenido a esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Hoy hablamos de lo que entra por la puerta de atrás de la planta y de lo que se fabrica fuera de ella. Vas a armar un puntaje para decidir a quién auditar, y vas a ver por qué los análisis de recepción atrapan menos de lo que uno cree.' },
  objetivo: 'El objetivo de esta clase es que sepas priorizar proveedores y fabricantes por contrato con un puntaje propio. También que conozcas cómo reparte la norma colombiana las obligaciones entre contratante y contratista.',
  gancho: {
    titulo: 'Cuarenta y ocho proveedores, seis auditorías',
    texto: 'La planta de Riosucio, en Caldas, tiene 48 proveedores aprobados y un fabricante por contrato que envasa uno de sus jarabes. Leonila, de calidad de proveedores, tiene presupuesto para seis auditorías en sitio al año. Modesto, el auditor, le propone empezar por los que quedan cerca, porque rinden más. Leonila hace otra cuenta: quiere empezar por aquellos cuyo error no detectaría nadie en su planta. Son listas muy distintas.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Dos profesionales de la salud revisando documentación técnica en un entorno de trabajo.',
      pie: 'Aprobar un proveedor es una decisión de calidad, no solo de compras. La norma colombiana le da al responsable de control de calidad una responsabilidad conjunta en esa aprobación.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/placas-sin-el-principio-activo-declarado.webp', ancho: 750, alto: 240,
      alt: 'Cuatro placas de cromatografía en capa delgada vistas bajo luz ultravioleta, con manchas de distinta intensidad en los carriles de referencia y de muestra.',
      pie: 'Placas de capa delgada de un tamizaje de medicamentos en Nigeria. Cada carril de muestra se compara con uno de referencia, y una mancha más débil sugiere menos principio activo del declarado [4].',
      credito: { fuente: 'Lächele M, Gabel J, Sunny-Abarikwu N, et al. J Pharm Policy Pract. 2024;17(1):2432471, figura 1', url: 'https://doi.org/10.1080/20523211.2024.2432471', licencia: 'CC BY 4.0', cambios: 'recorte para dejar solo las placas' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/caja-para-fotografiar-placas-bajo-luz-ultravioleta.webp', ancho: 676, alto: 234,
      alt: 'Caja de madera con una abertura para el teléfono y una lámpara ultravioleta, usada para fotografiar placas de cromatografía siempre en las mismas condiciones.',
      pie: 'La caja que estandariza la foto de la placa. El método de tamizaje mejora cuando las condiciones se controlan, pero sigue siendo tamizaje: no reemplaza un análisis completo [5].',
      credito: { fuente: 'Hauk C, Boss M, Gabel J, et al. Sci Rep. 2022;12:13433, figura 1', url: 'https://doi.org/10.1038/s41598-022-17527-y', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si analizas cada lote que recibes, ¿para qué auditar al proveedor?',
      respuesta: 'Porque los análisis de recepción no ven todo. Un tamizaje puede dejar pasar la mayoría de los productos con contenido fuera de rango, y ningún análisis muestra cómo se fabricó.',
    },
    {
      pregunta: '¿Quién responde si el fabricante por contrato subcontrata una etapa sin avisar?',
      respuesta: 'El contratista no puede subcontratar sin evaluación y autorización previa del contratante. Y el contratante sigue respondiendo por el producto que lleva su registro.',
    },
  ],
  objetivos: [
    'Construir un puntaje de riesgo de proveedores con criterios y pesos escritos.',
    'Asignar frecuencia y tipo de auditoría según ese puntaje y la capacidad real del equipo.',
    'Reconocer el límite de los análisis de recepción como control del riesgo de proveedor.',
    'Repartir las obligaciones entre contratante y contratista según la norma colombiana.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Evaluación previa', definicion: 'El análisis que se hace antes de aprobar a un proveedor. La norma pide tener en cuenta su historial y la naturaleza de los materiales que va a suministrar [1].' },
    { icono: 'Handshake', termino: 'Contratante', definicion: 'Quien encarga la fabricación o el análisis. Responde por evaluar si el contratista es competente y por darle toda la información necesaria [1].' },
    { icono: 'Factory', termino: 'Contratista', definicion: 'Quien fabrica o analiza por encargo. Debe tener instalaciones, equipos, conocimiento y personal para hacerlo, y la autorización de fabricación [1].' },
    { icono: 'FileSignature', termino: 'Contrato escrito', definicion: 'El documento que establece las responsabilidades de cada parte y cómo se libera cada lote. La norma lo exige y además pide que permita auditar al contratista [1].' },
    { icono: 'EyeOff', termino: 'Riesgo no detectable', definicion: 'El que tus controles de recepción no verían. Es el que más pesa al decidir a quién auditar en sitio.' },
  ],
  mapa: {
    centro: 'Proveedores y contratos',
    ramas: [
      { titulo: 'Antes de aprobar', icono: 'ClipboardList', nodos: ['Historial', 'Naturaleza del material', 'Auditoría si aplica'] },
      { titulo: 'Puntaje', icono: 'Calculator', nodos: ['Criticidad', 'Historial', 'Complejidad', 'Detección propia'] },
      { titulo: 'Plan de auditoría', icono: 'CalendarCheck', nodos: ['En sitio', 'Remota', 'Cuestionario'] },
      { titulo: 'Contrato', icono: 'FileSignature', nodos: ['Responsabilidades', 'Liberación', 'Derecho a auditar', 'Subcontratación'] },
      { titulo: 'Después', icono: 'TrendingUp', nodos: ['Desempeño', 'Rechazos', 'Revisión del puntaje'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que la norma ya decidió',
      parrafos: [
        'Antes de armar cualquier puntaje conviene leer lo que la Resolución 1160 ya dejó escrito, porque es más de lo que la mayoría recuerda.',
        'Los proveedores deben evaluarse antes de ser aprobados e incluidos en la lista. Esa evaluación tiene que tener en cuenta el historial del proveedor y la naturaleza de los materiales que va a suministrar. Si se requiere una auditoría, esta determina su capacidad frente a los estándares de buenas prácticas [1].',
        'Fíjate en la frase. Historial y naturaleza del material: eso ya es un criterio de riesgo escrito en la norma, aunque no use esa palabra.',
        'La aprobación tampoco es asunto solo de compras. La norma asigna al responsable de control de calidad una responsabilidad conjunta con otras áreas para aprobar proveedores confiables de materias primas y material de empaque [1].',
        'Y en el capítulo de producción y análisis por contrato aparece la obligación más útil de todas. El contrato debe permitirle al contratante auditar las instalaciones de la parte contratada [1].',
        'La guía ICH Q9 nombra esta área entre los usos de la gestión de riesgos [2]. Sirve para hacer una evaluación completa de proveedores y fabricantes por contrato, con auditorías y acuerdos de calidad.',
      ],
    },
    {
      titulo: 'Un puntaje con cuatro criterios',
      parrafos: [
        'Leonila armó el puntaje con cuatro criterios, cada uno de 1 a 5, y les puso pesos distintos porque no pesan igual.',
        'El primero es la **criticidad del material**, con peso 4. Un principio activo no se parece a una caja plegadiza.',
        'El segundo es el **historial**, con peso 3. Rechazos, incumplimientos de plazo, documentación que llega incompleta, cambios no avisados.',
        'El tercero es la **complejidad de la cadena**, con peso 2. Un fabricante directo no es lo mismo que un intermediario que revende material de un tercero que no conoces.',
        'El cuarto es **qué tan poco lo detectarías**, con peso 1. Si tu análisis de recepción identifica y cuantifica, ves bastante. Si solo verificas documentos, no ves casi nada.',
        'El puntaje va de 10 a 50. La planta fijó tres bandas: desde 40, auditoría anual en sitio; entre 25 y 39, auditoría cada dos años; por debajo de 25, cuestionario cada tres años.',
        'Esos pesos y esas bandas no vienen de ninguna norma. Son la decisión de esa planta y están escritas en su procedimiento. Otra empresa, con otra realidad, llegaría a otros números.',
        'Lo que sí está en la norma es la obligación de evaluar antes de aprobar, mirando el historial del proveedor y la naturaleza del material [1]. El puntaje no inventa ese deber: lo vuelve ejecutable para 48 proveedores a la vez.',
      ],
    },
    {
      titulo: 'Cuando el intermediario queda primero',
      parrafos: [
        'El resultado del ejercicio sorprendió a Modesto. El proveedor más riesgoso no era el fabricante del principio activo, sino el intermediario que revende ese mismo principio activo.',
        'El fabricante directo quedó en 40. El intermediario, en 45, por la misma criticidad pero con peor historial y una cadena más larga y menos transparente.',
        'El fabricante por contrato que envasa el jarabe quedó en 42. Lo empujó sobre todo el último criterio. De lo que pasa dentro de esa planta, la de Riosucio no ve nada en su recepción.',
        'El excipiente funcional quedó en 29 y el frasco de vidrio en 24. Dos materiales que importan, pero con cadenas cortas y controles propios que sí detectan.',
        'Modesto hizo la objeción justa: el intermediario entrega siempre a tiempo y nunca ha habido un rechazo grave. Leonila respondió con el criterio del puntaje. La ausencia de problemas detectados no es lo mismo que la ausencia de problemas.',
        'La guía ICH Q7 pide conocer la cadena de suministro de los materiales y evaluar a los proveedores [3]. Pone atención particular en agentes, corredores y distribuidores que no fabrican.',
      ],
    },
    {
      titulo: 'Por qué el análisis de recepción no basta',
      parrafos: [
        'Aquí entra el dato que a Modesto lo terminó de convencer, y que viene de un trabajo de campo, no de una teoría.',
        'Un equipo analizó 260 muestras de medicamentos recogidas en Nigeria [4]. Comparó dos caminos. Por un lado, el análisis completo de contenido y disolución. Por el otro, el tamizaje que se usa en terreno, con inspección visual y cromatografía en capa delgada.',
        'Las cuatro muestras falsificadas se identificaron sin dificultad a simple vista [4]. Pesaron sobre todo los errores graves de ortografía en el etiquetado y los nombres de fabricante que no se podían verificar.',
        'Lo preocupante fue lo otro. De las 20 muestras que se desviaban más del 20 por ciento del contenido declarado, el tamizaje por capa delgada solo detectó siete como no conformes. Es el 35 por ciento [4].',
        'Con un análisis de imagen de las placas, la sensibilidad subió al 62,5 por ciento, pero la especificidad cayó al 75,2 por ciento [4]. Ganar detección costó falsas alarmas.',
        'Traduce eso a tu bodega. Un control de recepción rápido atrapa lo burdo y deja pasar buena parte de lo que está mal sin verse. Por eso la confianza en un proveedor se construye en su planta, no en tu muelle de descargue.',
      ],
    },
    {
      titulo: 'Nueve auditorías con presupuesto para seis',
      parrafos: [
        'El puntaje se aplicó a los 48 proveedores. Cuatro quedaron en la banda anual, diez en la banda de dos años y 34 con cuestionario cada tres años.',
        'La cuenta de carga anual es sencilla. Cuatro auditorías fijas más la mitad de los diez de banda intermedia dan nueve auditorías en sitio al año.',
        'El presupuesto alcanza para seis. Faltan tres, y esa diferencia es la decisión real de la clase.',
        'La planta tomó tres caminos. Dos de los proveedores de banda intermedia pasaron a auditoría remota con revisión documental y videollamada guiada por la planta del proveedor.',
        'Para un tercero, aceptaron el informe de una auditoría de tercera parte reciente, revisándolo contra su propio cuestionario y dejando constancia de qué puntos no quedaban cubiertos.',
        'Lo que no hicieron fue bajar de banda al fabricante por contrato. Ahí la norma es explícita: el contratante es responsable de evaluar si el contratista es competente, y el contrato debe permitir auditarlo [1].',
        'La guía ICH Q10 pide evaluar la idoneidad de la otra parte antes de contratar [6]. Y pide vigilar su desempeño durante toda la relación.',
      ],
    },
    {
      titulo: 'Lo que el contrato tiene que decir',
      parrafos: [
        'La última parte del trabajo de Leonila fue revisar el contrato del envasador, que llevaba cuatro años sin tocarse.',
        'La norma pide un contrato escrito que establezca claramente las responsabilidades de cada parte [1]. Y pide que diga cómo la persona autorizada aprueba la liberación de cada lote para la venta [1].',
        'Pide también que los aspectos técnicos del contrato los hagan y los revisen personas competentes y con suficiente conocimiento en tecnología farmacéutica, análisis y buenas prácticas [1].',
        'Hay dos cláusulas que suelen faltar y que esta clase te invita a buscar hoy mismo en tu contrato. La primera: el contratista no puede subcontratar ninguna parte del trabajo sin evaluación y autorización previa del contratante [1].',
        'La segunda: los registros de fabricación, análisis y distribución, y las muestras de referencia, deben estar disponibles para el contratante [1]. Y el manejo de esa información, en caso de queja o sospecha de defecto, debe estar especificado.',
        'El contrato de Riosucio tenía la primera y no la segunda. La agregaron antes de la siguiente orden de fabricación.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Puntaje de riesgo de cinco proveedores',
      alt: 'Tabla con cinco proveedores, su puntuación en criticidad, historial, complejidad y baja detección, el puntaje total y la banda de auditoría asignada.',
      columnas: ['Proveedor', 'Criticidad por 4', 'Historial por 3', 'Cadena por 2', 'Poca detección', 'Total'],
      filas: [
        ['Intermediario del principio activo', '5', '4', '5', '3', '**45**'],
        ['Fabricante por contrato del jarabe', '5', '3', '4', '5', '**42**'],
        ['Fabricante del principio activo', '5', '3', '4', '3', '**40**'],
        ['Excipiente funcional', '4', '2', '2', '3', '29'],
        ['Frasco de vidrio', '3', '2', '2', '2', '24'],
      ],
      nota: 'Pesos y escalas de ejemplo, decididos por la planta. Bandas: desde 40, auditoría anual en sitio; de 25 a 39, cada dos años; por debajo de 25, cuestionario cada tres años.',
      fuente: 'Cálculo propio sobre los criterios de evaluación previa de la Resolución 1160 [1].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'El tamizaje ve menos de lo que parece',
      texto: 'En un estudio con 260 muestras en Nigeria, de las 20 que se desviaban más del 20 por ciento del contenido declarado, el tamizaje por capa delgada solo detectó siete, el 35 por ciento. Con análisis de imagen la sensibilidad subió al 62,5 por ciento y la especificidad bajó al 75,2 [4]. Un control de recepción rápido no sustituye la evaluación del proveedor.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'El plan anual de auditorías y la capacidad real',
      alt: 'Tabla con las tres bandas de auditoría, cuántos proveedores hay en cada una y cuántas auditorías en sitio generan al año frente a la capacidad del equipo.',
      columnas: ['Banda', 'Proveedores', 'Frecuencia', 'Auditorías al año'],
      filas: [
        ['Desde 40 puntos', '4', 'Anual en sitio', '4'],
        ['De 25 a 39 puntos', '10', 'Cada dos años', '5'],
        ['Por debajo de 25', '34', 'Cuestionario cada tres años', '0 en sitio'],
        ['Total', '48', 'Mixta', '**9**'],
        ['Capacidad del equipo', 'Dos auditores', 'Seis viajes al año', '6'],
      ],
      nota: 'Faltan tres auditorías. La planta cubrió dos con auditoría remota y una con el informe de un tercero, revisado contra su propio cuestionario. Números de ejemplo.',
      fuente: 'Cálculo propio [1].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: '¿Qué tipo de evaluación le corresponde a este proveedor?',
      alt: 'Flujo de decisión que lleva de la criticidad del material y la cadena de suministro al tipo de evaluación: auditoría en sitio, remota o cuestionario.',
      preguntas: [
        {
          pregunta: '¿Fabrica o analiza producto que lleva tu registro sanitario?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Auditoría en sitio antes de empezar y contrato escrito con derecho a auditar.', tono: 'alto' },
            { cuando: 'No, suministra materiales', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Tus controles de recepción detectarían un problema de ese material?',
          respuestas: [
            { cuando: 'Poco o nada', hacer: 'Sube de banda. La baja detección es justamente lo que la auditoría compensa.', tono: 'alerta', sigue: true },
            { cuando: 'Sí, identificas y cuantificas', hacer: 'La banda la define el resto del puntaje.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿El proveedor fabrica, o revende lo que fabrica otro?',
          respuestas: [
            { cuando: 'Revende', hacer: 'Exige trazabilidad hasta el fabricante y evalúa a los dos.', tono: 'alto' },
            { cuando: 'Fabrica', hacer: 'Aplica la banda del puntaje y revísala con el desempeño del año.', tono: 'bien' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 4,
      pregunta: '¿Qué dice la Resolución 1160 sobre la subcontratación por parte del contratista?',
      opciones: [
        { texto: 'Que puede subcontratar libremente siempre que el tercero cuente con certificado vigente de buenas prácticas de manufactura.', correcta: false, retro: 'El certificado del tercero no reemplaza la autorización del contratante.' },
        { texto: 'Que no puede subcontratar sin evaluación y autorización previa del contratante.', correcta: true, retro: 'Exacto. Y los compromisos con ese tercero deben asegurar la misma disponibilidad de información que el contrato original.' },
        { texto: 'Que debe informar al contratante dentro de los treinta días siguientes a la firma del acuerdo con el tercero.', correcta: false, retro: 'No es un aviso posterior: la evaluación y la autorización son previas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'En el estudio de Nigeria, ¿qué proporción de las muestras con más del 20 por ciento de desviación detectó el tamizaje por capa delgada?',
      opciones: [
        { texto: 'Cerca del 90 por ciento, lo que confirma que el tamizaje sirve como control principal de ingreso en una bodega.', correcta: false, retro: 'Al contrario: el resultado fue mucho más bajo y por eso el tamizaje no reemplaza al análisis completo.' },
        { texto: 'Siete de veinte, es decir el 35 por ciento.', correcta: true, retro: 'Así es. Y con análisis de imagen subió al 62,5 por ciento, a costa de más falsas alarmas.' },
        { texto: 'Ninguna, porque la capa delgada solo detecta ausencia total del principio activo declarado en la etiqueta.', correcta: false, retro: 'Sí detectó algunas. El punto es que dejó pasar la mayoría, no que no sirva.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Vas a auditar a un proveedor?', texto: 'Este artículo explica qué es una auditoría, cómo se planea y qué se mira en cada etapa.', boton: 'Ver cómo se audita', ruta: '/articulos/que-es-una-auditoria-y-como-se-realiza' },
    { titulo: 'Mide lo que sabes de calidad', texto: 'El examen incluye proveedores, auditorías y acuerdos de calidad.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El puntaje del intermediario',
    enunciado: 'Leonila evalúa al intermediario que revende el principio activo. Criticidad 5, historial 4 por tres entregas con documentación incompleta, complejidad de cadena 5 porque no se conoce al fabricante real, y baja detección 3 porque la planta identifica y valora el material al recibirlo. Los pesos son 4, 3, 2 y 1.',
    pasos: [
      { titulo: 'Multiplicar cada criterio por su peso', accion: 'Criticidad: 4 por 5 da 20. Historial: 3 por 4 da 12. Cadena: 2 por 5 da 10. Detección: 1 por 3 da 3.', porque: 'Los pesos expresan qué importa más. Sin ellos, el color de la caja pesaría igual que el principio activo.' },
      { titulo: 'Sumar y ubicar la banda', accion: '20 más 12 más 10 más 3 son 45 puntos. La banda desde 40 es auditoría anual en sitio.', porque: 'La banda convierte un número en una decisión de calendario, que es lo que se puede ejecutar.' },
      { titulo: 'Comparar con el fabricante directo', accion: 'El fabricante del mismo principio activo suma 40: misma criticidad, mejor historial y cadena más corta.', porque: 'Comparar dos proveedores del mismo material muestra qué parte del riesgo viene de la cadena y no del material.' },
      { titulo: 'Decidir qué más exigir, además de auditar', accion: 'Trazabilidad documentada hasta el fabricante real y acceso a sus certificados de análisis originales.', porque: 'En una cadena con intermediario, la auditoría al revendedor no responde qué pasó en la planta que fabricó.' },
    ],
    conclusion: 'El intermediario queda primero en la lista con 45 puntos, por encima del fabricante directo y del envasador por contrato. Entrega puntual y sin rechazos graves, y aun así es el de mayor riesgo, porque lo que no se ve no se puede descartar.',
  },
  practica: {
    titulo: 'Puntúa un laboratorio de análisis por contrato', objetivo: 1,
    enunciado: 'Una planta contrata a un laboratorio externo para el análisis de impurezas de su producto. Criticidad del servicio 5, historial 2 porque no ha habido problemas en dos años, complejidad 3 porque el laboratorio subcontrata una técnica puntual, y baja detección 4 porque la planta no repite esos análisis. Usa los mismos pesos: 4, 3, 2 y 1.',
    preguntas: [
      '¿Qué puntaje obtiene y en qué banda cae?',
      '¿Qué dato del enunciado debería encender una alarma aparte del puntaje?',
      '¿Qué dos cosas exige la norma colombiana en este caso concreto?',
    ],
    pistas: [
      'Multiplica cada criterio por su peso antes de sumar.',
      'Fíjate en la palabra subcontrata y en quién debió autorizarla.',
      'Piensa en el contrato escrito y en quién aprueba la liberación.',
    ],
    solucion: [
      '**Puntaje:** 4 por 5 da 20, más 3 por 2 que da 6, más 2 por 3 que da 6, más 4. Total 36 puntos, banda de auditoría cada dos años.',
      '**La alarma:** el laboratorio subcontrata una técnica. Eso requiere evaluación y autorización previa del contratante, sin importar el puntaje.',
      '**Lo que exige la norma:** un contrato escrito con las responsabilidades de cada parte, y que la aprobación final para la liberación la dé la persona autorizada.',
      '**Decisión razonable:** mantener la banda de dos años, pero resolver la subcontratación de inmediato y pedir el detalle de qué hace el tercero.',
    ],
  },
  caso: {
    titulo: 'El certificado que llega con el lote', objetivo: 3,
    contexto: 'Un proveedor nuevo de principio activo envía con cada lote un certificado de análisis impecable. La planta identifica el material al recibirlo y los resultados coinciden con el certificado. Compras propone saltarse la auditoría en sitio del primer año, porque el material siempre ha cumplido.',
    pregunta: '¿Qué responde Leonila?',
    opciones: [
      { texto: 'Que la evaluación previa debe considerar historial y naturaleza del material, y que un principio activo de proveedor nuevo no tiene historial propio todavía.', correcta: true, retro: 'Correcto. Los certificados y la identificación no dicen nada sobre cómo se fabricó ni sobre qué pasa cuando algo sale mal allá.' },
      { texto: 'Que si el certificado coincide con el análisis de identificación propio, la auditoría en sitio puede posponerse hasta el segundo año de relación comercial.', correcta: false, retro: 'La coincidencia confirma el material de ese lote, no el sistema de calidad que lo produjo.' },
      { texto: 'Que acepta posponerla siempre que el proveedor envíe su certificado de buenas prácticas de manufactura vigente y su último informe de auditoría interna.', correcta: false, retro: 'Un certificado de un tercero ayuda, pero sustituirlo sin revisar qué cubre deja huecos que nadie midió.' },
      { texto: 'Que la auditoría se puede reemplazar por análisis completos de cada lote recibido, incluyendo impurezas y disolución del producto terminado.', correcta: false, retro: 'Analizar más es caro y sigue sin ver el proceso. El estudio del tamizaje muestra justo cuánto se escapa del análisis.' },
    ],
  },
  errores: [
    { error: 'Programar las auditorías por cercanía o por costo de viaje.', correccion: 'Programa por riesgo: criticidad del material, historial, cadena y qué tan poco lo detectas.' },
    { error: 'Tratar al intermediario como si fuera el fabricante.', correccion: 'Exige trazabilidad hasta quien fabrica y evalúa a los dos. La cadena larga suma riesgo [3].' },
    { error: 'Confiar en el análisis de recepción como control principal.', correccion: 'Un tamizaje puede dejar pasar la mayoría de las muestras con contenido fuera de rango [4].' },
    { error: 'Firmar un contrato sin cláusula de auditoría ni de subcontratación.', correccion: 'La norma exige que el contrato permita auditar y prohíbe subcontratar sin autorización previa [1].' },
    { error: 'Dejar la aprobación de proveedores solo en manos de compras.', correccion: 'El responsable de control de calidad tiene responsabilidad conjunta en esa aprobación [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué dos cosas pide la norma tener en cuenta al evaluar un proveedor antes de aprobarlo?', respuesta: 'Su historial y la naturaleza de los materiales que va a suministrar.' },
    { objetivo: 1, pregunta: '¿Por qué conviene ponerle pesos distintos a los criterios del puntaje?', respuesta: 'Porque no pesan igual. La criticidad del material debe mover el puntaje más que la complejidad de la cadena.' },
    { objetivo: 2, pregunta: 'Si el plan pide nueve auditorías en sitio y solo hay presupuesto para seis, ¿qué salidas hay?', respuesta: 'Auditoría remota con revisión documental, aprovechar informes de terceros revisados contra el propio cuestionario, o ampliar el equipo. No bajar de banda al fabricante por contrato.' },
    { objetivo: 3, pregunta: '¿Qué mostró el estudio de Nigeria sobre el tamizaje por capa delgada?', respuesta: 'Que de 20 muestras con más del 20 por ciento de desviación en contenido, solo detectó siete, el 35 por ciento.' },
    { objetivo: 4, pregunta: '¿De qué responde el contratante según la norma colombiana?', respuesta: 'De evaluar si el contratista es competente, de darle toda la información necesaria y de asegurar que lo entregado cumple especificaciones o fue liberado por la persona autorizada.' },
    { objetivo: 4, pregunta: '¿Qué debe decir el contrato sobre la liberación de los lotes?', respuesta: 'Debe establecer claramente cómo la persona autorizada aprueba la liberación de cada lote para la venta o emite el certificado de análisis.' },
  ],
  resumen: [
    'La norma ya pide evaluar al proveedor por su **historial y el material**, antes de aprobarlo [1].',
    'Un **puntaje con pesos** convierte esa idea en un calendario de auditorías ejecutable.',
    'El **intermediario** puede ser más riesgoso que el fabricante del mismo material.',
    'El **tamizaje de recepción** deja pasar buena parte de lo que está fuera de contenido [4].',
    'El contrato debe permitir **auditar** y prohibir **subcontratar** sin autorización previa [1].',
  ],
  referencias: [
    R1160('Anexo 1, numerales 7.1 a 7.17 y 8.7 a 8.9'),
    Q9('Anexo II.5'),
    Q7('Capítulo 7'),
    LACHELE,
    HAUK,
    Q10('Sección 2.7'),
  ],
  keywords: [
    'calificación de proveedores farmacéuticos', 'auditoría de proveedores por riesgo', 'fabricante por contrato Resolución 1160', 'contrato de fabricación y análisis',
    'medicamentos subestándar y falsificados', 'trazabilidad de principio activo', 'acuerdo de calidad proveedor', 'plan anual de auditorías',
  ],
};
