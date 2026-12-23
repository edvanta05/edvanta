/**
 * Referencias de la unidad 2 del Curso de Fundamentos del Marketing
 * Farmacéutico. Los artículos se copiaron de PubMed el 23-dic-2026 y se
 * leyeron en su texto completo de PMC; la Resolución 8430 de 1993 se leyó en
 * el PDF del Ministerio de Salud ese mismo día. Cada clase importa las que
 * cita y las numera según su propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';
export { RES1896, DEC334, RES2881, LEE } from '../marketing-fundamentos-1/fuentes.mjs';
export { OMS1988 } from '../marketing-promocion-1/fuentes.mjs';

/* Normas colombianas. */
export const RES8430 = { cita: 'Ministerio de Salud. Resolución 8430 de 1993, por la cual se establecen las normas científicas, técnicas y administrativas para la investigación en salud. Artículos 2, 8, 11, 14 y 15. Bogotá: Ministerio de Salud; 4 de octubre de 1993.', url: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/RESOLUCION-8430-DE-1993.PDF' };

/* Investigar antes de comunicar. */
export const BUSETTO = r('Busetto L, Wick W, Gumbinger C. How to use and assess qualitative research methods. Neurol Res Pract. 2020;2:14.', '10.1186/s42466-020-00059-z');
export const GOLDER = r('Golder S, Bach M, O\'Connor K, Gross R, Hennessy S, Gonzalez Hernandez G. Public Perspectives on Anti-Diabetic Drugs: Exploratory Analysis of Twitter Posts. JMIR Diabetes. 2021;6(1):e24681.', '10.2196/24681');
export const GRIES = r('Gries KS, Fastenau J. Using a digital patient powered research network to identify outcomes of importance to patients with multiple myeloma. J Patient Rep Outcomes. 2020;4(1):74.', '10.1186/s41687-020-00242-5');

/* Segmentación. */
export const CHONG = r('Chong JL, Lim KK, Matchar DB. Population segmentation based on healthcare needs: a systematic review. Syst Rev. 2019;8(1):202.', '10.1186/s13643-019-1105-6');
export const HORNE = r('Horne R, Chapman SC, Parham R, Freemantle N, Forbes A, Cooper V. Understanding patients\' adherence-related beliefs about medicines prescribed for long-term conditions: a meta-analytic review of the Necessity-Concerns Framework. PLoS One. 2013;8(12):e80633.', '10.1371/journal.pone.0080633');
export const LUBLOY = r('Lublóy Á. Factors affecting the uptake of new medicines: a systematic literature review. BMC Health Serv Res. 2014;14:469.', '10.1186/1472-6963-14-469');
export const SZCZESNIAK = r('Szczesniak RD, Pestian T, Duan LL, Li D, Stamper S, Ferrara B, et al. Data driven decision making to characterize clinical personas of parents of children with cystic fibrosis: a mixed methods study. BMC Pulm Med. 2020;20(1):174.', '10.1186/s12890-020-01202-x');

/* Posicionamiento y propuesta de valor. */
export const OSIPENKO = r('Osipenko L, Potey P, Perez B, Kupryjanczuk A, Angelov F, Schuster A, et al. Provenance and Clinical Benefit of Medicines Introduced to the French Market, 2008 to 2018. JAMA Intern Med. 2024;184(1):46-52.', '10.1001/jamainternmed.2023.6249');
export const KRANZ = r('Kranz P, McGauran N, Ünal C, Kaiser T. Results of health technology assessments of orphan drugs in Germany: lack of added benefit, evidence gaps, and persisting unmet medical needs. Int J Technol Assess Health Care. 2024;40(1):e68.', '10.1017/S026646232400062X');
export const HAAG = r('Haag S, Junge L, Lotz F, McGauran N, Paulides M, Potthast R, et al. Results on patient-reported outcomes are underreported in summaries of product characteristics for new drugs. J Patient Rep Outcomes. 2021;5(1):127.', '10.1186/s41687-021-00402-1');
export const HAKARIYA = r('Hakariya H, Ozaki A, Hashimoto T, Moriarty F, Maeda H, Tanimoto T. Added Therapeutic Benefits of Top-Selling Drugs in Japan: A Cross-Sectional Study Using Health Technology Assessment. Clin Transl Sci. 2025;18(6):e70243.', '10.1111/cts.70243');
export const VOKINGER = r('Vokinger KN, Kesselheim AS, Glaus CEG, Hwang TJ. Therapeutic Value of Drugs Granted Accelerated Approval or Conditional Marketing Authorization in the US and Europe From 2007 to 2021. JAMA Health Forum. 2022;3(8):e222685.', '10.1001/jamahealthforum.2022.2685');
