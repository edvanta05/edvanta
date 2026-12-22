/**
 * Referencias de la Unidad 3 del Curso de Farmacología Gastrointestinal.
 * Autores, revista, año, volumen, páginas y DOI copiados de PubMed.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Motilidad y vómito
export const ZHONG = r('Zhong W, Shahbaz O, Teskey G, Beever A, Kachour N, Venketaraman V, et al. Mechanisms of nausea and vomiting: current knowledge and recent advances in intracellular emetic signaling systems. Int J Mol Sci. 2021;22(11):5797.', '10.3390/ijms22115797');
export const FOONG = r('Foong D, Zhou J, Zarrouk A, Ho V, O’Connor MD. Understanding the biology of human interstitial cells of Cajal in gastrointestinal motility. Int J Mol Sci. 2020;21(12):4540.', '10.3390/ijms21124540');
export const ACGGP = r('Camilleri M, Kuo B, Nguyen L, Vaughn VM, Petrey J, Greer K, et al. ACG clinical guideline: gastroparesis. Am J Gastroenterol. 2022;117(8):1197-220.', '10.14309/ajg.0000000000001874');
export const PASRICHA = r('Pasricha PJ, Pehlivanov ND, Gomez G, Vittal H, Lurken MS, Farrugia G. Changes in the gastric enteric nervous system and muscle: a case report on two patients with diabetic gastroparesis. BMC Gastroenterol. 2008;8:21.', '10.1186/1471-230X-8-21');
export const MANDARINO = r('Mandarino FV, Testoni SGG, Barchi A, Azzolini F, Sinagra E, Pepe G, et al. Imaging in gastroparesis: exploring innovative diagnostic approaches, symptoms, and treatment. Life (Basel). 2023;13(8):1743.', '10.3390/life13081743');

// Metoclopramida
export const TSAI = r('Tsai SC, Sheu SY, Chien LN, Lee HC, Yuan EJ, Yuan RY. High exposure compared with standard exposure to metoclopramide associated with a higher risk of parkinsonism: a nationwide population-based cohort study. Br J Clin Pharmacol. 2018;84(9):2000-9.', '10.1111/bcp.13630');
export const ALSAFFAR = r('Al-Saffar A, Lennernäs H, Hellström PM. Gastroparesis, metoclopramide, and tardive dyskinesia: risk revisited. Neurogastroenterol Motil. 2019;31(11):e13617.', '10.1111/nmo.13617');
export const LAU = r('Lau Moon Lin M, Robinson PD, Flank J, Sung L, Dupuis LL. The safety of metoclopramide in children: a systematic review and meta-analysis. Drug Saf. 2016;39(7):675-87.', '10.1007/s40264-016-0418-9');
export const JUNQUEIRA = r('Junqueira DR, Bennett D, Huh SY, Fahrbach K, Neupane B, Betts M. Risk of adverse events associated with domperidone and metoclopramide in gastroparesis: systematic review and meta-analysis. Drugs R D. 2023;23(1):1-20.', '10.1007/s40268-023-00413-x');
export const FINK = r('Fink FM, Bognar M, Hengl P, Paulmichl M, Nofziger C. Case report: metoclopramide induced acute dystonic reaction in adolescent CYP2D6 poor metabolizers. Front Pharmacol. 2023;14:1201566.', '10.3389/fphar.2023.1201566');
export const BEERS = r('2023 American Geriatrics Society Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-81.', '10.1111/jgs.18372');
export const YAMANISHI = r('Yamanishi Y, Iio K, Shimizu K, Kasahara W, Hamaguchi J. Metoclopramide-induced pheochromocytoma crisis: a case report and literature review. Clin Case Rep. 2026;14(3):e72144.', '10.1002/ccr3.72144');
export const OH = r('Oh YS, Yoo SW, Lyoo CH, Kim JS. Decreased thalamic monoamine availability in drug-induced parkinsonism. Sci Rep. 2022;12:3749.', '10.1038/s41598-022-07773-5');

// Domperidona y QT
export const FIFE = r('Fife D, Waller J, Kaplan S, Hu P, Phillips S, Oliveria SA, et al. Awareness of, and compliance with, domperidone revised labeling after a risk-minimization activity in Europe. Clin Drug Investig. 2019;39(11):1057-66.', '10.1007/s40261-019-00831-3');
export const JANUEL = r('Januel E, Corvol JC, Remy P, Meissner WG, Thiriez C, Lanore A, et al. Use and misuse of domperidone in patients living with Parkinson disease in France. Fundam Clin Pharmacol. 2025;39(2):e70002.', '10.1111/fcp.70002');
export const OU = r('Ou LB, Moriello C, Douros A, Filion KB. Domperidone and the risks of sudden cardiac death and ventricular arrhythmia: a systematic review and meta-analysis of observational studies. Br J Clin Pharmacol. 2021;87(10):3649-58.', '10.1111/bcp.14737');
export const BOYCE = r('Boyce MJ, Baisley KJ, Warrington SJ. Pharmacokinetic interaction between domperidone and ketoconazole leads to QT prolongation in healthy volunteers: a randomized, placebo-controlled, double-blind, crossover study. Br J Clin Pharmacol. 2012;73(3):411-21.', '10.1111/j.1365-2125.2011.04093.x');
export const BIEWENGA = r('Biewenga J, Keung C, Solanki B, Natarajan J, Leitz G, Deleu S, et al. Absence of QTc prolongation with domperidone: a randomized, double-blind, placebo- and positive-controlled thorough QT/QTc study in healthy volunteers. Clin Pharmacol Drug Dev. 2015;4(1):41-8.', '10.1002/cpdd.126');
export const VANNOORD = r('van Noord C, Dieleman JP, van Herpen G, Verhamme K, Sturkenboom MC. Domperidone and ventricular arrhythmia or sudden cardiac death: a population-based case-control study in the Netherlands. Drug Saf. 2010;33(11):1003-14.', '10.2165/11536840-000000000-00000');
export const PATEL = r('Patel E, Rosemond D, Afzal A. Ondansetron induced torsades de pointes. Clin Case Rep. 2019;7(8):1557-8.', '10.1002/ccr3.2251');
export const UMAPATHI = r('Umapathi KK, Lee S, Jacobson J, Jandeska S, Nguyen HH. Magnesium supplementation shortens hemodialysis-associated prolonged QT. Cureus. 2020;12(7):e9132.', '10.7759/cureus.9132');

// Náuseas y vómitos en tres situaciones
export const RCOG = r('Nelson-Piercy C, Dean C, Shehmar M, Gadsby R, O’Hara M, Hodson K, et al. The management of nausea and vomiting in pregnancy and hyperemesis gravidarum (Green-top Guideline No. 69). BJOG. 2024;131(7):e1-30.', '10.1111/1471-0528.17739');
export const HUYBRECHTS = r('Huybrechts KF, Hernández-Díaz S, Straub L, Gray KJ, Zhu Y, Patorno E, et al. Association of maternal first-trimester ondansetron use with cardiac malformations and oral clefts in offspring. JAMA. 2018;320(23):2429-37.', '10.1001/jama.2018.18307');
export const FREEDMAN = r('Freedman SB, Williamson-Urquhart S, Plint AC, Dixon A, Beer D, Joubert G, et al. Multidose ondansetron after emergency visits in children with gastroenteritis. N Engl J Med. 2025;393(3):255-66.', '10.1056/NEJMoa2503596');
export const FLOREZ = r('Florez ID, Niño-Serna LF, Beltrán-Arroyave CP. Acute infectious diarrhea and gastroenteritis in children. Curr Infect Dis Rep. 2020;22(2):4.', '10.1007/s11908-020-0713-6');
export const ESPGHAN = r('Guarino A, Ashkenazi S, Gendrel D, Lo Vecchio A, Shamir R, Szajewska H, et al. European Society for Pediatric Gastroenterology, Hepatology, and Nutrition/European Society for Pediatric Infectious Diseases evidence-based guidelines for the management of acute gastroenteritis in children in Europe: update 2014. J Pediatr Gastroenterol Nutr. 2014;59(1):132-52.', '10.1097/MPG.0000000000000375');
export const APFEL = r('Apfel CC, Läärä E, Koivuranta M, Greim CA, Roewer N. A simplified risk score for predicting postoperative nausea and vomiting: conclusions from cross-validations between two centers. Anesthesiology. 1999;91(3):693-700.', '10.1097/00000542-199909000-00022');
export const GAN = r('Gan TJ, Belani KG, Bergese S, Chung F, Diemunsch P, Habib AS, et al. Fourth consensus guidelines for the management of postoperative nausea and vomiting. Anesth Analg. 2020;131(2):411-48.', '10.1213/ANE.0000000000004833');
export const NASRI = r('Nasri S, Aichouni N, Ettayeb M, Mebrouk Y, Kamaoui I. Encéphalopathie de Wernicke: complication rare de l’hyperemesis gravidarum. Pan Afr Med J. 2020;36:267.', '10.11604/pamj.2020.36.267.18468');
export const ALJEHANI = r('Aljehani SM, Zaidan TID, AlHarbi NO, Allahyani BH, Zouaoui BR, Alsaidalan RH, et al. Pediatric intussusception due to basidiobolomycosis: a case report and literature review. BMC Pediatr. 2022;22:427.', '10.1186/s12887-022-03495-9');

// Laxantes
export const AGACIC = r('Chang L, Chey WD, Imdad A, Almario CV, Bharucha AE, Diem S, et al. American Gastroenterological Association-American College of Gastroenterology clinical practice guideline: pharmacological management of chronic idiopathic constipation. Gastroenterology. 2023;164(7):1086-106.', '10.1053/j.gastro.2023.03.214');
export const DEGIORGIO = r('De Giorgio R, Zucco FM, Chiarioni G, Mercadante S, Corazziari ES, Caraceni A, et al. Management of opioid-induced constipation and bowel dysfunction: expert opinion of an Italian multidisciplinary panel. Adv Ther. 2021;38(7):3589-621.', '10.1007/s12325-021-01766-y');
export const CHEPYALA = r('Chepyala PR, Daniel AR, Gould MB, Gill M, Ganti L. Stercoral colitis secondary to opiate-induced constipation. Cureus. 2023;15(12):e50511.', '10.7759/cureus.50511');
export const EZIKE = r('Ezike KN, Okwudire-Ejeh IA, Salu IK, Nnabuchi CV, Aghahowa ME, Ani FO, et al. Biopsy-proven melanosis coli initially diagnosed as candidiasis on colonoscopy: a report of two cases from North Central Nigeria. Cureus. 2023;15(1):e34393.', '10.7759/cureus.34393');

// Antidiarreicos y rehidratación
export const BINDER = r('Binder HJ, Brown I, Ramakrishna BS, Young GP. Oral rehydration therapy in the second decade of the twenty-first century. Curr Gastroenterol Rep. 2014;16(3):376.', '10.1007/s11894-014-0376-2');
export const ZUBAIRI = r('Zubairi MBA, Naqvi SK, Ali AA, Sharif A, Salam RA, Hasnain Z, et al. Low-osmolarity oral rehydration solution for childhood diarrhoea: a systematic review and meta-analysis. J Glob Health. 2024;14:04166.', '10.7189/jogh.14.04166');
export const LIFSCHITZ = r('Lifschitz C, Kozhevnikov O, Oesterling C, Anbar A, Walker S. Acute gastroenteritis—changes to the recommended original oral rehydrating salts: a review. Front Pediatr. 2023;11:1294490.', '10.3389/fped.2023.1294490');
export const LI = r('Li STT, Grossman DC, Cummings P. Loperamide therapy for acute diarrhea in children: systematic review and meta-analysis. PLoS Med. 2007;4(3):e98.', '10.1371/journal.pmed.0040098');
export const LIANG = r('Liang Y, Zhang L, Zeng L, Gordon M, Wen J. Racecadotril for acute diarrhoea in children. Cochrane Database Syst Rev. 2019;12(12):CD009359.', '10.1002/14651858.CD009359.pub2');
export const LAZZERINI = r('Lazzerini M, Wanzira H. Oral zinc for treating diarrhoea in children. Cochrane Database Syst Rev. 2016;12(12):CD005436.', '10.1002/14651858.CD005436.pub5');
export const RAWALA = r('Rawala MS, Gulati R, Rizvi S. Cardiac dysrhythmia associated with opioid toxicity. Cureus. 2020;12(5):e8243.', '10.7759/cureus.8243');
export const ARNOLD = r('Arnold C, Martinez Martinez CJ. Loperamide overdose. Cureus. 2019;11(5):e4753.', '10.7759/cureus.4753');
export const ABDELHAKIM = r('Abdelhakim AH, Salgado EN, Fu X, Pasham M, Nicastro D, Kirchhausen T, et al. Structural correlates of rotavirus cell entry. PLoS Pathog. 2014;10(9):e1004355.', '10.1371/journal.ppat.1004355');

// Síndrome de intestino irritable
export const AGASIID = r('Lembo A, Sultan S, Chang L, Heidelbaugh JJ, Smalley W, Verne GN. AGA clinical practice guideline on the pharmacological management of irritable bowel syndrome with diarrhea. Gastroenterology. 2022;163(1):137-51.', '10.1053/j.gastro.2022.04.017');
export const AGASIIE = r('Chang L, Sultan S, Lembo A, Verne GN, Smalley W, Heidelbaugh JJ. AGA clinical practice guideline on the pharmacological management of irritable bowel syndrome with constipation. Gastroenterology. 2022;163(1):118-36.', '10.1053/j.gastro.2022.04.016');
export const ACGSII = r('Lacy BE, Pimentel M, Brenner DM, Chey WD, Keefer LA, Long MD, et al. ACG clinical guideline: management of irritable bowel syndrome. Am J Gastroenterol. 2021;116(1):17-44.', '10.14309/ajg.0000000000001036');
export const BLACK = r('Black CJ, Yuan Y, Selinger CP, Camilleri M, Quigley EMM, Moayyedi P, et al. Efficacy of soluble fibre, antispasmodic drugs, and gut-brain neuromodulators in irritable bowel syndrome: a systematic review and network meta-analysis. Lancet Gastroenterol Hepatol. 2020;5(2):117-31.', '10.1016/S2468-1253(19)30324-3');
export const ATLANTIS = r('Ford AC, Wright-Hughes A, Alderson SL, Ow PL, Ridd MJ, Foy R, et al. Amitriptyline at low-dose and titrated for irritable bowel syndrome as second-line treatment in primary care (ATLANTIS): a randomised, double-blind, placebo-controlled, phase 3 trial. Lancet. 2023;402(10414):1773-85.', '10.1016/S0140-6736(23)01523-4');
export const CORSETTI = r('Corsetti M, Shin A, Lacy BE, Cash BD, Simrén M, Schmulson MJ, et al. Bowel disorders. Gastroenterology. 2026;170(6):1261-82.', '10.1053/j.gastro.2026.02.003');
export const SPERBER = r('Sperber AD, Hreinsson JP, Simrén M, Drossman DA, Andresen V, Bor S, et al. Rome V global epidemiology and validation survey: prevalence of disorders of gut-brain interaction and comparison with the Rome IV global epidemiology study. Gut. 2026;75(10):1887-97.', '10.1136/gutjnl-2026-339666');
export const HANNA = r('Hanna-Jairala I, Puentes-Leal GA, Madrid AM, Aguilar-Paiz L, Suazo-Barahona J, Remes-Troche JM, et al. Survey of Latin American gastroenterologists, specialists in disorders of gut-brain interaction, on the diagnosis and treatment of irritable bowel syndrome in clinical practice. Rev Gastroenterol Mex (Engl Ed). 2025;90(4):530-46.', '10.1016/j.rgmxen.2025.10.001');
export const HERNANDEZ = r('Hernández-Velásquez DA, Rodríguez-Martínez E, Montoya-Meneses JD, González-Ceballos JS, Mosquera-Pérez K, Patiño-Mazuera L, et al. Clinical characteristics and treatment of irritable bowel syndrome in a Colombian population: a cross-sectional study. Drugs Real World Outcomes. 2023;10(4):651-8.', '10.1007/s40801-023-00395-x');
export const KULAI = r('Kulai T, Arnason T, MacIntosh D, Igoe J. Duodenal villous atrophy in a TTG-negative patient taking olmesartan: a case report and review of the literature. Can J Gastroenterol Hepatol. 2016;2016:6091571.', '10.1155/2016/6091571');
export const HUSSAIN = r('Hussain MS, Balagoni H, Dwivedi S, Piper M. Macroscopic to microscopic – a case of Crohn’s disease progressing to collagenous colitis. Cureus. 2021;13(9):e18299.', '10.7759/cureus.18299');

// Probióticos
export const SZAJEWSKA = r('Szajewska H, Berni Canani R, Domellöf M, Guarino A, Hojsak I, Indrio F, et al. Probiotics for the management of pediatric gastrointestinal disorders: position paper of the ESPGHAN Special Interest Group on Gut Microbiota and Modifications. J Pediatr Gastroenterol Nutr. 2023;76(2):232-47.', '10.1097/MPG.0000000000003633');
export const VISWANATHAN = r('Viswanathan S, Gautham KS. Navigating the United States FDA advisory: probiotics in preterm infants. J Perinatol. 2026;46(5):874-7.', '10.1038/s41372-026-02574-4');
export const TOLIA = r('Tolia VN, Bennett MM, Handler D, Canvasser J, Greenberg RG, Ursprung R, et al. Probiotics and necrotizing enterocolitis in preterm infants after the food and drug administration warning actions. J Perinatol. 2026;46(11):2076-80.', '10.1038/s41372-026-02712-y');
export const FADHEL = r('Fadhel M, Patel S, Liu E, Levitt M, Asif A. Saccharomyces cerevisiae fungemia in a critically ill patient with acute cholangitis and long term probiotic use. Med Mycol Case Rep. 2018;23:23-5.', '10.1016/j.mmcr.2018.11.003');
export const PREIDIS = r('Preidis GA, Weizman AV, Kashyap PC, Morgan RL. AGA technical review on the role of probiotics in the management of gastrointestinal disorders. Gastroenterology. 2020;159(2):708-38.e4.', '10.1053/j.gastro.2020.05.060');
export const ESMAEILI = r('Esmaeilinezhad Z, Ghosh NR, Walsh CM, Steen JP, Burgman AM, Mertz D, et al. Probiotics for the prevention of Clostridioides difficile-associated diarrhea in adults and children. Cochrane Database Syst Rev. 2025;9(9):CD006095.', '10.1002/14651858.CD006095.pub5');
export const GUO = r('Guo Q, Goldenberg JZ, Humphrey C, El Dib R, Johnston BC. Probiotics for the prevention of pediatric antibiotic-associated diarrhea. Cochrane Database Syst Rev. 2019;4(4):CD004827.', '10.1002/14651858.CD004827.pub5');
export const COLLINSON = r('Collinson S, Deans A, Padua-Zamora A, Gregorio GV, Li C, Dans LF, et al. Probiotics for treating acute infectious diarrhoea. Cochrane Database Syst Rev. 2020;12(12):CD003048.', '10.1002/14651858.CD003048.pub4');
export const SCHNADOWER = r('Schnadower D, Tarr PI, Casper TC, Gorelick MH, Dean JM, O’Connell KJ, et al. Lactobacillus rhamnosus GG versus placebo for acute gastroenteritis in children. N Engl J Med. 2018;379(21):2002-14.', '10.1056/NEJMoa1802598');
export const SHERID = r('Sherid M, Samo S, Sulaiman S, Husein H, Sifuentes H, Sridhar S. Liver abscess and bacteremia caused by lactobacillus: role of probiotics? Case report and review of the literature. BMC Gastroenterol. 2016;16:138.', '10.1186/s12876-016-0552-y');
export const GRUDZIEN = r('Grudzień J, Jarosz M, Kamiński K, Kobasa M, Wolski K, Kozieł M, et al. Growth of lactic acid bacteria on gold—influence of surface roughness and chemical composition. Nanomaterials (Basel). 2020;10(12):2499.', '10.3390/nano10122499');

// Caso clínico
export const TIVER = r('Tiver KD, Dharmaprani D, Quah JX, Lahiri A, Waddell-Smith KE, Ganesan AN. Vomiting, electrolyte disturbance, and medications; the perfect storm for acquired long QT syndrome and cardiac arrest: a case report. J Med Case Rep. 2022;16:9.', '10.1186/s13256-021-03204-7');
export const TISDALE13 = r('Tisdale JE, Jaynes HA, Kingery JR, Mourad NA, Trujillo TN, Overholser BR, et al. Development and validation of a risk score to predict QT interval prolongation in hospitalized patients. Circ Cardiovasc Qual Outcomes. 2013;6(4):479-87.', '10.1161/CIRCOUTCOMES.113.000152');
export const GARG = r('Garg D, Bhella VS, Huyghebaert T. Assessing the risk of drug-induced corrected QT interval prolongation in primary care. Fam Pract. 2026;43(4):cmag048.', '10.1093/fampra/cmag048');
export const TRINKLEY = r('Trinkley KE, Page RL, Lien H, Yamanouye K, Tisdale JE. QT interval prolongation and the risk of torsades de pointes: essentials for clinicians. Curr Med Res Opin. 2013;29(12):1719-26.', '10.1185/03007995.2013.840568');

// Trastornos del movimiento por metoclopramida
export const CITROME = r('Citrome L, Isaacson SH, Larson D, Kremens D. Tardive dyskinesia in older persons taking antipsychotics. Neuropsychiatr Dis Treat. 2021;17:3127-34.', '10.2147/NDT.S328301');
export const CHAUDHARY = r('Chaudhary R, Malla G, Kadayat M. Metoclopramide-induced acute dystonic reactions: a case report. J Med Case Rep. 2021;15:520.', '10.1186/s13256-021-03110-y');
export const MARZI = r('Marzi M, Weitz D, Avila A, Molina G, Caraballo L, Piskulic L. [Cardiac adverse effects of domperidone in adult patients: a systematic review]. Rev Med Chil. 2015;143(1):14-21.', '10.4067/S0034-98872015000100002');
