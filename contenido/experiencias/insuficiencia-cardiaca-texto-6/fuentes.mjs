/**
 * Referencias que comparten las cinco fichas. Autores, revista, año, volumen,
 * páginas y DOI salen de PubMed (consulta del 22-dic-2026).
 *
 * Texto completo o las partes que se citan: CRACIUN, DUGGAN, SHARMA, YAU, MICHOS,
 * BEAVERS, KHAN, WU, NASSAR, BOGIN, TITRATION, MAHARAJ y los casos de las imágenes.
 *
 * Solo el resumen: PARADIGM, DAPAHF, DELIVER, BERG, RALES, REBIC, COPERNICUS,
 * COMET, JUURLINK y toda la farmacocinética: AKAHORI, AYALA, SUNAGA, FALCONI,
 * OVERDIEK, GARDINER, FENSTER, MCCRINDLE, HAMMARLUND, MORGAN, GRUNDEN,
 * MAIDEEN, KIDO y DHILLON (leído completo para la ficha de diabetes).
 *
 * NO se pudieron abrir, y por eso no se citan: las fichas técnicas de EMA, AEMPS,
 * FDA y Reino Unido, y la consulta de registros del INVIMA. Lo que dependa del
 * producto (partir, triturar, conservar, dosis olvidada) se remite al prospecto.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Revisiones y guías de uso
export const CRACIUN = r('Craciun ML, Rada M, Pah AM, Crisan S, Vacarescu C, Surducan DA, et al. Contemporary management of heart failure across the ejection fraction spectrum including improved ejection fraction: a narrative review aligned with the 2026 ESC guidelines. J Clin Med. 2026;15(22):8983.', '10.3390/jcm15228983');
export const DUGGAN = r('Duggan A, Hopper I. Pharmacological management of heart failure: treat early and treat fast. Aust Prescr. 2026;49(6):225-34.', '10.18773/austprescr.2026.056');
export const SHARMA = r('Sharma A, Verma S, Bhatt DL, Connelly KA, Swiggum E, Vaduganathan M, et al. Optimizing foundational therapies in patients with HFrEF: how do we translate these findings into clinical care? JACC Basic Transl Sci. 2022;7(5):504-17.', '10.1016/j.jacbts.2021.10.018');
export const YAU = r('Yau K, Dharia A, Alrowiyti I, Cherney DZI. Prescribing SGLT2 inhibitors in patients with CKD: expanding indications and practical considerations. Kidney Int Rep. 2022;7(7):1463-76.', '10.1016/j.ekir.2022.04.094');
export const MICHOS = r('Michos ED, Ambrosy AP, Fonarow GC. Practical implementation of steroidal and nonsteroidal mineralocorticoid receptor antagonists in the management of heart failure. JACC Adv. 2026;5(10 Pt 2):103280.', '10.1016/j.jacadv.2026.103280');
export const BEAVERS = r('Beavers CJ, Greene SJ. Hyperkalemia in heart failure with reduced ejection fraction: implications and management. Heart Fail Rev. 2025;30(6):1291-305.', '10.1007/s10741-025-10549-4');
export const WU = r('Wu L, Rodriguez M, El Hachem K, Krittanawong C. Diuretic treatment in heart failure: a practical guide for clinicians. J Clin Med. 2024;13(15):4470.', '10.3390/jcm13154470');
export const NASSAR = r('Nassar G, Jameson R. Diuretic use in heart failure. Rev Cardiovasc Med. 2025;26(10):39547.', '10.31083/RCM39547');
export const BOGIN = r('Bogin V, Weir MR. Eplerenone revisited: a balanced reappraisal of its role in hypertension, heart failure, and cardiorenal disease. J Cardiovasc Pharmacol. 2026;88(4):317-27.', '10.1097/FJC.0000000000001875');

// Ensayos
export const PARADIGM = r('McMurray JJ, Packer M, Desai AS, Gong J, Lefkowitz MP, Rizkala AR, et al. Angiotensin-neprilysin inhibition versus enalapril in heart failure. N Engl J Med. 2014;371(11):993-1004.', '10.1056/NEJMoa1409077');
export const TITRATION = r('Senni M, McMurray JJ, Wachter R, McIntyre HF, Reyes A, Majercak I, et al. Initiating sacubitril/valsartan (LCZ696) in heart failure: results of TITRATION, a double-blind, randomized comparison of two uptitration regimens. Eur J Heart Fail. 2016;18(9):1193-202.', '10.1002/ejhf.548');
export const DAPAHF = r('McMurray JJV, Solomon SD, Inzucchi SE, Køber L, Kosiborod MN, Martinez FA, et al. Dapagliflozin in patients with heart failure and reduced ejection fraction. N Engl J Med. 2019;381(21):1995-2008.', '10.1056/NEJMoa1911303');
export const DELIVER = r('Solomon SD, McMurray JJV, Claggett B, de Boer RA, DeMets D, Hernandez AF, et al. Dapagliflozin in heart failure with mildly reduced or preserved ejection fraction. N Engl J Med. 2022;387(12):1089-98.', '10.1056/NEJMoa2206286');
export const BERG = r('Berg DD, Jhund PS, Docherty KF, Murphy SA, Verma S, Inzucchi SE, et al. Time to clinical benefit of dapagliflozin and significance of prior heart failure hospitalization in patients with heart failure with reduced ejection fraction. JAMA Cardiol. 2021;6(5):499-507.', '10.1001/jamacardio.2020.7585');
export const RALES = r('Pitt B, Zannad F, Remme WJ, Cody R, Castaigne A, Perez A, et al. The effect of spironolactone on morbidity and mortality in patients with severe heart failure. Randomized Aldactone Evaluation Study Investigators. N Engl J Med. 1999;341(10):709-17.', '10.1056/NEJM199909023411001');
export const REBIC = r('Rohde LE, Rover MM, Figueiredo Neto JA, Danzmann LC, Bertoldi EG, Simões MV, et al. Short-term diuretic withdrawal in stable outpatients with mild heart failure and no fluid retention receiving optimal therapy: a double-blind, multicentre, randomized trial. Eur Heart J. 2019;40(44):3605-12.', '10.1093/eurheartj/ehz554');
export const COPERNICUS = r('Packer M, Coats AJ, Fowler MB, Katus HA, Krum H, Mohacsi P, et al. Effect of carvedilol on survival in severe chronic heart failure. N Engl J Med. 2001;344(22):1651-8.', '10.1056/NEJM200105313442201');
export const COMET = r('Poole-Wilson PA, Swedberg K, Cleland JG, Di Lenarda A, Hanrath P, Komajda M, et al. Comparison of carvedilol and metoprolol on clinical outcomes in patients with chronic heart failure in the Carvedilol Or Metoprolol European Trial (COMET): randomised controlled trial. Lancet. 2003;362(9377):7-13.', '10.1016/S0140-6736(03)13800-7');
export const JUURLINK = r('Juurlink DN, Mamdani MM, Lee DS, Kopp A, Austin PC, Laupacis A, et al. Rates of hyperkalemia after publication of the Randomized Aldactone Evaluation Study. N Engl J Med. 2004;351(6):543-51.', '10.1056/NEJMoa040135');

// Sacubitrilo con valsartán
export const AKAHORI = r('Akahori M, Ayalasomayajula S, Langenickel T, Pal P, Zhou W, Sunkara G. Pharmacokinetics after single ascending dose, food effect, and safety of sacubitril/valsartan (LCZ696), an angiotensin receptor and neprilysin inhibitor, in healthy Japanese subjects. Eur J Drug Metab Pharmacokinet. 2017;42(3):407-16.', '10.1007/s13318-016-0354-1');
export const AYALA = r('Ayalasomayajula S, Langenickel T, Pal P, Boggarapu S, Sunkara G. Clinical pharmacokinetics of sacubitril/valsartan (LCZ696): a novel angiotensin receptor-neprilysin inhibitor. Clin Pharmacokinet. 2017;56(12):1461-78.', '10.1007/s40262-017-0543-3');
export const SUNAGA = r('Sunaga T, Ryo Y. Potential safety signals for rhabdomyolysis associated with high-potency statin use with or without sacubitril/valsartan. Am J Cardiol. 2022;166:127-30.', '10.1016/j.amjcard.2021.11.026');
export const FALCONI = r('Falconi S, Okimi A, Wesley S, Sethi P, Datta P, Krutsch K. The concentration of maternal sacubitril/valsartan transferred into human milk is negligible. Front Public Health. 2024;12:1389513.', '10.3389/fpubh.2024.1389513');
export const NAZZAL = r('Nazzal MA, Iter A, Dawabsheh AQ, Bsharat MA. Valsartan/sacubitril induced isolated angioedema of uvula: a case report. Heliyon. 2024;10(21):e39423.', '10.1016/j.heliyon.2024.e39423');
export const KASHIWAGI = r('Kashiwagi Y, Nagoshi T, Ogawa K, Kawai M, Yoshimura M. Heart failure treatments such as angiotensin receptor/neprilysin inhibitor improve heart failure status and glucose metabolism. Cureus. 2022;14(3):e22762.', '10.7759/cureus.22762');

// Dapagliflozina
export const DHILLON = r('Dhillon S. Dapagliflozin: a review in type 2 diabetes. Drugs. 2019;79(10):1135-46.', '10.1007/s40265-019-01148-3');
export const SUETANI = r('Suetani Y, Arita Y, Iida Y, Ogasawara N. Septic shock due to urinary tract infection in an immunosuppressed patient prescribed dapagliflozin. Cureus. 2022;14(10):e30552.', '10.7759/cureus.30552');
export const ALAZEMI = r('Alazemi N, Ahmad A, Mosbeh A, Albazali A. Dapagliflozin-induced dermatological condition: Sweet\'s syndrome. Cureus. 2026;18(6):e110647.', '10.7759/cureus.110647');

// Espironolactona
export const OVERDIEK = r('Overdiek HW, Merkus FW. Influence of food on the bioavailability of spironolactone. Clin Pharmacol Ther. 1986;40(5):531-6.', '10.1038/clpt.1986.219');
export const GARDINER = r('Gardiner P, Schrode K, Quinlan D, Martin BK, Boreham DR, Rogers MS, et al. Spironolactone metabolism: steady-state serum levels of the sulfur-containing metabolites. J Clin Pharmacol. 1989;29(4):342-7.', '10.1002/j.1552-4604.1989.tb03339.x');
export const FENSTER = r('Fenster PE, Hager WD, Goodman MM. Digoxin-quinidine-spironolactone interaction. Clin Pharmacol Ther. 1984;36(1):70-3.', '10.1038/clpt.1984.141');
export const PHILIP = r('Philip V, Ogunleye OO, Chukwu N, Rosenblum I, Collins S. Linear IgA bullous dermatosis attributable to the use of spironolactone: a case report. Cureus. 2023;15(6):e40690.', '10.7759/cureus.40690');

// Furosemida
export const MCCRINDLE = r('McCrindle JL, Li Kam Wa TC, Barron W, Prescott LF. Effect of food on the absorption of frusemide and bumetanide in man. Br J Clin Pharmacol. 1996;42(6):743-6.', '10.1046/j.1365-2125.1996.00494.x');
export const HAMMARLUND = r('Hammarlund MM, Paalzow LK, Odlind B. Pharmacokinetics of furosemide in man after intravenous and oral administration. Application of moment analysis. Eur J Clin Pharmacol. 1984;26(2):197-207.', '10.1007/BF00630286');
export const RUISZ = r('Ruisz W, Stöllberger C, Finsterer J, Weidinger F. Furosemide-induced severe hypokalemia with rhabdomyolysis without cardiac arrest. BMC Womens Health. 2013;13:30.', '10.1186/1472-6874-13-30');
export const SABLON = r('Sablón-González N, Morán-Calcedo L, Alonso-Ortiz MB, Parodis-López Y, Laurin A, Andrès E, et al. Nephrocalcinosis fortuitously discovered: the role of surreptitious self administration of diuretics. Caspian J Intern Med. 2024;15(1):184-7.', '10.22088/cjim.15.1.22');
export const JOHNSEN = r('Johnsen N, Goldgar S. From pruritus to bullae: recognizing furosemide-induced bullous pemphigoid in an elderly male patient. Cureus. 2025;17(1):e76856.', '10.7759/cureus.76856');

// Carvedilol
export const MORGAN = r('Morgan T. Clinical pharmacokinetics and pharmacodynamics of carvedilol. Clin Pharmacokinet. 1994;26(5):335-46.', '10.2165/00003088-199426050-00002');
export const KIDO = r('Kido K, Brouse SD, Macaulay TE, Charnigo RJ, Anaya P. Dose related patterns of ventricular arrhythmia due to carvedilol withdrawal in patients with systolic heart failure. Curr Drug Saf. 2015;10(3):227-33.', '10.2174/1574886310666150427162904');
export const MAHARAJ = r('Maharaj S, Seegobin K, Perez-Downes J, Bajric B, Chang S, Reddy P. Severe carvedilol toxicity without overdose - caution in cirrhosis. Clin Hypertens. 2017;23:25.', '10.1186/s40885-017-0083-z');
export const GRUNDEN = r('Grunden JW, Gilbert EM, Munger MA. Augmented digoxin concentrations with carvedilol dosing in mild-moderate heart failure. Am J Ther. 1994;1(2):157-61.', '10.1097/00045391-199408000-00009');
export const MAIDEEN = r('Maideen NMP, Rajkapoor B, Muthusamy S, Ramanathan S, Thangadurai SA, Sughir AA. A review on pharmacokinetic and pharmacodynamic drug interactions of adrenergic β-blockers with clinically relevant drugs-an overview. Curr Drug Metab. 2021;22(9):672-82.', '10.2174/1389200222666210614112529');
export const PATEL = r('Patel K, Singh V, Bissonette A. A combination of beta-blockade and calcium channel blockade leading to bradycardia, renal failure, atrioventricular blockade, shock, and hyperkalemia (BRASH) syndrome: a case report. Cureus. 2023;15(6):e40176.', '10.7759/cureus.40176');
export const OKAN = r('Okan T, Arastu A, Zarghami M, Patel V, Chinakwe U, Lasic Z. BRASH phenomenon: a case report on the dangerous combination of bradycardia, acute renal failure, atrioventricular nodal blockade, shock, and hyperkalemia. Cureus. 2025;17(8):e90898.', '10.7759/cureus.90898');

// Dosis olvidadas
export const ALBASSAM = r('Albassam A, Hughes DA. What should patients do if they miss a dose? A systematic review of patient information leaflets and summaries of product characteristics. Eur J Clin Pharmacol. 2021;77(2):251-60.', '10.1007/s00228-020-03003-x');
export const KHAN = r('Khan LA, Jamil A, Greene SJ, Khan MS, Butler J. Aldosterone and potassium in heart failure: overcoming this major impediment in clinical practice. Card Fail Rev. 2024;10:e18.', '10.15420/cfr.2024.09');
