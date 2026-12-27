/**
 * Empresas por dominio de correo.
 *
 * Una empresa puede declarar los dominios de su correo corporativo
 * (aula_companies.email_domains). Quien entra al aula con un correo
 * VERIFICADO de ese dominio queda en la empresa y recibe los cursos que la
 * empresa tiene asignados: así una capacitación privada se abre sola a su
 * equipo, sin cargar listas de personas.
 *
 * Reglas:
 *   - Solo con el correo verificado (aula_users.email_verified_at): lo marca
 *     el inicio de sesión de Edvanta con el correo confirmado (Supabase) o
 *     un enlace del aula enviado al correo. Con eso, sirve cualquier
 *     entrada: contraseña, sesión abierta o el enlace del curso.
 *   - Solo a participantes sin empresa: nunca mueve a nadie de empresa.
 *   - No se aceptan dominios de correo gratuito (gmail.com, hotmail.com…),
 *     que abrirían el curso a cualquiera.
 */
import { badRequest } from './http.js';
import { one } from './db.js';
import { audit } from './audit.js';
import { applyStandingAssignments } from './enrollments.js';

const DOMINIO = /^(?=.{4,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
const MAX_DOMINIOS = 10;

export const DOMINIOS_GRATUITOS = new Set([
  'gmail.com', 'googlemail.com', 'hotmail.com', 'hotmail.es', 'outlook.com', 'outlook.es', 'live.com',
  'msn.com', 'yahoo.com', 'yahoo.es', 'ymail.com', 'icloud.com', 'me.com', 'mac.com', 'aol.com',
  'proton.me', 'protonmail.com', 'gmx.com', 'zoho.com', 'mail.com', 'yandex.com',
]);

/** El dominio de un correo, en minúsculas ('' si no tiene). */
export function dominioDe(correo) {
  const s = String(correo || '').trim().toLowerCase();
  const at = s.lastIndexOf('@');
  return at > 0 ? s.slice(at + 1) : '';
}

/**
 * Lee la lista de dominios de una empresa: un arreglo o un texto separado
 * por comas o espacios. Acepta «@pharmarket.co» o «pharmarket.co».
 */
export function leerDominios(valor, field = 'emailDomains') {
  if (valor === undefined || valor === null || valor === '') return [];
  const crudos = Array.isArray(valor) ? valor : String(valor).split(/[\s,;]+/);
  const out = [];
  for (const crudo of crudos) {
    const d = String(crudo || '').trim().toLowerCase().replace(/^@+/, '');
    if (!d) continue;
    if (!DOMINIO.test(d)) {
      throw badRequest(`«${d}» no parece un dominio de correo. Escríbelo así: empresa.com.`, { field });
    }
    if (DOMINIOS_GRATUITOS.has(d)) {
      throw badRequest(`«${d}» es un correo gratuito: abriría los cursos de la empresa a cualquiera. Usa el dominio corporativo.`, { field });
    }
    if (!out.includes(d)) out.push(d);
  }
  if (out.length > MAX_DOMINIOS) throw badRequest(`Son ${out.length} dominios; el máximo es ${MAX_DOMINIOS}.`, { field });
  return out;
}

/** Deja constancia de que el correo de la cuenta es de la persona. */
export async function marcarCorreoVerificado(db, userId, now = new Date()) {
  await db.query(
    'UPDATE aula_users SET email_verified_at = COALESCE(email_verified_at, $2) WHERE id = $1',
    [userId, now],
  );
}

/**
 * Si la persona (participante, sin empresa) tiene un correo de un dominio
 * declarado por una empresa activa, la deja en esa empresa y le aplica las
 * asignaciones vigentes, siempre que su correo esté verificado.
 * Devuelve { companyId, empresa, inscritos } o null si no aplica.
 */
export async function asignarEmpresaPorDominio(db, userId, { now = new Date(), ip = null } = {}) {
  return db.tx(async (tx) => {
    const fila = await one(
      tx,
      `UPDATE aula_users u
          SET company_id = c.id, updated_at = $2
         FROM (SELECT co.id, co.name
                 FROM aula_companies co
                 JOIN aula_users x ON x.id = $1
                WHERE co.deleted_at IS NULL AND co.status = 'activa'
                  AND split_part(lower(x.email), '@', 2) = ANY(co.email_domains)
                ORDER BY co.id
                LIMIT 1) c
        WHERE u.id = $1 AND u.company_id IS NULL AND u.role = 'participant' AND u.deleted_at IS NULL
          AND u.email_verified_at IS NOT NULL AND u.status = 'active'
        RETURNING u.email, c.id AS company_id, c.name AS company_name`,
      [userId, now],
    );
    if (!fila) return null;
    await audit(tx, {
      actor: null, ip, action: 'participante.empresa_por_dominio', entityType: 'usuario', entityId: userId,
      companyId: fila.company_id,
      summary: `${fila.email} quedó en «${fila.company_name}» por el dominio de su correo verificado.`,
    });
    const inscritos = await applyStandingAssignments(tx, { userId, now });
    return { companyId: fila.company_id, empresa: fila.company_name, inscritos };
  });
}
