/**
 * Lo que el nombre de un archivo sugiere sobre una pieza de campo. Es solo
 * una sugerencia: quien carga la revisa antes de guardar.
 *
 * Ante la duda, la pieza queda para médicos y en borrador: así nada sale a
 * la calle ni llega al equipo por un nombre mal leído.
 */
const llano = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ').trim();

export const extensionDe = (nombre) => (/\.([a-z0-9]+)$/i.exec(nombre)?.[1] || '').toLowerCase();

const CODIGO = /(?<![A-Za-z0-9])[A-Z]{2,4}-[A-Z]{2,3}-\d{3,}(?!\d)/;

const TIPO = [
  ['triptico', /\btriptico\b/],
  ['lamina', /\blaminas?\b/],
  ['ficha', /\bfichas?\b/],
  ['video', /\bvideo\b/],
  ['formato', /\b(formato|formulario|plantilla)\b/],
  ['guia', /\b(guia|cartilla|manual)\b/],
];
const INTERNO = /\b(cartilla|capacitacion|entrenamiento|interno|interna|plan|marketing|mercadeo|dialogo|guion|objeciones|smpc|claims)\b/;
const PACIENTE = /\bpacientes?\b/;

/** «LIRATIDA_ficha-comercial (1).pdf» → «LIRATIDA ficha comercial». */
export function tituloDe(nombre) {
  const t = String(nombre || '').normalize('NFC')
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/(\s*\(\d+\))+$/, '')
    .replace(CODIGO, ' ')
    .replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return (t ? t[0].toUpperCase() + t.slice(1) : 'Material').slice(0, 160);
}

/** Dos títulos son el mismo aunque cambien tildes, guiones o mayúsculas. */
export const mismoTitulo = (a, b) => llano(a) === llano(b);

export function clasificarMaterial(nombre) {
  const n = llano(nombre);
  const interno = INTERNO.test(n);
  return {
    title: tituloDe(nombre),
    code: CODIGO.exec(nombre)?.[0] || '',
    kind: extensionDe(nombre) === 'mp4' ? 'video' : TIPO.find(([, r]) => r.test(n))?.[0] || 'otro',
    audience: interno ? 'interno' : PACIENTE.test(n) ? 'paciente' : 'medico',
    status: interno ? 'publicado' : 'borrador',
  };
}

/** Los canales con que nace la pieza: lo interno se estudia en el aula y no va a la consulta. */
export const canalesDe = (audience) => ({
  mostrar: audience !== 'interno', imprimir: audience !== 'interno', correo: false, mensajeria: false, redes: false,
});
