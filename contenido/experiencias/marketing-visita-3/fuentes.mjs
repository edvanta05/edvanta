/**
 * Referencias de la unidad 3 del Curso de Visita Médica y Comunicación
 * Basada en Evidencia. Los datos bibliográficos se copiaron de Europe PMC el
 * 23-dic-2026. Cada clase importa las que cita y las numera según su propio
 * orden.
 */
export { RES1896 } from '../marketing-fundamentos-1/fuentes.mjs';

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

/* Clase 3.1: preparar la visita. */
export const ROME = r('Rome BN, Dancel E, Chaitoff A, Trombetta D, Roy S, Fanikos P, et al. Academic Detailing Interventions and Evidence-Based Prescribing: A Systematic Review. JAMA Netw Open. 2025;8(1):e2453684.', '10.1001/jamanetworkopen.2024.53684');
export const DOMLYN = r('Domlyn AM, Hooks G, Freitag M, Evans L, Stewart M, Damschroder L, et al. Core and modifiable components of academic detailing: demonstration of implementation strategy development, tailoring, and documentation process. Front Health Serv. 2025;5:1521504.', '10.3389/frhs.2025.1521504');
export const BRUYNDONCKX = r('Bruyndonckx R, Verhoeven V, Anthierens S, Cornelis K, Ackaert K, Gielen B, et al. The implementation of academic detailing and its effectiveness on appropriate prescribing of pain relief medication: a real-world cluster randomized trial in Belgian general practices. Implement Sci. 2018;13(1):6.', '10.1186/s13012-017-0703-8');
export const LANGAAS = r('Langaas HC, Salvesen Ø, Dyrkorn R, Blix HS, Spigset O. Academic Detailing Compared with Group Meetings to Change Drug Prescribing for Type 2 Diabetes-A Randomized Controlled Trial. J Gen Intern Med. 2024;39(16):3243-3252.', '10.1007/s11606-024-09014-z');
export const ANTHIERENS = r('Anthierens S, Verhoeven V, Schmitz O, Coenen S. Academic detailers’ and general practitioners’ views and experiences of their academic detailing visits to improve the quality of analgesic use: process evaluation alongside a pragmatic cluster randomized controlled trial. BMC Health Serv Res. 2017;17(1):841.', '10.1186/s12913-017-2797-8');

/* Clase 3.2: preguntar, escuchar y responder objeciones. */
export const HERMES = { cita: 'Hermes-DeSantis ER, Hunter RT, Welch J, Bhavsar R, Boulos D, Noue MA. Preferences for Accessing Medical Information in the Digital Age: Health Care Professional Survey. J Med Internet Res. 2021;23(6):e25868.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8386376/' };
export const BRASSIL = r('Brassil E, Gunn B, Shenoy AM, Blanchard R. Unanswered clinical questions: a survey of specialists and primary care providers. J Med Libr Assoc. 2017;105(1):4-11.', '10.5195/jmla.2017.101');
export const HECK = r('Heck J, Stichtenoth DO, Sabau R, Schröder C, Engeli S, Pape T, et al. Clinical-pharmacological drug information center of Hannover Medical School: experiences and analysis from a tertiary care university hospital. Sci Rep. 2022;12(1):19409.', '10.1038/s41598-022-24005-y');
export const WEINER = r('Weiner BJ, Meza RD, Klasnja P, Lengnick-Hall R, Buchanan GJ, Lyon AR, et al. Changing hearts and minds: theorizing how, when, and under what conditions three social influence implementation strategies work. Front Health Serv. 2024;4:1443955.', '10.3389/frhs.2024.1443955');
export const TIJDINK = r('Tijdink JK, Smulders YM, Bouter LM, Vinkers CH. The effects of industry funding and positive outcomes in the interpretation of clinical trial results: a randomized trial among Dutch psychiatrists. BMC Med Ethics. 2019;20(1):64.', '10.1186/s12910-019-0405-7');
export const BUFFEL = r('Buffel du Vaure C, Boutron I, Perrodeau E, Ravaud P. Reporting funding source or conflict of interest in abstracts of randomized controlled trials, no evidence of a large impact on general practitioners’ confidence in conclusions, a three-arm randomized controlled trial. BMC Med. 2014;12:69.', '10.1186/1741-7015-12-69');

/* Clase 3.3: materiales de apoyo en la visita. */
export const BRICK = r('Brick C, McDowell M, Freeman ALJ. Risk communication in tables versus text: a registered report randomized trial on ’fact boxes’. R Soc Open Sci. 2020;7(3):190876.', '10.1098/rsos.190876');
export const GARCIA = r('Garcia-Retamero R, Okan Y, Cokely ET. Using visual aids to improve communication of risks about health: a review. ScientificWorldJournal. 2012;2012:562637.', '10.1100/2012/562637');
export const IORDATII = r('Iordatii M, Venot A, Duclos C. Design and evaluation of a software for the objective and easy-to-read presentation of new drug properties to physicians. BMC Med Inform Decis Mak. 2015;15:42.', '10.1186/s12911-015-0158-2');
export const VILHELMSSON = r('Vilhelmsson A, Davis C, Mulinari S. Pharmaceutical Industry Off-label Promotion and Self-regulation: A Document Analysis of Off-label Promotion Rulings by the United Kingdom Prescription Medicines Code of Practice Authority 2003-2012. PLoS Med. 2016;13(1):e1001945.', '10.1371/journal.pmed.1001945');
