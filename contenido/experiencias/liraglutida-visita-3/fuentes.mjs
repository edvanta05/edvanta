/**
 * Fuentes de la unidad 3 del Curso de liraglutida para visitadores médicos.
 * Qué se leyó de cada una lo dice el encabezado de cada clase.
 *
 * Las fichas técnicas se leyeron en CIMA, el centro de información de la
 * agencia española (AEMPS), en español, y se citan desde allí.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const web = (cita, url) => ({ cita, url });

export { POPOVICIU } from '../liraglutida-visita-1/fuentes.mjs';
export { RES15321 } from '../marketing-visita-2/fuentes.mjs';

export const FICHA_DIABETES = web('Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de Victoza 6 mg/ml solución inyectable en pluma precargada [Internet]. Madrid: AEMPS, CIMA [consultado 2026 dic 26]. Secciones 4.3, 4.4, 4.6, 4.8 y 5.1.', 'https://cima.aemps.es/cima/dochtml/ft/09529002/FT_09529002.html');
export const FICHA_PESO = web('Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de Saxenda 6 mg/ml solución inyectable en pluma precargada [Internet]. Madrid: AEMPS, CIMA [consultado 2026 dic 26]. Secciones 4.1 a 4.4, 4.6, 4.8 y 5.1.', 'https://cima.aemps.es/cima/dochtml/ft/115992002/FT_115992002.html');

export const NIELSEN = r('Nielsen HK, DeChiaro S, Goldman B. Evaluation of Consistency of Treatment Response Across Regions—the LEADER Trial in Relation to the ICH E17 Guideline. Front Med (Lausanne). 2021;8:662775.', '10.3389/fmed.2021.662775');
export const VERMA = r('Verma S, Al-Omran M, Leiter LA, Mazer CD, Rasmussen S, Saevereid HA, et al. Cardiovascular efficacy of liraglutide and semaglutide in individuals with diabetes and peripheral artery disease. Diabetes Obes Metab. 2022;24(7):1288-99.', '10.1111/dom.14700');
export const SORENSEN = r('Sørensen KK, Yazdanfard PDW, Zareini B, Pedersen-Bjergaard U, Kosjerina V, Andersen MP, et al. Real-world cardiovascular effectiveness of sustained glucagon-like peptide 1 (GLP-1) receptor agonist usage in type 2 diabetes. Cardiovasc Diabetol. 2025;24:385.', '10.1186/s12933-025-02915-1');
export const TYE = r('Tye SC, de Vries ST, Mann JFE, Schechter M, Mosenzon O, Denig P, et al. Prediction of the Effects of Liraglutide on Kidney and Cardiovascular Outcomes Based on Short-Term Changes in Multiple Risk Markers. Front Pharmacol. 2022;13:786767.', '10.3389/fphar.2022.786767');

export const QUARENGHI = r('Quarenghi M, Capelli S, Galligani G, Giana A, Preatoni G, Turri Quarenghi R. Weight Regain After Liraglutide, Semaglutide or Tirzepatide Interruption: A Narrative Review of Randomized Studies. J Clin Med. 2025;14(11):3791.', '10.3390/jcm14113791');
export const BUDINI = r('Budini B, Luo S, Tam M, Stead I, Lee A, Akrami A, et al. Trajectory of weight regain after cessation of GLP-1 receptor agonists: a systematic review and nonlinear meta-regression. eClinicalMedicine. 2026;93:103796.', '10.1016/j.eclinm.2026.103796');
export const STRIVE = r('Papamargaritis D, Al-Najim W, Lim JZM, Crane J, Bodicoat DH, Barber S, et al. Effectiveness of integrating a pragmatic pathway for prescribing liraglutide 3.0 mg in weight management services (STRIVE study): a multicentre, open-label, parallel-group, randomized controlled trial. Lancet Reg Health Eur. 2024;39:100853.', '10.1016/j.lanepe.2024.100853');

export const UEDA = r('Ueda P. GLP-1 receptor agonists and serious adverse events: Evidence, uncertainty and clinical implications. J Intern Med. 2026;300(6):758-78.', '10.1111/joim.70170');
export const WEN = r('Wen J, Nadora D, Bernstein E, How-Volkman C, Truong A, Joy B, et al. Evaluating the Rates of Pancreatitis and Pancreatic Cancer Among GLP-1 Receptor Agonists: A Systematic Review and Meta-Analysis of Randomised Controlled Trials. Endocrinol Diabetes Metab. 2025;8(5):e70113.', '10.1002/edm2.70113');
export const ANATRIELLO = r('Anatriello A, Liguori V, Pentella C, Zinzi A, Longo M, Caruso P, et al. Evaluation of the safety profile of glucagon-like peptide-1 receptor agonists: a focus on thyroid cancer-related adverse events by using the European pharmacovigilance database. Pharmacol Rep. 2026;78(5):1653-66.', '10.1007/s43440-026-00864-4');
