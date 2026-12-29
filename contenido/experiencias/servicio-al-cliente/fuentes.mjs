/**
 * Referencias del Curso de Servicio al Cliente y Comunicación con el
 * Paciente. Los artículos se leyeron en PubMed y en el texto de PMC el
 * 29-dic-2026; las normas, completas en la compilación jurídica del INVIMA,
 * ese mismo día. Cada clase importa las que cita, las numera según su propio
 * orden y dice al comienzo qué se leyó completo y qué en resumen.
 */
export { DEC2200SF, OMSAUTO } from '../marketing-droguerias-1/fuentes.mjs';
export { VACCA } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Normas. */
export const RES1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico, se adopta el Manual de Condiciones Esenciales y Procedimientos y se dictan otras disposiciones. Diario Oficial 46639; 25 de mayo de 2007.', 'resolucion_minproteccion_1403_2007');
export const LEY1755 = norma('Congreso de la República de Colombia. Ley Estatutaria 1755 de 2015, por medio de la cual se regula el Derecho Fundamental de Petición. Diario Oficial 49559; 30 de junio de 2015.', 'ley_1755_2015');
export const LEY1581 = norma('Congreso de la República de Colombia. Ley Estatutaria 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales. Diario Oficial 48587; 18 de octubre de 2012.', 'ley_1581_2012');

/* La farmacia, la experiencia y el recorrido del paciente. */
export const MASUD = r('Masud AA, Chowdhury KIA, Walpola RL, Zafar Shafique SM, Sultana T, Akter M, et al. A Codesigned Approach to Develop Tailored Antimicrobial Stewardship Strategies in Bangladesh: A Social-Ecological Systems Framework Analysis. Health Expect. 2026;29(4):e70822.', '10.1111/hex.70822');
export const DOYLE = r('Doyle C, Lennox L, Bell D. A systematic review of evidence on the links between patient experience and clinical safety and effectiveness. BMJ Open. 2013;3(1):e001570.', '10.1136/bmjopen-2012-001570');
export const HOLDFORD = r('Holdford DA. Using Service Blueprints to Visualize Pharmacy Innovations. Pharmacy (Basel). 2019;7(2):43.', '10.3390/pharmacy7020043');
export const CHEN = r('Chen X, Yuan J, Zhao W, Qin W, Gao J, Zhang Y. Which aspects of patient experience are the ‘moment of truth’ in the healthcare context: a multicentre cross-sectional study in China. BMJ Open. 2024;14(2):e077363.', '10.1136/bmjopen-2023-077363');
export const FUJISAKI = r('Fujisaki T, Ouma DC, Awuor M, Aoko C, Kimanthi S, Bukusi EA, et al. Exploring opportunities to enhance the quality of pharmacy-based contraceptive service delivery for adolescents and young women in Kenya: a multimethod qualitative study. BMC Health Serv Res. 2025;25:790.', '10.1186/s12913-025-12933-0');
export const MAKINEN = r('Mäkinen E, Holmström AR, Airaksinen M, Schoultz A. Trends in dispensing errors reported in Finnish community pharmacies in 2015-2020: a national retrospective register-based study. BMC Prim Care. 2024;25:183.', '10.1186/s12875-024-02428-y');
export const ALRASHEED = r('Alrasheed MA, Alfageh BH, Almohammed OA. Privacy in Community Pharmacies in Saudi Arabia: A Cross-Sectional Study. Healthcare (Basel). 2024;12(17):1740.', '10.3390/healthcare12171740');
export const HATTINGH = r('Hattingh HL, Emmerton L, Ng Cheong Tin P, Green C. Utilization of community pharmacy space to enhance privacy: a qualitative study. Health Expect. 2016;19(5):1098-1110.', '10.1111/hex.12401');

/* Comunicación clara. */
export const KESSELS = r('Kessels RPC. Patients\' memory for medical information. J R Soc Med. 2003;96(5):219-222.', '10.1258/jrsm.96.5.219');
export const TALEVSKI = r('Talevski J, Wong Shee A, Rasmussen B, Kemp G, Beauchamp A. Teach-back: A systematic review of implementation and impacts. PLoS One. 2020;15(4):e0231350.', '10.1371/journal.pone.0231350');
export const OMAHONY = r('O\'Mahony E, Kenny J, Hayde J, Dalton K. Development and evaluation of pharmacist-provided teach-back medication counselling at hospital discharge. Int J Clin Pharm. 2023;45(3):698-711.', '10.1007/s11096-023-01558-0');
export const ILARDO = r('Ilardo ML, Speciale A. The Community Pharmacist: Perceived Barriers and Patient-Centered Care Communication. Int J Environ Res Public Health. 2020;17(2):536.', '10.3390/ijerph17020536');
export const NEVES = r('Neves I, Auxtero MD. Dosing Accuracy of Oral Extemporaneous Suspensions of Antibiotics: Measuring Procedures and Administration Devices. Pharmaceutics. 2021;13(4):528.', '10.3390/pharmaceutics13040528');
export const JAYASINGHE = r('Jayasinghe M, Madhushika H, Wijesekera K, Subasinghe S. Quantifying household liquid medicine dosing errors in Sri Lanka: A hidden public health risk. PLOS Glob Public Health. 2026;6(2):e0005841.', '10.1371/journal.pgph.0005841');
export const MOURAD = r('Mourad N, Younes S, Mourad L, Fahs I, Mayta S, Baalbaki R, et al. Comprehension of prescription orders with and without pictograms: tool validation and comparative assessment among a sample of participants from a developing country. BMC Public Health. 2023;23:1926.', '10.1186/s12889-023-16856-5');

/* Consejo en el mostrador. */
export const ARBOLEDA = r('Arboleda Forero V, Cruzate Hernández JP, Yepes Restrepo M, Higuita-Gutiérrez LF. Antibiotic Self-Medication Patterns and Associated Factors in the Context of COVID-19, Medellín, Colombia: A Survey Based Cross Sectional Study. Patient Prefer Adherence. 2023;17:3057-3066.', '10.2147/PPA.S434030');
export const AMADOR = r('Amador-Fernández N, Benrimoj SI, Olry de Labry Lima A, García-Cárdenas V, Gastelurrutia MÁ, Berger J, et al. Strengthening patients\' triage in community pharmacies: A cluster randomised controlled trial to evaluate the clinical impact of a minor ailment service. PLoS One. 2022;17(10):e0275252.', '10.1371/journal.pone.0275252');
export const MIYAZAKI = r('Miyazaki A, Tung R, Taing B, Matsui M, Iwamoto A, Cox SE. Frequent unregulated use of antibiotics in rural Cambodian infants. Trans R Soc Trop Med Hyg. 2020;114(6):401-407.', '10.1093/trstmh/traa020');
export const REIJNEN = r('Reijnen E, Laasner Vogt L, Kühne SJ, Fiechter JP. Do Pictograms on Medication Packages Cause People to Consult Package Inserts Less Often? If so, With What Consequences? Behav Sci (Basel). 2023;13(8):696.', '10.3390/bs13080696');
export const HASAN = r('Hasan S, Al Oum L, Hassan NA. A simulated patient study to evaluate community pharmacist assessment, management and advice giving to patients with asthma. J Pharm Policy Pract. 2021;14:8.', '10.1186/s40545-020-00294-4');
export const OMSDENGUE = { cita: 'Organización Mundial de la Salud. Dengue: nota descriptiva [Internet]. Ginebra: OMS; 21 de agosto de 2025 [consultado el 29 de diciembre de 2026].', url: 'https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue' };

/* Quejas y agresiones. */
export const READER = r('Reader TW, Gillespie A, Roberts J. Patient complaints in healthcare systems: a systematic review and coding taxonomy. BMJ Qual Saf. 2014;23(8):678-689.', '10.1136/bmjqs-2013-002437');
export const HCAT = r('Gillespie A, Reader TW. The Healthcare Complaints Analysis Tool: development and reliability testing of a method for service monitoring and organisational learning. BMJ Qual Saf. 2016;25(12):937-946.', '10.1136/bmjqs-2015-004596');
export const PROTHERO = r('Prothero MM, Morse JM. Eliciting the Functional Processes of Apologizing for Errors in Health Care. Glob Qual Nurs Res. 2017;4:2333393617696686.', '10.1177/2333393617696686');
export const STEINMAN = { cita: 'Steinman HK. A Method for Working with Displeased Patients-Blast. J Clin Aesthet Dermatol. 2013;6(3):25-28.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3613270/' };
export const SCHENKEL = { cita: 'Schenkel S. Patient Complaint? Listen - Apologize - Solve - Thank [Internet]. Baltimore: University of Maryland, Department of Emergency Medicine; 22 de octubre de 2025 [consultado el 29 de diciembre de 2026].', url: 'https://umem.org/educational_pearls/4905/' };
export const MARQUES = r('Marques M, Barbosa BO, Encarnação C, Santos M, Reis S, Baptista C. Trends in Patient Complaints in a Pediatric Emergency Department: Comparison of Pre- and Post-Pandemic Periods. Port J Public Health. 2026 Oct 8. Online ahead of print.', '10.1159/pjp/aekag005');
export const RICHMOND = r('Richmond JS, Berlin JS, Fishkind AB, Holloman GH Jr, Zeller SL, Wilson MP, et al. Verbal De-escalation of the Agitated Patient: Consensus Statement of the American Association for Emergency Psychiatry Project BETA De-escalation Workgroup. West J Emerg Med. 2012;13(1):17-25.', '10.5811/westjem.2011.9.6864');
export const POPCEVIC = r('Popčević M, Javorina T, Košiček M, Meštrović A. Exposure of Pharmacists and Pharmacy Technicians to Violence in Community Pharmacies in Southeast Europe: Frequency and Ethical Considerations. Pharmacy (Basel). 2024;12(3):88.', '10.3390/pharmacy12030088');
export const ALHOMOUD = r('Alhomoud F. ‘That\'s Enough’ - Workplace Violence Against Physicians, Pharmacists, and Nurses in Saudi Arabia: A Systematic Review of Prevalence, Causes, and Consequences. Risk Manag Healthc Policy. 2025;18:373-408.', '10.2147/RMHP.S509895');
export const SEIYAD = r('Seiyad H, Nimako J, Singh B, Lyver B, Villavicencio S, Anderson M, et al. Verbal de-escalation techniques for the prevention and management of workplace violence in healthcare: a systematic review. Front Psychiatry. 2026;17:1819502.', '10.3389/fpsyt.2026.1819502');
export const ALMAGHASLAH = r('Almaghaslah D, Alsayari A, Alyahya SA, Alshehri R, Alqadi K, Alasmari S. Using Design Thinking Principles to Improve Outpatients\' Experiences in Hospital Pharmacies: A Case Study of Two Hospitals in Asir Region, Saudi Arabia. Healthcare (Basel). 2021;9(7):854.', '10.3390/healthcare9070854');

/* Canales digitales. */
export const MASH = r('Mash R, Schouw D, Fischer AE. Evaluating the Implementation of the GREAT4Diabetes WhatsApp Chatbot to Educate People With Type 2 Diabetes During the COVID-19 Pandemic: Convergent Mixed Methods Study. JMIR Diabetes. 2022;7(2):e37882.', '10.2196/37882');
export const SABIRLI = r('Sabırlı R, Karsli E, Canacik O, Ercin D, Çiftçi H, Sahin L, et al. Use of WhatsApp for Polyclinic Consultation of Suspected Patients With COVID-19: Retrospective Case Control Study. JMIR Mhealth Uhealth. 2020;8(12):e22874.', '10.2196/22874');
export const MORRIS = r('Morris C, Scott RE, Mars M. WhatsApp in Clinical Practice-The Challenges of Record Keeping and Storage. A Scoping Review. Int J Environ Res Public Health. 2021;18(24):13426.', '10.3390/ijerph182413426');
export const KOOIJ = r('Kooij MJ, Heerdink ER, van Dijk L, van Geffen ECG, Belitser SV, Bouvy ML. Effects of Telephone Counseling Intervention by Pharmacists (TelCIP) on Medication Adherence; Results of a Cluster Randomized Trial. Front Pharmacol. 2016;7:269.', '10.3389/fphar.2016.00269');

/* Medición y mejora. */
export const KOLADYCZ = r('Koladycz R, Fernandez G, Gray K, Marriott H. The Net Promoter Score (NPS) for Insight Into Client Experiences in Sexual and Reproductive Health Clinics. Glob Health Sci Pract. 2018;6(3):413-424.', '10.9745/GHSP-D-18-00068');
export const ADAMS = r('Adams C, Walpola R, Schembri AM, Harrison R. The ultimate question? Evaluating the use of Net Promoter Score in healthcare: A systematic review. Health Expect. 2022;25(5):2328-2339.', '10.1111/hex.13577');
export const TAYLOR = r('Taylor MJ, McNicholas C, Nicolay C, Darzi A, Bell D, Reed JE. Systematic review of the application of the plan-do-study-act method to improve quality in healthcare. BMJ Qual Saf. 2014;23(4):290-298.', '10.1136/bmjqs-2013-001862');
export const ALGHAMDI = r('Alghamdi H, Alshihayb TS, Alharbi Y, Alawagi M, Aleissa A, Albogami Y. A data-driven approach to optimizing waiting times in outpatient pharmacy services: Interrupted time series analysis. Explor Res Clin Soc Pharm. 2025;20:100672.', '10.1016/j.rcsop.2025.100672');
