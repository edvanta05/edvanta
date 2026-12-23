/**
 * ============================================================
 *  xlsx.js — Escribir un libro de Excel (.xlsx) sin dependencias
 *
 *  Un .xlsx es un ZIP con XML. Aquí solo lo que usan los reportes del
 *  panel: varias hojas, encabezado fijo, anchos, fechas, pesos, enteros,
 *  porcentajes, negrita y fórmulas con su valor ya calculado (se ven bien
 *  también en la vista previa del celular, que no calcula).
 *
 *  libro([{ nombre, columnas: [{ titulo, ancho, formato }], filas, fijas }])
 *    · celda: número, texto, Date, null o { v, f, formato, negrita }
 *      (f = fórmula sin «=», v = su valor calculado).
 *    · formatos: 'texto' | 'pesos' | 'entero' | 'decimal' | 'porcentaje' | 'fecha'
 *
 *  Los textos van como texto: nunca se interpretan como fórmula, aunque
 *  empiecen por «=» (un nombre de cliente no puede ejecutar nada).
 * ============================================================
 */
import { deflateRawSync } from 'node:zlib';

const TABLA_CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = TABLA_CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

function zip(archivos) {
  const partes = [];
  const central = [];
  let desde = 0;
  for (const [nombre, texto] of archivos) {
    const ruta = Buffer.from(nombre, 'utf8');
    const datos = Buffer.from(texto, 'utf8');
    const comp = deflateRawSync(datos);
    const comun = Buffer.alloc(26);
    comun.writeUInt16LE(20, 0);
    comun.writeUInt16LE(0x0800, 2); // nombres en UTF-8
    comun.writeUInt16LE(8, 4);
    comun.writeUInt16LE(0, 6);
    comun.writeUInt16LE(0x21, 8); // 1-ene-1980: el mismo contenido da el mismo archivo
    comun.writeUInt32LE(crc32(datos), 10);
    comun.writeUInt32LE(comp.length, 14);
    comun.writeUInt32LE(datos.length, 18);
    comun.writeUInt16LE(ruta.length, 22);
    comun.writeUInt16LE(0, 24);
    const local = Buffer.concat([Buffer.from([0x50, 0x4b, 3, 4]), comun, ruta, comp]);
    partes.push(local);
    const cola = Buffer.alloc(14);
    cola.writeUInt32LE(desde, 10);
    central.push(Buffer.concat([Buffer.from([0x50, 0x4b, 1, 2, 20, 0]), comun, cola, ruta]));
    desde += local.length;
  }
  const dir = Buffer.concat(central);
  const fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0);
  fin.writeUInt16LE(archivos.length, 8);
  fin.writeUInt16LE(archivos.length, 10);
  fin.writeUInt32LE(dir.length, 12);
  fin.writeUInt32LE(desde, 16);
  return Buffer.concat([...partes, dir, fin]);
}

const esc = (v) => String(v)
  // Caracteres de control que el XML no admite.
  // eslint-disable-next-line no-control-regex
  .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 0 → A, 25 → Z, 26 → AA. */
export function letra(i) {
  let s = '';
  for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}

const FORMATOS = ['texto', 'pesos', 'entero', 'decimal', 'porcentaje', 'fecha'];
const NUMFMT = { texto: 0, pesos: 164, entero: 3, decimal: 4, porcentaje: 165, fecha: 166 };
// Estilos: los seis formatos normales, los seis en negrita y el encabezado.
const ENCABEZADO = FORMATOS.length * 2;
const estilo = (formato, negrita) => FORMATOS.indexOf(formato) + (negrita ? FORMATOS.length : 0);

const ESTILOS = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0;[Red]\\-&quot;$&quot;#,##0"/><numFmt numFmtId="165" formatCode="0.0%"/><numFmt numFmtId="166" formatCode="dd/mm/yyyy"/></numFmts><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF152D60"/></patternFill></fill></fills><borders count="2"><border/><border><top style="thin"><color rgb="FFC9D4E6"/></top></border></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="${ENCABEZADO + 1}">${
  [0, 1].flatMap((f) => FORMATOS.map((k) => `<xf numFmtId="${NUMFMT[k]}" fontId="${f}" fillId="0" borderId="${f}" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1"/>`)).join('')
}<xf numFmtId="0" fontId="2" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf></cellXfs></styleSheet>`;

// Excel cuenta los días desde el 30-dic-1899.
const serie = (fecha) => Math.round((fecha.getTime() / 86400000 + 25569) * 1e6) / 1e6;

function celda(ref, valor, columna) {
  const c = valor !== null && typeof valor === 'object' && !(valor instanceof Date) ? valor : { v: valor };
  if (c.v === null || c.v === undefined || c.v === '') { if (!c.f) return ''; }
  const formato = c.formato || columna.formato || 'texto';
  const s = c.encabezado ? ENCABEZADO : estilo(formato, c.negrita);
  if (c.v instanceof Date) return `<c r="${ref}" s="${s}"><v>${serie(c.v)}</v></c>`;
  if (c.f) return `<c r="${ref}" s="${s}"><f>${esc(c.f)}</f><v>${Number(c.v) || 0}</v></c>`;
  if (typeof c.v === 'number' && Number.isFinite(c.v)) return `<c r="${ref}" s="${s}"><v>${c.v}</v></c>`;
  return `<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${esc(c.v).slice(0, 32000)}</t></is></c>`;
}

function hojaXml({ columnas, filas, fijas = 0 }) {
  const todas = [columnas.map((c) => ({ v: c.titulo, encabezado: true })), ...filas];
  const cuerpo = todas.map((fila, i) => `<row r="${i + 1}"${i ? '' : ' ht="24" customHeight="1"'}>${
    fila.map((v, j) => celda(`${letra(j)}${i + 1}`, v, columnas[j] || {})).join('')}</row>`).join('');
  const panel = `<pane${fijas ? ` xSplit="${fijas}"` : ''} ySplit="1" topLeftCell="${letra(fijas)}2" activePane="${fijas ? 'bottomRight' : 'bottomLeft'}" state="frozen"/>`;
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0" showGridLines="0">${panel}</sheetView></sheetViews><cols>${
  columnas.map((c, i) => `<col min="${i + 1}" max="${i + 1}" width="${c.ancho || 14}" customWidth="1"/>`).join('')
}</cols><sheetData>${cuerpo}</sheetData></worksheet>`;
}

/** @returns {Buffer} el archivo .xlsx */
export function libro(hojas) {
  const nombres = hojas.map((h) => esc(String(h.nombre).replace(/[\\/?*[\]:]/g, ' ').slice(0, 31)));
  const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  return zip([
    ['[Content_Types].xml', `${X}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${hojas.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `${X}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${nombres.map((n, i) => `<sheet name="${n}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><calcPr fullCalcOnLoad="1"/></workbook>`],
    ['xl/_rels/workbook.xml.rels', `${X}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${hojas.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${R}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${hojas.length + 1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', ESTILOS],
    ...hojas.map((h, i) => [`xl/worksheets/sheet${i + 1}.xml`, hojaXml(h)]),
  ]);
}
