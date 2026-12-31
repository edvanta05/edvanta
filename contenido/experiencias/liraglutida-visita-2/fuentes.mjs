/**
 * Referencias de la unidad 2 del Curso de liraglutida para visitadores
 * médicos. Las citas se armaron con los datos de Europe PMC el 26-dic-2026.
 * Las fichas técnicas europeas se leyeron completas ese mismo día.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const web = (cita, url) => ({ cita, url });

/* Ya citadas en la unidad 1. */
export { ZHENG, TILINCA, POPOVICIU, JALLEH, OMS_FALSIFICADOS } from '../liraglutida-visita-1/fuentes.mjs';

/* Farmacología y farmacocinética. */
export const ABOELELA = r('Aboelela O, Hazim C, Kabalan J, Macfarlane B, Ching C, Palm D, et al. Comparative review of the pharmacokinetics and pharmacodynamics of GLP-1 receptor agonists. Eur J Clin Pharmacol. 2026;82(12):311.', '10.1007/s00228-026-04234-0');
export const MIN = r('Min JS, Jo SJ, Lee S, Kim DY, Kim DH, Lee CB, et al. A comprehensive review on the pharmacokinetics and drug-drug interactions of approved GLP-1 receptor agonists and a dual GLP-1/GIP receptor agonist. Drug Des Devel Ther. 2025;19:3509-3537.', '10.2147/DDDT.S506957');
export const WANG = r('Wang L, Wang N, Zhang W, Cheng X, Yan Z, Shao G, et al. Therapeutic peptides: current applications and future directions. Signal Transduct Target Ther. 2022;7(1):48.', '10.1038/s41392-022-00904-4');
export const TAMAYO = r('Tamayo-Trujillo R, Ruiz-Pozo VA, Cadena-Ullauri S, Guevara-Ramírez P, Paz-Cruz E, Zambrano-Villacres R, et al. Molecular mechanisms of semaglutide and liraglutide as a therapeutic option for obesity. Front Nutr. 2024;11:1398059.', '10.3389/fnut.2024.1398059');

/* Fichas técnicas europeas de la liraglutida 6 mg/mL: la de diabetes tipo 2
   y la de manejo del peso. Se citan por su título oficial; el texto de las
   clases nombra la molécula, no la marca. */
export const EMA_DIABETES = web('European Medicines Agency. Victoza: EPAR - product information [Internet]. Ámsterdam: EMA; actualizado el 20 de octubre de 2026 [consultado el 26 de diciembre de 2026].', 'https://www.ema.europa.eu/en/documents/product-information/victoza-epar-product-information_en.pdf');
export const EMA_PESO = web('European Medicines Agency. Saxenda: EPAR - product information [Internet]. Ámsterdam: EMA; actualizado el 31 de julio de 2025 [consultado el 26 de diciembre de 2026].', 'https://www.ema.europa.eu/en/documents/product-information/saxenda-epar-product-information_en.pdf');

/* Lo aprobado en Colombia: conceptos de la Comisión Revisora del INVIMA, leídos
   completos en el PDF de cada acta el 31-dic-2026. */
export const INVIMA_DIABETES_2026 = web('Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora. Acta No. 01 de 2026 SEMPB, primera parte, numeral 3.6.3, liraglutida para diabetes tipo 2 [Internet]. Bogotá: INVIMA; 2026 [consultado el 31 de diciembre de 2026].', 'https://invima.gov.co/biblioteca/download/144037');
export const INVIMA_PESO_2025 = web('Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora. Acta No. 01 de 2025 SEMPB, segunda parte, numeral 3.6.15, liraglutida para manejo del peso [Internet]. Bogotá: INVIMA; 2025 [consultado el 31 de diciembre de 2026].', 'https://invima.gov.co/legacy-files/medicamentos_sala_especializada_medicamentos_sintesis/acta_no._01_de_2025_sempb_segunda_parte.pdf');

/* Titulación, tolerancia y errores de medicación. */
export const GORGOJO = r('Gorgojo-Martínez JJ, Mezquita-Raya P, Carretero-Gómez J, Castro A, Cebrián-Cuenca A, de Torres-Sánchez A, et al. Clinical recommendations to manage gastrointestinal adverse events in patients treated with Glp-1 receptor agonists: a multidisciplinary expert consensus. J Clin Med. 2022;12(1):145.', '10.3390/jcm12010145');
export const GAW = r('Gaw CE, Hays HL, Kemp CA, Kistamgari S, Spiller HA, Rine NI, et al. Glucagon-like peptide-1 receptor agonist cases reported to United States poison centers, 2017-2022. J Med Toxicol. 2024;20(2):193-204.', '10.1007/s13181-024-00999-x');

/* La pluma, la conservación y la técnica de inyección. */
export const EMA_ILEGALES = web('European Medicines Agency. Warning about sharp rise in illegal medicines sold in the EU [Internet]. Ámsterdam: EMA; 3 de septiembre de 2025 [consultado el 26 de diciembre de 2026].', 'https://www.ema.europa.eu/en/news/warning-about-sharp-rise-illegal-medicines-sold-eu');
export const ASHRAF = r('Ashraf AR, Mackey TK, Schmidt J, Kulcsár G, Vida RG, Li J, et al. Safety and risk assessment of no-prescription online semaglutide purchases. JAMA Netw Open. 2024;7(8):e2428280.', '10.1001/jamanetworkopen.2024.28280');
export const STERCKX = r('Sterckx M, De Keyser L. Euglycemic ketoacidosis following the use of counterfeit semaglutide for weight loss. Cureus. 2026;18(1):e102627.', '10.7759/cureus.102627');
export const MADER = r('Mader JK, Fornengo R, Hassoun A, Heinemann L, Kulzer B, Monica M, et al. Relationship between lipohypertrophy, glycemic control, and insulin dosing: a systematic meta-analysis. Diabetes Technol Ther. 2024;26(5):351-362.', '10.1089/dia.2023.0491');
export const YU = r('Yu J, Wang H, Zhou M, Zhu M, Hang J, Shen M, et al. A hypothesis on the progression of insulin-induced lipohypertrophy: an integrated result of high-frequency ultrasound imaging and blood glucose control of patients. Diagnostics (Basel). 2023;13(9):1515.', '10.3390/diagnostics13091515');
export const KAUFMANN = r('Kaufmann B, Boulle P, Berthou F, Fournier M, Beran D, Ciglenecki I, et al. Heat-stability study of various insulin types in tropical temperature conditions: new insights towards improving diabetes care. PLoS One. 2021;16(2):e0245372.', '10.1371/journal.pone.0245372');
export const KLONOFF = r('Klonoff DC, Berard L, Franco DR, Gentile S, Gomez OV, Hussein Z, et al. Advance insulin injection technique and education with FITTER Forward expert recommendations. Mayo Clin Proc. 2025;100(4):682-699.', '10.1016/j.mayocp.2025.01.004');
export const MARASSI = r('Marassi V, Macis M, Giordani S, Ferrazzano L, Tolomelli A, Roda B, et al. Application of Af4-multidetection to liraglutide in its formulation: preserving and representing native aggregation. Molecules. 2022;27(17):5485.', '10.3390/molecules27175485');
