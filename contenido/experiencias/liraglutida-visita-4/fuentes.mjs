/**
 * Fuentes de la unidad 4 del Curso de liraglutida para visitadores médicos.
 * Qué se leyó de cada una lo dice el encabezado de cada clase.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

export { DEC334, RES1896, MINTZES } from '../marketing-fundamentos-1/fuentes.mjs';
export { DEC1782 } from '../marketing-fundamentos-3/fuentes.mjs';
export { RES15321 } from '../marketing-visita-2/fuentes.mjs';
const web = (cita, url) => ({ cita, url });
export const FICHA_DIABETES = web('Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de Victoza 6 mg/ml solución inyectable en pluma precargada [Internet]. Madrid: AEMPS, CIMA [consultado 2026 dic 26]. Secciones 4.3, 4.4, 4.6, 4.8 y 5.1.', 'https://cima.aemps.es/cima/dochtml/ft/09529002/FT_09529002.html');
export const FICHA_PESO = web('Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de Saxenda 6 mg/ml solución inyectable en pluma precargada [Internet]. Madrid: AEMPS, CIMA [consultado 2026 dic 26]. Secciones 4.1 a 4.4, 4.6, 4.8 y 5.1.', 'https://cima.aemps.es/cima/dochtml/ft/115992002/FT_115992002.html');
export const BUDINI = r('Budini B, Luo S, Tam M, Stead I, Lee A, Akrami A, et al. Trajectory of weight regain after cessation of GLP-1 receptor agonists: a systematic review and nonlinear meta-regression. eClinicalMedicine. 2026;93:103796.', '10.1016/j.eclinm.2026.103796');
export const UEDA = r('Ueda P. GLP-1 receptor agonists and serious adverse events: Evidence, uncertainty and clinical implications. J Intern Med. 2026;300(6):758-78.', '10.1111/joim.70170');

export const MAI = r('Mai G, Fan L, Li M, Zhang P, Gan C, Huang Q, et al. A Randomized Phase 1 Pharmacokinetic Study Comparing the Potential Biosimilar LRG201902 With Liraglutide (Victoza®) in Healthy Male Subjects. Front Pharmacol. 2021;11:610880.', '10.3389/fphar.2020.610880');
export const ESTEGHAMATI = r('Esteghamati A, Zamanzadeh M, Malek M, Khaledi M, Monavari A, Najafi L, et al. Efficacy and Safety of a Biosimilar Liraglutide (Melitide®) Versus the Reference Liraglutide (Victoza®) in People with Type 2 Diabetes Mellitus: A Randomized, Double-Blind, Noninferiority Clinical Trial. Diabetes Ther. 2023;14(11):1889-902.', '10.1007/s13300-023-01462-w');
export const GHOSH = r('Ghosh S, Sethi B, Kalra S, Baruah MP, Mane A, Choudhari S, et al. Effect of liraglutide biosimilar vs. reference liraglutide on weight reduction in T2DM patients with obesity: post hoc analysis of phase III trial. Cardiovasc Diabetol Endocrinol Rep. 2025;11:6.', '10.1186/s40842-025-00219-7');
export const MASCARENHAS = r('Mascarenhas-Melo F, Diaz M, Gonçalves MBS, Vieira P, Bell V, Viana S, et al. An Overview of Biosimilars—Development, Quality, Regulatory Issues, and Management in Healthcare. Pharmaceuticals (Basel). 2024;17(2):235.', '10.3390/ph17020235');
export const KOPP = r('Kopp KL, Lamberth K, Schelde O, Øgendahl AK, Wojcieszek M, Mogensen JE, et al. Impurities and Potential Immunogenicity Associated With Follow-on and Compounded Glucagon-like Peptide-1 Receptor Agonists. Pharm Res. 2026;43(8):2861-86.', '10.1007/s11095-026-04146-9');
export const TELI = r('Teli B, Somani S, Arya V, Rajput PJ, Kahale P, Bharmal V, et al. Semaglutide and Follow-On Peptide Therapeutics: Balancing Innovation, Regulation, and Clinical Outcomes. Cureus. 2026;18(5):e108999.', '10.7759/cureus.108999');

export const JINDIA = r('Jindia L, Keane S, Wnorowski S, Hermes-DeSantis ER. Enhancing Patient Care II: The Clinical Impact of Medical Information Services. Ther Innov Regul Sci. 2022;56(3):483-91.', '10.1007/s43441-022-00385-1');
export const ALBANO = r('Albano D, Pragga F, Rai R, Flowers T, Parmar P, Wnorowski S, et al. The Medical Information Scientific Process: Define, Research, Evaluate, Synthesize, and Share (DRESS). Ther Innov Regul Sci. 2022;56(3):405-14.', '10.1007/s43441-021-00366-w');
export const THERON = r('Theron P, Britland M, Holder D, Ikeda Y, Rewers RF, Tiku A. Promoting Best Practices for Medical Science Liaisons Position Statement from the APPA, IFAPP, MAPS and MSLS. Ther Innov Regul Sci. 2021;55(6):1139-44.', '10.1007/s43441-021-00310-y');
export const GORGOJO = r('Gorgojo-Martínez JJ, Mezquita-Raya P, Carretero-Gómez J, Castro A, Cebrián-Cuenca A, de Torres-Sánchez A, et al. Clinical Recommendations to Manage Gastrointestinal Adverse Events in Patients Treated with Glp-1 Receptor Agonists: A Multidisciplinary Expert Consensus. J Clin Med. 2022;12(1):145.', '10.3390/jcm12010145');
export const MAKUC = r('Makuc J, Janić M. Practical Challenges of Switching and Cross-Titration Between Incretin-Based Therapies in Type 2 Diabetes and Obesity: A Narrative Review. J Clin Med. 2026;15(21):8295.', '10.3390/jcm15218295');
export const REN = r('Ren X, Hua H, Wu Y, Zhang W, Long X, Bai Y, et al. Efficacy and safety of GLP-1 agonists in the treatment of T2DM: A systematic review and network meta-analysis. Sci Rep. 2025;15:24103.', '10.1038/s41598-025-09807-0');

export const ALMAS = r('Almås G, Stangebye M, Slørdal L, Spigset O. Written drug promotion from pharmaceutical companies to general practitioners: adherence to regulations over two decades. Eur J Clin Pharmacol. 2025;82(1):7.', '10.1007/s00228-025-03951-2');
export const ROME = r('Rome BN, Dancel E, Chaitoff A, Trombetta D, Roy S, Fanikos P, et al. Academic Detailing Interventions and Evidence-Based Prescribing: A Systematic Review. JAMA Netw Open. 2025;8(1):e2453684.', '10.1001/jamanetworkopen.2024.53684');
