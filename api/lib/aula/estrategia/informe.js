/** El informe de Estrategia en Excel: cifras y listas, sin datos de personas. */
import { libro } from '../../xlsx.js';
import { clientes } from './clientes.js';
import { tableroDeCampanas } from './campanas.js';
import { rendimientoDeCorreos } from './correos.js';
import { cursos } from './cursos.js';
import { calcularAcciones } from './acciones.js';
import { pronostico } from './ventas.js';

const p = (v) => ({ v: v ?? null, formato: 'porcentaje' });

export async function informeExcel(db, { dias = 90, now = new Date() } = {}) {
  const [ac, pr, cs, cl, ca, co] = [await calcularAcciones(db, { now }), await pronostico(db, { now }), await cursos(db, { dias, now }), await clientes(db, { now }), await tableroDeCampanas(db, { dias, now }), await rendimientoDeCorreos(db, { dias, now })];
  return libro([
    { nombre: 'Qué hacer', columnas: [{ titulo: 'Recomendación', ancho: 54 }, { titulo: 'Por qué', ancho: 60 }, { titulo: 'De dónde sale', ancho: 60 }, { titulo: 'Valor estimado', ancho: 16, formato: 'pesos' }, { titulo: 'Cómo se calcula', ancho: 70 }],
      filas: ac.map((a) => [a.titulo, a.detalle, a.evidencia, a.valor, a.comoSeCalcula]) },
    { nombre: 'Pronóstico', columnas: [{ titulo: 'Mes', ancho: 12 }, { titulo: 'Bajo (10 %)', ancho: 16, formato: 'pesos' }, { titulo: 'Más probable', ancho: 16, formato: 'pesos' }, { titulo: 'Alto (90 %)', ancho: 16, formato: 'pesos' }],
      filas: pr.listo ? pr.meses.map((m) => [m.mes, m.min, m.medio, m.max]) : [['Aún no hay ventas suficientes para pronosticar.']] },
    { nombre: 'Cursos', fijas: 1, columnas: [{ titulo: 'Curso', ancho: 52 }, { titulo: 'Precio', ancho: 12, formato: 'pesos' }, { titulo: 'Visitas', ancho: 10, formato: 'entero' }, { titulo: 'Inscritos', ancho: 10, formato: 'entero' }, { titulo: 'Empezaron', ancho: 11, formato: 'entero' }, { titulo: 'Terminaron', ancho: 11, formato: 'entero' }, { titulo: 'Pagaron', ancho: 10, formato: 'entero' }, { titulo: 'Conversión', ancho: 12 }, { titulo: 'Desde', ancho: 9 }, { titulo: 'Hasta', ancho: 9 }, { titulo: 'Ingresos', ancho: 14, formato: 'pesos' }, { titulo: 'Paso por mejorar', ancho: 40 }],
      filas: cs.items.map((c) => [c.titulo, c.precio, c.visitas, c.inscritos, c.empezaron, c.terminaron, c.pagaron, p(c.conversion?.tasa), p(c.conversion?.min), p(c.conversion?.max), c.ingresos, c.fuga?.nombre || null]) },
    { nombre: 'Grupos de clientes', columnas: [{ titulo: 'Grupo', ancho: 24 }, { titulo: 'Regla', ancho: 54 }, { titulo: 'Personas', ancho: 11, formato: 'entero' }, { titulo: 'Valor', ancho: 16, formato: 'pesos' }, { titulo: 'Parte del total', ancho: 14 }, { titulo: 'Qué hacer', ancho: 80 }],
      filas: cl.grupos.map((g) => [g.nombre, g.regla, g.personas, g.valor, p(g.parte), g.que]) },
    { nombre: 'Campañas', fijas: 1, columnas: [{ titulo: 'Campaña', ancho: 40 }, { titulo: 'Clave', ancho: 28 }, { titulo: 'Estado', ancho: 12 }, { titulo: 'Inversión', ancho: 14, formato: 'pesos' }, { titulo: 'Visitas', ancho: 10, formato: 'entero' }, { titulo: 'Con acción', ancho: 11, formato: 'entero' }, { titulo: 'Ventas (último toque)', ancho: 20, formato: 'decimal' }, { titulo: 'Valor (último toque)', ancho: 20, formato: 'pesos' }, { titulo: 'Ventas (primer toque)', ancho: 20, formato: 'decimal' }, { titulo: 'Valor (primer toque)', ancho: 20, formato: 'pesos' }],
      filas: ca.items.map((c) => [c.nombre, c.clave, c.estado, c.inversion, c.visitas, c.acciones, c.ventas.ultimo.ventas, c.ventas.ultimo.valor, c.ventas.primero.ventas, c.ventas.primero.valor]) },
    { nombre: 'Correos', columnas: [{ titulo: 'Correo', ancho: 52 }, { titulo: 'Enviados', ancho: 11, formato: 'entero' }, { titulo: 'Clics', ancho: 10, formato: 'entero' }, { titulo: 'Rebotes', ancho: 10, formato: 'entero' }, { titulo: 'Ventas en 7 días', ancho: 16, formato: 'entero' }, { titulo: 'Valor', ancho: 14, formato: 'pesos' }],
      filas: co.items.map((c) => [c.nombre, c.enviados, c.clics, c.rebotes, c.ventas, c.valor]) },
    { nombre: 'Cómo leerlo', columnas: [{ titulo: 'Nota', ancho: 120 }],
      filas: [[`Periodo: últimos ${dias} días. Generado el ${now.toISOString().slice(0, 10)}.`], ['Conversión: parte de los inscritos del periodo que pagó. «Desde» y «Hasta» son el intervalo del 95 %: con pocos casos es ancho y no conviene decidir solo con él.'],
        ['Las ventas de una campaña salen de las visitas unidas a la persona que compró; quien no aceptó la analítica no se puede unir.'], ['Las ventas de un correo son compras en los 7 días siguientes: no todas ocurrieron por el correo.'], ['El valor estimado de cada recomendación es un cálculo con tasas pasadas, no una promesa.']] },
  ]);
}
