/**
 * ============================================================
 *  correos-iniciativas.js — /api/correos/iniciativas
 *
 *   GET   muestra las líneas de Edvanta en territorio con sus casillas y
 *         el texto que se acepta. No registra nada: los filtros de
 *         seguridad del correo (Outlook, antivirus) abren los enlaces solos.
 *   POST  registra las líneas marcadas con su evidencia
 *         (lib/aula/iniciativas.js).
 *
 *  El enlace lleva el id del envío y su firma: sin el correo de la persona
 *  en la dirección. `l` marca de entrada una línea (opcional).
 * ============================================================
 */
import express, { Router } from 'express';
import { esc } from '../lib/aula/correo-diseno.js';
import { clientIp } from '../lib/aula/security.js';
import {
  AUTORIZACION_INICIATIVAS, CLAVES_DE_LINEA, LINEAS, PROGRAMA, registrarInteres, verificarFirmaDeIniciativas,
} from '../lib/aula/iniciativas.js';
import { pagina } from './correos-baja.js';

const ESTILO = `<style>
fieldset{border:0;margin:0 0 18px;padding:0}
label.l{display:flex;gap:12px;align-items:flex-start;border:1px solid #E3E7EE;border-radius:8px;padding:14px;margin:0 0 10px;cursor:pointer}
label.l input{width:20px;height:20px;margin:3px 0 0;flex:none}
label.l b{display:block;color:#14213D;font-size:16px;line-height:23px}
label.l span{display:block;font-size:14px;line-height:21px;color:#3C4658}
p.aut{font-size:14px;line-height:21px;color:#3C4658}
.sr{position:absolute;left:-9999px}
</style>`;

export function crearRutasDeIniciativas({ db, secreto, siteUrl = 'https://edvanta.co' }) {
  const router = Router();
  const sitio = String(siteUrl).replace(/\/+$/, '');
  const leer = (req) => ({ id: String(req.query.i ?? ''), firma: String(req.query.t ?? ''), linea: String(req.query.l ?? '') });
  const invalido = (res) => res.status(400).type('html').send(pagina({
    sitio,
    titulo: 'Este enlace no es válido',
    texto: 'Puede estar incompleto. Copia el enlace completo del correo o escríbenos por WhatsApp al +57 300 633 2244.',
  }));

  const formulario = (id, firma, marcada, aviso = '') => `${ESTILO}${aviso}
<form method="post" action="?i=${id}&amp;t=${firma}">
<fieldset><legend class="sr">Líneas</legend>
${CLAVES_DE_LINEA.map((c) => `<label class="l"><input type="checkbox" name="linea" value="${c}"${c === marcada ? ' checked' : ''}><span><b>${esc(LINEAS[c].nombre)}</b><span>${esc(LINEAS[c].resumen)}</span><span><em>Para:</em> ${esc(LINEAS[c].quien)}</span></span></label>`).join('\n')}
</fieldset>
<p class="aut">${esc(AUTORIZACION_INICIATIVAS.texto)} <a href="${sitio}/tratamiento-de-datos">Leer la política</a>.</p>
<button type="submit">Quiero participar</button>
</form>`;

  router.get('/iniciativas', (req, res) => {
    res.set('Cache-Control', 'no-store');
    const { id, firma, linea } = leer(req);
    if (!verificarFirmaDeIniciativas(id, firma, secreto)) return invalido(res);
    return res.type('html').send(pagina({
      sitio,
      titulo: `${PROGRAMA.nombre}: ¿en qué quieres participar?`,
      texto: `${esc(PROGRAMA.lema)} Marca las líneas que te interesan. Cuando haya una jornada con fecha, lugar y cupos, te escribimos primero. Cada jornada tiene un químico farmacéutico responsable y no usa datos de pacientes.`,
      formulario: formulario(id, firma, LINEAS[linea] ? linea : null),
    }));
  });

  router.post('/iniciativas', express.urlencoded({ extended: false, limit: '8kb' }), async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const { id, firma } = leer(req);
    if (!verificarFirmaDeIniciativas(id, firma, secreto)) return invalido(res);
    try {
      const r = await registrarInteres(db, Number(id), req.body?.linea, { ip: clientIp(req), agente: req.get('user-agent') || null });
      if (r.sinLineas) {
        return res.status(400).type('html').send(pagina({
          sitio,
          titulo: 'Marca al menos una línea',
          texto: 'Elige una o varias líneas para que sepamos de qué convocatorias avisarte.',
          formulario: formulario(id, firma, null),
        }));
      }
      if (!r.ok) return invalido(res);
      const nombres = r.lineas.map((l) => esc(LINEAS[l].nombre.toLowerCase())).join(', ');
      if (r.prueba) {
        return res.type('html').send(pagina({
          sitio,
          titulo: 'Prueba: así termina la inscripción',
          texto: `Este enlace es de un correo de prueba, así que no se registró nada. A quien reciba el correo real, esta página le confirma que le avisaremos de: ${nombres}.`,
        }));
      }
      return res.type('html').send(pagina({
        sitio,
        titulo: 'Listo, ya estás en la lista',
        texto: `Gracias por querer sumar. Te escribiremos cuando haya una jornada de: ${nombres}, con su fecha, lugar, cupos y requisitos. Si cambias de opinión, cada correo trae un enlace para dejar de recibirlos. Mientras tanto, sigue en tus <a href="${sitio}/aula/salas">salas de estudio</a>.`,
      }));
    } catch (e) {
      console.error(JSON.stringify({ level: 'error', msg: 'No se registró un interés en iniciativas', error: e.message }));
      return res.status(500).type('html').send(pagina({
        sitio,
        titulo: 'No pudimos registrar tu respuesta',
        texto: 'Inténtalo de nuevo en un momento o escríbenos por WhatsApp al +57 300 633 2244.',
      }));
    }
  });

  return router;
}
