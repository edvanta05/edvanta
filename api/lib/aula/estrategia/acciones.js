/**
 * «Qué hacer ahora»: lo que dicen los datos, convertido en tareas.
 *
 * Cada recomendación lleva de dónde sale (evidencia), a dónde ir para
 * hacerla y, solo si se puede calcular con tasas propias de Edvanta, cuánto
 * vale. Nada se ejecuta solo: el panel propone, la persona decide.
 */
import { bandejaDeAtencion } from '../assist.js';
import { audit } from '../audit.js';
import { many, one } from '../db.js';
import { badRequest, bogotaYmd, oneOf } from '../http.js';
import { rendimientoDeCorreos } from './correos.js';
import { clientes } from './clientes.js';
import { cursos } from './cursos.js';
import { listarExperimentos } from './experimentos.js';
import { wilson } from './nucleo.js';
import { DIA, pronostico, sumarDias, vigilancia } from './ventas.js';
import { tableroDeCampanas } from './campanas.js';

const pesos = (n) => `$${Math.round(n).toLocaleString('es-CO')}`;
const pct = (x) => `${Math.round(x * 100)}\u00a0%`;
// Lo estimado se dice redondo: tres cifras ya son más de lo que se sabe.
const cerca = (n) => { const e = 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1); return `$${(Math.round(n / e) * e).toLocaleString('es-CO')}`; };
const cosas = (n, uno, varios) => `${n.toLocaleString('es-CO')} ${n === 1 ? uno : varios}`;
const PANEL = '/aula/admin';

/**
 * Con qué frecuencia se cierra solo cada pendiente, con la historia propia
 * de los últimos 12 meses. Con menos de 20 casos no se estima nada.
 */
async function tasas(db, now) {
  const desde = new Date(now.getTime() - 365 * DIA);
  const pago = await one(db, `SELECT count(*)::int AS n, count(*) FILTER (WHERE cerro)::int AS x FROM (
      SELECT bool_or(status = 'aprobado' AND approved_at > primera + interval '1 day') AS cerro, bool_or(status = 'aprobado' AND approved_at <= primera + interval '1 day') AS enseguida
        FROM (SELECT p.*, min(created_at) OVER (PARTITION BY user_id, course_id) AS primera FROM aula_certificate_payments p) q
       WHERE primera >= $1 AND primera < $2 GROUP BY user_id, course_id) t WHERE NOT enseguida`, [desde, new Date(now.getTime() - 30 * DIA)]);
  const terminado = await one(db, `SELECT count(*)::int AS n, count(*) FILTER (WHERE EXISTS (
      SELECT 1 FROM aula_certificate_payments p WHERE p.user_id = e.user_id AND p.course_id = e.course_id AND p.status = 'aprobado' AND p.approved_at > e.completed_at + interval '3 days'))::int AS x
     FROM aula_enrollments e JOIN aula_courses c ON c.id = e.course_id AND c.kind = 'edvanta' AND c.certificate_price > 0
    WHERE e.assignment_id IS NULL AND e.completed_at >= $1 AND e.completed_at < $2
      AND NOT EXISTS (SELECT 1 FROM aula_certificate_payments p WHERE p.user_id = e.user_id AND p.course_id = e.course_id AND p.status = 'aprobado' AND p.approved_at <= e.completed_at + interval '3 days')`,
  [desde, new Date(now.getTime() - 30 * DIA)]);
  const de = (r) => (r.n >= 20 ? wilson(r.x, r.n) : null);
  return { pago: de(pago), terminado: de(terminado) };
}

async function valorDe(db, cursosDe) {
  const ids = [...new Set(cursosDe)];
  if (!ids.length) return 0;
  const precio = new Map((await many(db, 'SELECT id, certificate_price AS p FROM aula_courses WHERE id = ANY($1::bigint[])', [ids])).map((r) => [Number(r.id), Number(r.p || 0)]));
  return cursosDe.reduce((t, id) => t + (precio.get(id) || 0), 0);
}

export async function calcularAcciones(db, { now = new Date() } = {}) {
  const hoy = bogotaYmd(now);
  const [bandeja, t, pron, series, cs, cl, camp, exps, correos] = await Promise.all([
    bandejaDeAtencion(db, { now, limite: 1000 }), tasas(db, now), pronostico(db, { now }), vigilancia(db, { now }), cursos(db, { dias: 90, now }),
    clientes(db, { now }), tableroDeCampanas(db, { dias: 90, now }), listarExperimentos(db, { now }), rendimientoDeCorreos(db, { dias: 90, now }),
  ]);
  const lista = [];
  const poner = (a) => lista.push({ valor: null, comoSeCalcula: null, ...a });
  const g = bandeja.grupos;

  // ── Ventas que ya están casi hechas ──
  if (g.pagosSinTerminar.total) {
    const total = await valorDe(db, g.pagosSinTerminar.items.map((i) => i.courseId));
    const sinAviso = g.pagosSinTerminar.items.filter((i) => !i.recordado).length;
    poner({
      clave: 'pagos-sin-terminar', tipo: 'venta', urgencia: 3, titulo: `Recupera ${cosas(g.pagosSinTerminar.total, 'pago', 'pagos')} sin terminar`,
      detalle: `Personas que llegaron a la pantalla de pago y no lo cerraron. ${sinAviso ? `${cosas(sinAviso, 'no ha recibido', 'no han recibido')} recordatorio.` : 'Ya recibieron el recordatorio: escríbeles por WhatsApp.'}`,
      evidencia: `Suman ${pesos(total)} en certificados.`, valor: t.pago ? total * t.pago.tasa : null,
      comoSeCalcula: t.pago ? `${pesos(total)} por ${pct(t.pago.tasa)}, la parte de pagos abandonados que se cerró después en el último año.` : null,
      ir: `${PANEL}/assist`, boton: 'Abrir la bandeja',
    });
  }
  if (g.terminaronSinCertificado.total) {
    const total = await valorDe(db, g.terminaronSinCertificado.items.map((i) => i.courseId));
    poner({
      clave: 'terminaron-sin-certificado', tipo: 'venta', urgencia: 3, titulo: `Ofrece el certificado a ${cosas(g.terminaronSinCertificado.total, 'persona que terminó', 'personas que terminaron')} su curso`,
      detalle: 'Ya hicieron todo el esfuerzo: es la venta más cercana que hay.', evidencia: `Suman ${pesos(total)} si todas pagaran.`,
      valor: t.terminado ? total * t.terminado.tasa : null,
      comoSeCalcula: t.terminado ? `${pesos(total)} por ${pct(t.terminado.tasa)}, la parte que pagó después de los primeros 3 días en el último año.` : null,
      ir: `${PANEL}/assist`, boton: 'Abrir la bandeja',
    });
  }
  if (g.solicitudesNuevas.total) poner({ clave: 'solicitudes-nuevas', tipo: 'venta', urgencia: 3, titulo: `Responde ${cosas(g.solicitudesNuevas.total, 'solicitud nueva', 'solicitudes nuevas')}`, detalle: 'Alguien pidió información y espera. Las primeras horas son las que más cuentan.', evidencia: 'Solicitudes que siguen en estado «nueva».', ir: `${PANEL}/solicitudes`, boton: 'Ver solicitudes' });
  if (g.carritosDeGuias.total) poner({ clave: 'carritos-guias', tipo: 'venta', urgencia: 2, titulo: `Escribe a ${cosas(g.carritosDeGuias.total, 'persona que dejó', 'personas que dejaron')} una guía en el carrito`, detalle: 'Carritos de Hotmart de los últimos 7 días sin compra después.', evidencia: 'Avisos de carrito abandonado de Hotmart.', ir: `${PANEL}/assist`, boton: 'Abrir la bandeja' });

  // ── La meta del mes ──
  if (pron.metaIngresos === null) {
    poner({ clave: `meta-${pron.mes}`, tipo: 'medicion', urgencia: 1, titulo: 'Pon la meta de ingresos de este mes', detalle: 'Con una meta, el panel calcula cuántas ventas faltan y qué tan probable es llegar.', evidencia: 'Este mes no tiene meta en Finanzas.', ir: `${PANEL}/finanzas`, boton: 'Poner la meta' });
  } else if (pron.listo && pron.probabilidad < 0.4 && pron.faltaParaMeta > 0) {
    poner({
      clave: `ritmo-${pron.mes}`, tipo: 'alerta', urgencia: 3, titulo: 'Al ritmo actual, este mes no llega a la meta',
      detalle: `Faltan ${pesos(pron.faltaParaMeta)}: ${cosas(pron.ventasParaMeta, 'venta', 'ventas')} del valor promedio en ${cosas(pron.faltanDias, 'día', 'días')}.`,
      evidencia: `${pron.probabilidad < 0.01 ? 'Es casi imposible' : `Probabilidad: ${pct(pron.probabilidad)}`} si todo sigue igual. Cierre más probable: cerca de ${cerca(pron.cierre.medio)}.`, ir: `${PANEL}/estrategia/pronostico`, boton: 'Ver el pronóstico',
    });
  }

  // ── Algo cambió de golpe ──
  for (const s of series) {
    const a = s.avisos.filter((x) => x.dia >= sumarDias(hoy, -4)).at(-1);
    if (!a) continue;
    poner({
      clave: `aviso-${s.clave}-${a.dia}`, tipo: a.sube ? 'oportunidad' : 'alerta', urgencia: a.sube ? 1 : 3, titulo: `${s.nombre}: ${a.sube ? 'subida' : 'caída'} fuera de lo normal`,
      detalle: a.sube ? 'Mira qué la causó y repítelo.' : 'Revisa que el sitio, los formularios y los pagos estén funcionando antes de buscar otra causa.',
      evidencia: `El ${a.dia} hubo ${a.valor}; lo normal es cerca de ${Math.round(a.esperado)}.`, ir: `${PANEL}/analitica`, boton: 'Ver la analítica',
    });
  }

  // ── Cursos ──
  const conFuga = cs.items.filter((c) => c.potencial && c.fuga).sort((a, b) => b.potencial.valor - a.potencial.valor)[0];
  if (conFuga) {
    poner({
      clave: `curso-${conFuga.id}-${conFuga.fuga.clave}`, tipo: 'mejora', urgencia: 2, titulo: `Arregla «${conFuga.titulo}»: ${conFuga.fuga.nombre.toLowerCase()}`, detalle: conFuga.fuga.que,
      evidencia: `Pasa ${pct(conFuga.fuga.tasa)} de las personas; en el resto de cursos, ${pct(conFuga.fuga.promedio)}.`, valor: conFuga.potencial.valor,
      comoSeCalcula: `Lo que habría vendido en 90 días si convirtiera como el promedio (${pct(cs.totales.conversion)}) y no ${pct(conFuga.conversion.tasa)}.`, ir: `${PANEL}/estrategia/cursos`, boton: 'Ver el curso',
    });
  }
  const estrella = cs.items.filter((c) => c.destaca).sort((a, b) => b.conversion.min - a.conversion.min)[0];
  if (estrella) poner({ clave: `promover-${estrella.id}`, tipo: 'oportunidad', urgencia: 2, titulo: `Lleva más gente a «${estrella.titulo}»`, detalle: 'Vende mejor que los demás cuando la gente llega: es el mejor candidato para la próxima campaña.', evidencia: `${pct(estrella.conversion.tasa)} de sus inscritos paga, contra ${pct(cs.totales.conversion)} en promedio.`, ir: `${PANEL}/estrategia/campanas?nueva=1`, boton: 'Planear una campaña' });

  // ── Clientes ──
  const segunda = cl.grupos.find((x) => x.clave === 'prometedores');
  if (segunda?.personas >= 5) {
    const regla = cl.juntas.compras[0];
    poner({ clave: 'segunda-compra', tipo: 'oportunidad', urgencia: 2, titulo: `Invita a la segunda compra a ${segunda.personas} clientes`, detalle: regla ? `Quien compra «${regla.a}» suele llevar también «${regla.b}».` : segunda.que, evidencia: `Compraron una vez, hace 31 a 90 días. Solo ${pct(cl.totales.vuelven)} de los clientes vuelve a comprar.`, ir: `${PANEL}/estrategia/clientes`, boton: 'Ver el grupo' });
  }
  const reactivar = cl.grupos.find((x) => x.clave === 'reactivar');
  if (reactivar?.personas >= 10) poner({ clave: 'reactivar', tipo: 'oportunidad', urgencia: 1, titulo: `Reactiva a ${reactivar.personas} clientes que llevan más de 3 meses sin comprar`, detalle: reactivar.que, evidencia: `Ya gastaron ${pesos(reactivar.valor)} en Edvanta.`, ir: `${PANEL}/estrategia/clientes`, boton: 'Ver el grupo' });

  // ── Campañas y pruebas ──
  for (const c of camp.items.filter((x) => x.estado === 'activa')) {
    const v = c.ventas.ultimo;
    if (c.fin && c.fin < hoy) poner({ clave: `campana-cerrar-${c.id}`, tipo: 'medicion', urgencia: 1, titulo: `Cierra la campaña «${c.nombre}»`, detalle: 'Ya pasó su fecha final. Ciérrala y anota qué aprendiste para la próxima.', evidencia: `Terminaba el ${c.fin}.`, ir: `${PANEL}/estrategia/campanas`, boton: 'Ver la campaña' });
    else if (!c.enlaces.length) poner({ clave: `campana-enlaces-${c.id}`, tipo: 'medicion', urgencia: 2, titulo: `Crea los enlaces de «${c.nombre}»`, detalle: 'Está activa y no tiene enlaces: lo que publiques no se va a poder medir.', evidencia: 'Campaña activa sin enlaces.', ir: `${PANEL}/estrategia/campanas`, boton: 'Crear enlaces' });
    else if (c.presupuesto && c.inversion > c.presupuesto) poner({ clave: `campana-presupuesto-${c.id}`, tipo: 'alerta', urgencia: 2, titulo: `«${c.nombre}» superó su presupuesto`, detalle: 'Decide si la amplías o la detienes con sus ventas a la vista.', evidencia: `Van ${pesos(c.inversion)} de ${pesos(c.presupuesto)}; ventas reconocidas: ${pesos(v.valor)}.`, ir: `${PANEL}/estrategia/campanas`, boton: 'Ver la campaña' });
  }
  for (const e of exps.filter((x) => x.estado === 'activo' && ['gana', 'igual'].includes(x.lectura.estado))) poner({ clave: `prueba-${e.id}`, tipo: 'mejora', urgencia: 2, titulo: `Ya puedes decidir la prueba «${e.nombre}»`, detalle: e.lectura.texto, evidencia: `Cada versión llegó a las ${e.necesaria?.toLocaleString('es-CO')} personas necesarias.`, ir: `${PANEL}/estrategia/experimentos`, boton: 'Ver la prueba' });

  // ── Que se pueda medir ──
  if (camp.orden.medibles >= 50 && camp.orden.sinCampana / camp.orden.medibles > 0.5) poner({ clave: 'sin-etiquetar', tipo: 'medicion', urgencia: 2, titulo: 'Etiqueta los enlaces que publicas', detalle: 'Usa el creador de enlaces antes de publicar en redes, correos o anuncios. Sin eso no hay cómo saber qué publicación vende.', evidencia: `${pct(camp.orden.sinCampana / camp.orden.medibles)} de las visitas de redes, correo y anuncios llega sin campaña.`, ir: `${PANEL}/estrategia/campanas`, boton: 'Crear un enlace' });
  if (camp.totales.inversionSinCampana > 0) poner({ clave: `inversion-suelta-${pron.mes}`, tipo: 'medicion', urgencia: 1, titulo: 'Hay publicidad sin campaña', detalle: 'Registra la inversión desde la campaña para saber cuánto cuesta cada venta.', evidencia: `${pesos(camp.totales.inversionSinCampana)} en 90 días, en Finanzas, sin campaña.`, ir: `${PANEL}/estrategia/campanas`, boton: 'Ver campañas' });
  const malo = correos.items.find((c) => c.enviados >= 100 && (c.rebotes / c.enviados >= 0.05 || c.quejas / c.enviados >= 0.003));
  if (malo) poner({ clave: `correo-${malo.clave}`, tipo: 'alerta', urgencia: 3, titulo: `Revisa el correo «${malo.nombre}»`, detalle: 'Los rebotes y las quejas dañan la entrega de todos los demás correos, también los de pago.', evidencia: `${malo.rebotes} rebotes y ${malo.quejas} quejas en ${malo.enviados} envíos.`, ir: `${PANEL}/correos`, boton: 'Ver los correos' });

  return lista.sort((a, b) => b.urgencia - a.urgencia || (b.valor || 0) - (a.valor || 0));
}

const DURA = { hecha: 14, pospuesta: 7, descartada: 90 };

export async function acciones(db, { now = new Date() } = {}) {
  const todas = await calcularAcciones(db, { now });
  const estados = new Map((await many(db, 'SELECT clave, estado, hasta FROM marketing_acciones WHERE hasta > $1', [now])).map((e) => [e.clave, e]));
  const con = todas.map((a) => ({ ...a, estado: estados.get(a.clave)?.estado || null, hasta: estados.get(a.clave)?.hasta || null }));
  return { pendientes: con.filter((a) => !a.estado), guardadas: con.filter((a) => a.estado) };
}

export async function marcarAccion(db, cuerpo = {}, { actor = null, ip = null, now = new Date() } = {}) {
  const clave = String(cuerpo?.clave || '');
  if (!/^[a-z0-9:-]{3,120}$/.test(clave)) throw badRequest('Esa recomendación no existe.', { field: 'clave' });
  const estado = oneOf(cuerpo.estado, 'estado', 'El estado', ['pendiente', ...Object.keys(DURA)]);
  if (estado === 'pendiente') await db.query('DELETE FROM marketing_acciones WHERE clave = $1', [clave]);
  else {
    await db.query(`INSERT INTO marketing_acciones (clave, estado, hasta, por, updated_at) VALUES ($1,$2,$3,$4,$5)
      ON CONFLICT (clave) DO UPDATE SET estado = EXCLUDED.estado, hasta = EXCLUDED.hasta, por = EXCLUDED.por, updated_at = EXCLUDED.updated_at`, [clave, estado, new Date(now.getTime() + DURA[estado] * DIA), actor?.id ?? null, now]);
  }
  await audit(db, { actor, action: 'estrategia.accion', entityType: 'marketing_accion', ip, summary: `Recomendación «${String(cuerpo.titulo || clave).slice(0, 160)}»: ${estado}` });
  return { clave, estado };
}
