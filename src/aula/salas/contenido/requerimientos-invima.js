const R = '/curso-de-asuntos-regulatorios-farmaceuticos-en-colombia/clase/';

export default {
  lema: 'Entender qué pregunta la autoridad es la mitad de una buena respuesta.',
  temas: [
    { id: 'autoridad', titulo: 'Conocer al INVIMA', que: 'Sus funciones, direcciones y servicios. Saber quién pregunta ayuda a saber qué espera.', piensa: '¿Qué dirección atendería un requerimiento sobre estabilidad y cuál uno sobre publicidad?', enlaces: [['Clase: naturaleza y funciones', `${R}invima-naturaleza-funciones-direcciones-y-servicios`], ['Clase: autoridad de referencia', `${R}invima-como-autoridad-reguladora-nacional-de-referencia`]] },
    { id: 'clasificacion', titulo: 'Clasificar el producto', que: 'Medicamento, suplemento, cosmético o dispositivo: la frontera cambia todo el trámite.', piensa: 'Toma una crema con un activo conocido y argumenta por qué sería cosmético y por qué medicamento.', enlaces: [['Caso: productos frontera', `${R}caso-clasificacion-de-productos-frontera-ante-invima`]] },
    { id: 'lectura', titulo: 'Leer un requerimiento', que: 'Separar cada pregunta, identificar la norma que la sustenta y el documento que la responde.', piensa: 'Convierte un requerimiento en una tabla con cuatro columnas: pregunta, norma, evidencia y responsable.', enlaces: [['Curso: respuesta a requerimientos', '/curso-de-respuesta-a-requerimientos-del-invima']] },
    { id: 'expediente', titulo: 'Ordenar el expediente', que: 'Versiones, trazabilidad y un solo lugar para la verdad.', piensa: 'Hay dos versiones de la especificación con la misma fecha. ¿Cómo sabes cuál se radicó?', enlaces: [['Clase: control de versiones', '/curso-de-gestion-documental-de-tramites-ante-el-invima/clase/control-de-versiones-de-dossiers-y-expedientes']] },
    { id: 'confianza', titulo: 'Decisiones de otras agencias', que: 'Cómo se apoya una autoridad en la evaluación de otra, y qué documentos lo permiten.', piensa: '¿Qué gana y qué arriesga un país que reconoce la evaluación de otro?', enlaces: [['Examen de asuntos regulatorios', '/examenes/examen-de-asuntos-regulatorios']] },
    { id: 'poscomercializacion', titulo: 'Después del registro', que: 'Modificaciones, farmacovigilancia y retiros: el expediente sigue vivo.', piensa: 'Llega una alerta internacional sobre tu principio activo. Escribe los tres primeros pasos.', enlaces: [['Clase: programa de farmacovigilancia', `${R}programa-nacional-de-farmacovigilancia-y-red-nacional`]] },
  ],
  papers: [
    [33859678, 'Estudio de autoridades de América Latina y el Caribe', 'En qué agencias se apoya cada país para aprobar medicamentos nuevos. Trece de 20 autoridades reconocen o abrevian el trámite cuando otra ya aprobó.', 'Está publicado en abierto en la revista de la OPS. Ubica a Colombia en las tablas.'],
    [36269550, 'Análisis de solicitudes en Zimbabue', 'Por qué se niega el registro de un genérico. Entre las causas más frecuentes están las fallas en la información del principio activo (54,7 %) y no responder las preguntas de la autoridad (52,6 %).', 'Es la mejor razón para estar en esta sala. Compara su lista de deficiencias con las que ves en tu trabajo.'],
    [41832616, 'Comparación entre países, 2014 a 2025', 'Cuántos principios activos retirados en otros países seguían disponibles en Ecuador, Colombia y Perú. En Colombia fue el 7,55 %.', 'Revisa cómo definieron «retirado» y qué bases consultaron: de eso depende la cifra.'],
    [34852081, 'Análisis de solicitudes de importación en Colombia', 'Cómo funcionan los medicamentos vitales no disponibles y qué desigualdades de acceso muestran.', 'Usa solicitudes hechas en Colombia. Averigua si podrías repetir su método con años más recientes.'],
    [40754049, 'Análisis de objeciones de la EMA, 2013, 2018 y 2023', 'Qué objeciones mayores de calidad se repiten al evaluar medicamentos nuevos en Europa.', 'Los autores relacionan las deficiencias con el tipo de producto y con los cambios en las guías. Busca esa figura.'],
  ],
  ideas: [
    ['Vitales no disponibles, hoy', 'Cómo cambiaron las solicitudes de medicamentos vitales no disponibles en Colombia en los últimos cinco años.', 'Análisis de datos públicos', 'Busca los listados del INVIMA y revisa si vienen en un formato que se pueda analizar.'],
    ['Retirado allá, vigente aquí', 'Qué pasó con los medicamentos señalados en otros países después de publicarse la comparación andina.', 'Seguimiento documental', 'Toma la lista del artículo y consulta el estado actual de cada registro.'],
    ['El costo de no contestar', 'Qué se sabe sobre las causas de demora atribuibles al solicitante en los trámites de registro.', 'Revisión de alcance', 'Define qué es una demora «del solicitante» y una «de la autoridad».'],
    ['Reconocer la decisión de otro', 'Qué tan parecidas son las normas de reconocimiento regulatorio en la región andina.', 'Comparación de normas', 'Reúne las normas vigentes de cuatro países en una tabla.'],
    ['Escribir para que entiendan', 'Qué recomendaciones existen sobre redacción clara en documentos regulatorios.', 'Revisión narrativa con búsqueda descrita', 'Empieza por las guías de redacción de las propias agencias.'],
  ],
  busquedas: [
    ['Registro de medicamentos en la región', '"Drug Approval"[Mesh] AND ("Latin America"[tiab] OR Colombia[tiab])', 'registro sanitario medicamentos'],
    ['Reconocimiento entre agencias', '"regulatory reliance"[tiab]', 'autoridad reguladora medicamentos'],
    ['Regulación en Colombia', '"Legislation, Drug"[Mesh] AND Colombia[tiab]', 'INVIMA medicamentos'],
  ],
};
