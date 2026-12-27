import express from 'express';
import {
  changePassword, createSession, inspectAuthToken, login, prepareReset, redeemAuthToken, revokeSession,
} from '../../lib/aula/accounts.js';
import { usuarioDeSupabase } from '../../lib/aula/supabase.js';
import { asignarEmpresaPorDominio, marcarCorreoVerificado } from '../../lib/aula/dominios-empresa.js';
import { accessLink, inviteEmail, resetEmail } from '../../lib/aula/emails.js';
import { badRequest, email as emailField, route, tooMany } from '../../lib/aula/http.js';
import { one } from '../../lib/aula/db.js';
import { clearedSessionCookie, createRateLimiter, sessionCookie } from '../../lib/aula/security.js';
import { requireUser } from './middleware.js';

const FIFTEEN_MIN = 15 * 60 * 1000;
const ONE_HOUR = 60 * 60 * 1000;

export function authRouter({ mailer, siteUrl, secureCookies, adminEmailHashes = [] }) {
  const router = express.Router();
  const loginByAccount = createRateLimiter({ windowMs: FIFTEEN_MIN, max: 8 });
  const loginByIp = createRateLimiter({ windowMs: FIFTEEN_MIN, max: 40 });
  const recoverByIp = createRateLimiter({ windowMs: ONE_HOUR, max: 10 });
  const recoverByEmail = createRateLimiter({ windowMs: ONE_HOUR, max: 3 });
  const linkByIp = createRateLimiter({ windowMs: FIFTEEN_MIN, max: 30 });

  // Entrar a la empresa por el dominio del correo nunca debe impedir la
  // entrada: si falla, la persona entra igual y queda en la bitácora.
  const empresaPorDominio = async (db, userId, ctx, { verificado = false } = {}) => {
    try {
      if (verificado) await marcarCorreoVerificado(db, userId, ctx.now);
      await asignarEmpresaPorDominio(db, userId, ctx);
    } catch (err) {
      console.error(JSON.stringify({ level: 'error', ns: 'aula', msg: 'No se aplicó la empresa por dominio', userId, error: err.message }));
    }
  };

  const password = (value, field = 'password') => {
    if (typeof value !== 'string' || value === '') throw badRequest('Escribe tu contraseña.', { field });
    return value;
  };

  router.get('/me', route(async (req, res) => {
    const { db, user } = req.aula;
    if (!user) return res.json({ user: null });
    // La foto de perfil acompaña a la sesión: la usan el encabezado y el muro.
    const p = await one(db, 'SELECT foto_id FROM aula_perfiles WHERE user_id = $1', [user.id]);
    return res.json({ user: { ...user, fotoId: p?.foto_id ?? null } });
  }));

  router.post('/login', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    const email = emailField(req.body?.email);
    const pass = password(req.body?.password);
    const key = `${ip}|${email}`;
    if (!loginByAccount.hit(key) || !loginByIp.hit(ip || 'sin-ip')) {
      throw tooMany('Hubo demasiados intentos. Espera 15 minutos y vuelve a intentarlo, o restablece tu contraseña.');
    }
    const result = await login(db, { email, password: pass, ip, userAgent: req.headers['user-agent'], now });
    loginByAccount.reset(key);
    // Con contraseña también: si su correo ya está verificado, entra a su empresa.
    if (result.user?.id) await empresaPorDominio(db, result.user.id, { now, ip });
    res.setHeader('Set-Cookie', sessionCookie(result.token, { secure: secureCookies }));
    res.json({ user: result.user });
  }));

  /**
   * Entrar al aula con la sesión que ya se tiene en edvanta.co.
   *
   * Es el puente entre las dos identidades. Quien entra con Google en
   * el sitio ya no necesita crear otra cuenta aquí.
   *
   * A quien no exista se le crea una cuenta de participante. Nunca de
   * administrador: ese rol se otorga a mano, no por registrarse.
   */
  router.post('/supabase', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    if (!linkByIp.hit(ip || 'sin-ip')) {
      throw tooMany('Hubo demasiados intentos. Espera unos minutos.');
    }
    const identidad = await usuarioDeSupabase(req.body?.accessToken);
    if (!identidad) {
      throw badRequest('Tu sesión de Edvanta no se pudo verificar. Vuelve a entrar.');
    }

    // Se busca por el id de Supabase y, si no, por correo: quien ya tenía
    // cuenta del aula la conserva, con su empresa, sus grupos y su avance.
    const { rows: [existente] } = await db.query(
      `SELECT id, status FROM aula_users
        WHERE deleted_at IS NULL AND (supabase_user_id = $1 OR lower(email) = $2)
        ORDER BY (supabase_user_id = $1) DESC
        LIMIT 1`,
      [identidad.id, identidad.email],
    );

    let userId;
    if (existente) {
      if (existente.status === 'suspended') {
        throw badRequest('Esta cuenta está suspendida. Escríbenos para reactivarla.');
      }
      userId = existente.id;
      // Se enlaza y se activa: haber entrado por Supabase ya demuestra que
      // el correo es suyo, así que una invitación pendiente sobra.
      await db.query(
        `UPDATE aula_users
            SET supabase_user_id = COALESCE(supabase_user_id, $2),
                status = CASE WHEN status = 'invited' THEN 'active' ELSE status END,
                updated_at = NOW()
          WHERE id = $1`,
        [userId, identidad.id],
      );
    } else {
      const { rows: [creado] } = await db.query(
        `INSERT INTO aula_users
           (email, first_name, last_name, role, status, supabase_user_id, created_at, updated_at)
         VALUES ($1, $2, $3, 'participant', 'active', $4, NOW(), NOW())
         RETURNING id`,
        [identidad.email, identidad.firstName, identidad.lastName, identidad.id],
      );
      userId = creado.id;
    }

    // Con el correo confirmado, quien es de una empresa que abre sus cursos
    // por dominio (p. ej. @pharmarket.co) entra a ella y recibe sus cursos.
    await empresaPorDominio(db, userId, { now, ip }, { verificado: identidad.emailConfirmed });

    const token = await createSession(db, userId, {
      ip, userAgent: req.headers['user-agent'], now,
    });
    res.setHeader('Set-Cookie', sessionCookie(token, { secure: secureCookies }));
    const { rows: [user] } = await db.query(
      `SELECT id, email, first_name AS "firstName", last_name AS "lastName", role, status
         FROM aula_users WHERE id = $1`,
      [userId],
    );
    res.json({ user });
  }));

  router.post('/logout', route(async (req, res) => {
    if (req.aula.sessionId) await revokeSession(req.aula.db, req.aula.sessionId, req.aula.now);
    res.setHeader('Set-Cookie', clearedSessionCookie({ secure: secureCookies }));
    res.json({ ok: true });
  }));

  router.post('/recover', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    const email = emailField(req.body?.email);
    const allowed = recoverByIp.hit(ip || 'sin-ip') && recoverByEmail.hit(email);
    if (!allowed) {
      throw tooMany('Ya pediste varios enlaces. Revisa tu bandeja de entrada (y la carpeta de spam) o espera una hora.');
    }
    const prepared = await prepareReset(db, email, { now, adminHashes: adminEmailHashes });
    if (prepared) {
      const link = accessLink(siteUrl, prepared.token);
      const message = prepared.purpose === 'invite'
        ? inviteEmail({ firstName: prepared.user.firstName, link, admin: prepared.user.role === 'admin' })
        : resetEmail({ firstName: prepared.user.firstName, link });
      const sent = await mailer.send({ to: prepared.user.email, ...message });
      if (!sent) {
        console.error(JSON.stringify({ level: 'error', ns: 'aula', msg: 'No se pudo enviar el correo de recuperación', user: prepared.user.id }));
      }
    }
    // Misma respuesta exista o no la cuenta.
    res.json({
      ok: true,
      message: 'Si ese correo tiene una cuenta en el aula, te enviamos un enlace para crear o restablecer tu contraseña. Revisa también la carpeta de spam.',
    });
  }));

  router.post('/link/inspect', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    if (!linkByIp.hit(ip || 'sin-ip')) throw tooMany('Hubo demasiados intentos. Espera unos minutos.');
    const info = await inspectAuthToken(db, req.body?.token, { now });
    res.json(info);
  }));

  router.post('/link/redeem', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    if (!linkByIp.hit(ip || 'sin-ip')) throw tooMany('Hubo demasiados intentos. Espera unos minutos.');
    const result = await redeemAuthToken(db, {
      token: req.body?.token,
      password: password(req.body?.password),
      ip,
      userAgent: req.headers['user-agent'],
      now,
    });
    // El enlace llegó a su correo: el correo es suyo.
    if (result.user?.id) await empresaPorDominio(db, result.user.id, { now, ip }, { verificado: true });
    res.setHeader('Set-Cookie', sessionCookie(result.token, { secure: secureCookies }));
    res.json({ user: result.user, purpose: result.purpose });
  }));

  router.post('/password', requireUser, route(async (req, res) => {
    const { db, user, sessionId, now } = req.aula;
    await changePassword(db, {
      userId: user.id,
      sessionId,
      current: password(req.body?.current, 'current'),
      next: password(req.body?.next, 'next'),
      now,
    });
    res.json({ ok: true, message: 'Tu contraseña se actualizó. Cerramos las demás sesiones abiertas.' });
  }));

  return router;
}
