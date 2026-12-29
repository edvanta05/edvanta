/**
 * Clientes: grupos por recencia, frecuencia y valor, cohortes, cuánto
 * tardan en comprar y qué se compra junto.
 *
 * Privacidad: las listas de personas dicen cuántas compras y cuánto valen,
 * nunca qué producto compró cada una (hay guías de salud en la tienda).
 */
import { audit } from '../audit.js';
import { many } from '../db.js';
import { badRequest, bogotaYmd } from '../http.js';
import { curvaDeConversion, mediana, reglasDeCompra, suma } from './nucleo.js';
import { DIA, diasEntre, todasLasVentas } from './ventas.js';

/** De arriba abajo: cada cliente queda en el primer grupo que cumple. d = días desde la última compra, n = compras. */
export const GRUPOS = Object.freeze({
  campeones: { nombre: 'Campeones', regla: '3 o más compras y la última hace 90 días o menos', es: (n, d) => n >= 3 && d <= 90, que: 'Pídeles una opinión o que recomienden Edvanta, e invítales primero a lo nuevo. No necesitan descuento.' },
  leales: { nombre: 'Leales', regla: '2 o más compras y la última hace 180 días o menos', es: (n, d) => n >= 2 && d <= 180, que: 'Ofréceles el siguiente curso de su ruta (mira «Qué se compra junto»).' },
  nuevos: { nombre: 'Nuevos', regla: 'Primera compra hace 30 días o menos', es: (n, d) => n === 1 && d <= 30, que: 'Acompáñales a terminar el curso antes de venderles otro. La segunda compra se decide aquí.' },
  prometedores: { nombre: 'Por la segunda compra', regla: 'Una compra, hace 31 a 90 días', es: (n, d) => n === 1 && d <= 90, que: 'Es el momento de recomendar un segundo curso relacionado con el que ya hicieron.' },
  reactivar: { nombre: 'Por reactivar', regla: 'Hace 91 a 365 días que no compran', es: (_n, d) => d <= 365, que: 'Escríbeles con una novedad concreta de su área. Un descuento solo si la novedad no basta.' },
  dormidos: { nombre: 'Dormidos', regla: 'Más de un año sin comprar', es: () => true, que: 'Un último correo honesto: qué hay de nuevo, y la opción de no recibir más.' },
});
const grupoDe = (n, d) => Object.keys(GRUPOS).find((g) => GRUPOS[g].es(n, d));

function porCliente(ventas, hoy) {
  const m = new Map();
  for (const v of ventas) {
    if (!v.correo) continue;
    const c = m.get(v.correo) || { correo: v.correo, nombre: null, compras: 0, valor: 0, primera: v.dia, ultima: v.dia, ventas: [] };
    // Los productos de una misma orden y día son una sola compra.
    if (!c.ventas.some((x) => x.dia === v.dia)) c.compras += 1;
    c.nombre = v.nombre || c.nombre; c.valor += v.cop || 0; c.ultima = v.dia; c.ventas.push(v);
    m.set(v.correo, c);
  }
  return [...m.values()].map((c) => { const dias = diasEntre(c.ultima, hoy); return { ...c, dias, grupo: grupoDe(c.compras, dias) }; });
}

const PLAZOS = [1, 7, 30, 90, 180];
const MES = 30;

export async function clientes(db, { now = new Date() } = {}) {
  const hoy = bogotaYmd(now);
  const ventas = await todasLasVentas(db, now);
  const lista = porCliente(ventas, hoy);
  const valor = suma(lista.map((c) => c.valor));

  const grupos = Object.entries(GRUPOS).map(([clave, g]) => {
    const suyos = lista.filter((c) => c.grupo === clave);
    const v = suma(suyos.map((c) => c.valor));
    return { clave, nombre: g.nombre, regla: g.regla, que: g.que, personas: suyos.length, valor: v, parte: valor ? v / valor : 0 };
  });

  // Cohortes: quienes compraron por primera vez en cada mes. Un plazo solo
  // se llena cuando TODA la cohorte ya lo cumplió.
  const cohortes = new Map();
  for (const c of lista) { const k = c.primera.slice(0, 7); cohortes.set(k, [...(cohortes.get(k) || []), c]); }
  const tabla = [...cohortes].sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 12).map(([mes, cs]) => {
    const finDelMes = cs.map((c) => c.primera).sort().at(-1);
    const edad = diasEntre(finDelMes, hoy);
    const alPlazo = (d) => (edad < d ? null : {
      valor: suma(cs.flatMap((c) => c.ventas.filter((v) => diasEntre(c.primera, v.dia) <= d).map((v) => v.cop || 0))) / cs.length,
      vuelven: cs.filter((c) => c.ventas.some((v) => v.dia !== c.primera && diasEntre(c.primera, v.dia) <= d)).length / cs.length,
    });
    return { mes, personas: cs.length, plazos: { 0: alPlazo(0), 30: alPlazo(MES), 90: alPlazo(3 * MES), 180: alPlazo(6 * MES), 365: alPlazo(365) } };
  });

  // Días entre la primera y la segunda compra.
  const entreCompras = lista.filter((c) => c.compras > 1).map((c) => diasEntre(c.primera, c.ventas.find((v) => v.dia !== c.primera).dia));
  const orden = [...lista].sort((a, b) => b.valor - a.valor);
  const top = Math.max(1, Math.ceil(lista.length * 0.2));

  // De la cuenta a la primera compra. Sin personal de empresas: no compran, les asignan el curso.
  const cuentas = await many(db, `SELECT lower(email) AS correo, created_at FROM aula_users
    WHERE deleted_at IS NULL AND role = 'participant' AND NOT is_demo AND company_id IS NULL AND created_at <= $1`, [now]);
  const primeraVenta = new Map();
  for (const v of ventas) if (v.correo && !primeraVenta.has(v.correo)) primeraVenta.set(v.correo, v.fecha.getTime());
  const caso = (c) => {
    const alta = new Date(c.created_at).getTime();
    const compra = primeraVenta.get(c.correo);
    // Quien compró antes de tener cuenta ya era cliente: no entra.
    if (compra !== undefined && compra < alta - DIA) return null;
    return { alta, t: Math.max(0, ((compra ?? now.getTime()) - alta) / DIA), paso: compra !== undefined };
  };
  const casos = cuentas.map(caso).filter(Boolean);
  const corte = now.getTime() - 90 * DIA;
  const curva = (cs) => ({ personas: cs.length, compraron: cs.filter((c) => c.paso).length, plazos: curvaDeConversion(cs, PLAZOS) });

  const cursos = await many(db, `SELECT e.user_id, c.title FROM aula_enrollments e
      JOIN aula_courses c ON c.id = e.course_id AND c.kind = 'edvanta' AND c.deleted_at IS NULL
      JOIN aula_users u ON u.id = e.user_id AND u.role = 'participant' AND NOT u.is_demo
     WHERE e.assignment_id IS NULL`);
  const porPersona = new Map();
  for (const f of cursos) porPersona.set(f.user_id, [...(porPersona.get(f.user_id) || []), f.title]);

  return {
    hoy,
    totales: {
      clientes: lista.length, compras: suma(lista.map((c) => c.compras)), valor,
      valorPorCliente: lista.length ? valor / lista.length : null,
      vuelven: lista.length ? lista.filter((c) => c.compras > 1).length / lista.length : null,
      diasASegunda: mediana(entreCompras),
      top20: valor ? suma(orden.slice(0, top).map((c) => c.valor)) / valor : null,
      sinCorreo: ventas.filter((v) => !v.correo).length,
    },
    grupos, cohortes: tabla,
    conversion: { todas: curva(casos), recientes: curva(casos.filter((c) => c.alta >= corte)), anteriores: curva(casos.filter((c) => c.alta < corte)) },
    juntas: {
      compras: reglasDeCompra(lista.map((c) => c.ventas.map((v) => v.producto)), { minimo: 3 }).slice(0, 12),
      inscripciones: reglasDeCompra([...porPersona.values()], { minimo: 5 }).slice(0, 12),
      canastas: lista.filter((c) => new Set(c.ventas.map((v) => v.producto)).size > 1).length,
    },
  };
}

/** Las personas de un grupo, con su permiso de correo comercial. */
export async function personasDelGrupo(db, grupo, { now = new Date(), limite = 500 } = {}) {
  if (!GRUPOS[grupo]) throw badRequest('Ese grupo no existe.', { field: 'grupo' });
  const suyos = porCliente(await todasLasVentas(db, now), bogotaYmd(now)).filter((c) => c.grupo === grupo).sort((a, b) => b.valor - a.valor);
  const crm = new Map((await many(db, 'SELECT correo, nombre, apto, etiquetas FROM crm_contactos WHERE correo = ANY($1::text[])', [suyos.map((c) => c.correo)])).map((c) => [c.correo, c]));
  return {
    grupo, nombre: GRUPOS[grupo].nombre, total: suyos.length, aptas: suyos.filter((c) => crm.get(c.correo)?.apto).length,
    enCrm: suyos.filter((c) => crm.has(c.correo)).length,
    personas: suyos.slice(0, limite).map((c) => ({ correo: c.correo, nombre: crm.get(c.correo)?.nombre || c.nombre, compras: c.compras, valor: c.valor, ultima: c.ultima, dias: c.dias, apto: Boolean(crm.get(c.correo)?.apto) })),
  };
}

// La misma regla de etiquetas del CRM (crm-contactos.js).
const ETIQUETA = /^[a-z0-9áéíóúüñ][a-z0-9áéíóúüñ -]{0,39}$/;

/** Pone una etiqueta del CRM a una lista de correos (los que ya están en la base). */
export async function etiquetarCorreos(db, correos, etiqueta, { de, actor = null, ip = null } = {}) {
  const tag = String(etiqueta || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (!ETIQUETA.test(tag)) throw badRequest('La etiqueta solo admite letras, números, espacios y guiones (hasta 40).', { field: 'etiqueta' });
  if (correos.length > 5000) throw badRequest('Son más de 5.000 personas: acota la lista antes de etiquetar.', { field: 'etiqueta' });
  const { rows } = await db.query(
    `UPDATE crm_contactos SET etiquetas = array_append(etiquetas, $2), updated_at = NOW()
      WHERE correo = ANY($1::text[]) AND NOT (etiquetas @> ARRAY[$2]::text[]) AND cardinality(etiquetas) < 20 RETURNING id`,
    [correos, tag],
  );
  await audit(db, {
    actor, action: 'estrategia.etiquetar', entityType: 'crm_contacto', ip,
    summary: `Etiqueta «${tag}» puesta a ${rows.length} ${rows.length === 1 ? 'contacto' : 'contactos'} de «${de}»`,
    after: { etiqueta: tag, de, personas: correos.length, etiquetados: rows.length },
  });
  return { etiquetados: rows.length, personas: correos.length, etiqueta: tag };
}

export async function etiquetarGrupo(db, grupo, etiqueta, opciones) {
  const g = await personasDelGrupo(db, grupo, { now: opciones.now, limite: 5001 });
  return etiquetarCorreos(db, g.personas.map((p) => p.correo), etiqueta, { ...opciones, de: g.nombre });
}
