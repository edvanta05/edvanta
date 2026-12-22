/**
 * Referencias que comparten las clases de esta unidad. Autores, revista, año,
 * volumen, páginas y DOI salen de PubMed (consulta del 22-dic-2026). El
 * comentario inicial de cada clase dice cuáles se leyeron completas.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Definición, guías y lecturas de la guía de 2026
export const UDHF2 = r('Walsh MN, Køber L, Sliwa K, Adamo M, Agarwal A, Banerjee A, et al. AHA/ACC/ESC/WHF Expert Consensus Document: Second Universal Definition of Heart Failure (2026). Eur Heart J. 2026;47(32):4357-74.', '10.1093/eurheartj/ehag500');
export const CRACIUN = r('Craciun ML, Rada M, Pah AM, Crisan S, Vacarescu C, Surducan DA, et al. Contemporary management of heart failure across the ejection fraction spectrum including improved ejection fraction: a narrative review aligned with the 2026 ESC guidelines. J Clin Med. 2026;15(22):8983.', '10.3390/jcm15228983');
export const HARSKAMP = r('Harskamp RE. Heart failure beyond cardiology: a primary care perspective on the 2026 ESC guideline. ESC Heart Fail. 2026;13(6):xvag273.', '10.1093/eschf/xvag273');
export const SOLTANI = r('Soltani S, Bauersachs J. [European Society of Cardiology guidelines 2026 on heart failure]. Herz. 2026 Dec 2.', '10.1007/s00059-026-05403-8');

// Colombia y América Latina
export const HEATCO = r('Machado-Duque ME, Gaviria-Mendoza A, Valladales-Restrepo LF, Sebastián Franco J, Forero MR, Vizcaya D, et al. Heart failure treatment patterns: a pharmacoepidemiological descriptive study in Colombia (the HEATCO study). PLoS One. 2025;20(6):e0325515.', '10.1371/journal.pone.0325515');
export const RECOLFACA = r('Gómez-Mesa JE, Saldarriaga C, Echeverría LE, Rivera-Toquica A, Luna P, Campbell S, et al. Characteristics and outcomes of heart failure patients from a middle-income country: the RECOLFACA registry. Glob Heart. 2022;17(1):57.', '10.5334/gh.1145');
export const RIVERA = r('Rivera-Toquica A, Echeverría LE, Arias-Barrera CA, Mendoza-Beltrán F, Hoyos-Ballesteros DH, Plata-Mosquera CA, et al. Adherence to treatment guidelines in ambulatory heart failure patients with reduced ejection fraction in a Latin-American country: observational study of the Colombian Heart Failure Registry (RECOLFACA). Cardiology. 2024;149(3):228-36.', '10.1159/000535916');
export const CALI = r('Herrera-Escandón Á, Peláez-López MA, Murgueitio-Guzmán C, Betancur D, Castillo-Barrios GA. Guideline-directed medical therapy and ejection fraction recovery in a specialised heart failure programme in Colombia: a registry-based cohort study. Glob Heart. 2026;21(1):89.', '10.5334/gh.1606');
export const CHAGAS_CO = r('Echeverría LE, Saldarriaga C, Rivera-Toquica AA, Gómez-Ochoa SA, Cadena-Bonfanti AJ, Zarama-Márquez MH, et al. Characterization of patients with heart failure of Chagas etiology in Colombia: an analysis based on the Colombian Registry of Heart Failure (RECOLFACA). Curr Probl Cardiol. 2023;48(12):101964.', '10.1016/j.cpcardiol.2023.101964');
export const CIAPPONI = r('Ciapponi A, Alcaraz A, Calderón M, Matta MG, Chaparro M, Soto N, et al. Burden of heart failure in Latin America: a systematic review and meta-analysis. Rev Esp Cardiol (Engl Ed). 2016;69(11):1051-60.', '10.1016/j.rec.2016.04.054');

// El farmacéutico en la insuficiencia cardíaca
export const SCHUMACHER = r('Schumacher PM, Becker N, Tsuyuki RT, Griese-Mammen N, Koshman SL, McDonald MA, et al. The evidence for pharmacist care in outpatients with heart failure: a systematic review and meta-analysis. ESC Heart Fail. 2021;8(5):3566-76.', '10.1002/ehf2.13508');
export const VANDERLINDEN = r('Van der Linden L, Beavers C, Forsyth P, Vandenbriele C, Tsuyuki RT, Karapinar-Carkıt F, et al. Effects of pharmacist care on hospitalizations in heart failure across outpatient and inpatient settings: a systematic review and meta-analysis. Br J Clin Pharmacol. 2025;91(11):3021-30.', '10.1002/bcp.70261');

// Fisiopatología
export const CROWLEY = r('Crowley S, Tawfik GA, Villa R, Larson C, Yeung I, Bergese SD. Pathophysiology and perioperative considerations for heart failure patients. Life (Basel). 2026;16(8):1253.', '10.3390/life16081253');
export const GHIONZOLI = r('Ghionzoli N, Gentile F, Del Franco AM, Castiglione V, Aimo A, Giannoni A, et al. Current and emerging drug targets in heart failure treatment. Heart Fail Rev. 2022;27(4):1119-36.', '10.1007/s10741-021-10137-2');
export const PARADIGM_D = r('McMurray JJ, Packer M, Desai AS, Gong J, Lefkowitz MP, Rizkala AR, et al. Dual angiotensin receptor and neprilysin inhibition as an alternative to angiotensin-converting enzyme inhibition in patients with chronic systolic heart failure: rationale for and design of the PARADIGM-HF trial. Eur J Heart Fail. 2013;15(9):1062-73.', '10.1093/eurjhf/hft052');
export const FORTEA = r('Fortea JI, Puente Á, Cuadrado A, Huelin P, Pellón R, González Sánchez FJ, et al. Congestive hepatopathy. Int J Mol Sci. 2020;21(24):9420.', '10.3390/ijms21249420');
export const BAUMEIER = r('Baumeier C, Escher F, Aleshcheva G, Pietsch H, Schultheiss HP. Plasminogen activator inhibitor-1 reduces cardiac fibrosis and promotes M2 macrophage polarization in inflammatory cardiomyopathy. Basic Res Cardiol. 2021;116(1):1.', '10.1007/s00395-020-00840-w');

// Clase funcional e insuficiencia cardíaca derecha
export const RAPHAEL = r('Raphael C, Briscoe C, Davies J, Ian Whinnett Z, Manisty C, Sutton R, et al. Limitations of the New York Heart Association functional classification system and self-reported walking distances in chronic heart failure. Heart. 2007;93(4):476-82.', '10.1136/hrt.2006.089656');
export const KONSTAM = r('Konstam MA, Kiernan MS, Bernstein D, Bozkurt B, Jacob M, Kapur NK, et al. Evaluation and management of right-sided heart failure: a scientific statement from the American Heart Association. Circulation. 2018;137(20):e578-e622.', '10.1161/CIR.0000000000000560');

// Fracción de eyección
export const PELLIKKA = r('Pellikka PA, She L, Holly TA, Lin G, Varadarajan P, Pai RG, et al. Variability in ejection fraction measured by echocardiography, gated single-photon emission computed tomography, and cardiac magnetic resonance in patients with coronary artery disease and left ventricular dysfunction. JAMA Netw Open. 2018;1(4):e181456.', '10.1001/jamanetworkopen.2018.1456');
export const TRED = r('Halliday BP, Wassall R, Lota AS, Khalique Z, Gregson J, Newsome S, et al. Withdrawal of pharmacological treatment for heart failure in patients with recovered dilated cardiomyopathy (TRED-HF): an open-label, pilot, randomised trial. Lancet. 2019;393(10166):61-73.', '10.1016/S0140-6736(18)32484-X');

// Diagnóstico
export const MANT = r('Mant J, Doust J, Roalfe A, Barton P, Cowie MR, Glasziou P, et al. Systematic review and individual patient data meta-analysis of diagnosis of heart failure, with modelling of implications of different diagnostic strategies in primary care. Health Technol Assess. 2009;13(32):1-207, iii.', '10.3310/hta13320');
export const TAYLOR = r('Taylor CJ, Taylor KS, Jones NR, Ordóñez-Mena JM, Bayes-Genis A, Hobbs FDR. Age-adjusted natriuretic peptide thresholds for a diagnosis of heart failure in the community: diagnostic accuracy study. ESC Heart Fail. 2025;12(5):3552-68.', '10.1002/ehf2.15383');
export const JONES = r('Jones NR, Taylor KS, Ordóñez-Mena JM, Goyder CR, Hobbs FDR, Taylor CJ. NT-proBNP testing for heart failure diagnosis in people with atrial fibrillation: a diagnostic accuracy study. PLoS Med. 2025;22(10):e1004550.', '10.1371/journal.pmed.1004550');
export const PEREZ = r('Perez Vicencio D, Doudesis D, Thurston AJF, Chenevier-Gobeaux C, Claessens YE, Lopez Ayala P, et al. Machine learning to optimize the diagnostic performance of natriuretic peptides for acute heart failure across age groups. ESC Heart Fail. 2026;13(1):xvaf006.', '10.1093/eschf/xvaf006');
export const MYHRE = r('Myhre PL, Vaduganathan M, Claggett B, Packer M, Desai AS, Rouleau JL, et al. B-type natriuretic peptide during treatment with sacubitril/valsartan: the PARADIGM-HF trial. J Am Coll Cardiol. 2019;73(11):1264-72.', '10.1016/j.jacc.2019.01.018');

// Medicamentos que empeoran o confunden
export const PACKER = r('Packer M, Carson P, Elkayam U, Konstam MA, Moe G, O\'Connor C, et al. Effect of amlodipine on the survival of patients with severe chronic heart failure due to a nonischemic cardiomyopathy: results of the PRAISE-2 study (prospective randomized amlodipine survival evaluation 2). JACC Heart Fail. 2013;1(4):308-14.', '10.1016/j.jchf.2013.04.004');
export const WOODFORD = r('Woodford HJ. Calcium channel blockers co-prescribed with loop diuretics: a potential marker of poor prescribing? Drugs Aging. 2020;37(2):77-81.', '10.1007/s40266-019-00730-4');
export const SAVAGE = r('Savage RD, Visentin JD, Bronskill SE, Wang X, Gruneir A, Giannakeas V, et al. Evaluation of a common prescribing cascade of calcium channel blockers and diuretics in older adults with hypertension. JAMA Intern Med. 2020;180(5):643-51.', '10.1001/jamainternmed.2019.7087');
export const ARFE = r('Arfè A, Scotti L, Varas-Lorenzo C, Nicotra F, Zambon A, Kollhorst B, et al. Non-steroidal anti-inflammatory drugs and risk of heart failure in four European countries: nested case-control study. BMJ. 2016;354:i4857.', '10.1136/bmj.i4857');
export const PAGE = r('Page RL, O\'Bryant CL, Cheng D, Dow TJ, Ky B, Stein CM, et al. Drugs that may cause or exacerbate heart failure: a scientific statement from the American Heart Association. Circulation. 2016;134(6):e32-69.', '10.1161/CIR.0000000000000426');
