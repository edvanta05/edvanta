/**
 * Los cursos como productos: de la ficha a la inscripción, y de ahí a
 * empezar, terminar y pagar el certificado. Sigue a las mismas personas:
 * quienes se inscribieron en el periodo, y lo que hicieron desde entonces.
 */
import { many } from '../db.js';
import { bogotaDayStart, bogotaYmd } from '../http.js';
import { suma, wilson } from './nucleo.js';
import { sumarDias } from './ventas.js';

// Con menos inscritos el porcentaje de un curso baila demasiado para actuar.
export const MINIMO = 20;

const PASOS = [
  { clave: 'inscripcion', de: 'visitas', a: 'inscritos', nombre: 'Ven la ficha y no se inscriben', que: 'Revisa la ficha: el título, lo que se aprende y el botón de inscripción. Prueba dos versiones con un experimento.' },
  { clave: 'inicio', de: 'inscritos', a: 'empezaron', nombre: 'Se inscriben y no empiezan', que: 'Escribe el primer día con el enlace directo a la primera clase. Una primera clase corta ayuda.' },
  { clave: 'final', de: 'empezaron', a: 'terminaron', nombre: 'Empiezan y no terminan', que: 'Mira en qué clase se quedan y acórtala. Un recordatorio semanal recupera a parte de ellos.' },
  { clave: 'pago', de: 'terminaron', a: 'pagaron', nombre: 'Terminan y no pagan el certificado', que: 'Escríbeles en las primeras 48 horas con su resultado y el enlace de pago (Atención y ventas).' },
];

export async function cursos(db, { dias = 90, now = new Date() } = {}) {
  const hoy = bogotaYmd(now);
  const primerDia = sumarDias(hoy, -(dias - 1));
  const filas = await many(db, `
    SELECT c.id, c.title, c.area, c.certificate_price AS precio, s.slug,
           count(e.id)::int AS inscritos,
           count(e.id) FILTER (WHERE e.progress_pct > 0 OR e.completed_at IS NOT NULL)::int AS empezaron,
           count(e.id) FILTER (WHERE e.completed_at IS NOT NULL)::int AS terminaron,
           count(e.id) FILTER (WHERE p.pago)::int AS pagaron,
           count(e.id) FILTER (WHERE p.pago AND e.completed_at IS NOT NULL)::int AS terminaron_y_pagaron,
           COALESCE(sum(p.valor), 0)::float AS ingresos,
           COALESCE((SELECT sum(v.vistas) FROM analitica_paginas_dia v WHERE v.ruta = '/' || s.slug AND v.dia >= $2::date), 0)::int AS visitas,
           COALESCE((SELECT count(DISTINCT v.dia) FROM analitica_paginas_dia v WHERE v.dia >= $2::date), 0)::int AS dias_medidos
      FROM aula_courses c
      LEFT JOIN LATERAL (SELECT ps.slug FROM public_slugs ps WHERE ps.entity = 'aula' AND ps.entity_id = c.id AND ps.is_current LIMIT 1) s ON true
      LEFT JOIN (aula_enrollments e JOIN aula_users u ON u.id = e.user_id AND u.role = 'participant' AND NOT u.is_demo AND u.deleted_at IS NULL)
        ON e.course_id = c.id AND e.assignment_id IS NULL AND e.assigned_at >= $1 AND e.assigned_at <= $3
      LEFT JOIN LATERAL (SELECT true AS pago, sum(CASE WHEN x.currency_id = 'COP' THEN x.amount END) AS valor
                           FROM aula_certificate_payments x WHERE x.user_id = e.user_id AND x.course_id = c.id AND x.status = 'aprobado' AND x.amount > 0
                         HAVING count(*) > 0) p ON true
     WHERE c.deleted_at IS NULL AND c.kind = 'edvanta' AND c.status = 'publicado' AND NOT c.is_demo
     GROUP BY c.id, s.slug`, [bogotaDayStart(primerDia), primerDia, now]);

  const total = (k) => suma(filas.map((f) => f[k]));
  // Las visitas solo sirven si la analítica midió casi todo el periodo.
  const conVisitas = filas.length > 0 && filas[0].dias_medidos >= dias * 0.8;
  const tasa = (a, b) => (b ? a / b : null);
  const valorDe = (f, k) => (k === 'pagaron' ? f.terminaron_y_pagaron : f[k]);
  const general = Object.fromEntries(PASOS.map((p) => [p.clave, p.de === 'visitas' && !conVisitas ? null : tasa(suma(filas.map((f) => valorDe(f, p.a))), total(p.de))]));
  const conversionGeneral = tasa(total('pagaron'), total('inscritos'));

  const items = filas.filter((f) => f.inscritos || f.visitas).map((f) => {
    const pago = wilson(f.pagaron, f.inscritos);
    const suficiente = f.inscritos >= MINIMO;
    // El paso donde más se aleja del promedio de los demás cursos, con base suficiente.
    const fuga = PASOS.map((p) => {
      const base = f[p.de];
      if (general[p.clave] === null || base < MINIMO) return null;
      const w = wilson(Math.min(valorDe(f, p.a), base), base);
      return w.max < general[p.clave] ? { clave: p.clave, nombre: p.nombre, que: p.que, tasa: w.tasa, promedio: general[p.clave], pierde: (general[p.clave] - w.tasa) * base } : null;
    }).filter(Boolean).sort((a, b) => (b.promedio - b.tasa) / b.promedio - (a.promedio - a.tasa) / a.promedio)[0] || null;
    // Lo que sumaría si convirtiera como el promedio: solo cuando la diferencia no es azar.
    const debajo = suficiente && conversionGeneral !== null && pago.max < conversionGeneral;
    const precio = f.precio === null ? null : Number(f.precio);
    return {
      id: Number(f.id), titulo: f.title, area: f.area, ruta: f.slug ? `/${f.slug}` : null, precio,
      visitas: conVisitas ? f.visitas : null, inscritos: f.inscritos, empezaron: f.empezaron, terminaron: f.terminaron, pagaron: f.pagaron,
      ingresos: f.ingresos, conversion: pago, suficiente, fuga,
      potencial: debajo && precio ? { ventas: (conversionGeneral - pago.tasa) * f.inscritos, valor: (conversionGeneral - pago.tasa) * f.inscritos * precio } : null,
      destaca: suficiente && conversionGeneral !== null && pago.min > conversionGeneral,
    };
  }).sort((a, b) => b.ingresos - a.ingresos || b.inscritos - a.inscritos);
  return {
    dias, conVisitas, minimo: MINIMO,
    totales: { inscritos: total('inscritos'), empezaron: total('empezaron'), terminaron: total('terminaron'), pagaron: total('pagaron'), ingresos: total('ingresos'), conversion: conversionGeneral, pasos: general },
    items,
  };
}
