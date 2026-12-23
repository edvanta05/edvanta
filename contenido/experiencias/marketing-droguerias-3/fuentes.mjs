/**
 * Referencias de la unidad 3 del Curso de Marketing en Droguerías y
 * Farmacias. Los datos bibliográficos se copiaron de Europe PMC el
 * 23-dic-2026. Las normas se reutilizan de otros cursos de la escuela con la
 * misma cita. Cada clase importa las que cita y las numera según su propio
 * orden.
 */
export { RES1896 } from '../marketing-fundamentos-1/fuentes.mjs';
export { DEC2200SF } from '../marketing-droguerias-1/fuentes.mjs';
export { RES1403 } from '../marketing-droguerias-2/fuentes.mjs';
export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Clase 3.1: exhibición y merchandising. */
export const SHAW = r('Shaw SC, Ntani G, Baird J, Vogel CA. A systematic review of the influences of food store product placement on dietary-related outcomes. Nutr Rev. 2020;78(12):1030-1045.', '10.1093/nutrit/nuaa024');
export const VOGEL = r('Vogel C, Crozier S, Penn-Newman D, Ball K, Moon G, Lord J, et al. Altering product placement to create a healthier layout in supermarkets: Outcomes on store sales, customer purchasing, and diet in a prospective matched controlled cluster study. PLoS Med. 2021;18(9):e1003729.', '10.1371/journal.pmed.1003729');
export const EJLERSKOV = r('Ejlerskov KT, Sharp SJ, Stead M, Adamson AJ, White M, Adams J. Supermarket policies on less-healthy food at checkouts: Natural experimental evaluation using interrupted time series analyses of purchases. PLoS Med. 2018;15(12):e1002712.', '10.1371/journal.pmed.1002712');
export const PIERNAS = r('Piernas C, Harmer G, Jebb SA. Testing availability, positioning, promotions, and signage of healthier food options and purchasing behaviour within major UK supermarkets: Evaluation of 6 nonrandomised controlled intervention studies. PLoS Med. 2022;19(3):e1003952.', '10.1371/journal.pmed.1003952');
export const HUITINK = r('Huitink M, Poelman MP, Seidell JC, Kuijper LDJ, Hoekstsra T, Dijkstra C. Can Healthy Checkout Counters Improve Food Purchases? Two Real-Life Experiments in Dutch Supermarkets. Int J Environ Res Public Health. 2020;17(22):E8611.', '10.3390/ijerph17228611');
export const JACOBSEN = r('Jacobsen SN, Møller-Jensen SE, Sporrong SK. Rationales and arguments behind the adoption of self-selection of nonprescription medicines in Denmark. J Pharm Policy Pract. 2020;13:29.', '10.1186/s40545-020-00226-2');

/* Clase 3.2: empaques, marcas paraguas y riesgo de confusión. */
export const MAKINEN = r('Mäkinen E, Holmström AR, Airaksinen M, Schoultz A. Trends in dispensing errors reported in Finnish community pharmacies in 2015-2020: a national retrospective register-based study. BMC Prim Care. 2024;25(1):183.', '10.1186/s12875-024-02428-y');
export const HARBEN = r('Harben AL, Kashy DA, Esfahanian S, Liu L, Bix L, Becker MW. Using change detection to objectively evaluate whether novel over-the-counter drug labels can increase attention to critical health information among older adults. Cogn Res Princ Implic. 2021;6(1):40.', '10.1186/s41235-021-00307-z');
export const LARMENE = r('Larmené-Beld KHM, Alting EK, Taxis K. A systematic literature review on strategies to avoid look-alike errors of labels. Eur J Clin Pharmacol. 2018;74(8):985-993.', '10.1007/s00228-018-2471-z');
export const MCCOUL = r('McCoul ED. Assessment of Pharmacologic Ingredients in Common Over-the-Counter Sinonasal Medications. JAMA Otolaryngol Head Neck Surg. 2020;146(9):810-815.', '10.1001/jamaoto.2020.1836');
export const NAPAPORN = r('Napaporn J, Buakaew P, Suksakornthanawat P, Sripa S, Jinatongthai P, Supapaan T. Analogous comparison of registered brand name drugs of tablets and capsules commercially available in Thailand: A retrospective study. PLoS One. 2022;17(10):e0276321.', '10.1371/journal.pone.0276321');
export const DEC677_ROTULOS = norma('Ministerio de Salud. Decreto 677 de 1995, por el cual se reglamenta el régimen de registros y licencias y el control de calidad de medicamentos. Artículos 72 y 78. Diario Oficial 41827; 28 de abril de 1995.', 'decreto_0677_1995');

/* Clase 3.3: servicio, fidelización y servicios farmacéuticos. */
export const POLICARPO = r('Policarpo V, Romano S, António JHC, Correia TS, Costa S. A new model for pharmacies? Insights from a quantitative study regarding the public’s perceptions. BMC Health Serv Res. 2019;19(1):186.', '10.1186/s12913-019-3987-3');
export const NGUYEN = r('Nguyen TTX, Ho TM, Doan DA, Dinh DX. Multidimensional service quality and its associations with customer satisfaction, loyalty, and word-of-mouth intention in community pharmacies: a structural equation modeling study. BMC Health Serv Res. 2026;26(1):1744.', '10.1186/s12913-026-15546-3');
export const DRUICA = r('Druică E, Ianole-Călin R, Băicuș C, Dinescu R. Determinants of Satisfaction with Services, and Trust in the Information Received in Community Pharmacies: A Comparative Analysis to Foster Pharmaceutical Care Adoption. Healthcare (Basel). 2021;9(5):562.', '10.3390/healthcare9050562');
export const VARAS = r('Varas-Doval R, Saéz-Benito L, Gastelurrutia MA, Benrimoj SI, Garcia-Cardenas V, Martinez-Martínez F. Systematic review of pragmatic randomised control trials assessing the effectiveness of professional pharmacy services in community pharmacies. BMC Health Serv Res. 2021;21(1):156.', '10.1186/s12913-021-06150-8');
export const ELLIOTT = r('Elliott RA, Boyd MJ, Tanajewski L, Barber N, Gkountouras G, Avery AJ, et al. ‘New Medicine Service’: supporting adherence in people starting a new medication for a long-term condition: 26-week follow-up of a pragmatic randomised controlled trial. BMJ Qual Saf. 2020;29(4):286-295.', '10.1136/bmjqs-2018-009177');
export const LUQUE = r('Luque Del Moral R, Gastelurrutia MA, Martinez-Martinez F, Jacomé JA, Dago A, Suarez B, et al. Effect of Pharmaceutical Intervention in Pharmacologically Treated Hypertensive Patients-A Cluster-Randomized Clinical Trial: AFPRES-CLM Study. J Pers Med. 2023;13(10):1484.', '10.3390/jpm13101484');
export const GNAVI = r('Gnavi R, Sciannameo V, Baratta F, Scarinzi C, Parente M, Mana M, et al. Opportunistic screening for type 2 diabetes in community pharmacies. Results from a region-wide experience in Italy. PLoS One. 2020;15(3):e0229842.', '10.1371/journal.pone.0229842');
