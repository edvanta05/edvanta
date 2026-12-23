/**
 * Referencias de la unidad 2 del Curso de Publicidad y Promoción Ética de
 * Medicamentos. Los artículos se copiaron de Europe PMC el 23-dic-2026 y se
 * leyeron en su texto completo de PMC; las normas, en la compilación jurídica
 * del INVIMA ese mismo día. Las normas y criterios que ya cita la unidad 1 se
 * reutilizan con la misma cita. Cada clase importa las que cita y las numera
 * según su propio orden.
 */
export { RES1896, OMS1988 } from '../marketing-promocion-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Qué debe decir un anuncio de venta libre. */
export const MARTINEZ = r('Martinez-De la Torre A, Weiler S, Bräm DS, Allemann SS, Kupferschmidt H, Burden AM. National Poison Center Calls Before vs After Availability of High-Dose Acetaminophen (Paracetamol) Tablets in Switzerland. JAMA Netw Open. 2020;3(10):e2022897.', '10.1001/jamanetworkopen.2020.22897');
export const CATLIN = r('Catlin JR, Brass EP. The Effectiveness of Nonprescription Drug Labels in the United States: Insights from Recent Research and Opportunities for the Future. Pharmacy (Basel). 2018;6(4):119.', '10.3390/pharmacy6040119');
export const GELL = r('Gell S, Dave S, Willis E, Vitale EJ, Woloshin S, Heiss R. Prescription Drug Promotion by Social Media Influencers: A Systematic Scoping Review. JAMA Netw Open. 2026;9(3):e262738.', '10.1001/jamanetworkopen.2026.2738');

/* Revisión de piezas. */
export const SANTIAGO = r('Santiago MG, Bucher HC, Nordmann AJ. Accuracy of drug advertisements in medical journals under new law regulating the marketing of pharmaceutical products in Switzerland. BMC Med Inform Decis Mak. 2008;8:61.', '10.1186/1472-6947-8-61');
export const ZETTERQVIST2013 = r('Zetterqvist AV, Mulinari S. Misleading advertising for antidepressants in Sweden: a failure of pharmaceutical industry self-regulation. PLoS One. 2013;8(5):e62609.', '10.1371/journal.pone.0062609');
export const MENA = r('Mena MB, Sisa I, Teran E. Misleading Advertising of Health-Related Products in Ecuador during the COVID-19 Pandemic. Diseases. 2022;10(4):91.', '10.3390/diseases10040091');

/* Productos frontera. */
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });
export const DEC3249 = norma('Ministerio de la Protección Social. Decreto 3249 de 2006, por el cual se reglamenta la fabricación, comercialización, envase, rotulado o etiquetado, régimen de registro sanitario, de control de calidad, de vigilancia sanitaria y control sanitario de los suplementos dietarios. Artículos 2, 21, 24 y 25, modificados por los Decretos 3863 de 2008 y 272 de 2009.', 'decreto_3249_2006');
export const DEC1156 = norma('Ministerio de Salud y Protección Social. Decreto 1156 de 2018, por el cual se reglamenta el régimen de registro sanitario de productos fitoterapéuticos. Artículo 3.', 'decreto_1156_2018');
export const DEC833 = { cita: 'Comunidad Andina. Decisión 833 de 2018, armonización de legislaciones en materia de productos cosméticos. Artículos 2, 3, 48 y 49. Gaceta Oficial del Acuerdo de Cartagena 3450; 26 de noviembre de 2018.', url: 'https://normograma.invima.gov.co/compilacion/docs/decision_comisioncandina_dec833.htm' };
export const TUCKER = r('Tucker J, Fischer T, Upjohn L, Mazzera D, Kumar M. Unapproved Pharmaceutical Ingredients Included in Dietary Supplements Associated With US Food and Drug Administration Warnings. JAMA Netw Open. 2018;1(6):e183337.', '10.1001/jamanetworkopen.2018.3337');
export const CRAWFORD = r('Crawford C, Avula B, Lindsey AT, Walter A, Katragunta K, Khan IA, et al. Analysis of Select Dietary Supplement Products Marketed to Support or Boost the Immune System. JAMA Netw Open. 2022;5(8):e2226040.', '10.1001/jamanetworkopen.2022.26040');
export const NICOLUSSI = r('Nicolussi S, Drewe J, Butterweck V, Meyer zu Schwabedissen HE. Clinical relevance of St. John\'s wort drug interactions revisited. Br J Pharmacol. 2020;177(6):1212-26.', '10.1111/bph.14936');
