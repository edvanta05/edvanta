/**
 * Referencias de la unidad 4 del Curso de Visita Médica y Comunicación
 * Basada en Evidencia. Los datos bibliográficos se copiaron de PubMed y
 * Europe PMC el 23-dic-2026. Las que ya citan otras unidades se reutilizan
 * con la misma cita. Cada clase importa las que cita y las numera según su
 * propio orden.
 */
export { RES1896, LEE } from '../marketing-fundamentos-1/fuentes.mjs';
export { OMS1988 } from '../marketing-promocion-1/fuentes.mjs';
export { LARKIN } from '../marketing-visita-1/fuentes.mjs';
export { RES15321, MINTZES2013 } from '../marketing-visita-2/fuentes.mjs';
export { ROME, DOMLYN, HERMES } from '../marketing-visita-3/fuentes.mjs';
export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Clase 4.1: planificación del territorio y frecuencia de visita. */
export const SCHAFFER = r('Schaffer AL, Gisev N, Blyth FM, Buckley NA, Currow D, Dobbins TA, et al. Opioid prescribing patterns among medical practitioners in New South Wales, Australia. Drug Alcohol Rev. 2023;42(6):1472-1481.', '10.1111/dar.13675');
export const WORTHINGTON = r('Worthington HC, Cheng L, Majumdar SR, Morgan SG, Raymond CB, Soumerai SB, et al. The impact of a physician detailing and sampling program for generic atorvastatin: an interrupted time series analysis. Implement Sci. 2017;12(1):141.', '10.1186/s13012-017-0671-z');
export const LIEB = r('Lieb K, Scheurich A. Contact between doctors and the pharmaceutical industry, their perceptions, and the effects on prescribing habits. PLoS One. 2014;9(10):e110130.', '10.1371/journal.pone.0110130');

/* Clase 4.2: visita remota y omnicanalidad. */
export const ZIELINSKA = r('Zielińska M, Hermanowski T. Sources of Information on Medicinal Products Among Physicians - A Survey Conducted Among Primary Care Physicians in Poland. Front Pharmacol. 2021;12:801845.', '10.3389/fphar.2021.801845');
export const JAWAID = r('Jawaid M, Ahmed SJ. Pharmaceutical Digital Marketing and Its Impact on Healthcare Physicians of Pakistan: A National Survey. Cureus. 2018;10(6):e2789.', '10.7759/cureus.2789');
export const BOUNTHAVONG = r('Bounthavong M, Shayegani R, Manning JM, Marin J, Spoutz P, Hoffman JD, et al. Comparison of virtual to in-person academic detailing on naloxone prescribing rates at three U.S. Veterans Health Administration regional networks. Int J Med Inform. 2022;161:104712.', '10.1016/j.ijmedinf.2022.104712');
export const SCHJOTT = r('Schjøtt J, Steen IL, Espnes KA, Riedel B. Self-perceived learning outcomes of virtual and in-person academic detailing among general practitioners in Norway. Basic Clin Pharmacol Toxicol. 2024;134(2):284-289.', '10.1111/bcpt.13961');
export const NAZARI = r('Nazari JL, Kulbokas V, Smart MH, Hensle TR, Lee TA, Pickard AS. Implementation of virtual academic detailing in North America: A qualitative study. J Eval Clin Pract. 2024;30(4):693-702.', '10.1111/jep.13997');
export const MCDOUGAL = r('McDougal SJ, Sylla L, Ramirez V, Stekler JD. Virtual Academic Detailing for HIV Care and Prevention: A Systematic Review. Curr HIV/AIDS Rep. 2026;23(1):39.', '10.1007/s11904-026-00809-9');

/* Clase 4.3: proyecto final, preparar y simular una visita completa. */
export const BARTLETT = r('Bartlett A, Pace J, Arora A, Penm J. Self-Reflection and Peer-Assessments Effect on Pharmacy Students’ Performance at Simulated Counselling Sessions. Pharmacy (Basel). 2022;11(1):5.', '10.3390/pharmacy11010005');
export const NAJSTROM = r('Najström M, Oscarsson M, Ljunggren I, Ramnerö J. Comparing self-assessment and instructor ratings: a study on communication and interviewing skills in psychology student training. BMC Med Educ. 2025;25(1):219.', '10.1186/s12909-025-06783-x');
export const TYRRELL = r('Tyrrell EG, Sandhu SK, Berry K, Ghannam SF, Lewis SA, Crowfoot D, et al. Web-Based AI-Driven Virtual Patient Simulator Versus Actor-Based Simulation for Teaching Consultation Skills: Multicenter Randomized Crossover Study. JMIR Form Res. 2025;9:e71667.', '10.2196/71667');
