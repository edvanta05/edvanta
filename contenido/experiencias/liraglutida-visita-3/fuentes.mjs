/**
 * Referencias de la unidad 3 del Curso de liraglutida para visitadores
 * médicos. Las citas se armaron con los datos de Europe PMC el 27-dic-2026;
 * los resúmenes cortados se completaron con PubMed. Las normas del INVIMA se
 * leyeron completas en su normograma ese mismo día.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const web = (cita, url) => ({ cita, url });

/* Ya citadas en las unidades 1 y 2. */
export { EMA_DIABETES, EMA_PESO, INVIMA_DIABETES_2026, INVIMA_PESO_2025 } from '../liraglutida-visita-2/fuentes.mjs';
export { OMS_GLP1, CELLETTI } from '../liraglutida-visita-1/fuentes.mjs';

/* Evidencia cardiovascular y renal. */
export const GIUGLIANO = r('Giugliano D, Scappaticcio L, Longo M, Caruso P, Maiorino MI, Bellastella G, et al. GLP-1 receptor agonists and cardiorenal outcomes in type 2 diabetes: an updated meta-analysis of eight CVOTs. Cardiovasc Diabetol. 2021;20(1):189.', '10.1186/s12933-021-01366-8');
export const SATTAR = r('Sattar N, Lee MMY, Kristensen SL, Branch KRH, Del Prato S, Khurmi NS, et al. Cardiovascular, mortality, and kidney outcomes with GLP-1 receptor agonists in patients with type 2 diabetes: a systematic review and meta-analysis of randomised trials. Lancet Diabetes Endocrinol. 2021;9(10):653-662.', '10.1016/S2213-8587(21)00203-5');
export const BADVE = r('Badve SV, Bilal A, Lee MMY, Sattar N, Gerstein HC, Ruff CT, et al. Effects of GLP-1 receptor agonists on kidney and cardiovascular disease outcomes: a meta-analysis of randomised controlled trials. Lancet Diabetes Endocrinol. 2025;13(1):15-28.', '10.1016/S2213-8587(24)00271-7');
export const SHAMAN = r('Shaman AM, Bain SC, Bakris GL, Buse JB, Idorn T, Mahaffey KW, et al. Effect of the glucagon-like peptide-1 receptor agonists semaglutide and liraglutide on kidney outcomes in patients with type 2 diabetes: pooled analysis of SUSTAIN 6 and LEADER. Circulation. 2022;145(8):575-585.', '10.1161/CIRCULATIONAHA.121.055459');

/* Manejo del peso. */
export const BUDINI = r('Budini B, Luo S, Tam M, Stead I, Lee A, Akrami A, et al. Trajectory of weight regain after cessation of GLP-1 receptor agonists: a systematic review and nonlinear meta-regression. EClinicalMedicine. 2026;93:103796.', '10.1016/j.eclinm.2026.103796');
export const RUBINO_STEP8 = r('Rubino DM, Greenway FL, Khalid U, O\'Neil PM, Rosenstock J, Sørrig R, et al. Effect of weekly subcutaneous semaglutide vs daily liraglutide on body weight in adults with overweight or obesity without diabetes: the STEP 8 randomized clinical trial. JAMA. 2022;327(2):138-150.', '10.1001/jama.2021.23619');
export const SHI = r('Shi Q, Wang Y, Hao Q, Vandvik PO, Guyatt G, Li J, et al. Pharmacotherapy for adults with overweight and obesity: a systematic review and network meta-analysis of randomised controlled trials. Lancet. 2024;403(10434):e21-e31.', '10.1016/S0140-6736(24)00351-9');
export const YIN = r('Yin Y, Zhang M, Cao Q, Lin L, Lu J, Bi Y, et al. Efficacy of GLP-1 receptor agonist-based therapies on cardiovascular events and cardiometabolic parameters in obese individuals without diabetes: a meta-analysis of randomized controlled trials. J Diabetes. 2025;17(4):e70082.', '10.1111/1753-0407.70082');
export const WEST = r('West S, Scragg J, Aveyard P, Oke JL, Willis L, Haffner SJP, et al. Weight regain after cessation of medication for weight management: systematic review and meta-analysis. BMJ. 2026;392:e085304.', '10.1136/bmj-2025-085304');
export const FOX = r('Fox CK, Barrientos-Pérez M, Bomberg EM, Dcruz J, Gies I, Harder-Lauridsen NM, et al. Liraglutide for children 6 to <12 years of age with obesity: a randomized trial. N Engl J Med. 2025;392(6):555-565.', '10.1056/NEJMoa2407379');

/* Seguridad. */
export const LIU = r('Liu L, Chen J, Wang L, Chen C, Chen L. Association between different GLP-1 receptor agonists and gastrointestinal adverse reactions: a real-world disproportionality study based on FDA adverse event reporting system database. Front Endocrinol (Lausanne). 2022;13:1043789.', '10.3389/fendo.2022.1043789');
export const JALLEH_VACIAMIENTO = r('Jalleh RJ, Plummer MP, Marathe CS, Umapathysivam MM, Quast DR, Rayner CK, et al. Clinical consequences of delayed gastric emptying with GLP-1 receptor agonists and tirzepatide. J Clin Endocrinol Metab. 2024;110(1):1-15.', '10.1210/clinem/dgae719');
export const EL_BOGHDADLY = r('El-Boghdadly K, Dhesi J, Fabb P, Levy N, Lobo DN, McKechnie A, et al. Elective peri-operative management of adults taking glucagon-like peptide-1 receptor agonists, glucose-dependent insulinotropic peptide agonists and sodium-glucose cotransporter-2 inhibitors: a multidisciplinary consensus statement. Anaesthesia. 2025;80(4):412-424.', '10.1111/anae.16541');
export const HE = r('He L, Wang J, Ping F, Yang N, Huang J, Li Y, et al. Association of glucagon-like peptide-1 receptor agonist use with risk of gallbladder and biliary diseases: a systematic review and meta-analysis of randomized clinical trials. JAMA Intern Med. 2022;182(5):513-519.', '10.1001/jamainternmed.2022.0338');
export const PASTERNAK = r('Pasternak B, Wintzell V, Hviid A, Eliasson B, Gudbjörnsdottir S, Jonasson C, et al. Glucagon-like peptide 1 receptor agonist use and risk of thyroid cancer: Scandinavian cohort study. BMJ. 2024;385:e078225.', '10.1136/bmj-2023-078225');
export const BEZIN = r('Bezin J, Gouverneur A, Pénichon M, Mathieu C, Garrel R, Hillaire-Buys D, et al. GLP-1 receptor agonists and the risk of thyroid cancer. Diabetes Care. 2023;46(2):384-390.', '10.2337/dc22-1148');
export const UEDA = r('Ueda P, Söderling J, Wintzell V, Svanström H, Pazzagli L, Eliasson B, et al. GLP-1 receptor agonist use and risk of suicide death. JAMA Intern Med. 2024;184(11):1301-1312.', '10.1001/jamainternmed.2024.4369');
export const EMA_PRAC = web('European Medicines Agency. Meeting highlights from the Pharmacovigilance Risk Assessment Committee (PRAC) 8-11 April 2024 [Internet]. Ámsterdam: EMA; 12 de abril de 2024 [consultado el 27 de diciembre de 2026].', 'https://www.ema.europa.eu/en/news/meeting-highlights-pharmacovigilance-risk-assessment-committee-prac-8-11-april-2024');
export const MULLER = r('Muller DRP, Stenvers DJ, Malekzadeh A, Holleman F, Painter RC, Siegelaar SE. Effects of GLP-1 agonists and SGLT2 inhibitors during pregnancy and lactation on offspring outcomes: a systematic review of the evidence. Front Endocrinol (Lausanne). 2023;14:1215356.', '10.3389/fendo.2023.1215356');

/* Farmacovigilancia en Colombia. */
export const INVIMA_RES_2024015321 = web('Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución 2024015321 de 2024, por la cual se establece el reglamento relativo al contenido y periodicidad de los reportes de eventos adversos y los programas de farmacovigilancia para titulares de registro sanitario y fabricantes [Internet]. Diario Oficial 52.731 del 18 de abril de 2024. Bogotá: INVIMA; 8 de abril de 2024 [consultado el 27 de diciembre de 2026].', 'https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_invima_15321_2024.htm');
export const INVIMA_FV = web('Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Servicios en línea para el monitoreo y reporte de reacciones adversas a medicamentos [Internet]. Bogotá: INVIMA; 2026 [consultado el 27 de diciembre de 2026].', 'https://www.invima.gov.co/productos-vigilados/medicamentos-y-productos-biologicos/servicios-en-linea-farmacovigilancia');
