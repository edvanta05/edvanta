/**
 * Láminas de la unidad 1 de Gestión de Calidad: cada clase en 9 hojas que se
 * pasan como diapositivas, siguen el audio y arman el video
 * (docs/PLANTILLA-CLASE.md, «Láminas ilustradas»).
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA y sin texto: las etiquetas van aquí, en % desde la esquina
 * superior izquierda. Una clase sin láminas todavía queda en `null`.
 */
const MEDIDAS = {
  'tres-areas-sin-puente': [1200, 474],
  'sello-bueno-y-sello-abierto': [1200, 371],
  'dos-concentraciones-un-cajon': [1066, 1000],
};
const dibujo = (nombre, alt) => ({ src: `/img/clases/laminas/${nombre}.webp`, ancho: MEDIDAS[nombre][0], alto: MEDIDAS[nombre][1], alt });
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
  // Clases 2 a 6: pendientes.
  null, null, null, null, null,
];
