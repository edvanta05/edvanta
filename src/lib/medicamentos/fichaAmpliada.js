/**
 * Contenido ordenado de una ficha ampliada. Lo usan la página
 * (MedicamentoFicha.jsx) y el HTML estático (scripts/seo-rutas-fijas.mjs),
 * para que las dos digan lo mismo.
 *
 * La cita [1] va solo en lo que sale del prospecto. «Cómo tomarlo», los
 * controles y las señales de urgencia suman consejo farmacéutico.
 */
import { FICHAS_AMPLIADAS } from '../../data/medicamentos/ampliadas.js';
import { IMAGENES_AMPLIADAS } from '../../data/medicamentos/imagenesAmpliadas.js';

/** La cita va antes del punto final. */
const citar = (t) => `${t.replace(/\.$/, '')} [1].`;

const NOTA = 'Reúne lo que dice el prospecto y consejos farmacéuticos generales. Tu fórmula y tu equipo de salud mandan.';

const datosAmpliados = (slug) => (Object.hasOwn(FICHAS_AMPLIADAS, slug) ? FICHAS_AMPLIADAS[slug] : null);

const juntas = new WeakMap();
/** La ficha con su texto ampliado adentro: así Studio edita las dos partes como una sola página. */
export function conAmpliada(ficha) {
  const f = ficha && datosAmpliados(ficha.slug);
  if (!f) return ficha;
  if (!juntas.has(ficha)) juntas.set(ficha, { ...ficha, ampliada: f });
  return juntas.get(ficha);
}

export function fichaAmpliada(slug, f = datosAmpliados(slug)) {
  if (!f) return null;
  const im = IMAGENES_AMPLIADAS[slug];
  const p = f.prospecto;
  return {
    secciones: [
      { titulo: 'Qué es y para qué sirve', parrafos: [citar(f.que), 'Según el prospecto, se usa para [1]:'], lista: f.usos },
      { titulo: 'Quién no debe tomarlo', tono: 'ojo', parrafos: ['Avisa antes de tomarlo si tienes o tuviste algo de esta lista [1]:'], lista: f.evitar },
      { titulo: 'Cómo tomarlo', lista: f.tomar, nota: NOTA },
      { titulo: 'Si olvidas una dosis', parrafos: [f.olvido] },
      { titulo: 'Qué se controla', lista: f.controles },
      { titulo: 'Combinaciones que debes contar', parrafos: ['No es la lista completa [1]. Muestra siempre todo lo que tomas, también lo que compras sin fórmula y las plantas.'], tabla: f.interacciones },
      { titulo: 'Efectos secundarios frecuentes', parrafos: ['El prospecto describe estos [1]:'], lista: f.frecuentes },
      { titulo: 'Cuándo buscar atención de inmediato', tono: 'ojo', lista: f.urgente },
      { titulo: 'Embarazo y lactancia', parrafos: [citar(f.embarazo)] },
      { titulo: 'Cómo guardarlo', parrafos: [`${citar(f.guardar)} Revisa también lo que dice la caja que compraste.`] },
    ],
    preguntas: f.preguntas,
    imagen: im ? { ...im, pie: f.imagen[1] } : null,
    fuentes: [
      {
        texto: `Agencia Española de Medicamentos y Productos Sanitarios (AEMPS). Prospecto: información para el usuario. ${p.nombre} [Internet]. Madrid: AEMPS${p.revision ? `; revisión de ${p.revision}` : ''} [citado ${p.citado}]. Disponible en: `,
        url: p.url,
      },
      ...(im ? [{ texto: `${im.credito.fuente}. Disponible en: `, url: im.credito.url }] : []),
    ],
  };
}

const esc = (t) => String(t ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/** El mismo contenido en HTML, para la página estática. */
export function htmlDeFichaAmpliada(slug) {
  const f = fichaAmpliada(slug);
  if (!f) return '';
  const lista = (l) => (l ? `<ul>${l.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '');
  const parrafos = (l = []) => l.map((t) => `<p>${esc(t)}</p>`).join('');
  const im = f.imagen;
  const figura = im
    ? `<figure><img src="${im.src}" alt="${esc(im.alt)}" width="${im.ancho}" height="${im.alto}" loading="lazy" decoding="async" style="max-width:100%;height:auto" /><figcaption>${esc(im.pie)} Imagen: <a href="${esc(im.credito.url)}">${esc(im.credito.fuente)}</a>. Licencia <a href="${im.credito.urlLicencia}">${im.credito.licencia}</a>. ${esc(im.credito.cambios || '')}</figcaption></figure>`
    : '';
  return `${f.secciones.map((s, i) => `<section><h2>${s.titulo}</h2>${parrafos(s.parrafos)}${lista(s.lista)}${s.tabla ? `<table><thead><tr><th>Medicamento o producto</th><th>Qué puede pasar</th></tr></thead><tbody>${s.tabla.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>` : ''}${s.nota ? `<p>${s.nota}</p>` : ''}${i === 0 ? figura : ''}</section>`).join('\n')}
<section><h2>Preguntas frecuentes</h2>${f.preguntas.map(([q, r]) => `<h3>${esc(q)}</h3><p>${esc(r)}</p>`).join('')}</section>
<section><h2>Fuentes</h2><ol>${f.fuentes.map((x) => `<li>${esc(x.texto)}<a href="${esc(x.url)}">${esc(x.url)}</a></li>`).join('')}</ol><p>El prospecto es español. En Colombia prevalece el inserto aprobado por el INVIMA para el producto que compraste.</p></section>
<p>Información educativa. No es consejo médico ni ficha técnica.</p>`;
}
