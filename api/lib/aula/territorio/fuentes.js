/**
 * ============================================================
 *  fuentes.js — Referencias del portafolio Edvanta en territorio
 *
 *  Estilo Vancouver: Recomendaciones del ICMJE (actualizadas en enero de
 *  2026) y Citing Medicine de la NLM. En el texto se cita con números en
 *  orden de aparición; cada documento arma su propia lista con estas
 *  fuentes (ver documento() en index.js).
 *
 *  Reglas:
 *   · Artículos: tomados de PubMed el 27 de diciembre de 2026 (autores,
 *     revista abreviada, año, volumen, número, páginas y DOI tal como los
 *     registra MEDLINE). Seis autores y «et al». No se escriben a mano:
 *     si agregas uno, copia la ficha de PubMed.
 *   · Normas colombianas: autor institucional, norma (fecha de
 *     expedición), título o asunto, y Diario Oficial (número y fecha de
 *     publicación), verificados en los normogramas oficiales. Si una norma
 *     cambia o se deroga, se actualiza aquí y se dice en el texto.
 *   · Documentos de organismos: autor, título, ciudad, editor y año.
 *   · Nada se cita de memoria: cada afirmación del texto está en su
 *     fuente.
 * ============================================================
 */

export const CONSULTADO = '27 dic 2026';
const pubmed = (texto, pmid) => ({ texto, url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`, tipo: 'articulo' });
const norma = (texto) => ({ texto, tipo: 'norma' });
const documento = (texto, url) => ({ texto, url, tipo: 'documento' });

const CONGRESO = 'Congreso de la República de Colombia';
const MINSALUD = 'Ministerio de Salud y Protección Social (Colombia)';
const PRESIDENCIA = 'Presidencia de la República de Colombia';

export const FUENTES = Object.freeze({
  /* ── Normas colombianas ─────────────────────────────────── */
  ley1751: norma(`${CONGRESO}. Ley Estatutaria 1751 de 2015 (16 feb), por medio de la cual se regula el derecho fundamental a la salud y se dictan otras disposiciones. Diario Oficial n.º 49.427 (16 feb 2015).`),
  ley212: norma(`${CONGRESO}. Ley 212 de 1995 (26 oct), por la cual se reglamenta la profesión de Químico Farmacéutico y se dictan otras disposiciones. Diario Oficial n.º 42.064 (26 oct 1995).`),
  dec780: norma(`${PRESIDENCIA}. Decreto 780 de 2016 (6 may), por medio del cual se expide el Decreto Único Reglamentario del Sector Salud y Protección Social. Diario Oficial n.º 49.865 (6 may 2016).`),
  res1403: norma('Ministerio de la Protección Social (Colombia). Resolución 1403 de 2007 (14 may), por la cual se determina el Modelo de Gestión del Servicio Farmacéutico, se adopta el Manual de Condiciones Esenciales y Procedimientos y se dictan otras disposiciones. Diario Oficial n.º 46.639 (25 may 2007).'),
  res3100: norma(`${MINSALUD}. Resolución 3100 de 2019 (25 nov), por la cual se definen los procedimientos y condiciones de inscripción de los prestadores de servicios de salud y de habilitación de los servicios de salud y se adopta el Manual de Inscripción de Prestadores y Habilitación de Servicios de Salud. Diario Oficial n.º 51.149 (26 nov 2019).`),
  res1035: norma(`${MINSALUD}. Resolución 1035 de 2022 (14 jun), por la cual se adopta el Plan Decenal de Salud Pública 2022-2031. Diario Oficial n.º 52.066 (15 jun 2022). Modificada por la Resolución 2367 de 2023, Diario Oficial n.º 52.627 (3 ene 2024).`),
  res3280: norma(`${MINSALUD}. Resolución 3280 de 2018 (2 ago): lineamientos técnicos y operativos de la Ruta Integral de Atención para la Promoción y Mantenimiento de la Salud y de la Ruta Integral de Atención en Salud para la Población Materno Perinatal. Diario Oficial n.º 50.674 (3 ago 2018).`),
  dec351: norma(`${PRESIDENCIA}. Decreto 351 de 2025 (27 mar): adopción del Plan Nacional de Salud Rural, que adiciona la Parte 13 al Libro 2 del Decreto 780 de 2016. Diario Oficial n.º 53.072 (28 mar 2025).`),
  ley1566: norma(`${CONGRESO}. Ley 1566 de 2012 (31 jul), por la cual se dictan normas para garantizar la atención integral a personas que consumen sustancias psicoactivas y se crea el premio nacional «Entidad comprometida con la prevención del consumo, abuso y adicción a sustancias psicoactivas». Diario Oficial n.º 48.508 (31 jul 2012).`),
  ley1616: norma(`${CONGRESO}. Ley 1616 de 2013 (21 ene), por medio de la cual se expide la ley de Salud Mental y se dictan otras disposiciones. Diario Oficial n.º 48.680 (21 ene 2013).`),
  res2100: norma(`${MINSALUD}. Resolución 2100 de 2025 (14 oct): Política integral para la prevención, la reducción de riesgos y daños y la atención del consumo de sustancias psicoactivas, lícitas e ilícitas 2025-2033, y Sistema Nacional de Atención al consumo de sustancias psicoactivas; deroga la Resolución 089 de 2019. Diario Oficial n.º 53.277 (18 oct 2025).`),
  ley1581: norma(`${CONGRESO}. Ley Estatutaria 1581 de 2012 (17 oct), por la cual se dictan disposiciones generales para la protección de datos personales. Diario Oficial n.º 48.587 (18 oct 2012).`),
  dec1377: norma(`${PRESIDENCIA}. Decreto 1377 de 2013 (27 jun), por el cual se reglamenta parcialmente la Ley 1581 de 2012. Diario Oficial n.º 48.834 (27 jun 2013). Compilado en el Decreto 1074 de 2015.`),
  res8430: norma('Ministerio de Salud (Colombia). Resolución 8430 de 1993 (4 oct), por la cual se establecen las normas científicas, técnicas y administrativas para la investigación en salud. Bogotá: Ministerio de Salud; 1993.'),
  ley720: norma(`${CONGRESO}. Ley 720 de 2001 (24 dic), por medio de la cual se reconoce, promueve y regula la acción voluntaria de los ciudadanos colombianos. Diario Oficial n.º 44.661 (29 dic 2001).`),
  ley1098: norma(`${CONGRESO}. Ley 1098 de 2006 (8 nov), por la cual se expide el Código de la Infancia y la Adolescencia. Diario Oficial n.º 46.446 (8 nov 2006).`),
  ley1315: norma(`${CONGRESO}. Ley 1315 de 2009 (13 jul): condiciones mínimas que dignifiquen la estadía de los adultos mayores en los centros de protección, centros de día e instituciones de atención. Diario Oficial n.º 47.409 (13 jul 2009). Modificada por la Ley 1850 de 2017.`),
  ley1480: norma(`${CONGRESO}. Ley 1480 de 2011 (12 oct), por medio de la cual se expide el Estatuto del Consumidor y se dictan otras disposiciones. Diario Oficial n.º 48.220 (12 oct 2011).`),
  ley2300: norma(`${CONGRESO}. Ley 2300 de 2023 (10 jul), por medio de la cual se establecen medidas que protejan el derecho a la intimidad de los consumidores. Diario Oficial n.º 52.452 (10 jul 2023).`),
  res1896: norma(`${MINSALUD}. Resolución 1896 de 2023, por la cual se regula la información no publicitaria, promoción, publicidad y comercialización de medicamentos y productos fitoterapéuticos y se dictan otras disposiciones. Diario Oficial n.º 52.588 (23 nov 2023).`),
  res2881: norma(`${MINSALUD}. Resolución 2881 de 2018: Registro de Transferencias de Valor entre actores del sector salud y la industria farmacéutica y de tecnologías en salud. Diario Oficial n.º 50.645 (5 jul 2018).`),

  /* ── Organismos y guías de estilo ───────────────────────── */
  gpp2011: documento('World Health Organization. Joint FIP/WHO guidelines on good pharmacy practice: standards for quality of pharmacy services. En: WHO Expert Committee on Specifications for Pharmaceutical Preparations: forty-fifth report. Geneva: WHO; 2011. Anexo 8 (WHO Technical Report Series, n.º 961).', 'https://www.who.int/publications/m/item/annex-8-trs-961'),
  oms2014: documento('World Health Organization. Community management of opioid overdose. Geneva: WHO; 2014.', 'https://www.who.int/publications/i/item/community-management-of-opioid-overdose'),
  icmje2026: documento(`International Committee of Medical Journal Editors. Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals [Internet]. ICMJE; 2026 [actualizado ene 2026; citado ${CONSULTADO}]. Disponible en: https://www.icmje.org/icmje-recommendations.pdf`, 'https://www.icmje.org/icmje-recommendations.pdf'),
  patrias2007: documento(`Patrias K. Citing medicine: the NLM style guide for authors, editors, and publishers [Internet]. 2nd ed. Wendling DL, editor técnico. Bethesda (MD): National Library of Medicine (US); 2007 [citado ${CONSULTADO}]. Disponible en: https://www.ncbi.nlm.nih.gov/books/NBK7256/`, 'https://www.ncbi.nlm.nih.gov/books/NBK7256/'),

  /* ── Artículos (PubMed) ─────────────────────────────────── */
  grier2005: pubmed("Grier S, Bryant CA. Social marketing in public health. Annu Rev Public Health. 2005;26:319-39. doi: 10.1146/annurev.publhealth.26.021304.144610", 15760292),
  ranmuthugala2011: pubmed("Ranmuthugala G, Plumb JJ, Cunningham FC, Georgiou A, Westbrook JI, Braithwaite J. How and why are communities of practice established in the healthcare sector? A systematic review of the literature. BMC Health Serv Res. 2011;11:273. doi: 10.1186/1472-6963-11-273", 21999305),
  sorensen2012: pubmed("Sørensen K, Van den Broucke S, Fullam J, Doyle G, Pelikan J, Slonska Z, et al. Health literacy and public health: a systematic review and integration of definitions and models. BMC Public Health. 2012;12:80. doi: 10.1186/1471-2458-12-80", 22276600),
  allemann2014: pubmed("Allemann SS, van Mil JW, Botermann L, Berger K, Griese N, Hersberger KE. Pharmaceutical care: the PCNE definition 2013. Int J Clin Pharm. 2014;36(3):544-55. doi: 10.1007/s11096-014-9933-x", 24748506),
  oconnell2015: pubmed("O'Connell MB, Chang F, Tocco A, Mills ME, Hwang JM, Garwood CL, et al. Drug-Related-Problem Outcomes and Program Satisfaction from a Comprehensive Brown Bag Medication Review. J Am Geriatr Soc. 2015;63(9):1900-5. doi: 10.1111/jgs.13597", 26313706),
  alldred2016: pubmed("Alldred DP, Kennedy MC, Hughes C, Chen TF, Miller P. Interventions to optimise prescribing for older people in care homes. Cochrane Database Syst Rev. 2016;2(2):CD009095. doi: 10.1002/14651858.CD009095.pub3", 26866421),
  csete2016: pubmed("Csete J, Kamarulzaman A, Kazatchkine M, Altice F, Balicki M, Buxton J, et al. Public health and international drug policy. Lancet. 2016;387(10026):1427-80. doi: 10.1016/S0140-6736(16)00619-X", 27021149),
  cano2016: pubmed("Cano-Guitierrez C, Samper-Ternent R, Cabrera J, Rosselli D. Uso de medicamentos en adultos mayores de Bogotá, Colombia. Rev Peru Med Exp Salud Publica. 2016;33(3):419-24. doi: 10.17843/rpmesp.2016.333.2292", 27831603),
  donaldson2017: pubmed("Donaldson LJ, Kelley ET, Dhingra-Kumar N, Kieny MP, Sheikh A. Medication Without Harm: WHO's Third Global Patient Safety Challenge. Lancet. 2017;389(10080):1680-1. doi: 10.1016/S0140-6736(17)31047-4", 28463129),
  griese2018: pubmed("Griese-Mammen N, Hersberger KE, Messerli M, Leikola S, Horvat N, van Mil JWF, et al. PCNE definition of medication review: reaching agreement. Int J Clin Pharm. 2018;40(5):1199-208. doi: 10.1007/s11096-018-0696-7", 30073611),
  lee2019: pubmed("Lee SWH, Mak VSL, Tang YW. Pharmacist services in nursing homes: A systematic review and meta-analysis. Br J Clin Pharmacol. 2019;85(12):2668-88. doi: 10.1111/bcp.14101", 31465121),
  bach2019: pubmed("Bach P, Hartung D. Leveraging the role of community pharmacists in the prevention, surveillance, and treatment of opioid use disorders. Addict Sci Clin Pract. 2019;14(1):30. doi: 10.1186/s13722-019-0158-0", 31474225),
  cid2021: pubmed("Cid A, Daskalakis G, Grindrod K, Beazely MA. What Is Known about Community Pharmacy-Based Take-Home Naloxone Programs and Program Interventions? A Scoping Review. Pharmacy (Basel). 2021;9(1):30. doi: 10.3390/pharmacy9010030", 33540676),
  fernandez2021: pubmed("Fernández A, Gómez F, Curcio CL, Pineda E, Fernandes de Souza J. Prevalence and impact of potentially inappropriate medication on community-dwelling older adults. Biomedica. 2021;41(1):111-22. doi: 10.7705/biomedica.5787", 33761194),
  marcum2021: pubmed("Marcum ZA, Jiang S, Bacci JL, Ruppar TM. Pharmacist-led interventions to improve medication adherence in older adults: A meta-analysis. J Am Geriatr Soc. 2021;69(11):3301-11. doi: 10.1111/jgs.17373", 34287846),
  maghsoudi2022: pubmed("Maghsoudi N, Tanguay J, Scarfone K, Rammohan I, Ziegler C, Werb D, et al. Drug checking services for people who use drugs: a systematic review. Addiction. 2022;117(3):532-44. doi: 10.1111/add.15734", 34729849),
  bautista2022: pubmed("Bautista-Gómez MM, van Niekerk L. A social innovation model for equitable access to quality health services for rural populations: a case from Sumpaz, a rural district of Bogota, Colombia. Int J Equity Health. 2022;21(1):23. doi: 10.1186/s12939-022-01619-2", 35164775),
  rawal2023: pubmed("Rawal S, Osae SP, Cobran EK, Albert A, Young HN. Pharmacists' naloxone services beyond community pharmacy settings: A systematic review. Res Social Adm Pharm. 2023;19(2):243-65. doi: 10.1016/j.sapharm.2022.09.002", 36156267),
  beers2023: pubmed("2023 American Geriatrics Society Beers Criteria® Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria® for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-81. doi: 10.1111/jgs.18372", 37139824),
  omahony2023: pubmed("O'Mahony D, Cherubini A, Guiteras AR, Denkinger M, Beuscart JB, Onder G, et al. STOPP/START criteria for potentially inappropriate prescribing in older people: version 3. Eur Geriatr Med. 2023;14(4):625-32. doi: 10.1007/s41999-023-00777-y", 37256475),
  gionfriddo2023: pubmed("Gionfriddo MR, Owens KM, Leist SE, Schrum LT, Covvey JR. Attitudes, beliefs, knowledge, and practices for over-the-counter syringe sales in community pharmacies: A systematic review. J Am Pharm Assoc (2003). 2023;63(5):1472-89.e3. doi: 10.1016/j.japh.2023.07.001", 37429389),
  delgado2023: pubmed("Delgado-Silveira E, Molina Mendoza MD, Montero-Errasquín B, Muñoz García M, Rodríguez Espeso EA, Vélez-Díaz-Pallarés M, et al. Versión en español de los criterios STOPP/START 3. Avances en la detección de la prescripción inapropiada de medicamentos en personas mayores. Rev Esp Geriatr Gerontol. 2023;58(5):101407. doi: 10.1016/j.regg.2023.101407", 37738843),
  delas2023: pubmed("De Las Salas R, Vaca-González C, Eslava-Schmalbach J, Torres-Espinosa C, Figueras A. Tackling potentially inappropriate prescriptions in older adults: development of deprescribing criteria by consensus from experts in Colombia, Argentina, and Spain. BMC Geriatr. 2023;23(1):682. doi: 10.1186/s12877-023-04271-9", 37864147),
  roncal2024: pubmed("Roncal-Belzunce V, Gutiérrez-Valencia M, Leache L, Saiz LC, Bell JS, Erviti J, et al. Systematic review and meta-analysis on the effectiveness of multidisciplinary interventions to address polypharmacy in community-dwelling older adults. Ageing Res Rev. 2024;98:102317. doi: 10.1016/j.arr.2024.102317", 38692414),
  obrien2024: pubmed("O'Brien C, Klipp S, Jawa R, Wilson JD. Community pharmacists' attitudes toward and practice of pharmacy-based harm reduction services in Pittsburgh, PA: a descriptive survey. Harm Reduct J. 2024;21(1):137. doi: 10.1186/s12954-024-01018-6", 39030563),
  marley2025: pubmed("Marley G, Blythe E, Westrick S, Carpenter DM. Availability of and attitudes toward harm reduction services: A rural pharmacy perspective. J Am Pharm Assoc (2003). 2025;65(2):102291. doi: 10.1016/j.japh.2024.102291", 39551238),
  tesfaye2026: pubmed("Tesfaye ZT, Horsa BA, Yismaw MB. Impact of pharmacist-led deprescribing interventions on medication related outcomes among older adults: a systematic review and meta-analysis. BMC Geriatr. 2026;26(1):181. doi: 10.1186/s12877-025-06964-9", 41514446),
  shirley2026: pubmed("Shirley-Beavan S. Direct violence as drug-related harm: Basuco and harm reduction in Bogotá, Colombia. Int J Drug Policy. 2026;151:105208. doi: 10.1016/j.drugpo.2026.105208", 41734678),
});

export const CLAVES_DE_FUENTES = Object.keys(FUENTES);
