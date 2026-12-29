/**
 * Estrategia comercial (/api/aula/admin/estrategia) — solo administradores.
 *
 *   GET  /acciones                      qué hacer ahora, y lo ya atendido
 *   POST /acciones                      { clave, estado, titulo }
 *   GET  /pronostico                    cierre del mes, próximos meses y días raros
 *   GET  /clientes                      grupos, cohortes, conversión, compras juntas
 *   GET  /clientes/:grupo               personas de un grupo
 *   POST /clientes/:grupo/etiquetar     { etiqueta }
 *   GET  /propension                    probabilidad de compra a 30 días
 *   POST /propension/etiquetar          { etiqueta, cuantas }
 *   GET  /cursos?dias=                  embudo de cada curso
 *   GET  /campanas?dias=&ventana=       campañas, canales y atribución
 *   POST /campanas · PUT /campanas/:id
 *   POST /campanas/:id/inversion        { fecha, valor, tercero? }  → gasto en Finanzas
 *   POST /campanas/:id/enlaces · DELETE /enlaces/:id
 *   GET  /momento                       días y horas de clics y compras
 *   GET  /correos?dias=
 *   GET  /experimentos · POST /experimentos · POST /experimentos/:id/terminar
 *   GET  /excel?dias=
 */
import express from 'express';
import { audit } from '../../lib/aula/audit.js';
import { badRequest, bogotaYmd, route } from '../../lib/aula/http.js';
import { acciones, marcarAccion } from '../../lib/aula/estrategia/acciones.js';
import { borrarEnlace, crearEnlace, guardarCampana, mejorMomento, registrarInversion, tableroDeCampanas } from '../../lib/aula/estrategia/campanas.js';
import { clientes, etiquetarCorreos, etiquetarGrupo, personasDelGrupo } from '../../lib/aula/estrategia/clientes.js';
import { rendimientoDeCorreos } from '../../lib/aula/estrategia/correos.js';
import { cursos } from '../../lib/aula/estrategia/cursos.js';
import { crearExperimento, listarExperimentos, terminarExperimento } from '../../lib/aula/estrategia/experimentos.js';
import { informeExcel } from '../../lib/aula/estrategia/informe.js';
import { propension } from '../../lib/aula/estrategia/propension.js';
import { pronostico, vigilancia } from '../../lib/aula/estrategia/ventas.js';
import { actorOf } from './middleware.js';

export function adminEstrategiaRouter() {
  const router = express.Router();
  const con = (req) => ({ actor: actorOf(req), ip: req.aula.ip, now: req.aula.now });
  const diasDe = (req, porDefecto = 90) => Math.min(365, Math.max(7, Number.parseInt(req.query.dias, 10) || porDefecto));

  // Cifras y personas del negocio: que ningún intermediario las guarde.
  router.use((_req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });

  router.get('/acciones', route(async (req, res) => { res.json(await acciones(req.aula.db, { now: req.aula.now })); }));
  router.post('/acciones', route(async (req, res) => { res.json(await marcarAccion(req.aula.db, req.body, con(req))); }));

  router.get('/pronostico', route(async (req, res) => {
    const { db, now } = req.aula;
    const [p, series] = await Promise.all([pronostico(db, { now }), vigilancia(db, { now })]);
    res.json({ ...p, series });
  }));

  router.get('/clientes', route(async (req, res) => { res.json(await clientes(req.aula.db, { now: req.aula.now })); }));
  router.get('/clientes/:grupo', route(async (req, res) => { res.json(await personasDelGrupo(req.aula.db, req.params.grupo, { now: req.aula.now })); }));
  router.post('/clientes/:grupo/etiquetar', route(async (req, res) => { res.json(await etiquetarGrupo(req.aula.db, req.params.grupo, req.body?.etiqueta, con(req))); }));

  router.get('/propension', route(async (req, res) => { res.json(await propension(req.aula.db, { now: req.aula.now })); }));
  router.post('/propension/etiquetar', route(async (req, res) => {
    const cuantas = Math.min(1000, Math.max(1, Number.parseInt(req.body?.cuantas, 10) || 50));
    const p = await propension(req.aula.db, { now: req.aula.now, limite: cuantas });
    if (!p.listo) throw badRequest('Todavía no hay datos suficientes para esta lista.');
    res.json(await etiquetarCorreos(req.aula.db, p.personas.map((x) => x.correo), req.body?.etiqueta, { ...con(req), de: 'Más probabilidad de comprar' }));
  }));

  router.get('/cursos', route(async (req, res) => { res.json(await cursos(req.aula.db, { dias: diasDe(req), now: req.aula.now })); }));

  router.get('/campanas', route(async (req, res) => {
    const ventana = [7, 14, 30, 60, 90].includes(Number(req.query.ventana)) ? Number(req.query.ventana) : 30;
    res.json(await tableroDeCampanas(req.aula.db, { dias: diasDe(req), ventana, now: req.aula.now }));
  }));
  router.post('/campanas', route(async (req, res) => { res.status(201).json(await guardarCampana(req.aula.db, req.body, con(req))); }));
  router.put('/campanas/:id', route(async (req, res) => { res.json(await guardarCampana(req.aula.db, req.body, { ...con(req), id: req.params.id })); }));
  router.post('/campanas/:id/inversion', route(async (req, res) => { res.status(201).json(await registrarInversion(req.aula.db, req.params.id, req.body, con(req))); }));
  router.post('/campanas/:id/enlaces', route(async (req, res) => { res.status(201).json(await crearEnlace(req.aula.db, req.params.id, req.body, con(req))); }));
  router.delete('/enlaces/:id', route(async (req, res) => { res.json(await borrarEnlace(req.aula.db, req.params.id, con(req))); }));

  router.get('/momento', route(async (req, res) => { res.json(await mejorMomento(req.aula.db, { now: req.aula.now })); }));
  router.get('/correos', route(async (req, res) => { res.json(await rendimientoDeCorreos(req.aula.db, { dias: diasDe(req), now: req.aula.now })); }));

  router.get('/experimentos', route(async (req, res) => { res.json({ items: await listarExperimentos(req.aula.db, { now: req.aula.now }) }); }));
  router.post('/experimentos', route(async (req, res) => { res.status(201).json(await crearExperimento(req.aula.db, req.body, con(req))); }));
  router.post('/experimentos/:id/terminar', route(async (req, res) => { res.json(await terminarExperimento(req.aula.db, req.params.id, req.body, con(req))); }));

  router.get('/excel', route(async (req, res) => {
    const { db, ip, now } = req.aula;
    const dias = diasDe(req);
    const archivo = await informeExcel(db, { dias, now });
    await audit(db, { actor: actorOf(req), action: 'estrategia.exportar', entityType: 'estrategia', summary: `Informe de estrategia comercial (${dias} días) en Excel`, ip });
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="edvanta-estrategia-${bogotaYmd(now)}.xlsx"`);
    res.send(archivo);
  }));

  return router;
}
