/**
 * Fuentes de la unidad 1 de Farmacología Endocrina. Citas y DOI copiados de PubMed entre el 22 y el 23-dic-2026.
 *
 * Texto completo leído (PubMed Central): T1D26, T2D26, T1D21, MEHTA, HIRSCH, CRISIS, ASCHNER (resumen publicado de la
 *   guía colombiana), GR24 (glucocorticoides), KAHALY, ZAMWAR, ATD, WILLIAMSON, WANG, GUTMANN, KATP, THIEL, GALICIA, LAMOIA, BRADLEY, BUTT, SHIH,
 *   XU, HIERRO, CONO, GORAI, JONASSEN, EADSG, FAGIHI, FIBRAS, AMILOIDE, CHUANG, INSULINOMA, LIPOATROFIA, PAREKH, TMPSMX,
 *   GOCARB, MAURIAC.
 * Solo resumen: ICODEC, COLDM, INERCIA, LEVOCOL, OSTEOCOL, RIDDLE, SEUFERT, RACCAH, COCHRANE, FRID, MURAD,
 *   KLEIN, IDMPS, MATTISHENT.
 * Solo la ficha: ADAS6 y ADAS9 (Standards of Care 2026 de la ADA). PubMed Central no entrega su texto y el sitio de la
 *   revista está bloqueado en este entorno. Lo que dicen se cuenta a través de los consensos ADA/EASD, que sí se leyeron.
 * Guía colombiana: se leyeron entera la edición para pacientes y cuidadores (GPC15, minsalud.gov.co) y el resumen publicado
 *   (ASCHNER). No se pudo abrir el documento completo para profesionales. GONG: se leyó la tabla de metas en personas mayores.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Consensos y guías
export const T1D26 = r('Holt RIG, DeVries JH, Hess-Fischl A, Hirsch IB, Kirkman MS, Klupa T, et al. The management of type 1 diabetes in adults. The updated 2026 consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):6-59.', '10.1007/s00125-026-06833-z');
export const T2D26 = r('Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', '10.1007/s00125-026-06855-7');
export const T1D21 = r('Holt RIG, DeVries JH, Hess-Fischl A, Hirsch IB, Kirkman MS, Klupa T, et al. The management of type 1 diabetes in adults. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2021;64(12):2609-52.', '10.1007/s00125-021-05568-3');
export const CRISIS = r('Umpierrez GE, Davis GM, ElSayed NA, Fadini GP, Galindo RJ, Hirsch IB, et al. Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia. 2024;67(8):1455-79.', '10.1007/s00125-024-06183-8');
export const MEHTA = r('Mehta R, Goldenberg R, Katselnik D, Kuritzky L. Practical guidance on the initiation, titration, and switching of basal insulins: a narrative review for primary care. Ann Med. 2021;53(1):998-1009.', '10.1080/07853890.2021.1925148');
export const ASCHNER = { cita: 'Aschner PM, Muñoz OM, Girón D, García OM, Fernández-Ávila DG, Casas LÁ, et al. Clinical practice guideline for the prevention, early detection, diagnosis, management and follow up of type 2 diabetes mellitus in adults. Colomb Med (Cali). 2016;47(2):109-31.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4975132/' };
export const GPC15 = { cita: 'Ministerio de Salud y Protección Social, Colciencias. Guía de práctica clínica para el diagnóstico, tratamiento y seguimiento de la diabetes mellitus tipo II en la población mayor de 18 años. Para pacientes y cuidadores. Guía No. GPC-2015-51. Bogotá; noviembre de 2015.', url: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/CA/gpc-pacientes-diabetes-mellitus-tipo2-poblacion-mayor-18-anos.pdf' };
export const GONG = r('Gong Y, Yan K, Su L, Xiao H. Prioritizing the Geriatric 5Ms in the care of older adults with diabetes. J Diabetes. 2026;18(12):e70295.', '10.1111/1753-0407.70295');
export const ADAS6 = r('American Diabetes Association Professional Practice Committee for Diabetes. 6. Glycemic goals, hypoglycemia, and hyperglycemic crises: Standards of Care in Diabetes-2026. Diabetes Care. 2026;49(Suppl 1):S132-S149.', '10.2337/dc26-S006');
export const ADAS9 = r('American Diabetes Association Professional Practice Committee for Diabetes. 9. Pharmacologic approaches to glycemic treatment: Standards of Care in Diabetes-2026. Diabetes Care. 2026;49(Suppl 1):S183-S215.', '10.2337/dc26-S009');

// Hormonas, receptores y ejes
export const GR24 = r('Beuschlein F, Else T, Bancos I, Hahner S, Hamidi O, van Hulsteijn L, et al. European Society of Endocrinology and Endocrine Society joint clinical guideline: diagnosis and therapy of glucocorticoid-induced adrenal insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-83.', '10.1210/clinem/dgae250');
export const KAHALY = r('Kahaly GJ, Gottwald-Hostalek U. Use of levothyroxine in the management of hypothyroidism: a historical perspective. Front Endocrinol (Lausanne). 2022;13:1054983.', '10.3389/fendo.2022.1054983');
export const ZAMWAR = r('Zamwar UM, Muneshwar KN. Epidemiology, types, causes, clinical presentation, diagnosis, and treatment of hypothyroidism. Cureus. 2023;15(9):e46241.', '10.7759/cureus.46241');
export const ATD = r('Andersen SL, Andersen S. Antithyroid drugs and birth defects. Thyroid Res. 2020;13:11.', '10.1186/s13044-020-00085-8');
export const WILLIAMSON = r('Williamson M, Garg R, Wells CM. PlexinB1 promotes nuclear translocation of the glucocorticoid receptor. Cells. 2019;9(1):3.', '10.3390/cells9010003');
export const WANG = r('Wang H, Gong X. Acute pituitary crisis after lumbar surgery: a case report. Medicine (Baltimore). 2023;102(48):e36294.', '10.1097/MD.0000000000036294');
export const THIEL = r('Thiel G, Guethlein LA, Rössler OG. Insulin-responsive transcription factors. Biomolecules. 2021;11(12):1886.', '10.3390/biom11121886');
export const GUTMANN = r('Gutmann T, Schäfer IB, Poojari C, Brankatschk B, Vattulainen I, Strauss M, et al. Cryo-EM structure of the complete and ligand-saturated insulin receptor ectodomain. J Cell Biol. 2020;219(1):e201907210.', '10.1083/jcb.201907210');
export const KATP = r('Martin GM, Kandasamy B, DiMaio F, Yoshioka C, Shyng SL. Anti-diabetic drug binding site in a mammalian KATP channel revealed by Cryo-EM. Elife. 2017;6:e31054.', '10.7554/eLife.31054');
export const GALICIA = r('Galicia-Garcia U, Benito-Vicente A, Jebari S, Larrea-Sebal A, Siddiqi H, Uribe KB, et al. Pathophysiology of type 2 diabetes mellitus. Int J Mol Sci. 2020;21(17):6275.', '10.3390/ijms21176275');
export const LAMOIA = r('LaMoia TE, Shulman GI. Cellular and molecular mechanisms of metformin action. Endocr Rev. 2021;42(1):77-96.', '10.1210/endrev/bnaa023');
export const BRADLEY = r('Bradley H, Shaw CS, Bendtsen C, Worthington PL, Wilson OJ, Strauss JA, et al. Visualization and quantitation of GLUT4 translocation in human skeletal muscle following glucose ingestion and exercise. Physiol Rep. 2015;3(5):e12375.', '10.14814/phy2.12375');

// Colombia y América Latina
export const COLDM = r('Machado-Alba JE, Gaviria-Mendoza A, Machado-Duque ME, Valladales-Restrepo LF, Alvarado-Segovia A. Noninsulin antidiabetic prescription patterns in Colombia: a cross-sectional study. Ther Adv Endocrinol Metab. 2024;15:20420188241271806.', '10.1177/20420188241271806');
export const INERCIA = r('Machado-Duque ME, Ramírez-Riveros AC, Machado-Alba JE. Effectiveness and clinical inertia in patients with antidiabetic therapy. Int J Clin Pract. 2017;71(6).', '10.1111/ijcp.12954');
export const LEVOCOL = r('Machado-Alba JE, Machado-Duque ME. Adherence to levothyroxine prescription in patients with hypothyroidism. Rev Med Chil. 2020;148(6):740-5.', '10.4067/S0034-98872020000600740');
export const OSTEOCOL = r('Valladales-Restrepo LF, Vargas-Diaz K, Peña-Verjan NM, Jaramillo-Sepúlveda S, Machado-Alba JE. Pharmacological management, and potentially inappropriate prescriptions in patients with osteoporosis. Expert Rev Endocrinol Metab. 2022;17(5):455-62.', '10.1080/17446651.2022.2112177');
export const IDMPS = r('Gagliardino JJ, Chantelot JM, Domenger C, Ilkova H, Ramachandran A, Kaddaha G, et al. Diabetes education and health insurance: how they affect the quality of care provided to people with type 1 diabetes in Latin America. Data from the International Diabetes Mellitus Practices Study (IDMPS). Diabetes Res Clin Pract. 2019;147:47-54.', '10.1016/j.diabres.2018.08.007');

// HbA1c y retina
export const BUTT = r('Butt MM, Iskandar DNFA, Abdelhamid SE, Latif G, Alghazo R. Diabetic retinopathy detection from fundus images of the eye using hybrid deep learning features. Diagnostics (Basel). 2022;12(7):1607.', '10.3390/diagnostics12071607');
export const SHIH = r('Shih YH, Huang YC, Lin CY, Lin HY, Kuo SF, Lin JS, et al. A large family of hereditary spherocytosis and a rare case of hereditary elliptocytosis with a novel SPTA1 mutation underdiagnosed in Taiwan: a case report and literature review. Medicine (Baltimore). 2023;102(4):e32708.', '10.1097/MD.0000000000032708');
export const XU = r('Xu Y, Bergenstal RM, Dunn TC, Ajjan RA. Addressing shortfalls of laboratory HbA1c using a model that incorporates red cell lifespan. Elife. 2021;10:e69456.', '10.7554/eLife.69456');
export const HIERRO = r('Hag Elagib MA, Ahmed RA, Eltom H, Abdelrahman MF, Mohammed MMEA, Ahmed A, et al. Iron deficiency, iron deficiency anemia, and HbA1c levels in nondiabetic adults: a systematic review and meta-analysis. Cureus. 2026;18(8):e115191.', '10.7759/cureus.115191');

// La molécula de insulina y sus esquemas
export const HIRSCH = r('Hirsch IB, Juneja R, Beals JM, Antalis CJ, Wright EE. The evolution of insulin and how it informs therapy and treatment choices. Endocr Rev. 2020;41(5):733-55.', '10.1210/endrev/bnaa015');
export const CONO = r('Ahorukomeye P, Disotuar MM, Gajewiak J, Karanth S, Watkins M, Robinson SD, et al. Fish-hunting cone snail venoms are a rich source of minimized ligands of the vertebrate insulin receptor. Elife. 2019;8:e41574.', '10.7554/eLife.41574');
export const GORAI = r('Gorai B, Vashisth H. Progress in simulation studies of insulin structure and function. Front Endocrinol (Lausanne). 2022;13:908724.', '10.3389/fendo.2022.908724');
export const JONASSEN = r('Jonassen I, Havelund S, Hoeg-Jensen T, Steensgaard DB, Wahlund PO, Ribel U. Design of the novel protraction mechanism of insulin degludec, an ultra-long-acting basal insulin. Pharm Res. 2012;29(8):2104-14.', '10.1007/s11095-012-0739-z');
export const ICODEC = r('Kjeldsen TB, Hubálek F, Hjørringgaard CU, Tagmose TM, Nishimura E, Stidsen CE, et al. Molecular engineering of insulin icodec, the first acylated insulin analog for once-weekly administration in humans. J Med Chem. 2021;64(13):8942-50.', '10.1021/acs.jmedchem.1c00257');
export const RIDDLE = r('Riddle MC, Rosenstock J, Vlajnic A, Gao L. Randomized, 1-year comparison of three ways to initiate and advance insulin for type 2 diabetes: twice-daily premixed insulin versus basal insulin with either basal-plus one prandial insulin or basal-bolus up to three prandial injections. Diabetes Obes Metab. 2014;16(5):396-402.', '10.1111/dom.12225');
export const SEUFERT = r('Seufert J, Borck A, Bramlage P. Addition of a single short-acting insulin bolus to basal insulin-supported oral therapy: a systematic review of data on the basal-plus regimen. BMJ Open Diabetes Res Care. 2019;7(1):e000679.', '10.1136/bmjdrc-2019-000679');
export const RACCAH = r('Raccah D, Huet D, Dib A, Joseph F, Landers B, Escalada J, et al. Review of basal-plus insulin regimen options for simpler insulin intensification in people with Type 2 diabetes mellitus. Diabet Med. 2017;34(9):1193-204.', '10.1111/dme.13390');
export const GOCARB = r('Vasiloglou MF, Mougiakakou S, Aubry E, Bokelmann A, Fricker R, Gomes F, et al. A comparative study on carbohydrate estimation: GoCARB vs. dietitians. Nutrients. 2018;10(6):741.', '10.3390/nu10060741');
export const MAURIAC = r("Lombardo F, Passanisi S, Gasbarro A, Tuccari G, Ieni A, Salzano G. Hepatomegaly and type 1 diabetes: a clinical case of Mauriac's syndrome. Ital J Pediatr. 2019;45(1):3.", "10.1186/s13052-018-0598-2");

// Conservación, técnica y piel
export const COCHRANE = r('Richter B, Bongaerts B, Metzendorf MI. Thermal stability and storage of human insulin. Cochrane Database Syst Rev. 2023;11(11):CD015385.', '10.1002/14651858.CD015385.pub2');
export const FRID = r('Frid AH, Kreugel G, Grassi G, Halimi S, Hicks D, Hirsch LJ, et al. New insulin delivery recommendations. Mayo Clin Proc. 2016;91(9):1231-55.', '10.1016/j.mayocp.2016.06.010');
export const EADSG = r('Bahendeka S, Kaushik R, Swai AB, Otieno F, Bajaj S, Kalra S, et al. EADSG guidelines: insulin storage and optimisation of injection technique in diabetes management. Diabetes Ther. 2019;10(2):341-66.', '10.1007/s13300-019-0574-x');
export const FAGIHI = r('Fagihi MHA, Bhattacharjee S. Amyloid fibrillation of insulin: amelioration strategies and implications for translation. ACS Pharmacol Transl Sci. 2022;5(11):1050-61.', '10.1021/acsptsci.2c00174');
export const FIBRAS = r('Zhou J, Assenza S, Tatli M, Tian J, Ilie IM, Starostin EL, et al. Hierarchical protofilament intertwining rules the formation of mixed-curvature amyloid polymorphs. Adv Sci (Weinh). 2024;11(32):e2402740.', '10.1002/advs.202402740');
export const AMILOIDE = r('Hrudka J, Sticová E, Krbcová M, Schwarzmannová K. Localized insulin-derived amyloidosis in diabetes mellitus type 1 patient: a case report. Diagnostics (Basel). 2023;13(14):2415.', '10.3390/diagnostics13142415');
export const LIPOATROFIA = r('Kanagaretnam H, Parameshwaran K, Suryawanshi A. Insulin pump-induced lipoatrophy: proposed diagnostic and management algorithm. JCEM Case Rep. 2025;3(9):luaf168.', '10.1210/jcemcr/luaf168');

// Hipoglucemia
export const MURAD = r('Murad MH, Coto-Yglesias F, Wang AT, Sheidaee N, Mullan RJ, Elamin MB, et al. Clinical review: drug-induced hypoglycemia: a systematic review. J Clin Endocrinol Metab. 2009;94(3):741-5.', '10.1210/jc.2008-1416');
export const PAREKH = r('Parekh TM, Raji M, Lin YL, Tan A, Kuo YF, Goodwin JS. Hypoglycemia after antimicrobial drug prescription for older patients using sulfonylureas. JAMA Intern Med. 2014;174(10):1605-12.', '10.1001/jamainternmed.2014.3293');
export const TMPSMX = r('Wang C, Fang W, Li Z, Sun L. Clinical features, risk factors, diagnosis, and treatment of trimethoprim-sulfamethoxazole-induced hypoglycemia. Front Endocrinol (Lausanne). 2023;14:1059522.', '10.3389/fendo.2023.1059522');
export const MATTISHENT = r('Mattishent K, Loke YK. Detection of asymptomatic drug-induced hypoglycemia using continuous glucose monitoring in older people - systematic review. J Diabetes Complications. 2018;32(8):805-12.', '10.1016/j.jdiacomp.2018.05.005');
export const KLEIN = r('Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. Br J Clin Pharmacol. 2016;81(3):496-504.', '10.1111/bcp.12822');
export const CHUANG = r('Chuang KI, Hsieh KL, Chen CY. Hypoglycemic encephalopathy mimicking acute ischemic stroke in clinical presentation and magnetic resonance imaging: a case report. BMC Med Imaging. 2019;19(1):11.', '10.1186/s12880-019-0310-z');
export const INSULINOMA = r('Shiratori T, Osawa I, Watanabe W, Nagawa K, Matsuura K, Kakemoto S, et al. Hypoglycemic encephalopathy caused by insulinoma with reversible high signals in the white matter on diffusion-weighted MRI: a case report. Case Rep Radiol. 2026;2026:7322838.', '10.1155/crra/7322838');
