/**
 * Láminas de la unidad 1 de Gestión de Calidad: cada clase en 9 hojas que se
 * pasan como diapositivas, siguen el audio y arman el video
 * (docs/PLANTILLA-CLASE.md, «Láminas ilustradas»).
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA y sin texto: las etiquetas van aquí, en % desde la esquina
 * superior izquierda.
 */
const MEDIDAS = {
  'tres-areas-sin-puente': [1200, 474],
  'sello-bueno-y-sello-abierto': [1200, 371],
  'dos-concentraciones-un-cajon': [1066, 1000],
  'pantalla-de-inspeccion': [1200, 891],
  'ocho-boquillas': [1200, 672],
  'tres-personas-reempacan': [1200, 714],
  'etiqueta-palida-de-noche': [1200, 959],
  'tambores-y-certificado': [1200, 901],
  'camino-del-disolvente': [1200, 297],
  'frasco-que-no-abre': [1200, 622],
  'tres-tapas': [1200, 766],
  'un-informe-dos-ideas': [1200, 797],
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
  clase('La calidad como sistema, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Tres trabajos **bien hechos**',
      ilustracion: dibujo('tres-areas-sin-puente', 'Tres plataformas separadas: en una, un comprador con un rollo de aluminio; en otra, un técnico que ajusta la blistera; en la última, un operador con una bandeja de blísteres.'),
      etiquetas: [e(17, 88, 'Compras', 'Aluminio de otro proveedor, más delgado.'), e(50, 92, 'Mantenimiento', 'Sella a la temperatura de siempre.'), e(83, 88, 'Producción', 'Un operador que viene de otra línea.')],
      nota: 'Sábado, prueba de fuga: de 20 blísteres, 3 pierden el sello. Nadie hizo nada mal. ¿Entonces qué falló?',
    },
    {
      voz: 's1.0', titulo: 'Calidad es **cumplir requisitos**', fuentes: [1],
      ilustracion: dibujo('sello-bueno-y-sello-abierto', 'Dos blísteres en corte. En el primero, el sello está completo y la tableta entera. En el segundo, el aluminio se levanta, entra humedad y la tableta se desmorona.'),
      etiquetas: [e(24, 50, 'Lo que espera el paciente', 'Seca, entera y con la dosis de la caja.', 'izq', 0), e(75, 62, 'Lo que salió el sábado', 'Tres registros en orden y un sello abierto.', 'der', 2)],
      frase: '«Los papeles cumplen. El producto, no».',
      nota: 'Los requisitos no son solo los de la ley: también cuentan las necesidades de quien usa el medicamento.',
    },
    {
      voz: 's2.0', titulo: 'La semana que **nadie conectó**', tono: 'alerta',
      figura: 0,
      nota: 'Cada cambio, solo, tal vez no habría pasado de un susto. Los tres juntos dejaron un sello débil.',
    },
    {
      voz: 's2.2', titulo: 'Un sistema une **cuatro piezas**', fuentes: [2],
      pasos: true,
      puntos: ['Estructura: quién tiene que enterarse', 'Procedimiento: cuándo y cómo se avisa', 'Proceso: une la compra con el ajuste de la máquina', 'Recursos: una noche de acompañamiento'],
      nota: 'La pregunta que faltó: ¿a quién más le cambia el trabajo si traemos este aluminio?',
    },
    {
      voz: 'f4', titulo: 'Seis avisos, **ningún acuse**', tono: 'alto',
      figura: 4,
      nota: 'Con una sola fila sin acuse, el material sigue bloqueado. Descarga la matriz en Excel y úsala en tu empresa.',
    },
    {
      voz: 's3.0', titulo: 'Cuatro nombres, **cuatro preguntas**', fuentes: [2],
      figura: 1,
      nota: 'Con más muestras verías más blísteres abiertos. Seguirías sin saber por qué se abren.',
    },
    {
      voz: 's4.0', titulo: 'También en **el mostrador**', tono: 'alerta', fuentes: [6, 7],
      ilustracion: dibujo('dos-concentraciones-un-cajon', 'Una auxiliar saca una caja de un cajón en el que hay dos grupos de cajas casi iguales.'),
      etiquetas: [e(28, 83, 'Un solo cajón', 'Sigue marcado con 5 mg.', 'izq', 1), e(68, 77, 'La otra concentración', 'Llegó la de 10 mg, en una caja casi igual.', 'der', 3), e(33, 21, 'Quien dispensa', 'No estuvo cuando llegó el cambio.', 'izq', 0)],
      nota: 'El Decreto 780 le pide a todo servicio farmacéutico su sistema de gestión de la calidad, ajustado a lo que hace.',
    },
    {
      voz: 's5.0', titulo: 'Evaluar un cambio **antes de usarlo**', tono: 'bien', fuentes: [2],
      pasos: true,
      puntos: ['Describe el cambio', 'Lista las áreas afectadas', 'Pregunta qué debe hacer cada una', 'Recoge el acuse firmado', 'Decide con la matriz completa', 'Comprueba el primer uso'],
      nota: 'Garantía de calidad decide. La alta dirección lo respalda, porque la regla obliga a varias áreas.',
    },
    { voz: 'resumen', titulo: 'La calidad, en **un mapa**', mapa: true, nota: 'Tu reto: escoge un cambio reciente en tu trabajo y llena la matriz. Cuenta cuántos acuses faltan.' },
  ]),
  clase('La historia de la calidad, en láminas', [
    {
      voz: 'bienvenida', titulo: 'La caneca de **Esneda**',
      ilustracion: dibujo('pantalla-de-inspeccion', 'Una inspectora mira frascos de jarabe que pasan por una banda frente a una pantalla iluminada. En el suelo hay una caneca roja con frascos rechazados.'),
      etiquetas: [e(75, 17, 'Esneda', 'Diecinueve años frente a la pantalla.', 'der', 0), e(50, 40, 'Un frasco a medio llenar', 'Pasan diez mil en cada lote.', 'izq', 1), e(58, 87, 'La caneca roja', 'Nadie ha mirado lo que hay dentro.', 'der', 2)],
      nota: 'Fanor, el jefe de producción, quiere contratar a otra persona para que revise después de Esneda.',
    },
    {
      voz: 's1.0', titulo: 'Revisar más **no fabrica mejor**', tono: 'alerta', fuentes: [2],
      neutra: true,
      compara: [
        { titulo: 'Con Esneda sola', puntos: ['Se fabrican 100 frascos defectuosos', 'Se retiran 80', '20 se van a la calle'] },
        { titulo: 'Con dos personas', puntos: ['Se fabrican los mismos 100', 'Se retiran 96 y escapan 4', 'Se pagan dos sueldos para encontrarlos'] },
      ],
      nota: 'La inspección llega tarde: cuando el defecto se ve, el jarabe, el frasco y la hora de máquina ya se gastaron.',
    },
    {
      voz: 's2.0', titulo: '1924: alguien **mira la máquina**', fuentes: [2],
      neutra: true,
      compara: [
        { titulo: 'Ruido', puntos: ['El peso sube y baja un poco cada día', 'Es normal y no te asusta'] },
        { titulo: 'Señal', puntos: ['Un día aparecen tres kilos de más', 'Algo pasó y hay que buscarlo'] },
      ],
      frase: '¿La máquina se está portando como siempre?',
      nota: 'La gráfica de control, de Walter Shewhart, vigila el proceso mientras ocurre y permite actuar antes del próximo frasco.',
    },
    {
      voz: 's2.2', titulo: '64 de 80 salen de **la misma boquilla**', tono: 'alto',
      ilustracion: dibujo('ocho-boquillas', 'Una llenadora con ocho boquillas en fila. La cuarta es roja y gotea, y su frasco queda a medio llenar.'),
      etiquetas: [e(45, 40, 'Boquilla cuatro', 'Sesenta y cuatro frascos.', 'izq', 2), e(73, 40, 'Las otras siete', 'Dos o tres frascos cada una.', 'der', 0)],
      nota: 'Si fuera mala suerte, estarían repartidos. Es una señal, y llevaba años en la basura.',
    },
    {
      voz: 'f4', titulo: 'La hoja de **estratificación**', tono: 'alerta',
      figura: 4,
      nota: 'Anota también los ceros. Descarga la hoja en Excel: marca sola el origen que concentra los rechazos.',
    },
    {
      voz: 's3.0', titulo: 'De la gráfica **al sistema**', fuentes: [3, 5],
      puntos: ['Un plan de mantenimiento', 'Un repuesto de buen proveedor', 'Alguien entrenado', 'Un registro que otro turno pueda leer'],
      frase: 'Un certificado en la pared no arregla boquillas.',
      nota: 'La primera norma ISO 9001 es de 1987. No hay pruebas de que certificarse, por sí solo, mejore lo que se entrega.',
    },
    {
      voz: 's4.0', titulo: 'Los medicamentos aprendieron **de dos tragedias**', tono: 'alto', fuentes: [7, 8, 9, 10],
      imagen: foto('empaque-ingles-de-talidomida'),
      puntos: ['1937: 105 muertes por un jarabe con un disolvente tóxico', 'Al año siguiente, la ley exige probar la seguridad', 'Talidomida: más de 10.000 niños afectados', '1962: la ley exige demostrar que el medicamento sirve', '1967: primer borrador de las BPM de la OMS'],
    },
    {
      voz: 's5.0', titulo: 'Estratificar **tus rechazos**', tono: 'bien',
      pasos: true,
      puntos: ['Define el defecto', 'Identifica el origen de cada unidad', 'Cuenta por origen', 'Compara con el reparto esperado', 'Corrige la causa', 'Vuelve a contar'],
      nota: 'Se hace con lo que ya se rechazó, sin parar la línea.',
    },
    { voz: 'resumen', titulo: 'Las etapas **se acumulan**', mapa: true, nota: 'Tu reto: agrupa los rechazos de una semana por máquina, turno o proveedor, y mira si se amontonan.' },
  ]),
  clase('Deming, Juran y Crosby, en láminas', [
    {
      voz: 'bienvenida', titulo: 'El memorando de **Emiro**',
      ilustracion: dibujo('tres-personas-reempacan', 'Tres personas con guantes y gorro reempacan tabletas en sobres. En la mesa hay una impresora de etiquetas y tres bandejas rojas con sobres rechazados.'),
      etiquetas: [e(50, 14, 'Damaris', 'Encabeza la lista, con 48 rechazos.', 'izq', 2), e(85, 16, 'Tres personas', 'Reempacan tabletas en dosis unitaria.', 'der', 0), e(63, 70, 'Bandejas rojas', '120 sobres rechazados este mes.', 'der', 1)],
      nota: 'El memorando dice «falta de atención». Solo falta la firma. ¿Tú firmarías?',
    },
    {
      voz: 's2.0', titulo: 'Deming: ¿es ella o **es el sistema**?', fuentes: [1, 5],
      figura: 0,
      nota: 'Si tres personas se equivocan en la misma proporción, mira lo que comparten: la impresora, la mesa, el método y la luz.',
    },
    {
      voz: 's3.0', titulo: 'Pruébalo **en pequeño**', tono: 'bien', fuentes: [2],
      pasos: true,
      puntos: ['Planea el cambio y escribe qué esperas', 'Haz la prueba en pequeño, con 200 dosis', 'Estudia lo que pasó y compáralo con lo esperado', 'Decide si lo adoptas, lo ajustas o lo abandonas'],
      nota: 'Una vuelta no basta: de 73 estudios en salud, menos de la quinta parte documentó ciclos encadenados.',
    },
    {
      voz: 's4.0', titulo: 'Juran: ¿por **dónde empiezas**?', fuentes: [1],
      figura: 1,
      nota: 'Con dos causas se explica el 70 % de los rechazos.',
    },
    {
      voz: 's4.1', titulo: '¿Le sirve **a quien lo usa**?', tono: 'alerta', fuentes: [3],
      ilustracion: dibujo('etiqueta-palida-de-noche', 'Una enfermera acerca a la lámpara un sobre con la etiqueta casi borrada, junto a la cama de un paciente dormido.'),
      etiquetas: [e(38, 36, 'Una etiqueta pálida', 'En la farmacia, con buena luz, pasó la revisión.', 'izq', 2), e(78, 9, 'Tres de la mañana', 'Aquí es imposible de leer.', 'der', 4), e(20, 62, 'La enfermera', 'También define la calidad.', 'izq', 3)],
      nota: 'Juran dividió el trabajo en planear, controlar y mejorar. Emiro llevaba un año controlando.',
    },
    {
      voz: 'f4', titulo: 'Frecuente **no es grave**', tono: 'alto',
      figura: 4,
      nota: 'Un error raro puede ser el más grave. Descarga la matriz en Excel: calcula sola los porcentajes y el puntaje.',
    },
    {
      voz: 's5.0', titulo: 'Crosby: ¿cuánto cuesta **hacerlo dos veces**?', fuentes: [4, 11, 12],
      imagen: foto('blisteres-que-una-maquina-confundio'),
      puntos: ['Repetir 120 sobres: ocho horas cada mes', 'Separa en estantes distintos los blísteres casi iguales', 'La meta de cero se le pone al proceso', 'A la persona se le pide que avise'],
      nota: 'Si miras feo a quien reporta un error, vas a tener cero reportes, no cero errores.',
    },
    {
      voz: 's6.0', titulo: 'Priorizar y **probar una mejora**', tono: 'bien',
      pasos: true,
      puntos: ['Convierte los conteos en tasas', 'Agrupa por motivo', 'Agrega la gravedad', 'Escribe qué esperas', 'Prueba en pequeño', 'Estudia y decide'],
      nota: 'Cambia una sola cosa y registra todo, también lo que salió mal.',
    },
    { voz: 'resumen', titulo: 'Tres preguntas **antes de firmar**', mapa: true, nota: 'Tu reto: divide un conteo de errores entre lo que hizo cada quien, y mira si la lista cambia.' },
  ]),
  clase('La calidad del medicamento, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Un treinta por ciento **más barato**',
      ilustracion: dibujo('tambores-y-certificado', 'Un comprador muestra tres tambores azules nuevos. Una química con bata señala una fila vacía en el certificado de análisis.'),
      etiquetas: [e(13, 15, 'Jaime, de compras', 'Trae una buena noticia.', 'izq', 1), e(24, 70, 'Propilenglicol', 'Tambores nuevos, bien sellados.', 'izq', 4), e(80, 14, 'Viviana', 'Lee el certificado dos veces.', 'der', 0), e(68, 46, 'Lo que falta', 'Nadie dice si buscaron dietilenglicol.', 'der', 2)],
      nota: 'Producción pregunta a qué hora puede empezar. ¿Qué responderías?',
    },
    {
      voz: 's1.0', titulo: 'La persona que **no puede revisar**', fuentes: [2],
      neutra: true,
      compara: [
        { titulo: 'Casi cualquier producto', puntos: ['Quien compra puede revisarlo', 'Es el último control'] },
        { titulo: 'Un medicamento', puntos: ['No se ve si la dosis es correcta', 'No se ve qué disolvente usaron', 'Quien lo toma suele estar enfermo'] },
      ],
      nota: 'El fabricante responde por que sirva para su uso, cumpla su registro sanitario y no ponga a nadie en riesgo.',
    },
    {
      voz: 's2.0', titulo: 'Un error que **se repite**', tono: 'alto', fuentes: [4, 5, 6, 7],
      imagen: foto('cristales-de-oxalato-en-un-rinon'),
      puntos: ['Dietilenglicol: transparente, dulce y más barato', '1937: 105 muertes por un elixir', '2022: niños con daño en el riñón en Indonesia', '2023: más de 300 muertes en tres países'],
      nota: 'En la foto, cristales en un riñón. Los autores sospecharon de un disolvente de este tipo, pero no lo analizaron.',
    },
    {
      voz: 's2.3', titulo: 'Entra por **el disolvente**', tono: 'alerta', fuentes: [7],
      ilustracion: dibujo('camino-del-disolvente', 'Una cadena de cuatro estaciones unidas por flechas: una fábrica química, dos bodegas con el mismo tambor y distinta etiqueta, y un frasco de jarabe infantil.'),
      etiquetas: [e(11, 60, 'El fabricante', 'De ahí sale el tambor.', 'izq', 4), e(41, 60, 'Un intermediario', 'Se cambia la etiqueta.', 'izq', 1), e(68, 60, 'Otro intermediario', 'Se pierde un papel.', 'der', 3), e(91, 50, 'El jarabe', 'El laboratorio puede no saber lo que tiene.', 'der', 2)],
      nota: 'La OMS pide comprar a proveedores calificados y analizar al recibir, antes de usar.',
    },
    {
      voz: 's3.0', titulo: 'Lo que una muestra **no te dice**', fuentes: [9],
      figura: 0,
      nota: 'La calidad no se le pone al producto analizándolo. Se construye desde el diseño.',
    },
    {
      voz: 's4.0', titulo: 'Cada regla **tapa un agujero**', fuentes: [2],
      figura: 1,
    },
    {
      voz: 's5.0', titulo: 'El sistema llega **a tu mostrador**', tono: 'alerta', fuentes: [10],
      imagen: foto('tabletas-falsificadas-junto-a-las-originales'),
      puntos: ['Malaui: en 1 de 28 muestras, las tabletas eran otra cosa', 'Compra a quien está autorizado', 'Compara lote y fecha con la factura', 'Separa lo que no cuadra y repórtalo'],
      nota: 'A la izquierda, la tira original. A la derecha, la falsificada: trae otras fechas.',
    },
    {
      voz: 's6.0', titulo: 'Recibir un **excipiente de riesgo**', tono: 'bien', fuentes: [2, 11],
      pasos: true,
      puntos: ['Comprueba quién lo fabricó', 'Inspecciona los contenedores', 'Rotula en cuarentena', 'Lee el certificado contra los peligros', 'Analiza una muestra de cada contenedor', 'Dictamina: libera, retiene o rechaza'],
      nota: 'El distribuidor no reemplaza al fabricante.',
    },
    {
      voz: 'f4', titulo: 'Dictamen: **cuarentena**', tono: 'alto', fuentes: [11],
      figura: 4,
      nota: 'Un dato crítico que falta basta para retener. Descarga la matriz en Excel y revisa tu próximo certificado.',
    },
    { voz: 'resumen', titulo: 'Por qué **un sistema propio**', mapa: true, nota: 'Tu reto: busca el certificado de un material que uses. Anota qué pruebas trae y cuáles faltan.' },
  ]),
  clase('Los siete principios, en láminas', [
    {
      voz: 'bienvenida', titulo: '«No procede: **cumple especificación**»',
      ilustracion: dibujo('frasco-que-no-abre', 'Un señor mayor con las manos inflamadas intenta abrir un frasco pequeño. Al lado, una mujer con diadema telefónica mira con preocupación una pila de formatos.'),
      etiquetas: [e(24, 12, 'Don Belisario', '78 años y artrosis en las manos.', 'izq', 0), e(28, 78, 'El frasco', 'Vitamina D en gotas. No lo puede abrir.', 'izq', 1), e(80, 14, 'Noralba', 'Registra la queja y la pasa a calidad.', 'der', 3), e(77, 74, '31 quejas', 'Todas cerradas, todas con la misma frase.', 'der', 2)],
    },
    {
      voz: 's1.0', titulo: 'Siete principios **para decidir**', fuentes: [1, 2, 3],
      neutra: true,
      compara: [
        { titulo: 'Qué son', puntos: ['Criterios para decidir', 'Funcionan juntos', 'Su peso cambia con la situación'] },
        { titulo: 'Qué no son', puntos: ['Una lista de tareas', 'Etapas en orden', 'Algo para memorizar'] },
      ],
      nota: 'El texto completo de la norma se compra. Aquí usamos lo que ISO publica abiertamente.',
    },
    {
      voz: 's2.0', titulo: '¿A quién le sirve? **¿Qué se premia?**', fuentes: [2, 5],
      imagen: foto('cuatro-versiones-de-un-mismo-blister'),
      puntos: ['Enfoque al cliente: ¿a quién le sirve?', 'La especificación no menciona las manos de don Belisario', 'Liderazgo: ¿qué está premiando la dirección?', 'La gerencia medía la rapidez para cerrar quejas'],
      nota: 'En la foto, cuatro diseños de un mismo blíster infantil. El equipo los mejoró con comentarios de familias y personal de salud.',
    },
    {
      voz: 's3.0', titulo: 'La queja que **nadie juntó**', tono: 'alerta', fuentes: [2, 6],
      figura: 2,
      nota: 'La Resolución 1160 pide revisar las quejas cada cierto tiempo, para descubrir problemas que se repiten.',
    },
    {
      voz: 's4.0', titulo: 'Mejora **con evidencia**', tono: 'bien', fuentes: [2],
      ilustracion: dibujo('tres-tapas', 'Tres frascos iguales con tapas distintas: una blanca y lisa, una turquesa con estrías y una violeta con aletas. Una mano mayor alcanza la de aletas.'),
      etiquetas: [e(8, 42, 'Tapa actual', 'La abrieron ocho de veinte.', 'izq', 4), e(30, 36, 'Alternativa A', 'La abrieron once.', 'izq', 0), e(52, 40, 'Alternativa B', 'La abrieron quince.', 'der', 3)],
      nota: 'Son pocas personas, pero bastan para saber hacia dónde mirar.',
    },
    {
      voz: 'f4', titulo: 'El mismo registro, **leído dos veces**', tono: 'alerta',
      figura: 4,
      nota: 'Descarga el tablero en Excel: avisa cuando un motivo supera el umbral.',
    },
    {
      voz: 's5.0', titulo: '¿Con quién más **hay que contar**?', fuentes: [2, 6],
      neutra: true,
      compara: [
        { titulo: 'El proveedor', puntos: ['Tenía una tapa de aletas más anchas', 'Nadie le preguntó', 'Fácil para el abuelo, no para el nieto'] },
        { titulo: 'La autoridad sanitaria', puntos: ['Se evalúa el efecto del envase en la calidad', 'Se revisa si hay que informar o pedir autorización'] },
      ],
      nota: 'Gestión de las relaciones: nadie hace calidad solo.',
    },
    {
      voz: 's6.0', titulo: 'Buscar tendencias **en las quejas**', tono: 'bien',
      pasos: true,
      puntos: ['Reúne todas las quejas del periodo', 'Clasifica con las palabras del usuario', 'Cuenta por producto y motivo', 'Mira a quién le pasa', 'Lleva el dato a quien puede cambiarlo', 'Responde y vuelve a medir'],
      nota: 'Una vez al mes, con el registro completo y un umbral fijado antes de contar.',
    },
    { voz: 'resumen', titulo: 'Siete preguntas, **una decisión**', mapa: true, nota: 'Tu reto: ordena por motivo las quejas de un mes y busca una que se repita.' },
  ]),
  clase('El vocabulario del SGC, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Un informe, **dos órdenes**',
      ilustracion: dibujo('un-informe-dos-ideas', 'Una coordinadora muestra un informe en una reunión. La directora financiera piensa en monedas y el director médico piensa en un mensajero en moto.'),
      etiquetas: [e(10, 12, 'Dirección financiera', 'Entiende que ahora se gasta menos.', 'izq', 1), e(46, 14, 'Libia', '«El proceso fue muy eficiente».', 'izq', 0), e(90, 10, 'Dirección médica', 'Entiende que los pacientes están mejor atendidos.', 'der', 4)],
      nota: 'Esa tarde, una persona pide recortar un mensajero y la otra pide ampliar la ruta. Citan el mismo informe.',
    },
    {
      voz: 's1.0', titulo: '**Requisito**: se puede comprobar', fuentes: [1],
      compara: [
        { titulo: 'Un deseo', puntos: ['Entregar rápido', 'No se puede comprobar'] },
        { titulo: 'Un requisito', puntos: ['Entregar entre las ocho y las doce del día acordado', 'Sí se comprueba'] },
      ],
      nota: 'Puede estar escrito, darse por entendido o ser obligatorio porque lo pone una norma.',
    },
    {
      voz: 's2.0', titulo: 'Se cumplió **o no se cumplió**', tono: 'alerta', fuentes: [2, 4],
      imagen: foto('metformina-mal-calificada-en-placa'),
      puntos: ['Se cumplió: hay conformidad', 'No se cumplió: hay una no conformidad', 'Un defecto es una no conformidad que afecta el uso previsto', 'Antes de escribir la palabra, revisa cómo mediste'],
      nota: 'En la foto, dos metforminas reportadas como no conformes. Un análisis más preciso mostró que cumplían.',
    },
    {
      voz: 'f4', titulo: 'Tres datos y **una palabra**', tono: 'alto',
      figura: 4,
      nota: 'Qué se exigía, qué pasó y cómo lo sabes. La matriz está en Excel, con los indicadores de cada mes.',
    },
    {
      voz: 's3.0', titulo: 'Lo que ocurre **no es el papel**', fuentes: [1],
      neutra: true,
      compara: [
        { titulo: 'Proceso', puntos: ['Es lo que ocurre', 'Entra una fórmula y sale una persona con su medicamento', '¿En qué paso se perdió el resultado?'] },
        { titulo: 'Procedimiento', puntos: ['Es el documento que describe cómo se hace', '¿Se siguió el papel?'] },
      ],
      nota: 'Siete de las ocho entregas tarde eran del mismo barrio, en la última vuelta. Eso no estaba en ningún documento.',
    },
    {
      voz: 's4.0', titulo: 'Más eficaz y **menos eficiente**', fuentes: [2],
      figura: 0,
      nota: 'Eficacia compara con la meta. Eficiencia compara con lo que se gastó.',
    },
    {
      voz: 's5.0', titulo: '¿Qué palabra **necesitas**?', fuentes: [6],
      figura: 1,
    },
    {
      voz: 's6.0', titulo: 'Redactar una **no conformidad**', tono: 'bien',
      pasos: true,
      puntos: ['Busca el requisito', 'Escribe el hecho', 'Señala la evidencia', 'Protege primero', 'Calcula el indicador del periodo', 'Haz la prueba del lector'],
      nota: 'Sin adjetivos, sin causas y sin nombres de personas.',
    },
    { voz: 'resumen', titulo: 'Una palabra, **una pregunta**', mapa: true, nota: 'Tu reto: toma el último informe de tu área y cambia cada palabra vaga por una comparación.' },
  ]),
];
