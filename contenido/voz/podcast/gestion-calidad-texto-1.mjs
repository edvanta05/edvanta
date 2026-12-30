/**
 * Guion de audio de la unidad 1 de Gestión de Calidad Farmacéutica. Tono
 * profesional: Andrea habla de tú, con voz estable y sin exclamaciones; Laura
 * hace a los personajes. Va lámina por lámina, como el de servicio-al-cliente.
 *
 * Solo usa datos que ya están en la lectura. Una clase sin guion todavía no
 * aparece en GUIONES.
 */
import { leerExperiencia } from '../../../api/lib/experiencia.js';
import { partesDeClase } from '../../../api/lib/partes-de-clase.js';
import { CLASES } from '../../experiencias/gestion-calidad-texto-1/index.mjs';

export const VOCES = {
  andrea: { nombre: 'Andrea', id: 'qHkrJuifPpn95wK3rm2A', estabilidad: 0.6 },
  personaje: { nombre: 'Laura', id: 'Pl8gaBI339vz0ZMPYu2b', estabilidad: 0.6 },
};

const A = (texto, pausa) => ({ voz: 'andrea', texto, ...(pausa ? { pausa } : {}) });
const voz = (quien) => (texto, pausa) => ({ voz: 'personaje', quien, texto, ...(pausa ? { pausa } : {}) });
const olga = voz('Olga');

/** Por clase, en orden: [id de la parte, líneas, música que entra]. */
const GUIONES = [
  [
    ['bienvenida', [
      A('Te damos la bienvenida al curso de Gestión de Calidad Farmacéutica, de Edvanta. Soy Andrea. Empecemos con un caso.', 1.4),
      A('Laboratorio de tabletas, en Medellín. El lunes, compras recibe aluminio para blíster de otro proveedor, un poco más delgado. El miércoles, mantenimiento cambia una resistencia de la blistera y deja la temperatura de siempre. El viernes, producción pone en el turno a un operador que viene de otra línea. Y el sábado, la prueba de fuga: de veinte blísteres, tres pierden el sello. Olga, de garantía de calidad, revisa los registros de las tres áreas. Todos están en orden. [thoughtful] Nadie hizo nada mal. ¿Entonces, qué falló?', 1),
    ]],
    ['s1.0', [
      A('Definamos primero la calidad. Es el grado en que un producto cumple sus requisitos. Unos están escritos: en la especificación, en el registro sanitario, en una resolución. Otros los pone el paciente, que espera una tableta seca, entera y con la dosis que dice la caja. La guía ICH Q9 lo aclara: los requisitos no son solo los de la ley. [firm] Con esa definición, el sábado hubo tres registros en orden y un sello abierto. Los papeles cumplen. El producto, no.', 0.9),
    ]],
    ['s2.0', [
      A('Olga dibuja la semana en un tablero. Lunes, llega aluminio más delgado. Miércoles, se ajusta la blistera para el aluminio anterior. Viernes, turno con un operador nuevo, que no sabe de ninguno de los dos cambios. Sábado, fallan tres de veinte: el quince por ciento de la muestra. Cada cambio, solo, tal vez no habría pasado de un susto. Los tres juntos dejaron un sello débil.', 0.9),
    ], { pista: 'curiosa' }],
    ['s2.2', [
      A('La falla no estaba dentro de ningún área. Estaba entre ellas. La norma colombiana de manufactura, la Resolución 1160 de 2016, describe el sistema de calidad con cuatro piezas. La estructura dice quién tiene que enterarse. El procedimiento, cuándo y cómo se avisa. El proceso une la compra con el ajuste de la máquina. Y los recursos incluyen algo tan concreto como una noche de acompañamiento para el operador nuevo. [thoughtful] El formato de compra existía, y estaba bien diligenciado. Lo que faltó fue una pregunta:', 0.4),
      olga('¿A quién más le cambia el trabajo si traemos este aluminio?', 0.9),
    ]],
    ['f4', [
      A('Esa pregunta se responde con una matriz de impacto. Mira cómo se llena. Una fila por cada área a la que le cambia el trabajo. Con el aluminio, mantenimiento debe ajustar el sellado al espesor nuevo. Control de calidad verifica el espesor y programa la prueba de fuga. Garantía de calidad evalúa y aprueba el cambio. Y producción le muestra al turno cómo se ve un sello débil. Se suman la resistencia de la blistera y el operador de otra línea. Son seis avisos. Ahora lee la última columna, la del acuse. [firm] No, en las seis. Con una sola fila sin acuse, el material sigue bloqueado. La matriz está en Excel, debajo de la clase, con este ejemplo y un formato en blanco.', 0.9),
    ]],
    ['s3.0', [
      A('Hay cuatro nombres que se confunden a diario, y cada uno responde una pregunta distinta. Control de calidad: ¿este lote cumple? Encontró los tres blísteres. Las Buenas Prácticas de Manufactura: ¿se fabrica siempre igual y bajo control? Garantía de calidad: ¿está todo dispuesto para que salga bien? Aprueba el cambio e investiga la desviación. Y el sistema de gestión: ¿hacia dónde va la organización, y con qué recursos? Ahí decide la dirección. Por eso, si alguien propone resolver esto con más muestras, ya sabes qué responder. Verías más blísteres abiertos. Seguirías sin saber por qué se abren.', 0.9),
    ]],
    ['s4.0', [
      A('Esto también pasa en el mostrador. En un servicio farmacéutico se agota el amlodipino de cinco miligramos. Compras consigue el de diez, en una caja casi igual. Quien recibe lo guarda en el mismo cajón. Y quien dispensa por la tarde no estuvo cuando llegó el cambio. Otra vez, tres personas cumplidas y un enlace vacío. En Colombia, el Decreto 780 de 2016 le pide a todo servicio farmacéutico desarrollar y mantener su sistema de gestión de la calidad. Será más corto que el de una planta, pero no es opcional.', 0.9),
    ], { pista: 'calida' }],
    ['s5.0', [
      A('Vamos al procedimiento. Seis pasos para evaluar un cambio antes de usarlo. Uno: describe el cambio. Escribir «aluminio nuevo» no alcanza. Escribe de qué proveedor viene y que es más delgado que el aprobado. Eso sí se puede evaluar. Dos: lista las áreas afectadas. Tres: pregunta qué debe hacer cada una, y que responda quien hace el trabajo. Cuatro: recoge el acuse firmado. Un correo sin respuesta no es un acuse. Cinco: garantía de calidad decide, con la matriz completa. Y seis: comprueba el primer uso, con una prueba definida antes de empezar. Esta regla obliga a varias áreas. Por eso la tiene que respaldar la alta dirección.', 0.9),
    ]],
    ['resumen', [
      A('¿Qué hizo Olga? No sancionó a nadie. Retuvo el lote, abrió una desviación y cambió una regla: ningún material de empaque entra a la línea sin que mantenimiento y producción firmen que lo conocen. En el siguiente montaje, la prueba de fuga salió limpia. Quédate con esto: la calidad es cumplir requisitos, un sistema une las áreas, y su punto débil suele ser el paso de una a otra.', 0.6),
      A('Tu tarea: escoge un cambio reciente en tu trabajo, llena la matriz y cuenta cuántos acuses faltan. Nos vemos en la próxima clase.', 0.6),
    ]],
  ],
];

/** Huella del texto escrito con el que se revisó cada guion. */
const LECTURAS = ['0bb2e069c12bb980'];

export const PODCAST = Object.fromEntries(GUIONES.map((partes, i) => {
  const { titulo, unidad: _u, ...exp } = CLASES[i];
  const ids = partesDeClase(leerExperiencia(exp)).map((p) => p.id);
  const inicios = partes.map(([id]) => ids.indexOf(id));
  return [titulo, {
    lectura: LECTURAS[i],
    partes: partes.map(([id, lineas, musica], j) => {
      const cubre = ids.slice(inicios[j] + 1, inicios[j + 1] ?? ids.length);
      return { id, ...(cubre.length ? { cubre } : {}), lineas, ...(j ? musica : { pista: 'calida', cortina: 1 }) };
    }),
  }];
}));
