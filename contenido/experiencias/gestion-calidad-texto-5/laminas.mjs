/**
 * Láminas de la unidad 5 de Gestión de Calidad: cada clase en 10 hojas que se
 * pasan como diapositivas, siguen el audio y arman el video
 * (docs/PLANTILLA-CLASE.md, «Láminas ilustradas»).
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA y sin texto: las etiquetas van aquí, en % desde la esquina
 * superior izquierda.
 */
const MEDIDAS = {
  'tres-papelitos': [1200, 919],
  'bomba-del-lunes': [1200, 609],
  'bolsa-de-mitades': [1200, 915],
  'ranura-torcida-y-derecha': [1200, 871],
  'recorrido-espagueti': [1200, 918],
  'cajas-vecinas-y-separadas': [1200, 391],
  'lactosa-que-rueda': [1200, 916],
  'bultos-de-25-y-de-20': [1200, 570],
  'tableta-amarilla-y-blanca': [1200, 947],
  'dos-versiones-en-bodega': [1200, 473],
  'el-frasco-y-la-torta': [1200, 796],
  'ampollas-mezcladas-y-separadas': [1200, 656],
  'kit-y-cuchillo': [1200, 747],
  'tres-arreglos-urgentes': [1200, 392],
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
  clase('Un sistema vivo, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Tres papelitos **que nadie leyó**',
      ilustracion: dibujo('tres-papelitos', 'Una analista de documentación mira sorprendida una llenadora de jarabe con tres papelitos pegados. Una manguera gotea sobre un trapo y un mecánico mayor aprieta una tuerca.'),
      etiquetas: [e(11, 43, 'Marisol', 'Trae el procedimiento bajo el brazo.', 'izq', 0), e(40, 69, 'Los papelitos', '«Jarabe de niños: velocidad 3».', 'izq', 2), e(53, 62, 'La manguera', 'Gotea. Le pusieron un trapo.', 'der', 1), e(84, 38, 'Adelmo', 'Sabe algo que nadie escribió.', 'der', 4)],
      nota: 'La auditoría interna de hace dos meses salió sin un solo hallazgo.',
    },
    {
      voz: 's1.1', titulo: 'El papel decía 5, **la máquina estaba en 3**', tono: 'alerta', fuentes: [2],
      neutra: true,
      compara: [
        { titulo: 'Lo que miró la auditoría', puntos: ['Procedimiento, registro y capacitación', 'Las tres cosas coincidían', 'Nadie vio la máquina llenando'] },
        { titulo: 'Lo que pasaba', puntos: ['Velocidad 3 durante meses', 'En el registro escribían 5', '«Es lo que dice el papel»'] },
      ],
      nota: 'Un sistema quieto se ve impecable. Lo delata la cinta pegante.',
    },
    { voz: 'f1', titulo: 'Mejorar **también es un deber**', fuentes: [1, 2, 3, 4, 5], figura: 1 },
    {
      voz: 's3.1', titulo: 'Primero: **un cambio a ciegas**', tono: 'alto', fuentes: [5],
      puntos: ['A velocidad 5, la espuma subía por el cuello', 'Alguien bajó la perilla y dejó de derramarse', 'Nadie revisó el volumen durante el lote entero', 'Nadie avisó a quien planea los turnos'],
      frase: 'Una mejora sin evaluar es un cambio a ciegas.',
    },
    {
      voz: 's4.0', titulo: 'Segundo: **una falla hecha costumbre**', tono: 'alto', fuentes: [1],
      puntos: ['La primera vez, el goteo molesta', 'A la semana hay trapo', 'Al mes, el trapo tiene gancho propio'],
      frase: 'Va por la ruta de las desviaciones, no por el buzón de ideas.',
    },
    {
      voz: 's5.0', titulo: 'Tercero: **lo que sabía Adelmo**', tono: 'bien', fuentes: [1],
      ilustracion: dibujo('bomba-del-lunes', 'A la izquierda, una bomba fría y cinco frascos con poco jarabe. A la derecha, la misma bomba con una manguera que devuelve el jarabe al tanque, y cinco frascos llenos al mismo nivel.'),
      etiquetas: [e(16, 44, 'Lunes, bomba fría', 'Se enfrió el fin de semana.', 'izq', 4), e(21, 86, 'Frascos bajos', 'Unos 31 descartados al arrancar.', 'izq', 2), e(76, 86, 'Mismo nivel', 'Unos 6 descartados.', 'der', 3), e(97, 34, 'Veinte minutos', 'El jarabe da la vuelta antes de llenar.', 'der', 0)],
      nota: 'Se probó ocho lunes, con protocolo aprobado. Adelmo se jubilaba en marzo.',
    },
    { voz: 'f2', titulo: '¿Qué hago **con este papelito**?', figura: 2 },
    {
      voz: 's6.0', titulo: 'Darle ruta a un papelito, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Camina y busca', 'Pregunta quién lo puso', 'Ponle nombre', 'Protege lo que está en marcha', 'Dale ruta, dueño y fecha', 'Contesta y vuelve'],
      nota: 'El jefe quería despegarlos antes de la visita. Marisol pidió leerlos en voz alta.',
    },
    { voz: 'f4', titulo: 'Los tres papelitos, **con ruta**', tono: 'bien', fuentes: [2], figura: 4 },
    { voz: 'resumen', titulo: 'Un sistema **vivo**', mapa: true, nota: 'Tu reto: el lunes, camina diez minutos y busca un papelito o un truco.' },
  ]),
  clase('El ciclo PHVA, en láminas', [
    {
      voz: 'bienvenida', titulo: '¿Cuál de estas **es la mitad**?',
      ilustracion: dibujo('bolsa-de-mitades', 'Una enfermera pone sobre el mostrador una bolsa con medias tabletas desiguales. La regente las mira preocupada. En la mesa hay una balanza con una mitad y un cortador de tabletas abierto.'),
      etiquetas: [e(22, 32, 'Aleida', 'Trae la bolsa desde el piso.', 'izq', 4), e(38, 70, 'La bolsa', 'Partidas anoche, con los dedos.', 'izq', 2), e(69, 27, 'Odilia', 'Pesa veinte.', 'der', 3), e(59, 73, 'La balanza', '13 de 20 lejos del peso.', 'der', 0)],
      nota: 'Esa tarde encargó un cortador. ¿Quedó resuelto?',
    },
    {
      voz: 's1.2', titulo: 'Cuatro etapas, **una pregunta cada una**', fuentes: [1, 2],
      puntos: ['Planear: ¿qué voy a probar y qué espero?', 'Hacer: ¿qué pasó al probarlo en pequeño?', 'Verificar: ¿se parece a lo que esperaba?', 'Actuar: ¿lo adopto, lo ajusto o lo abandono?'],
      nota: 'Ninguna norma te impone el PHVA. Sí te piden mejorar.',
    },
    {
      voz: 's2.1', titulo: 'La **predicción** se escribe antes', fuentes: [1],
      puntos: ['De dónde partes: 13 de 20', 'Hasta dónde quieres llegar: 2 de 20, en dos semanas', 'Por qué crees que servirá: la cuchilla corta parejo'],
      frase: '«Creo que va a pasar esto, porque…».',
      nota: 'En una revisión, solo 4 de 47 proyectos la habían escrito con claridad.',
    },
    {
      voz: 'i1', titulo: 'A mano **y con cortador**', fuentes: [3],
      imagen: foto('tableta-partida-mano-cortador'),
      puntos: ['A la izquierda, a mano: 37 de 40 lejos del peso', 'A la derecha, con cortador: 3 de 40', 'Un solo producto y una sola persona a mano'],
      nota: 'No toda tableta se puede partir. Confírmalo con el inserto o el fabricante.',
    },
    {
      voz: 's3.1', titulo: 'La predicción falló, **y enseñó**', tono: 'alerta',
      ilustracion: dibujo('ranura-torcida-y-derecha', 'Dos cortadores azules abiertos. En el de la izquierda la tableta quedó torcida y salen dos pedazos desiguales. En el de la derecha la ranura está alineada con la cuchilla y salen dos mitades iguales.'),
      etiquetas: [e(14, 60, 'Ranura torcida', 'Cruzada frente a la cuchilla.', 'izq', 2), e(14, 88, 'Vuelta 1: 5 de 20', 'Esperaba 2 o menos.', 'izq', 1), e(84, 60, 'Ranura alineada', 'Lo que nadie había dicho.', 'der', 4), e(84, 88, 'Vuelta 2: 1 de 20', 'Dentro de la meta.', 'der', 0)],
      nota: 'Las cinco mitades malas tenían lo mismo en común.',
    },
    { voz: 'f1', titulo: 'Tres vueltas **del mismo ciclo**', figura: 1 },
    {
      voz: 's5.2', titulo: 'En la planta **cambia dónde se prueba**', tono: 'alto', fuentes: [6],
      compara: [
        { titulo: 'Con el lote que se vende', puntos: ['«Muévelo, a ver qué pasa»', 'Un parámetro aprobado sin aprobación', 'Nadie sabe si salió bien'] },
        { titulo: 'Por fuera del lote', puntos: ['Agua, frascos vacíos o lote piloto', 'Un protocolo aprobado', 'Después, solicitud de cambio con los datos'] },
      ],
    },
    {
      voz: 's5.3', titulo: 'Un ciclo completo, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Mide el punto de partida', 'Escribe meta y predicción', 'Decide dónde probar', 'Prueba en pequeño y anota', 'Compara y busca el porqué', 'Decide y encadena'],
      nota: 'Si la idea puede afectar al producto, pregunta a calidad antes de tocar nada.',
    },
    { voz: 'f5', titulo: 'Las etiquetas **torcidas**', tono: 'bien', fuentes: [6], figura: 5 },
    { voz: 'resumen', titulo: 'Ciclo **PHVA**', mapa: true, nota: 'Tu reto: escribe una predicción con número antes de tu próxima mejora.' },
  ]),
  clase('Kaizen, Lean y desempeño, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Dos kilómetros **sin salir de la farmacia**',
      ilustracion: dibujo('recorrido-espagueti', 'Una farmacia vista desde arriba. Una cinta roja enredada marca los viajes entre la ventanilla, donde hay fila, y el estante del fondo. Un auxiliar camina con cajas en la mano.'),
      etiquetas: [e(33, 56, 'La fila', 'Le da la vuelta a la esquina.', 'izq', 3), e(50, 65, '2.016 metros', '80 viajes en un turno.', 'izq', 2), e(75, 24, 'El fondo', 'Ahí estaban los diez de siempre.', 'der', 1), e(61, 56, 'Farid', 'Contó cada viaje.', 'der', 4)],
      nota: '¿Falta una persona, o sobra camino?',
    },
    { voz: 'f0', titulo: 'Ocho formas **de perder el día**', figura: 0 },
    { voz: 'f3', titulo: '¿Este paso **sobra**?', tono: 'alerta', figura: 3 },
    {
      voz: 'i1', titulo: 'Las 5S, **antes y después**', tono: 'bien', fuentes: [2],
      imagen: foto('farmacia-antes-despues-5s'),
      puntos: ['Separar, ordenar, limpiar, estandarizar, sostener', 'En ese hospital, la lista de chequeo pasó de 20 % a 90 %', 'Es un solo hospital, durante seis semanas'],
      nota: 'La que mata los proyectos es la última: sostener.',
    },
    {
      voz: 's4.1', titulo: 'Más rápido **y más fácil de equivocar**', tono: 'alto', fuentes: [3],
      ilustracion: dibujo('cajas-vecinas-y-separadas', 'A la izquierda, dos cajas azules iguales pegadas y una mano que duda. A la derecha, una caja amarilla separa las dos azules, y una de ellas lleva una franja roja; la mano la toma sin dudar.'),
      etiquetas: [e(22, 31, 'Losartán 50 y 100', 'Juntos, con el mismo azul.', 'izq', 2), e(62, 31, 'El de 50', 'De un lado.', 'izq', 0), e(72, 31, 'Otro producto', 'En la mitad.', 'der', 1), e(84, 29, 'El de 100', 'Marcado.', 'der', 4)],
      nota: 'Cuatro sustos en una semana. Los atrapó la revisión final.',
    },
    { voz: 'f2', titulo: 'Por qué **se equivocan** al despachar', tono: 'alerta', fuentes: [3], figura: 2 },
    { voz: 'f1', titulo: 'Lo que sobra **y lo que baila**', fuentes: [4, 5], figura: 1 },
    {
      voz: 's6.4', titulo: 'Ordenar un estante, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Mide antes', 'Separa lo que sobra', 'Ordena y pregunta qué se confunde', 'Limpia y mira', 'Acuerda cómo se repone', 'Mide otra vez y sostén'],
      nota: 'La cuenta quedó junto a la ventanilla: 2.016 metros tachado, 976 debajo.',
    },
    { voz: 'f5', titulo: 'La cuenta **de Farid**', tono: 'bien', fuentes: [1], figura: 5 },
    { voz: 'resumen', titulo: 'Mejorar **un proceso**', mapa: true, nota: 'Tu reto: cuenta tus viajes durante una hora y mira a dónde van.' },
  ]),
  clase('La ruta de un cambio, en láminas', [
    {
      voz: 'bienvenida', titulo: '«Esta **rueda**»',
      ilustracion: dibujo('lactosa-que-rueda', 'Una jefa de compras sonríe con una tableta en la mano. Un operario experimentado deja caer entre los dedos un polvo que corre como arena. En la mesa hay dos cajas de vidrio: una con polvo apelmazado y otra con granos sueltos.'),
      etiquetas: [e(20, 43, 'Nelcy', '12 % de descuento.', 'izq', 3), e(38, 85, 'La de siempre', 'Molida: se apelmaza.', 'izq', 1), e(74, 43, 'Bernabé', 'Quince años en mezclas.', 'der', 4), e(65, 85, 'La nueva', 'Corre como arena seca.', 'der', 0)],
      nota: '«Es lactosa. ¿Qué puede pasar?».',
    },
    {
      voz: 'i1', titulo: 'Mismo nombre, **dos polvos**', fuentes: [2, 3],
      imagen: foto('grados-lactosa-microscopio'),
      puntos: ['Fila de arriba: molida, con filos y polvo fino', 'Fila de abajo: secada por aspersión, granos redondeados', 'Las dos cumplían identidad y pureza'],
      nota: 'Puede llenar más parejo. También puede separarse o tardar más en deshacerse.',
    },
    {
      voz: 's2.0', titulo: 'Dos cambios **que salieron caros**', tono: 'alto', fuentes: [4, 5],
      neutra: true,
      compara: [
        { titulo: 'Fenitoína, Brisbane', puntos: ['Cambió el excipiente de la cápsula', '87 % con demasiado medicamento en sangre', 'Los autores hablan de relación probable'] },
        { titulo: 'Valsartán, 2018', puntos: ['Cambió el proceso de la materia prima', 'Apareció una impureza peligrosa', 'El efecto no se evaluó bien'] },
      ],
      nota: 'No hizo falta mala fe. Bastó una pregunta de menos.',
    },
    {
      voz: 's3.1', titulo: 'Escribir la meta **antes de probar**', fuentes: [1, 6, 7],
      puntos: ['Objetivo: rechazo por peso de 1,8 % a 1 % o menos', 'Riesgo: que la mezcla se separe o la tableta tarde más', 'Criterios: peso, uniformidad, dureza y disolución', '¿Y qué pasa si no cambiamos?'],
      frase: 'Los criterios se fijan antes, o la meta se corre sola.',
    },
    { voz: 'f0', titulo: 'Quién estaba **en la mesa**', fuentes: [1], figura: 0 },
    {
      voz: 's4.1', titulo: '«Sí, **con condiciones**»', tono: 'alerta', fuentes: [1, 2],
      puntos: ['Tres lotes de validación', 'Estabilidad en marcha', 'Ninguna venta hasta resolver el registro', 'Fecha de corte, documentos, capacitación y material viejo'],
      nota: 'En Colombia, los cambios significativos deben calificarse y validarse.',
    },
    {
      voz: 's5.2', titulo: 'Lo que **nadie había previsto**', tono: 'alto', fuentes: [1, 9],
      ilustracion: dibujo('bultos-de-25-y-de-20', 'A la izquierda, un mezclador y dos bultos blancos. A la derecha, otro mezclador, dos bultos turquesa y un tercero mal cerrado con cinta, con polvo regado al lado.'),
      etiquetas: [e(27, 78, 'Antes: dos de 25', 'Cincuenta kilos exactos.', 'izq', 4), e(68, 80, 'Ahora: tres de 20', 'Se abre uno de más.', 'izq', 0), e(91, 70, 'Sobran 10 kilos', 'Cerrados con cinta. Uno, sin rótulo.', 'der', 2)],
      nota: 'El objetivo se logró: el rechazo bajó a 0,7 %. El problema vino de otro lado.',
    },
    {
      voz: 's6.0', titulo: 'La ruta de un cambio, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Propón con un objetivo', 'Evalúa con las áreas que saben', 'Escribe los criterios', 'Aprueba con condiciones', 'Pon fecha de corte', 'Verifica y cierra'],
      nota: 'Un cambio que se cierra el día que se aplica se cierra sin saber si salió bien.',
    },
    { voz: 'f5', titulo: 'La ficha **de la lactosa**', tono: 'bien', fuentes: [2], figura: 5 },
    { voz: 'resumen', titulo: 'Gestión **del cambio**', mapa: true, nota: 'Tu reto: busca un cambio cerrado y pregunta quién volvió a mirar.' },
  ]),
  clase('Un cambio ante la autoridad, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Un colorante, **tres respuestas**',
      ilustracion: dibujo('tableta-amarilla-y-blanca', 'Una coordinadora de asuntos regulatorios compara una tableta amarilla con una blanca. En el escritorio hay un expediente abierto y un frasco casi vacío de colorante. Detrás, tres relojes de tamaños distintos.'),
      etiquetas: [e(43, 41, 'Lucinda', '¿Amarilla o blanca?', 'izq', 0), e(38, 76, 'El expediente', 'Describe la tableta amarilla.', 'izq', 4), e(88, 15, 'Tres relojes', 'Tres, nueve y quince meses.', 'der', 2), e(62, 82, 'El colorante', 'Se acaba en seis meses.', 'der', 1)],
      nota: 'La planta tiene una sola línea y el producto va a tres países.',
    },
    {
      voz: 's2.0', titulo: 'Q12: **a más riesgo, más control**', fuentes: [2, 3],
      puntos: ['Aprobación previa', 'Notificación, antes o después de aplicarlo', 'Sin reporte: se documenta y se muestra en la inspección'],
      frase: 'Q12 no reemplaza la norma colombiana.',
      nota: 'Sirve para pensar mejor. No sirve para saltarse un trámite.',
    },
    { voz: 'f0', titulo: 'La palabra **que no significa lo mismo**', tono: 'alto', fuentes: [1, 2, 7], figura: 0 },
    { voz: 'f4', titulo: 'Una ficha **se lee completa**', fuentes: [1, 6], figura: 4 },
    {
      voz: 's5.1', titulo: 'Parecía vigente **y era un borrador**', tono: 'alerta', fuentes: [10],
      puntos: ['¿Quién lo firmó?', '¿Con qué número y qué fecha?', '¿Algo posterior lo modificó?', '¿Desde cuándo rige?'],
      frase: 'Tenía logo, 69 páginas y una casilla: «Código: xxx».',
      nota: 'En diciembre de 2026 no encontramos ese decreto firmado. Vuelve a comprobarlo.',
    },
    {
      voz: 's6.0', titulo: 'Aprobado **no es comprendido**', tono: 'alerta', fuentes: [11, 12],
      puntos: ['Francia, 2017: cambió la fórmula de un medicamento para la tiroides', 'Cumplió el estudio de bioequivalencia', 'Miles de personas reportaron molestias', 'Los especialistas no se han puesto de acuerdo'],
      nota: 'El trámite estaba completo y no bastó. Quien ve otra tableta piensa que le dieron otra cosa.',
    },
    {
      voz: 's6.3', titulo: 'Dos versiones, **cada una con su destino**', tono: 'bien',
      ilustracion: dibujo('dos-versiones-en-bodega', 'En una bodega, un despachador revisa una lista. A un lado, cajas turquesa con tabletas blancas junto a un camión. Al otro, cajas amarillas con tabletas amarillas junto a dos contenedores.'),
      etiquetas: [e(11, 42, 'Colombia', 'Aprobó en el mes 3.', 'izq', 0), e(31, 60, 'La blanca', 'Con su propio código.', 'izq', 4), e(49, 33, 'El destino', 'Se revisa antes de cada despacho.', 'der', 3), e(69, 60, 'La amarilla', 'Hecha antes de acabar el colorante.', 'der', 1), e(87, 42, 'Países A y B', 'Meses 9 y 15.', 'der', 2)],
    },
    {
      voz: 's6.4', titulo: 'Llevar el cambio, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Comprueba qué guía rige', 'Compara la descripción', 'Prueba cada condición', 'Anota desde cuándo se aplica', 'Planea por país', 'Avisa a quien la toma'],
      nota: 'Si falla una condición, esa ficha no es la tuya.',
    },
    { voz: 'f5', titulo: 'El plan **por país**', tono: 'bien', fuentes: [1], figura: 5 },
    { voz: 'resumen', titulo: 'Un cambio **ante la autoridad**', mapa: true, nota: 'Tu reto: toma una guía de tu carpeta y busca su número, su fecha y si sigue vigente.' },
  ]),
  clase('Cultura de calidad, en láminas', [
    {
      voz: 'bienvenida', titulo: '«Si digo algo, **daño la fiesta**»',
      ilustracion: dibujo('el-frasco-y-la-torta', 'Entrega de turno en una farmacia de hospital. Una auxiliar cansada habla junto a una torta y un frasco de polvo. El jefe la escucha con la mano en el pecho y dos compañeros miran.'),
      etiquetas: [e(19, 36, 'Oneida', 'Turno de noche.', 'izq', 0), e(39, 72, 'El frasco', 'Con el contenido hundido.', 'izq', 2), e(51, 60, 'La torta', 'Por 90 días sin errores.', 'der', 1), e(76, 39, 'Jairzinho', 'Todos miran su cara.', 'der', 3)],
      nota: 'En noventa días nadie anotó un error. ¿No hubo, o nadie lo contó?',
    },
    {
      voz: 's2.0', titulo: 'Tres razones **para callar**', tono: 'alerta', fuentes: [1],
      puntos: ['Miedo: basta una ceja levantada', 'Inutilidad: «lo reporté y nunca supe qué pasó»', 'Costumbre: la quinta vez, lo raro ya es normal'],
      frase: 'Ninguna de las tres se arregla con un cartel.',
    },
    { voz: 'f1', titulo: 'La primera **frase**', fuentes: [5], figura: 1 },
    { voz: 'f2', titulo: 'Once respuestas **en Riohacha**', tono: 'alto', figura: 2 },
    { voz: 'f3', titulo: 'Tres miradas **para no engañarse**', fuentes: [10], figura: 3 },
    {
      voz: 'i2', titulo: 'Nadie los regañó: **se vieron**', tono: 'bien', fuentes: [14],
      imagen: foto('manos-luz-ultravioleta'),
      puntos: ['Lo que brilla quedó cubierto; lo oscuro, no', 'Antes de verse: 11 de 30 lo lograban', 'Después de verse y repetir: 20 de 30'],
      nota: 'Es un estudio pequeño y sin grupo de comparación.',
    },
    {
      voz: 's6.0', titulo: 'Lo que pasó **con el aviso**', tono: 'bien',
      ilustracion: dibujo('ampollas-mezcladas-y-separadas', 'A la izquierda, una gaveta blanca con ampollas parecidas mezcladas. A la derecha, dos gavetas separadas, una turquesa y una amarilla, cada una con un solo tipo de ampolla.'),
      etiquetas: [e(20, 48, 'Antes', 'Casi iguales, en la misma gaveta.', 'izq', 2), e(64, 27, 'Una gaveta', 'Un solo producto.', 'der', 4), e(86, 73, 'Otra gaveta', 'De color distinto, el mismo día.', 'der', 1)],
      nota: 'A los ocho días, Jairzinho le contó a Oneida en qué quedó todo.',
    },
    {
      voz: 's6.3', titulo: 'Contestar siempre, **en seis pasos**', tono: 'bien', fuentes: [5],
      pasos: true,
      puntos: ['Agradece algo concreto', 'Protege al paciente y al producto', 'Pregunta por el proceso', 'Di quién hace qué y cuándo', 'Vuelve con la respuesta', 'Publica lo contado y lo arreglado'],
      nota: 'Cartel nuevo: «Nos contaron 6 cosas. Ya arreglamos 4. Estas 2 van en camino».',
    },
    { voz: 'f5', titulo: 'El mes de las **seis cosas**', tono: 'bien', fuentes: [3], figura: 5 },
    { voz: 'resumen', titulo: 'Cultura **de calidad**', mapa: true, nota: 'Tu reto: contesta hoy un aviso que quedó sin respuesta.' },
  ]),
  clase('La hoja de ruta, en láminas', [
    {
      voz: 'bienvenida', titulo: '«Lo necesito **en tres meses**»',
      ilustracion: dibujo('kit-y-cuchillo', 'Un químico farmacéutico con una libreta está junto a un escritorio con un computador cerrado y una torre de carpetas. Mira hacia la bodega, donde un auxiliar parte tabletas con un cuchillo de cocina.'),
      etiquetas: [e(15, 29, 'Jaider', 'Su primer día.', 'izq', 0), e(36, 38, 'El kit', '40 procedimientos: «solo cambie el logo».', 'izq', 3), e(68, 47, 'El cuchillo', 'De cocina.', 'der', 2), e(68, 26, 'Ciro', 'Parte tabletas.', 'der', 4)],
      nota: 'Doña Ofir tiene tres droguerías, una bodega y un contrato en la puerta.',
    },
    {
      voz: 's1.2', titulo: 'Tres cosas **que se confunden**', fuentes: [2, 3, 4],
      puntos: ['Tener un sistema: es obligatorio', 'Cumplir: lo comprueba la autoridad cuando visita', 'Certificarse: suele ser voluntario'],
      frase: 'ISO 9001 se puede certificar. ICH Q10, no.',
      nota: 'Antes de pagar: qué norma, quién lo expide y para qué.',
    },
    {
      voz: 's2.3', titulo: 'De 48 puntos, **tres esta semana**', tono: 'alto',
      ilustracion: dibujo('tres-arreglos-urgentes', 'Tres arreglos: una nevera con un registrador de temperatura, una caja roja con candado y un cortador de tabletas junto a una bolsa con etiqueta.'),
      etiquetas: [e(6, 35, 'La nevera', 'Nadie la miraba el fin de semana.', 'izq', 0), e(50, 58, 'Los vencidos', 'En caja con llave, lejos de los buenos.', 'izq', 2), e(81, 58, 'El cortador', 'Se acabó el cuchillo.', 'der', 4), e(93, 42, 'Las mitades', 'Con nombre y lote.', 'der', 1)],
      nota: '19 se cumplían, 17 a medias y 12 no. La pregunta fue cuál podía lastimar a alguien.',
    },
    { voz: 'f0', titulo: 'Doce meses **en Florencia**', figura: 0 },
    {
      voz: 's3.1', titulo: 'Decidir **poco y claro**', fuentes: [2, 7],
      puntos: ['Una promesa que Ciro pueda repetir', 'Quién responde por cada proceso, con nombre', 'Cuánto tiempo a la semana tendrá la gente', 'Cinco procesos y cuatro medidas'],
      nota: 'La norma pide indicadores. No pide cuarenta.',
    },
    {
      voz: 's4.1', titulo: 'Nueve que se usan, **no cuarenta**', tono: 'bien',
      compara: [
        { titulo: 'El kit', puntos: ['40 procedimientos con otro logo', 'Los firma quien no los usa', 'Fallan en la primera pregunta a Ciro'] },
        { titulo: 'Lo que hicieron', puntos: ['Nueve, escritos por quien hace el trabajo', 'Máximo dos páginas y un mes de prueba', 'De catorce vencidos al mes a dos'] },
      ],
    },
    {
      voz: 's6.4', titulo: 'La hoja de ruta, **en seis pasos**', tono: 'bien', fuentes: [2],
      pasos: true,
      puntos: ['Aclara para qué', 'Camina el proceso', 'Compara con la norma', 'Arregla lo que lastima', 'Decide poco y construye usando', 'Revísate y vuelve a empezar'],
      nota: 'La norma pide desarrollar, mantener, revisar y perfeccionar. No hay un día final.',
    },
    { voz: 'f3', titulo: 'Una pregunta **por unidad**', figura: 3 },
    { voz: 'f5', titulo: 'Del hallazgo **a la tarea**', tono: 'bien', fuentes: [2, 7], figura: 5 },
    { voz: 'resumen', titulo: 'Tu sistema, **paso a paso**', mapa: true, nota: 'Tu reto: escoge una cosa. Una. Y empieza el lunes.' },
  ]),
];
