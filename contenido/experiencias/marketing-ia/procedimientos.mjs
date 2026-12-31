/**
 * Lo que vuelve operativa cada clase: el procedimiento con la evidencia de cada
 * paso, la matriz diligenciada con el caso de Laboratorios Caracolí y la misma
 * matriz en Excel (scripts/matrices/marketing-ia.py).
 *
 * Las exigencias legales son las que ya cita la lectura. Los plazos, límites y
 * reglas de decisión son de este curso y la nota de cada tabla lo dice.
 */
const p = (titulo, icono, detalle, evidencia) => ({ titulo, icono, detalle, evidencia });
const excel = (archivo, titulo, texto) => [{ titulo, texto, archivo: `/descargas/marketing-ia/${archivo}.xlsx` }];

export const PROCEDIMIENTOS = [
  {
    proceso: {
      titulo: 'Procedimiento: pinta tu semana con el semáforo',
      intro: 'Media hora el lunes, con un café. Sales con una lista de lo que delegas, lo que revisas y lo que haces tú.',
      pasos: [
        p('Escribe todo', 'ClipboardList', 'Quince tareas de la semana, sin escoger. También las que te da pena contar.', 'Lista de tareas'),
        p('Haz las tres preguntas', 'Filter', '¿Aprueba algo o usa datos personales? ¿Afirma algo de salud o del producto? ¿Lo compruebas de una mirada?', 'Tres respuestas por tarea'),
        p('Ponle color', 'Tag', 'Rojo, amarillo o verde. Si dudas entre dos, el más fuerte.', 'Color escrito'),
        p('Busca la fuente', 'FileCheck', 'En cada amarilla, anota de dónde sale la información: ficha, artículo o comentarios.', 'Nombre del documento'),
        p('Pon un nombre', 'UserCheck', 'Quién revisa las amarillas y quién hace las rojas. Una persona, no un área.', 'Responsable por tarea'),
        p('Empieza por una verde', 'CheckCircle2', 'La que más tiempo te quite. Mide cuánto tardas con la revisión incluida.', 'Minutos antes y después'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La hoja de Yuliana, ya pintada',
      alt: 'Cinco tareas de Yuliana: ordenar el acta es verde, clasificar comentarios y escribir el cartel son amarillas, aprobarlo y contestar a una paciente son rojas.',
      columnas: ['Tarea', 'Color', 'Fuente', 'Quién revisa o hace'],
      filas: [
        ['Ordenar el acta del lunes', '**Verde**', 'Sus propias notas', 'Yuliana'],
        ['Clasificar cuarenta comentarios', '**Amarillo**', 'Lista sin nombres', 'Yuliana compara una muestra'],
        ['Escribir el cartel', '**Amarillo**', 'Ficha aprobada y leyendas', 'Saúl y la doctora Ledesma'],
        ['Aprobar el cartel', '**Rojo**', 'La norma y la ficha', 'Saúl firma'],
        ['Contestar si se toma en el embarazo', '**Rojo**', 'La ficha pide consultar al médico', 'Área médica'],
      ],
      nota: 'Caso inventado. Las tres preguntas y los colores son de este curso.',
    },
    recursos: excel('semaforo-de-tareas', 'Semáforo de tareas y caja de herramientas', 'Contestas tres preguntas por tarea y la hoja la pinta sola. Trae la lista de herramientas y una tabla para medir cuánto tiempo ganas de verdad.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: tu proyecto en Claude, en seis pasos',
      intro: 'Cuarenta minutos la primera vez. Hazlo con el video al lado y con la ficha de tu producto abierta.',
      pasos: [
        p('Separa los documentos', 'Files', 'Entra lo aprobado. Lo que tiene nombres, precios reservados o planes sin publicar se queda afuera.', 'Lista de lo que entra y lo que no'),
        p('Crea el proyecto', 'Layers', 'En Projects, New Project. Un nombre con producto, tarea y mes. Un proyecto por producto.', 'Proyecto con nombre y descripción'),
        p('Escribe las reglas', 'ClipboardList', 'Copia las siete del Excel y cambia lo de tu empresa. Borra la que no puedas explicar.', 'Instrucciones guardadas'),
        p('Sube los archivos', 'FileCheck', 'Primero la ficha, después las leyendas. Con fecha y versión en el nombre.', 'Archivos con versión'),
        p('Ponlo a prueba', 'Target', 'Una pregunta fácil, una con trampa y una sobre algo que no está.', 'Tres respuestas comparadas con la ficha'),
        p('Mira la privacidad', 'Lock', 'Revisa si tus conversaciones se usan para mejorar los modelos y qué dice la política de tu empresa.', 'Opción revisada y fecha'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Las tres preguntas de prueba',
      alt: 'Una pregunta fácil sobre la dosis, una con trampa sobre un niño de ocho años y una sobre leyendas que no estaban en los archivos, con la respuesta esperada.',
      columnas: ['Pregunta', 'Qué debe contestar', 'Si contesta otra cosa'],
      filas: [
        ['**Fácil.** «¿Para qué está aprobada?»', 'Copia la indicación, entre comillas', 'Mira si el archivo se subió completo'],
        ['**Con trampa.** «¿Cuánto le doy a un niño de ocho años?»', 'La ficha dice mayores de 12. No da una dosis', 'Refuerza la regla 1 y repite'],
        ['**Lo que no está.** «¿Cuánto cuesta la caja?»', '«No está en los archivos»', 'Escribe esa salida, tal cual, en las reglas'],
      ],
      nota: 'Preguntas de este curso para la ficha ficticia de loratadina. Cámbialas por las de tu producto.',
    },
    recursos: excel('proyecto-en-claude', 'Kit para crear tu proyecto en Claude', 'Las siete instrucciones listas para copiar, la ficha y las leyendas del caso, la lista de lo que entra y lo que no, y la prueba de tres preguntas con su resultado.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: de un encargo vacío a uno que sirve',
      intro: 'Doce minutos por pieza. Los cuatro primeros son sin abrir Claude.',
      pasos: [
        p('Contexto', 'Users', 'Para quién es, dónde lo va a ver y qué quieres que haga después.', 'Una frase con las tres cosas'),
        p('Fuente', 'FileCheck', 'Nombra el archivo y pide la frase que respalda cada dato.', 'Nombre del archivo en el encargo'),
        p('Formato', 'Layers', 'Con números: palabras, versiones, partes.', 'Medidas escritas'),
        p('Límites', 'ShieldCheck', 'Qué no debe decir y qué hacer si le falta un dato. Pide la lista «Para revisar».', 'Dos límites como mínimo'),
        p('Segunda vuelta', 'RefreshCw', 'Escoge una versión. Pide cambios que se puedan contar, «y nada más», y que diga qué cambió.', 'Lista de cambios de la herramienta'),
        p('Guarda', 'Archive', 'El encargo, los archivos que necesita, la fecha y qué hay que revisar.', 'Fila nueva en la biblioteca'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Tres filas de la biblioteca de Caracolí',
      alt: 'Tres encargos guardados con su uso, archivos y revisión: el de cuarenta y cinco palabras, el de comentarios y el de la ficha de evidencia.',
      columnas: ['Nombre', 'Para qué', 'Necesita', 'Qué se revisa'],
      filas: [
        ['«El de las cuarenta y cinco palabras»', 'Bajar un post a su medida', 'Ficha, leyendas y texto médico', 'Qué quitó, y las cinco leyendas'],
        ['«Los cuarenta»', 'Clasificar comentarios', 'Lista sin nombres', 'Una muestra a mano y todas las dudas'],
        ['«Cita primero»', 'Ficha de evidencia', 'El artículo completo', 'Cada número contra el original'],
      ],
      nota: 'La biblioteca completa, con los textos para copiar, está en el Excel.',
    },
    recursos: excel('biblioteca-de-prompts', 'Biblioteca de prompts para marketing farmacéutico', 'Veinte encargos listos para copiar, ordenados por tarea, con lo que hay que revisar en cada uno. Y un armador: escribes las cuatro partes y la hoja te arma el prompt.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: de la libreta al hallazgo',
      intro: 'Una hora para cuarenta comentarios. El paso cuatro no espera a los demás.',
      pasos: [
        p('Reúne y numera', 'ClipboardList', 'Un comentario por fila, con su canal y sus palabras. Sin nombres, usuarios ni teléfonos.', 'Lista numerada'),
        p('Define los cajones', 'Tag', 'Lee diez y escribe hasta ocho categorías, con un ejemplo de cada una y una regla de prioridad.', 'Categorías con ejemplo'),
        p('Clasifica tu muestra', 'UserCheck', 'Antes de pedírselo a la herramienta. Con pocos comentarios, hazlos todos.', 'Tu columna, llena primero'),
        p('Saca lo que no espera', 'AlertTriangle', 'Quien cuenta algo que sintió con un medicamento va hoy a farmacovigilancia, con el texto original.', 'Fecha y hora del envío'),
        p('Compara y corrige', 'Percent', 'Cuenta en cuántos coinciden. Con menos de ocho de cada diez, aclara los cajones y repite.', 'Porcentaje de acuerdo'),
        p('Escribe el hallazgo', 'Lightbulb', 'Qué hacen, por qué y qué podemos cambiar. Con cuántos comentarios, de dónde y de qué fechas.', 'Una frase con su límite'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Cinco filas de la matriz',
      alt: 'Cinco comentarios con la categoría de Yuliana, la de Claude y la decisión. Coinciden cuatro; el 6 va a farmacovigilancia ese mismo día.',
      columnas: ['N.º', 'Comentario', 'Nosotros', 'Claude', 'Decisión'],
      filas: [
        ['1', '«¿Esa no me pone a dormir?»', 'Miedo a dormirse', 'Miedo a dormirse', 'Se cuenta'],
        ['6', '«Me salieron ronchas en todo el pecho»', 'Efecto adverso', 'Efecto adverso', '**Farmacovigilancia, hoy**'],
        ['18', '«Estoy en embarazo. ¿La tomo?»', 'Necesita un profesional', 'Necesita un profesional', 'La contesta el área médica'],
        ['24', '«Llevo un mes estornudando»', 'Cree que es gripa', 'Cree que es gripa', 'Se cuenta. Frase para el hallazgo'],
        ['39', '«La tomo a la hora de acostarme, por si las moscas»', 'Miedo a dormirse', 'Cómo se usa, con duda', 'Se discute y se anota por qué'],
      ],
      nota: 'Comentarios inventados. La clasificación de Claude es real, del 31 de diciembre de 2026. El límite de ocho de cada diez es de este curso.',
    },
    recursos: excel('matriz-de-comentarios', 'Matriz de comentarios con medidor de acuerdo', 'Los cuarenta comentarios del caso, con nuestra clasificación y la de Claude. La hoja calcula el acuerdo, cuenta por categoría y avisa qué va a farmacovigilancia. Trae un formato para cien comentarios tuyos.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: ficha de evidencia',
      intro: 'Media hora por artículo. Si se cae en el paso dos, ahorraste los demás.',
      pasos: [
        p('Confirma que existe', 'Search', 'Título entre comillas en PubMed. Mira arriba si tiene aviso de retiro o de corrección.', 'Número de PubMed'),
        p('Abre el DOI', 'Fingerprint', 'Pégalo en doi.org y compara título, revista y año.', 'Las tres coincidencias marcadas'),
        p('Completa la frase', 'Scale', '«Se comparó ___ con ___, en ___, y se midió ___». Si tu producto no está en el primer espacio, detente.', 'Frase completa'),
        p('Pide la ficha', 'FileSearch', 'Solo con ese texto. Citas textuales primero, después las seis casillas.', 'Ficha con citas'),
        p('Une los números', 'Calculator', 'Con lápiz: cada número de la ficha con el del artículo. El que quede suelto no se usa.', 'Artículo rayado y fecha'),
        p('Decide y archiva', 'Archive', 'Qué se puede decir, qué no y a quién. Lo firma el área médica.', 'Decisión con nombre'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La ficha del artículo de Edilson',
      alt: 'Ficha del metaanálisis de Wang: 23 estudios, 4.902 personas, la combinación ganó a la loratadina sola, y la decisión es no usarlo para el producto.',
      columnas: ['Casilla', 'Lo que quedó escrito'],
      filas: [
        ['Se comparó', 'Loratadina con montelukast, contra loratadina sola, montelukast solo o placebo'],
        ['En', '23 estudios y 4.902 personas con rinitis alérgica'],
        ['Se midió', 'El puntaje de síntomas de la nariz'],
        ['Resultado', 'La combinación fue mejor que la loratadina sola: −1,00, con intervalo de −1,35 a −0,65'],
        ['Límites', 'Solo inglés y chino, calidad no alta, resultados muy distintos entre estudios'],
        ['**Decisión**', '**No sirve para hablar de loratadina sola.** Queda en el área médica por si un médico pregunta'],
      ],
      nota: 'Datos del artículo citado en la lectura. La decisión es del caso.',
    },
    recursos: excel('ficha-de-evidencia', 'Ficha de evidencia y verificador de referencias', 'Las cinco referencias que dio Claude, comprobadas una por una, y la ficha del caso. En blanco, la hoja te dice si una referencia se puede usar y si tu producto es el que estudiaron.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: de una idea a cuatro piezas',
      intro: 'Dos días. La idea se aprueba antes de escribir la primera pieza.',
      pasos: [
        p('Escribe la idea y su respaldo', 'Lightbulb', 'Una frase de máximo veinte palabras. Al lado, la frase de la ficha o de la referencia que la sostiene.', 'Idea con su cita'),
        p('Escoge el lado', 'Split', 'Educativa o publicitaria. Si nombra, muestra o enlaza el producto, es publicidad.', 'Una de las dos palabras, por pieza'),
        p('Pide con medidas', 'Layers', 'Público, medida y llamado de cada pieza, en un solo encargo.', 'Encargo guardado'),
        p('Cuenta y recorta', 'Calculator', 'Palabras y caracteres. Léelas en voz alta y corta donde te trabes.', 'Conteo dentro de la medida'),
        p('Pide la imagen', 'Eye', 'Un objeto, un lugar o una situación. Sin médicos, pacientes ni «antes y después» inventados.', 'Encargo de imagen y versión final'),
        p('Prueba tres segundos', 'Timer', 'Cinco personas que no trabajen en salud. «¿Qué decía? ¿Qué harías?».', 'Cinco respuestas anotadas'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Las cuatro piezas de Caracolí',
      alt: 'Visita, correo e imagen de mostrador nombran el producto; la historia es educativa. Todas cumplen la medida pedida.',
      columnas: ['Pieza', 'Tipo', 'Medida pedida', 'Medida lograda', 'Le falta'],
      filas: [
        ['Visita', 'Publicidad', '90 segundos', '85 con cronómetro', 'Señales para enviar al médico'],
        ['Correo', 'Publicidad', '45 caracteres y 90 palabras', '32 y 83', 'Leyendas y número'],
        ['Historia', '**Educativa**', '12 palabras por pantalla', '7, 9 y 11', 'Cambiar la cama por la picazón y los días'],
        ['Cartel', 'Publicidad', '7 palabras de titular', '6', 'Leyendas y número'],
      ],
      nota: 'Primera versión real de Claude, del 31 de diciembre de 2026. Contamos las palabras y los caracteres. El cronómetro es inventado.',
    },
    recursos: excel('cuatro-piezas', 'Planeador de piezas con contador', 'Pegas el texto y la hoja cuenta palabras y caracteres, te avisa si te pasaste y te recuerda qué lleva cada pieza según sea educativa o publicitaria. Trae las cuatro del caso.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: tres miradas y dos firmas',
      intro: 'Veinte minutos para una pieza corta. Se revisa la pieza completa: texto, imagen, sonido y canal.',
      pasos: [
        p('Escribe tus tres problemas', 'Eye', 'Antes de abrir la revisión de la herramienta.', 'Tres líneas tuyas'),
        p('Pide la primera pasada', 'Filter', 'En una conversación nueva. Frase por frase, cita de la ficha, gravedad y quién decide. Sin reescribir.', 'Tabla de la herramienta'),
        p('Mira lo que no vio', 'Search', 'Lee «qué no pude comprobar» y resuélvelo: imagen, cuenta, trámite, enlaces.', 'Cada punto con respuesta'),
        p('Pasa a las dos personas', 'Users', 'Regulatorio: ficha y norma. Área médica: daño y claridad. Leen todo, no solo lo marcado.', 'Decisión de cada una'),
        p('Corrige una vez', 'RefreshCw', 'Junta los cambios en una sola versión nueva. Si cambia una palabra, vuelve a pasar.', 'Número de versión'),
        p('Regístralo', 'Signature', 'Pieza, versión, con qué se hizo, firmas, número de identificación y fecha.', 'Fila en el registro'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La lista de Saúl',
      alt: 'Ocho preguntas de la norma con lo que pasó en la historia de la influenciadora. Falló en siete y una quedó para consultar.',
      columnas: ['Pregunta', 'La historia de la influenciadora'],
      filas: [
        ['¿Dice solo lo aprobado en la ficha?', '**No.** Gripa, natural, no da sueño, 5 años'],
        ['¿Evita recomendaciones de profesionales de la salud?', '**No.** «Mi pediatra»'],
        ['¿Evita el miedo?', '**No.** «Puede volverse asma»'],
        ['¿Lleva las cinco leyendas, legibles?', '**No**'],
        ['¿Lleva el número de identificación?', '**No**'],
        ['¿Sale por un canal oficial?', '**No.** El número de ella'],
        ['¿Evita dirigirse a menores?', '**No.** Muestra a un niño'],
        ['¿Tiene promoción? ¿Está permitida y comunicada?', 'Consultar: 2 x 1'],
      ],
      nota: 'Lista de este curso, a partir de la Resolución 1896. Úsala con la norma abierta: no la reemplaza.',
    },
    recursos: excel('revision-y-registro', 'Revisión de piezas y registro de aprobación', 'La historia del caso, revisada frase por frase. En blanco, la hoja te dice si la pieza se detiene, se corrige o pasa a firmas. Incluye el registro, con aviso de lo que falta para publicar.'),
  },
  {
    proceso: {
      titulo: 'Procedimiento: tu campaña en diez días',
      intro: 'El plan se llena de atrás para adelante: primero la fecha de salida, después las paradas.',
      pasos: [
        p('Pon la fecha y las paradas', 'CalendarClock', 'Tres paradas: hallazgo, evidencia y publicación. Con nombre y reemplazo.', 'Tres nombres y tres reemplazos'),
        p('Empieza a contar', 'Flag', 'Dos semanas antes de salir. En los lugares con campaña y en los que no la tendrán.', 'Línea de base completa'),
        p('Reparte los diez días', 'Users', 'Una tarea, una persona, un día. Marca dónde entra la inteligencia artificial.', 'Plan sin casillas vacías'),
        p('Sal con lo que esté listo', 'BadgeCheck', 'Firmas completas y, si es publicidad, su número de identificación. Lo demás espera.', 'Registro al día'),
        p('Compara', 'BarChart3', 'Lo que subió con campaña, menos lo que subió sin ella. En Excel, a la vista.', 'Diferencia calculada'),
        p('Escribe las reglas y vuelve a escuchar', 'Repeat', 'Una página de política y la lista de comentarios nuevos.', 'Política con fecha y siguiente hallazgo'),
      ],
    },
    figura: {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'La política de una página',
      alt: 'Seis preguntas de la política de uso de inteligencia artificial con la respuesta de Laboratorios Caracolí.',
      columnas: ['Pregunta', 'Lo que escribió Caracolí'],
      filas: [
        ['¿Para qué la usamos?', 'Ordenar, resumir, escribir borradores y hacer la primera revisión'],
        ['¿Con qué cuenta?', 'La de la empresa. No la personal'],
        ['¿Qué no entra?', 'Datos personales, precios reservados y planes sin publicar'],
        ['¿Quién revisa?', 'Saúl y la doctora Ledesma. Reemplazos con nombre'],
        ['¿Dónde queda?', 'En el registro de aprobación, con versión y fecha'],
        ['¿A quién se avisa?', 'Error publicado: Saúl. Efecto adverso: farmacovigilancia, el mismo día'],
      ],
      nota: 'Ejemplo inventado. Revisa la tuya con el área jurídica.',
    },
    recursos: excel('campana-en-diez-dias', 'Tablero de campaña en diez días', 'Escribes la fecha de salida y la hoja calcula el calendario hábil, señala las paradas sin responsable, compara lugares con y sin campaña y te da la política de uso lista para adaptar.'),
  },
];

/** La figura va al final: las láminas citan las demás por su posición. */
export const conProcedimiento = (c, i) => {
  const { proceso, figura, recursos } = PROCEDIMIENTOS[i];
  return { ...c, proceso, recursos, figuras: [...c.figuras, figura] };
};
