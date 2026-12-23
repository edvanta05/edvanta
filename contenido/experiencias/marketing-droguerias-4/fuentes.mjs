/**
 * Referencias de la unidad 4 del Curso de Marketing en Droguerías y Farmacias.
 * Los datos bibliográficos se copiaron de PubMed y Europe PMC el 23-dic-2026.
 * Las normas se reutilizan de otros cursos de la escuela con la misma cita.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
export { RES1896, DEC334 } from '../marketing-fundamentos-1/fuentes.mjs';
export { DEC2200SF } from '../marketing-droguerias-1/fuentes.mjs';
export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';
export { RES2881 } from '../marketing-fundamentos-1/fuentes.mjs';
export { HAKONSEN } from '../marketing-droguerias-2/fuentes.mjs';
export { JACOBSEN } from '../marketing-droguerias-3/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Clase 4.1: domicilios, venta en línea y droguerías digitales. */
export const LONG = r('Long CS, Kumaran H, Goh KW, Bakrin FS, Ming LC, Rehman IU, et al. Online Pharmacies Selling Prescription Drugs: Systematic Review. Pharmacy (Basel). 2022;10(2):42.', '10.3390/pharmacy10020042');
export const SATHEESH2026 = r('Satheesh G, Nandakumar K, Palafox B, Joseph J, Panda SN, Nambiar D, et al. Variation and gaps in online pharmacy regulation: a comparative review of regulations across 12 countries. BMJ Public Health. 2026;4(3):e004309.', '10.1136/bmjph-2025-004309');
export const SATHEESH2025 = r('Satheesh G, Masibo S, Tiruttani SK, Khayoni I, Palafox B, Nambiar D, et al. The good, the bad, and the ugly: Compliance of e-pharmacies serving India and Kenya with regulatory requirements and best practices. PLOS Glob Public Health. 2025;5(2):e0004202.', '10.1371/journal.pgph.0004202');
export const ZHANG = r('Zhang L, Zhang Y, He L, Ruan Z, Wang S, Hu C. Risk identification and intervention of cold-chain pharmaceutical delivery in internet hospitals based on the HFMEA framework. Front Med (Lausanne). 2026;13:1999126.', '10.3389/fmed.2026.1999126');

/* Clase 4.2: alianzas con laboratorios y cadenas. */
export const LEY1438_ALIANZAS = norma('Congreso de la República de Colombia. Ley 1438 de 2011, por medio de la cual se reforma el Sistema General de Seguridad Social en Salud y se dictan otras disposiciones. Artículo 106, modificado por el artículo 133 de la Ley 1474 de 2011, y artículo 132. Diario Oficial 47957; 19 de enero de 2011.', 'ley_1438_2011');
export const HAJJAR = r('Hajjar R, Bassatne A, Cheaito MA, Naser El Dine R, Traboulsy S, Haddadin F, et al. Characterizing the interaction between physicians, pharmacists and pharmaceutical representatives in a middle-income country: A qualitative study. PLoS One. 2017;12(9):e0184662.', '10.1371/journal.pone.0184662');
export const BENSAID = r('Ben Said Y, Bragazzi NL, Pyatigorskaya NV. Influence of Sales Promotion Techniques on Consumers’ Purchasing Decisions at Community Pharmacies. Pharmacy (Basel). 2019;7(4):150.', '10.3390/pharmacy7040150');
export const MILLER = r('Miller R, Goodman C. Cheaper Medicines for the Better Off? A Comparison of Medicine Prices and Client Socioeconomic Status Between Chain and Independent Retail Pharmacies in Urban India. Int J Health Policy Manag. 2022;11(5):683-689.', '10.34172/ijhpm.2020.214');
export const MATTINGLY = r('Mattingly TJ, Sahu M, Anderson KE. Community Pharmacy Turnover and Context of Openings and Closings by Ownership Type. JAMA Health Forum. 2025;6(8):e251988.', '10.1001/jamahealthforum.2025.1988');

/* Clase 4.3: proyecto final, plan de categoría. */
export const SHARMA = r('Sharma N, Singh K, Madaan N, Jain K. Beyond Traditional Inventory Matrices: A Multidimensional Inventory and Safety Model for an Outpatient Pharmacy. Cureus. 2026;18(8):e114820.', '10.7759/cureus.114820');
export const HORVAT = r('Horvat N, Koder M, Kos M. Using the simulated patient methodology to assess paracetamol-related counselling for headache. PLoS One. 2012;7(12):e52510.', '10.1371/journal.pone.0052510');
export const MOHAMMADI = r('Mohammadi M, Torshizi A, Heidari M, Ebrahimpour S. Pharmacist-led responses to headache and insomnia symptoms: A simulated patient study. Explor Res Clin Soc Pharm. 2026;22:100724.', '10.1016/j.rcsop.2026.100724');
