# -*- coding: utf-8 -*-
"""Handgeschreven bronnen per les. Alleen bronnen die in de bronnotitie van de les staan of
waarvan ik de pagina heb geraadpleegd. 'base' geldt voor elk stuk regel in de les, 'extra' per artikel.
Wat niet te herleiden is, staat er eerlijk bij als 'algemene bron, nog niet per boek vastgelegd'."""
WAAROM = "Het stuk 'Waarom' is een gangbare of didactische uitleg en geen bronregel."
KQ = "Koranteksten: Quran.com, Uthmani-tekst."
ALG = "algemene bron, nog niet per boek of pagina vastgelegd. Laat dit door je docent bevestigen"
DOC = "Je docent bepaalt wat voor jullie geldt."

LES = {
# ---- tajweed, fase 1 ----
"nun": dict(
  lead="Muqaddima van al-Jazarī (namen en indeling van de regels), zoals de gangbare tajweedleer ze overneemt. "+KQ,
  base="De regel en zijn naam volgen de Muqaddima van al-Jazarī en de gangbare tajweedleer. "+KQ+" Tanwīn staat hier met gewone tekens: controleer tegen je mushaf."),
"makhraj": dict(
  lead="Ibn al-Jazarī (indeling in vijf gebieden en zeventien punten), via Al-Dirassa Institute, het Iqra Network en An Introduction to Tajweed (Umm Muhammad, Ḥafṣ ʿan ʿĀṣim).",
  base="Indeling in vijf gebieden en zeventien punten: Ibn al-Jazarī, zoals uitgelegd door Al-Dirassa Institute, het Iqra Network en An Introduction to Tajweed (Umm Muhammad). Testmethode en telling 17, 16 en 14: Makharij & Sifaat Al-Huruf van Arabic 101. "+KQ),
"t3": dict(
  lead="Gangbare tajweedhandboeken voor Ḥafṣ ʿan ʿĀṣim: Al-Dirassa Institute, het Iqra Network, surahquran.com, islam.wiki en het tajweedcurriculum van de Muslim Association of Canada.",
  base="Regel van de mīm met sukūn: Al-Dirassa Institute, Iqra Network, surahquran.com, islam.wiki en het tajweedcurriculum van de Muslim Association of Canada. Voorbeelden uit de video: Arabic 101. "+KQ,
  extra={"a-ikhfa":"Over de ب bestaat verschil: de meerderheid kiest ikhfāʾ met ghunna, enkele geleerden een heldere mīm. De afstand en plek zijn een didactische keuze van deze route."}),
"t4": dict(
  lead="Gangbare tajweedhandboeken voor Ḥafṣ ʿan ʿĀṣim: Al-Dirassa Institute, het Iqra Network en surahquran.com. De plek (khayshūm) komt uit de les over de makhārij.",
  base="Ghunna als eigenschap van ن en م, sterkst bij shadda: Al-Dirassa Institute, het Iqra Network en surahquran.com. Sommige handboeken noemen meer niveaus. Hier: sterk, kort en geen. "+KQ),
"t5": dict(
  lead="Gangbare tajweedhandboeken voor Ḥafṣ ʿan ʿĀṣim: Al-Dirassa Institute, het Iqra Network en surahquran.com, en de les over qalqalah van Arabic 101.",
  base="De vijf letters, de lichte en sterke echo en de veelgemaakte fouten: Al-Dirassa Institute, het Iqra Network, surahquran.com en de les over qalqalah van Arabic 101. Sommige handboeken noemen drie niveaus. "+KQ),
# ---- letters ----
"l1": dict(
  lead="Gangbare leerboeken voor Arabisch en Koranlezen, zoals Al-Dirassa Institute.",
  base="Namen en vormen van de letters en de letters die niet aan de volgende vastzitten (ا د ذ ر ز و): gangbare leerboeken voor Arabisch en Koranlezen, zoals Al-Dirassa Institute.",
  extra={"a-puntjes":"Puntjes in de oudste handschriften: Wikipedia over de rasm en onderzoek naar vroege Koranhandschriften (onder meer Bursi, Connecting the Dots). Daarom staat er 'vaak niet of niet overal' en geen vaste datum."}),
"l1b": dict(
  lead="Gangbare leerboeken voor het Arabische schrift; de plek van de klanken volgt de makhārij in de tajweedhandboeken.",
  base="Vorm en puntjes van de letters: gangbare leerboeken voor het Arabische schrift ("+ALG+"). De plaatsing van ج (midden van de tong), ح (midden van de keel) en خ (bovenste deel van de keel): de indeling van de makhārij in de gangbare tajweedhandboeken."),
"l1c": dict(
  lead="Gangbare leerboeken voor het Arabische schrift.",
  base="De zes letters die niet aan de volgende letter vastzitten (ا د ذ ر ز و): alle leerboeken voor het Arabische schrift ("+ALG+")."),
"l1d": dict(
  lead="Gangbare leerboeken voor het Arabische schrift; de indeling in lichte en zware letters volgt de tajweedhandboeken.",
  base="Vorm en puntjes: gangbare leerboeken voor het Arabische schrift ("+ALG+"). De indeling in lichte en zware letters (ص ض ط ظ en andere): de tajweedhandboeken; wat dat precies inhoudt, komt in de les over dikke en dunne letters."),
"l1e": dict(
  lead="Gangbare leerboeken voor het Arabische schrift; de plek van de klanken volgt de makhārij.",
  base="Vorm en puntjes: gangbare leerboeken voor het Arabische schrift ("+ALG+"). De plaatsing van ع (midden van de keel), غ en خ (bovenste deel van de keel): de makhārij. De zware letters (isti'lā') zijn خ ص ض غ ط ق ظ. De uitleg van de klank van ع is een eerste benadering."),
"l1f": dict(
  lead="Gangbare leerboeken voor het Arabische schrift; de plek van ق en ك volgt de makhārij.",
  base="Vorm en puntjes: gangbare leerboeken voor het Arabische schrift ("+ALG+"). De ق als zware letter (isti'lā') en de plek van ق en ك: de makhārij in de tajweedhandboeken."),
"l2": dict(
  lead="Gangbare leerboeken voor Arabisch en Koranlezen; geschiedenis van de puntjes: overzichten van de Arabische spelling (rasm en iʿjām).",
  base="Families, 15 van 28 letters met puntjes en de lām-alif: gangbare leerboeken voor Arabisch en Koranlezen ("+ALG+"). De puntjes in het oudste schrift: overzichten van de Arabische spelling (rasm en iʿjām) en Arabische taalblogs."),
"l3": dict(
  lead="Gangbare leerboeken voor Koranlezen en overzichten van de Arabische tekens.",
  base="Vorm en klank van fatḥa, kasra, ḍamma en sukūn: gangbare leerboeken voor Koranlezen en overzichten van de Arabische tekens ("+ALG+").",
  extra={"s3-klinkers":"Dat Abū al-Aswād al-Duʾalī het eerste klinkersysteem met stippen invoerde en al-Khalīl ibn Aḥmad al-Farāhīdī dit verving door kleine letters: klassieke overlevering. Wat daarvan zeker is, is minder helder dan een korte les doet lijken."}),
"l4": dict(
  lead="Gangbare leerboeken voor Arabisch en Koranlezen en overzichten van de Arabische tekens.",
  base="Lange klinkers, ay en aw en دِين tegenover دَين: gangbare leerboeken en overzichten van de Arabische tekens ("+ALG+"). Dat ze ongeveer twee keer zo lang duren, is een eerste benadering; de precieze regels volgen in de tajweedlessen."),
"l5": dict(
  lead="Gangbare leerboeken en overzichten van de Arabische tekens.",
  base="De drie vormen van tanwīn, de alif bij -an en de n die niet als letter wordt geschreven: gangbare leerboeken en overzichten van de Arabische tekens ("+ALG+")."),
"l6": dict(
  lead="Gangbare leerboeken en overzichten van de Arabische tekens.",
  base="Vorm en klank van de shadda en het verschil tussen عَلِمَ en عَلَّمَ: gangbare leerboeken en overzichten van de Arabische tekens ("+ALG+").",
  extra={"s6-dubbel":"Dat de shadda een kleine sīn is en door al-Khalīl ibn Aḥmad is ingevoerd: klassieke overlevering."}),
"l7": dict(
  lead="Gangbare regels voor de Arabische spelling, zoals beschreven in overzichten over de hamza en in leerboeken.",
  base="De vier vormen van de hamza, de regel van de sterkste klinker, de alif met een golfje, de tāʾ marbūṭa en de alif maqṣūra: gangbare regels voor de Arabische spelling ("+ALG+"). De spelling in de Koran wijkt op enkele punten af.",
  extra={"s7-hamza":"Dat de vorm van de hamza is afgeleid van de ʿayn: naslagwerken over de Arabische letters."}),
"l8": dict(
  lead="Overzichten van het Arabische lidwoord en gangbare leerboeken.",
  base="De 14 zonneletters en 14 maanletters, het wegvallen van de lām en het gedrag van de alif van het lidwoord: overzichten van het Arabische lidwoord en gangbare leerboeken ("+ALG+").",
  extra={"s8-zon":"Dat de zonneletters uit het voorste deel van de mond komen, is de gangbare verklaring in de taalkunde."}),
"l9": dict(
  lead="Beschrijvingen van de Koranspelling (de ʿUthmānische spelling) en overzichten van de Koranische leestekens.",
  base="Kleine alif, verbindingsalif, het cirkeltje, de sukūn als open hoofdje, de losse letters aan het begin van 29 soera's en de tekens voor hizb en knielbuiging: beschrijvingen van de ʿUthmānische spelling en overzichten van de Koranische leestekens, onder andere van het Unicode-consortium en het Koran-complex van Madina."),
# ---- tajweed, fase 2 ----
"t16": dict(
  lead="Standaardoverzichten van de tajweed over de eigenschappen van de letters: surahquran.com, Al-Dirassa Institute en Noqta.",
  base="Indeling in vijf paren en zeven losse eigenschappen, de tien letters van hams, de acht van shidda en de vijf van bayniyyah met hun ezelsbruggen: surahquran.com, Al-Dirassa Institute en Noqta. Over het aantal eigenschappen verschillen geleerden."),
"t6": dict(
  lead="De pagina over tafkhīm en tarqīq op surahquran.com, aangevuld met Mishkah Academy, Tareeq al-Jannah en Kalimah Center.",
  base="De zeven dikke letters met de ezelsbrug خُصَّ ضَغْطٍ قِظْ, iṭbāq en de vier graden van dikte: surahquran.com, aangevuld met Mishkah Academy, Tareeq al-Jannah en Kalimah Center. Er bestaan andere indelingen van de graden."),
"t7": dict(
  lead="De pagina's over de rā' op surahquran.com, aangevuld met Kalimah Center en Al-Dirassa Institute.",
  base="De zes gevallen van een dikke en de vijf van een dunne rā': surahquran.com, aangevuld met Kalimah Center en Al-Dirassa Institute. Het vijfde geval van de dunne rā' (een imāla in één woord) en de woorden waar beide toegestaan zijn, komen maar kort aan bod."),
"t8": dict(
  lead="De pagina over de lām op surahquran.com, aangevuld met Kalimah Center, Al-Dirassa Institute en de handleidingen die de naam lām al-jalāla gebruiken.",
  base="De regel van de lām in Allāh: surahquran.com, aangevuld met Kalimah Center, Al-Dirassa Institute en handleidingen over de lām al-jalāla.",
  extra={"s8-rest":"In مِنَ ٱللَّهِ telt de klinker vlak voor de lām, dus de fatḥa van de ن. Sommige bronnen noemen dit voorbeeld bij de dunne lām. Laat dit door je docent bevestigen."}),
"t9": dict(
  lead="De pagina's over de madd op surahquran.com, aangevuld met Mishkah Academy, het tajweedcurriculum van de Muslim Association of Canada en Riwaq Al-Quran.",
  base="De rekletters, de aṣlī van twee tellen, de madd badal en de madd ʿiwaḍ: surahquran.com, aangevuld met Mishkah Academy, het tajweedcurriculum van de Muslim Association of Canada en Riwaq Al-Quran. Dat een tel ongeveer een vingerbeweging is, is een gangbare maat.",
  extra={"s9-iwad":"De uitzondering voor een woord met ة bij de ʿiwaḍ behandelt je docent."}),
"t10": dict(
  lead="De pagina's over de madd op surahquran.com, aangevuld met het tajweedcurriculum van de Muslim Association of Canada, Al-Muhammadia Academy en Riwaq Al-Quran. Lengtes van Ḥafṣ via de Shāṭibiyya.",
  base="Madd muttaṣil en munfaṣil, de ṣila ṣughrā en kubrā met hun uitzonderingen en de regel om beide in één vers even lang te rekken: surahquran.com, Muslim Association of Canada, Al-Muhammadia Academy en Riwaq Al-Quran. De lengtes zijn die van Ḥafṣ via de Shāṭibiyya; je docent bepaalt de lengte."),
"t11": dict(
  lead="De pagina's op surahquran.com, het tajweedcurriculum van de Muslim Association of Canada en overzichten van Al-Dirassa Institute en Riwaq Al-Quran.",
  base="De madd ʿāriḍ lil-sukūn, de zachte klinkers (līn) en de madd lāzim van zes tellen: surahquran.com, Muslim Association of Canada, Al-Dirassa Institute en Riwaq Al-Quran. De zeldzame lāzim mukhaffaf (één woord, twee plaatsen in Soera Yūnus) komt maar kort aan bod."),
"t12": dict(
  lead="De pagina's over idghām op surahquran.com, aangevuld met het Iqra Network en Al-Dirassa Institute.",
  base="De drie soorten samensmelting, de uitzondering voor een rekletter, de onvolledige samensmelting van de ط en de twee plaatsen waar beide mogen (يَلْهَث ذَّٰلِكَ en ٱرْكَب مَّعَنَا): surahquran.com, Iqra Network en Al-Dirassa Institute. De uitzondering بَلْ رَانَ en de idghām kabīr behandelt je docent."),
"t13": dict(
  lead="De pagina's over waqf op surahquran.com, aangevuld met het tajweedcurriculum van de Muslim Association of Canada, Mishkah Academy en Riwaq Al-Quran.",
  base="Definitie van waqf, gedwongen en gekozen stops, de drie goede stops, ibtidāʾ en de slechte stop: surahquran.com, aangevuld met Muslim Association of Canada, Mishkah Academy en Riwaq Al-Quran. Verdere onderverdelingen (zoals qabīḥ-voorbeelden) staan in deze bronnen niet uitgewerkt en laat ik aan je docent.",
  extra={"s13-waqf":"Dat tartīl ook stoppen en beginnen omvat (Al-Muzzammil 73:4), is een gangbare uitleg.","s13-ibtida":"Hadith: Umm Salama (r.a.) zegt dat de Profeet ﷺ zijn recitatie bij elk vers onderbrak. Sunan Abī Dāwūd 4001 en Jāmiʿ at-Tirmidhī 2927. Ṣaḥīḥ volgens al-Albānī; at-Tirmidhī noemt hem gharīb, en Ibn Khuzayma en al-Ḥākim hebben hem als ṣaḥīḥ opgenomen. De gradering moet je docent bevestigen."}),
"t18": dict(
  lead="Het overzicht van Attahseen over stoppen aan het eind van woorden en de pagina over de drie manieren van stoppen op surahquran.com.",
  base="Sukūn, tanwīn fatḥa wordt alif, ة wordt hāʾ, ṣila wordt sukūn en shadda met qalqalah of neusklank bij stoppen: Attahseen en surahquran.com (volledige stilte is de gewone manier in Ḥafṣ). Rawm en ishmam laat ik aan je docent."),
"t19": dict(
  lead="De pagina over de hamzat al-waṣl en al-qaṭʿ op surahquran.com.",
  base="Definitie, plaats in naamwoorden en werkwoorden, de klinker bij het beginnen met de uitzonderingen en wat er bij doorlezen gebeurt: surahquran.com."),
"t14": dict(
  lead="De pagina over de stoptekens en de pagina over tamm, kāfī en ḥasan op surahquran.com.",
  base="De vijf tekens met hun betekenis, het dubbele teken en het voorbeeld uit Al-Baqara 2:2: surahquran.com (stoptekens). De waqf lāzim met de voorbeelden Yūnus 10:65 en Al-Qamar 54:6: surahquran.com (tamm, kāfī en ḥasan). Of een mushaf een teken anders zet, bepaalt je docent.",
  extra={"s14-la":"Hadith: Umm Salama (r.a.) zegt dat de Profeet ﷺ zijn recitatie bij elk vers onderbrak. Sunan Abī Dāwūd 4001 en Jāmiʿ at-Tirmidhī 2927. Ṣaḥīḥ volgens al-Albānī; at-Tirmidhī noemt hem gharīb, en Ibn Khuzayma en al-Ḥākim hebben hem als ṣaḥīḥ opgenomen. De gradering moet je docent bevestigen."}),
"t15": dict(
  lead="De pagina over de istiʿādha en de basmala op surahquran.com, aangevuld met Al-Dirassa Institute en Al-Muhammadia Academy.",
  base="Istiʿādha (An-Naḥl 16:98; aanbevolen volgens de meerderheid, verplicht volgens sommigen), de basmala in Ḥafṣ tussen elke twee soera's behalve Al-Anfāl en At-Tawba en de manieren van beginnen en verbinden: surahquran.com, Al-Dirassa Institute en Al-Muhammadia Academy.",
  extra={"s15-basmala":"Waarom At-Tawba geen basmala heeft: Islam Q&A (Shaykh Ibn ʿUthaymīn). Het meningsverschil over de basmala als vers laat ik aan je docent."}),
"t17": dict(
  lead="Overzichten van abouttajweed.com, Al-Dirassa Institute, Islamweb en Riwaq Al-Quran.",
  base="De indeling in laḥn jalī en laḥn khafī en de definitie van tajweed: abouttajweed.com, Al-Dirassa Institute, Islamweb en Riwaq Al-Quran. Dat de verborgen fout meestal als makrūh geldt, noemt Al-Dirassa met enig verschil van mening."),
# ---- grammatica ----
"w1": dict(
  lead="Ājurrūmiyya van Ibn Ājurrūm (ism, fiʿl en ḥarf en hun tekens), zoals uitgelegd in de Engelse vertaling op alkhoirot.org en door fluentarabic.net.",
  base="Indeling en tekens van ism en fiʿl: de Ājurrūmiyya van Ibn Ājurrūm, in de Engelse vertaling op alkhoirot.org en de uitleg van fluentarabic.net.",
  extra={"w1-ism":"De tafsir van Yūsuf 12:2 (de Arabische taal): Ibn Kathīr, verkort, op quran.com.","w1-fiil":"Dat de tāʾ met sukūn alleen bij het verleden hoort en een vrouwelijke doener aanduidt: de Indonesische uitleg bij de Ājurrūmiyya (archive.org).","w1-harf":"Dat een paar naamwoorden zoals هُوَ geen van de tekens hebben, volgt uit de grammatica en komt in een latere les terug."}),
"w2": dict(
  lead="Dualis en regelmatig meervoud: Wikipedia (Iʿrāb) en adrosverse.com. Geslacht: Ājurrūmiyya-uitleg en G. M. Wickens, Arabic Grammar.",
  base="Uitgangen -ān/-ayn en -ūn/-īn en dat de keuze afhangt van de plek in de zin: Wikipedia (Iʿrāb) en adrosverse.com (Dual & Plural).",
  extra={"w2-twee":"Dat een tāʾ marbūṭa vóór de uitgang van de dualis een gewone tāʾ wordt: LibreTexts, Grammar 1 (Duals).","w2-meer":"Dat het regelmatige vrouwelijke meervoud vooral bij woorden op tāʾ marbūṭa hoort, maar niet bij alle: G. M. Wickens, Arabic Grammar, hoofdstuk 14 (Cambridge).","w2-geslacht":"Dat de tāʾ met sukūn aan het eind van een werkwoord een vrouwelijke doener laat zien: de uitleg bij de Ājurrūmiyya (archive.org)."}),
"w3": dict(
  lead="Wikipedia (Broken plural), blogs.transparent.com, kalimah-center.com, Modern Literary Arabic: A Reference Grammar en LibreTexts.",
  base="Indeling in regelmatig mannelijk, regelmatig vrouwelijk en gebroken meervoud (jamʿ taksīr): Wikipedia, blogs.transparent.com en kalimah-center.com.",
  extra={"w3-gebroken":"Dat bij het regelmatige meervoud de stam heel blijft: LibreTexts, Plurals in Arabic.","w3-herken":"Dat het gebroken meervoud vooral bij woorden voor zaken voorkomt: Wikipedia, Broken plural.","w3-leer":"Negenentwintig vormen met weinig vaste regels: Modern Literary Arabic: A Reference Grammar (via Scribd) en LibreTexts."}),
}
