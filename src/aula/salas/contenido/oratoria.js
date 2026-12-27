export default {
  lema: 'Un lugar seguro para hablar en público, equivocarse y volver a intentarlo.',
  temas: [
    { id: 'miedo', titulo: 'El miedo se entrena', que: 'La ansiedad al hablar es frecuente. Baja con práctica, comentarios y exposición gradual.', piensa: 'Describe tu última presentación en tres palabras. ¿Cuál quieres cambiar?', enlaces: [['Curso: oratoria', '/curso-de-oratoria']] },
    { id: 'idea', titulo: 'Una idea por presentación', que: 'Quien escucha recuerda poco. Decide qué debe llevarse.', piensa: 'Resume tu próxima presentación en una frase de menos de quince palabras.', enlaces: [['Competencia: comunicación científica', '/competencias/comunicacion-cientifica']] },
    { id: 'estructura', titulo: 'Problema, hallazgo y acción', que: 'Una estructura que sirve para un caso clínico, un comité o una clase.', piensa: 'Graba 60 segundos con esta estructura y escúchate sin mirar el video.', enlaces: [['Caso para practicar: hipertensión', '/casos-clinicos/hipertension-arterial'], ['Caso para practicar: asma', '/casos-clinicos/asma']] },
    { id: 'datos', titulo: 'Explicar un dato', que: 'Riesgo relativo, riesgo absoluto y cómo no exagerar un resultado.', piensa: 'Di «redujo el riesgo un 50 %» de una forma que no engañe a nadie.', enlaces: [['Competencia: lectura crítica', '/competencias/lectura-critica-de-evidencia'], ['Artículo: farmacia basada en evidencia', '/articulos/evidencia-cientifica-farmacia-practica-basada']] },
    { id: 'paciente', titulo: 'Hablar con un paciente', que: 'Escuchar primero, usar palabras de todos los días y comprobar que se entendió.', piensa: 'Explica cómo usar un inhalador sin decir «dispositivo», «exhalar» ni «dosis».', enlaces: [['Clase: técnica inhalatoria', '/curso-de-farmacoterapia-del-asma-y-la-epoc/clase/ensenanza-y-verificacion-de-la-tecnica-inhalatoria-pmdi']] },
    { id: 'comentarios', titulo: 'Dar y recibir comentarios', que: 'Algo que funcionó, algo que cambiarías y una forma de probarlo.', piensa: 'Comenta la presentación de un colega con esa fórmula en el canal de casos.', enlaces: [] },
  ],
  papers: [
    [33726988, 'Síntesis realista', 'Cómo aprenden los farmacéuticos a comunicarse con sus pacientes: práctica repetida, comentarios, reflexión y confianza.', 'Es la base de los ejercicios de esta sala. Busca qué método recomiendan según el nivel de experiencia.'],
    [23129851, 'Estudio antes y después', 'Si un curso de consejería de 15 semanas reduce la ansiedad de comunicación. Bajó en reuniones y al hablar en público.', 'No cambió en conversaciones personales. ¿Por qué crees que pasó?'],
    [41537791, 'Estudio con grupo de control', 'Si un curso de presentaciones en salud mejora la competencia, la seguridad y la empatía de estudiantes de enfermería.', 'Compáralo con los dos estudios sin grupo de control. ¿En cuál confías más y por qué?'],
    [31138185, 'Estudio antes y después', 'Qué piensan estudiantes de Farmacia de entrenar la consejería. El método preferido fue el juego de roles (58,3 %).', 'Mide lo que las personas creen sobre su habilidad, no la habilidad. Ten presente esa diferencia.'],
    [42808649, 'Estudio antes y después', 'Si una intervención corta reduce la ansiedad al hablar en público en residentes de medicina familiar.', 'Los autores piden prudencia por no tener grupo de control. Es un buen ejemplo de límites bien escritos.'],
  ],
  ideas: [
    ['Juego de roles: ¿sirve o gusta?', 'Qué efecto tiene el juego de roles en la consejería observada, no en la opinión de quien aprende.', 'Revisión sistemática', 'Descarta de entrada los estudios que solo midieron satisfacción.'],
    ['Miedo a hablar en Farmacia', 'Qué intervenciones reducen la ansiedad de comunicación en estudiantes de ciencias de la salud.', 'Revisión de alcance', 'Haz una lista de las escalas usadas y busca cuáles existen en español.'],
    ['Que el paciente lo repita', 'Qué evidencia tiene pedirle a la persona que explique con sus palabras lo que entendió.', 'Revisión de la literatura', 'Busca «teach-back» junto con «pharmacist».'],
    ['Consejería en español claro', 'Qué recomendaciones de lenguaje claro se han probado con pacientes hispanohablantes.', 'Revisión de alcance', 'Incluye estudios con población latina en Estados Unidos.'],
    ['Videos cortos que enseñan', 'Qué características tienen los videos educativos sobre medicamentos que mejoran el conocimiento.', 'Revisión de la literatura', 'Anota la duración, quién habla y si usan texto en pantalla.'],
  ],
  busquedas: [
    ['Comunicación del farmacéutico', '"Pharmacists"[Mesh] AND "Communication"[Mesh] AND "Education, Pharmacy"[Mesh]', 'comunicación farmacéutico paciente'],
    ['Hablar en público', '"public speaking"[tiab] AND "Students, Health Occupations"[Mesh]', 'hablar en público ansiedad estudiantes'],
    ['Comprobar que entendió', '"teach-back"[tiab] AND pharmac*[tiab]', 'alfabetización en salud medicamentos'],
  ],
};
