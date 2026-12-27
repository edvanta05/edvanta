/**
 * Referencias que comparten las clases de esta unidad. Autores, revista, año,
 * volumen, páginas y DOI salen de PubMed (consulta del 22-dic-2026).
 *
 * Texto completo o las partes que se citan: ABDIN, CRACIUN, STOLFO, UNLU, SAVARESE,
 * WANG, SHEIKHTAHA, LOMELI, MARTINEZ_MONTERIA, JAARSMA, ZAREKASEB y los casos
 * clínicos MARTINEZ_BRASH, PAN, WILLIAMS, ELNOUR, KUSUNOKI, PATEL, MEDFORD y MORRIS.
 * Solo el resumen: todas las demás.
 *
 * NO se pudieron abrir y por eso no se citan: la guía ESC de 2026 (sus
 * recomendaciones se toman de CRACIUN), las normas, formularios y alertas del
 * INVIMA, las del Ministerio de Salud y las fichas técnicas de los productos.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
// PubMed trae un DOI que no está registrado en doi.org: se enlaza la ficha.
const sinDoi = (cita, pmid) => ({ cita, url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` });

// Guías y consensos
export const CRACIUN = r('Craciun ML, Rada M, Pah AM, Crisan S, Vacarescu C, Surducan DA, et al. Contemporary management of heart failure across the ejection fraction spectrum including improved ejection fraction: a narrative review aligned with the 2026 ESC guidelines. J Clin Med. 2026;15(22):8983.', '10.3390/jcm15228983');
export const ABDIN = r('Abdin A, Bauersachs J, Abdelhamid M, Aktaa S, Al Ghorani H, Bayes-Genis A, et al. Pharmacologic pitfalls in heart failure: a guide to drugs that may cause or exacerbate heart failure. A European Journal of Heart Failure expert consensus document. Eur J Heart Fail. 2025;27(12):2671-90.', '10.1002/ejhf.70087');
export const PAGE = r('Page RL, O\'Bryant CL, Cheng D, Dow TJ, Ky B, Stein CM, et al. Drugs that may cause or exacerbate heart failure: a scientific statement from the American Heart Association. Circulation. 2016;134(6):e32-69.', '10.1161/CIR.0000000000000426');
export const STOLFO = r('Stolfo D, Iacoviello M, Chioncel O, Anker MS, Bayes-Genis A, Braunschweig F, et al. How to handle polypharmacy in heart failure. A clinical consensus statement of the Heart Failure Association of the ESC. Eur J Heart Fail. 2025;27(5):747-59.', '10.1002/ejhf.3642');
export const SAVARESE = r('Savarese G, Lindberg F, Cannata A, Adamo M, Ambrosio G, Ameri P, et al. Adherence to guideline-directed medical treatments in heart failure. A scientific statement of the Heart Failure Association of the ESC and the ESC Working Group on Cardiovascular Pharmacotherapy. Eur J Heart Fail. 2025;27(12):2716-31.', '10.1002/ejhf.70090');
export const JAARSMA = r('Jaarsma T, Hill L, Bayes-Genis A, La Rocca HB, Castiello T, Čelutkienė J, et al. Self-care of heart failure patients: practical management recommendations from the Heart Failure Association of the European Society of Cardiology. Eur J Heart Fail. 2021;23(1):157-74.', '10.1002/ejhf.2008');

// Trabajo del farmacéutico, adherencia y transición
export const SCHUMACHER = r('Schumacher PM, Becker N, Tsuyuki RT, Griese-Mammen N, Koshman SL, McDonald MA, et al. The evidence for pharmacist care in outpatients with heart failure: a systematic review and meta-analysis. ESC Heart Fail. 2021;8(5):3566-76.', '10.1002/ehf2.13508');
export const VANDERLINDEN = r('Van der Linden L, Beavers C, Forsyth P, Vandenbriele C, Tsuyuki RT, Karapinar-Carkıt F, et al. Effects of pharmacist care on hospitalizations in heart failure across outpatient and inpatient settings: a systematic review and meta-analysis. Br J Clin Pharmacol. 2025;91(11):3021-30.', '10.1002/bcp.70261');
export const PHARMCHF = r('Schulz M, Griese-Mammen N, Anker SD, Koehler F, Ihle P, Ruckes C, et al. Pharmacy-based interdisciplinary intervention for patients with chronic heart failure: results of the PHARM-CHF randomized controlled trial. Eur J Heart Fail. 2019;21(8):1012-21.', '10.1002/ejhf.1503');
export const WANG = r('Wang L, Zhao Y, Han L, Zhang H, Chen H, Liu A, et al. Pharmacist-led management model and medication adherence among patients with chronic heart failure: a randomized clinical trial. JAMA Netw Open. 2024;7(12):e2453976.', '10.1001/jamanetworkopen.2024.53976');
export const NEU = r('Neu R, Leonard MA, Dehoorne ML, Scalia SJ, Kale-Pradhan PB, Giuliano CA. Impact of pharmacist involvement in heart failure transition of care. Ann Pharmacother. 2020;54(3):239-46.', '10.1177/1060028019882685');
export const FARZANEHRAD = r('FarzanehRad A, Allahbakhshian A, Gholizadeh L, Khalili AF, Hasankhani H. Randomized comparison of the effects of tailored text messaging versus pillbox organizers on medication adherence of heart failure patients. BMC Cardiovasc Disord. 2024;24(1):244.', '10.1186/s12872-024-03884-1');
export const ZAREKASEB = r('Zare-Kaseb A, Zeydi AE, Bakhtiari-Dovvombaygi H, Nazari AM. Effects of education based on teach-back methods on self-care and quality of life of the patients with heart failure: a systematic review. BMC Cardiovasc Disord. 2024;24(1):591.', '10.1186/s12872-024-04264-5');

// Polifarmacia
export const UNLU = r('Unlu O, Levitan EB, Reshetnyak E, Kneifati-Hayek J, Diaz I, Archambault A, et al. Polypharmacy in older adults hospitalized for heart failure. Circ Heart Fail. 2020;13(11):e006977.', '10.1161/CIRCHEARTFAILURE.120.006977');
export const SHEIKHTAHA = r('Sheikh-Taha M. Prevalence and predictors of potentially inappropriate medication use among older adults with heart failure: a 2023 Beers criteria-based evaluation. BMC Geriatr. 2026;26(1):1105.', '10.1186/s12877-026-07824-w');

// Colombia y farmacovigilancia
export const RIVERA = r('Rivera-Toquica A, Echeverría LE, Arias-Barrera CA, Mendoza-Beltrán F, Hoyos-Ballesteros DH, Plata-Mosquera CA, et al. Adherence to treatment guidelines in ambulatory heart failure patients with reduced ejection fraction in a Latin-American country: observational study of the Colombian Heart Failure Registry (RECOLFACA). Cardiology. 2024;149(3):228-36.', '10.1159/000535916');
export const ROJAS = r('Rojas-Velandia C, Ruiz-Garzón J, Moscoso-Alcina JC, Vallejos-Narvaéz Á, Castro-Canoa J, Bustos-Martínez Y, et al. Characterization of adverse drug reactions causing admission to an intensive care unit. Br J Clin Pharmacol. 2017;83(5):1134-40.', '10.1111/bcp.13199');
export const MARTINEZ_MONTERIA = r('Martínez M, Villa-Dangond HS, López EM, Guzmán C. Adverse drug events presented in health institutions in Monteria, Colombia, 2018-2021. J Multidiscip Healthc. 2023;16:3887-95.', '10.2147/JMDH.S426626');
export const MACHADO = sinDoi('Machado-Alba JE, Echeverri-Cataño LF, Londoño-Builes MJ, Moreno-Gutiérrez PA, Ochoa-Orozco SA, Ruiz-Villa JO. Social, cultural and economic factors associated with self-medication. Biomedica. 2014;34(4):580-8.', '25504247');
export const LOMELI = r('Lomeli-Silva A, Contreras-Salinas H, Barajas-Virgen MY, Romero-Lopez MS, Rodríguez-Herrera LY. Harmonization of individual case safety reports transmission requirements among PAHO reference authorities: a review of their current regulation. Ther Adv Drug Saf. 2024;15:20420986241228119.', '10.1177/20420986241228119');

// Fármacos que dañan e interacciones
export const HUANG = r('Huang SP, Wen YC, Huang ST, Lin CW, Wang TD, Hsiao FY. Nonsteroidal anti-inflammatory drugs and risk of first hospitalization for heart failure in patients with no history of heart failure: a population-based case-crossover study. Drug Saf. 2019;42(1):67-75.', '10.1007/s40264-018-0720-9');
export const SCHMIDT = r('Schmidt M, Hallas J, Ernst MT, Pottegård A. Cardiovascular risks of continuing vs. initiating NSAIDs after first-time myocardial infarction or heart failure: a nationwide cohort study. Eur Heart J Cardiovasc Pharmacother. 2023;9(6):562-9.', '10.1093/ehjcvp/pvad047');
export const LAPI = r('Lapi F, Azoulay L, Yin H, Nessim SJ, Suissa S. Concurrent use of diuretics, angiotensin converting enzyme inhibitors, and angiotensin receptor blockers with non-steroidal anti-inflammatory drugs and risk of acute kidney injury: nested case-control study. BMJ. 2013;346:e8525.', '10.1136/bmj.e8525');
export const GEORGE = r('George J, Majeed W, Mackenzie IS, Macdonald TM, Wei L. Association between cardiovascular events and sodium-containing effervescent, dispersible, and soluble drugs: nested case-control study. BMJ. 2013;347:f6954.', '10.1136/bmj.f6954');
export const ZENG = r('Zeng C, Rosenberg L, Li X, Djousse L, Wei J, Lei G, et al. Sodium-containing acetaminophen and cardiovascular outcomes in individuals with and without hypertension. Eur Heart J. 2022;43(18):1743-55.', '10.1093/eurheartj/ehac059');
export const ANTONIOU_IECA = r('Antoniou T, Gomes T, Juurlink DN, Loutfy MR, Glazier RH, Mamdani MM. Trimethoprim-sulfamethoxazole-induced hyperkalemia in patients receiving inhibitors of the renin-angiotensin system: a population-based study. Arch Intern Med. 2010;170(12):1045-9.', '10.1001/archinternmed.2010.142');
export const ANTONIOU_ESP = r('Antoniou T, Hollands S, Macdonald EM, Gomes T, Mamdani MM, Juurlink DN. Trimethoprim-sulfamethoxazole and risk of sudden death among patients taking spironolactone. CMAJ. 2015;187(4):E138-43.', '10.1503/cmaj.140816');
export const FRALICK = r('Fralick M, Macdonald EM, Gomes T, Antoniou T, Hollands S, Mamdani MM, et al. Co-trimoxazole and sudden death in patients receiving inhibitors of renin-angiotensin system: population based study. BMJ. 2014;349:g6196.', '10.1136/bmj.g6196');
export const GOMES = r('Gomes T, Mamdani MM, Juurlink DN. Macrolide-induced digoxin toxicity: a population-based study. Clin Pharmacol Ther. 2009;86(4):383-6.', '10.1038/clpt.2009.127');
export const BAHAR = r('Bahar MA, Kamp J, Borgsteede SD, Hak E, Wilffert B. The impact of CYP2D6 mediated drug-drug interaction: a systematic review on a combination of metoprolol and paroxetine/fluoxetine. Br J Clin Pharmacol. 2018;84(12):2704-15.', '10.1111/bcp.13741');

// Autocuidado
export const CHAUDHRY = r('Chaudhry SI, Wang Y, Concato J, Gill TM, Krumholz HM. Patterns of weight change preceding hospitalization for heart failure. Circulation. 2007;116(14):1549-54.', '10.1161/CIRCULATIONAHA.107.690768');
export const GUDMUNDSSON = r('Gudmundsson K, Lyngå P, Rosenqvist M, Braunschweig F. Monitoring of daily body weight and intrathoracic impedance in heart failure patients with a high risk of volume overload decompensation. Clin Cardiol. 2016;39(8):446-52.', '10.1002/clc.22547');
export const SODIUMHF = r('Ezekowitz JA, Colin-Ramirez E, Ross H, Escobedo J, Macdonald P, Troughton R, et al. Reduction of dietary sodium to less than 100 mmol in heart failure (SODIUM-HF): an international, open-label, randomised, controlled trial. Lancet. 2022;399(10333):1391-400.', '10.1016/S0140-6736(22)00369-5');
export const FRESHUP = r('Herrmann JJ, Brunner-La Rocca HP, Baltussen LEHJM, Beckers-Wesche F, Bekkers SCAM, Bellersen L, et al. Liberal fluid intake versus fluid restriction in chronic heart failure: a randomized clinical trial. Nat Med. 2025;31(6):2062-8.', '10.1038/s41591-025-03628-4');
export const PANDA2 = r('Anderson CS, Hua C, Wang Z, Wang C, Jiang C, Liu R, et al. Influenza vaccination to improve outcomes for patients with acute heart failure (PANDA II): a multiregional, seasonal, hospital-based, cluster-randomised, controlled trial in China. Lancet. 2025;406(10507):1020-31.', '10.1016/S0140-6736(25)01485-0');
export const LOEB = r('Loeb M, Roy A, Dokainish H, Dans A, Palileo-Villanueva LM, Karaye K, et al. Influenza vaccine to reduce adverse vascular events in patients with heart failure: a multinational randomised, double-blind, placebo-controlled trial. Lancet Glob Health. 2022;10(12):e1835-44.', '10.1016/S2214-109X(22)00432-6');

// Casos clínicos
export const MARTINEZ_BRASH = r('Martinez A, Shah N, Kim A, Watat K, Banga S. Beta-blocker and calcium channel blocker toxicity with BRASH syndrome: a case report. Cureus. 2023;15(1):e33544.', '10.7759/cureus.33544');
export const PAN = r('Pan Q, Zhao R, Graham-Hill S. From 60% to 5% in 12 weeks: a trastuzumab-induced left ventricular ejection fraction drop. Cureus. 2024;16(4):e59172.', '10.7759/cureus.59172');
export const WILLIAMS = r('Williams JM, Reddy P. Digoxin toxicity in renal failure: resolution with plasma exchange after Fab therapy failure. Cureus. 2025;17(11):e96841.', '10.7759/cureus.96841');
export const ELNOUR = r('Elnour A, Sohail W, Khan S, Urruela S. Beyond digoxin toxicity: a fatal case of BRASH syndrome triggered by community-acquired pneumonia. Cureus. 2026;18(9):e116978.', '10.7759/cureus.116978');
export const KUSUNOKI = r('Kusunoki M, Fujihara T, Ishida R, Yamamori Y. Hyperkalemia caused by potassium-enriched salt in a hospitalized patient. Cureus. 2025;17(6):e86704.', '10.7759/cureus.86704');
export const PATEL = r('Patel P, Aknouk M, Dawson A, Aya A, Kanukuntla A, Kata P, et al. How much is too much? Exploring pseudohyperaldosteronism in glycyrrhizic acid toxicity from chronic licorice root consumption. Cureus. 2021;13(7):e16454.', '10.7759/cureus.16454');
export const KURISU = r('Kurisu S, Fujiwara H. Glycyrrhizin-induced pseudoaldosteronism contributing to decompensated heart failure with preserved ejection fraction. Cureus. 2026;18(9):e116676.', '10.7759/cureus.116676');
export const MEDFORD = r('Medford S, Jalal Eldin A, Brgdar A, Obwolo L, Ojo AS, Mere C, et al. Beyond the norm: a case of multiorgan injury triggered by ibuprofen. Cureus. 2023;15(10):e46461.', '10.7759/cureus.46461');
export const MORRIS = r('Morris J, Sommer M, Braun F, Klapthor B, Beaulieu A, Fix M. Effects of volume overload: a case report of an edema bulla. J Educ Teach Emerg Med. 2026;11(1):V6-8.', '10.5070/M5.52206');
