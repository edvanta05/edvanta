/**
 * Fuentes compartidas por las seis clases de la Unidad 1 de Gestión de Calidad.
 * Abiertas el 22-dic-2026. Los DOI están copiados de PubMed.
 *
 * Las normas y guías son funciones: se les pasa el numeral que se cita en cada clase,
 * porque la referencia siempre lo lleva (docs/FUENTES-ESCUELA-DE-CALIDAD.md).
 *
 * ISO: iso.org no abre desde aquí. Lo que se dice de ISO 9000 e ISO 9001 sale de los
 * extractos de sus páginas públicas en el buscador. La norma es de pago y NO se leyó.
 */
const MS = 'https://www.minsalud.gov.co';
const norma = (texto, url) => (numeral) => ({ cita: `${texto} ${numeral}.`, url });

// Normas colombianas, leídas en su texto oficial
export const res1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016 [citado 22 dic 2026].', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const res1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minprotección; 2007 [citado 22 dic 2026].', `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const dec780 = norma('Presidencia de la República de Colombia. Decreto 780 de 2016, Único Reglamentario del Sector Salud y Protección Social [Internet]. Bogotá: Minsalud; 2016 [citado 22 dic 2026].', `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/decreto-780-unico-modificado-2016.pdf`);

// Guías oficiales
export const trs986 = norma('World Health Organization. WHO good manufacturing practices for pharmaceutical products: main principles. WHO Technical Report Series 986, Annex 2 [Internet]. Geneva: WHO; 2014 [citado 22 dic 2026].', 'https://www.who.int/publications/m/item/trs986-annex2');
export const q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Geneva: ICH; 2008 [citado 22 dic 2026].', 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf');
export const q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Geneva: ICH; 2023 [citado 22 dic 2026].', 'https://database.ich.org/sites/default/files/ICH_Q9%28R1%29_Guideline_Step4_2025_0115.pdf');
export const q8 = norma('International Council for Harmonisation. ICH Q8(R2): Pharmaceutical development [Internet]. Geneva: ICH; 2009 [citado 22 dic 2026].', 'https://database.ich.org/sites/default/files/Q8%28R2%29%20Guideline.pdf');
export const oms2023 = { cita: 'World Health Organization. WHO urges action to protect children from contaminated medicines [Internet]. Geneva: WHO; 23 ene 2023 [citado 22 dic 2026].', url: 'https://www.who.int/news/item/23-01-2023-who-urges-action-to-protect-children-from-contaminated-medicines' };

// ISO: solo páginas públicas
export const iso9000 = { cita: 'International Organization for Standardization. ISO 9000:2026. Quality management — Fundamentals and vocabulary [Internet]. Geneva: ISO; 2026 [citado 22 dic 2026]. Página pública de la norma; el texto completo es de pago.', url: 'https://www.iso.org/standard/9000' };
export const isoPrincipios = { cita: 'International Organization for Standardization. Quality management principles [Internet]. Geneva: ISO; 2026 [citado 22 dic 2026]. Folleto público PUB100080.', url: 'https://www.iso.org/files/live/sites/isoorg/files/store/en/PUB100080.pdf' };
export const iso9001 = { cita: 'International Organization for Standardization. ISO 9001:2026. Quality management systems — Requirements [Internet]. Geneva: ISO; 2026 [citado 22 dic 2026]. Página pública de la norma; el texto completo es de pago.', url: 'https://www.iso.org/standard/9001' };
export const iso1987 = { cita: 'International Organization for Standardization. ISO 9001:1987. Quality systems — Model for quality assurance in design/development, production, installation and servicing [Internet]. Geneva: ISO; 1987 [citado 22 dic 2026]. Página pública de la edición retirada.', url: 'https://www.iso.org/standard/16533.html' };

// Historia de la calidad
const doi = (d) => `https://doi.org/${d}`;
export const shewhart = { cita: 'Best M, Neuhauser D. Walter A Shewhart, 1924, and the Hawthorne factory. Qual Saf Health Care. 2006;15(2):142-3.', url: doi('10.1136/qshc.2006.018093') };
export const taylor = { cita: 'Taylor MJ, McNicholas C, Nicolay C, Darzi A, Bell D, Reed JE. Systematic review of the application of the plan-do-study-act method to improve quality in healthcare. BMJ Qual Saf. 2014;23(4):290-8.', url: doi('10.1136/bmjqs-2013-001862') };
export const wagstaff = { cita: 'Wagstaff DT, Bedford J, Moonesinghe SR. Improvement science in anaesthesia. Curr Anesthesiol Rep. 2017;7(4):432-9.', url: doi('10.1007/s40140-017-0234-5') };
export const alba = { cita: 'Alba S, Straetemans M. Whatever can go wrong, need not go wrong: Open Quality approach for epidemiology. Emerg Themes Epidemiol. 2021;18:8.', url: doi('10.1186/s12982-021-00098-0') };
export const rohrbasser = { cita: 'Rohrbasser A, Harris J, Mickan S, Tal K, Wong G. Quality circles for quality improvement in primary health care: their origins, spread, effectiveness and lacunae. A scoping review. PLoS One. 2018;13(12):e0202616.', url: doi('10.1371/journal.pone.0202616') };
export const widtfeldt = { cita: 'Widtfeldt AK, Widtfeldt JR. Total quality management in American industry. AAOHN J. 1992;40(7):311-8.', url: 'https://pubmed.ncbi.nlm.nih.gov/1616505/' };
export const crosby = { cita: 'Crosby PB. Doing it right the first time. Interview by Wesley Curry. Physician Exec. 1989;15(4):17-9.', url: 'https://pubmed.ncbi.nlm.nih.gov/10316433/' };
export const schmele = { cita: 'Schmele JA, Foss SJ. The quality management maturity grid: a diagnostic method. J Nurs Adm. 1989;19(9):29-34.', url: 'https://pubmed.ncbi.nlm.nih.gov/2769426/' };
export const cooper = { cita: 'Cooper MC. Can a zero defects philosophy be applied to drug errors? J Adv Nurs. 1995;21(3):487-91.', url: doi('10.1111/j.1365-2648.1995.tb02731.x') };
export const harolds = { cita: 'Harolds J. Quality and safety in health care, part I: five pioneers in quality. Clin Nucl Med. 2015;40(8):660-2.', url: doi('10.1097/RLU.0000000000000877') };
export const balding = { cita: 'Balding C, Leggat S. Making high quality care an organisational strategy: results of a longitudinal mixed methods study in Australian hospitals. Health Serv Manage Res. 2021;34(3):148-57.', url: doi('10.1177/0951484820943601') };

// Medicamentos que hicieron daño
export const wax = { cita: 'Wax PM. Elixirs, diluents, and the passage of the 1938 Federal Food, Drug and Cosmetic Act. Ann Intern Med. 1995;122(6):456-61.', url: doi('10.7326/0003-4819-122-6-199503150-00009') };
export const paine = { cita: 'Paine MF. Therapeutic disasters that hastened safety testing of new drugs. Clin Pharmacol Ther. 2017;101(4):430-4.', url: doi('10.1002/cpt.613') };
export const vargesson = { cita: 'Vargesson N. Thalidomide-induced teratogenesis: history and mechanisms. Birth Defects Res C Embryo Today. 2015;105(2):140-56.', url: doi('10.1002/bdrc.21096') };
export const soleman = { cita: 'Soleman SR, Adnan ML, Sudiarto HA, Mahathma SB, Tazkia AA, Firdaus HA, et al. Effects of diethylene glycol contamination of pharmaceutical products on unexplained acute kidney injury in children: a systematic review. Clin Exp Pediatr. 2024;67(8):395-402.', url: doi('10.3345/cep.2023.01039') };
export const prawira = { cita: 'Prawira Y, Tartila T, Putri ND, Adilla Hidayat SF, Puspaningtyas NW, Yuniar I, et al. Lessons learned from the outbreak: the use of fomepizole in children with acute kidney injury due to ethylene glycol/diethylene glycol poisoning. BMC Pediatr. 2025;25:748.', url: doi('10.1186/s12887-025-06107-4') };

// Artículos de donde salen las imágenes o las cifras
export const vijayakumar = { cita: 'Vijayakumar A, Vairavasundaram S, Koilraj JAS, Rajappa M, Kotecha K, Kulkarni A. Real-time visual intelligence for defect detection in pharmaceutical packaging. Sci Rep. 2024;14:18811.', url: doi('10.1038/s41598-024-69701-z') };
export const elezaj = { cita: 'Elezaj V, Lura A, Canha L, Breitkreutz J. Pharmaceutical development of film-coated mini-tablets with losartan potassium for epidermolysis bullosa. Pharmaceutics. 2022;14(3):570.', url: doi('10.3390/pharmaceutics14030570') };
export const ting = { cita: 'Ting HW, Chung SL, Chen CF, Chiu HY, Hsieh YW. A drug identification model developed using deep learning technologies: experience of a medical center in Taiwan. BMC Health Serv Res. 2020;20:312.', url: doi('10.1186/s12913-020-05166-w') };
export const khuluza = { cita: 'Khuluza F, Kigera S, Jähnke RWO, Heide L. Use of thin-layer chromatography to detect counterfeit sulfadoxine/pyrimethamine tablets with the wrong active ingredient in Malawi. Malar J. 2016;15:215.', url: doi('10.1186/s12936-016-1259-9') };
export const faye = { cita: 'Faye SLB, Lugand MM, Offianan AT, Dossou-Yovo A, Kouadio DKM, Pinto F. Field testing of user-friendly perennial malaria chemoprevention packaging in Benin, Côte d’Ivoire and Mozambique. Malar J. 2024;23:157.', url: doi('10.1186/s12936-024-04977-0') };
export const bruxvoort = { cita: 'Bruxvoort K, Festo C, Cairns M, Kalolella A, Mayaya F, Kachur SP, et al. Measuring patient adherence to malaria treatment: a comparison of results from self-report and a customised electronic monitoring device. PLoS One. 2015;10(7):e0134275.', url: doi('10.1371/journal.pone.0134275') };
export const sandler = { cita: 'Sandler Topelius N, Shokraneh F, Bahman M, Lahtinen J, Hassinen N, Airaksinen S, et al. Automated non-sterile pharmacy compounding: a multi-site study in European hospital and community pharmacies with pediatric immediate release propranolol hydrochloride tablets. Pharmaceutics. 2024;16(5):678.', url: doi('10.3390/pharmaceutics16050678') };
export const lachele = { cita: 'Lächele M, Gabel J, Sunny-Abarikwu N, Ohazulike RE, Ngene J, Chioke JF, et al. Screening for substandard and falsified medicines in Nigeria using visual inspection and GPHF-Minilab analysis: lessons learnt for future training of health workers and pharmacy personnel. J Pharm Policy Pract. 2024;17(1):2432471.', url: doi('10.1080/20523211.2024.2432471') };
export const buryakovskaya = { cita: 'Buryakovskaya OA, Vlaskin MS. Hydrogen recovery from waste aluminum-plastic composites treated with alkaline solution. Materials (Basel). 2022;15(23):8699.', url: doi('10.3390/ma15238699') };
export const verhey = { cita: 'Verhey MP. Quality management in home care: models for today’s practice. Home Care Provid. 1996;1(4):180-5, 211.', url: doi('10.1016/s1084-628x(96)90095-7') };
export const ajmal = { cita: 'Ajmal MS, Awosika-Olumo A, Raghavan R. Traditional medications mixed with ethylene glycol in a Nigerian patient on hemodialysis. Cureus. 2020;12(2):e6950.', url: doi('10.7759/cureus.6950') };
export const isoPrincipiosFr = { cita: 'Organisation internationale de normalisation. Principes de management de la qualité [Internet]. Genève: ISO; 2015 [citado 22 dic 2026]. Folleto público PUB100080, edición en francés.', url: 'https://www.iso.org/files/live/sites/isoorg/files/store/fr/PUB100080_fr.pdf' };
export const isoTerminos = { cita: 'ISO/TC 176/SC 1. Terms in TC 176 standards: alphabetical listing [Internet]. Geneva: ISO; 2022 [citado 23 dic 2026]. Listado público de términos, con las definiciones de ISO 9000:2015.', url: 'https://committee.iso.org/files/live/sites/tc176sc1/files/Terms%20in%20TC%20176%20Standards%20Alphabetical%20Listing%20V1%202022%2009%2029.pdf' };
