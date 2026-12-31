#!/usr/bin/env node
/**
 * ============================================================
 *  generar-correos-salas.mjs — Vista previa de los correos de las salas,
 *  los grupos de proyecto y Edvanta en territorio
 *
 *  Usa las MISMAS plantillas que envía el servidor
 *  (api/lib/aula/correos-salas.js), con datos de ejemplo, y las deja en
 *  docs/email-marketing/salas-y-grupos/ con una página para verlas juntas.
 *  Al enviar, cada dato sale de la base: la sala, la sesión, el proyecto,
 *  la iniciativa. Los datos de abajo son solo para ver el diseño.
 *
 *  Uso: node scripts/generar-correos-salas.mjs
 * ============================================================
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  correoBienvenidaGrupo, correoBienvenidaSala, correoConvocatoria, correoGrupoPublicado, correoPrimerAporte, correoSemanaSala, correoSesion,
} from '../api/lib/aula/correos-salas.js';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = join(RAIZ, 'docs', 'email-marketing', 'salas-y-grupos');
const SITIO = 'https://edvanta.co';
const ctx = { siteUrl: SITIO, bajaUrl: '#baja', interesUrl: '#quiero-participar' };
// Fechas fijas: la vista previa no cambia cada vez que se genera.
const SESION = { titulo: 'Caso: titulación de betabloqueadores', iniciaEl: '2027-01-14T23:00:00Z', minutos: 60 };
const sala = {
  id: 2, nombre: 'Insuficiencia cardíaca', descripcion: 'Los cuatro pilares, la titulación y cómo evitar que la persona vuelva al hospital.',
  area: 'farmacia-clinica', meta: 'Un caso resuelto por semana', deEdvanta: true, integrantes: 18,
};
const propia = { id: 41, nombre: 'Seguimiento en diabetes', descripcion: 'Casos de diabetes tipo 2 en droguería.', area: 'farmacia-clinica', deEdvanta: false, integrantes: 1 };
const proyecto = { id: 7, titulo: 'Adherencia en hipertensión arterial: qué funciona', tipo: 'revision-cientifica', objetivo: 'Revisar la evidencia sobre intervenciones del químico farmacéutico para mejorar la adherencia en hipertensión.' };
const iniciativa = {
  linea: 'revision-de-medicamentos', titulo: 'Jornada de revisión de medicamentos en un hogar geriátrico (ejemplo)', modalidad: 'presencial',
  descripcion: 'Ejemplo: revisión de los medicamentos de personas mayores polimedicadas, con su consentimiento y el de la institución. Se revisan duplicidades, vencidos y almacenamiento, y se orienta a cada persona.',
  lugar: 'Institución aliada', municipio: 'Municipio', departamento: 'Departamento', iniciaEl: '2027-02-06T14:00:00Z', horas: 4, cupos: 8,
  requisitos: 'Químico farmacéutico con tarjeta profesional, o estudiante de último año con supervisión.', aliado: 'Institución aliada', responsable: 'Nombre del químico farmacéutico responsable',
};

// archivo, nombre, cuándo sale, correo
const CORREOS = [
  ['01-sala-bienvenida', 'Bienvenida a la sala', '1 hora después de unirse a una sala', correoBienvenidaSala({ nombre: 'Laura Gómez', sala, sesion: SESION }, ctx)],
  ['02-sala-bienvenida-anfitrion', 'Bienvenida a quien abre una sala', '1 hora después de crear su sala', correoBienvenidaSala({ nombre: 'Laura Gómez', sala: propia, anfitrion: true }, ctx)],
  ['03-sala-primer-aporte', 'Primer aporte', 'A los 3 días, si todavía no ha escrito en la sala', correoPrimerAporte({ nombre: 'Laura Gómez', sala }, ctx)],
  ['04-sala-sesion', 'Recordatorio de la sesión', 'Entre 26 y 2 horas antes de una sesión que confirmó', correoSesion({ nombre: 'Laura Gómez', sala, sesion: SESION }, ctx)],
  ['05-sala-semana', 'Lo que pasó en la sala', 'A los 14 días sin escribir, si la sala se movió (una vez al mes)', correoSemanaSala({ nombre: 'Laura Gómez', sala, sesion: SESION, cifras: { mensajes7: 23, integrantes: 18, nuevos7: 3 } }, ctx)],
  ['06-grupo-bienvenida', 'Bienvenida al equipo de un proyecto', '1 hora después de entrar al equipo (texto según el rol)', correoBienvenidaGrupo({ nombre: 'Laura Gómez', rol: 'autor', proyecto }, ctx)],
  ['07-grupo-publicado', 'Proyecto publicado', 'Cuando el proyecto se publica', correoGrupoPublicado({ nombre: 'Laura Gómez', proyecto, constancia: { codigo: 'EDP-EJEM-PL00', tipo: 'autoria' } }, ctx)],
  ['08-convocatoria', 'Convocatoria de Edvanta en territorio', 'Al abrir la convocatoria de una iniciativa: a quien pidió esa línea', correoConvocatoria({ nombre: 'Laura Gómez', iniciativa }, ctx)],
];

mkdirSync(SALIDA, { recursive: true });
const tarjetas = CORREOS.map(([archivo, nombre, cuando, m]) => {
  writeFileSync(join(SALIDA, `${archivo}.html`), m.html);
  return `<section><p class="dia">${cuando}</p><h2>${nombre}</h2><p class="pre">Asunto: ${m.subject}</p><iframe src="${archivo}.html" title="${nombre}" loading="lazy"></iframe></section>`;
});
writeFileSync(join(SALIDA, 'index.html'), `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Correos de salas, grupos y Edvanta en territorio</title>
<style>body{margin:0;background:#EDE8F7;font-family:Inter,Segoe UI,Arial,sans-serif;color:#152D60}h1{max-width:1320px;margin:32px auto 0;padding:0 16px;font-size:28px}p.lead{max-width:1320px;margin:8px auto 0;padding:0 16px;color:#3C4658}main{max-width:1320px;margin:0 auto;padding:24px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:24px}section{background:#fff;border:1px solid #E3E7EE;border-radius:10px;padding:18px}.dia{margin:0;font-size:12px;font-weight:600;letter-spacing:1.4px;text-transform:uppercase;color:#1F666C}h2{margin:6px 0 4px;font-size:18px}.pre{margin:0 0 12px;font-size:14px;color:#3C4658}iframe{width:100%;height:900px;border:0;border-radius:8px;background:#EDE8F7}</style></head>
<body><h1>Correos de salas, grupos y Edvanta en territorio</h1><p class="lead">Salen solos desde el servidor cuando su envío está encendido en el panel (Correos › Automáticos y campañas). Todos nacen apagados. Plan y reglas: PLAN-Y-TEXTOS.md.</p><main>${tarjetas.join('')}</main></body></html>`);
console.log(`Listo: ${CORREOS.length} correos en ${SALIDA}`);
