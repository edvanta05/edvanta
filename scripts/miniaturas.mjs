import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { publicado } from './lib/contenido-studio.mjs';
import { miniatura, temas } from '../api/lib/miniaturas.js';

const personalizadas = new Set(publicado().items.filter(c => c.seo?.imagen).map(c => c.ruta.replace(/\/$/, '')));
function meta(html, campo, valor) {
  const patron = new RegExp('(<meta (?:property|name)="(?:og|twitter):' + campo + '" content=")[^"]*(")', 'g');
  return html.replace(patron, (_, inicio, fin) => inicio + valor + fin);
}
function recorrer(dir) {
  for (const archivo of readdirSync(dir, { withFileTypes: true })) {
    const f = join(dir, archivo.name);
    if (archivo.isDirectory()) { recorrer(f); continue; }
    if (!f.endsWith('.html')) continue;
    const ruta = '/' + relative('dist', f).replaceAll('\\', '/').replace(/(^|\/)index\.html$|^inicio\.html$|\.html$/g, '');
    if (personalizadas.has(ruta)) continue;
    const html = readFileSync(f, 'utf8');
    const titulo = html.match(/property="og:title" content="([^"]+)"/)?.[1] || '';
    const nuevo = meta(html, 'image', miniatura(ruta, titulo));
    if (nuevo !== html) writeFileSync(f, nuevo);
  }
}
recorrer('dist');

// Misma app y mismos permisos. Las copias del aula solo difieren en las etiquetas sociales.
const titulos = {
  "inicio": "Formación farmacéutica",
  "sistema": "La calidad como sistema",
  "calidad": "Gestión de calidad",
  "certificado": "Certificación profesional",
  "cursos": "Cursos de farmacia",
  "asma": "Asma y EPOC",
  "auditoria": "Auditoría de calidad",
  "tiroides": "Salud tiroidea",
  "diabetes": "Diabetes",
  "marketing": "Marketing farmacéutico",
  "bpm": "Buenas prácticas de manufactura",
  "riesgo": "Gestión del riesgo",
  "hta": "Hipertensión arterial",
  "corazon": "Salud cardiovascular",
  "farmacia": "Servicios farmacéuticos",
  "normas": "Regulación farmacéutica",
  "comunidad": "Comunidad Edvanta",
  "ciencia": "Investigación y desarrollo",
  "clinica": "Farmacia clínica",
  "seguridad": "Seguridad del medicamento",
  "infecciones": "Control de infecciones",
  "medicamentos": "Vademécum",
  "farmacologia": "Farmacología",
  "hospital": "Farmacia hospitalaria",
  "guias": "Guías y libros de farmacia",
  "magistral": "Preparaciones magistrales",
  "atencion": "Atención farmacéutica",
  "empleo": "Desarrollo profesional",
  "blog": "Artículos de farmacia",
  "pacientes": "Salud y bienestar",
  "alimentacion": "Alimentación y salud",
  "aula": "Aula virtual"
};
const base = readFileSync('dist/index.html', 'utf8').replace(/<meta property="og:url"[^>]*>/g, '');
mkdirSync('dist/aula/previas', { recursive: true });
for (const tema of Object.keys(temas)) {
  const img = '/img/social/' + tema + '-v2.jpg';
  if (!existsSync('dist' + img)) throw Error(img);
  const clase = tema === 'sistema';
  let html = meta(base.replace('</head>', '<meta name="edvanta:aula" content="1"></head>'), 'image', 'https://edvanta.co' + img);
  html = meta(html, 'title', titulos[tema] + ' | Edvanta');
  html = meta(html, 'description', clase ? 'Clase introductoria del curso de Gestión de Calidad Farmacéutica. Descubre cómo se conectan los procesos de un sistema de calidad.' : 'Accede al aula de Edvanta para continuar tu formación farmacéutica.');
  writeFileSync('dist/aula/previas/' + tema + '.html', html);
}
