/**
 * Referencias de la unidad 1 del Curso de liraglutida para visitadores
 * médicos. Las citas se armaron con los datos de Europe PMC y PubMed el
 * 26-dic-2026; los textos de la OMS y las normas se leyeron ese mismo día.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const web = (cita, url) => ({ cita, url });

/* Normas colombianas, leídas completas en la compilación jurídica del INVIMA. */
export { DEC334, RES1896, MINTZES } from '../marketing-fundamentos-1/fuentes.mjs';

/* Organización Mundial de la Salud. */
export const OMS_DIABETES = web('Organización Mundial de la Salud. Diabetes [Internet]. Nota descriptiva. Ginebra: OMS; 11 de noviembre de 2026 [consultado el 26 de diciembre de 2026].', 'https://www.who.int/news-room/fact-sheets/detail/diabetes');
export const OMS_OBESIDAD = web('Organización Mundial de la Salud. Obesity and overweight [Internet]. Nota descriptiva. Ginebra: OMS; 7 de octubre de 2026 [consultado el 26 de diciembre de 2026].', 'https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight');
export const OMS_GLP1 = web('Organización Mundial de la Salud. WHO issues global guideline on the use of GLP-1 medicines in treating obesity [Internet]. Comunicado de prensa. Ginebra: OMS; 1 de diciembre de 2025 [consultado el 26 de diciembre de 2026].', 'https://www.who.int/news/item/01-12-2025-who-issues-global-guideline-on-the-use-of-glp-1-medicines-in-treating-obesity');
export const OMS_FALSIFICADOS = web('Organización Mundial de la Salud. WHO issues warning on falsified medicines used for diabetes treatment and weight loss [Internet]. Comunicado de prensa. Ginebra: OMS; 20 de junio de 2024 [consultado el 26 de diciembre de 2026].', 'https://www.who.int/news/item/20-06-2024-who-issues-warning-on-falsified-medicines-used-for-diabetes-treatment-and-weight-loss');
export const CELLETTI = r('Celletti F, Farrar J, De Regil L. World Health Organization guideline on the use and indications of glucagon-like peptide-1 therapies for the treatment of obesity in adults. JAMA. 2026;335(5):434-438.', '10.1001/jama.2025.24288');

/* Carga de la diabetes y la obesidad. */
export const GBD = r('GBD 2021 Diabetes Collaborators. Global, regional, and national burden of diabetes from 1990 to 2021, with projections of prevalence to 2050: a systematic analysis for the Global Burden of Disease Study 2021. Lancet. 2023;402(10397):203-234.', '10.1016/S0140-6736(23)01301-6');
export const NCD_DIABETES = r('NCD Risk Factor Collaboration (NCD-RisC). Worldwide trends in diabetes prevalence and treatment from 1990 to 2022: a pooled analysis of 1108 population-representative studies with 141 million participants. Lancet. 2024;404(10467):2077-2093.', '10.1016/S0140-6736(24)02317-1');
export const NCD_OBESIDAD = r('NCD Risk Factor Collaboration (NCD-RisC). Worldwide trends in underweight and obesity from 1990 to 2022: a pooled analysis of 3663 population-representative studies with 222 million children, adolescents, and adults. Lancet. 2024;403(10431):1027-1050.', '10.1016/S0140-6736(23)02750-2');
export const RUBINO = r('Rubino F, Cummings DE, Eckel RH, Cohen RV, Wilding JPH, Brown WA, et al. Definition and diagnostic criteria of clinical obesity. Lancet Diabetes Endocrinol. 2025;13(3):221-262.', '10.1016/S2213-8587(24)00316-4');
export const ARTEAGA = r('Arteaga JM, Latorre-Santos C, Ibáñez-Pinilla M, Ballesteros-Cabrera MDP, Barón LY, Velosa SA, et al. Prevalence of type 2 diabetes, overweight, obesity, and metabolic syndrome in adults in Bogotá, Colombia, 2022-2023: a cross-sectional population survey. Ann Glob Health. 2024;90(1):67.', '10.5334/aogh.4539');
export const GUTIERREZ = r('Gutiérrez-Romero SA, Pérez-Londoño A, Cuéllar-Rodríguez V, Correa-Osio I, Betancourt-Villamizar C, Mendivil CO. Diabetes in urban Colombia: a cross-sectional study of its prevalence, lifestyle habits, and sources of health information. Prim Care Diabetes. 2025;19(6):629-635.', '10.1016/j.pcd.2025.08.009');
export const CASTRO = r('Castro-Prieto PA, Spijker JJA. Prevalence and sociodemographic factors associated with overweight and obesity among adults in Colombia: a pooled analysis. Int J Soc Determinants Health Health Serv. 2025;55(2):213-231.', '10.1177/27551938241304714');

/* Incretinas, receptor de GLP-1 y liraglutida. */
export const NAUCK_MULLER = r('Nauck MA, Müller TD. Incretin hormones and type 2 diabetes. Diabetologia. 2023;66(10):1780-1795.', '10.1007/s00125-023-05956-x');
export const NAUCK = r('Nauck MA, Quast DR, Wefers J, Meier JJ. GLP-1 receptor agonists in the treatment of type 2 diabetes: state-of-the-art. Mol Metab. 2021;46:101102.', '10.1016/j.molmet.2020.101102');
export const ZHENG = r('Zheng Z, Zong Y, Ma Y, Tian Y, Pang Y, Zhang C, et al. Glucagon-like peptide-1 receptor: mechanisms and advances in therapy. Signal Transduct Target Ther. 2024;9(1):234.', '10.1038/s41392-024-01931-z');
export const TILINCA = r('Tilinca MC, Tiuca RA, Burlacu A, Varga A. A 2021 update on the use of liraglutide in the modern treatment of «diabesity»: a narrative review. Medicina (Kaunas). 2021;57(7):669.', '10.3390/medicina57070669');
export const POPOVICIU = r('Popoviciu MS, Păduraru L, Yahya G, Metwally K, Cavalu S. Emerging role of GLP-1 agonists in obesity: a comprehensive review of randomised controlled trials. Int J Mol Sci. 2023;24(13):10449.', '10.3390/ijms241310449');
export const JALLEH = r('Jalleh RJ, Marathe CS, Rayner CK, Jones KL, Umapathysivam MM, Wu T, et al. Physiology and pharmacology of effects of GLP-1-based therapies on gastric, biliary and intestinal motility. Endocrinology. 2024;166(1):bqae155.', '10.1210/endocr/bqae155');
