/**
 * Fuentes de la unidad 4 de Farmacología Endocrina. Autores, revista, volumen, páginas y DOI copiados de PubMed y
 * de PubMed Central el 23-dic-2026.
 *
 * Texto completo: kumar25, lamy25, atila26, backeljauw22, y los informes de caso de las imágenes (watanabe21,
 *   drejer23, hamahashi20, francioni25, sakkas21, kashii20, dupont22, mniai23, fatima20, jovanovic26, malik25,
 *   maturu21, hasebe23).
 * Texto completo, lectura por secciones: nogg25 (calcio y vitamina D, ejercicio, caídas, opciones farmacológicas,
 *   duración y seguimiento de los bisfosfonatos, efectos adversos raros, osteoporosis por glucocorticoides).
 * Solo resumen: acr22, iof22, saag17, cheng25, hahn25, savendahl21, boguszewski22. De estos se afirma únicamente
 *   lo que el resumen dice con todas sus letras.
 *
 * No se pudieron abrir: la declaración de la ECTS sobre la suspensión de denosumab (Tsourdi 2021) no está en PMC;
 *   lo que aquí se cuenta de ella sale de kumar25 y lamy25, que la citan. Tampoco abren invima.gov.co ni las
 *   fichas técnicas de CIMA y DailyMed desde la red de este entorno.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Guías y revisiones de hueso
export const nogg25 = r('Gregson CL, Armstrong DJ, Avgerinou C, Bowden J, Cooper C, Douglas L, et al. The 2024 UK clinical guideline for the prevention and treatment of osteoporosis. Arch Osteoporos. 2025;20(1):119.', '10.1007/s11657-025-01588-3');
export const kumar25 = r('Kumar S, Wang M, Kim AS, Center JR, McDonald MM, Girgis CM. Denosumab discontinuation in the clinic: implications of rebound bone turnover and emerging strategies to prevent bone loss and fractures. J Bone Miner Res. 2025;40(9):1017-34.', '10.1093/jbmr/zjaf037');
export const lamy25 = r('Lamy O, Everts-Graber J, Gonzalez Rodriguez E. Denosumab for osteoporosis treatment: when, how, for whom, and for how long. A pragmatical approach. Aging Clin Exp Res. 2025;37(1):70.', '10.1007/s40520-025-02991-z');
export const acr22 = r('Humphrey MB, Russell L, Danila MI, Fink HA, Guyatt G, Cannon M, et al. 2022 American College of Rheumatology Guideline for the Prevention and Treatment of Glucocorticoid-Induced Osteoporosis. Arthritis Rheumatol. 2023;75(12):2088-102.', '10.1002/art.42646');
export const iof22 = r('Messina OD, Vidal M, Morales Torres JA, Vidal LF, Arguissain C, Pereira RM, et al. Evidence based Latin American Guidelines of clinical practice on prevention, diagnosis, management and treatment of glucocorticoid induced osteoporosis. A 2022 update. Aging Clin Exp Res. 2022;34(11):2591-602.', '10.1007/s40520-022-02261-2');
export const saag17 = r('Saag KG, Petersen J, Brandi ML, Karaplis AC, Lorentzon M, Thomas T, et al. Romosozumab or Alendronate for Fracture Prevention in Women with Osteoporosis. N Engl J Med. 2017;377(15):1417-27.', '10.1056/NEJMoa1708322');
export const cheng25 = r('Cheng SH, Chu W, Chou WH, Chu WC, Kang YN. Cardiovascular Safety of Romosozumab Compared to Commonly Used Anti-osteoporosis Medications in Postmenopausal Osteoporosis: A Systematic Review and Network Meta-analysis of Randomized Controlled Trials. Drug Saf. 2025;48(1):7-23.', '10.1007/s40264-024-01475-9');

// Hipófisis: hormona de crecimiento y vasopresina
export const atila26 = r('Atila C, Refardt J, Christ-Crain M. Arginine Vasopressin Deficiency and Oxytocin Deficiency in the Endocrine Clinic. J Clin Endocrinol Metab. 2026;111(4):922-37.', '10.1210/clinem/dgaf651');
export const hahn25 = r('Hahn D, Stewart F, Raman G. Desmopressin for nocturnal enuresis in children. Cochrane Database Syst Rev. 2025;7(7):CD002112.', '10.1002/14651858.CD002112.pub2');
export const savendahl21 = r('Sävendahl L, Polak M, Backeljauw P, Blair JC, Miller BS, Rohrer TR, et al. Long-Term Safety of Growth Hormone Treatment in Childhood: Two Large Observational Studies: NordiNet IOS and ANSWER. J Clin Endocrinol Metab. 2021;106(6):1728-41.', '10.1210/clinem/dgab080');
export const backeljauw22 = r('Backeljauw P, Kanumakala S, Loche S, Schwab KO, Miller BS, Levy R, et al. Safety and effectiveness of Omnitrope (somatropin) in PATRO Children: a multi-center, post-marketing surveillance study comparison of US and international cohort data. Eur J Pediatr. 2022;181(6):2367-78.', '10.1007/s00431-022-04409-8');
export const boguszewski22 = r('Boguszewski MCS, Boguszewski CL, Chemaitilly W, Cohen LE, Gebauer J, Higham C, et al. Safety of growth hormone replacement in survivors of cancer and intracranial and pituitary tumours: a consensus statement. Eur J Endocrinol. 2022;186(6):P35-P52.', '10.1530/EJE-21-1186');

// Informes de caso de las imágenes
export const watanabe21 = r('Watanabe Y, Kondo N, Fukuhara T, et al. Histopathological Finding of Microdamage Accumulation in Atypical Subtrochanteric Femoral Fracture. Case Rep Orthop. 2021;2021:6624414.', '10.1155/2021/6624414');
export const drejer23 = r('Drejer LA, El-Masri BM, Ejersted C, et al. Trabecular bone deterioration in a postmenopausal female suffering multiple spontaneous vertebral fractures due to a delayed denosumab injection. Bone Rep. 2023;19:101703.', '10.1016/j.bonr.2023.101703');
export const hamahashi20 = r('Hamahashi K, Noguchi T, Uchiyama Y, et al. Clinical Features and Outcomes of Bilateral Atypical Femoral Fractures. Case Rep Orthop. 2020;2020:8824756.', '10.1155/2020/8824756');
export const francioni25 = r('Francioni A, Simone V, Laschi E, et al. Case Report: Atypical presentation of rickets with hypocalcemia-related emesis. Front Pediatr. 2025;13:1627190.', '10.3389/fped.2025.1627190');
export const sakkas21 = r('Sakkas A, Heil S, Kargus S, et al. Tocilizumab: Another medication related to osteonecrosis of the jaws? A case report and literature review. GMS Interdiscip Plast Reconstr Surg DGPW. 2021;10:Doc03.', '10.3205/iprs000153');
export const kashii20 = r('Kashii M, Ebina K, Kitaguchi K, et al. Romosozumab was not effective in preventing multiple spontaneous clinical vertebral fractures after denosumab discontinuation: A case report. Bone Rep. 2020;13:100288.', '10.1016/j.bonr.2020.100288');
export const dupont22 = r('Dupont J, Appermans W, Dejaeger M, et al. Rebound-associated vertebral fractures after denosumab discontinuation in a lung cancer patient with bone metastases. Bone Rep. 2022;16:101582.', '10.1016/j.bonr.2022.101582');
export const mniai23 = r('Mniai EM, Bourial A, Salam S, et al. Short Stature: Think About the Pituitary Stalk Interruption Syndrome. Cureus. 2023;15(3):e35700.', '10.7759/cureus.35700');
export const fatima20 = r('Fatima T, Hussain Chandio S, Muzaffar K, et al. Pituitary Stalk Interruption Syndrome. Cureus. 2020;12(9):e10518.', '10.7759/cureus.10518');
export const jovanovic26 = r('Jovanovic Z, Jeremic D, Miceta L, et al. Bilateral Total Hip Replacement for Slipped Capital Femoral Epiphysis in a Young Adult After Growth Hormone Therapy: A Case Report. Cureus. 2026;18(2):e102773.', '10.7759/cureus.102773');
export const malik25 = r('Malik A, Goyal A, Gupta R, et al. Idiopathic Arginine Vasopressin Deficiency With Mild and Reversible Hypercalcemia. Ochsner J. 2025;25(1):67-72.', '10.31486/toj.24.0089');
export const maturu21 = r('Maturu MVS, Datla AV, Selvadasan V, et al. Rare Case of Central Pontine Myelinolysis: Etiological Dilemma. Cureus. 2021;13(11):e19644.', '10.7759/cureus.19644');
export const hasebe23 = r('Hasebe M, Shibue K, Honjo S, et al. A Case of Lymphocytic Infundibulo-neurohypophysitis Exhibiting Spontaneous Regression. JCEM Case Rep. 2023;1(2):luad020.', '10.1210/jcemcr/luad020');
