/**
 * Referencias que comparten las clases de esta unidad, para que la misma fuente
 * se cite igual en todas. Abiertas el 22-dic-2026 en PubMed, PubMed Central o en
 * el depósito abierto de PMC.
 *
 * Texto completo: consenso, adaKdigo, renalSglt2 (manuscrito), yau, awdishu, mapaDiasEnfermedad,
 * meco, selbie, leader, cambioGlp1 (partes citadas), kane, naionMeta, pedagogos,
 * gorgojo, vazquez, min, nuako, perioperatorio, postHocTirz, elhassan, empaKidney,
 * masasInsulina.
 * Solo el resumen: todas las demás.
 *
 * NO se pudieron abrir y por eso no se citan: las fichas técnicas (EMA, FDA, INVIMA)
 * de ningún medicamento ni los Standards of Care de la ADA. Las dosis salen de las
 * revisiones citadas y hay que contrastarlas con la ficha vigente de cada producto.
 */
const doi = (d) => `https://doi.org/${d}`;
const r = (cita, d) => ({ cita, url: doi(d) });

export const consenso = r('Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', '10.1007/s00125-026-06855-7');
export const adaKdigo = r('de Boer IH, Khunti K, Sadusky T, Tuttle KR, Neumiller JJ, Rhee CM, et al. Diabetes management in chronic kidney disease: a consensus report by the American Diabetes Association (ADA) and Kidney Disease: Improving Global Outcomes (KDIGO). Diabetes Care. 2022;45(12):3075-90.', '10.2337/dci22-0027');

// iSGLT2
export const renalSglt2 = r('Nuffield Department of Population Health Renal Studies Group; SGLT2 inhibitor Meta-Analysis Cardio-Renal Trialists\' Consortium. Impact of diabetes on the effects of sodium glucose co-transporter-2 inhibitors on kidney outcomes: collaborative meta-analysis of large placebo-controlled trials. Lancet. 2022;400(10365):1788-801.', '10.1016/S0140-6736(22)02074-8');
export const icSglt2 = r('Vaduganathan M, Docherty KF, Claggett BL, Jhund PS, de Boer RA, Hernandez AF, et al. SGLT-2 inhibitors in patients with heart failure: a comprehensive meta-analysis of five randomised controlled trials. Lancet. 2022;400(10354):757-67.', '10.1016/S0140-6736(22)01429-5');
export const dapaHf = r('McMurray JJV, Solomon SD, Inzucchi SE, Køber L, Kosiborod MN, Martinez FA, et al. Dapagliflozin in patients with heart failure and reduced ejection fraction. N Engl J Med. 2019;381(21):1995-2008.', '10.1056/NEJMoa1911303');
export const deliver = r('Solomon SD, McMurray JJV, Claggett B, de Boer RA, DeMets D, Hernandez AF, et al. Dapagliflozin in heart failure with mildly reduced or preserved ejection fraction. N Engl J Med. 2022;387(12):1089-98.', '10.1056/NEJMoa2206286');
export const emperorR = r('Packer M, Anker SD, Butler J, Filippatos G, Pocock SJ, Carson P, et al. Cardiovascular and renal outcomes with empagliflozin in heart failure. N Engl J Med. 2020;383(15):1413-24.', '10.1056/NEJMoa2022190');
export const emperorP = r('Anker SD, Butler J, Filippatos G, Ferreira JP, Bocchi E, Böhm M, et al. Empagliflozin in heart failure with a preserved ejection fraction. N Engl J Med. 2021;385(16):1451-61.', '10.1056/NEJMoa2107038');
export const empulse = r('Voors AA, Angermann CE, Teerlink JR, Collins SP, Kosiborod M, Biegus J, et al. The SGLT2 inhibitor empagliflozin in patients hospitalized for acute heart failure: a multinational randomized trial. Nat Med. 2022;28(3):568-74.', '10.1038/s41591-021-01659-1');
export const dapaCkd = r('Heerspink HJL, Stefánsson BV, Correa-Rotter R, Chertow GM, Greene T, Hou FF, et al. Dapagliflozin in patients with chronic kidney disease. N Engl J Med. 2020;383(15):1436-46.', '10.1056/NEJMoa2024816');
export const empaKidney = r('The EMPA-KIDNEY Collaborative Group; Herrington WG, Staplin N, Wanner C, Green JB, Hauske SJ, et al. Empagliflozin in patients with chronic kidney disease. N Engl J Med. 2023;388(2):117-27.', '10.1056/NEJMoa2204233');
export const empaReg = r('Zinman B, Wanner C, Lachin JM, Fitchett D, Bluhmki E, Hantel S, et al. Empagliflozin, cardiovascular outcomes, and mortality in type 2 diabetes. N Engl J Med. 2015;373(22):2117-28.', '10.1056/NEJMoa1504720');
export const declare = r('Wiviott SD, Raz I, Bonaca MP, Mosenzon O, Kato ET, Cahn A, et al. Dapagliflozin and cardiovascular outcomes in type 2 diabetes. N Engl J Med. 2019;380(4):347-57.', '10.1056/NEJMoa1812389');
export const canvas = r('Neal B, Perkovic V, Mahaffey KW, de Zeeuw D, Fulcher G, Erondu N, et al. Canagliflozin and cardiovascular and renal events in type 2 diabetes. N Engl J Med. 2017;377(7):644-57.', '10.1056/NEJMoa1611925');
export const zelniker = r('Zelniker TA, Wiviott SD, Raz I, Im K, Goodrich EL, Bonaca MP, et al. SGLT2 inhibitors for primary and secondary prevention of cardiovascular and renal outcomes in type 2 diabetes: a systematic review and meta-analysis of cardiovascular outcome trials. Lancet. 2019;393(10166):31-9.', '10.1016/S0140-6736(18)32590-X');
export const yau = r('Yau K, Dharia A, Alrowiyti I, Cherney DZI. Prescribing SGLT2 inhibitors in patients with CKD: expanding indications and practical considerations. Kidney Int Rep. 2022;7(7):1463-76.', '10.1016/j.ekir.2022.04.094');
export const meco = r('Meco M, Agosteo E, Zulli P, Nisi F, Giustiniano E. Beyond glycemia: pharmacology-driven ketogenesis and euglycemic DKA with SGLT2 inhibitors—a practical review for acute care. J Pers Med. 2026;16(3):156.', '10.3390/jpm16030156');
export const selbie = r('Selbie JHJ, Hiyama S, Pandit H. Euglycemic diabetic ketoacidosis and its prevention in elective surgical patients taking sodium-glucose linked transporter 2 inhibitors: an international perspective. Arthroplast Today. 2025;35:101840.', '10.1016/j.artd.2025.101840');

// Días de enfermedad
export const awdishu = r('Awdishu L, Maxson R, Gratt C, Rubenzik T, Battistella M. KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: a primer on what pharmacists need to know. Am J Health Syst Pharm. 2025;82(12):660-71.', '10.1093/ajhp/zxaf044');
export const diasEnfermedad = r('Watson KE, Dhaliwal K, Robertshaw S, Verdin N, Benterud E, Lamont N, et al. Consensus recommendations for sick day medication guidance for people with diabetes, kidney, or cardiovascular disease: a modified Delphi process. Am J Kidney Dis. 2023;81(5):564-74.', '10.1053/j.ajkd.2022.10.012');
export const mapaDiasEnfermedad = r('Watson KE, Dhaliwal K, McMurtry E, Donald T, Lamont N, Benterud E, et al. Sick day medication guidance for people with diabetes, kidney disease, or cardiovascular disease: a systematic scoping review. Kidney Med. 2022;4(9):100491.', '10.1016/j.xkme.2022.100491');
export const bouwmans = r('Bouwmans P, Clase CM, Carrero JJ. Drug stewardship for RAS inhibitors and SGLT2 inhibitors in chronic kidney disease: stay on, restart. Nephrol Dial Transplant. 2026;41(7):1191-203.', '10.1093/ndt/gfag008');

// Liraglutida
export const leader = r('Marso SP, Daniels GH, Brown-Frandsen K, Kristensen P, Mann JFE, Nauck MA, et al. Liraglutide and cardiovascular outcomes in type 2 diabetes. N Engl J Med. 2016;375(4):311-22.', '10.1056/NEJMoa1603827');
export const scaleObesidad = r('Pi-Sunyer X, Astrup A, Fujioka K, Greenway F, Halpern A, Krempf M, et al. A randomized, controlled trial of 3.0 mg of liraglutide in weight management. N Engl J Med. 2015;373(1):11-22.', '10.1056/NEJMoa1411892');
export const scaleDiabetes = r('Davies MJ, Bergenstal R, Bode B, Kushner RF, Lewin A, Skjøth TV, et al. Efficacy of liraglutide for weight loss among patients with type 2 diabetes: the SCALE Diabetes randomized clinical trial. JAMA. 2015;314(7):687-99.', '10.1001/jama.2015.9676');
export const step8 = r('Rubino DM, Greenway FL, Khalid U, O\'Neil PM, Rosenstock J, Sørrig R, et al. Effect of weekly subcutaneous semaglutide vs daily liraglutide on body weight in adults with overweight or obesity without diabetes: the STEP 8 randomized clinical trial. JAMA. 2022;327(2):138-50.', '10.1001/jama.2021.23619');
export const fight = r('Margulies KB, Hernandez AF, Redfield MM, Givertz MM, Oliveira GH, Cole R, et al. Effects of liraglutide on clinical stability among patients with advanced heart failure and reduced ejection fraction: a randomized clinical trial. JAMA. 2016;316(5):500-8.', '10.1001/jama.2016.10260');
export const live = r('Jorsal A, Kistorp C, Holmager P, Tougaard RS, Nielsen R, Hänselmann A, et al. Effect of liraglutide, a glucagon-like peptide-1 analogue, on left ventricular function in stable chronic heart failure patients with and without diabetes (LIVE): a multicentre, double-blind, randomised, placebo-controlled trial. Eur J Heart Fail. 2017;19(1):69-77.', '10.1002/ejhf.657');
export const cambioGlp1 = r('Jain AB, Ali A, Gorgojo Martínez JJ, Hramiak I, Kavia K, Madsbad S, et al. Switching between GLP-1 receptor agonists in clinical practice: expert consensus and practical guidance. Int J Clin Pract. 2021;75(2):e13731.', '10.1111/ijcp.13731');

// Semaglutida y grupo
export const sustain6 = r('Marso SP, Bain SC, Consoli A, Eliaschewitz FG, Jódar E, Leiter LA, et al. Semaglutide and cardiovascular outcomes in patients with type 2 diabetes. N Engl J Med. 2016;375(19):1834-44.', '10.1056/NEJMoa1607141');
export const pioneer6 = r('Husain M, Birkenfeld AL, Donsmark M, Dungan K, Eliaschewitz FG, Franco DR, et al. Oral semaglutide and cardiovascular outcomes in patients with type 2 diabetes. N Engl J Med. 2019;381(9):841-51.', '10.1056/NEJMoa1901118');
export const soul = r('McGuire DK, Marx N, Mulvagh SL, Deanfield JE, Inzucchi SE, Pop-Busui R, et al. Oral semaglutide and cardiovascular outcomes in high-risk type 2 diabetes. N Engl J Med. 2025;392(20):2001-12.', '10.1056/NEJMoa2501006');
export const flow = r('Perkovic V, Tuttle KR, Rossing P, Mahaffey KW, Mann JFE, Bakris G, et al. Effects of semaglutide on chronic kidney disease in patients with type 2 diabetes. N Engl J Med. 2024;391(2):109-21.', '10.1056/NEJMoa2403347');
export const select = r('Lincoff AM, Brown-Frandsen K, Colhoun HM, Deanfield J, Emerson SS, Esbjerg S, et al. Semaglutide and cardiovascular outcomes in obesity without diabetes. N Engl J Med. 2023;389(24):2221-32.', '10.1056/NEJMoa2307563');
export const stepHf = r('Kosiborod MN, Petrie MC, Borlaug BA, Butler J, Davies MJ, Hovingh GK, et al. Semaglutide in patients with obesity-related heart failure and type 2 diabetes. N Engl J Med. 2024;390(15):1394-407.', '10.1056/NEJMoa2313917');
export const metaGlp1 = r('Lee MMY, Sattar N, Pop-Busui R, Deanfield J, Emerson SS, Inzucchi SE, et al. Cardiovascular and kidney outcomes and mortality with long-acting injectable and oral glucagon-like peptide 1 receptor agonists in individuals with type 2 diabetes: a systematic review and meta-analysis of randomized trials. Diabetes Care. 2025;48(5):846-59.', '10.2337/dc25-0241');
export const pedagogos = r('Pedagogos E, Chen R, Nelson A, Badve S, Rasalam R, MacIsaac R. Semaglutide in type 2 diabetes and chronic kidney disease in Australia: practical clinical considerations from a multidisciplinary panel. Intern Med J. 2026;56(11):1877-95.', '10.1111/imj.70647');
export const kane = r('Kane MP, Triplitt CL, Solis-Herrera CD. Management of type 2 diabetes with oral semaglutide: practical guidance for pharmacists. Am J Health Syst Pharm. 2021;78(7):556-67.', '10.1093/ajhp/zxaa413');
export const naionMeta = r('Chrzanowski J, Walicka M, Burzyński J, Zaraś M, Michalak A, Fendler W. Semaglutide-associated risk of nonarteritic anterior ischemic optic neuropathy in patients with type 2 diabetes: a systematic review and meta-analysis of observational studies. PLoS Med. 2026;23(5):e1005064.', '10.1371/journal.pmed.1005064');
export const naionEca = r('Liu Z, Raveendran D, Fourlanos S, Chong EW. Rate and risk of nonarteritic anterior ischemic optic neuropathy with semaglutide use for diabetes and weight loss: a systematic review and meta-analysis. Ophthalmology. 2026;133(5):589-98.', '10.1016/j.ophtha.2025.12.022');
export const gorgojo = r('Gorgojo-Martínez JJ, Mezquita-Raya P, Carretero-Gómez J, Castro A, Cebrián-Cuenca A, de Torres-Sánchez A, et al. Clinical recommendations to manage gastrointestinal adverse events in patients treated with GLP-1 receptor agonists: a multidisciplinary expert consensus. J Clin Med. 2022;12(1):145.', '10.3390/jcm12010145');
export const min = r('Min JS, Jo SJ, Lee S, Kim DY, Kim DH, Lee CB, et al. A comprehensive review on the pharmacokinetics and drug-drug interactions of approved GLP-1 receptor agonists and a dual GLP-1/GIP receptor agonist. Drug Des Devel Ther. 2025;19:3509-37.', '10.2147/DDDT.S506957');
export const perioperatorio = r('Shen N, Zhu C, Wang F, Wu M. Medication safety and perioperative risk management of GLP-1 receptor agonists: a pharmacist-led framework for individualized care. Ther Clin Risk Manag. 2026;22:623743.', '10.2147/TCRM.S623743');
export const falsificados = r('Ashraf AR, Mackey TK, Vida RG, Kulcsár G, Schmidt J, Balázs O, et al. Multifactor quality and safety analysis of semaglutide products sold by online sellers without a prescription: market surveillance, content analysis, and product purchase evaluation study. J Med Internet Res. 2024;26:e65440.', '10.2196/65440');

// Tirzepatida
export const surpassCvot = r('Nicholls SJ, Pavo I, Bhatt DL, Buse JB, Del Prato S, Kahn SE, et al. Cardiovascular outcomes with tirzepatide versus dulaglutide in type 2 diabetes. N Engl J Med. 2025;393(24):2409-20.', '10.1056/NEJMoa2505928');
export const postHocTirz = r('Nissen SE, Wolski K, D\'Alessio D, Weerakkody G, Kiljanski J, Wiese RJ, et al. Cardiorenal outcomes with tirzepatide compared with dulaglutide in patients with diabetes and cardiovascular disease. JAMA Cardiol. 2026;11(6):544-52.', '10.1001/jamacardio.2026.0767');
export const renalTirz = r('Zoungas S, D\'Alessio D, Pavo I, Bhatt DL, Buse JB, Prato SD, et al. A comparison of the effects of tirzepatide and dulaglutide on major kidney events in people with type 2 diabetes: pre-specified exploratory analyses of the SURPASS-CVOT trial. Lancet Diabetes Endocrinol. 2026;14(7):544-57.', '10.1016/S2213-8587(26)00032-X');
export const surpass2 = r('Frías JP, Davies MJ, Rosenstock J, Pérez Manghi FC, Fernández Landó L, Bergman BK, et al. Tirzepatide versus semaglutide once weekly in patients with type 2 diabetes. N Engl J Med. 2021;385(6):503-15.', '10.1056/NEJMoa2107519');
export const surpass5 = r('Dahl D, Onishi Y, Norwood P, Huh R, Bray R, Patel H, et al. Effect of subcutaneous tirzepatide vs placebo added to titrated insulin glargine on glycemic control in patients with type 2 diabetes: the SURPASS-5 randomized clinical trial. JAMA. 2022;327(6):534-45.', '10.1001/jama.2022.0078');
export const surpass6 = r('Rosenstock J, Frías JP, Rodbard HW, Tofé S, Sears E, Huh R, et al. Tirzepatide vs insulin lispro added to basal insulin in type 2 diabetes: the SURPASS-6 randomized clinical trial. JAMA. 2023;330(17):1631-40.', '10.1001/jama.2023.20294');
export const surmount2 = r('Garvey WT, Frias JP, Jastreboff AM, le Roux CW, Sattar N, Aizenberg D, et al. Tirzepatide once weekly for the treatment of obesity in people with type 2 diabetes (SURMOUNT-2): a double-blind, randomised, multicentre, placebo-controlled, phase 3 trial. Lancet. 2023;402(10402):613-26.', '10.1016/S0140-6736(23)01200-X');
export const surmount5 = r('Aronne LJ, Horn DB, le Roux CW, Ho W, Falcon BL, Gomez Valderas E, et al. Tirzepatide as compared with semaglutide for the treatment of obesity. N Engl J Med. 2025;393(1):26-36.', '10.1056/NEJMoa2416394');
export const summit = r('Packer M, Zile MR, Kramer CM, Baum SJ, Litwin SE, Menon V, et al. Tirzepatide for heart failure with preserved ejection fraction and obesity. N Engl J Med. 2025;392(5):427-37.', '10.1056/NEJMoa2410027');
export const vazquez = r('Vázquez LA, Tofé-Povedano S, Bellido-Guerrero D, Botella-Serrano M, Soto-González A, Mezquita-Raya P, et al. Use of tirzepatide in adults with type 2 diabetes mellitus: scientific evidence and practical aspects. Diabetes Ther. 2024;15(7):1501-12.', '10.1007/s13300-024-01587-6');
export const nuako = r('Nuako A, Tu L, Reyes KJC, Chhabria SM, Stanford FC. Pharmacologic treatment of obesity in reproductive aged women. Curr Obstet Gynecol Rep. 2023;12(2):138-46.', '10.1007/s13669-023-00350-1');

// Insulina
export const elhassan = r('Elhassan A, Mohamed AB, Mahgoub A, Singh A, Ali I. Insulin deintensification after glucagon-like peptide-1 (GLP-1)-based therapy in type 2 diabetes: evidence and a practical clinical framework. Cureus. 2026;18(10):e117614.', '10.7759/cureus.117614');
export const masasInsulina = r('Hagiwara S, Taneda S, Fukumoto T, Hagiwara K, Kikuchi M, Kimura T, et al. Localized subcutaneous insulin-derived amyloidosis excised after evaluation using ultrasonography in a patient with type 2 diabetes mellitus. Case Rep Endocrinol. 2017;2017:3985214.', '10.1155/2017/3985214');
