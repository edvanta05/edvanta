/**
 * Fuentes de la unidad 3 de Farmacología Endocrina. Autores, revista, páginas y DOI copiados de PubMed y PubMed
 * Central el 22 y el 23-dic-2026.
 *
 * Texto completo: guia24, arlt16, arlt20, kahaly22, lightman, gjerstad, chiovato, zamwar, wiesner, liuH, biondi,
 *   sachmechi, duntas, vacante, valladales, singh, benvenga, saboo, ylli, zhang, shah, tizianel, andres,
 *   khan, yan, andersen20, y los informes de caso de las imágenes.
 * Texto completo, lectura parcial: liu13 (mecanismo, equivalencias, hueso, eje, Cushing, glucosa y ojos).
 * Solo resumen: ata14, eta18, brito, flinterman, andersen16, waljee.
 *
 * No se pudieron abrir: el texto completo de la guía estadounidense de hipotiroidismo de 2014 ni el de la europea de
 * Graves de 2018; tampoco MedlinePlus, NICE ni las fichas técnicas de CIMA y DailyMed (la red del entorno las bloquea).
 * Lo que dicen esas guías sale de artículos leídos completos que las citan.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Glucocorticoides y eje suprarrenal
export const guia24 = r('Beuschlein F, Else T, Bancos I, Hahner S, Hamidi O, van Hulsteijn L, et al. European Society of Endocrinology and Endocrine Society Joint Clinical Guideline: Diagnosis and Therapy of Glucocorticoid-induced Adrenal Insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-83.', '10.1210/clinem/dgae250');
export const arlt16 = r('Arlt W. Society for Endocrinology endocrine emergency guidance: Emergency management of acute adrenal insufficiency (adrenal crisis) in adult patients. Endocr Connect. 2016;5(5):G1-G3.', '10.1530/EC-16-0054');
export const arlt20 = r('Arlt W, Baldeweg SE, Pearce SHS, Simpson HL. Endocrinology in the time of COVID-19: Management of adrenal insufficiency. Eur J Endocrinol. 2020;183(1):G25-G32.', '10.1530/EJE-20-0361');
export const liu13 = r('Liu D, Ahmet A, Ward L, Krishnamoorthy P, Mandelcorn ED, Leigh R, et al. A practical guide to the monitoring and management of the complications of systemic corticosteroid therapy. Allergy Asthma Clin Immunol. 2013;9(1):30.', '10.1186/1710-1492-9-30');
export const waljee = r('Waljee AK, Rogers MA, Lin P, Singal AG, Stein JD, Marks RM, et al. Short term use of oral corticosteroids and related harms among adults in the United States: population based cohort study. BMJ. 2017;357:j1415.', '10.1136/bmj.j1415');
export const lightman = r('Lightman SL, Birnie MT, Conway-Campbell BL. Dynamics of ACTH and Cortisol Secretion and Implications for Disease. Endocr Rev. 2020;41(3):bnaa002.', '10.1210/endrev/bnaa002');
export const gjerstad = r('Gjerstad JK, Lightman SL, Spiga F. Role of glucocorticoid negative feedback in the regulation of HPA axis pulsatility. Stress. 2018;21(5):403-16.', '10.1080/10253890.2018.1470238');

// Tiroides: fisiología y levotiroxina
export const kahaly22 = r('Kahaly GJ, Gottwald-Hostalek U. Use of levothyroxine in the management of hypothyroidism: A historical perspective. Front Endocrinol (Lausanne). 2022;13:1054983.', '10.3389/fendo.2022.1054983');
export const chiovato = r('Chiovato L, Magri F, Carlé A. Hypothyroidism in Context: Where We’ve Been and Where We’re Going. Adv Ther. 2019;36(Suppl 2):47-58.', '10.1007/s12325-019-01080-8');
export const zamwar = r('Zamwar UM, Muneshwar KN. Epidemiology, Types, Causes, Clinical Presentation, Diagnosis, and Treatment of Hypothyroidism. Cureus. 2023;15(9):e46241.', '10.7759/cureus.46241');
export const wiesner = r('Wiesner A, Gajewska D, Paśko P. Levothyroxine Interactions with Food and Dietary Supplements-A Systematic Review. Pharmaceuticals (Basel). 2021;14(3):206.', '10.3390/ph14030206');
export const liuH = r('Liu H, Lu M, Hu J, Fu G, Feng Q, Sun S, et al. Medications and Food Interfering with the Bioavailability of Levothyroxine: A Systematic Review. Ther Clin Risk Manag. 2023;19:503-23.', '10.2147/TCRM.S414460');
export const biondi = r('Biondi B, Calzolaio M, Ghezzi F, Fotticchia V. A narrative review on liquid and soft gelatin formulations of levothyroxine versus tablets to personalize thyroid hormone replacement therapy in patients with hypothyroidism. Front Endocrinol (Lausanne). 2026;17:1988009.', '10.3389/fendo.2026.1988009');
export const sachmechi = r('Sachmechi I, Lucas KJ, Stonesifer LD, Ansley JF, Sack P, Celi FS, et al. Efficacy of Levothyroxine Sodium Soft Gelatin Capsules in Thyroidectomized Patients Taking Proton Pump Inhibitors: An Open-Label Study. Thyroid. 2023;33(12):1414-22.', '10.1089/thy.2023.0382');
export const duntas = r('Duntas LH, Jonklaas J. Levothyroxine Dose Adjustment to Optimise Therapy Throughout a Patient’s Lifetime. Adv Ther. 2019;36(Suppl 2):30-46.', '10.1007/s12325-019-01078-2');
export const vacante = r('Vacante M, Biondi A, Basile F, Ciuni R, Luca S, Di Saverio S, et al. Hypothyroidism as a Predictor of Surgical Outcomes in the Elderly. Front Endocrinol (Lausanne). 2019;10:258.', '10.3389/fendo.2019.00258');
export const valladales = r('Valladales-Restrepo LF, Londoño-Cano DA, Muñoz-Velez CM, Soto-Romero LM, Tafur-Ramirez ME, Rojas-Varón MJ, et al. Patterns and persistence of use, effectiveness, safety, clinical inertia, and adherence related to Levothyroxine treatment with real-world evidence. An observational, longitudinal and retrospective study. Endocrine. 2026;91(1):84.', '10.1007/s12020-025-04488-1');
export const singh = r('Singh P, Boelaert K. Controversies in thyroid disease management in pregnancy. Clin Med (Lond). 2025;25(1):100287.', '10.1016/j.clinme.2025.100287');
export const ata14 = r('Jonklaas J, Bianco AC, Bauer AJ, Burman KD, Cappola AR, Celi FS, et al. Guidelines for the treatment of hypothyroidism: prepared by the american thyroid association task force on thyroid hormone replacement. Thyroid. 2014;24(12):1670-751.', '10.1089/thy.2014.0028');

// Cambio de marca
export const brito = r('Brito JP, Deng Y, Ross JS, Choi NH, Graham DJ, Qiang Y, et al. Association Between Generic-to-Generic Levothyroxine Switching and Thyrotropin Levels Among US Adults. JAMA Intern Med. 2022;182(4):418-25.', '10.1001/jamainternmed.2022.0045');
export const flinterman = r('Flinterman LE, Kuiper JG, Korevaar JC, van Dijk L, Hek K, Houben E, et al. Impact of a Forced Dose-Equivalent Levothyroxine Brand Switch on Plasma Thyrotropin: A Cohort Study. Thyroid. 2020;30(6):821-8.', '10.1089/thy.2019.0414');
export const benvenga = r('Benvenga S, Carlé A. Levothyroxine Formulations: Pharmacological and Clinical Implications of Generic Substitution. Adv Ther. 2019;36(Suppl 2):59-71.', '10.1007/s12325-019-01079-1');
export const saboo = r('Saboo B, Shah P, Goyal R, Arya V, Bhuva K, Panchal D, et al. Impact of Switching Between Different Brands of Levothyroxine on Maintaining Normal Thyrotropin Levels: A Prospective, Multicenter, Phase IV Clinical Trial. Cureus. 2026;18(7):e112775.', '10.7759/cureus.112775');

// Coma mixedematoso
export const ylli = r('Ylli D, Klubo-Gwiezdzinska J, Wartofsky L. Thyroid emergencies. Pol Arch Intern Med. 2019;129(7-8):526-34.', '10.20452/pamw.14876');
export const zhang = r('Zhang Y, Chu L, Han H. Myxedema coma: challenges and future directions, a systematic survey and review. Thyroid Res. 2025;18:48.', '10.1186/s13044-025-00268-1');

// Antitiroideos
export const shah = r('Shah R, Adamson SE, Jasim S. Management Aspects of Medical Therapy in Graves Disease. Endocr Pract. 2025;31(4):536-46.', '10.1016/j.eprac.2024.12.012');
export const tizianel = r('Tizianel I, Sabbadin C, Censi S, Clausi C, Colpo A, Leahu AI, et al. Therapeutic Plasma Exchange for the Treatment of Hyperthyroidism: Approach to the Patient with Thyrotoxicosis or Antithyroid-Drugs Induced Agranulocytosis. J Pers Med. 2023;13(3):517.', '10.3390/jpm13030517');
export const andres = r('Andrès E, Lorenzo-Villalba N, Mourot-Cottet R, Maloisel F, Tebacher M, Gottenberg JE, et al. Severe Neutropenia and Agranulocytosis Related to Antithyroid Drugs: A Study of 30 Cases Managed in A Single Reference Center. Medicines (Basel). 2020;7(3):15.', '10.3390/medicines7030015');
export const andersen16 = r('Andersen SL, Olsen J, Laurberg P. Antithyroid Drug Side Effects in the Population and in Pregnancy. J Clin Endocrinol Metab. 2016;101(4):1606-14.', '10.1210/jc.2015-4274');
export const khan = r('Khan AA, Ata F, Aziz A, Elamin H, Shahzad A, Yousaf Z, et al. Clinical Characteristics and Outcomes of Patients With Antithyroid Drug-Related Liver Injury. J Endocr Soc. 2023;8(1):bvad133.', '10.1210/jendso/bvad133');
export const andersen20 = r('Andersen SL, Andersen S. Antithyroid drugs and birth defects. Thyroid Res. 2020;13:11.', '10.1186/s13044-020-00085-8');
export const eta18 = r('Kahaly GJ, Bartalena L, Hegedüs L, Leenhardt L, Poppe K, Pearce SH. 2018 European Thyroid Association Guideline for the Management of Graves’ Hyperthyroidism. Eur Thyroid J. 2018;7(4):167-86.', '10.1159/000490384');
export const yan = r('Yan LD, Thomas D, Schwartz M, Reich J, Steenkamp D. Rescue of Graves Thyrotoxicosis-Induced Cholestatic Liver Disease Without Antithyroid Drugs: A Case Report. J Endocr Soc. 2017;1(3):231-6.', '10.1210/js.2016-1065');
