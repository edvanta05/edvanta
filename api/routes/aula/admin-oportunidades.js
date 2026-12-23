/**
 * Embudo de ventas (/api/aula/admin/oportunidades) — solo administradores.
 *
 *   GET   /                      tablero: oportunidades, etapas y cifras
 *   POST  /                      { nombre, correo, servicio, valor?, siguienteAccion?, siguienteFecha?, … }
 *   POST  /desde-solicitud/:id   { servicio, valor? }   una solicitud de la web entra al embudo
 *   PATCH /:id                   lo que cambie: datos, etapa (ganada crea la venta), motivoPerdida
 */
import express from 'express';
import { audit } from '../../lib/aula/audit.js';
import { calendarDate, email, id as idField, num, oneOf, route, str } from '../../lib/aula/http.js';
import { ETAPAS, crearOportunidad, moverOportunidad, oportunidadDeSolicitud, tableroDeVentas } from '../../lib/oportunidades.js';
import { actorOf } from './middleware.js';

const op = { optional: true };
const CAMPOS = {
  nombre: (v) => str(v, 'nombre', 'El nombre', { min: 2, max: 160 }),
  correo: (v) => email(v, 'correo'),
  telefono: (v) => str(v, 'telefono', 'El teléfono', { max: 40, ...op }),
  institucion: (v) => str(v, 'institucion', 'La institución', { max: 200, ...op }),
  servicio: (v) => str(v, 'servicio', 'Lo que se vende', { min: 2, max: 160 }),
  valor: (v) => num(v, 'valor', 'El valor', { min: 0, max: 1_000_000_000, ...op }),
  siguienteAccion: (v) => str(v, 'siguienteAccion', 'El siguiente paso', { max: 200, ...op }),
  siguienteFecha: (v) => calendarDate(v, 'siguienteFecha', 'La fecha del siguiente paso', op),
  nota: (v) => str(v, 'nota', 'La nota', { max: 2000, ...op }),
};

export function adminOportunidadesRouter() {
  const router = express.Router();

  router.get('/', route(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(await tableroDeVentas(req.aula.db, { now: req.aula.now }));
  }));

  router.post('/', route(async (req, res) => {
    const { db, ip } = req.aula;
    const datos = Object.fromEntries(Object.entries(CAMPOS).map(([k, leer]) => [k, leer(req.body?.[k])]));
    const o = await crearOportunidad(db, datos, actorOf(req));
    await audit(db, { actor: actorOf(req), action: 'ventas.oportunidad', entityType: 'oportunidad', entityId: o.id, summary: `Oportunidad «${o.servicio}» con ${o.correo}`, ip });
    res.status(201).json(o);
  }));

  router.post('/desde-solicitud/:id', route(async (req, res) => {
    const { db, ip } = req.aula;
    const o = await oportunidadDeSolicitud(db, idField(req.params.id), {
      servicio: CAMPOS.servicio(req.body?.servicio), valor: CAMPOS.valor(req.body?.valor),
    }, actorOf(req));
    await audit(db, { actor: actorOf(req), action: 'ventas.oportunidad', entityType: 'oportunidad', entityId: o.id, summary: `Solicitud ${o.solicitudId} al embudo de ventas: «${o.servicio}»`, ip });
    res.status(201).json(o);
  }));

  router.patch('/:id', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    const cambios = {};
    for (const [k, leer] of Object.entries(CAMPOS)) if (req.body?.[k] !== undefined) cambios[k] = leer(req.body[k]);
    if (req.body?.etapa !== undefined) cambios.etapa = oneOf(req.body.etapa, 'etapa', 'La etapa', Object.keys(ETAPAS));
    if (req.body?.motivoPerdida !== undefined) cambios.motivoPerdida = str(req.body.motivoPerdida, 'motivoPerdida', 'El motivo', { min: 3, max: 300, ...op });
    const { antes, ahora, venta } = await moverOportunidad(db, idField(req.params.id), cambios, { actor: actorOf(req), now });
    await audit(db, {
      actor: actorOf(req), action: venta ? 'ventas.oportunidad_ganar' : 'ventas.oportunidad_mover', entityType: 'oportunidad', entityId: ahora.id,
      summary: venta ? `Venta ganada: «${ahora.servicio}» a ${ahora.correo} por ${ahora.valor} COP`
        : antes.etapa === ahora.etapa ? `Oportunidad «${ahora.servicio}» actualizada` : `«${ahora.servicio}»: ${ETAPAS[antes.etapa]} → ${ETAPAS[ahora.etapa]}`,
      reason: ahora.motivoPerdida, ip,
    });
    res.json(ahora);
  }));

  return router;
}
