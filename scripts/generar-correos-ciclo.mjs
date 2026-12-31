#!/usr/bin/env node
/**
 * ============================================================
 *  generar-correos-ciclo.mjs — Vista previa de los correos automáticos
 *
 *  Usa las MISMAS plantillas que envía el servidor
 *  (api/lib/aula/correos-embudo.js), con datos de ejemplo, y las deja en
 *  docs/email-marketing/ciclo/ con una página para verlas juntas.
 *  Lo que se ve aquí es exactamente lo que recibe la persona.
 *
 *  Uso: node scripts/generar-correos-ciclo.mjs
 * ============================================================
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { armarCorreo } from '../api/lib/aula/correos-embudo.js';
import { CLASES_DESTACADAS } from '../api/lib/aula/correo-clases.js';
import { correoDeInstituciones } from '../api/lib/aula/campana-instituciones.js';
import { OFERTA_CERTIFICADO, precioDelCertificado } from '../api/lib/precio-certificado.js';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = join(RAIZ, 'docs', 'email-marketing', 'ciclo');
// Datos de ejemplo. Al enviar, las clases, los minutos, la portada y el
// avance salen de la base (api/lib/aula/correo-datos.js) y el precio de
// api/lib/precio-certificado.js. Las clases de abajo son las del curso real.
const SITIO = 'https://edvanta.co';
const PRECIO_DEL_EJEMPLO = 100000; // nivel Avanzado (docs/PRECIOS.md), el de farmacoterapia
const hoy = new Date();
const o = precioDelCertificado({ certificate_price: PRECIO_DEL_EJEMPLO }, { pais: 'CO', inscritoEl: hoy, ahora: hoy });
const cursoUrl = `${SITIO}/aula/curso-de-farmacoterapia-de-la-hipertension-arterial`;
const CLASES = [
  ['Introducción al curso: la hipertensión arterial en Colombia y el rol del químico farmacéutico', 169],
  ['Definición y clasificación de la presión arterial: ESC 2024 frente a AHA/ACC 2025', 77],
  ['Medición correcta de la presión arterial: consultorio, MAPA y AMPA', 8],
  ['Estratificación del riesgo cardiovascular y daño de órgano mediado por hipertensión', 7],
  ['Umbrales de tratamiento y metas de presión arterial', 107],
  ['Caso: clasificación, riesgo y meta en una paciente con diabetes y albuminuria', 16],
].map(([titulo, minutos], i) => ({ id: i + 1, titulo, minutos, url: cursoUrl }));
const caso = { contexto: 'Paciente con presión 150/90 en consultorio y 128/78 en casa. Está ansioso y toma tres medicamentos.', pregunta: '¿Qué es más probable?' };
const aula = {
  portada: `${SITIO}/img/correos/cursos/farmacoterapia-hipertension.jpg`, accesoCompleto: false, certificadoUrl: `${cursoUrl}/certificado`,
  totalClases: 37, conVideo: true, conTexto: true, enOrden: false, unidad: { titulo: 'Unidad 1', clases: CLASES },
  posicion: 3, siguiente: { ...CLASES[2], caso },
};
const comun = { siteUrl: SITIO, nombre: 'Laura Gómez', curso: 'Curso de Farmacoterapia de la Hipertensión Arterial', cursoUrl, precio: o.precio, precioLista: o.lista, venceEl: o.venceEl, aula };
const { clase: tituloClase, exige: _exige, ...destacada } = CLASES_DESTACADAS[0];
const clase = { ...CLASES[2], ...destacada, titulo: tituloClase };

// archivo, plantilla, nombre, cuándo sale, datos propios
const CICLO = [
  ['01-registro-profesional', 'registro-profesional', 'Registro · profesionales y cursos', 'Al registrarse en /unete/profesionales o /unete/cursos', { area: 'Calidad y BPM' }],
  ['02-registro-guia', 'registro-guia', 'Registro · guías', 'Al registrarse en /unete/guias', { area: 'Farmacia clínica' }],
  ['03-registro-paciente', 'registro-paciente', 'Registro · pacientes (diseño 7)', 'Al registrarse en /unete/pacientes', { area: 'Tiroides' }],
  ['04-registro-institucion', 'registro-institucion', 'Registro · instituciones (diseño 8)', 'Al registrarse en /unete/instituciones', { institucion: 'Clínica Norte' }],
  ['05-registro-asesoria', 'registro-asesoria', 'Registro · asesorías', 'Al registrarse en /unete/asesorias', { area: 'Atención farmacéutica para pacientes' }],
  ['06-inscripcion-curso', 'inscripcion-curso', 'Inscripción al curso (diseño 1)', 'Apenas se inscribe en un curso del aula', {}],
  ['07-bienvenida-curso', 'bienvenida-curso', 'Bienvenida al curso', 'Al día siguiente de inscribirse', {}],
  ['08-recordatorio-curso', 'recordatorio-curso', 'Recordatorio', 'A los 5 días, si no ha empezado', {}],
  ['09-certificado-pagado', 'certificado-pagado', 'Certificado pagado', 'Cuando Mercado Pago aprueba el pago', {}],
  ['10-novedades', 'novedades', 'Novedades del mes', 'Cada 30 días, solo a quien aceptó novedades', { area: 'Farmacia clínica' }],
  ['11-certificado-por-vencer', 'certificado-por-vencer', 'Precio por vencer (diseño 4)', 'Cuando faltan 48 horas para que venza el precio de los 7 días', {}],
  ['12-pago-pendiente', 'pago-pendiente', 'Pago pendiente (diseño 3)', 'Dos horas después de un pago que no se completó', {}],
  ['13-curso-completado', 'curso-completado', 'Curso terminado sin certificado (diseño 6)', 'Al completar el curso sin haber pagado el certificado', { certificadoUrl: `${cursoUrl}/certificado` }],
  ['14-reactivacion-curso', 'reactivacion-curso', 'Retomar (diseño 5)', 'A los 10 días sin entrar, a mitad del curso', { avance: 8 }],
  ['15-certificado-emitido', 'certificado-emitido', 'Certificado emitido (diseño 6)', 'Al completar un curso pagado', { codigo: 'EDV-EJEMPLO', aula: { ...aula, titular: 'Laura Gómez Ruiz' } }],
  ['16-bienvenida-comunidad', 'bienvenida-comunidad', 'Grupo de apoyo', 'Al inscribirse en un grupo de /comunidades', { comunidad: 'tiroides' }],
  ['17-clase-semana', 'clase-semana', 'Clase de la semana (diseño 2)', 'APAGADO · solo con CORREO_CLASE_SEMANAL=enviar', { clase, bajaUrl: '#' }],
];

mkdirSync(SALIDA, { recursive: true });
const tarjetas = [];
const agregar = (archivo, nombre, cuando, m) => {
  writeFileSync(join(SALIDA, `${archivo}.html`), m.html);
  tarjetas.push(`<section><p class="dia">${cuando}</p><h2>${nombre}</h2><p class="pre">Asunto: ${m.subject}</p><iframe src="${archivo}.html" title="${nombre}" loading="lazy"></iframe></section>`);
};
for (const [archivo, plantilla, nombre, cuando, extra] of CICLO) agregar(archivo, nombre, cuando, armarCorreo(plantilla, { ...comun, ...extra }));
agregar('18-campana-instituciones', 'Campaña a instituciones (diseño 8)', 'APAGADA · solo con CAMPANA_INSTITUCIONES=enviar', correoDeInstituciones({ nombre: 'Laura Gómez', institucion: 'Clínica Norte' }, { siteUrl: SITIO, bajaUrl: '#' }));
writeFileSync(join(SALIDA, 'index.html'), `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Correos automáticos · Edvanta</title>
<style>body{margin:0;background:#EDE8F7;font-family:Inter,Segoe UI,Arial,sans-serif;color:#152D60}h1{max-width:1320px;margin:32px auto 0;padding:0 16px;font-size:28px}p.lead{max-width:1320px;margin:8px auto 0;padding:0 16px;color:#3C4658}main{max-width:1320px;margin:0 auto;padding:24px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:24px}section{background:#fff;border:1px solid #E3E7EE;border-radius:10px;padding:18px}.dia{margin:0;font-size:12px;font-weight:600;letter-spacing:1.4px;text-transform:uppercase;color:#1F666C}h2{margin:6px 0 4px;font-size:18px}.pre{margin:0 0 12px;font-size:14px;color:#3C4658}iframe{width:100%;height:900px;border:0;border-radius:8px;background:#EDE8F7}</style></head>
<body><h1>Correos automáticos del ciclo de vida</h1><p class="lead">Salen solos desde el servidor. Cada uno se envía una sola vez por persona. Los dos marcados como apagados no salen hasta activar su variable.</p><main>${tarjetas.join('')}</main></body></html>`);
console.log(`Vista previa del ciclo: ${tarjetas.length} correos en docs/email-marketing/ciclo/`);
