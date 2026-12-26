#!/usr/bin/env node
/**
 * Auditoría contra la plantilla final (docs/PLANTILLA-CLASE.md).
 *
 * Clases: mide cada clase vigente del catálogo con las mismas reglas que
 * exige revisar-clases-texto.mjs (piezas, citas Vancouver, imágenes y tono
 * para escuchar). Solo una clase «lista» puede pasar a audio.
 * Resto del sitio (vademécum, casos, exámenes, fichas y artículos): cuenta
 * qué piezas comparables trae cada página. Esas páginas no tienen todavía
 * una plantilla obligatoria propia; aquí solo se mide, no se aprueba.
 *
 * Escribe docs/auditoria-aula/plantilla-final-{clases,cursos,contenidos}.csv
 * y plantilla-final.md. Uso: node scripts/auditar-plantilla-final.mjs
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { catalogoLocal, clasesDelCatalogo, raiz } from './lib/catalogo-local.mjs';
import { conPlantilla, revisarPlantilla } from '../api/lib/plantilla-clase.js';
import { sinCitas } from '../api/lib/citas-vancouver.js';
import { articulos as ARTICULOS } from '../src/data/articulos.js';
import { CASOS } from '../src/data/casosClinicos/index.js';
import { EXAMENES } from '../src/data/examenes/index.js';
import { FICHAS } from '../src/data/medicamentos/fichas.js';
import { fichaAmpliada } from '../src/lib/medicamentos/fichaAmpliada.js';
import { MONOGRAFIAS } from '../src/data/vademecum/index.js';
import { puedeIndexarse } from '../src/lib/seo/indexabilidad.js';

/** Frases que el generador automático repite en cientos de clases. */
const GENERICO = /"titulo":"Paso \d+"|Registro del paso|no como un dato aislado|La evidencia y el registro son parte de la respuesta|Una escena profesional que represente|¿Cuál es la decisión profesional más sólida\?/;
export const ESTADOS = {
  lista: 'Lista para audio',
  ajustes: 'Plantilla final con ajustes',
  propia: 'Formato anterior, contenido propio',
  generica: 'Formato anterior, contenido genérico',
  sin: 'Sin experiencia de clase',
};

const palabras = (t) => String(t).split(/\s+/).filter(Boolean).length;
function tono(d) {
  const lectura = (d.secciones || []).flatMap((s) => s.parrafos).join(' ');
  const oido = sinCitas([d.bienvenida?.texto, d.objetivo, d.gancho?.texto, lectura].filter(Boolean).join(' ')).replaceAll('**', '');
  const frases = oido.split(/(?<=[.!?])\s+/).map(palabras);
  const media = frases.reduce((s, x) => s + x, 0) / Math.max(1, frases.length);
  return [
    media > 16 && `frases de ${media.toFixed(1)} palabras en promedio; máximo 16`,
    /\([^)]*\)/.test(oido) && 'paréntesis en la lectura',
    /[≥≤→×<>]|\S\/\S/.test(oido.replaceAll('mg/dL', '')) && 'signos en la lectura',
  ].filter(Boolean);
}

const db = await catalogoLocal();
const clases = (await clasesDelCatalogo(db)).map((c) => {
  const d = c.bloques.filter((b) => b.type === 'experiencia').at(-1)?.data || null;
  const base = { curso_id: c.curso_id, curso: c.curso, unidad_n: c.unidad_orden, unidad: c.unidad, clase_id: c.clase_id, clase: c.clase };
  if (!d) return { ...base, estado: 'sin', falta: '', portada: '' };
  if (!conPlantilla(d)) return { ...base, estado: GENERICO.test(JSON.stringify(d)) ? 'generica' : 'propia', falta: '', portada: '' };
  const falta = [
    ...revisarPlantilla(d), ...tono(d),
    ...(d.ilustraciones || []).filter((m) => !existsSync(path.join(raiz, 'public', m.src))).map((m) => `no existe ${m.src}`),
  ];
  const portada = (d.ilustraciones || []).find((m) => m.despuesDe === 0)?.tipo || '';
  return { ...base, estado: falta.length ? 'ajustes' : 'lista', falta: falta.join(' | '), portada };
});

const cursos = [...Map.groupBy(clases, (c) => c.curso_id)].map(([, xs]) => {
  const n = Object.fromEntries(Object.keys(ESTADOS).map((k) => [k, xs.filter((x) => x.estado === k).length]));
  return { curso: xs[0].curso, clases: xs.length, ...n, faltan: xs.length - n.lista };
}).sort((a, b) => (a.faltan === 0) - (b.faltan === 0) || b.lista / b.clases - a.lista / a.clases || a.curso.localeCompare(b.curso, 'es'));

const lista = (x) => (Array.isArray(x) ? x : Object.values(x));
const pieza = (tipo, x, texto, extra) => ({
  tipo, slug: x.slug, titulo: x.titulo || x.title || x.nombre,
  citas: /\[\d+(?:[,-]\s?\d+)*\](?!\()/.test(texto), ...extra,
});
const conImagen = (x) => /"[^"]*\.(?:webp|png|jpe?g|svg)"/i.test(JSON.stringify(x));
const contenidos = [
  ...lista(MONOGRAFIAS).map((x) => pieza('Vademécum', x, JSON.stringify(x), { referencias: x.referencias.length, imagenes: conImagen(x), indexable: '' })),
  ...lista(CASOS).map((x) => pieza('Casos clínicos', x, JSON.stringify(x), { referencias: x.referencias.length, imagenes: conImagen(x), indexable: '' })),
  ...lista(EXAMENES).map((x) => pieza('Exámenes', x, JSON.stringify(x), { referencias: x.fuentes.length, imagenes: conImagen(x), indexable: '' })),
  ...lista(FICHAS).map((x) => {
    const larga = fichaAmpliada(x.slug);
    return pieza('Fichas rápidas', x, JSON.stringify(larga || x), { referencias: larga?.fuentes.length || 0, imagenes: Boolean(larga?.imagen), indexable: '' });
  }),
  ...ARTICULOS.map((x) => {
    const f = x.mdPath && path.join(raiz, 'public', x.mdPath);
    const md = f && existsSync(f) ? readFileSync(f, 'utf8') : '';
    const fuentes = md.split(/^## (?:Fuentes|Referencias|Bibliografía).*$/m)[1]?.split(/^## /m)[0] || '';
    return pieza('Artículos', x, md, {
      referencias: (fuentes.match(/^\s*(?:[-*]|\d+\.)\s/gm) || []).length,
      imagenes: /!\[[^\]]*\]\(/.test(md), indexable: puedeIndexarse(x), carpeta: String(x.mdPath || '(sin .md)').split('/').at(-2),
    });
  }),
];

const csv = (filas) => {
  const k = [...new Set(filas.flatMap(Object.keys))];
  return `${[k, ...filas.map((f) => k.map((c) => f[c] ?? ''))].map((r) => r.map((v) => (/[",\n]/.test(v) ? `"${String(v).replaceAll('"', '""')}"` : v)).join(',')).join('\n')}\n`;
};
const cuenta = (xs, f) => xs.filter(f).length;
const total = Object.fromEntries(Object.keys(ESTADOS).map((k) => [k, cuenta(clases, (c) => c.estado === k)]));
const pct = (n, t) => `${((100 * n) / t).toFixed(1).replace('.', ',')} %`;
const grupos = [
  ...Map.groupBy(contenidos.filter((c) => c.tipo !== 'Artículos'), (c) => c.tipo),
  ['Artículos indexables', contenidos.filter((c) => c.tipo === 'Artículos' && c.indexable)],
  ['Artículos fuera de Google (noindex)', contenidos.filter((c) => c.tipo === 'Artículos' && !c.indexable)],
];
const md = `# Auditoría contra la plantilla final

Generada con \`node scripts/auditar-plantilla-final.mjs\` sobre el catálogo que resulta de aplicar \`api/migrations\`. No ve lo que se haya editado a mano en producción.

## Clases

| Estado | Clases | Parte |
|---|---:|---:|
${Object.entries(ESTADOS).map(([k, n]) => `| ${n} | ${total[k]} | ${pct(total[k], clases.length)} |`).join('\n')}
| **Total** | **${clases.length}** | |

**Faltan ${clases.length - total.lista} clases** para que todas puedan pasar a audio. «Lista» quiere decir que pasa las reglas automáticas, no que Karla la haya leído.

## Por curso

| Curso | Clases | Listas | Con ajustes | Anterior propio | Anterior genérico | Sin experiencia | Faltan |
|---|---:|---:|---:|---:|---:|---:|---:|
${cursos.map((c) => `| ${c.curso} | ${c.clases} | ${c.lista} | ${c.ajustes} | ${c.propia} | ${c.generica} | ${c.sin} | ${c.faltan} |`).join('\n')}

## Lo demás del sitio

Estas páginas no tienen todavía una plantilla obligatoria. Se mide si traen citas numeradas en el texto, referencias al final e imágenes en el contenido.

| Contenido | Páginas | Con citas numeradas | Con referencias | Con imagen en el contenido | Con las tres |
|---|---:|---:|---:|---:|---:|
${grupos.map(([n, xs]) => `| ${n} | ${xs.length} | ${cuenta(xs, (x) => x.citas)} | ${cuenta(xs, (x) => x.referencias)} | ${cuenta(xs, (x) => x.imagenes)} | ${cuenta(xs, (x) => x.citas && x.referencias && x.imagenes)} |`).join('\n')}
`;
const salida = path.join(raiz, 'docs', 'auditoria-aula');
writeFileSync(path.join(salida, 'plantilla-final-clases.csv'), csv(clases.map((c) => ({ ...c, estado: ESTADOS[c.estado] }))));
writeFileSync(path.join(salida, 'plantilla-final-cursos.csv'), csv(cursos));
writeFileSync(path.join(salida, 'plantilla-final-contenidos.csv'), csv(contenidos));
writeFileSync(path.join(salida, 'plantilla-final.md'), md);
console.log(md);
await db.close();
