/**
 * Láminas de la unidad 3 de Gestión de Calidad: cada clase en 10 hojas que se
 * pasan como diapositivas, siguen el audio y arman el video
 * (docs/PLANTILLA-CLASE.md, «Láminas ilustradas»).
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA y sin texto: las etiquetas van aquí, en % desde la esquina
 * superior izquierda.
 */
const MEDIDAS = {
  'tres-correos': [1200, 800],
  'piso-paredes-y-techo': [790, 1000],
  'secado-a-ojo': [1200, 848],
  'cuatro-etapas-del-producto': [1200, 311],
  'escuchar-el-granulador': [1175, 1000],
  'mismo-polvo-otro-proceso': [1200, 615],
  'cuatro-archivos': [1200, 866],
  'dos-mallas-del-molino': [1200, 237],
  'camion-y-derrumbe': [1200, 667],
  'a-quien-le-importa': [1200, 882],
  'politica-en-la-pared': [1200, 926],
  'cabezal-gastado-y-nuevo': [1200, 778],
  'dos-correos-separados': [1200, 914],
  'bodega-llena-y-reserva': [1200, 612],
  'tres-formatos-una-tableta': [1200, 973],
  'lote-producto-organizacion': [1200, 463],
};
const dibujo = (nombre, alt) => ({ src: `/img/clases/laminas/${nombre}.webp`, ancho: MEDIDAS[nombre][0], alto: MEDIDAS[nombre][1], alt });
const foto = (nombre) => `/img/clases/${nombre}.webp`;
const e = (x, y, titulo, texto, lado, color) => ({ x, y, titulo, ...(texto ? { texto } : {}), ...(lado ? { lado } : {}), ...(color === undefined ? {} : { color }) });
const clase = (titulo, diapositivas) => [{
  tipo: 'clase', estilo: 'lamina', titulo, despuesDe: 0,
  descripcion: 'Pásalas a tu ritmo o escúchalas con la voz de la clase. También sirven impresas.',
  diapositivas,
}];

export const LAMINAS = [
  clase('Tres modelos de calidad, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Tres correos **para hoy**',
      ilustracion: dibujo('tres-correos', 'Un profesional frente a su computador mira tres sobres abiertos: de uno sale una fábrica, de otro una bodega con un camión y del tercero una droguería.'),
      etiquetas: [e(20, 14, 'Laboratorio', '¿Cumplen con ICH Q10? Adjunte el certificado.', 'izq', 0), e(24, 62, 'Duván', 'Trabaja en calidad y responde por los tres.', 'izq', 4), e(56, 14, 'Bodega', 'Nos piden un certificado ISO 9001.', 'der', 3), e(87, 14, 'Droguería', 'Somos pequeños, ¿no necesitamos sistema?', 'der', 1)],
      nota: 'Uno de los tres parte de una idea equivocada.',
    },
    {
      voz: 's1.0', titulo: 'Un sistema **no es una carpeta**', fuentes: [2],
      neutra: true,
      compara: [
        { titulo: 'Hay carpeta', puntos: ['Dice cuánto debe resistir la tableta', 'Nadie sabe a quién llamar', '«Mañana busco el procedimiento»'] },
        { titulo: 'Hay sistema', puntos: ['Alguien detiene el lote y busca la causa', 'Hay un nombre y un teléfono', 'Hay un primer paso'] },
      ],
      nota: 'La prueba: ¿qué harías si encuentras algo raro a las once de la noche?',
    },
    {
      voz: 's2.0', titulo: 'Las BPM **obligan**', tono: 'alerta', fuentes: [1],
      puntos: ['Resolución 1160 de 2016: para quien fabrica', 'Política autorizada por la alta dirección', 'Desviaciones investigadas y cambios aprobados antes', 'El INVIMA verifica y expide el certificado'],
      frase: 'Las buenas prácticas ya traen gestión por dentro.',
    },
    {
      voz: 's2.3', titulo: 'Y a quien **no fabrica**, también', tono: 'alto', fuentes: [4, 5],
      puntos: ['Decreto 780 de 2016 y Resolución 1403 de 2007', 'Para quien almacena, distribuye o dispensa', 'Piden desarrollar y mantener un sistema de gestión de la calidad'],
      frase: 'La norma no hace excepción por tamaño.',
      nota: 'La droguería sí necesita un sistema. El tercer correo estaba equivocado.',
    },
    {
      voz: 's3.0', titulo: 'ICH Q10 **recomienda**', fuentes: [2, 6],
      puntos: ['Es de 2008 y está pensada para medicamentos', 'Acompaña al producto desde el desarrollo hasta el final', 'Convierte el papel de la gerencia en tareas', 'No crea exigencias nuevas'],
      frase: 'El certificado de Q10 no existe.',
      nota: 'Si alguien te lo ofrece, desconfía.',
    },
    {
      voz: 's4.0', titulo: 'ISO 9001 **se elige**', fuentes: [3, 8],
      puntos: ['Sirve para cualquier empresa', 'La edición vigente es de septiembre de 2026', 'La empresa decide si la usa y si se certifica', 'Certifica un organismo independiente'],
      nota: 'Que la pida un cliente es una razón comercial válida. Llámala por su nombre.',
    },
    {
      voz: 's4.3', titulo: 'Los tres **se apoyan**', fuentes: [1, 2],
      ilustracion: dibujo('piso-paredes-y-techo', 'Una casa separada en tres capas: abajo un cimiento rojo, en el medio las paredes azules con un laboratorio adentro y arriba un techo turquesa.'),
      etiquetas: [e(20, 32, 'ISO 9001', 'Una estructura que cualquier visitante reconoce.', 'izq', 4), e(22, 57, 'ICH Q10', 'Las paredes de una casa farmacéutica.', 'izq', 0), e(82, 79, 'BPM', 'El piso que la ley exige.', 'der', 2)],
      nota: 'Una pared no reemplaza al piso: ISO 9001 no autoriza a fabricar.',
    },
    {
      voz: 's5.0', titulo: 'Qué modelo te toca, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Escribe qué hace cada sede', 'Anota lo que la obliga', 'Mide el punto de partida', 'Mira si los problemas se repiten', 'Pregunta quién pide algo más', 'Responde y lleva el plan a la dirección'],
      nota: 'El orden importa: hay empresas que consiguen el diploma y conservan el problema.',
    },
    {
      voz: 'f4', titulo: 'Una respuesta **para cada correo**', tono: 'bien', fuentes: [1, 4, 5, 6],
      figura: 4,
    },
    { voz: 'resumen', titulo: 'Tres modelos, **un sistema**', mapa: true, nota: 'Tu reto: escribe qué hace tu empresa y señala la norma que la obliga.' },
  ]),
  clase('El modelo ICH Q10, en láminas', [
    {
      voz: 'bienvenida', titulo: 'El secado que **nadie entendía**',
      ilustracion: dibujo('secado-a-ojo', 'Un operario ajusta la perilla de un secador mirando los gránulos. Una profesional muestra un informe muy delgado a un gerente que no levanta la vista.'),
      etiquetas: [e(24, 47, 'El secador', 'El tiempo escrito nunca alcanza.', 'izq', 0), e(40, 45, 'A ojo', 'Cada turno lo alarga.', 'izq', 1), e(71, 48, 'Dos páginas', 'Es todo el informe de quien lo desarrolló.', 'der', 2), e(85, 52, 'Rubiel', '«Eso es un tema de calidad».', 'der', 3)],
      nota: 'Esta semana, un lote quedó con la humedad por fuera del límite.',
    },
    {
      voz: 's1.0', titulo: 'Tres metas **para el sistema**', fuentes: [1],
      puntos: ['Realizar el producto: que salga como lo necesitan paciente, profesional y autoridad', 'Mantener el control: confiar en que mañana también cumple', 'Facilitar la mejora: reducir la variación sin esperar la falla'],
      frase: 'Cumplir hoy porque alguien ajustó a ojo es suerte con uniforme.',
    },
    {
      voz: 's2.0', titulo: 'Una vida en **cuatro etapas**', fuentes: [1],
      ilustracion: dibujo('cuatro-etapas-del-producto', 'Cuatro escenas unidas por flechas: frascos de laboratorio, unas manos que entregan una carpeta, una tableteadora y un estante con cajas y muestras.'),
      etiquetas: [e(10, 70, 'Desarrollo', 'Diseña el producto y el proceso.', 'izq', 4), e(37, 60, 'Transferencia', 'Entrega conocimiento, no solo la receta.', 'izq', 0), e(64, 78, 'Fabricación', 'Produce, vigila y mejora.', 'der', 3), e(90, 78, 'Descontinuación', 'Guarda documentos, muestras y quejas.', 'der', 1)],
      nota: 'El problema de Manizales se vio en la tercera etapa. Nació en la segunda.',
    },
    {
      voz: 's2.3', titulo: 'Lo que **no llegó por escrito**', tono: 'alerta',
      imagen: foto('granulador-y-secador-continuos'),
      puntos: ['¿Por qué ese tiempo de secado y no otro?', '¿Qué pasa si te quedas corto?', 'Sin esas razones, la planta lo descubre otra vez'],
      nota: 'Si solo corriges el lote, el secado sigue siendo un misterio.',
    },
    {
      voz: 's4.0', titulo: 'Quién **responde al final**', tono: 'alto', fuentes: [1, 2],
      puntos: ['La alta dirección: lo dice Q10 y lo exige la Resolución 1160', 'Define quién responde por qué y aprueba la política', 'Consigue gente, equipos y tiempo', 'Revisa con datos si el sistema funciona'],
      nota: 'Eso no significa que el gerente firme liberaciones: para eso hay una unidad de calidad independiente.',
    },
    {
      voz: 'f1', titulo: 'Quién decide **qué**', fuentes: [1, 2],
      figura: 1,
    },
    {
      voz: 's5.0', titulo: 'Llevarlo a la dirección, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Escribe la regla antes de necesitarla', 'Lleva la cuenta de los ajustes', 'Nombra la meta que falla', 'Ubica la etapa donde nació', 'Separa las tareas y pide una decisión', 'Deja la decisión por escrito'],
      nota: 'Una regla contesta tres cosas: qué se avisa, a quién y en cuánto tiempo.',
    },
    {
      voz: 'f4', titulo: 'La regla de **escalamiento**', tono: 'bien', fuentes: [1],
      figura: 4,
    },
    {
      voz: 's6.0', titulo: '¿Sirve de algo **el modelo**?', fuentes: [4],
      figura: 3,
    },
    { voz: 'resumen', titulo: 'ICH Q10, **en un mapa**', mapa: true, nota: 'Tu reto: escribe qué situación de tu área debe subir el mismo día y a quién.' },
  ]),
  clase('Conocimiento y riesgo, en láminas', [
    {
      voz: 'bienvenida', titulo: 'El último mes **de Eugenia**',
      ilustracion: dibujo('escuchar-el-granulador', 'Una operaria con experiencia acerca el oído a un granulador de acero. A su lado, un profesional sentado con una libreta en blanco la escucha. Afuera llueve.'),
      etiquetas: [e(18, 22, 'Eugenia', 'Veintidós años de oficio. Se jubila en un mes.', 'izq', 1), e(44, 45, 'El sonido', 'Así sabe que la mezcla está lista.', 'izq', 0), e(68, 8, 'La lluvia', 'Hay que poner menos agua.', 'der', 4), e(78, 64, 'Arnulfo', 'Una libreta en blanco y dos decisiones.', 'der', 3)],
      nota: 'El procedimiento no dice nada del sonido ni de la lluvia.',
    },
    {
      voz: 's1.0', titulo: 'Saber y **medir el peligro**', fuentes: [1],
      neutra: true,
      compara: [
        { titulo: 'La planta que guardó', puntos: ['Llega una tableta partida', 'Recuerda la guía desajustada', 'Encuentra el informe y la revisa en una hora'] },
        { titulo: 'La planta que olvidó', puntos: ['Llega la misma queja', 'Nadie sabe nada', 'Empieza de cero'] },
      ],
      nota: 'Las dos tienen el mismo procedimiento de quejas.',
    },
    {
      voz: 's2.0', titulo: 'El conocimiento, en **cuatro verbos**', fuentes: [1],
      figura: 0,
    },
    {
      voz: 'i1', titulo: 'El mismo nombre, **otro comportamiento**',
      imagen: foto('manitol-en-dos-formas-cristalinas'),
      puntos: ['Es manitol en todas las fotos', 'Los cristales están organizados de otra forma', 'No se comportan igual en la máquina'],
      nota: 'Eso no lo dice la etiqueta. Alguien tiene que saberlo y dejarlo escrito.',
    },
    {
      voz: 's4.0', titulo: 'El riesgo, con **tres preguntas**', fuentes: [2],
      puntos: ['¿Qué puede salir mal?', '¿Qué tan probable es?', '¿Qué consecuencias tendría para el paciente?'],
      frase: '«No se sabe» también es una respuesta.',
      nota: 'Contéstalas entre varias áreas: quien opera ve un peligro y quien analiza ve otro.',
    },
    {
      voz: 'f1', titulo: 'Cuánta **formalidad** merece', fuentes: [2],
      figura: 1,
    },
    {
      voz: 's5.1', titulo: 'Cumplía la especificación **y salió mal**', tono: 'alto', fuentes: [6],
      ilustracion: dibujo('mismo-polvo-otro-proceso', 'Dos tambores iguales con polvo blanco. Bajo la lupa, uno muestra solo cristales limpios y el otro tiene partículas rojas escondidas.'),
      etiquetas: [e(24, 48, 'Antes del cambio', 'Cristales limpios.', 'izq', 4), e(71, 48, 'Después del cambio', 'Una impureza que nadie buscaba.', 'der', 2)],
      nota: 'Valsartán, 2018. El dibujo es una representación: las impurezas no se ven así.',
    },
    {
      voz: 's5.2', titulo: 'Evaluar el cambio **de un proveedor**', tono: 'bien',
      pasos: true,
      puntos: ['Busca lo que ya se sabe', 'Pregunta qué cambió', 'Haz las tres preguntas', 'Define la formalidad', 'Pide lo que falta', 'Decide y difunde'],
      nota: 'El análisis no sirve para justificar un incumplimiento.',
    },
    {
      voz: 'f4', titulo: 'Tres veces **«no se sabe»**', tono: 'alto', fuentes: [2],
      figura: 4,
    },
    { voz: 'resumen', titulo: 'Los dos **habilitadores**', mapa: true, nota: 'Tu reto: pregúntale a la persona con más años en tu área qué hace distinto y por qué.' },
  ]),
  clase('Los cuatro elementos, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Cuatro archivos, **una historia**',
      ilustracion: dibujo('cuatro-archivos', 'Un profesional mira cuatro carpetas abiertas: una gráfica que baja, dos tabletas partidas en una bolsa, una malla de molino y una hoja casi vacía.'),
      etiquetas: [e(13, 73, 'Producción', 'La dureza baja en cada lote.', 'izq', 0), e(38, 70, 'Quejas', 'Dos droguerías: tabletas partidas.', 'izq', 2), e(60, 70, 'Mantenimiento', 'Otra malla, «mientras llega la original».', 'der', 1), e(84, 73, 'Gerencia', '«Sin novedades en producto».', 'der', 3)],
      nota: 'Cada archivo está al día. ¿Por qué nadie vio lo que pasaba?',
    },
    {
      voz: 's1.0', titulo: 'Una carrera **de relevos**', fuentes: [1],
      figura: 1,
    },
    {
      voz: 's2.0', titulo: 'Ocho veces **«cumple»**', tono: 'alerta',
      figura: 0,
    },
    {
      voz: 's2.2', titulo: 'Mirar **hacia dónde va**', fuentes: [2, 3],
      imagen: foto('tabletas-separadas-por-lote-y-defecto'),
      puntos: ['La 1160 pide evaluaciones regulares de la calidad', 'También revisar las quejas, en busca de lo que se repite', 'La OMS recomienda una revisión de producto, normalmente anual'],
      nota: 'Un hábito: al revisar un resultado, pon al lado los cinco anteriores.',
    },
    {
      voz: 's3.0', titulo: 'Tres acciones **distintas**', fuentes: [1, 3],
      puntos: ['Corrección: arregla el caso y la causa sigue viva', 'Correctiva: quita la causa para que no se repita', 'Preventiva: quita una causa que aún no hace daño'],
      frase: 'Se cierra con un dato, no con una firma.',
      nota: 'El criterio se escribe antes: diez lotes con la dureza de siempre.',
    },
    {
      voz: 's4.0', titulo: 'No existe el cambio **«mientras tanto»**', tono: 'alto', fuentes: [2],
      ilustracion: dibujo('dos-mallas-del-molino', 'Dos secuencias. Una malla fina da gránulos parejos y una tableta entera. Una malla gruesa da gránulos disparejos y una tableta partida.'),
      etiquetas: [e(6, 85, 'Malla original', 'Gránulo parejo.', 'izq', 4), e(42, 60, 'Tableta firme', 'Cerca de 12 kp.', 'izq', 0), e(58, 85, 'Malla provisional', 'Gránulo disparejo.', 'der', 1), e(94, 60, 'Tableta débil', 'Dos quejas en la calle.', 'der', 2)],
      nota: 'La Resolución 1160 exige aprobar los cambios que puedan afectar la calidad.',
    },
    {
      voz: 's5.0', titulo: 'De la tendencia al cierre, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Pon los datos en orden', 'Calcula a dónde llega', 'Busca qué cambió en esa fecha', 'Cuida lo ya fabricado', 'Separa las tres acciones', 'Cierra con el dato'],
      nota: 'Pide que cada acta de la dirección muestre una tendencia y una decisión.',
    },
    {
      voz: 'f4', titulo: 'El plan **de Popayán**', tono: 'bien', fuentes: [1, 2, 3],
      figura: 4,
    },
    {
      voz: 's6.0', titulo: 'Lo que obliga y **lo que recomienda**', tono: 'alerta', fuentes: [1, 2, 3],
      neutra: true,
      compara: [
        { titulo: 'Resolución 1160: obliga', puntos: ['Investigar y registrar desviaciones', 'Aprobar y validar cambios', 'Que la alta dirección responda'] },
        { titulo: 'ICH Q10 y OMS: recomiendan', puntos: ['CAPA con causa raíz y eficacia', 'Revisión por la dirección', 'Los cuatro elementos juntos'] },
      ],
      nota: 'En tus documentos, separa lo que la norma pide de lo que tu empresa añadió.',
    },
    { voz: 'resumen', titulo: 'Cuatro elementos, **un relevo**', mapa: true, nota: 'Tu reto: toma los últimos ocho lotes de un producto y dibuja la línea.' },
  ]),
  clase('Contexto y partes interesadas, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Sesenta renglones y **un derrumbe**',
      ilustracion: dibujo('camion-y-derrumbe', 'Un camión refrigerado detenido ante un derrumbe en una carretera de montaña. Al otro lado, una directora sostiene una lista larguísima que llega al suelo.'),
      etiquetas: [e(48, 58, 'La vía cerrada', 'Un camión con vacunas, nueve horas.', 'izq', 2), e(17, 45, 'Cadena de frío', 'Las neveras aguantan ocho.', 'izq', 4), e(92, 25, 'Betty', 'Dirige un operador logístico en Ibagué.', 'der', 0), e(85, 65, 'La matriz', 'Sesenta renglones. Ninguno sobre la carretera.', 'der', 3)],
    },
    {
      voz: 's1.0', titulo: 'Un esqueleto **que se repite**', fuentes: [1, 3],
      figura: 0,
    },
    {
      voz: 's2.0', titulo: 'Qué trajo **la edición de 2026**', fuentes: [4, 5],
      figura: 1,
    },
    {
      voz: 's3.0', titulo: 'Contexto: **hechos con consecuencias**', tono: 'alerta', fuentes: [2, 6],
      compara: [
        { titulo: 'Relleno', puntos: ['Globalización', 'Trabajo en equipo', 'Desastres naturales: impacto alto'] },
        { titulo: 'Contexto', puntos: ['La vía se cerró seis veces el año pasado', 'Hay cortes de energía en la zona', 'Los conductores cambian con frecuencia'] },
      ],
      nota: 'La prueba del lunes: ¿qué haríamos distinto por esto?',
    },
    {
      voz: 's4.0', titulo: '¿**A quién** le importa?', fuentes: [2, 7],
      ilustracion: dibujo('a-quien-le-importa', 'Una caja azul en el centro, unida por líneas amarillas con una paciente mayor, un hospital, un conductor, una inspectora y un laboratorio.'),
      etiquetas: [e(48, 8, 'Quien lo toma', 'En buen estado.', 'izq', 2), e(17, 32, 'Laboratorio', 'Datos del viaje.', 'izq', 0), e(15, 80, 'Autoridad', 'Registros al día.', 'izq', 1), e(84, 32, 'Hospital', 'Entregas y avisos.', 'der', 4), e(88, 76, 'Conductor', 'Qué hacer si hay cierre.', 'der', 3)],
    },
    {
      voz: 's4.1', titulo: 'No todo lo que piden **es requisito**', fuentes: [1, 2, 8, 9],
      puntos: ['Lo pide una norma: entra siempre', 'Está en un contrato: también compromete', 'Lo demás: lo decide la empresa'],
      frase: 'En Colombia ya te toca identificar usuarios, destinatarios y proveedores.',
      nota: 'Con o sin ISO: lo pide la Resolución 1403.',
    },
    {
      voz: 's5.0', titulo: 'Un contexto que sirve, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Reúne hechos del último año', 'Pasa el filtro de tres preguntas', 'Haz la cuenta', 'Escribe a quién le importa', 'Decide qué se vuelve requisito', 'Pon alcance, responsable y fecha'],
      nota: '¿Puede cambiar la calidad? ¿Qué haríamos distinto? ¿Quién lo vigila?',
    },
    {
      voz: 'i2', titulo: 'Cuanto más metes, **menos se lee**',
      imagen: foto('codigos-qr-grabados-en-tabletas'),
      puntos: ['Son códigos grabados con láser en tabletas', 'Los de la derecha guardan más información', 'Los puntos se montan unos sobre otros'],
      nota: 'La matriz de Betty bajó de sesenta renglones a siete.',
    },
    {
      voz: 'f4', titulo: 'El renglón **que trabaja**', tono: 'bien',
      figura: 4,
    },
    { voz: 'resumen', titulo: 'Contexto **con sentido**', mapa: true, nota: 'Tu reto: escoge tres renglones de tu matriz y hazles la prueba del lunes.' },
  ]),
  clase('Liderazgo, política y objetivos, en láminas', [
    {
      voz: 'bienvenida', titulo: 'La política es **ese cuadro**',
      ilustracion: dibujo('politica-en-la-pared', 'En una línea de frascos goteros, una inspectora hace una pregunta. La operaria señala con duda un cuadro en la pared y un gerente escucha incómodo.'),
      etiquetas: [e(18, 28, 'La inspectora', '¿Y qué haces tú por esa política?', 'izq', 0), e(12, 75, 'Seis años', 'Cuidando que ningún frasco salga mal cerrado.', 'izq', 1), e(62, 33, 'Leidy', '«Dice algo de excelencia».', 'der', 4), e(87, 30, 'Fabián', 'El gerente, a dos metros.', 'der', 3)],
    },
    {
      voz: 's2.0', titulo: 'Dos políticas, **una sirve**', fuentes: [1],
      compara: [
        { titulo: 'Le sirve a cualquiera', puntos: ['«Somos una empresa líder»', '«Comprometida con la excelencia»', 'No permite decidir nada'] },
        { titulo: 'Solo le sirve a este laboratorio', puntos: ['«Gotas que una familia pueda usar con tranquilidad»', '«Detenemos el proceso cuando hay una duda»', 'Leidy sabe que puede parar'] },
      ],
      nota: 'Tapa el nombre de la empresa. Si alguien de afuera no adivina a qué se dedican, reescríbela.',
    },
    {
      voz: 's3.0', titulo: 'Lo que en Colombia **es obligatorio**', tono: 'alerta', fuentes: [2],
      puntos: ['La política la autoriza la alta dirección', 'Tiene que estar documentada', 'Hay registros de que se difundió: es un punto crítico', 'Personal suficiente y capacitación comprobada'],
      nota: 'Es para quien fabrica. El registro prueba la difusión, no que se entendió.',
    },
    {
      voz: 'i1', titulo: 'Querían hacerlo bien. **Les faltaba un recurso**',
      imagen: foto('placas-antes-y-despues-de-capacitar'),
      puntos: ['El mismo análisis y el mismo equipo', 'Antes de capacitar, las manchas quedaron disparejas', 'Después, alineadas'],
      nota: 'El recurso era tiempo para aprender. Eso lo decide la dirección.',
    },
    {
      voz: 's4.0', titulo: '¿**Objetivo** o deseo?', fuentes: [1, 3],
      puntos: ['¿Podrías demostrar que se cumplió?', '¿Tiene fecha y un responsable con nombre?', '¿Tiene el tiempo, la gente o el dinero que necesita?', '¿Alguien va a mirar el avance y decidir con él?'],
      frase: 'Un solo «no» y sigue siendo un deseo.',
    },
    {
      voz: 's4.1', titulo: 'De la tapa floja **a la meta**',
      ilustracion: dibujo('cabezal-gastado-y-nuevo', 'A la izquierda, un cabezal gastado y un frasco con la tapa torcida que gotea. A la derecha, un cabezal nuevo y un frasco bien cerrado que una mano con guante comprueba.'),
      etiquetas: [e(10, 28, 'Cabezal gastado', 'Se revisan 240 frascos.', 'izq', 1), e(10, 60, '7,5 %', '18 mal cerrados.', 'izq', 2), e(70, 28, 'Cabezal nuevo', 'Aprobado ese mismo día.', 'der', 0), e(80, 52, '3 %', 'Antes del 30 de junio.', 'der', 4)],
      nota: 'Quien hace el trabajo sabe qué meta es alcanzable. Pregúntale.',
    },
    {
      voz: 'f0', titulo: 'El hilo que **no se puede romper**', fuentes: [1, 3],
      figura: 0,
    },
    {
      voz: 'f4', titulo: 'El objetivo, **antes y después**', tono: 'bien', fuentes: [1],
      figura: 4,
    },
    {
      voz: 's5.0', titulo: 'Escribir un objetivo, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Mide de dónde partes', 'Escoge una meta posible', 'Ponle nombre y fecha', 'Aprueba el recurso ese día', 'Mira el dato en el sitio', 'Pregunta si se entendió'],
      nota: 'Si no se llega, eso es información. No corras la fecha en silencio.',
    },
    { voz: 'resumen', titulo: 'De la pared **al trabajo**', mapa: true, nota: 'Tu reto: pregúntale a alguien de tu área qué hace por la política de calidad.' },
  ]),
  clase('Riesgos y oportunidades, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Dos correos **en una mañana**',
      ilustracion: dibujo('dos-correos-separados', 'Un comprador entusiasmado habla con una profesional que sostiene dos hojas separadas. Sobre una flota un puerto detenido y sobre la otra un saco de polvo que brilla.'),
      etiquetas: [e(35, 18, 'La huelga', 'El pedido tarda 75 días. Hay para 40.', 'izq', 2), e(24, 48, 'Ómar', '«Se nos arregló el problema».', 'izq', 0), e(84, 20, 'La oferta', 'Una lactosa que fluiría mejor.', 'der', 1), e(72, 45, 'Xiomara', '«Tenemos dos problemas distintos».', 'der', 3)],
    },
    {
      voz: 's1.0', titulo: 'Riesgo y oportunidad, **por separado**', fuentes: [3, 4],
      neutra: true,
      compara: [
        { titulo: 'Riesgo', puntos: ['¿Qué nos puede salir mal?', 'Que la lactosa no llegue', '«Que no falte» sigue siendo un riesgo'] },
        { titulo: 'Oportunidad', puntos: ['¿Qué podríamos hacer mejor?', 'Que la mezcla fluya mejor que hoy', 'Hay que probarla, y toma meses'] },
      ],
      nota: 'La ISO los trata por aparte desde la edición de 2026.',
    },
    {
      voz: 's2.0', titulo: 'Qué pide **cada norma**', fuentes: [1, 2, 5, 6],
      puntos: ['ISO: pensar en riesgos al planear, sin método obligatorio', 'ICH Q9: siempre conectado con la protección del paciente', 'Resolución 1403: puntos de control sobre los riesgos', 'Resolución 1160: evaluar cambios y proveedores'],
      nota: 'Usa un solo proceso de riesgos: el que cumple la exigencia más alta.',
    },
    {
      voz: 's3.0', titulo: 'Un riesgo es **una historia corta**', fuentes: [1],
      puntos: ['Por qué podría pasar: compramos a una sola fábrica', 'Qué pasaría: paramos las tabletas en 40 días', 'A quién le dolería: a quien se queda sin tratamiento'],
      frase: 'Que un medicamento falte también es un daño.',
      nota: 'La primera versión decía: «Riesgo: proveedor». Con eso nadie hace nada.',
    },
    {
      voz: 'f0', titulo: 'El registro **de Ómar y Xiomara**', fuentes: [1],
      figura: 0,
    },
    {
      voz: 's4.0', titulo: 'Cuatro salidas **para un riesgo**', fuentes: [1],
      puntos: ['Evitar: dejar de hacer lo que lo causa', 'Reducir: bajar la probabilidad o el daño', 'Compartir: repartir el costo o el trabajo', 'Aceptar: convivir con él, a sabiendas y por escrito'],
      frase: 'La responsabilidad por el paciente no se reparte.',
    },
    {
      voz: 's4.3', titulo: '¿La acción **trae otro riesgo**?', tono: 'alerta',
      ilustracion: dibujo('bodega-llena-y-reserva', 'A la izquierda, una bodega repleta de sacos, con calor y humedad. A la derecha, una bodega ordenada con pocos sacos, aire acondicionado y dos camiones de distinto color.'),
      etiquetas: [e(20, 50, 'Un año de inventario', 'Más calor y más humedad sobre el material.', 'izq', 2), e(66, 60, 'Tres meses', 'En un área controlada.', 'der', 4), e(90, 82, 'Dos proveedores', 'El segundo, ya evaluado.', 'der', 3)],
    },
    {
      voz: 'f3', titulo: 'Tres opciones para **35 días**', tono: 'bien', fuentes: [6],
      figura: 3,
    },
    {
      voz: 's5.0', titulo: 'Cubrir un faltante, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Mide el hueco', 'Separa lo urgente de lo interesante', 'Escribe causa, consecuencia y afectado', 'Compara las salidas', 'Busca el riesgo nuevo', 'Deja preparada la próxima'],
      nota: 'La oportunidad también lleva responsable, fecha y una decisión.',
    },
    { voz: 'resumen', titulo: 'Antes de **que pase**', mapa: true, nota: 'Tu reto: escribe un riesgo de tu área con causa, consecuencia y afectado.' },
  ]),
  clase('Un solo sistema, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Tres formatos, **tres causas**',
      ilustracion: dibujo('tres-formatos-una-tableta', 'Una directora de calidad mira pensativa tres formatos extendidos en la mesa. Delante, una sola tableta con una mancha gris.'),
      etiquetas: [e(20, 72, '«El de las BPM»', 'Causa: un sello gastado.', 'izq', 0), e(44, 72, '«Para lo de ISO»', 'Causa: error humano.', 'izq', 4), e(80, 72, '«Para el de Q10»', 'Causa: en investigación.', 'der', 3), e(54, 88, 'La misma tableta', 'Con una mancha gris.', 'der', 2)],
      nota: '¿Cuál de estas causas es la verdadera?',
    },
    {
      voz: 's1.1', titulo: 'Tres sistemas **protegen menos**', tono: 'alto', fuentes: [1],
      puntos: ['Cada formato le quitó tiempo a la investigación', 'Quedaron tres versiones de un mismo hecho', 'Se añadió una capa por cliente y nunca se retiró la anterior'],
      frase: 'La norma pide investigar. No pide contarlo tres veces.',
    },
    {
      voz: 's2.0', titulo: 'Son **familia**', fuentes: [1, 2],
      puntos: ['Una dirección que responde y una política', 'Gente capacitada y documentos bajo control', 'Investigar lo que sale mal', 'Revisarse por dentro y mejorar'],
      nota: 'Con un plan de capacitación bien pensado basta. No hacen falta tres.',
    },
    {
      voz: 's3.0', titulo: 'Lo que cada uno **pone en el centro**', fuentes: [1, 2, 3],
      ilustracion: dibujo('lote-producto-organizacion', 'Tres escenas de menor a mayor: una bandeja con tabletas iguales, una caja que viaja del laboratorio al archivo y un edificio completo con gente trabajando.'),
      etiquetas: [e(13, 65, 'BPM: el lote', 'Este, el que tienes delante.', 'izq', 2), e(42, 35, 'ICH Q10: el producto', 'Del desarrollo hasta el final.', 'izq', 0), e(80, 75, 'ISO 9001: la organización', 'A quién sirve y hacia dónde va.', 'der', 4)],
      nota: 'Sin BPM no puedes fabricar. Sin ISO puedes perder un cliente. Q10 recomienda.',
    },
    {
      voz: 's3.1', titulo: 'Lo que **solo trae cada uno**', fuentes: [2, 3],
      puntos: ['BPM: la presión del aire, la limpieza de un equipo, la firma que libera', 'ICH Q10: el desarrollo y la transferencia de tecnología', 'ISO 9001: el contexto, las partes interesadas, compras y servicio'],
      nota: 'En la clase tienes la tabla completa, tema por tema.',
    },
    {
      voz: 's4.0', titulo: 'La exigencia **más alta** manda', fuentes: [1, 2, 5],
      figura: 1,
    },
    {
      voz: 'f4', titulo: 'La matriz de **correspondencia**', tono: 'bien', fuentes: [1, 2, 6],
      figura: 4,
    },
    {
      voz: 's5.0', titulo: 'Integrar un proceso, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Escoge el proceso que más se repite', 'Pon los formatos en columnas', 'Busca la exigencia más alta', 'Arma la matriz de correspondencia', 'Prueba en una línea', 'Archiva y extiende'],
      nota: 'Los campos propios de un solo formato son los que se pierden con la prisa.',
    },
    {
      voz: 'f2', titulo: 'Lo que cuesta **escribirlo tres veces**', tono: 'alerta',
      figura: 2,
      nota: 'La mitad del tiempo vuelve a donde importa: investigar.',
    },
    { voz: 'resumen', titulo: 'Un **solo sistema**', mapa: true, nota: 'Tu reto: cuenta cuántas veces se escribe el mismo dato en tu empresa.' },
  ]),
];
