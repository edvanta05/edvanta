/**
 * Referencias que comparten las clases de esta unidad. Autores, revista, año,
 * volumen, páginas y DOI salen de PubMed (consulta del 22-dic-2026), salvo los
 * DOI de MERIT-HF y CIBIS-II, que PubMed no trae y se tomaron de la lista de
 * referencias de CRACIUN.
 *
 * Texto completo o las partes que se citan: CRACIUN, SHARMA, RIVERA, TITRATION,
 * CRUZ, SUFFRITTI, HU, CURTIS, BEAVERS, VANSPALL, MICHOS, BOGIN, BISO_INDIA, YAU
 * y los casos clínicos LEI, PALMQUIST y LEPORE.
 * Solo el resumen: todas las demás.
 *
 * NO se pudieron abrir y por eso no se citan: la guía ESC de 2026 y su corrección
 * (sus recomendaciones se toman de CRACIUN), y las fichas técnicas de EMA, FDA e
 * INVIMA. Las dosis salen de las revisiones citadas y se contrastan con la ficha
 * vigente de cada producto antes de aplicarlas.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Guía de 2026, leída a través de una revisión abierta
export const CRACIUN = r('Craciun ML, Rada M, Pah AM, Crisan S, Vacarescu C, Surducan DA, et al. Contemporary management of heart failure across the ejection fraction spectrum including improved ejection fraction: a narrative review aligned with the 2026 ESC guidelines. J Clin Med. 2026;15(22):8983.', '10.3390/jcm15228983');

// Terapia fundamental y registros
export const SHARMA = r('Sharma A, Verma S, Bhatt DL, Connelly KA, Swiggum E, Vaduganathan M, et al. Optimizing foundational therapies in patients with HFrEF: how do we translate these findings into clinical care? JACC Basic Transl Sci. 2022;7(5):504-17.', '10.1016/j.jacbts.2021.10.018');
export const RIVERA = r('Rivera-Toquica A, Echeverría LE, Arias-Barrera CA, Mendoza-Beltrán F, Hoyos-Ballesteros DH, Plata-Mosquera CA, et al. Adherence to treatment guidelines in ambulatory heart failure patients with reduced ejection fraction in a Latin-American country: observational study of the Colombian Heart Failure Registry (RECOLFACA). Cardiology. 2024;149(3):228-36.', '10.1159/000535916');
export const VADUGANATHAN_LIFE = r('Vaduganathan M, Claggett BL, Jhund PS, Cunningham JW, Pedro Ferreira J, Zannad F, et al. Estimating lifetime benefits of comprehensive disease-modifying pharmacological therapies in patients with heart failure with reduced ejection fraction: a comparative analysis of three randomised controlled trials. Lancet. 2020;396(10244):121-8.', '10.1016/S0140-6736(20)30748-0');
export const TROMP = r('Tromp J, Ouwerkerk W, van Veldhuisen DJ, Hillege HL, Richards AM, van der Meer P, et al. A systematic review and network meta-analysis of pharmacological treatment of heart failure with reduced ejection fraction. JACC Heart Fail. 2022;10(2):73-84.', '10.1016/j.jchf.2021.09.004');
export const STRONG = r('Mebazaa A, Davison B, Chioncel O, Cohen-Solal A, Diaz R, Filippatos G, et al. Safety, tolerability and efficacy of up-titration of guideline-directed medical therapies for acute heart failure (STRONG-HF): a multinational, open-label, randomised, trial. Lancet. 2022;400(10367):1938-52.', '10.1016/S0140-6736(22)02076-1');
export const TRED = r('Halliday BP, Wassall R, Lota AS, Khalique Z, Gregson J, Newsome S, et al. Withdrawal of pharmacological treatment for heart failure in patients with recovered dilated cardiomyopathy (TRED-HF): an open-label, pilot, randomised trial. Lancet. 2019;393(10166):61-73.', '10.1016/S0140-6736(18)32484-X');
export const MULLENS = r('Mullens W, Damman K, Testani JM, Martens P, Mueller C, Lassus J, et al. Evaluation of kidney function throughout the heart failure trajectory - a position statement from the Heart Failure Association of the European Society of Cardiology. Eur J Heart Fail. 2020;22(4):584-603.', '10.1002/ejhf.1697');

// ARNI y angioedema
export const PARADIGM = r('McMurray JJ, Packer M, Desai AS, Gong J, Lefkowitz MP, Rizkala AR, et al. Angiotensin-neprilysin inhibition versus enalapril in heart failure. N Engl J Med. 2014;371(11):993-1004.', '10.1056/NEJMoa1409077');
export const SHI = r('Shi V, Senni M, Streefkerk H, Modgill V, Zhou W, Kaplan A. Angioedema in heart failure patients treated with sacubitril/valsartan (LCZ696) or enalapril in the PARADIGM-HF study. Int J Cardiol. 2018;264:118-23.', '10.1016/j.ijcard.2018.03.121');
export const OCTAVE = r('Kostis JB, Packer M, Black HR, Schmieder R, Henry D, Levy E. Omapatrilat and enalapril in patients with hypertension: the Omapatrilat Cardiovascular Treatment vs. Enalapril (OCTAVE) trial. Am J Hypertens. 2004;17(2):103-11.', '10.1016/j.amjhyper.2003.09.014');
export const ANSARA = r('Ansara AJ, Kolanczyk DM, Koehler JM. Neprilysin inhibition with sacubitril/valsartan in the treatment of heart failure: mortality bang for your buck. J Clin Pharm Ther. 2016;41(2):119-27.', '10.1111/jcpt.12363');
export const RODGERS = r('Rodgers JE. Sacubitril/Valsartan: the newest addition to the toolbox for guideline-directed medical therapy of heart failure. Am J Med. 2017;130(6):635-9.', '10.1016/j.amjmed.2017.02.010');
export const TITRATION = r('Senni M, McMurray JJ, Wachter R, McIntyre HF, Reyes A, Majercak I, et al. Initiating sacubitril/valsartan (LCZ696) in heart failure: results of TITRATION, a double-blind, randomized comparison of two uptitration regimens. Eur J Heart Fail. 2016;18(9):1193-202.', '10.1002/ejhf.548');
export const CRUZ = r('Cruz Rodriguez JB, Cu C, Siddiqui T. Narrative review in the current role of angiotensin receptor-neprilysin inhibitors. Ann Transl Med. 2021;9(6):518.', '10.21037/atm-20-4038');
export const PIONEER = r('Velazquez EJ, Morrow DA, DeVore AD, Duffy CI, Ambrosy AP, McCague K, et al. Angiotensin-neprilysin inhibition in acute decompensated heart failure. N Engl J Med. 2019;380(6):539-48.', '10.1056/NEJMoa1812851');
export const PACKER30 = r('Packer M, McMurray JJ, Desai AS, Gong J, Lefkowitz MP, Rizkala AR, et al. Angiotensin receptor neprilysin inhibition compared with enalapril on the risk of clinical progression in surviving patients with heart failure. Circulation. 2015;131(1):54-61.', '10.1161/CIRCULATIONAHA.114.013748');
export const SUFFRITTI = r('Suffritti C, Chan S, Ferrara AL, Lekli E, Palestra F, Tuncay G, et al. Bradykinin-Mediated angioedema induced by drugs. J Clin Med. 2025;14(16):5712.', '10.3390/jcm14165712');

// IECA y ARA-II
export const SOLVD = r('SOLVD Investigators, Yusuf S, Pitt B, Davis CE, Hood WB, Cohn JN. Effect of enalapril on survival in patients with reduced left ventricular ejection fractions and congestive heart failure. N Engl J Med. 1991;325(5):293-302.', '10.1056/NEJM199108013250501');
export const CONSENSUS = r('CONSENSUS Trial Study Group. Effects of enalapril on mortality in severe congestive heart failure. Results of the Cooperative North Scandinavian Enalapril Survival Study (CONSENSUS). N Engl J Med. 1987;316(23):1429-35.', '10.1056/NEJM198706043162301');
export const ATLAS = r('Packer M, Poole-Wilson PA, Armstrong PW, Cleland JG, Horowitz JD, Massie BM, et al. Comparative effects of low and high doses of the angiotensin-converting enzyme inhibitor, lisinopril, on morbidity and mortality in chronic heart failure. ATLAS Study Group. Circulation. 1999;100(23):2312-8.', '10.1161/01.cir.100.23.2312');
export const CHARM_ALT = r('Granger CB, McMurray JJ, Yusuf S, Held P, Michelson EL, Olofsson B, et al. Effects of candesartan in patients with chronic heart failure and reduced left-ventricular systolic function intolerant to angiotensin-converting-enzyme inhibitors: the CHARM-Alternative trial. Lancet. 2003;362(9386):772-6.', '10.1016/S0140-6736(03)14284-5');
export const VALHEFT = r('Cohn JN, Tognoni G, Valsartan Heart Failure Trial Investigators. A randomized trial of the angiotensin-receptor blocker valsartan in chronic heart failure. N Engl J Med. 2001;345(23):1667-75.', '10.1056/NEJMoa010713');
export const HEAAL = r('Konstam MA, Neaton JD, Dickstein K, Drexler H, Komajda M, Martinez FA, et al. Effects of high-dose versus low-dose losartan on clinical outcomes in patients with heart failure (HEAAL study): a randomised, double-blind trial. Lancet. 2009;374(9704):1840-8.', '10.1016/S0140-6736(09)61913-9');
export const HU = r('Hu Y, Liang L, Liu S, Kung JY, Banh HL. Angiotensin-converting enzyme inhibitor induced cough compared with placebo, and other antihypertensives: a systematic review, and network meta-analysis. J Clin Hypertens (Greenwich). 2023;25(8):661-88.', '10.1111/jch.14695');
export const BANGALORE = r('Bangalore S, Kumar S, Messerli FH. Angiotensin-converting enzyme inhibitor associated cough: deceptive information from the Physicians\' Desk Reference. Am J Med. 2010;123(11):1016-30.', '10.1016/j.amjmed.2010.06.014');
export const CURTIS = r('Curtis RM, Felder S, Borici-Mazi R, Ball I. ACE-I angioedema: accurate clinical diagnosis may prevent epinephrine-induced harm. West J Emerg Med. 2016;17(3):283-9.', '10.5811/westjem.2016.2.29224');

// Betabloqueadores
export const MERIT = r('Effect of metoprolol CR/XL in chronic heart failure: Metoprolol CR/XL Randomised Intervention Trial in Congestive Heart Failure (MERIT-HF). Lancet. 1999;353(9169):2001-7.', '10.1016/S0140-6736(99)04440-2');
export const CIBIS2 = r('The Cardiac Insufficiency Bisoprolol Study II (CIBIS-II): a randomised trial. Lancet. 1999;353(9146):9-13.', '10.1016/S0140-6736(98)11181-9');
export const COPERNICUS = r('Packer M, Coats AJ, Fowler MB, Katus HA, Krum H, Mohacsi P, et al. Effect of carvedilol on survival in severe chronic heart failure. N Engl J Med. 2001;344(22):1651-8.', '10.1056/NEJM200105313442201');
export const SENIORS = r('Flather MD, Shibata MC, Coats AJ, Van Veldhuisen DJ, Parkhomenko A, Borbola J, et al. Randomized trial to determine the effect of nebivolol on mortality and cardiovascular hospital admission in elderly patients with heart failure (SENIORS). Eur Heart J. 2005;26(3):215-25.', '10.1093/eurheartj/ehi115');
export const COMET = r('Poole-Wilson PA, Swedberg K, Cleland JG, Di Lenarda A, Hanrath P, Komajda M, et al. Comparison of carvedilol and metoprolol on clinical outcomes in patients with chronic heart failure in the Carvedilol Or Metoprolol European Trial (COMET): randomised controlled trial. Lancet. 2003;362(9377):7-13.', '10.1016/S0140-6736(03)13800-7');
export const BCONVINCED = r('Jondeau G, Neuder Y, Eicher JC, Jourdain P, Fauveau E, Galinier M, et al. B-CONVINCED: Beta-blocker CONtinuation Vs. INterruption in patients with Congestive heart failure hospitalizED for a decompensation episode. Eur Heart J. 2009;30(18):2186-92.', '10.1093/eurheartj/ehp323');
export const KOTECHA = r('Kotecha D, Holmes J, Krum H, Altman DG, Manzano L, Cleland JG, et al. Efficacy of β blockers in patients with heart failure plus atrial fibrillation: an individual-patient data meta-analysis. Lancet. 2014;384(9961):2235-43.', '10.1016/S0140-6736(14)61373-8');
export const SESSA = r('Sessa M, Mascolo A, Rasmussen DB, Kragholm K, Jensen MT, Sportiello L, et al. Beta-blocker choice and exchangeability in patients with heart failure and chronic obstructive pulmonary disease: an Italian register-based cohort study. Sci Rep. 2019;9(1):11465.', '10.1038/s41598-019-47967-y');
export const BISO_INDIA = r('Sharma K, Sathe S, Desai B, Manchanda S, Mohan J, Bansal M, et al. Optimizing cardiovascular outcomes with bisoprolol: an evidence-based perspective. Cureus. 2025;17(8):e89579.', '10.7759/cureus.89579');
export const BICS = r('Devereux G, Cotton S, Nath M, McMeekin N, Campbell K, Chaudhuri R, et al. Bisoprolol in patients with chronic obstructive pulmonary disease at high risk of exacerbation: the BICS randomized clinical trial. JAMA. 2024;332(6):462-70.', '10.1001/jama.2024.8771');

// Antagonistas del receptor mineralocorticoide
export const RALES = r('Pitt B, Zannad F, Remme WJ, Cody R, Castaigne A, Perez A, et al. The effect of spironolactone on morbidity and mortality in patients with severe heart failure. Randomized Aldactone Evaluation Study Investigators. N Engl J Med. 1999;341(10):709-17.', '10.1056/NEJM199909023411001');
export const EMPHASIS = r('Zannad F, McMurray JJ, Krum H, van Veldhuisen DJ, Swedberg K, Shi H, et al. Eplerenone in patients with systolic heart failure and mild symptoms. N Engl J Med. 2011;364(1):11-21.', '10.1056/NEJMoa1009492');
export const EPHESUS = r('Pitt B, Remme W, Zannad F, Neaton J, Martinez F, Roniker B, et al. Eplerenone, a selective aldosterone blocker, in patients with left ventricular dysfunction after myocardial infarction. N Engl J Med. 2003;348(14):1309-21.', '10.1056/NEJMoa030207');
export const FINEARTS = r('Solomon SD, McMurray JJV, Vaduganathan M, Claggett B, Jhund PS, Desai AS, et al. Finerenone in heart failure with mildly reduced or preserved ejection fraction. N Engl J Med. 2024;391(16):1475-85.', '10.1056/NEJMoa2407107');
export const JUURLINK = r('Juurlink DN, Mamdani MM, Lee DS, Kopp A, Austin PC, Laupacis A, et al. Rates of hyperkalemia after publication of the Randomized Aldactone Evaluation Study. N Engl J Med. 2004;351(6):543-51.', '10.1056/NEJMoa040135');
export const BEAVERS = r('Beavers CJ, Greene SJ. Hyperkalemia in heart failure with reduced ejection fraction: implications and management. Heart Fail Rev. 2025;30(6):1291-305.', '10.1007/s10741-025-10549-4');
export const VANSPALL = r('Van Spall HGC, Vardeny O. Mineralocorticoid receptor antagonists for the treatment of heart failure and kidney disease: a state-of-the-art review. Heart Fail Rev. 2026;31(1):68.', '10.1007/s10741-026-10636-0');
export const MICHOS = r('Michos ED, Ambrosy AP, Fonarow GC. Practical implementation of steroidal and nonsteroidal mineralocorticoid receptor antagonists in the management of heart failure. JACC Adv. 2026;5(10 Pt 2):103280.', '10.1016/j.jacadv.2026.103280');
export const BOGIN = r('Bogin V, Weir MR. Eplerenone revisited: a balanced reappraisal of its role in hypertension, heart failure, and cardiorenal disease. J Cardiovasc Pharmacol. 2026;88(4):317-27.', '10.1097/FJC.0000000000001875');

// iSGLT2
export const DAPAHF = r('McMurray JJV, Solomon SD, Inzucchi SE, Køber L, Kosiborod MN, Martinez FA, et al. Dapagliflozin in patients with heart failure and reduced ejection fraction. N Engl J Med. 2019;381(21):1995-2008.', '10.1056/NEJMoa1911303');
export const EMPEROR_R = r('Packer M, Anker SD, Butler J, Filippatos G, Pocock SJ, Carson P, et al. Cardiovascular and renal outcomes with empagliflozin in heart failure. N Engl J Med. 2020;383(15):1413-24.', '10.1056/NEJMoa2022190');
export const DELIVER = r('Solomon SD, McMurray JJV, Claggett B, de Boer RA, DeMets D, Hernandez AF, et al. Dapagliflozin in heart failure with mildly reduced or preserved ejection fraction. N Engl J Med. 2022;387(12):1089-98.', '10.1056/NEJMoa2206286');
export const EMPEROR_P = r('Anker SD, Butler J, Filippatos G, Ferreira JP, Bocchi E, Böhm M, et al. Empagliflozin in heart failure with a preserved ejection fraction. N Engl J Med. 2021;385(16):1451-61.', '10.1056/NEJMoa2107038');
export const META5 = r('Vaduganathan M, Docherty KF, Claggett BL, Jhund PS, de Boer RA, Hernandez AF, et al. SGLT-2 inhibitors in patients with heart failure: a comprehensive meta-analysis of five randomised controlled trials. Lancet. 2022;400(10354):757-67.', '10.1016/S0140-6736(22)01429-5');
export const EMPULSE = r('Voors AA, Angermann CE, Teerlink JR, Collins SP, Kosiborod M, Biegus J, et al. The SGLT2 inhibitor empagliflozin in patients hospitalized for acute heart failure: a multinational randomized trial. Nat Med. 2022;28(3):568-74.', '10.1038/s41591-021-01659-1');
export const BERG = r('Berg DD, Jhund PS, Docherty KF, Murphy SA, Verma S, Inzucchi SE, et al. Time to clinical benefit of dapagliflozin and significance of prior heart failure hospitalization in patients with heart failure with reduced ejection fraction. JAMA Cardiol. 2021;6(5):499-507.', '10.1001/jamacardio.2020.7585');
export const JHUND = r('Jhund PS, Kondo T, Butt JH, Docherty KF, Claggett BL, Desai AS, et al. Dapagliflozin across the range of ejection fraction in patients with heart failure: a patient-level, pooled meta-analysis of DAPA-HF and DELIVER. Nat Med. 2022;28(9):1956-64.', '10.1038/s41591-022-01971-4');
export const YAU = r('Yau K, Dharia A, Alrowiyti I, Cherney DZI. Prescribing SGLT2 inhibitors in patients with CKD: expanding indications and practical considerations. Kidney Int Rep. 2022;7(7):1463-76.', '10.1016/j.ekir.2022.04.094');

// Casos clínicos
export const LEI = r('Lei M, Cao Y, Yuan M, Xiong J, He H. Case report: a case of bradycardia triggered by diarrhea. Front Med (Lausanne). 2024;11:1405494.', '10.3389/fmed.2024.1405494');
export const PALMQUIST = r('Palmquist S, Mathews B. Isolated intestinal type angioedema due to ACE-inhibitor therapy. Clin Case Rep. 2017;5(5):707-10.', '10.1002/ccr3.925');
export const LEPORE = r('Lepore N, Carpenter T, Wolff A. Angioedema from triple therapy: a case report. Cureus. 2023;15(9):e46247.', '10.7759/cureus.46247');
export const BUSTEA = r('Bustea C, Radu AF, Vesa CM, Radu A, Bodog TM, Bodog RF, et al. Drug-induced complete atrioventricular block in an elderly patient: a case report highlighting digoxin-beta blocker interactions and a paradoxical state. Life (Basel). 2025;15(2):215.', '10.3390/life15020215');

// Betabloqueador en gotas para los ojos
export const TIMOLOL = r('Mäenpää J, Pelkonen O. Cardiac safety of ophthalmic timolol. Expert Opin Drug Saf. 2016;15(11):1549-61.', '10.1080/14740338.2016.1225718');
