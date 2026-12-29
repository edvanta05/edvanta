/**
 * Quiénes tienen más probabilidad de comprar en los próximos 30 días.
 *
 * Un modelo logístico que aprende de lo que ya pasó en Edvanta: toma
 * «fotos» de cada cuenta en fechas anteriores (solo con lo que se sabía ese
 * día) y mira si compró en los 30 días siguientes. Se entrena con las fotos
 * viejas y se examina con la más reciente, que no vio. Si no hay suficientes
 * compras, o si en el examen no ordena bastante mejor que el azar, no se
 * muestra ninguna lista.
 *
 * Solo usa actividad de estudio y de compra. Nunca salud, edad, género,
 * empleador ni qué páginas de pacientes visitó alguien.
 */
import { many } from '../db.js';
import { auc, entrenar, media, predecir, suma, wilson } from './nucleo.js';
import { DIA, todasLasVentas } from './ventas.js';

const HORIZONTE = 30;
export const MINIMOS = Object.freeze({ compras: 40, examen: 10, auc: 0.62 });
const VARIABLES = [
  ['inscripciones', 'Está en varios cursos'], ['recientes', 'Se inscribió hace poco'], ['terminados', 'Ha terminado cursos'], ['porComprar', 'Terminó un curso y no ha pagado el certificado'],
  ['pagoAbierto', 'Empezó un pago y no lo cerró'], ['comprasPrevias', 'Ya había comprado'], ['antiguedad', 'Tiempo desde que abrió la cuenta'], ['silencio', 'Tiempo sin actividad registrada'],
];

// Ayudan a calcular, pero no le dicen nada a quien va a escribir.
const NO_ES_RAZON = new Set(['antiguedad', 'silencio']);
function foto(p, t) {
  const ins = p.inscripciones.filter((e) => e.alta <= t);
  const compras = p.ventas.filter((v) => v <= t);
  const hechos = [p.alta, ...ins.map((e) => e.alta), ...ins.filter((e) => e.fin && e.fin <= t).map((e) => e.fin), ...compras, ...p.intentos.filter((i) => i.t <= t).map((i) => i.t)];
  const terminados = ins.filter((e) => e.fin && e.fin <= t);
  return [
    Math.log1p(ins.length), ins.some((e) => e.alta > t - 14 * DIA) ? 1 : 0, Math.log1p(terminados.length),
    terminados.some((e) => !(p.pagos.get(e.curso) <= t)) ? 1 : 0,
    p.intentos.some((i) => i.t <= t && i.t > t - 14 * DIA && !(p.pagos.get(i.curso) <= t)) ? 1 : 0,
    Math.log1p(compras.length), Math.log1p((t - p.alta) / DIA), Math.log1p((t - Math.max(...hechos)) / DIA),
  ];
}

async function personas(db, now) {
  const [cuentas, inscripciones, pagos, ventas] = await Promise.all([
    many(db, `SELECT u.id, lower(u.email) AS correo, NULLIF(btrim(concat_ws(' ', u.first_name, u.last_name)), '') AS nombre, u.created_at, COALESCE(c.apto, false) AS apto
      FROM aula_users u LEFT JOIN crm_contactos c ON c.correo = lower(u.email)
     WHERE u.deleted_at IS NULL AND u.role = 'participant' AND u.status <> 'suspended' AND NOT u.is_demo AND u.company_id IS NULL AND u.created_at <= $1`, [now]),
    many(db, `SELECT e.user_id, e.course_id, e.assigned_at, e.completed_at FROM aula_enrollments e JOIN aula_courses c ON c.id = e.course_id AND c.kind = 'edvanta' WHERE e.assignment_id IS NULL AND e.assigned_at <= $1`, [now]),
    many(db, 'SELECT user_id, course_id, status, amount, created_at, approved_at FROM aula_certificate_payments WHERE created_at <= $1', [now]),
    todasLasVentas(db, now),
  ]);
  const m = new Map(cuentas.map((c) => [Number(c.id), { id: Number(c.id), correo: c.correo, nombre: c.nombre, apto: c.apto, alta: new Date(c.created_at).getTime(), inscripciones: [], intentos: [], pagos: new Map(), ventas: [] }]));
  for (const e of inscripciones) m.get(Number(e.user_id))?.inscripciones.push({ curso: Number(e.course_id), alta: new Date(e.assigned_at).getTime(), fin: e.completed_at ? new Date(e.completed_at).getTime() : null });
  for (const p of pagos) {
    const x = m.get(Number(p.user_id));
    if (!x) continue;
    x.intentos.push({ curso: Number(p.course_id), t: new Date(p.created_at).getTime() });
    if (p.status === 'aprobado' && p.approved_at) x.pagos.set(Number(p.course_id), new Date(p.approved_at).getTime());
  }
  const porCorreo = new Map([...m.values()].map((x) => [x.correo, x]));
  for (const v of ventas) porCorreo.get(v.correo)?.ventas.push(v.fecha.getTime());
  return [...m.values()];
}

export async function propension(db, { now = new Date(), limite = 200 } = {}) {
  const gente = await personas(db, now);
  const t0 = now.getTime();
  // Fotos hace 30, 60… 180 días: la última que ya tiene sus 30 días cumplidos es el examen.
  const fotos = [1, 2, 3, 4, 5, 6].map((k) => {
    const t = t0 - k * HORIZONTE * DIA;
    const quienes = gente.filter((p) => p.alta <= t);
    return { X: quienes.map((p) => foto(p, t)), y: quienes.map((p) => (p.ventas.some((v) => v > t && v <= t + HORIZONTE * DIA) ? 1 : 0)) };
  }).filter((f) => f.X.length);
  const compras = suma(fotos.map((f) => suma(f.y)));
  const examen = fotos[0] || { X: [], y: [] };
  const viejas = fotos.slice(1);
  const base = { listo: false, compras, necesita: MINIMOS.compras, cuentas: gente.length, horizonte: HORIZONTE };
  const enExamen = suma(examen.y);
  const enViejas = suma(viejas.map((f) => suma(f.y)));
  if (compras < MINIMOS.compras || enExamen < MINIMOS.examen || enViejas < MINIMOS.compras - MINIMOS.examen || enExamen === examen.y.length) {
    return { ...base, motivo: 'pocos-datos' };
  }
  const prueba = entrenar(viejas.flatMap((f) => f.X), viejas.flatMap((f) => f.y), { l2: 3 });
  const puntajes = examen.X.map((x) => predecir(prueba, x).p);
  const calidad = auc(puntajes, examen.y);
  if (calidad === null || calidad < MINIMOS.auc) return { ...base, motivo: 'no-acierta', auc: calidad };

  // El modelo ordena bien, pero puede exagerar: el examen ajusta cuánto creerle (Platt).
  const logit = (p) => { const q = Math.min(1 - 1e-6, Math.max(1e-6, p)); return Math.log(q / (1 - q)); };
  const ajuste = entrenar(puntajes.map((p) => [logit(p)]), examen.y, { l2: 1 });
  const calibrar = (p) => predecir(ajuste, [logit(p)]).p;

  // Cuántos compraron entre los de mayor puntaje, frente a escribirle a cualquiera.
  const orden = puntajes.map((p, i) => ({ p, y: examen.y[i] })).sort((a, b) => b.p - a.p);
  const top = orden.slice(0, Math.max(1, Math.round(orden.length * 0.1)));
  const tasaBase = media(examen.y);
  const modelo = entrenar(fotos.flatMap((f) => f.X), fotos.flatMap((f) => f.y), { l2: 3 });
  const hoy = gente.map((p) => {
    const { p: prob, aportes } = predecir(modelo, foto(p, t0));
    const porque = aportes.map((a, j) => ({ a, clave: VARIABLES[j][0], nombre: VARIABLES[j][1] })).filter((x) => x.a > 0.15 && !NO_ES_RAZON.has(x.clave)).sort((a, b) => b.a - a.a).slice(0, 2).map((x) => x.nombre);
    return { id: p.id, correo: p.correo, nombre: p.nombre, apto: p.apto, probabilidad: calibrar(prob), porque };
  }).sort((a, b) => b.probabilidad - a.probabilidad);
  return {
    ...base, listo: true, auc: calidad, tasaBase, esperadas: suma(hoy.map((p) => p.probabilidad)),
    top: { personas: top.length, compraron: suma(top.map((x) => x.y)), tasa: wilson(suma(top.map((x) => x.y)), top.length), veces: tasaBase ? media(top.map((x) => x.y)) / tasaBase : null },
    pesos: VARIABLES.map(([clave, nombre], j) => ({ clave, nombre, peso: modelo.w[j + 1] })).sort((a, b) => Math.abs(b.peso) - Math.abs(a.peso)),
    personas: hoy.slice(0, limite),
  };
}
