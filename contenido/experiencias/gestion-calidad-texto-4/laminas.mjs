/**
 * Láminas de la unidad 4 de Gestión de Calidad: cada clase en 10 hojas que se
 * pasan como diapositivas, siguen el audio y arman el video
 * (docs/PLANTILLA-CLASE.md, «Láminas ilustradas»).
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA y sin texto: las etiquetas van aquí, en % desde la esquina
 * superior izquierda.
 */
const MEDIDAS = {
  'lote-quieto': [1200, 874],
  'recorrido-con-esperas': [1200, 340],
  'dos-frascos-parecidos': [1200, 951],
  'relevo-entre-areas': [1200, 509],
  'mapa-en-la-pared': [1200, 808],
  'ficha-en-la-planta': [1200, 714],
  'registrador-sin-descargar': [1200, 766],
  'lo-que-no-se-miro': [1200, 519],
  'quejas-en-la-mesa': [1200, 793],
  'blister-firme-y-delgado': [1200, 552],
  'torre-de-laminas': [1200, 799],
  'monton-y-una-hoja': [1200, 584],
  'mesa-de-rionegro': [1200, 592],
  'punzon-limpio-y-reposado': [1200, 584],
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
  clase('Procesos y datos, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Todos cumplieron y **llegó tarde**',
      ilustracion: dibujo('lote-quieto', 'Una planeadora habla por teléfono frente a un calendario. Al otro lado, un tambor de granulado cerrado espera sobre una estiba, junto a un reloj de arena, mientras una tableteadora trabaja en otro producto.'),
      etiquetas: [e(20, 32, 'Eliana', 'Llama a cada área y todas cumplieron.', 'izq', 0), e(28, 56, '26 días', 'Del pesaje a la liberación.', 'izq', 3), e(68, 55, 'El lote', 'Quieto, sin que nadie lo cuente.', 'der', 2), e(86, 32, 'La máquina', 'Ocupada con otro producto.', 'der', 4)],
      nota: 'Ningún área lo tuvo más de dos días. ¿Dónde estuvo?',
    },
    {
      voz: 's1.1', titulo: 'Nueve días de trabajo, **diecisiete de espera**', tono: 'alto',
      ilustracion: dibujo('recorrido-con-esperas', 'Cinco equipos en fila: granulador, tableteadora, recubridora, empacadora y laboratorio. Entre uno y otro hay un tambor que espera. El que está antes de la tableteadora es más grande y rojo.'),
      etiquetas: [e(8, 30, 'Granulación', 'Un día.', 'izq', 4), e(20, 65, 'Espera: 5 días', 'La más larga.', 'izq', 2), e(32, 40, 'Compresión', 'Un día.', 'der', 0), e(92, 60, 'Laboratorio', 'Esperó 4 días en el estante.', 'der', 3)],
      nota: 'El lote pasó casi dos terceras partes de su vida entre un área y otra.',
    },
    { voz: 'f1', titulo: 'Dónde **esperó** el lote', tono: 'alerta', figura: 1 },
    {
      voz: 's2.0', titulo: 'Qué es **un proceso**', fuentes: [1],
      puntos: ['¿Qué recibe?', '¿Qué entrega?', '¿Quién lo está esperando?'],
      frase: 'Si contestas las tres, tienes un proceso.',
      nota: 'No es un equipo, ni un área, ni un papel.',
    },
    {
      voz: 's3.0', titulo: 'Lo que obliga y **lo que recomienda**', tono: 'alerta', fuentes: [2, 3, 4, 5],
      neutra: true,
      compara: [
        { titulo: 'En Colombia obliga', puntos: ['Resolución 1160: procesos de fabricación definidos y revisados', 'Resolución 1403: sistema de calidad basado en procesos'] },
        { titulo: 'Fuera de la ley, recomienda', puntos: ['ICH Q10: identificar procesos y sus conexiones', 'ISO 9001: obliga solo a quien decide adoptarla'] },
      ],
      nota: 'Cuando alguien diga «eso lo exige la norma», pide el nombre de la norma.',
    },
    {
      voz: 's4.0', titulo: 'De la impresión **al dato**',
      compara: [
        { titulo: 'Impresión', puntos: ['«Los lotes se demoran mucho»', 'Cinco excusas', 'Se discute si hay problema'] },
        { titulo: 'Dato', puntos: ['«El granulado esperó cinco días»', 'Una pregunta concreta', 'Se discute qué hacer'] },
      ],
    },
    {
      voz: 'i2', titulo: 'Un dato suelto **también engaña**', fuentes: [6],
      imagen: foto('tabletas-con-defectos-y-sin-defectos'),
      puntos: ['Son fotos de un estudio: 640 imágenes', 'La mitad tiene defectos, porque así las reunieron', 'De las 320 defectuosas, 228 se hicieron a mano'],
      nota: 'Pregunta siempre: ¿sobre cuántos?, ¿cómo se escogieron?',
    },
    {
      voz: 's5.2', titulo: 'Seguir un lote, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Escoge un lote y su registro', 'Anota cuándo entró y cuándo salió', 'Separa el trabajo de la espera', 'Busca la espera más larga', 'Revisa si se repite', 'Lleva la entrega a quien decide'],
      nota: 'En ocho de diez lotes, la causa era la programación. No faltaba una máquina.',
    },
    { voz: 'f4', titulo: 'La hoja **de Eliana**', tono: 'bien', fuentes: [3], figura: 4 },
    { voz: 'resumen', titulo: 'Procesos **y datos**', mapa: true, nota: 'Tu reto: toma el registro de un lote y suma cuántos días estuvo quieto.' },
  ]),
  clase('Entradas, salidas, entregas y dueños, en láminas', [
    {
      voz: 'bienvenida', titulo: 'El frasco que **casi se aplica**', fuentes: [1],
      ilustracion: dibujo('dos-frascos-parecidos', 'Una enfermera saca un frasco de una bolsa transparente y lo mira de cerca con preocupación. En la mesa hay dos frascos casi iguales, de tapa amarilla.'),
      etiquetas: [e(30, 22, 'Nayibe', 'Lee la etiqueta dos veces.', 'izq', 0), e(41, 78, 'La bolsa', 'La armó la farmacia.', 'izq', 4), e(51, 31, 'El frasco', 'No es el que se formuló.', 'der', 2), e(62, 80, 'Casi iguales', 'Misma tapa, mismo tono de letra.', 'der', 1)],
      nota: 'Uno va por la vena. El otro, nunca.',
    },
    {
      voz: 'i1', titulo: 'Búscalos **de un vistazo**', tono: 'alerta', fuentes: [3],
      imagen: foto('ampollas-con-etiquetas-parecidas'),
      puntos: ['A la derecha hay dos frascos de tapa amarilla', 'Uno es penicilina benzatínica', 'El otro es ceftriaxona'],
      nota: 'Eso mismo intentó hacer el auxiliar que armó la bolsa.',
    },
    { voz: 'f0', titulo: 'Las puertas **que cruzó el frasco**', tono: 'alto', figura: 0 },
    {
      voz: 's2.1', titulo: 'Una entrada **que permite decir que no**', fuentes: [4],
      compara: [
        { titulo: 'Entrada pobre', puntos: ['«Medicamentos»'] },
        { titulo: 'Entrada que sirve', puntos: ['Recibidos, identificados y en su lugar', 'Con aviso si cambió el laboratorio o la presentación'] },
      ],
      nota: 'La información también es una entrada. En Cúcuta, el frasco estaba perfecto: faltó un aviso.',
    },
    {
      voz: 's3.1', titulo: 'La salida **se pregunta**', fuentes: [4],
      puntos: ['«Bolsas» es la respuesta rápida', 'La útil: medicamento correcto, dosis formulada, rotulado, a tiempo', 'Quien recibe sabe qué le complica el turno'],
      frase: 'La salida de un proceso es la entrada del siguiente.',
    },
    {
      voz: 's4.0', titulo: 'Se cae **en la entrega**', tono: 'alerta', fuentes: [6],
      ilustracion: dibujo('relevo-entre-areas', 'Cuatro personas de un servicio farmacéutico se pasan una caja azul de mano en mano. Entre la primera y la segunda, una nota de papel cae al piso sin que nadie la vea.'),
      etiquetas: [e(11, 15, 'Compras', 'Sabía del cambio de frasco.', 'izq', 0), e(24, 76, 'El aviso', 'Se quedó en el piso.', 'izq', 2), e(66, 18, 'Almacenamiento', 'Guarda donde cabe.', 'der', 1), e(91, 15, 'Enfermería', 'La última revisión.', 'der', 3)],
      nota: 'Acuerda tres cosas: qué se avisa, a qué hora y cómo se devuelve.',
    },
    {
      voz: 's5.1', titulo: 'El dueño es **un nombre**', fuentes: [7],
      puntos: ['Es una persona, no un comité ni un área', 'Responde por el resultado completo', 'Puede cambiar algo sin pedir permiso para todo'],
      frase: 'Si no puede cambiar nada, tiene una carga, no un proceso.',
    },
    {
      voz: 's5.3', titulo: 'Acordar una entrega, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Dibuja la ruta', 'Escribe qué llega y en qué condición', 'Pregúntale a quien recibe', 'Acuerda tres cosas por entrega', 'Nombra a una persona dueña', 'Mide y corrige la entrega'],
      nota: 'Una devolución registrada no es una acusación: así se entera el proceso de atrás.',
    },
    { voz: 'f5', titulo: 'Los acuerdos **de Cúcuta**', tono: 'bien', fuentes: [4], figura: 5 },
    { voz: 'resumen', titulo: 'Cuatro piezas **de un proceso**', mapa: true, nota: 'Tu reto: pregúntale a quien recibe tu trabajo qué le complica el turno.' },
  ]),
  clase('Mapa y caracterización, en láminas', [
    {
      voz: 'bienvenida', titulo: 'La flecha **que faltaba**',
      ilustracion: dibujo('mapa-en-la-pared', 'Dos colegas arman un mapa de procesos con papelitos de colores en un tablero. Una pone un papelito y el otro dibuja una flecha roja que regresa.'),
      etiquetas: [e(14, 32, 'Bibiana', 'Su lámina era un organigrama bonito.', 'izq', 4), e(27, 29, 'La ruta', 'Compras, granulación, compresión…', 'izq', 0), e(48, 45, 'El regreso', 'Por dónde vuelve lo que falla.', 'der', 2), e(86, 28, 'Eduin', '«Yo llamo por teléfono».', 'der', 3)],
      nota: 'Una visitante preguntó: si el granulado sale húmedo, ¿por dónde vuelve?',
    },
    {
      voz: 's1.1', titulo: 'Un organigrama **no es un mapa**', fuentes: [1, 2, 3, 4],
      neutra: true,
      compara: [
        { titulo: 'Organigrama', puntos: ['Quién le reporta a quién', 'Gerencia en lo alto', 'Nada regresa'] },
        { titulo: 'Mapa de procesos', puntos: ['Por dónde camina el producto', 'Paciente en un extremo', 'Muestra qué pasa cuando algo falla'] },
      ],
      nota: 'La prueba: señala un producto rechazado y sigue el dibujo.',
    },
    { voz: 'f0', titulo: 'El mapa, **en una página**', figura: 0 },
    { voz: 'f1', titulo: '¿**Proceso** o actividad?', figura: 1 },
    {
      voz: 's4.1', titulo: 'La ficha, **casilla por casilla**', fuentes: [2],
      puntos: ['Objetivo y límites: para qué existe, qué lo abre y qué lo cierra', 'Entradas y salidas, cada una con una condición que se mide', 'Actividades y controles: qué, cada cuánto y qué hacer', 'Riesgos, dos o tres indicadores y registros', 'Dueño, con lo que puede decidir'],
      nota: 'Una actividad sí la exige la 1160: verificar el despeje y registrarlo.',
    },
    { voz: 'f3', titulo: 'Tres frases vagas, **arregladas**', tono: 'bien', figura: 3 },
    {
      voz: 's5.0', titulo: 'La ficha **se lee en la planta**',
      ilustracion: dibujo('ficha-en-la-planta', 'Una profesional lee una hoja junto a una tableteadora mientras un operario llena la tolva. Al lado, en una mesa, hay una libreta abierta y una fila de punzones.'),
      etiquetas: [e(24, 48, 'La ficha', 'Leída en voz alta, línea por línea.', 'izq', 4), e(43, 14, 'La tolva', 'Se llenaba sin el resultado escrito.', 'izq', 2), e(82, 72, 'La libreta', 'Qué punzones dan problemas.', 'der', 1)],
      nota: 'La primera diferencia era un riesgo. La segunda era oro.',
    },
    {
      voz: 's5.2', titulo: 'Del mapa a la ficha, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Pon los extremos', 'Traza la ruta del producto', 'Dibuja los regresos', 'Escoge un proceso y llena su ficha', 'Escribe quién decide', 'Léela en la planta y corrígela'],
      nota: 'Si cambia un equipo, una condición o un dueño, cambia la ficha.',
    },
    { voz: 'f5', titulo: 'La visita **del miércoles**', tono: 'bien', fuentes: [2], figura: 5 },
    { voz: 'resumen', titulo: 'Del dibujo **a la ficha**', mapa: true, nota: 'Tu reto: busca en el mapa de tu empresa por dónde vuelve un producto rechazado.' },
  ]),
  clase('Diseñar un indicador, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Un trimestre **perfecto**',
      ilustracion: dibujo('registrador-sin-descargar', 'Una conductora deja un registrador de temperatura sobre la mesa. El director técnico mira un tablero con un gran círculo verde. Al lado, un furgón refrigerado y una nevera azul.'),
      etiquetas: [e(14, 42, 'El furgón', '1.200 despachos refrigerados.', 'izq', 4), e(44, 26, 'Lizeth', '«Este casi nunca lo descargamos».', 'izq', 0), e(84, 24, 'La cartelera', 'Cero excursiones, con bono.', 'der', 2), e(65, 22, 'Rómulo', '¿De cuántos sabe la temperatura?', 'der', 3)],
    },
    {
      voz: 's1.0', titulo: 'Lo que **no se miró**', tono: 'alto', fuentes: [2],
      ilustracion: dibujo('lo-que-no-se-miro', 'Una linterna ilumina un grupo de neveras de colores, cada una con su registrador encendido. Al lado, otro grupo de neveras grises queda en la sombra, cubierto por una tela.'),
      etiquetas: [e(33, 30, '780 con registro', 'Cero excursiones en estos.', 'izq', 4), e(80, 55, '420 sin nada', 'El 35 % del trimestre.', 'der', 2)],
      nota: 'La verdad estaba entre 0 y 35 %. El indicador en verde no permitía saberlo.',
    },
    {
      voz: 's2.2', titulo: 'Tres clases **de indicador**', fuentes: [1, 4],
      puntos: ['Estructura: ¿cuántos furgones tienen registrador calibrado?', 'Proceso: ¿cuántos despachos tienen la temperatura descargada?', 'Resultado: ¿cuántos llegaron fuera de rango?'],
      frase: 'Si ningún resultado cambiaría lo que haces, no lo midas.',
    },
    {
      voz: 's3.0', titulo: 'La fórmula son **tres decisiones**', fuentes: [1],
      puntos: ['Qué cuentas: más de diez minutos por fuera de 2 a 8 °C', 'Sobre cuántos: los despachos que sí tienen registro', 'Qué se deja por fuera: con motivo y con cantidad'],
      nota: 'La prueba: dos personas, los mismos registros, el mismo número.',
    },
    {
      voz: 'i2', titulo: '¿Cuánto anotas **en la segunda**?', tono: 'alerta', fuentes: [5],
      imagen: foto('placas-de-sedimentacion-contable-e-incontable'),
      puntos: ['En la A se cuentan las colonias', 'En la B crecieron hasta cubrirlo todo', 'Hay que decidir la regla antes y escribirla'],
      nota: 'Las placas son de una sala de anatomía, no de una planta de medicamentos.',
    },
    {
      voz: 's4.1', titulo: 'Dos caminos **al cero**', tono: 'alto', fuentes: [6],
      compara: [
        { titulo: 'El fácil', puntos: ['Nadie cuenta las excursiones', 'Es mucho más barato', 'El bono lo premia'] },
        { titulo: 'El bueno', puntos: ['Las excursiones no ocurren', 'La meta sale de la línea de base', 'Hay alerta y quien responda'] },
      ],
      nota: 'Una meta mal puesta premia esconder.',
    },
    {
      voz: 's5.0', titulo: 'Quien mide y **quien decide**', fuentes: [1],
      neutra: true,
      compara: [
        { titulo: 'Quien mide', puntos: ['Descarga, calcula y publica', 'En Neiva: una auxiliar de calidad'] },
        { titulo: 'Quien decide', puntos: ['Mira el resultado y actúa', 'En Neiva: Rómulo cambia rutas y saca furgones'] },
      ],
      nota: 'Separarlos protege a los dos.',
    },
    {
      voz: 's6.3', titulo: 'Diseñar un indicador, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Escribe la pregunta', 'Define qué cuentas', 'Define sobre cuántos', 'Prueba con dos personas', 'Pon la meta y la alerta', 'Ponle un compañero'],
      nota: 'Un indicador vigila la temperatura. El otro, que nadie apague la luz.',
    },
    { voz: 'f4', titulo: 'El número subió **porque ahora se mira**', tono: 'bien', fuentes: [2], figura: 4 },
    { voz: 'resumen', titulo: 'La ficha **de un indicador**', mapa: true, nota: 'Tu reto: busca un indicador que nunca cambia y pregunta sobre cuántos se calcula.' },
  ]),
  clase('Métricas de calidad, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Quince quejas **más**',
      ilustracion: dibujo('quejas-en-la-mesa', 'Un gerente sonríe con una gráfica que baja en la mano. Frente a él, una coordinadora preocupada señala una bandeja con tabletas rosadas partidas, junto a un montón de cartas.'),
      etiquetas: [e(20, 16, 'Danilo', 'El total bajó. Respira.', 'izq', 4), e(40, 52, 'La hoja', 'Quejas por millón de unidades.', 'izq', 0), e(74, 20, 'Hilda', '«Falta mirar una cosa».', 'der', 3), e(52, 80, 'La bandeja', 'Una tableta masticable para niños.', 'der', 2)],
    },
    {
      voz: 's1.0', titulo: 'No hay **número mágico**', fuentes: [2, 3, 6],
      puntos: ['La 1160 pide investigar las desviaciones importantes', 'ICH Q10 nombra quejas, desviaciones, CAPA y cambios', 'Ninguno de los dos fija un valor «bueno»'],
      frase: 'Una cifra es una señal para mirar de cerca, no una sentencia.',
    },
    {
      voz: 's2.1', titulo: 'Tres rechazos **en ciento veinte**', tono: 'alerta', fuentes: [7],
      puntos: ['¿Qué se cuenta? Rechazo total o parcial', '¿Cuándo? El de diciembre rechazado en enero', '¿Dónde están? Tres del mismo producto son un mensaje'],
      frase: 'Rechazar un lote malo es el sistema funcionando.',
      nota: 'Por eso nunca se premia a nadie por rechazar menos.',
    },
    { voz: 'f0', titulo: 'El total baja y **uno se dispara**', tono: 'alto', figura: 0 },
    {
      voz: 'i2', titulo: 'Qué está contando **cada queja**', fuentes: [2, 8, 9],
      imagen: foto('cajas-iguales-con-distinto-volumen'),
      puntos: ['Del producto: una tableta rota, un color raro', 'De cómo se presenta: dos cajas casi iguales', '¿Es tuyo? Puede ser una falsificación'],
      nota: 'La caja de la foto confundía. El medicamento estaba perfecto.',
    },
    {
      voz: 's5.3', titulo: 'Cerrado a tiempo, **sin resolver**', tono: 'alto', fuentes: [3],
      ilustracion: dibujo('blister-firme-y-delgado', 'A la izquierda, un blíster firme con tabletas rosadas y una tableta entera. A la derecha, un blíster delgado y doblado, con una tableta partida bajo una lupa.'),
      etiquetas: [e(12, 50, 'Blíster de antes', 'Firme.', 'izq', 4), e(37, 68, 'Llega entera', 'La dosis completa.', 'izq', 0), e(88, 20, 'Blíster nuevo', 'Más delgado, desde mitad de año.', 'der', 1), e(72, 68, 'Llega partida', 'Nueve de las once quejas.', 'der', 2)],
      nota: 'El papel estaba cerrado. El problema, abierto.',
    },
    { voz: 'f4', titulo: 'La tabla **de Hilda**', tono: 'bien', fuentes: [2], figura: 4 },
    {
      voz: 's6.1', titulo: 'Compárate **contigo**', fuentes: [1, 7],
      compara: [
        { titulo: 'Trampa', puntos: ['«Otra planta tiene el 1 %»', 'Un inyectable difícil contra un jarabe', 'Pagar por tener pocas desviaciones'] },
        { titulo: 'Lectura útil', puntos: ['Contigo, hace un año', 'Producto por producto', 'Premiar que se avise'] },
      ],
      nota: 'Si pagas por pocas desviaciones, tendrás pocas desviaciones escritas.',
    },
    {
      voz: 's6.3', titulo: 'Leer una métrica, **en seis pasos**', tono: 'bien',
      pasos: true,
      puntos: ['Ponla sobre su total', 'Fija las reglas', 'Separa por producto', 'Lee cada caso', 'Pregunta si el arreglo sirvió', 'Informa con la duda incluida'],
      nota: 'Una columna nueva en el informe: «producto que más se movió».',
    },
    { voz: 'resumen', titulo: 'Leer **una métrica**', mapa: true, nota: 'Tu reto: separa por producto el último total que te tranquilizó.' },
  ]),
  clase('Revisión por la dirección, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Ochenta y cuatro **láminas**',
      ilustracion: dibujo('torre-de-laminas', 'Una directora de calidad cansada está de pie junto a una torre de láminas más alta que ella. Al otro lado, un gerente aburrido apoya la cara en la mano. Entre los dos hay una silla vacía con una bata colgada.'),
      etiquetas: [e(12, 20, 'Ludivia', 'Dirige calidad en Sincelejo.', 'izq', 0), e(21, 60, 'La lámina 71', 'Falta una persona en el laboratorio.', 'izq', 2), e(50, 58, 'La silla vacía', 'Ya faltaba el año pasado.', 'der', 1), e(82, 36, 'Samir', '«Muy completo».', 'der', 3)],
      nota: 'El acta: «La gerencia quedó enterada».',
    },
    {
      voz: 's1.1', titulo: 'La hace **la dirección**', fuentes: [1, 2],
      puntos: ['ICH Q10 le pide revisar el sistema, no recibir un informe', 'La 1160 le pide asegurar recursos y evaluar la autoinspección', 'Calidad prepara, presenta y propone'],
      nota: 'La 1160 no nombra esta reunión. Sí trae las obligaciones que ayuda a cumplir.',
    },
    {
      voz: 's2.0', titulo: 'Qué **llevar**', fuentes: [1],
      puntos: ['Qué pasó con lo que decidimos la vez pasada', 'Cómo va el sistema, con su tendencia', 'Qué cambió afuera: normas, proveedores, tecnología', 'Lo aprendido de los productos, no las cincuenta gráficas'],
      frase: 'La primera es la que casi siempre se olvida.',
    },
    {
      voz: 's3.0', titulo: 'Qué dice **la ISO en su 9.3**', tono: 'alerta', fuentes: [3, 4, 5],
      puntos: ['Tiene tres partes: generalidades, entradas y resultados', 'A intervalos planificados, con evidencia escrita', 'La misma reunión puede atender ISO y Q10'],
      nota: 'La norma se compra y no la hemos leído completa. Consulta la vigente.',
    },
    {
      voz: 's4.1', titulo: 'De un montón **a una hoja**',
      ilustracion: dibujo('monton-y-una-hoja', 'A la izquierda, un montón enorme de papeles grises. A la derecha, una sola hoja en una tabla con tres dibujos: una persona del laboratorio, un camión y unos frascos. Una mano firma.'),
      etiquetas: [e(20, 45, '84 láminas', 'Menos de minuto y medio cada una.', 'izq', 3), e(68, 46, 'Contratar', 'Un analista.', 'der', 4), e(76, 46, 'Enviar afuera', 'Parte de los análisis.', 'der', 1), e(84, 46, 'Fabricar menos', 'La tercera opción.', 'der', 2)],
      nota: 'Cuatro frases: qué pasa, qué riesgo trae, qué opciones hay y qué propongo.',
    },
    {
      voz: 's5.0', titulo: 'Una decisión **completa**', fuentes: [1],
      puntos: ['Qué: contratar un analista', 'Quién: gerencia administrativa', 'Cuándo: antes del 30 de marzo', 'Con qué: el rubro aprobado ese día', 'Cómo sabremos: liberar en diez días o menos, medido en julio'],
      nota: 'Decir que no también es una decisión, y también se escribe.',
    },
    { voz: 'f5', titulo: 'De la lámina 71 **a una firma**', tono: 'bien', fuentes: [1, 2], figura: 5 },
    {
      voz: 'f2', titulo: 'Preparar y cerrar, **en seis pasos**', tono: 'bien', fuentes: [1, 7],
      pasos: true,
      puntos: ['Reúne los datos', 'Haz una hoja por tema', 'Abre con lo pendiente', 'Escribe decisiones completas', 'Cuéntaselo a la gente', 'Sigue y verifica'],
      nota: 'La OMS recomienda hacerla por lo menos una vez al año.',
    },
    { voz: 'f3', titulo: '¿Va para la reunión **o sube hoy**?', tono: 'alto', figura: 3 },
    { voz: 'resumen', titulo: 'Revisión **por la dirección**', mapa: true, nota: 'Tu reto: busca la última acta y cuenta cuántas decisiones tienen responsable y fecha.' },
  ]),
  clase('La revisión de Rionegro, en láminas', [
    {
      voz: 'bienvenida', titulo: 'La noticia que **quería dar**',
      ilustracion: dibujo('mesa-de-rionegro', 'Cuatro personas en una mesa: un gerente sonriente con un cohete de juguete, una directora técnica que le entrega una hoja, una jefa de producción y un encargado de mantenimiento con una bandeja de tabletas.'),
      etiquetas: [e(17, 15, 'Jeison', 'Quiere anunciar un lanzamiento.', 'izq', 4), e(42, 18, 'Delcy', '«Una acción del año pasado no se hizo».', 'izq', 2), e(63, 18, 'Neida', 'Producción.', 'der', 0), e(84, 18, 'Edwin', 'Mantenimiento.', 'der', 1)],
    },
    {
      voz: 's1.1', titulo: 'Tres de cuatro, **y la que faltó**', tono: 'alerta', fuentes: [2, 3],
      puntos: ['«Llevar un registro de limpieza y uso de los punzones»', 'No tenía responsable ni fecha', 'Mantenimiento creyó que era de producción, y al revés'],
      frase: 'Una acción sin dueño es un deseo con número de acta.',
    },
    { voz: 'f0', titulo: 'Tres señales **que se mueven juntas**', tono: 'alto', fuentes: [4], figura: 0 },
    { voz: 'f1', titulo: 'La hipótesis **que las unió**', tono: 'alerta', figura: 1 },
    {
      voz: 's4.2', titulo: 'Cinco lotes con **la misma marca**', fuentes: [1],
      ilustracion: dibujo('punzon-limpio-y-reposado', 'A la izquierda, un punzón junto a un paño, con polvo pegado en la cara, y una tableta picada. A la derecha, el mismo punzón junto a un reloj de arena, con la cara limpia, y una tableta lisa.'),
      etiquetas: [e(17, 72, 'Recién limpio', 'Menos de una hora.', 'izq', 2), e(36, 80, 'Cuatro de 24', 'Lotes con marcas.', 'izq', 1), e(80, 35, 'Con más tiempo', 'Una hora o más.', 'der', 4), e(90, 78, 'Uno de 296', 'Lotes con marcas.', 'der', 0)],
      nota: 'Un estudio de laboratorio vio algo parecido, con otra prensa y otros polvos.',
    },
    {
      voz: 's4.3', titulo: 'Tres columnas **en el tablero**',
      puntos: ['Hecho: cinco lotes rechazados por la misma causa visible', 'Hipótesis: influye el tiempo entre limpiar y usar', 'Lo que falta: probarlo con un ensayo'],
      nota: 'Esos 24 lotes también se parecen en otra cosa: casi todos fueron urgentes.',
    },
    {
      voz: 's5.1', titulo: 'La decisión **difícil**', tono: 'alto', fuentes: [3, 6],
      neutra: true,
      compara: [
        { titulo: 'Lanzar en marzo', puntos: ['Hay un contrato firmado', 'Más carga para la misma gente', 'El próximo problema lo descubriría un paciente'] },
        { titulo: 'Mover a junio', puntos: ['Primero se refuerza el equipo', 'Cuesta tres meses de ventas', 'Quedó en el acta, con su nombre'] },
      ],
      nota: 'También se rechazó un bono por cerrar rápido: empuja a mejorar el número.',
    },
    {
      voz: 's6.0', titulo: 'La revisión, **en seis pasos**', tono: 'bien', fuentes: [3],
      pasos: true,
      puntos: ['Revisa lo que quedó debiendo', 'Lee los indicadores juntos', 'Separa hecho, hipótesis y duda', 'Compara los caminos', 'Decide y firma', 'Vuelve en la fecha'],
      nota: 'El acta completa, de dos páginas, está en la clase.',
    },
    { voz: 'f5', titulo: 'Lo que pasó **en julio**', tono: 'bien', fuentes: [3], figura: 5 },
    { voz: 'resumen', titulo: 'La revisión **de Rionegro**', mapa: true, nota: 'Tu reto: lee dos indicadores de tu área juntos y busca si cuentan el mismo problema.' },
  ]),
];
