/**
 * Panel del Aula · Ebooks
 *
 *   POST /api/aula/admin/ebooks/codigo-de-subida
 *
 * Da a un administrador un código para subir los PDF de los ebooks a la
 * venta (PUT /api/admin/ebooks/:id, cabecera x-ebooks-token). Dura 6 horas,
 * solo abre la subida de ebooks y queda en la bitácora. Así no hace falta
 * entregar el ADMIN_TOKEN ni tocar las variables del servidor.
 */
import express from 'express';
import { audit } from '../../lib/aula/audit.js';
import { route } from '../../lib/aula/http.js';
import { crearCodigoDeSubida } from '../../lib/ebooks.js';
import { actorOf } from './middleware.js';

export function adminEbooksRouter() {
  const router = express.Router();

  router.post('/codigo-de-subida', route(async (req, res) => {
    const hecho = crearCodigoDeSubida();
    if (!hecho) return res.status(503).json({ error: 'El servidor no tiene clave para firmar (JWT_SECRET).' });
    await audit(req.aula.db, {
      actor: actorOf(req),
      action: 'ebooks.codigo_subida',
      entityType: 'ebooks',
      summary: `Código para subir PDF de ebooks, vence ${hecho.vence}`,
      ip: req.aula.ip,
    });
    res.set('Cache-Control', 'no-store');
    return res.json(hecho);
  }));

  return router;
}
