/**
 * Cómo se dice en voz alta lo que en la clase está escrito.
 *
 * Se aplica en orden sobre el texto sin citas ni negritas. Al agregar una
 * sigla nueva, corre `node scripts/generar-audio-clases.mjs <paquete> --guion`
 * y lee el resultado: el comando avisa de las siglas que no están aquí.
 */
export const REGLAS = [
  // La sigla entre paréntesis repite lo que se acaba de decir.
  [/hemoglobina glicosilada \(HbA1c\)/gi, 'hemoglobina glicosilada'],
  [/tasa de filtración glomerular \(TFG\)/gi, 'tasa de filtración glomerular'],
  // Unidades, de la más larga a la más corta.
  [/ml\/min\/1,73\s?m²/gi, 'mililitros por minuto por uno coma setenta y tres metros cuadrados'],
  [/\bmg\/dl\b/gi, 'miligramos por decilitro'],
  [/\bg\/dl\b/gi, 'gramos por decilitro'],
  [/\bmg\/g\b/g, 'miligramos por gramo'],
  [/\bmmol\/l\b/gi, 'milimoles por litro'],
  [/\bmg\/kg\b/g, 'miligramos por kilo'],
  [/\bml\/min\b/gi, 'mililitros por minuto'],
  [/\b1 mg\b/g, '1 miligramo'],
  [/\bmg\b/g, 'miligramos'],
  [/\b(?:mcg|µg)\b/g, 'microgramos'],
  [/\b1 g\b/g, '1 gramo'],
  [/(\d) g\b/g, '$1 gramos'],
  [/\bkg\b/g, 'kilos'],
  [/(\d)[\s\u00a0]?%/g, '$1 por ciento'],
  // Cifras: 1.500 se dice «mil quinientos».
  [/(\d)\.(?=\d{3}\b)/g, '$1'],
  [/(\d)\s?[–-]\s?(?=\d)/g, '$1 a '],
  [/≥\s?/g, 'mayor o igual que '], [/≤\s?/g, 'menor o igual que '],
  [/\s>\s?(?=\d)/g, ' mayor que '], [/\s<\s?(?=\d)/g, ' menor que '],
  // Siglas.
  [/\bADA[/-]EASD\b/g, 'ADA y EASD'],
  [/\bADA[/-]KDIGO\b/g, 'ADA y KDIGO'],
  [/\bKDOQI\b/g, 'kadoki'],
  [/\bCYP3A4\b/g, 'sip tres a cuatro'],
  [/\bALT\b/g, 'a ele te'],
  [/\bAST\b/g, 'a ese te'],
  [/\bSAVOR(-TIMI 53)?\b/g, 'seivor'],
  [/\bNT-proBNP\b/g, 'ene te pro be ene pe'],
  [/\bEASD\b/g, 'e a ese de'],
  [/\bADOPT\b/g, 'adopt'],
  [/\bK-?ATP\b/g, 'ka a te pe'],
  [/\bATP\b/g, 'a te pe'],
  [/\bPET\b/g, 'pet'],
  [/\bGRADE\b/g, 'greid'],
  [/\b(los|Los|unos|algunos|estos|dos) iSGLT2\b/g, '$1 inhibidores de ese ge ele te dos'],
  [/\biSGLT2\b/g, 'inhibidor de ese ge ele te dos'],
  [/\bSGLT2\b/g, 'ese ge ele te dos'],
  [/\biDPP-?4\b/g, 'inhibidor de de pe pe cuatro'],
  [/\bDPP-?4\b/g, 'de pe pe cuatro'],
  [/\bGLP-?1\b/g, 'ge ele pe uno'],
  [/\bGIP\b/g, 'gip'],
  [/\bHbA1c\b/g, 'hemoglobina glicosilada'],
  [/\bB12\b/g, 'be doce'],
  [/\bTFG\b/g, 'tasa de filtración glomerular'],
  [/\bERC\b/g, 'enfermedad renal crónica'],
  [/\bCKD-EPI\b/g, 'ce ka de épi'],
  [/\bKDIGO\b/g, 'kadigo'],
  [/\bUKPDS\b/g, 'u ka pe de ese'],
  [/\bMHRA\b/g, 'eme hache erre a'],
  [/\bIECA\b/g, 'ieca'],
  [/\bARA[- ]?(?:II|2)\b/g, 'ara dos'],
  [/\bECA\b/g, 'eca'],
  [/\bAINE\b/g, 'aine'],
  [/\bACR\b/g, 'a ce erre'],
  [/\bEMA\b/g, 'ema'],
  [/\bFDA\b/g, 'efe de a'],
  [/\bINVIMA\b/g, 'Invima'],
  [/\bPPAR(?:-?gamma|-?γ|γ)\b/gi, 'pe par gamma'],
  [/\bCAROLINA\b/g, 'Carolina'],
  [/\bMEN[- ]?2\b/g, 'men dos'],
  [/\bMEN\b/g, 'men'],
  [/\bNPH\b/g, 'ene pe hache'],
  [/\bU-?100\b/g, 'u cien'],
  [/\bU-?200\b/g, 'u doscientos'],
  [/\bU-?300\b/g, 'u trescientos'],
  [/\bLP\b/g, 'ele pe'],
  [/\bXR\b/g, 'equis erre'],
  [/\bER\b/g, 'e erre'],
  [/\bINR\b/g, 'i ene erre'],
  [/\bNOIAN\b/g, 'noian'],
  [/\bMODY\b/g, 'modi'],
  [/\bGAD\b/g, 'gad'],
  [/\bFINDRISC\b/g, 'findrisc'],
  [/\bLDL\b/g, 'ele de ele'],
  [/\bACCORD\b/g, 'acord'],
  [/\bBPROAD\b/g, 'bi pro ad'],
  [/\bTITR\b/g, 'te i te erre'],
  [/\bTIR\b/g, 'te i erre'],
  [/\bA1C\b/g, 'a uno ce'],
  [/\bA2\b/g, 'a dos'],
  [/\bMA\b/g, 'eme a'],
  [/\bHE\b/g, 'hache e'],
  // Signos que no se leen. Tras una cita que ya cierra con «?» o «!» sobra el punto.
  [/([?!…])»\./g, '$1'],
  [/[«»“”"]/g, ''],
  [/\s\/\s/g, ' o '],
];

/** Siglas que el modelo ya dice bien tal como están. */
export const SE_LEEN_BIEN = new Set(['ADA', 'OMS', 'LADA', 'VIH']);

export function pronunciar(texto) {
  return REGLAS.reduce((t, [patron, dicho]) => t.replace(patron, dicho), texto).replace(/[ \u00a0]+/g, ' ').trim();
}

/** Siglas que quedaron sin regla: hay que decidir cómo se dicen. */
export const siglasSinRegla = (dicho) => [...new Set(dicho.match(/\b[A-ZÁÉÍÓÚÑ][A-Z0-9ÁÉÍÓÚÑ-]{1,}\b/g) || [])].filter((s) => !SE_LEEN_BIEN.has(s) && !/^(?:II|III|IV)$/.test(s));
