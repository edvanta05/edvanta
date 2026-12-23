/**
 * Referencias de la unidad 3 del Curso de Marketing Digital Farmacéutico. Los datos
 * bibliográficos se copiaron de Europe PMC el 23-dic-2026. Las normas se
 * reutilizan de otros cursos de la escuela con la misma cita. Cada clase
 * importa las que cita y las numera según su propio orden.
 */
export { RES1896, DEC334, RES2881 } from '../marketing-fundamentos-1/fuentes.mjs';
export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Clase 3.1: redes sociales en salud. */
export const GABARRON = r('Gabarron E, Larbi D, Dorronzoro E, Hasvold PE, Wynn R, Årsand E. Factors Engaging Users of Diabetes Social Media Channels on Facebook, Twitter, and Instagram: Observational Study. J Med Internet Res. 2020;22(9):e21204.', '10.2196/21204');
export const DEPAULA = r('DePaula N, Hagen L, Roytman S, Alnahass D. Platform Effects on Public Health Communication: A Comparative and National Study of Message Design and Audience Engagement Across Twitter and Facebook. JMIR Infodemiology. 2022;2(2):e40198.', '10.2196/40198');
export const ANDRADE = r('Andrade EL, Abroms LC, González AI, Favetto C, Gomez V, Díaz-Ramírez M, et al. Assessing Brigada Digital de Salud Audience Reach and Engagement: A Digital Community Health Worker Model to Address COVID-19 Misinformation in Spanish on Social Media. Vaccines (Basel). 2023;11(8):1346.', '10.3390/vaccines11081346');
export const GOLDER = r('Golder S, O’Connor K, Wang Y, Klein A, Gonzalez Hernandez G. The Value of Social Media Analysis for Adverse Events Detection and Pharmacovigilance: Scoping Review. JMIR Public Health Surveill. 2024;10:e59167.', '10.2196/59167');

/* Clase 3.2: influenciadores de salud y medicamentos. */
export const WINZER = r('Winzer E, Naderer B, Klein S, Lercher L, Wakolbinger M. Promotion of Food and Beverages by German-Speaking Influencers Popular with Adolescents on TikTok, YouTube and Instagram. Int J Environ Res Public Health. 2022;19(17):10911.', '10.3390/ijerph191710911');
export const NUNEZ = r('Nunez A, Wong M, Curtis M, Acosta J, Valera J, Sanchez D, et al. Harnessing Social Media, Influencers, and Community Engagement to Confront HIV-Related Stigma in Peru: Longitudinal Descriptive Study of the DiME Campaign. J Med Internet Res. 2026;28:e93260.', '10.2196/93260');
export const WILLIS2022 = r('Willis E, Delbaere M. Patient Influencers: The Next Frontier in Direct-to-Consumer Pharmaceutical Marketing. J Med Internet Res. 2022;24(3):e29422.', '10.2196/29422');
export const WILLIS2023 = r('Willis E, Friedel K, Heisten M, Pickett M, Bhowmick A. Communicating Health Literacy on Prescription Medications on Social Media: In-depth Interviews With "Patient Influencers". J Med Internet Res. 2023;25:e41867.', '10.2196/41867');
export const TIKTOK = r('Dupuis R, Musicus AA, Edghill B, Keteku E, Bragg MA. How TikTok Influencers Disclose Food and Beverage Brand Partnerships: Descriptive Study. J Med Internet Res. 2025;27:e60891.', '10.2196/60891');
export const REIJMERSDAL = r('van Reijmersdal EA, van Dam S. How Age and Disclosures of Sponsored Influencer Videos Affect Adolescents’ Knowledge of Persuasion and Persuasion. J Youth Adolesc. 2020;49(7):1531-1544.', '10.1007/s10964-019-01191-z');
export const OROM = r('Orom H, Allard NC, Nguyen T. Feasibility and cost of partnering with social media influencers to promote colorectal cancer screening. Health Educ Res. 2026;41(5):cyag024.', '10.1093/her/cyag024');

/* Clase 3.3: comunidades de pacientes y programas de apoyo. */
export const KATSARAVA = r('Katsarava Z, Ehlken B, Limmroth V, Taipale K, Patel SN, Niemczyk G, et al. Adherence and cost in multiple sclerosis patients treated with IM IFN beta-1a: impact of the CARE patient management program. BMC Neurol. 2015;15:170.', '10.1186/s12883-015-0426-x');
export const PASHLEY = r('Pashley D, Ozieranski P, Mulinari S. Disclosure of Pharmaceutical Industry Funding of Patient Organisations in Nordic Countries: Can Industry Self-Regulation Deliver on its Transparency Promise?. Int J Health Serv. 2022;52(3):347-362.', '10.1177/00207314221083871');
export const MULINARI = r('Mulinari S, Vilhelmsson A, Rickard E, Ozieranski P. Five years of pharmaceutical industry funding of patient organisations in Sweden: Cross-sectional study of companies, patient organisations and drugs. PLoS One. 2020;15(6):e0235021.', '10.1371/journal.pone.0235021');
export const KHABSA = r('Khabsa J, Semaan A, El-Harakeh A, Khamis AM, Obeid S, Noureldine HA, et al. Financial relationships between patient and consumer representatives and the health industry: A systematic review. Health Expect. 2020;23(2):483-495.', '10.1111/hex.13013');
export const BUJANDA = r('Bujanda-Sainz de Murieta A, Soto-Ruiz N, García-Vivar C, San Martín-Rodríguez L, Escalada-Hernández P. Use of Online Communities among People with Type 2 Diabetes: A Scoping Review. Curr Diab Rep. 2024;24(5):96-107.', '10.1007/s11892-024-01538-2');
export const BALL = r('Ball DE, Tisocki K, Herxheimer A. Advertising and disclosure of funding on patient organisation websites: a cross-sectional survey. BMC Public Health. 2006;6:201.', '10.1186/1471-2458-6-201');
export const HEERDEGEN = r('Heerdegen ACS, Cellini CM, Wirtz VJ, Rockers PC. Digital Health Technologies Applied by the Pharmaceutical Industry to Improve Access to Noncommunicable Disease Care in Low- and Middle-Income Countries. Glob Health Sci Pract. 2022;10(5):e2200072.', '10.9745/ghsp-d-22-00072');
