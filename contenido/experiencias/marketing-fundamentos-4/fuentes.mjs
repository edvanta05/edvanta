/**
 * Referencias de la unidad 4 del Curso de Fundamentos del Marketing
 * Farmacéutico. Los datos bibliográficos se copiaron de Europe PMC y de PubMed
 * el 23-dic-2026. Las normas se reutilizan de la unidad 1 con la misma cita.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
export { RES1896, DEC334, RES886 } from '../marketing-fundamentos-1/fuentes.mjs';
export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Clase 4.1: el plan de marketing paso a paso. */
export const MICHIE = r('Michie S, van Stralen MM, West R. The behaviour change wheel: a new method for characterising and designing behaviour change interventions. Implement Sci. 2011;6:42.', '10.1186/1748-5908-6-42');
export const SOMMARIVA = r('Sommariva S, Wimbish D, Mayes S, Makris A, Liddell V, Khaliq M. Systematic Review of Social Marketing as a Behavior Change Agent in Salt Reduction. Glob Heart. 2025;20(1):100.', '10.5334/gh.1478');
export const KITE = r('Kite J, Thomas M, Bellew B, Bauman A, Grunseit A. Mass media campaigns and the ‘file drawer problem’: A mixed methods study of how to avoid campaign failure. PLoS One. 2024;19(4):e0294372.', '10.1371/journal.pone.0294372');

/* Clase 4.2: indicadores de resultado. */
export const SABUNCU = r('Sabuncu E, David J, Bernède-Bauduin C, Pépin S, Leroy M, Boëlle PY, et al. Significant reduction of antibiotic use in the community after a nationwide campaign in France, 2002-2007. PLoS Med. 2009;6(6):e1000084.', '10.1371/journal.pmed.1000084');
export const BERNIER = r('Bernier A, Delarocque-Astagneau E, Ligier C, Vibet MA, Guillemot D, Watier L. Outpatient antibiotic use in France between 2000 and 2010: after the nationwide campaign, it is time to focus on the elderly. Antimicrob Agents Chemother. 2014;58(1):71-77.', '10.1128/AAC.01813-13');
export const GLASGOW = r('Glasgow RE, Harden SM, Gaglio B, Rabin B, Smith ML, Porter GC, et al. RE-AIM Planning and Evaluation Framework: Adapting to New Science and Practice With a 20-Year Review. Front Public Health. 2019;7:64.', '10.3389/fpubh.2019.00064');

/* Clase 4.3: proyecto final de venta libre. */
export const TAN = r('Tan R, Cvetkovski B, Kritikos V, Price D, Yan K, Smith P, et al. Identifying the hidden burden of allergic rhinitis (AR) in community pharmacy: a global phenomenon. Asthma Res Pract. 2017;3:8.', '10.1186/s40733-017-0036-z');
export const LOURENCO = r('Lourenço O, Bosnic-Anticevich S, Costa E, Fonseca JA, Menditto E, Cvetkovski B, et al. Managing Allergic Rhinitis in the Pharmacy: An ARIA Guide for Implementation in Practice. Pharmacy (Basel). 2020;8(2):E85.', '10.3390/pharmacy8020085');
export const SMITHHF = r('Smith S, Porteous T, Bond C, Francis J, Lee AJ, Lowrie R, et al. The Help for Hay Fever community pharmacy-based pilot randomised controlled trial for intermittent allergic rhinitis. NPJ Prim Care Respir Med. 2020;30(1):23.', '10.1038/s41533-020-0180-4');
