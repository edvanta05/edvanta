/**
 * Fuentes de la unidad 5 de Farmacología Endocrina (hormonas sexuales). Autores, revista, volumen, páginas y DOI
 * copiados de PubMed y de PubMed Central el 23-dic-2026.
 *
 * Texto completo: usmec, usspr, tepper, grant, memi, arnautu, nicolussi.
 * Solo resumen: choice, hersaltlake, goldstajn, nams, genazzani, bhasin, traverse, pastori, bukhari.
 * Solo la ficha de la publicación: oms6. El texto de la sexta edición de los criterios de la OMS vive en
 *   iris.who.int y la red del entorno bloquea ese servidor; de esa página se toma únicamente lo que la página
 *   misma dice (título, edición, fecha, número de páginas e ISBN). Las categorías 1 a 4 que aparecen en las
 *   clases salen de la adaptación estadounidense de 2024, que se leyó entera y que declara en su propio texto
 *   haber sido adaptada de la guía mundial de la OMS.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Criterios de elegibilidad y práctica anticonceptiva
export const usmec = r('Nguyen AT, Curtis KM, Tepper NK, Kortsmit K, Brittain AW, Snyder EM, et al. U.S. Medical Eligibility Criteria for Contraceptive Use, 2024. MMWR Recomm Rep. 2024;73(4):1-126.', '10.15585/mmwr.rr7304a1');
export const usspr = r('Curtis KM, Nguyen AT, Tepper NK, Zapata LB, Snyder EM, Hatfield-Timajchy K, et al. U.S. Selected Practice Recommendations for Contraceptive Use, 2024. MMWR Recomm Rep. 2024;73(3):1-77.', '10.15585/mmwr.rr7303a1');
export const oms6 = { cita: 'Organización Mundial de la Salud. Medical eligibility criteria for contraceptive use, 6th ed. Ginebra: OMS; 3 de noviembre de 2025. 218 p. ISBN 978-92-4-011558-3.', url: 'https://www.who.int/publications/i/item/9789240115583' };
export const genazzani = r('Genazzani AR, Fidecicchi T, Arduini D, Benagiano G, Birkhaeuser M, Schenker J, et al. Contraception today and family planning: a comprehensive review and position statement on the ethical, medical, and social dimensions of modern contraception. Gynecol Endocrinol. 2025;41(1):2543423.', '10.1080/09513590.2025.2543423');

// Eficacia de los métodos
export const choice = r('Winner B, Peipert JF, Zhao Q, Buckel C, Madden T, Allsworth JE, et al. Effectiveness of long-acting reversible contraception. N Engl J Med. 2012;366(21):1998-2007.', '10.1056/NEJMoa1110855');
export const hersaltlake = r('Sanders JN, Carter G, Bullington BW, Gero A, Simmons R, Gawron LM, et al. Three-Year Contraceptive Failure Rates During the HER Salt Lake Contraceptive Initiative. JAMA Netw Open. 2026;9(6):e2617273.', '10.1001/jamanetworkopen.2026.17273');

// Migraña, ictus y trombosis
export const tepper = r('Tepper NK, Whiteman MK, Zapata LB, Marchbanks PA, Curtis KM. Safety of hormonal contraceptives among women with migraine: A systematic review. Contraception. 2016;94(6):630-40.', '10.1016/j.contraception.2016.04.016');
export const bukhari = r('Bukhari S, Yaghi S, Bashir Z. Stroke in Young Adults. J Clin Med. 2023;12(15):4999.', '10.3390/jcm12154999');
export const pastori = r('Pastori D, Cormaci VM, Marucci S, Franchino G, Del Sole F, Capozza A, et al. A Comprehensive Review of Risk Factors for Venous Thromboembolism: From Epidemiology to Pathophysiology. Int J Mol Sci. 2023;24(4):3169.', '10.3390/ijms24043169');

// Interacciones
export const nicolussi = r('Nicolussi S, Drewe J, Butterweck V, Meyer Zu Schwabedissen HE. Clinical relevance of St. John\u2019s wort drug interactions revisited. Br J Pharmacol. 2020;177(6):1212-26.', '10.1111/bph.14936');

// Progesterona y progestágenos
export const memi = r('Memi E, Pavli P, Papagianni M, Vrachnis N, Mastorakos G. Diagnostic and therapeutic use of oral micronized progesterone in endocrinology. Rev Endocr Metab Disord. 2024;25(4):751-72.', '10.1007/s11154-024-09882-0');

// Menopausia
export const arnautu = r('Arnautu AM, Nimigean VR, Nacea-Radu CA, Tilici DM, Paun DL. Menopausal Hormone Therapy-Risks, Benefits and Emerging Options: A Narrative Review. Int J Mol Sci. 2025;26(22):11098.', '10.3390/ijms262211098');
export const nams = r('\u00ab\u200aThe 2022 Hormone Therapy Position Statement of The North American Menopause Society\u200a\u00bb Advisory Panel. The 2022 hormone therapy position statement of The North American Menopause Society. Menopause. 2022;29(7):767-94.', '10.1097/GME.0000000000002028');
export const goldstajn = r('Gold\u0161tajn M\u0160, Miku\u0161 M, Ferrari FA, Bosco M, Uccella S, Noventa M, et al. Effects of transdermal versus oral hormone replacement therapy in postmenopause: a systematic review. Arch Gynecol Obstet. 2023;307(6):1727-45.', '10.1007/s00404-022-06647-5');

// Testosterona
export const bhasin = r('Bhasin S, Brito JP, Cunningham GR, Hayes FJ, Hodis HN, Matsumoto AM, et al. Testosterone Therapy in Men With Hypogonadism: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(5):1715-44.', '10.1210/jc.2018-00229');
export const traverse = r('Lincoff AM, Bhasin S, Flevaris P, Mitchell LM, Basaria S, Boden WE, et al. Cardiovascular Safety of Testosterone-Replacement Therapy. N Engl J Med. 2023;389(2):107-17.', '10.1056/NEJMoa2215025');
export const grant = r('Grant B, Jayasena CN, Nag S, Quinton R. Management of non-medical androgen use: a position statement by the Society for Endocrinology. Endocr Connect. 2026;15(9):e260361.', '10.1530/EC-26-0361');
