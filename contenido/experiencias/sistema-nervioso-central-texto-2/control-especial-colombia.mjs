/**
 * Fuentes abiertas el 27-dic-2026.
 *
 * Normativa colombiana leída de primera mano: Resolución 1478 de 2006 del Ministerio de la
 * Protección Social, en el texto compilado del régimen legal de Bogotá (definiciones de
 * recetario oficial, monopolio del Estado y servicio farmacéutico; artículos 84, 86 y 87 sobre
 * el recetario; artículo 80 sobre cantidad máxima prescrita, con su modificación; capítulo de
 * infracciones, incluida la de dispensar con más de quince días de expedida la prescripción).
 *
 * Textos en PubMed Central para las dos imágenes: Schaffer 2023 (concentración de la
 * prescripción de opioides entre prescriptores en Australia) y Lächele 2024 (tamizaje de
 * medicamentos en Nigeria).
 *
 * NO se abrieron: la Resolución 1478 en el sitio del Fondo Nacional de Estupefacientes, que
 * respondió con error, ni cifras colombianas de consumo de opioides.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Fondo Nacional de Estupefacientes y medicamentos de control especial en Colombia',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Esta clase es la más colombiana de la unidad. Vas a ver qué significa que un medicamento sea de control especial, qué pide la norma al servicio farmacéutico y cómo evitar que el control termine dejando sin tratamiento a quien sí lo necesita.' },
  objetivo: 'El objetivo de esta clase es que apliques las reglas colombianas de control especial sin convertirlas en una barrera para el paciente.',
  gancho: {
    titulo: 'La fórmula de diecisiete días',
    texto: 'Doña Blanca viaja cuatro horas desde su vereda con la fórmula de morfina de su esposo, que tiene cáncer. La fórmula se expidió hace diecisiete días: el hombre empeoró, hubo que hospitalizarlo y nadie pudo salir antes. En el mostrador le dicen que así no se puede dispensar. Tienen razón en la norma. La pregunta es qué hace esa persona con esa respuesta, y si el servicio farmacéutico se queda ahí o hace algo más.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/concentracion-de-la-prescripcion-entre-medicos.webp', ancho: 709, alto: 528,
      alt: 'Curva que sube muy despacio hasta el 0,75 del eje horizontal y luego se dispara hasta 1,00 en el extremo derecho.',
      pie: 'Cómo se reparte la prescripción de opioides entre más de veintitrés mil prescriptores de Nueva Gales del Sur, en Australia, en inglés. El eje horizontal son los prescriptores ordenados de menor a mayor y el vertical, la proporción del total que formulan. La curva casi plana hasta el extremo derecho indica que una minoría concentra la mayor parte. No es un dato colombiano, pero explica por qué los sistemas de control miran patrones.',
      credito: { fuente: 'Schaffer AL, Gisev N, Blyth FM, et al. Drug Alcohol Rev. 2023;42(6):1472–81, figura 1', url: 'https://doi.org/10.1111/dar.13675', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/placas-sin-el-principio-activo-declarado.webp', ancho: 750, alto: 240,
      alt: 'Tres placas de cromatografía en blanco y negro, con carriles de manchas a distintas alturas y algunos carriles casi vacíos.',
      pie: 'Placas de un tamizaje de medicamentos hecho en Nigeria. Cada muestra se compara con una referencia, y un carril sin mancha indica que el producto no contiene el principio activo declarado. El control de estos medicamentos no es solo contra el desvío: también protege de productos que no son lo que dicen.',
      credito: { fuente: 'Lächele M, Gabel J, Sunny-Abarikwu N, et al. J Pharm Policy Pract. 2024;17(1):2432471, figura 1', url: 'https://doi.org/10.1080/20523211.2024.2432471', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    { pregunta: '¿Por qué la morfina no se compra como cualquier otro medicamento?', respuesta: 'Porque es monopolio del Estado: su adquisición se hace a través del Fondo Nacional de Estupefacientes o del fondo rotatorio departamental.' },
    { pregunta: 'Si la norma exige un recetario especial, ¿quién lo entrega?', respuesta: 'Los fondos rotatorios de estupefacientes de cada departamento, y solo a prescriptores en ejercicio legal.' },
  ],
  objetivos: [
    'Explicar qué es un medicamento de control especial y qué es monopolio del Estado.',
    'Describir las reglas del recetario oficial y sus copias.',
    'Reconocer los límites de cantidad y de vigencia de la prescripción.',
    'Aplicar el control sin negar el acceso a quien lo necesita.',
  ],
  conceptos: [
    { icono: 'ShieldCheck', termino: 'Control especial', definicion: 'Medicamento sometido a fiscalización por su potencial de dependencia o desvío [1].' },
    { icono: 'Landmark', termino: 'Monopolio del Estado', definicion: 'Derecho exclusivo del Estado: su compra se hace solo a través del fondo nacional o del rotatorio [1].' },
    { icono: 'FileText', termino: 'Recetario oficial', definicion: 'Documento oficial, personal e intransferible, con el que se formulan estos medicamentos [1].' },
    { icono: 'Building2', termino: 'Fondo rotatorio', definicion: 'Oficina departamental que entrega los recetarios y tramita las inscripciones [1].' },
    { icono: 'ClipboardList', termino: 'Servicio farmacéutico', definicion: 'Servicio de atención en salud responsable de lo técnico, científico y administrativo del medicamento [1].' },
  ],
  mapa: {
    centro: 'Control especial en Colombia',
    ramas: [
      { titulo: 'Quién controla', icono: 'Landmark', nodos: ['Fondo Nacional de Estupefacientes', 'Fondos rotatorios departamentales', 'Secretarías de salud'] },
      { titulo: 'Qué documentos', icono: 'FileText', nodos: ['Recetario oficial', 'Original y dos copias', 'Libros del servicio farmacéutico'] },
      { titulo: 'Qué límites', icono: 'Ruler', nodos: ['Hasta 30 días de tratamiento', 'Fenobarbital hasta 90 días', 'Vigencia de 15 días'] },
      { titulo: 'Qué no se puede', icono: 'XCircle', nodos: ['Autoformulación', 'Muestras como mercadeo', 'Dispensar fuera de plazo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué significa control especial',
      parrafos: [
        'En Colombia, ciertos medicamentos están **sometidos a fiscalización** por su potencial de causar dependencia o de ser desviados. Su manejo lo regula la Resolución 1478 de 2006 [1].',
        'Esa norma define dos cosas distintas que se confunden. Un medicamento de **control especial** está vigilado en todas sus etapas: fabricación, distribución, dispensación, compra, venta y destrucción [1].',
        'Un medicamento de **monopolio del Estado** va un paso más allá: su adquisición es exclusivamente a través del Fondo Nacional de Estupefacientes o del fondo rotatorio departamental [1].',
        'Esa es la razón por la que una droguería no compra morfina al mismo distribuidor que le vende el acetaminofén. El canal es otro, y está cerrado a propósito.',
        'Conviene saber también que el control no es un invento local. Colombia sigue convenios internacionales sobre sustancias fiscalizadas, y de ahí vienen los cupos anuales que el país debe pedir y justificar. Esa es la razón de fondo de tanto trámite.',
        'La misma resolución define el **servicio farmacéutico** como el responsable de las actividades técnicas, científicas y administrativas relacionadas con los medicamentos [1]. Las tres palabras importan: lo administrativo es parte del trabajo, no un estorbo.',
      ],
    },
    {
      titulo: 'El recetario oficial',
      parrafos: [
        'La prescripción de estos medicamentos solo se puede hacer en **recetarios oficiales**, que entregan los fondos rotatorios de estupefacientes a médicos en ejercicio legal de su profesión [1].',
        'El recetario es un documento **personal e intransferible** [1]. No se presta, no se comparte y no se usa en blanco.',
        'Tiene un original y dos copias, con un destino definido para cada una. El **original queda en el establecimiento** que dispensa; una copia es para el paciente y la otra, para el trámite administrativo [1].',
        'La norma añade algo que conviene saber: ninguna entidad puede exigir la fórmula en dos originales para soportar trámites internos [1]. Si alguien lo pide, está exigiendo algo que la resolución prohíbe.',
        'Y si a un profesional se le extravía el recetario, debe poner la denuncia e informar por escrito al fondo rotatorio de su departamento, con copia de esa denuncia [1].',
        'El registro de estos medicamentos se lleva en los **libros que maneja el servicio farmacéutico** [1]. Ese libro no es burocracia: es la trazabilidad que permite detectar un faltante.',
        'A eso se suma un reporte periódico. El Fondo Nacional de Estupefacientes explica que los movimientos del mes se reportan en el llamado anexo 13, dentro de los primeros diez días del mes siguiente, y que ese informe **debe coincidir con el inventario** del establecimiento [2]. Esa coincidencia es justamente lo que delata un desvío.',
      ],
    },
    {
      titulo: 'Cuánto y hasta cuándo',
      parrafos: [
        'Dos límites concretos aparecen en la norma y son los que más preguntas generan en el mostrador.',
        'El primero es **cuánto se puede prescribir**. Para los medicamentos de control especial, hasta la dosis requerida para **30 días calendario**. El fenobarbital tiene un tratamiento distinto: hasta 90 días. Y los productos elaborados a partir de cannabis clasificados como de control especial, un máximo de 30 días [1].',
        'El segundo es **hasta cuándo sirve la fórmula**. La resolución tipifica como infracción dispensar un medicamento de control especial con **más de quince días** de haber sido expedida la prescripción [1].',
        'Ahí está el caso de doña Blanca. Diecisiete días superan el plazo, y por eso el mostrador no puede dispensar.',
        'La norma también considera infracción la **autoformulación** de medicamentos de control especial por parte de médicos, y entregar muestras de estos medicamentos al cuerpo médico o a las instituciones como estrategia de mercadeo [1].',
        'Ese último punto conecta con la imagen que abre la clase. En ese estudio australiano, el grupo que más prescribe concentra la mayor parte de los opioides formulados [3]. Los sistemas de control miran patrones, porque el desvío rara vez se ve en una receta aislada.',
      ],
    },
    {
      titulo: 'El riesgo de controlar de más',
      parrafos: [
        'Hasta aquí, la norma. Ahora el problema que casi nunca se nombra en clase.',
        'Conviene además distinguir dos categorías que se mezclan. El mismo Fondo aclara que los de **control especial** requieren trazabilidad y pueden distribuirlos entidades autorizadas, mientras que los de **monopolio del Estado** solo se compran al Fondo o a su oficina departamental [2]. No todo lo controlado es monopolio.',
        'El control existe por una razón real: estos medicamentos pueden desviarse y pueden causar daño. La segunda imagen muestra otra cara del mismo asunto: en mercados sin control, circulan productos que **ni siquiera contienen el principio activo declarado** [4].',
        'Pero el exceso de control tiene su propio costo, y en dolor es muy concreto: personas con cáncer que no reciben su morfina, o que la reciben tarde, porque el trámite es más largo que su vida.',
        'Hay un dato que vale la pena mirar de frente: Colombia tiene un consumo de opioides bajo para el dolor, y eso no significa que haya menos dolor. Significa que hay dolor sin tratar.',
        'En la práctica aparecen tres barreras. La **distancia**, porque no toda droguería está inscrita para manejar estos medicamentos. El **tiempo**, porque entre la consulta, el recetario y la dispensación corren días contra un plazo de quince. Y el **miedo**, porque hay quien prefiere no formular para no exponerse a una sanción.',
        'Ninguna de esas tres barreras está en la norma. Son efectos de cómo la aplicamos.',
        'Hay una idea que ayuda a sostener el equilibrio: el control protege del desvío, y el acceso protege del dolor. Si al aplicar la norma solo se cuida uno de los dos, el servicio está fallando a la mitad de su tarea.',
        'Por eso esta clase no se trata solo de cumplir. Se trata de cumplir **y** de que el paciente reciba su medicamento.',
      ],
    },
    {
      titulo: 'Qué haces tú',
      parrafos: [
        'Cinco conductas que caben en la jornada y cambian el resultado.',
        'Antes de la lista, una advertencia de tono. Quien llega con una fórmula de morfina suele estar en el peor momento de su vida, o acompañando a alguien que lo está. El trámite es obligatorio; el trato seco, no.',
        '**Verifica el recetario completo**, no solo la firma: que sea el oficial, que esté dentro del plazo y que las copias queden donde deben quedar [1].',
        '**Cuenta los días en voz alta.** Al entregar, dile al paciente desde cuándo cuenta el plazo y cuándo debe volver. Es la intervención que más fórmulas vencidas evita.',
        '**Anticipa la siguiente fórmula.** En tratamientos de 30 días, la nueva consulta se agenda antes de que se acabe el medicamento, no el día que se acaba.',
        '**No improvises con el libro ni con el reporte.** El registro se lleva al día y el informe mensual debe cuadrar con el inventario [1,2]. Un faltante detectado hoy es un problema; detectado en tres meses, es otro.',
        '**Y si no puedes dispensar, no termines ahí.** A doña Blanca le explicas por qué, le escribes qué necesita, le dices a quién acudir y, si puedes, llamas tú a la institución. La norma te impide entregar el medicamento. No te impide resolverle el camino.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Lo que pide la norma',
      alt: 'El recetario es oficial y personal, el original queda en quien dispensa y hay límites de cantidad y de vigencia.',
      columnas: ['Aspecto', 'Qué dice la Resolución 1478 de 2006'],
      filas: [
        ['Quién entrega el recetario', 'Los fondos rotatorios de estupefacientes, a prescriptores en ejercicio legal [1]'],
        ['Naturaleza del recetario', '**Personal e intransferible** [1]'],
        ['Copias', 'Original para quien dispensa; una copia al paciente y otra para el trámite [1]'],
        ['Cantidad máxima', 'Hasta **30 días** de tratamiento; fenobarbital hasta 90 días [1]'],
        ['Vigencia', 'Es infracción dispensar con más de **15 días** de expedida [1]'],
        ['Extravío del recetario', 'Denuncia e informe escrito al fondo rotatorio [1]'],
      ],
      fuente: 'Resolución 1478 de 2006 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Quince días, y el reloj corre desde la consulta',
      texto: 'Dispensar un medicamento de control especial con más de quince días de expedida la prescripción es una infracción. Decirlo al entregar, con la fecha en la mano, evita que el paciente pierda el viaje la próxima vez.',
    },
    {
      tipo: 'flujo', despuesDe: 4,
      titulo: 'Llega una fórmula de control especial',
      alt: 'Se verifica el recetario oficial, se cuenta el plazo, se revisa la cantidad y, si no se puede dispensar, se resuelve el camino.',
      preguntas: [
        { pregunta: '¿Viene en recetario oficial, completo y legible?', respuestas: [
          { cuando: 'No', hacer: 'No se puede dispensar: explicar qué falta y a quién acudir [1].', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Verificar la fecha de expedición.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Han pasado más de quince días desde que se expidió?', respuestas: [
          { cuando: 'Sí', hacer: 'Es infracción dispensar: orientar para una nueva prescripción [1].', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar que la cantidad no exceda los límites.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Quedan registradas las copias y el libro?', respuestas: [
          { cuando: 'No', hacer: 'Completar el registro antes de cerrar la entrega [1].', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Explicar el plazo de la próxima fórmula y agendar.', tono: 'bien' },
        ] },
      ],
      fuente: 'Resolución 1478 de 2006 [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una institución exige al paciente llevar la fórmula de control especial en dos originales para su trámite interno. ¿Qué corresponde?',
      opciones: [
        { texto: 'Cumplir: cada institución define sus trámites.', correcta: false, retro: 'La resolución prohíbe expresamente exigir la fórmula en dos originales [1].' },
        { texto: 'Señalar que la norma no permite esa exigencia.', correcta: true, retro: 'El original queda en quien dispensa y hay dos copias con destino definido [1].' },
        { texto: 'Pedir al médico que expida dos recetarios.', correcta: false, retro: 'Duplicar recetarios oficiales abre justo el riesgo que la norma busca evitar.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Llega una fórmula de morfina expedida hace dieciséis días. ¿Qué haces?',
      opciones: [
        { texto: 'Dispensar: la diferencia es de un solo día.', correcta: false, retro: 'Pasados los quince días, dispensar está tipificado como infracción [1].' },
        { texto: 'No dispensar, y gestionar que consiga una nueva prescripción.', correcta: true, retro: 'Se cumple la norma y además se resuelve el problema del paciente [1].' },
        { texto: 'Entregar solo una parte, para no dejarlo sin nada.', correcta: false, retro: 'El plazo vencido no se arregla reduciendo la cantidad.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa un opioide del día a día', texto: 'Qué vigilar al entregar tramadol y qué explicar a la familia.', boton: 'Consultar la ficha', ruta: '/vademecum/tramadol' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de farmacología general, con la explicación de cada respuesta.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacologia-general' },
  ],
  ejemploResuelto: {
    titulo: 'Treinta días que se vuelven veinte',
    enunciado: 'Un paciente con dolor oncológico recibe fórmula para 30 días. Entre que consigue la cita, le expiden el recetario y viaja a la droguería inscrita, pierde días cada mes y siempre llega al final sin medicamento.',
    pasos: [
      { titulo: 'Mide dónde se van los días', accion: 'Preguntas cuántos días pasan entre la consulta, el recetario y la entrega.', porque: 'Sin medir el circuito, cada mes se repite el mismo problema.' },
      { titulo: 'Marca el plazo en el empaque', accion: 'Escribes la fecha de expedición y la fecha límite de los quince días.', porque: 'Es el límite que la norma fija para dispensar [1].' },
      { titulo: 'Agenda la próxima consulta hoy', accion: 'Propones que la cita quede antes de que se acabe el medicamento.', porque: 'La prescripción cubre hasta 30 días, así que la siguiente debe estar lista antes [1].' },
      { titulo: 'Verifica dónde puede reclamar', accion: 'Confirmas qué establecimientos de su zona están inscritos para estos medicamentos.', porque: 'No toda droguería puede dispensarlos, y el viaje perdido es una barrera real.' },
      { titulo: 'Deja el circuito por escrito', accion: 'Le entregas una hoja con los pasos, las fechas y los teléfonos.', porque: 'Convierte un trámite que cambia cada mes en una rutina predecible.' },
    ],
    conclusion: 'El tratamiento no cambió, y la norma tampoco. Lo que cambió es que el paciente deja de quedarse sin medicamento los últimos días de cada mes.',
  },
  practica: {
    titulo: 'El recetario perdido', objetivo: [3],
    enunciado: 'Un médico de una IPS rural cuenta que le robaron el bolso con su recetario oficial. Pregunta en la farmacia qué debe hacer, y mientras tanto quiere seguir formulando a sus pacientes con dolor.',
    preguntas: ['¿Qué debe hacer con el recetario perdido?', '¿Puede seguir formulando con otro recetario?', '¿Qué aportas tú?'],
    pistas: ['La norma lo dice expresamente.', 'Piensa en qué significa intransferible.', 'Hay pacientes esperando.'],
    solucion: [
      '**Poner la denuncia e informar por escrito al fondo rotatorio** de su departamento, adjuntando copia de la denuncia [1].',
      '**No con un recetario ajeno.** El recetario es personal e intransferible [1]; debe tramitar los suyos ante el fondo rotatorio.',
      '**Aportas el procedimiento y la urgencia**: le explicas los pasos, le ayudas a ubicar el fondo rotatorio y señalas qué pacientes quedan sin cobertura mientras tanto, para que el servicio busque una alternativa con otro prescriptor.',
    ],
  },
  caso: {
    titulo: 'Muestras de cortesía', objetivo: [1, 4],
    contexto: 'Un representante ofrece al servicio farmacéutico muestras de un medicamento de control especial, para que los médicos lo conozcan.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'Aceptar: son para uso profesional y no se venden.', correcta: false, retro: 'La resolución tipifica como infracción entregar muestras de control especial como estrategia de mercadeo [1].' },
      { texto: 'Rechazarlas y explicar que la norma lo prohíbe.', correcta: true, retro: 'Entregar muestras de estos medicamentos con fines de mercadeo está tipificado como infracción [1].' },
      { texto: 'Aceptarlas y registrarlas en el libro.', correcta: false, retro: 'Registrarlas no corrige el origen: la entrega misma es la infracción.' },
      { texto: 'Aceptar solo si las autoriza el médico jefe.', correcta: false, retro: 'Ninguna autorización interna levanta una prohibición de la norma.' },
    ],
  },
  errores: [
    { error: 'Dispensar con la fórmula vencida «porque el paciente viene de lejos».', correccion: 'Es una infracción; lo que corresponde es resolverle el trámite [1].' },
    { error: 'Usar un recetario oficial ajeno.', correccion: 'Es personal e intransferible [1].' },
    { error: 'Exigir la fórmula en dos originales.', correccion: 'La resolución prohíbe esa exigencia [1].' },
    { error: 'Llevar el libro de control al final del mes.', correccion: 'El registro se lleva al día: es la trazabilidad del medicamento [1].' },
    { error: 'Negar el acceso por miedo a la sanción.', correccion: 'El control no exime de garantizar el tratamiento de quien lo necesita.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué significa monopolio del Estado?', respuesta: 'Que la adquisición se hace exclusivamente a través del fondo nacional o del fondo rotatorio.' },
    { objetivo: 2, pregunta: '¿Quién entrega los recetarios oficiales?', respuesta: 'Los fondos rotatorios de estupefacientes de cada departamento.' },
    { objetivo: 2, pregunta: '¿Dónde queda el original de la fórmula?', respuesta: 'En el establecimiento que dispensa; una copia al paciente y otra para el trámite.' },
    { objetivo: 3, pregunta: '¿Hasta cuántos días de tratamiento se puede prescribir?', respuesta: 'Hasta 30 días calendario; el fenobarbital, hasta 90.' },
    { objetivo: 3, pregunta: '¿Cuál es el plazo para dispensar?', respuesta: 'Quince días desde que se expidió la prescripción.' },
    { objetivo: 4, pregunta: 'Menciona dos barreras de acceso que no están en la norma.', respuesta: 'La distancia a un establecimiento inscrito y el miedo a formular.' },
  ],
  resumen: [
    'La **Resolución 1478 de 2006** regula el manejo de estos medicamentos en Colombia [1].',
    'El **recetario oficial** lo entregan los fondos rotatorios y es personal e intransferible [1].',
    'Se prescribe hasta **30 días** y se dispensa dentro de los **15 días** siguientes [1].',
    'El registro se lleva en los **libros del servicio farmacéutico** [1].',
    'Cumplir la norma y **garantizar el acceso** son la misma tarea, no tareas opuestas.',
  ],
  referencias: [
{ cita: 'Colombia, Ministerio de la Protección Social. Resolución 1478 de 2006, por la cual se expiden normas para el control, seguimiento y vigilancia de la importación, exportación, procesamiento, síntesis, fabricación, distribución, dispensación, compra, venta, destrucción y uso de sustancias sometidas a fiscalización, medicamentos o cualquier otro producto que las contengan y sobre aquellas que son monopolio del Estado [Internet]. Bogotá: Régimen Legal de Bogotá [citado 27 dic 2026]. Disponible en: https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=20670', url: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=20670' },
    { cita: 'Colombia, Ministerio de Salud y Protección Social, Fondo Nacional de Estupefacientes; Consejo Profesional de Medicina Veterinaria y Zootecnia de Colombia. ABECÉ para el uso de medicamentos de control especial en medicina veterinaria [Internet]. Bogotá: FNE [citado 27 dic 2026]. Disponible en: https://fne.minsalud.gov.co/Style%20Library/assets/Fne_paginas/Home/Banner/22012026/ABECE%20DE%20MEDICAMENTOS%20DE%20CONTROL%20ESPECIAL-%20APROBADO%20(3).pdf', url: 'https://fne.minsalud.gov.co/Style%20Library/assets/Fne_paginas/Home/Banner/22012026/ABECE%20DE%20MEDICAMENTOS%20DE%20CONTROL%20ESPECIAL-%20APROBADO%20(3).pdf' },
    { cita: 'Schaffer AL, Gisev N, Blyth FM, et al. Opioid prescribing patterns among medical practitioners in New South Wales, Australia. Drug Alcohol Rev. 2023;42(6):1472-81.', url: 'https://doi.org/10.1111/dar.13675' },
    { cita: 'Lächele M, Gabel J, Sunny-Abarikwu N, et al. Screening for substandard and falsified medicines in Nigeria using visual inspection and GPHF-Minilab analysis: lessons learnt for future trainings. J Pharm Policy Pract. 2024;17(1):2432471.', url: 'https://doi.org/10.1080/20523211.2024.2432471' },
  ],
  keywords: ['medicamentos de control especial', 'Fondo Nacional de Estupefacientes', 'Resolución 1478 de 2006', 'recetario oficial', 'monopolio del Estado', 'fondo rotatorio de estupefacientes', 'dispensación de opioides', 'acceso a la morfina'],
};
