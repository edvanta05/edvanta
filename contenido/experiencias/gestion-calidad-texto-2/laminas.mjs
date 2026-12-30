/**
 * Láminas de la unidad 2 de Gestión de Calidad: cada clase en 9 o 10 hojas que
 * se pasan como diapositivas, siguen el audio y arman el video
 * (docs/PLANTILLA-CLASE.md, «Láminas ilustradas»).
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA y sin texto: las etiquetas van aquí, en % desde la esquina
 * superior izquierda.
 */
const MEDIDAS = {
  'carpeta-de-normas': [1200, 882],
  'viaje-de-la-caja': [1200, 267],
  'oferta-a-mitad-de-precio': [1200, 824],
  'alterado-y-fraudulento': [1200, 600],
  'cuatro-tarjetas': [1200, 963],
  'granulos-y-disolucion': [1200, 268],
  'revision-de-viales': [1174, 1000],
  'tapon-atascado': [1200, 652],
  'encapsuladora-de-noche': [1200, 879],
  'contaminacion-y-confusion': [1200, 653],
  'dos-frascos-una-formula': [1194, 1000],
  'dos-lados-de-la-calle': [1200, 587],
  'nevera-siempre-cinco': [1200, 817],
  'caja-tibia': [1200, 920],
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
  clase('El mapa de la regulación, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Cuarenta y tres archivos **en una carpeta**',
      ilustracion: dibujo('carpeta-de-normas', 'Una profesional habla por teléfono junto a una pila de carpetas. Al otro lado, un trabajador de la bodega sostiene una caja húmeda con el rótulo borroso.'),
      etiquetas: [e(20, 24, 'Arelis', 'Segundo día como responsable de calidad.', 'izq', 0), e(47, 40, 'La carpeta «Normas»', 'Decretos repetidos, una guía y un proyecto.', 'izq', 3), e(74, 40, 'Una caja húmeda', 'Nadie puede leer el lote.', 'der', 2)],
      nota: '¿Se recibe, se devuelve, a quién hay que avisarle? La respuesta está en uno de los archivos.',
    },
    {
      voz: 's1.0', titulo: 'Primero: **a quién le respondes**', fuentes: [1, 2, 3],
      figura: 0,
    },
    {
      voz: 's1.3', titulo: 'Avisar le toca a **cualquier persona**', tono: 'alerta', fuentes: [2, 4],
      imagen: foto('medicamentos-en-venta-callejera'),
      puntos: ['Una distribuidora responde a la secretaría de salud', 'Si un medicamento está alterado o es fraudulento, se informa', 'En venta ilegal fallaron 27 de 30 muestras', 'En puntos con licencia, 5 de 47'],
      nota: 'Es un estudio de 2008 en Burkina Faso. No mide lo que pasa en Colombia.',
    },
    {
      voz: 's2.0', titulo: 'Cuatro clases de papel, **distinto peso**', fuentes: [5, 6, 7],
      puntos: ['Ley: la expide el Congreso y fija las reglas grandes', 'Decreto: desarrolla la ley', 'Resolución: baja al detalle técnico, con su manual', 'Guía: recomienda, y obliga solo si una norma la adopta'],
      frase: 'Lo que obliga es el texto colombiano.',
      nota: 'La Resolución 1160 volvió obligatorio un manual basado en un informe de la OMS. La guía de 2014 no quedó adoptada.',
    },
    {
      voz: 's3.0', titulo: 'El viaje de **la caja**', fuentes: [2, 3, 6, 8, 9, 10],
      ilustracion: dibujo('viaje-de-la-caja', 'Cuatro estaciones unidas por flechas: una fábrica, un documento con sello, una bodega con un camión y un mostrador donde se entrega una caja.'),
      etiquetas: [e(13, 60, 'La fábrica', 'Resolución 1160 y Decreto 335.', 'izq', 4), e(40, 72, 'El registro', 'Decretos 677 y 334.', 'izq', 0), e(63, 68, 'La bodega', 'Decreto 780 y Resolución 1403.', 'der', 3), e(90, 60, 'El mostrador', 'Decreto 780 y Resolución 1403.', 'der', 1)],
      nota: 'Tienes dos casas: una para el producto y otra para el servicio.',
    },
    {
      voz: 's3.4', titulo: 'La respuesta está **en la recepción**', tono: 'alto', fuentes: [10],
      imagen: foto('caja-con-rotulo-que-no-se-lee'),
      puntos: ['Se inspecciona cantidad, lote, vencimiento y registro', 'También el embalaje y el transporte', 'Sin lote legible, no se puede aprobar', 'Lo que no cumple se comunica a la autoridad'],
      nota: 'Es el manual de la Resolución 1403. No la busques en la 1160 ni en el 677.',
    },
    {
      voz: 's4.0', titulo: 'El año **no te dice nada**', tono: 'alerta', fuentes: [9, 11, 12, 13],
      neutra: true,
      compara: [
        { titulo: 'Ya cambió', puntos: ['Decreto 2200 de 2005: hoy se lee en el 780', 'Decreto 677: perdió artículos', 'El registro ya no vence a los diez años'] },
        { titulo: 'Sigue en pie', puntos: ['Resolución 1403 de 2007, con plenos efectos', 'Se lee junto con la Resolución 2955', 'El resto del Decreto 677'] },
      ],
      nota: '¿Es el texto oficial? ¿Qué lo modificó? ¿Me aplica por lo que hago?',
    },
    {
      voz: 's4.4', titulo: 'Armar tu **inventario normativo**', tono: 'bien',
      pasos: true,
      puntos: ['Escribe qué hace la empresa', 'Separa por clase de documento', 'Compara con el texto oficial', 'Busca qué la modificó', 'Decide si te aplica', 'Asigna responsable y vuelve a mirar'],
      nota: 'Un proyecto sin firma no sirve para exigir ni para decidir.',
    },
    {
      voz: 'f5', titulo: 'De 43 archivos **a pocas filas**', tono: 'bien',
      figura: 5,
    },
    { voz: 'resumen', titulo: 'El mapa **completo**', mapa: true, nota: 'Tu reto: toma cinco archivos de tu carpeta y decide dónde va cada uno.' },
  ]),
  clase('El Decreto 677, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Una oferta **demasiado buena**',
      ilustracion: dibujo('oferta-a-mitad-de-precio', 'Un vendedor sonriente ofrece una caja de una maleta llena de cajas iguales. Frente a él, un comprador lee con lupa el final de un documento.'),
      etiquetas: [e(27, 13, 'Un desconocido', 'Vende a mitad de precio y hay que decidir hoy.', 'izq', 1), e(30, 87, '400 cajas', 'Amoxicilina con ácido clavulánico.', 'izq', 0), e(72, 18, 'Lácides', 'Sigue leyendo hasta el final.', 'der', 4), e(64, 89, 'Dos palabras', 'En una de las últimas líneas.', 'der', 2)],
    },
    {
      voz: 's1.0', titulo: 'Un **permiso** con condiciones', fuentes: [1],
      neutra: true,
      compara: [
        { titulo: 'Qué trae el registro', puntos: ['Titular y fabricante', 'Composición, forma y vida útil', 'Indicaciones y condiciones de venta', 'La modalidad'] },
        { titulo: 'Qué no es', puntos: ['Un sello de calidad', 'Una garantía sobre tu lote', 'Un número que baste por sí solo'] },
      ],
      nota: 'Con la modalidad «fabricar y exportar», en ningún caso se puede vender en Colombia.',
    },
    {
      voz: 's2.0', titulo: 'Lo que hubo que **demostrar antes**', fuentes: [1],
      figura: 1,
      nota: 'Eso no habla de la caja que tienes en la mano: su calidad depende de las buenas prácticas de todos los días.',
    },
    {
      voz: 's3.0', titulo: 'Un permiso para el producto, **otro para el sitio**', fuentes: [1, 2],
      neutra: true,
      compara: [
        { titulo: 'Registro sanitario', puntos: ['Es para el producto', 'Dice qué se puede hacer con él'] },
        { titulo: 'Licencia y certificado', puntos: ['Son para la fábrica', 'Dicen qué áreas y qué productos', 'Resultado: cumple, condicionado o no cumple'] },
      ],
      nota: 'Titular y fabricante responden en todo momento, no solo el día de la visita.',
    },
    {
      voz: 's4.0', titulo: 'La caja **es medicamento**', tono: 'alerta', fuentes: [1, 3],
      imagen: foto('tabletas-vendidas-sin-empaque'),
      puntos: ['El empaque protege y permite usarlo bien', 'Está prohibido entregar fuera del envase aprobado', 'El lote agrupa las unidades que nacieron juntas', 'Sin empaque no hay cómo comprobar nada'],
      nota: 'En la foto, tabletas vendidas como un antimalárico. El grabado dice otra cosa.',
    },
    {
      voz: 's5.0', titulo: '**Alterado** o **fraudulento**', tono: 'alto', fuentes: [1],
      ilustracion: dibujo('alterado-y-fraudulento', 'A la izquierda, un frasco de insulina y su caja al sol en una ventana, junto a un termómetro. A la derecha, una caja violeta bien impresa y al lado una imitación deformada, bajo una lupa.'),
      etiquetas: [e(14, 52, 'Alterado', 'Nació bien y se dañó: calor, humedad o vencido.', 'izq', 1), e(84, 48, 'Fraudulento', 'Nunca fue legítimo: imita, no tiene registro o lo vende quien no puede.', 'der', 2)],
      nota: 'En una droguería o un depósito está prohibido tenerlos, no solo venderlos.',
    },
    {
      voz: 's6.1', titulo: 'Lo que **ya no se lee** en el 677', tono: 'alerta', fuentes: [5, 6, 8, 9],
      figura: 4,
    },
    {
      voz: 's6.3', titulo: 'Comprobar un registro **antes de comprar**', tono: 'bien',
      pasos: true,
      puntos: ['Comprueba quién vende', 'Lee el registro completo', 'Mira la modalidad y el estado', 'Compara dato por dato con la muestra', 'Decide y firma', 'Si hay sospecha, separa e informa'],
      nota: 'Devolverlo al vendedor no es la salida: pierdes la evidencia y la caja vuelve al mercado.',
    },
    {
      voz: 'f6', titulo: 'Dictamen: **no comprar e informar**', tono: 'alto', fuentes: [1],
      figura: 6,
    },
    { voz: 'resumen', titulo: 'El 677, en **un mapa**', mapa: true, nota: 'Tu reto: escoge una caja de tu estante y compárala con su registro, hasta la modalidad.' },
  ]),
  clase('Los cambios ante el INVIMA, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Cuatro tarjetas y **un lunes**',
      ilustracion: dibujo('cuatro-tarjetas', 'Una profesional mira pensativa un tablero con cuatro tarjetas: un edificio, una máquina, un triángulo de advertencia y unas estibas.'),
      etiquetas: [e(45, 30, 'Oficina nueva', 'La planta sigue donde está.', 'izq', 0), e(71, 30, 'Granulador nuevo', 'Lo quieren usar el miércoles.', 'der', 1), e(45, 61, 'Alerta internacional', 'Hay que agregar una advertencia.', 'izq', 2), e(70, 61, 'Estibas', 'Cambian de color.', 'der', 4)],
      nota: 'Todas terminan igual: «¿Podemos arrancar ya?».',
    },
    {
      voz: 's1.0', titulo: 'Un cambio pequeño **puede no serlo**', tono: 'alerta', fuentes: [1, 4],
      ilustracion: dibujo('granulos-y-disolucion', 'Dos secuencias. En la primera, un polvo fino da una tableta que se disuelve por completo. En la segunda, gránulos gruesos dan una tableta igual que casi no se disuelve.'),
      etiquetas: [e(8, 55, 'Gránulo fino', 'La misma fórmula.', 'izq', 0), e(40, 45, 'Se disuelve', 'Como en el producto aprobado.', 'izq', 3), e(59, 55, 'Gránulo grueso', 'Otra manera de trabajar.', 'der', 0), e(91, 82, 'Tarda más', 'Por fuera, la tableta es igual.', 'der', 2)],
      nota: 'El registro describe un producto concreto. El titular lo mantiene al día.',
    },
    {
      voz: 's2.0', titulo: 'Primera decisión: **de qué habla**', fuentes: [1],
      figura: 0,
    },
    {
      voz: 's3.0', titulo: 'Segunda decisión: **cuánto puede pesar**', tono: 'alerta', fuentes: [1, 2],
      figura: 1,
    },
    {
      voz: 's3.4', titulo: 'El peldaño lo dice **la guía**', fuentes: [2, 3],
      puntos: ['Las guías del INVIMA van por tipo de medicamento', 'Son obligatorias desde noviembre de 2023', 'Dicen condiciones y documentos', 'Si falla una condición, el cambio sube de peldaño'],
      frase: 'Fabricar para estudiar no es fabricar para vender.',
      nota: 'Los lotes de estudio se identifican y se retienen.',
    },
    {
      voz: 's4.0', titulo: 'Con qué **se defiende**', fuentes: [5, 6, 7],
      imagen: foto('punzon-multiple-para-minitabletas'),
      puntos: ['Aprobar el cambio antes de aplicarlo', 'Calificar y validar', 'Volver a determinar la estabilidad', 'Comparar la disolución, lote contra lote'],
      nota: 'Con este punzón cambian el tamaño, la presentación y la forma de administrar. No es cambiar una pieza.',
    },
    {
      voz: 's5.0', titulo: 'El calendario **también cuenta**', tono: 'alto', fuentes: [1],
      figura: 3,
    },
    {
      voz: 's5.4', titulo: 'Clasificar y **tramitar un cambio**', tono: 'bien', fuentes: [1],
      pasos: true,
      puntos: ['Nombra el cambio completo', 'Ubica la familia', 'Busca el peldaño en la guía', 'Reúne las pruebas', 'Haz la cuenta del inventario', 'Aplica solo cuando se pueda'],
      nota: 'Una advertencia urgente tiene su propio carril: acuerdo previo con el INVIMA y solicitud en el mes siguiente.',
    },
    {
      voz: 'f5', titulo: 'Las cuatro **respuestas**', tono: 'bien', fuentes: [1, 2],
      figura: 5,
    },
    { voz: 'resumen', titulo: 'Un cambio, **cuatro preguntas**', mapa: true, nota: 'Tu reto: escribe el nombre completo de un cambio reciente y haz la cuenta de meses.' },
  ]),
  clase('La Resolución 1160, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Tres hallazgos **antes del almuerzo**',
      ilustracion: dibujo('revision-de-viales', 'Una persona con gorro y guantes mira un vial contra una lámpara, rodeada de bandejas con viales. A su lado, una auditora toma notas en una tabla.'),
      etiquetas: [e(19, 21, 'Desde las seis', 'Mira viales y no hay registro de descansos.', 'izq', 2), e(39, 39, 'La vista', 'Otro examen venció hace un mes.', 'izq', 1), e(84, 13, 'Danis', 'Dirige la autoinspección en Villavicencio.', 'der', 0), e(79, 41, 'Un papel', 'A un perfil de cargo le falta el suplente.', 'der', 4)],
      nota: 'El gerente pregunta: ¿estamos bien o estamos mal?',
    },
    {
      voz: 's1.0', titulo: 'Una norma con **cuatro cajones**', fuentes: [1],
      figura: 0,
      nota: 'A quien hace inyectables le aplican los cuatro. A quien solo hace jarabes, el primero y el tercero.',
    },
    {
      voz: 's2.0', titulo: 'La OMS publica, **Colombia decide**', fuentes: [1, 2, 3, 4],
      figura: 1,
    },
    {
      voz: 's3.0', titulo: 'Tres preguntas **para tu sistema**', fuentes: [1],
      puntos: ['¿Está todo escrito y repartido?', '¿Sabes lo que pasó?', '¿Alguien decide antes de actuar?'],
      frase: 'El objetivo de calidad es responsabilidad de la alta dirección.',
      nota: 'La norma pide un resultado. Cómo llegar a él es diseño tuyo.',
    },
    {
      voz: 's4.0', titulo: 'La letra ya **viene puesta**', tono: 'alto', fuentes: [1],
      figura: 2,
    },
    {
      voz: 's4.3', titulo: 'Por qué un descanso **es crítico**', tono: 'alerta', fuentes: [1, 5],
      imagen: foto('laminillas-de-vidrio-sobre-un-filtro'),
      puntos: ['Cada vial se revisa uno por uno', 'Hay vidrio que solo brilla con cierta luz', 'Unos ojos cansados lo dejan pasar', 'Lo que pasa termina en una vena'],
      nota: 'Cada fila muestra el mismo punto con dos luces.',
    },
    {
      voz: 's5.0', titulo: 'Una autoinspección **que sirva**', tono: 'bien', fuentes: [1],
      pasos: true,
      puntos: ['Escoge al equipo', 'Arma la lista con la guía', 'Mira el trabajo, no solo la carpeta', 'Protege el producto', 'Escribe el informe', 'Comprueba antes de cerrar'],
      nota: 'Al menos una vez al año. Di también qué no se alcanzó a revisar.',
    },
    {
      voz: 'i2', titulo: 'La parada que **nadie anotó**', tono: 'alerta', fuentes: [1],
      ilustracion: dibujo('tapon-atascado', 'Una mano con guante saca con una pinza un tapón rojo atascado en el riel de una llenadora de viales. Al lado, una hoja de registro con una fila vacía.'),
      etiquetas: [e(40, 47, 'Un tapón atascado', 'Lo sacaron con una pinza estéril.', 'izq', 2), e(20, 58, 'Nueve minutos', 'La línea se detuvo y siguió.', 'izq', 1), e(83, 70, 'Nada en el registro', 'El formato no tenía dónde escribirlo.', 'der', 4)],
      nota: 'Las máquinas se atascan. El incumplimiento es salirse del procedimiento sin registro ni aprobación.',
    },
    {
      voz: 'f5', titulo: 'El plan que **recibe el gerente**', tono: 'alto', fuentes: [1],
      figura: 5,
    },
    { voz: 'resumen', titulo: 'La 1160, en **un mapa**', mapa: true, nota: 'Tu reto: quédate veinte minutos en un puesto de trabajo y pide que te muestren cómo se hace.' },
  ]),
  clase('De las BPM al sistema de calidad, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Las dos de la mañana, **todo en verde**',
      ilustracion: dibujo('encapsuladora-de-noche', 'Un operador preocupado acerca la mano al botón rojo de una encapsuladora, junto a una balanza con cápsulas. Una supervisora mira tranquila una hoja.'),
      etiquetas: [e(30, 17, 'Eider', '«Esto está subiendo».', 'izq', 0), e(12, 64, 'La balanza', 'Peso esperado: 350. A las dos: 364.', 'izq', 1), e(41, 59, 'El botón', '¿Tú pararías?', 'izq', 2), e(87, 20, 'La supervisora', '«Está dentro. Sigue».', 'der', 3)],
      nota: 'El límite es 367,5 miligramos y todas las casillas cumplen.',
    },
    {
      voz: 's1.0', titulo: 'Dos riesgos que **el análisis no arregla**', tono: 'alerta', fuentes: [1],
      ilustracion: dibujo('contaminacion-y-confusion', 'A la izquierda, polvo rojo de una tolva cae sobre el polvo blanco de otra. A la derecha, una mano mete un blíster violeta en una caja turquesa.'),
      etiquetas: [e(30, 45, 'Contaminación cruzada', 'Llega algo que no debía estar.', 'izq', 2), e(83, 42, 'Confusión', 'Todo bien hecho, en el lugar equivocado.', 'der', 3)],
      nota: 'La esclusa, el despeje de línea y la etiqueta de cada tambor le cierran la puerta a uno de los dos.',
    },
    {
      voz: 's2.0', titulo: 'Los principios, **en una noche**', fuentes: [1, 2],
      puntos: ['El proceso está definido', 'Está demostrado', 'Hay con qué hacerlo', 'La instrucción se entiende', 'Queda registrado y se puede rastrear', 'Hay cómo devolverse'],
      nota: 'Las buenas prácticas no son un control. Son una cadena.',
    },
    {
      voz: 's3.0', titulo: 'La foto y **la película**', tono: 'alto', fuentes: [1, 2],
      figura: 1,
    },
    {
      voz: 's4.0', titulo: 'Qué le agrega **el sistema**', fuentes: [1, 2],
      figura: 2,
    },
    {
      voz: 's5.0', titulo: 'Quién para y **quién libera**', fuentes: [1, 2],
      puntos: ['Quien opera: registra y avisa', 'Producción: decide cómo seguir según el procedimiento', 'Calidad: investiga, y es independiente de producción', 'La persona autorizada: libera el lote', 'La dirección: responde por el sistema y sus recursos'],
      nota: 'Quien libera no firma un certificado de análisis. Firma una historia.',
    },
    {
      voz: 'i2', titulo: 'Más presión, **más polvo**', tono: 'alerta', fuentes: [4],
      imagen: foto('lecho-de-polvo-con-orificios-de-dosificacion'),
      puntos: ['Una pieza se estaba apretando sola', 'Con más fuerza cabe más polvo', 'La cápsula se ve igual y lleva más', 'Mantenimiento la ajustó y no avisó'],
      nota: 'En un estudio, apretar más subió el peso de 24,4 a 34,1 miligramos. Es otro equipo, con un polvo muy fino.',
    },
    {
      voz: 'f5', titulo: 'Con una regla, **media hora antes**', tono: 'alto',
      figura: 5,
    },
    {
      voz: 's6.0', titulo: 'Vigilar **mientras ocurre**', tono: 'bien',
      pasos: true,
      puntos: ['Fija el objetivo y los límites', 'Escribe la regla antes de empezar', 'Mide y dibuja el punto', 'Lee la serie', 'Avisa o para', 'Busca la causa y comprueba'],
      nota: 'Una marca de «cumple» no deja ver la subida. Un punto en una gráfica, sí.',
    },
    { voz: 'resumen', titulo: 'De la práctica **al sistema**', mapa: true, nota: 'Tu reto: toma seis datos seguidos de un registro, dibújalos y mira si todos van hacia el mismo lado.' },
  ]),
  clase('El Decreto 780, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Una fórmula que **cruza la calle**',
      ilustracion: dibujo('dos-frascos-una-formula', 'Detrás de un mostrador, un hombre de bata duda entre dos frascos parecidos. Sobre la mesa hay una fórmula con un espacio en blanco. Al frente esperan una abuela y su nieto.'),
      etiquetas: [e(35, 14, 'Wílder', 'Dirige una droguería pequeña, en Pasto.', 'izq', 0), e(31, 37, 'Dos frascos', 'Uno trae el doble por mililitro.', 'izq', 1), e(46, 59, 'La fórmula', 'No dice la concentración.', 'izq', 2), e(75, 24, 'La abuela', 'El último bus sale a las seis.', 'der', 3)],
      nota: '¿Qué puede hacer, y qué no puede hacer por mucho que quiera ayudar?',
    },
    {
      voz: 's1.0', titulo: 'Un servicio de salud, **no una bodega**', fuentes: [1],
      neutra: true,
      compara: [
        { titulo: 'Dependiente', puntos: ['Está en una institución de salud', 'Cumple además la habilitación'] },
        { titulo: 'Independiente', puntos: ['Está en un establecimiento farmacéutico', 'Como la droguería de Wílder'] },
      ],
      frase: 'Es asistencial: no puede depender del área de suministros.',
      nota: 'Los dos previenen, suministran, informan y ofrecen atención farmacéutica.',
    },
    {
      voz: 's2.0', titulo: 'A mayor riesgo, **mayor formación**', fuentes: [1],
      figura: 0,
    },
    {
      voz: 's3.0', titulo: 'Consultar **no es cambiar**', tono: 'alto', fuentes: [1],
      compara: [
        { titulo: 'No puede', puntos: ['Escoger el frasco que le parece', 'Cambiar concentración, forma, dosis o cantidad', 'Corregir la fórmula, aunque el error sea evidente'] },
        { titulo: 'Sí puede', puntos: ['Detener la entrega', 'Llamar a quien formuló', 'Sugerir y anotar la respuesta'] },
      ],
      nota: 'Con un frasco, cada toma lleva 250 miligramos. Con el otro, 500.',
    },
    {
      voz: 's4.0', titulo: 'Cuando el servicio **prepara**', tono: 'alerta', fuentes: [1, 2, 3],
      imagen: foto('cristales-de-calcio-y-fosfato'),
      puntos: ['Ahí nace un producto nuevo', 'Dos sales que solas están bien pueden formar cristales', 'Hace falta certificado de buenas prácticas de elaboración', 'Dirige exclusivamente química farmacéutica'],
      nota: 'Son pruebas de laboratorio, no bolsas usadas en pacientes.',
    },
    {
      voz: 's5.0', titulo: 'Contratar **no es soltar**', fuentes: [1],
      puntos: ['Quien contrata y quien presta responden solidariamente', 'El contrato reparte tareas, no culpas', 'El Comité de Farmacia y Terapéutica es la mesa para proponer', 'La dirección del servicio farmacéutico tiene asiento propio'],
    },
    {
      voz: 'f5', titulo: 'Un dato que falta **basta**', tono: 'alto', fuentes: [1],
      figura: 5,
    },
    {
      voz: 's6.0', titulo: 'Una llamada de **cuatro minutos**', tono: 'bien', fuentes: [1],
      ilustracion: dibujo('dos-lados-de-la-calle', 'Un hospital azul y una droguería turquesa a cada lado de una calle. En cada puerta, una persona de bata habla por teléfono y una línea punteada une las dos llamadas.'),
      etiquetas: [e(26, 71, 'Ruth, en el hospital', 'El campo de concentración se volvió obligatorio.', 'izq', 4), e(75, 71, 'Wílder, en la droguería', 'Una lista de cinco datos junto a la caja.', 'der', 0)],
      nota: 'Dos sistemas de calidad: cada uno, del tamaño de lo que hace.',
    },
    {
      voz: 's6.2', titulo: 'Revisar una fórmula **antes de dispensar**', tono: 'bien', fuentes: [1, 5],
      pasos: true,
      puntos: ['Comprueba quién formula y para quién', 'Lee el medicamento dato por dato', 'Haz la cuenta', 'Si algo falta, para y consulta', 'Espera la corrección', 'Entrega y pide que repitan'],
      nota: 'El Decreto 2200 de 2005 hoy se lee en el 780: cita el artículo nuevo.',
    },
    { voz: 'resumen', titulo: 'El servicio, en **un mapa**', mapa: true, nota: 'Tu reto: anota durante una semana qué dato falta más en las fórmulas que recibes.' },
  ]),
  clase('La Resolución 1403, en láminas', [
    {
      voz: 'bienvenida', titulo: 'La nevera que **siempre marcaba cinco**',
      ilustracion: dibujo('nevera-siempre-cinco', 'Una regente mira con sospecha una hoja de registro en la que todos los puntos están a la misma altura. Al lado hay una nevera abierta con insulinas y una lámpara apagada.'),
      etiquetas: [e(24, 48, 'Insulina', 'Se guarda en frío.', 'izq', 4), e(57, 28, 'El jueves', 'Siete horas sin luz en el barrio.', 'izq', 1), e(67, 58, 'La hoja', 'Tres meses de cincos. También el jueves.', 'der', 2), e(80, 12, 'Emilse', 'Acaba de recibir la dirección.', 'der', 0)],
    },
    {
      voz: 's1.0', titulo: 'Un manual perfecto **no es un sistema**', tono: 'alerta', fuentes: [1],
      compara: [
        { titulo: 'El manual comprado', puntos: ['Noventa páginas, empastado', 'Habla de un comité que no existe', 'Trae el nombre de otra droguería'] },
        { titulo: 'Lo que pide la norma', puntos: ['Construido desde los procesos propios', 'Claro, completo y operativo', 'Individual y obligatorio para todos'] },
      ],
    },
    {
      voz: 's2.0', titulo: 'Primero, **la gente**', fuentes: [1],
      puntos: ['Uno: ¿quiénes somos y qué hace cada quien?', 'Dos: ¿a quién le servimos y cómo le va?', 'Tres: ¿quién nos vende?'],
      frase: 'La nevera es la insulina de una señora que viaja tres horas.',
      nota: 'Emilse preguntó quién registra la nevera. Los dos auxiliares se señalaron entre sí.',
    },
    {
      voz: 's3.0', titulo: 'Después, lo que **no puede fallar**', tono: 'alto', fuentes: [1, 2],
      neutra: true,
      compara: [
        { titulo: 'Cuatro: los procesos', puntos: ['Recepción y almacenamiento', 'Dispensación', 'Escritos solo los que se usan'] },
        { titulo: 'Cinco: los críticos', puntos: ['Conservar el frío', 'Comparar con la fórmula', 'Lo que falla sin avisar'] },
      ],
      nota: 'Una insulina que se calentó puede verse igual.',
    },
    {
      voz: 's4.0', titulo: 'El dato de las ocho **no lo vio**', tono: 'alerta', fuentes: [1],
      figura: 1,
    },
    {
      voz: 's5.0', titulo: 'Ocho: **moverse**', tono: 'bien', fuentes: [1],
      figura: 2,
    },
    {
      voz: 's5.3', titulo: 'La caja que **llegó tibia**', tono: 'alerta', fuentes: [1],
      ilustracion: dibujo('caja-tibia', 'Un transportador señala el papel que falta firmar. Una regente le pide esperar con la mano y fotografía una nevera de icopor con geles derretidos y un termómetro alto.'),
      etiquetas: [e(27, 14, 'El afán', '«Meta eso rápido a la nevera».', 'izq', 1), e(38, 65, 'La firma', 'Todavía no.', 'izq', 2), e(66, 60, 'Geles líquidos', 'Catorce grados al abrir.', 'der', 4), e(83, 12, 'Cinco minutos', 'Foto, hora y acta con lo que vio.', 'der', 0)],
      nota: 'Se guarda aparte, con aviso de no dispensar, y se pregunta al fabricante.',
    },
    {
      voz: 'f4', titulo: 'Poner bajo control **un proceso crítico**', tono: 'bien', fuentes: [1],
      pasos: true,
      puntos: ['Escoge lo que falla sin avisar', 'Escribe el criterio con números', 'Ubica el punto de control', 'Diseña el registro', 'Define qué pasa si se sale', 'Mide y revisa cada mes'],
      nota: 'Un nueve explicado muestra que hay sistema. Noventa cincos solo muestran tinta.',
    },
    {
      voz: 'f5', titulo: 'La matriz de **riesgos**', tono: 'alto', fuentes: [1],
      figura: 5,
    },
    { voz: 'resumen', titulo: 'Ocho preguntas, **un sistema**', mapa: true, nota: 'Tu reto: busca un registro que siempre diga lo mismo y pregunta por qué.' },
  ]),
];
